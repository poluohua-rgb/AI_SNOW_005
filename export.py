"""Render exact Canvas frames through a loopback-only browser surface."""
import argparse
from http.server import HTTPServer, BaseHTTPRequestHandler
from pathlib import Path
import subprocess
import imageio_ffmpeg
import webbrowser

ROOT=Path(__file__).resolve().parent
PAGE="""<!doctype html><meta charset="utf-8">
<title>Snow · Export</title><style>body{background:#122036;color:white;text-align:center}canvas{height:80vh}nav,input,video{display:none}</style>
<h2>Rendering</h2>"""
JOB="""
<script>
play(false);
(async()=>{
 const status=document.querySelector('h2');
 try{
 for(let i=0;i<motion.length;i++){
    render(i);
    const body=await new Promise(r=>cv.toBlob(r,'image/jpeg',.985));
    const res=await fetch('/frame/'+i,{method:'POST',body});
    if(!res.ok)throw Error('frame '+i);
    if(i%10===0)status.textContent=i+' / '+motion.length;
 }
 status.textContent='1768 / 1768 · Done';
 }catch(err){status.textContent=String(err)}
})();
</script>"""


class Export(BaseHTTPRequestHandler):
    def log_message(self,*args):
        pass

    def do_GET(self):
        if self.path=='/?export':
            template=(ROOT/'index.html').read_text('utf-8-sig')
            data=(PAGE+template[template.index('<main>'):template.index('</html>')].replace('src="output/Snow.mp4"','')+JOB).encode()
            mime='text/html'
        elif self.path in ['/snow.js','/motion.js','/effects.js']:
            data=(ROOT/self.path[1:]).read_bytes()
            mime='text/javascript'
        else:
            self.send_error(404)
            return
        self.send_response(200)
        self.send_header('Content-Type',mime+'; charset=utf-8')
        self.send_header('Cache-Control','no-store')
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self):
        n=int(self.headers.get('Content-Length','0'))
        if (self.path!='/frame/'+str(self.server.index) or self.headers.get('Origin')!=self.server.url
                or not 0<n<4000000 or self.headers.get('Content-Type')!='image/jpeg'):
            self.send_error(400)
            return
        data=self.rfile.read(n)
        if not data.startswith(b'\xff\xd8') or not data.endswith(b'\xff\xd9'):
            self.send_error(400)
            return
        self.server.encoder.stdin.write(data)
        self.server.index+=1
        if self.server.index%150==0:
            print(self.server.index,flush=True)
        self.send_response(204)
        self.end_headers()


def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--audio',type=Path,help='Optional reference MP4 containing AAC')
    parser.add_argument('--manual',action='store_true')
    args=parser.parse_args()
    out=ROOT/'output'/'Canvas.mp4'
    out.parent.mkdir(exist_ok=True)
    cmd=[imageio_ffmpeg.get_ffmpeg_exe(),'-loglevel','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-']
    if args.audio:
        cmd+=['-i',str(args.audio),'-map','0:v','-map','1:a:0','-c:a','copy']
    cmd+=['-c:v','libx264','-crf','15','-preset','fast','-pix_fmt','yuv420p','-movflags','+faststart',str(out.with_suffix('.part.mp4'))]
    with HTTPServer(('127.0.0.1',8626),Export) as server, subprocess.Popen(cmd,stdin=subprocess.PIPE) as encoder:
        server.encoder=encoder
        server.index=0
        server.url='http://127.0.0.1:8626'
        url=server.url+'/?export'
        print(url,flush=True)
        if not args.manual:
            webbrowser.open_new_tab(url)
        while server.index<1768:
            server.handle_request()
        encoder.stdin.close()
        if encoder.wait()!=0:
            raise RuntimeError('Video encoding failed')
    out.with_suffix('.part.mp4').replace(out)
    print(out)


if __name__=='__main__':
    main()
