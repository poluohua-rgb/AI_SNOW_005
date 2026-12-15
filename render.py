"""Rebuild the live plate with a custom knit material on the white parka."""
import argparse
import json
from pathlib import Path
import subprocess as sp

import cv2 as cv
import imageio_ffmpeg
import numpy as np

ROOT = Path(__file__).resolve().parent
TRACK = json.loads((ROOT / 'motion.js').read_text('utf-8-sig').split('motion=')[1].strip().rstrip(';'))
FF = imageio_ffmpeg.get_ffmpeg_exe()


def clamp(x):
    return np.clip(x, 0., 1.)


def fabric(tile=96):
    # A repeating ice-blue diamond knit with an embroidered six-point star.
    y, x = np.indices((tile, tile), np.float32)
    u, v = (x - tile/2)*32/tile, (y - tile/2)*32/tile
    weave = np.cos((v + np.abs((u + 2) % 4 - 2)*.64)*2.8) * 5 + np.sin(u*3.1)*2
    edge = np.abs(u) + np.abs(v)
    pip = clamp(1.5 - np.abs(edge-14.5))
    thread = clamp(1.0 - np.abs(edge-12.5)*1.8)
    frost = np.zeros_like(x)
    for angle in np.arange(6)*np.pi/3:
        a, b = u*np.cos(angle)+v*np.sin(angle), v*np.cos(angle)-u*np.sin(angle)
        branch = np.maximum(0, 1.25-np.abs(np.abs(b)-(a-3.7)))
        frost = np.maximum(frost, np.maximum(clamp(1.13-np.abs(b)), branch*(a>3.8)*(a<6.6))*(a>=0)*(a<8.1))
    color = np.full((tile, tile, 3), (243,229,212), np.float32) + weave[..., None]
    for alpha, dye in [(pip*.54, [199,144,81]), (thread*.8,[255,251,243]), (frost*.85,[171,112,40]), (clamp(2-np.hypot(u,v)),[60,171,255])]:
        color += (dye-color)*alpha[...,None]
    return color.clip(0,255).astype('uint8')


TEXTURE = fabric()


def dress(frame, index, strength=1.0, history=None):
    if index >= 1667:
        return 0
    _, _, zoom, cx, cy, _ = TRACK[index]
    x, y = max(0,round(cx)-74), max(0,round(cy)-85)
    roi = frame[y:y+170, x:x+148]
    b,g,r = cv.split(roi.astype('float32'))
    v,u = np.indices(b.shape, np.float32)
    u = (u+x-cx)/zoom
    v = (v+y-cy)/zoom
    # Suppress warm fur, dark seams, cargo, the deck and interface graphics.
    gate = clamp((b-r-1)/7)*clamp((58-b+r)/13)*clamp((g-r+2)/7)
    gate *= clamp((r-94)/35)*clamp((33-b+g)/9)*clamp((248-r)/20)
    gate *= clamp((1-(u/52)**2-(v/61)**2)*6)
    n,labels,stats,centers = cv.connectedComponentsWithStats((gate>.29).astype('uint8'))
    matte = np.zeros_like(b)
    cloth = np.zeros_like(roi)
    panels=[]
    for k in range(1,n):
        left,top,w,h,area = stats[k]
        if area<38 or min(w,h)<5:
            continue
        px,py = centers[k]
        if abs(px+x-cx)>42*zoom or abs(py+y-cy)>52*zoom:
            continue
        cut = np.s_[top:top+h,left:left+w]
        mask = labels[cut]==k
        # Use a local UV chart per visible clothing panel, so an occluding
        # stack cannot project the sleeve embroidery onto the hood or gloves.
        ax,ay=(px+x-cx)/zoom,(py+y-cy)/zoom
        if history:
            old=min(history,key=lambda h:(h[0]-ax)**2+(h[1]-ay)**2)
            if np.hypot(old[0]-ax,old[1]-ay)<6:
                ax,ay=.55*old[0]+.45*ax,.55*old[1]+.45*ay
        panels.append((ax,ay))
        dx = u[cut]-ax
        dy = v[cut]-ay
        slope = np.clip((dx[mask]*dy[mask]).mean()/(np.mean(dy[mask]**2)+1),-.55,.55)
        s = 3.1
        U = 48+(dx-dy*slope)*s
        V = 48+(dy+dx*slope)*s
        tex = cv.remap(TEXTURE,U.astype('float32'),V.astype('float32'),cv.INTER_LINEAR,borderMode=cv.BORDER_WRAP)
        cloth[cut][mask]=tex[mask]
        matte[cut][mask]=gate[cut][mask]*min(1,area/180)
    if history is not None:
        history[:]=panels
    if not matte.any():
        return 0
    # Retain incident light, ambient occlusion and fine silhouette shading.
    base = cv.GaussianBlur(g,(5,5),1)
    lighting = (base/220)**1.25
    tint = cloth.astype('float32')*lighting[...,None]+(g-base)[...,None]*.88
    alpha = matte[...,None]*strength*.70
    roi[:] = np.clip(roi+(tint-roi)*alpha,0,255).astype('uint8')
    return int((matte>.5).sum())


def main():
    p = argparse.ArgumentParser()
    p.add_argument('source', type=Path)
    p.add_argument('--output',type=Path,default=ROOT/'output'/'Snow.mp4')
    p.add_argument('--strength',type=float,default=1)
    args=p.parse_args()
    if args.source.resolve()==args.output.resolve() or not 0<args.strength<=1.2:
        p.error('Use a separate destination and strength in (0, 1.2].')
    cap=cv.VideoCapture(str(args.source))
    if not cap.isOpened() or tuple(round(cap.get(k),3) for k in (3,4,5,7))!=(720,1280,30,len(TRACK)):
        p.error('Expected AI_SNOW_005, 720x1280 at 30 fps, 1768 frames.')
    out=args.output
    out.parent.mkdir(exist_ok=True,parents=True)
    cv.imwrite(str(out.with_name('Knit.png')),fabric(768))
    cmd=[FF,'-loglevel','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s','720x1280','-framerate','30','-i','-',
         '-i',str(args.source),'-map','0:v','-map','1:a:0','-c:a','copy','-c:v','libx264','-preset','fast',
         '-pix_fmt','yuv420p','-crf','14','-movflags','+faststart',str(out.with_suffix('.part.mp4'))]
    changes=[]
    history=[]
    with sp.Popen(cmd,stdin=sp.PIPE) as writer:
        for i in range(len(TRACK)):
            ok,frame=cap.read()
            if not ok:
                raise ValueError(f'Decode stopped at {i}')
            changes.append(dress(frame,i,args.strength,history))
            writer.stdin.write(frame.data)
            if i%300==0:
                print(i,flush=True)
        writer.stdin.close()
        if writer.wait():
            raise RuntimeError('Encoder failed')
    cap.release()
    out.with_suffix('.part.mp4').replace(out)
    print('Frames with visible knit:',np.count_nonzero(changes),'of',len(TRACK))


if __name__ == '__main__':
    main()
