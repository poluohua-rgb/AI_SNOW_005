'use strict';
const $=s=>document.querySelector(s), cv=$('canvas'),ctx=cv.getContext('2d'),vid=$('video');
const {sin,cos,PI,min,max,abs,floor,sqrt}=Math, tau=2*PI;
const sat=x=>max(0,min(1,x)),mix=(a,b,f)=>a+(b-a)*sat(f),frac=n=>n-floor(n),rnd=i=>frac(sin(4567*i+97)*37821);
let c=ctx,t=0,frame=0;
function at(x,y,fn,r=0,s=1,sy=s){
 c.save();c.translate(x,y);c.rotate(r);c.scale(s,sy);fn();c.restore()
}
function grad(y,h,...stops){
 const g=c.createLinearGradient(0,y,0,y+h);stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));return g
}
function draw(f,b,w=2){
 if(f){c.fillStyle=f;c.fill()}if(b){c.strokeStyle=b;c.lineWidth=w;c.stroke()}
}
function oval(x,y,a,d,f,b,w){c.beginPath();c.ellipse(x,y,a,d,0,0,tau);draw(f,b,w)}
function rect(x,y,a,d,r,f,b,w){c.beginPath();c.roundRect(x,y,a,d,r);draw(f,b,w)}
function poly(p,f,b,w){c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);if(f)c.closePath();draw(f,b,w)}
function label(v,x,y,h,f,b,w=4){
 c.font='1000 '+h+'px Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';if(b){c.lineWidth=w;c.strokeStyle=b;c.strokeText(v,x,y)}c.fillStyle=f;c.fillText(v,x,y)
}
const ink='#482d30',ice='#344665',shadow='#48233754',snow='#f4f6ff';
function glow(x,y,r,color){
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color.startsWith('#')&&color.length>=7?color.slice(0,7)+'00':'transparent');oval(x,y,r,r,g)
}
function sprite(w,h,fn){
 let old=c,buf=document.createElement('canvas');buf.width=w;buf.height=h;c=buf.getContext('2d');c.translate(w/2,h/2);c.lineCap=c.lineJoin='round';fn();c=old;
 return (x,y,r=0,s=1,sy=s)=>at(x,y,()=>c.drawImage(buf,-w/2,-h/2),r,s,sy)
}
const tree=sprite(240,300,()=>{
 oval(-26,88,88,34,'#50629347');rect(-19,45,38,56,8,'#955b50');
 for(let j=0;j<3;j++){
  at(0,45-j*49,()=>{
   oval(0,6,84,34,'#587394');
   poly([-92,8,-62,-26,-65,-12,0,-100,75,-9,58,-25,93,13,65,25,54,1,52,30,10,43,3,19,-4,44,-58,30,-51,0,-68,24],grad(-80,121,'#fff','#d7dfed','#87a5c3'),ice,2)
  },0,1-.17*j)
 }
});
const post=sprite(36,108,()=>{
 rect(-14,-33,28,78,10,'#a35b39','#673526');
 rect(-12,-36,14,76,7,'#d48959');rect(-10,-35,4,73,2,'#edac78');
 oval(0,-34,14,10,'#f8d69e',ink);oval(-1,-37,10,6,'#ffe4bf')
});
const tuna=sprite(180,100,()=>{
 poly([35,0,76,-34,63,-2,79,33],grad(-30,61,'#738eae','#213651','#577799'),ice);
 poly([-20,-11,8,-39,16,-10,37,-6,47,17,14,12,-2,35,-16,14],'#385583',ice);
 c.beginPath();c.moveTo(-68,4);c.bezierCurveTo(-56,-29,-14,-28,52,-6);c.lineTo(50,6);c.bezierCurveTo(-10,32,-49,27,-68,4);draw(grad(-24,48,'#233960','#374885','#80b1cd','#ede9eb','#7899b8'),ice);
 poly([-46,-12,-24,-5,22,-9,44,-6],null,'#d9fbff',4);
 poly([-13,4,23,10,-5,14],'#586e94',ice);
 oval(-42,0,6,6,'#12172c','#ebf9ff');oval(-43,-2,2,2,'white');
 for(let j=0;j<5;j++)oval(12+j*7,-14+j*1.5,2,2,'#ffdf97')
});
const raw=sprite(84,78,()=>{
 rect(-33,-17,66,43,17,grad(-12,37,'#fff','#b2d1ee'),ice);
 oval(0,-11,34,23,grad(-30,39,'#ff531c','#ff8824'),'#402636',3);
 oval(0,-11,31,21,null,'#fff6dd',3);
 poly([-22,4,-10,-4,1,-8],null,'#fff',15);poly([-22,4,-10,-4,1,-8],null,'#b32312',10);
 poly([-19,-22,-11,-13,8,-12,22,-19],null,'#ffc78a',2);
 oval(7,-17,6,4,'#ffeee5');rect(-23,8,9,16,2,'#c72c22',ink)
});
const steak=sprite(80,74,()=>{
 oval(0,5,32,23,grad(-12,42,'#ffad43','#9f3413'),ink);
 oval(0,-5,32,23,grad(-28,42,'#d8500f','#ffab45','#c95313'),ink);
 c.save();c.clip();for(let k=-60;k<=60;k+=15){
 poly([k-20,-34,k+20,22],null,'#732714',4);
 poly([k+20,-34,k-20,22],null,'#923116',3)
 }c.restore();oval(-12,-19,9,3,'#ffdf87')
});
const cash=sprite(82,68,()=>{
 rect(-31,-16,62,40,6,'#187b10','#132811',3);
 for(let i=0;i<3;i++)rect(-31,-21+4*i,62,30,5,'#61bc0a','#215519');
 rect(-31,-23,62,34,4,'#53de14','#0b4d0d',2);rect(-27,-20,54,28,4,null,'#c2fa2a');
 oval(0,-6,12,12,'#b5fe30');label('$',0,-5,21,'#207414')
});
function floorTile(x,y,w,h,color,edge='#7e452c',b=2){
 at(x,y,()=>{c.transform(1,-.67,1,.67,0,0);rect(-w/2,-h/2,w,h,12,color,edge,b)})
}
function pile(icon,x,y,n,step=13,lean=0){
 if(n<1)return;oval(x-8,y+7,40,21,shadow);
 for(let i=0;i<n;i++)icon(x+lean*(i/n)**2,y-i*step,icon===cash?-.55:icon===steak?-.36:0)
}
function warning(x,y){
 at(x,y,()=>{glow(0,0,83,'#ff1700');poly([-46,32,0,-48,46,32],'#ff2418','white',5);label('!',0,3,57,'white')},0,.92+.08*sin(11*t))
}
// World coordinates are screen pixels at frame 300.
function river(){
 c.save();poly([-1760,1660,1800,-700,1800,-1250,-1760,1110],'#126fb0');c.clip();
 const water=c.createLinearGradient(0,-50,258,327);
 ['#9bd1f5','#307fc0','#0569aa','#167ab8','#1f82c1','#6baad9'].forEach((v,i)=>water.addColorStop(i/5,v));
 rect(-1800,-1300,3700,3100,0,water);
 caustics();
 for(let i=0;i<110;i++){
 let x=i*24-1350,y=-.67*x-42;
 poly([x,y,x+6,y+26*rnd(i),x+10,y-6],'#ecfcff66')
 }
 const e=harvest();
 for(let i=0;i<79;i++){
 let x=1150-frac(rnd(i)*1.03+t*(.046+rnd(i+13)*.032))*2250,
 y=30-.667*x+rnd(i+31)*373+sin(t*2+i)*13,
 s=i%11===0?1.24:.68+rnd(4+i)*.22;
 let [dx,dy,z]=motion[frame],X=360+(x-360)*z+dx,Y=640+(y-640)*z+dy;
 if(X<-160||X>880||Y<-145||Y>1400)continue;
 if(e.height>1&&Math.abs(x+y*.69-180)<225&&abs(y-.69*x-350)<(t<21?111:209))continue;
 wake(x,y,s,i);
 at(x-23,y+63,()=>oval(0,0,48*s,16*s,'#093c6d52'),-.57);
 tuna(x,y,-.58+.09*sin(i+t*10),s,s*(.95+sin(i+t*9)*.1))
 }
 c.restore()
}
function trap(){
 let wide=frame>=637,cols=wide?6:2;
 const event=harvest(),h=event.height,lift=h/143;
 let x=-57,y=286;
 let off=(cols-2)*36;
 // Local axes of the board follow the near and far banks.
 x-=off*.66;y+=off*.59;
 const point=(u,v)=>[x+u*38+v*35,y+u*25-v*23];
 const corners=[point(-4.7,-1),point(-4.7,cols-.3),point(4.7,cols-.3),point(4.7,-1)];
 const deck=(z,f,b)=>poly(corners.flatMap(([u,v])=>[u,v-z]),f,b,3);
 deck(-15,'#00305a6b');
 if(h>10&&frame<event.drop)spray(point,cols,event);
 if(h>2){oval(-42,286,34,19,'#16394d');rect(-55,286-h,26,h,5,'#7e5143',ink)}
 deck(h-14,lift>.2?'#834630':'#315775',ice);
 deck(h,lift>.2?'#d59970':'#67889a',ice);
 for(let j=-4;j<=4;j++){
  let a=point(j,-.96),b=point(j,cols-.35);
  poly([a[0],a[1]-h,b[0],b[1]-h],null,h>32?'#81493680':'#2b577866',1.6)
 }
 if(h<25){
  fade(.22,()=>deck(h,'#0473b6',null));

 }
 for(let u=-4;u<=4;u++)for(let v=cols-1;v>=0;v--){
 let [xx,yy]=point(u,v);yy-=h;
 poly([xx-8,yy,xx-4,yy-60,xx+9,yy],grad(yy-57,58,'#e4f7ff','#7191a8','#30495e'),ice,1);
 poly([xx-5,yy-5,xx-4,yy-54],null,'#fff9',2);
 }
 if(h<=10||frame>=event.drop)spray(point,cols,event);
 catchFish(point,cols,event);
 catchFlight(point,cols,event)
}
function rawCount(){return floor(curve([[0,0],[3,0],[4,4],[6,5],[8,8],[9,12],[13,7],[18,0],[24,0],[25,9],[27,10],[28,16],[32,15],[33,23],[36,21],[40,22],[42,17],[55,21]]))}
function curve(keys,time=t){
 for(let i=1;i<keys.length;i++){let [u,x]=keys[i-1],[v,y]=keys[i];if(time<v)return mix(x,y,(time-u)/(v-u))}
 return keys.at(-1)[1]
}

function crest(x,y,r){
 at(x,y,()=>{for(let k=0;k<6;k++)at(0,0,()=>{
 poly([0,0,0,-8],null,'#277fa1',1.3);
 poly([-2,-6,0,-4,2,-6],null,'#277fa1',1.1)
 },k*PI/3);oval(0,0,1.4,1.4,'#f0b754')},0,r)
}
function walk(x,y,color,dir,run,role=0,load=false,back=false){
 const a=run?sin(17*t):0;
 at(x,y,()=>{
 oval(-18*dir,-12,53,18,shadow);
 for(let k of [-1,1]){
 let dx=k*12+k*a*11,dy=-9-abs(a)*4+a*k*4;
 rect(dx-10,dy-23,20,25,8,'#393045',ink,2);
 oval(dx+4,dy,12,8,'#433438',ink);oval(dx+5,dy-3,8,3,'#665150')
 }
 at(0,-abs(a)*5,()=>{
 let coat=grad(-92,69,'#fff',color,color,role?'#557390':'#9aaeca');
 const fur=grad(-37,19,'#fff8ef','#f6e8d8','#c6aa9d');
 function arm(x,y,ang){
 at(x,y,()=>{
 rect(-13,-7,27,48,13,grad(-8,47,'#8d9aad',color,'#fff'),ink,2);
 rect(-14,27,29,11,5,fur,ink,1.4);
 oval(0,42,11,10,'#342b32',ink);
 oval(4,39,5,4,'#695057');
 if(!role)crest(0,12,.96);
 poly([-11,1,0,-1,12,1],null,'#5c3e30',5);
 for(let j=-1;j<=1;j++)oval(j*8,0,1.4,1.5,'#edd6bc')
 },ang)
 }
 arm(17,-68,load?-1.08:-a*.72-.43);
 oval(-1,-47,32,34,coat,ink,2);
 oval(-1,-28,32,12,fur,ink,2);oval(-1,-40,31,16,coat);
 poly([-29,-51,0,-44,28,-50,29,-41,0,-34,-28,-40],'#553833',ink);
 rect(4,-46,13,11,2,'#ab6a41','#edd3ae');
 for(let j of [-1,1])poly([j*21,-73,j*14,-49],null,'#503a36',7);
 if(back&&!role)crest(-1,-60,.88);
 oval(-2,-85,29,29,coat,ink,2);
 if(back){
 oval(-7,-89,20,19,grad(-107,37,'#fff',color,'#8ca0bc'));
 poly([-27,-83,-21,-70,0,-65,19,-72,23,-92],null,'#d4bdb4',7);
 if(!role)crest(-7,-88,.88)
 }else{
 oval(9,-84,18,20,'#703e2c','#fff0db',7);
 oval(10,-86,14,13,'#d69c77');oval(10,-78,13,7,'#483333');
 oval(13,-80,5,3,'#f8b37d');
 rect(-4,-94,30,11,5,'#2d2933',ink);poly([0,-91,6,-92,2,-87],null,'#aecee2',2);
 poly([-17,-72,3,-67,17,-68],null,role?'#283843':'#6a4440',7)
 }
 for(let j=0;j<7;j++)oval(-22+j*7,-109+abs(j-3)*2,5,5,'#f6e7da');
 arm(-19,-64,load?-1.24:a*.65-.25)
 })
 },0,dir||1,1)
}
function station(x,y,n,icon){
 floorTile(x,y,94,82,'#67433999','white',4);
 at(x,y,()=>{label(icon,0,-12,34,'white',ink);if(n)label(n,0,18,24,'white',ink)},-.58,1,.78);
 if(n)progressPlate(x,y,n,icon)
}
function belt(points,icon,n){
 let path=points.flat();
 for(let [color,w] of [[ink,82],['#bf8f61',76],['#54464a',66]])poly(path,null,color,w);
 let pts=points.map(([x,y])=>[x,y]);
 function follow(a){
 let u=a*(pts.length-1),k=floor(u),[x,y]=pts[k],[xx,yy]=pts[k+1];
 return [mix(x,xx,u-k),mix(y,yy,u-k),Math.atan2(yy-y,xx-x)]
 }
 for(let j=0;j<18;j++){let [x,y,r]=follow(frac((t*6+j)/18));at(x,y,()=>poly([0,-31,0,31],null,'#312327',3),r)}
 for(let j=0;j<n;j++){let [x,y,r]=follow(frac(t*.38+j/n));icon(x,y-18,r+1)}
}
function grill(){
 let big=t>40.55;
 if(t>=8.8&&rawCount())belt([[380,360],[465,324],[558,378],[607,443],[542,492]],raw,big?9:5);
 let count=rawCount();
 floorTile(343,380,98,93,'#5d352d99','white',4);
 for(let [x,y] of [[346,351],[307,382],[392,379],[345,410]])pile(raw,x,y,count,14);
 if(frame>=980&&frame<=1225)heatPulse(341,429,151,count*14+63);
 at(411,569,()=>{
 let len=114+94*ease((frame-1211)/19);
 rect(-len,-59,len*2,124,28,'#563530',ink,4);
 for(let j=-len+16;j<len;j+=34)for(let k of [-1,1])rect(j-18,k*49-14,36,32,8,grad(k*49-14,32,'#fff0cc','#e2c4a3','#93725c'),ink);
 hearth(0,6,2*len-40,.595);
 for(let k of [-1,1])rect(k*len-11,-57,22,111,5,'#af6238',ink,3);
 rect(-len-57,-51,len*2+75,13,5,grad(-51,13,'#fff','#947d7b'),ink);
 if(t>10.2){
 for(let i=0;i<Math.min(big?13:7,1+floor((t-10.2)*8));i++){
 let a=frac(t*.56-i*.045),x=len-i*31-14;if(x< -len)continue;
 at(x,-45,()=>{oval(0,0,18,36,grad(-35,70,'#fff6ca',a<.45?'#e34c23':'#a4350d','#5a1d16'),ink);oval(-5,0,12,34,null,a<.45?'#d4e6fa':'#ed862a',5);oval(0,24*sin(t*7),7,4,'#ffcf9d')})
 }}
 },-.595);
 walk(big?180:262,big?734:666,'#c69564',1,true,1,true);
 if(frame>1210&&frame<1232)stars(390,520,205,(frame-1210)/22,33);
 floorTile(531,664,128,82,grad(-41,82,'#ed8e4e','#ffca69'));
 let n=floor(curve([[0,0],[11.7,0],[13,2],[14,5],[14.9,0],[17,2],[23,5],[31,8],[33.6,15],[34.8,1],[38,4],[43,9],[44,17],[44.7,25],[45.75,35],[47,38],[48,37],[50.2,8],[54,5]]));
 for(let [x,y] of [[566,628],[523,658],[598,653],[555,681],[480,687],[512,708]])pile(steak,x,y,n,14);
 if(n>0){steam(522,646-n*14,68,0);steam(566,665-n*14,63,.39)}
 if(frame>=1319&&frame<=1414)heatPulse(534,716,171,n*14+99);
 if(t>11.7&&rawCount()){
  let k=frac(t*3.7),x=mix(359,522,k),y=mix(556,659-n*14,k)-sin(k*PI)*99;
  fade(.88,()=>steak(x,y,-.4+k*2.8));steam(x,y,25,.9,.12)
 }
 if(frame>=1407){
  const q=ease((frame-1406)/16);
  belt([[606,703],[606+53*q,703+45*q],[606+123*q,703+95*q]],steak,floor(3*q));
  if(frame>1430){
   let n=curve([[47.5,0],[48.9,10],[50.3,10],[54,17]]);
   pile(steak,747,820,floor(n),14);
   steam(744,820-n*14,49,.6,.28)
  }
 }
}
function land(){
 rect(-1800,-1700,4000,4000,0,grad(-600,2000,'#b7c4dc','#e0e4f3','#c6cfe4'));
 for(let j=0;j<23;j++){let x=j*128-1220;tree(x,-.67*x-244+rnd(j)*95,0,.72+rnd(j)*.43)}
 
 
 poly([-920,169,430,1275,250,1800,-1040,1626],grad(780,710,'#8397c6','#304481'));
 poly([-900,143,430,1258,396,1280,-900,180],'white');
 river();
 poly([-920,1102,920,-125],null,'#e8f4ff',9);
 poly([-920,1102,920,-125],null,'#ffffff',3);
 trap();
 poly([-166,634,446,210,1090,612,423,1112],grad(274,840,'#c38874','#d79e84','#e5b49b'),'#fff6ed',6);
 for(let j=0;j<30;j++){
 let x=448+j*22,y=220+j*14;
 if(j<14||j>20)post(x,y)
 }
 if(frame>=1601){
 poly([433,214,1080,-210,1710,226,1060,674],'#dfa689');
 hearth(1080,206,145);oval(1080,167,79,50,'#6c747c',ink);oval(1080,139,77,42,'#ffe196',ice,5);
 for(let i=0;i<20;i++)oval(1029+rnd(i)*99,119+rnd(i+5)*39,6,5,i%2?'#d77632':'#99ac44');
 steam(1080,122,90,.6,.36);
 floorTile(1190,252,121,88,'#ffb859');
 shine(910,122,54*sat(sin(t*6)),'#ffffff',.1);
 for(let j=0;j<28;j++)post(1080+j*22,-210+j*15);
 for(let j=0;j<8;j++)tree(1130+j*133,-322+j*85)
 }
 for(let i=0;i<10;i++)tree(771+174*i,1380-i*90,0,.82+rnd(i)*.27);
 for(let i=0;i<12;i++){
 let x=518+rnd(i)*1150,y=1620-x*.63+rnd(i*3)*370;
 oval(x,y,49,24,'#8699bf33');oval(x+7,y-6,42,24,grad(y-30,45,'#eef1ff','#c3cbdf'))
 }
 unlockGate();
 if(frame<1601){
 for(let [x,y,r] of [[667,74,21],[742,131,25],[911,172,73]]){
 oval(x,y+10,r,r*.66,'#8c8c9a',ice);oval(x,y,r,r*.66,'#d6d4d8',ice);
 oval(x,y,r*.66,r*.41,'#7f8293',ice);
 for(let j=0;j<7;j++)oval(x+rnd(j)*r-r*.5,y+rnd(j+3)*r*.6-r*.3,r*.095,r*.08,'#ece8dc')
 }
 poly([504,147,882,-26],null,'#504553',12);
 poly([504,145,882,-28],null,'#9eaabf',6)
 }
 oval(214,466,49,36,'#a97440',ink);oval(214,459,46,32,'#f2cf8a',ink);oval(214,455,36,25,'#ffc200',ink);
 for(let k of [-1,1])at(214+k*10,455-k*6,()=>oval(0,0,6,14,'#fff4db'),-.85);
 if(t<21.4)station(114,540,100,'▲▲▲');
 else if(t<29.5)station(114,540,50,'♟');
 if(t>32&&t<40.4)station(210,733,100,'↑');
 if(t>43.3&&t<47.2)station(659,758,200,'|||');
 if(t>50&&t<53.4)station(759,521,300,'▣');
 station(555,889,'','');cash(555,890,-.58,.72);
 if(t>=29.4)walk(mix(114,214,(t-29.5)/1.1),mix(540,466,(t-29.5)/1.1),'#bf965c',1,t<30.9,1);
 grill()
}

function sale(){
 const n=curve([[0,0],[15.91,0],[17.8,5],[18.4,0],[36,0],[37.9,4],[38.4,0],[40.5,8],[44.85,10],[45.6,1],[48.7,1],[50,8],[50.73,0],[53,28]]);
 for(let k of [-1,1])for(let l of [-1,1])pile(cash,555+k*23+l*19,890+k*14-l*13,floor(n),10);
 for(let j=0;j<26;j++)post(-161+j*23,596+j*18);
 for(let j=0;j<(t<53.35?29:57);j++){let x=414+j*23;if(x<667||x>837&&x<1264||x>1406)post(x,1064-j*16)}
 at(753,834,()=>{rect(-108,-11,216,37,4,'#ad603d',ink);rect(-108,-26,216,31,6,'#f6a55e',ink)},-.602);
 let giving=(t>15.57&&t<17.57)||(t>35.6&&t<37.9)||t>47.9;
 let order=curve([[0,0],[15.6,0],[17.57,6],[35.6,6],[37.9,12],[47.9,12],[56,30]]);
 for(let i=0;i<14;i++){
 let k=i-(giving?frac(order):0),x=805+70*k,y=920+53*k;
 walk(x,y,'#6299bf',-1,giving,1);
 if(!i&&!giving){oval(x,y-166,54,47,'#fffc',ice);steak(x,y-165,-.45,1.08)}
 }
 if(giving){
 for(let i=0;i<2;i++){
 let k=i+frac(order),x=823+42*k,y=960+79*k;
 walk(x,y,'#6eabcc',1,true,1,true);steak(x+35,y-58,-.6)
 }
 for(let i=0;i<3;i++){let k=frac(order*.64+i/3);coins(mix(770,555,k),mix(831,880-n*10,k)-90*sin(PI*k),k,-.54,.75)}
 }
 salesFx(n,giving);
 if(t>53.5)for(let k=0;k<6;k++)walk(1365+k*67,505+k*46,'#ffc024',-1,false,1)
}
function hero(){
 let [dx,dy,s,x,y,a]=motion[frame],prev=motion[max(0,frame-3)],next=motion[min(1767,frame+3)];
 let u=next[3]-prev[3]-next[0]+prev[0],v=next[4]-prev[4]-next[1]+prev[1];
 let run=abs(u)+abs(v)>12,dir=run?Math.sign(u)||1:t<9||t>19&&t<33||t>39&&t<44?-1:1;
 x=360+(x-dx-360)/s;y=640+(y-dy-640)/s+53;
 let food=curve([[0,0],[14,0],[14.83,13],[15.52,13],[16.1,0],[33.6,0],[34.6,34],[35.53,34],[36.1,0]]);
 let money=curve([[0,0],[17.6,0],[18.6,20],[20.2,20],[21.13,9],[28.6,9],[29.3,0],[37.6,0],[38.45,21],[39.6,21],[40.3,0],[44.96,0],[45.65,23],[46.02,23],[46.89,0],[49.95,0],[50.73,29],[51.92,29],[52.99,0]]);
 const side=t>19.6&&t<22||t>45.35?-1:1;
 let load=money||food,icon=money?cash:steak;
 let reach=food||t>17&&t<19||t>37&&t<39;
 let back=t<8.5||t>9.85&&t<14.4||t>18.2&&t<28.3||t>33.14&&t<34.8||t>38.65&&t<44.12||t>45.5&&t<49.34||t>50.7;
 if(!run&&back)dir=t<8.5||t>18.2&&t<28.3?-1:1;
 walk(x,y,'#d7ebff',dir,run,0,reach||a>.98,back);
 if(load>0){
 let px=x+side*47,py=y-13;
 if(food&&t>15.41&&t<17||food&&t>35.36)px=mix(px,760,(t-(t>30?35.36:15.41))*2);
 let lean=run?min(43,max(-43,-u*.89)):0;
 pile(icon,px,py,floor(load),money?10:14,lean);
 if(food)steam(px+lean,py-load*14,37,.3,.32)
 }
 for(let [start,end,X,Y] of [[17.6,18.5,555,884],[20.2,21.2,114,540],[28.56,29.32,114,540],[37.6,38.5,555,884],[39.5,40.33,210,733],[44.9,45.53,555,884],[46.14,47,659,758],[49.9,50.71,555,884],[51.8,53,759,521]]){
 if(t>=start&&t<end){
 let collect=X===555;if(!collect&&t<start+.16)continue;fade(.34,()=>glow(X,Y,71,'#55ff17'),'screen');
 for(let i=0;i<5;i++){
 let k=frac(t*2.3+i/5);if(collect)k=1-k;
 let U=mix(x+side*41,X,k),V=mix(y-35-money*8,Y,k)-sin(k*PI)*89;
 if(!collect)U+=sin(PI*k)*(X>x?21:-21);
 coins(U,V,k,-.54+.38*sin(k*PI),.83)
 }
 stars(X,Y,73,frac(t*2.4),14,'#f4ffd4')
 }}
}
function endCard(){
 rect(0,0,720,1280,0,grad(0,1280,'#fafbff','#e2e6f1','#f9faff'));
 let k=sat((t-56.25)*3.6),x=160+325*(1-k),y=814+76*(1-k);
 if(k){
 c.save();c.filter='blur(18px)';oval(360,677,277*k,164*k,'#d59c84');c.restore();
 at(360,665,()=>{
 label('WHITEOUT',0,-74,61,'white','#8591a7',7);label('SURVIVAL',0,-20,47,'#ffe589','#9d7534');
 label('PLAY FREE NOW',0,63,46,'#f1ffff','#73a7b9',6)
 },0,k);
 }
 poly([0,y+45,x,y-27,x,y,0,y+110],grad(y,110,'#fff','#a8bad9'));
 at(x,y,()=>{walk(0,0,'#2579c9',1,true,1,true);rect(43,-91,7,78,2,ink);glow(46,-107,83,'#ffaa12');oval(46,-105,11,27,'#ffd450')},0,.55);
 if(t>=57.2){rect(51,1161,313,40,9,'white','#9daabe');label('Whiteout Survival',195,1182,20,ice);
 for(let [x,s] of [[456,'App Store'],[615,'Google Play']]){rect(x-73,1161,145,40,6,'#10141a');label(s,x,1181,21,'white')}}
 snowfall()
}
function render(i){
 frame=max(0,min(1767,floor(i)));t=frame/30;c.lineJoin=c.lineCap='round';
 if(frame>=1667)return endCard();
 let [dx,dy,s]=motion[frame];
 at(360+dx,640+dy,()=>{
 c.translate(-360,-640);land();hero();sale();upgradeFx()
 },0,s);
 snowWipe()
}
const range=$('input'),btn=$('#toggle'),part=$('#part'),mode=$('#mode');
let start=performance.now(),playing=true,film=false;
function show(n){
 if(!film)render(n);else frame=n;
 range.value=frame;$('output').textContent=(frame/30).toFixed(2)+' / 58.93';
 part.value=[...part.options].filter(o=>+o.value<=frame).at(-1).value
}
function seek(i){
 i=max(0,min(1767,i));start=performance.now()-i*1000/30;
 if(film)vid.currentTime=i/30;show(i)
}
function play(value){
 playing=value;btn.textContent=playing?'暂停':'播放';start=performance.now()-frame*1000/30;
 if(film&&playing)vid.play().catch(()=>play(false));else vid.pause()
}
function loop(now){
 let n=film?min(1767,floor(vid.currentTime*30)):max(0,floor((now-start)*.03))%1768;
 if(playing&&frame!==n)show(n);
 requestAnimationFrame(loop)
}
btn.onclick=cv.onclick=vid.onclick=()=>play(!playing);
range.oninput=()=>{play(false);seek(+range.value)};
part.onchange=()=>seek(+part.value);
document.onkeydown=e=>{
 if(e.target===part)return;
 if(e.code==='Space'){e.preventDefault();play(!playing)}
 if(['ArrowLeft','ArrowRight'].includes(e.code)){e.preventDefault();play(false);seek(frame+(e.code==='ArrowLeft'?-1:1))}
};
function ready(){mode.hidden=false}
vid.onloadedmetadata=ready;if(vid.readyState)ready();vid.loop=true;
mode.onclick=()=>{film=!film;vid.hidden=!film;cv.hidden=film;mode.textContent=film?'绘制版':'合成版';seek(frame);play(playing)};
show(0);if(!location.search.includes('export'))requestAnimationFrame(loop);
