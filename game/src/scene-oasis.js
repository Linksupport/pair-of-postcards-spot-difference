// scene-oasis.js — desert oasis at golden hour; drawn twice, flags[i]=true alters detail i
const diffs=[
 {x:308,y:280,r:28},{x:96,y:224,r:24},{x:492,y:222,r:24},
 {x:210,y:328,r:22},{x:428,y:396,r:26},{x:318,y:160,r:22},{x:390,y:120,r:22}];
let S=1;const rnd=()=>((S=S*48271%2147483647)/2147483647);

function paint(c,w,h,f){
 S=1;
 const R=(x,y,a,b,col)=>{c.fillStyle=col;c.fillRect(x,y,a,b)};
 const P=(p,col)=>{c.fillStyle=col;c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill()};
 const C=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
 const L=(col,lw)=>{c.strokeStyle=col;c.lineWidth=lw;c.beginPath()};
 // golden-hour sky
 const g=c.createLinearGradient(0,0,0,300);
 g.addColorStop(0,'#7a3f66');g.addColorStop(.3,'#c96f2f');
 g.addColorStop(.65,'#e8a44e');g.addColorStop(1,'#f6d9a0');
 c.fillStyle=g;c.fillRect(0,0,w,304);
 // sun on horizon
 C(318,180,58,'rgba(255,232,160,.5)');C(318,180,34,'#ffe9a8');C(318,180,26,'#fff6d8');
 // birds (diff 5: one missing)
 for(let i=0;i<4;i++){if(i==1&&f[5])continue;
  const bx=250+i*32,by=112+(i%2)*9;L('#4a3020',2);
  c.moveTo(bx-6,by);c.quadraticCurveTo(bx-3,by-5,bx,by);c.quadraticCurveTo(bx+3,by-5,bx+6,by);c.stroke();}
 // distant dunes
 P([[0,304],[80,242],[190,290],[300,240],[420,296],[520,250],[615,300],[615,304],[0,304]],'#b0763c');
 P([[0,304],[130,266],[260,300],[430,262],[615,300],[615,304],[0,304]],'#c98a4a');
 // foreground sand
 const sg=c.createLinearGradient(0,290,0,h);
 sg.addColorStop(0,'#e8b970');sg.addColorStop(.5,'#f2cd8e');sg.addColorStop(1,'#f7dba6');
 c.fillStyle=sg;c.fillRect(0,300,w,h-300);
 // sand ripples
 L('rgba(160,110,40,.30)',2);
 for(let i=0;i<7;i++){c.moveTo(20+i*88,470-(i%3)*26);
  c.quadraticCurveTo(60+i*88,478-(i%3)*26,110+i*88,466-(i%3)*26);c.stroke();}

 const palm=(x,gy,s,lean)=>{
  c.save();c.translate(x,gy);c.rotate((lean||0)*.5);
  L('#7a5a38',3.5*s);c.moveTo(0,0);c.quadraticCurveTo(3*s,-30*s,-2*s,-56*s);c.stroke();
  L('#8a6a44',1.6*s);c.moveTo(0,0);c.quadraticCurveTo(-8*s,-26*s,-2*s,-56*s);c.stroke();
  const tx=-2*s,ty=-56*s,fr=[[0,-1],[-.7,-.8],[.7,-.8],[-1,-.1],[1,-.1],[-.35,-1.3],[.35,-1.3]];
  fr.forEach(v=>{L('#3f7038',3*s);c.moveTo(tx,ty);
   c.quadraticCurveTo(tx+v[0]*26*s,ty+v[1]*12*s-8*s,tx+v[0]*34*s,ty+v[1]*4*s+6*s);c.stroke();});
  C(tx+2*s,ty+8*s,3.5*s,'#8a5a2a');c.restore();};
 const camel=(x,y,s,rid)=>{
  c.save();c.translate(x,y);c.scale(s,s);
  L('#a4713c',4);c.beginPath();c.moveTo(-26,-14);
  c.quadraticCurveTo(-20,-22,-13,-15);c.quadraticCurveTo(-6,-24,2,-15);
  c.quadraticCurveTo(8,-24,14,-16);c.quadraticCurveTo(20,-20,26,-14);c.stroke();
  C(-14,-14,7,'#a4713c');C(13,-15,7,'#a4713c');C(2,-15,7,'#a4713c');C(24,-14,6,'#a4713c');
  L('#a4713c',3);[[-16,-6],[14,-6],[4,-6]].forEach(v=>{c.moveTo(v[0],v[1]);c.lineTo(v[0]+1,v[1]+14);});
  c.moveTo(-6,-20);c.quadraticCurveTo(-6,-30,-1,-31);c.lineTo(4,-30);c.stroke();
  C(1,-34,3.5,'#c98a52');c.moveTo(1,-31);c.lineTo(4,-34);c.stroke();
  if(rid){L('#3c3430',2);c.moveTo(-8,-24);c.lineTo(-8,-34);c.stroke();
   C(-9,-36,4,'#b5402f');c.moveTo(-12,-34);c.lineTo(-4,-34);c.stroke();}
  c.restore();};
 // pond + reeds
 c.fillStyle='#4e8ea0';c.beginPath();c.ellipse(308,352,84,26,0,0,7);c.fill();
 c.fillStyle='#6fb3c4';c.beginPath();c.ellipse(308,350,80,22,0,0,7);c.fill();
 L('rgba(255,255,255,.5)',2);c.moveTo(262,352);c.quadraticCurveTo(308,360,352,352);c.stroke();
 for(let i=0;i<3;i++){L('#2f6f4a',2);const rx=246+i*124,ry=344;
  c.moveTo(rx,ry);c.lineTo(rx-3,ry-16);c.moveTo(rx,ry);c.lineTo(rx+3,ry-19);c.stroke();}
 // palms (diff 0: left palm missing a coconut)
 palm(240,344,1.1,-.15);palm(376,346,1.2,.15);palm(308,342,.95,0);
 if(!f[0]){C(244,286,5,'#6a4a2a');C(252,290,5,'#6a4a2a');}
 // tents (diff 1: small tent recolored)
 const tent=(x,y,s,col,col2)=>{
  P([[x-26*s,y],[x+26*s,y],[x,y-30*s]],col);
  P([[x-26*s,y],[x,y-30*s],[x,y]],col2);
  R(x-5*s,y-16*s,10*s,16*s,'#5a3a20');};
 tent(96,224,1.05,f[1]?'#b5402f':'#2f6f6a','#d8c9a8');
 tent(492,222,1.2,'#c9803a','#efe0c0');
 // well
 R(200,316,44,10,'#8a6a44');R(204,322,36,10,'#a88a5c');
 P([[198,316],[246,316],[236,294],[208,294]],'#c9803a');
 L('#6a5a38',2.5);c.moveTo(212,294);c.lineTo(212,272);c.moveTo(232,294);c.lineTo(232,272);c.stroke();
 L('#6a5a38',3);c.moveTo(206,272);c.quadraticCurveTo(222,262,238,272);c.stroke();
 L('#5a4a30',1.6);c.moveTo(222,266);c.lineTo(222,300);c.stroke();
 C(222,302,5,'#a4713c'); // bucket (diff 3: missing bucket)
 // market rug stall
 R(404,380,52,4,'#8a5a2a');R(406,384,48,3,'#a4713c');
 P([[398,412],[462,412],[440,384],[420,384]],'#c9803a');
 P([[398,412],[430,412],[430,384]],'#3f7038'); // rugs (diff 4: green rug recolored)
 if(f[4]){P([[398,412],[430,412],[430,384]],'#b5402f');}
 R(400,412,60,5,'#6a4a2a');
 R(416,396,26,10,'#e2a33c');C(422,400,2,'#b5402f');C(428,404,2,'#2f6f6a');C(434,400,2,'#fff');
 // camels (diff 2: background camel missing)
 if(!f[2])camel(160,262,.55,false);
 camel(508,472,1.15,true);
 // lizards / rocks
 C(560,330,7,'#d8b078');C(560,326,5,'#c99858');
 L('#a4713c',3);c.moveTo(548,330);c.lineTo(538,324);c.stroke();
 L('#a4713c',3);c.moveTo(548,332);c.lineTo(538,336);c.stroke();
 // heat shimmer dots near horizon
 c.fillStyle='rgba(255,240,200,.5)';
 for(let i=0;i<26;i++){const x=rnd()*w,y=272+rnd()*26;
  c.fillRect(x,y,4+rnd()*4,1.4);}
}
export default{name:'Desert Oasis',paint,diffs};
