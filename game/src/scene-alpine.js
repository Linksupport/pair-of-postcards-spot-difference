// scene-alpine.js — snowy alpine village; drawn twice, flags[i]=true alters detail i
const diffs=[
 {x:100,y:380,r:24},{x:508,y:436,r:26},{x:307,y:262,r:24},
 {x:311,y:176,r:22},{x:200,y:368,r:26},{x:452,y:324,r:26},{x:150,y:80,r:22}];
let S=1;const rnd=()=>((S=S*48271%2147483647)/2147483647);

function paint(c,w,h,f){
 S=1;
 const R=(x,y,a,b,col)=>{c.fillStyle=col;c.fillRect(x,y,a,b)};
 const P=(p,col)=>{c.fillStyle=col;c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill()};
 const C=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
 const L=(col,lw)=>{c.strokeStyle=col;c.lineWidth=lw;c.beginPath()};
 // sky + sun
 const g=c.createLinearGradient(0,0,0,330);
 g.addColorStop(0,'#a8c8e8');g.addColorStop(.7,'#d6e6f2');g.addColorStop(1,'#eef2f4');
 c.fillStyle=g;c.fillRect(0,0,w,334);
 C(524,72,26,'#fff6d8');C(524,72,17,'#ffe9a8');
 // birds (diff 6: one missing)
 for(let i=0;i<4;i++){if(i==2&&f[6])continue;
  const bx=90+i*40,by=70+(i%2)*16;L('#3c3430',2);
  c.moveTo(bx-6,by);c.quadraticCurveTo(bx-3,by-5,bx,by);c.quadraticCurveTo(bx+3,by-5,bx+6,by);c.stroke();}
 // mountains + caps
 P([[0,330],[70,150],[130,230],[200,120],[276,240],[340,330]],'#b9c9d6');
 P([[200,120],[236,178],[228,190],[200,162],[172,196],[164,178]],'#f4f8fb');
 P([[70,150],[96,200],[90,210],[70,182],[52,208],[46,196]],'#f4f8fb');
 P([[340,330],[500,160],[560,262],[615,330]],'#bacdd8');
 P([[500,160],[530,214],[522,226],[500,192],[482,220],[474,206]],'#f4f8fb');
 P([[276,240],[340,190],[386,258],[430,330]],'#c7d4de');
 P([[340,190],[364,228],[358,238],[340,214],[322,238],[316,226]],'#f4f8fb');
 // snow ground
 const gg=c.createLinearGradient(0,310,0,h);
 gg.addColorStop(0,'#e9eff4');gg.addColorStop(1,'#f7fafc');
 c.fillStyle=gg;c.fillRect(0,314,w,h-314);
 // frozen pond
 c.fillStyle='#bcd8e8';c.beginPath();c.ellipse(307,462,112,30,0,0,7);c.fill();
 L('#9cc0d4',2);c.stroke();
 L('rgba(255,255,255,.55)',2);c.moveTo(252,458);c.quadraticCurveTo(300,470,360,456);c.stroke();

 const chalet=(x,by,s,lit,door)=>{
  R(x-30*s,by-26*s,60*s,26*s,'#cf8f55');
  for(let i=0;i<6;i++)R(x-27*s+i*10*s,by-26*s,2.5*s,26*s,'#b06f3e');
  P([[x-36*s,by-24*s],[x+36*s,by-24*s],[x,by-48*s]],'#8a4b2d');
  P([[x-36*s,by-24*s],[x+36*s,by-24*s],[x+31*s,by-28*s],[x-31*s,by-28*s]],'#f2f6fa');
  R(x-26*s,by-22*s,10*s,10*s,lit?'#ffdf8a':'#46586a');
  R(x+16*s,by-22*s,10*s,10*s,lit?'#ffdf8a':'#46586a');
  if(door){R(x-6*s,by-16*s,12*s,16*s,'#5a3420');R(x-6*s,by-16*s,12*s,3*s,'#7a4a2a');}
  else R(x-6*s,by-16*s,12*s,16*s,'#c98454');};
 const pine=(x,by,s)=>{
  R(x-2*s,by-8*s,4*s,8*s,'#5a3d28');
  for(let i=0;i<3;i++){const wd=(9-i*2.4)*s,ty=by-8*s-i*9*s;
   P([[x-wd,ty],[x+wd,ty],[x,ty-14*s]],'#2e5f3f');}
  P([[x-3*s,by-33*s],[x+3*s,by-33*s],[x,by-40*s]],'#eef4f8');};
 const skier=(x,y,col)=>{
  c.fillStyle=col;c.fillRect(x-3,y-10,6,10);C(x,y-13,3,'#f2d8c0');
  L(col,2);c.moveTo(x-9,y+1);c.lineTo(x+9,y+1);c.stroke();
  c.moveTo(x,y-9);c.lineTo(x+6,y-4);c.stroke();};
 // clock tower (diffs 2 clock colour, 3 pennant)
 R(291,220,32,120,'#e3d6c2');
 for(let i=0;i<3;i++)R(291,226+i*38,32,3,'#cdbda0');
 P([[287,222],[327,222],[307,196]],'#a0522d');
 P([[287,222],[327,222],[323,218],[291,218]],'#f2f6fa');
 R(304,244,6,16,'#6a5a48');
 C(307,262,13,f[2]?'#ffdf8a':'#fffbe8');
 L('#5a4a38',2);c.arc(307,262,13,0,7);c.stroke();
 c.moveTo(307,262);c.lineTo(307,255);c.moveTo(307,262);c.lineTo(313,265);c.stroke();
 if(!f[3]){L('#6a5a48',2);c.moveTo(307,196);c.lineTo(307,172);c.stroke();
  P([[307,172],[323,176],[307,180]],'#c96f2f');}
 // chalets (diff 0 lit windows, diff 1 missing door)
 chalet(100,395,1.15,!f[0],true);
 chalet(508,448,1.1,true,!f[1]);
 R(512,404,7,14,'#8a5a3a');C(515,401,5,'#f4e8d8'); // right chimney+smoke
 C(516,392,4,'rgba(255,255,255,.7)');C(519,384,5,'rgba(255,255,255,.55)');
 // pines (diff 5: front tree shrinks)
 pine(560,344,.9);pine(52,360,.8);pine(180,442,.75);
 pine(452,348,f[5]?.66:1.05);pine(430,455,.7);
 // skiers (diff 4: one missing)
 if(!f[4])skier(200,368,'#b5402f');
 skier(166,382,'#2f6f6a');skier(243,352,'#c96f2f');
 // snowman
 C(60,486,11,'#fff');C(60,468,8,'#fff');C(60,462,7,'#fff');
 R(52,455,16,4,'#3c3430');R(56,449,4,8,'#3c3430');C(58,461,1,'#e07b39');
 L('#3c3430',2);c.moveTo(64,461);c.lineTo(72,459);c.stroke();
 // falling snow dots
 c.fillStyle='rgba(255,255,255,.9)';
 for(let i=0;i<46;i++){const x=rnd()*w,y=rnd()*290,r=.9+rnd()*1.7;
  c.beginPath();c.arc(x,y,r,0,7);c.fill();}
}
export default{name:'Alpine Village',paint,diffs};
