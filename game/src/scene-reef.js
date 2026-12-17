// scene-reef.js — underwater coral reef; drawn twice, flags[i]=true alters detail i
const diffs=[
 {x:150,y:210,r:24},{x:482,y:158,r:26},{x:300,y:424,r:28},
 {x:210,y:270,r:22},{x:60,y:452,r:22},{x:520,y:436,r:26},{x:420,y:482,r:24}];
let S=1;const rnd=()=>((S=S*48271%2147483647)/2147483647);

function paint(c,w,h,f){
 S=1;
 const R=(x,y,a,b,col)=>{c.fillStyle=col;c.fillRect(x,y,a,b)};
 const P=(p,col)=>{c.fillStyle=col;c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill()};
 const C=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
 const L=(col,lw)=>{c.strokeStyle=col;c.lineWidth=lw;c.beginPath()};
 // water
 const g=c.createLinearGradient(0,0,0,h);
 g.addColorStop(0,'#1b6f96');g.addColorStop(.45,'#2e8ba8');g.addColorStop(1,'#57b7b0');
 c.fillStyle=g;c.fillRect(0,0,w,h);
 // light rays
 c.save();c.globalCompositeOperation='overlay';
 for(let i=0;i<4;i++){const x=80+i*140;
  c.fillStyle='rgba(255,255,240,.12)';c.beginPath();
  c.moveTo(x-18,0);c.lineTo(x+18,0);c.lineTo(x+52,300);c.lineTo(x+6,300);c.fill();}
 c.restore();
 // sand bed
 const sg=c.createLinearGradient(0,440,0,h);
 sg.addColorStop(0,'#c9b284');sg.addColorStop(1,'#e6d3a0');
 c.fillStyle=sg;c.beginPath();c.moveTo(0,462);
 c.quadraticCurveTo(140,438,300,456);c.quadraticCurveTo(470,474,615,450);
 c.lineTo(615,h);c.lineTo(0,h);c.fill();
 L('rgba(120,90,40,.35)',1.6);
 for(let i=0;i<6;i++){c.moveTo(60+i*100,488);
  c.quadraticCurveTo(80+i*100,494,100+i*100,488);c.stroke();}

 const coral=(x,y,s,col,branches)=>{
  L(col,5*s);c.moveTo(x,y);c.lineTo(x,y-22*s);c.stroke();
  branches.forEach(v=>{c.moveTo(x,y-22*s);
   c.quadraticCurveTo(x+v[0]*10*s,y-(22+v[1])*s,x+v[0]*22*s,y-(22+v[1]-4)*s);c.stroke();});};
 const seaweed=(x,gy,s,hh,col)=>{
  L(col,4*s);c.moveTo(x,gy);
  c.quadraticCurveTo(x-10*s,gy-hh*.5*s,x+6*s,gy-hh*s);c.stroke();
  L(col,2.6*s);c.moveTo(x+4*s,gy);
  c.quadraticCurveTo(x+16*s,gy-hh*.7*s,x+4*s,gy-hh*1.25*s);c.stroke();};
 const fish=(x,y,s,body,fin)=>{
  c.save();c.translate(x,y);c.scale(s,s);
  C(0,0,11,body);
  P([[8,-1],[17,-8],[17,8]],body);
  C(9,0,7,fin);
  C(11,0,4.5,body);
  L('#283040',1.4);c.moveTo(11,0);c.lineTo(17,-3);c.moveTo(11,0);c.lineTo(17,3);c.stroke();
  C(-6,-3,1.8,'#10202c');
  c.restore();};

 // coral clusters (diff 5: big coral recolored)
 coral(520,452,1.4,f[5]?'#e07bb5':'#8a5ac9',[[0,2],[-1,4],[1,5],[-.6,-4]]);
 coral(548,456,.9,'#e2a33c',[[-1,3],[1,4]]);
 coral(84,456,1.1,'#e07b5a',[[-1,4],[1,3]]);
 C(36,470,10,'#d8b078');C(46,466,7,'#c99858'); // rocks
 // seaweed (diff 4: tall frond shortened)
 seaweed(60,470,1.2,f[4]?52:96,'#2e8a4a');
 seaweed(120,462,1,72,'#3f9c5c');seaweed(560,458,1.1,84,'#2e8a4a');
 // fan coral
 L('#d86a8a',4);c.moveTo(460,470);
 for(let i=0;i<5;i++){c.moveTo(460,470);
  c.quadraticCurveTo(460-20+i*10,470-30,460-26+i*13,470-38);c.stroke();}

 // school of orange fish (diff 0: middle fish missing)
 if(!f[0])fish(150,210,1.1,'#f2923c','#e2632f');
 fish(120,190,1,'#f2923c','#e2632f');
 fish(184,232,.95,'#f2923c','#e2632f');
 // lone blue fish
 fish(360,330,1.2,'#4a9ad4','#2f6f9c');
 // striped tropical pair
 fish(560,300,.9,'#f2d03c','#e2a33c');

 // turtle (diff 1: shell spots recolored)
 c.save();c.translate(482,158);
 const sh=c.createLinearGradient(-30,-16,30,16);
 sh.addColorStop(0,'#4a9c6a');sh.addColorStop(1,'#33664c');
 C(0,0,26,sh);
 c.fillStyle=f[1]?'#e2a33c':'#c8e6d4';
 [[-14,-6,4],[0,-10,5],[14,-4,4],[-6,6,4],[10,8,3.6]].forEach(v=>C(v[0],v[1],v[2],c.fillStyle));
 L('#28504a',2.5);c.arc(0,0,26,0,7);c.stroke();
 // head + flippers
 C(34,-2,9,'#6fb386');C(-32,0,9,'#6fb386');
 P([[-34,-4],[-46,-12],[-44,2]],'#6fb386');
 C(36,-5,1.6,'#10202c');
 L('#4a9c6a',5);c.moveTo(-18,20);c.lineTo(-8,32);c.moveTo(18,20);c.lineTo(10,32);c.stroke();
 c.restore();
 // shell highlight
 C(470,148,6,'rgba(255,255,255,.25)');

 // treasure chest (diff 2: lid open with gold glow, closed flat)
 const cx=300,cy=430;
 if(f[2]){ // open: glow + gold
  C(cx,cy-16,34,'rgba(255,222,120,.30)');
  R(cx-22,cy-12,44,22,'#7a4a2a');
  R(cx-24,cy-14,48,6,'#8a5a2a');
  P([[cx-24,cy-14],[cx-30,cy-38],[cx+30,cy-38],[cx+24,cy-14]],'#8a5a2a');
  L('#5a3420',2.5);c.moveTo(cx-30,cy-38);c.lineTo(cx+30,cy-38);c.stroke();
  const gl=c.createRadialGradient(cx,cy-24,4,cx,cy-24,26);
  gl.addColorStop(0,'#ffe9a0');gl.addColorStop(1,'#d88a2a');
  P([[cx-20,cy-12],[cx+20,cy-12],[cx+14,cy-30],[cx-14,cy-30]],gl);
  C(cx-8,cy-20,3,'#fff2c0');C(cx+4,cy-24,3.4,'#fff2c0');C(cx+12,cy-18,2.4,'#fff2c0');
 }else{ // closed
  R(cx-22,cy-8,44,20,'#7a4a2a');
  P([[cx-24,cy-8],[cx,cy-24],[cx+24,cy-8]],'#8a5a2a');
  L('#5a3420',2.5);c.moveTo(cx,cy-24);c.lineTo(cx,cy-8);c.stroke();
 }
 R(cx-4,cy-6,8,8,'#e2a33c');
 L('#3c3020',2);c.moveTo(cx-22,cy+2);c.lineTo(cx+22,cy+2);c.stroke();

 // bubbles (diff 3: one missing)
 const bb=[[210,270],[216,236],[204,200],[222,164]];
 bb.forEach((v,i)=>{if(i==3&&f[3])return;
  c.strokeStyle='rgba(220,245,255,.75)';c.lineWidth=1.6;
  c.beginPath();c.arc(v[0],v[1],5+(i%2)*3,0,7);c.stroke();
  C(v[0]-2,v[1]-2,1.2,'rgba(255,255,255,.9)');});
 c.strokeStyle='rgba(220,245,255,.7)';c.lineWidth=1.4;
 c.beginPath();c.arc(360,150,6,0,7);c.stroke();
 c.beginPath();c.arc(372,120,4,0,7);c.stroke();

 // sunken anchor (diff 6: starfish beside it missing)
 c.save();c.translate(420,470);
 L('#5a6a70',7);c.moveTo(0,-38);c.lineTo(0,0);c.stroke();
 L('#5a6a70',6);c.moveTo(-16,-38);c.lineTo(16,-38);c.stroke();
 L('#5a6a70',6);c.moveTo(0,0);c.quadraticCurveTo(-24,2,-22,-14);c.stroke();
 L('#5a6a70',6);c.moveTo(0,0);c.quadraticCurveTo(24,2,22,-14);c.stroke();
 C(0,-40,6,'#5a6a70');
 c.restore();
 if(!f[6]){C(452,486,10,'#e2795a');
  L('#c94f2f',2);for(let i=0;i<5;i++){const a=-1.57+i*1.256;
   c.moveTo(452+Math.cos(a)*4,486+Math.sin(a)*4);
   c.lineTo(452+Math.cos(a)*12,486+Math.sin(a)*12);}
  c.stroke();}

 // floating plankton dots
 c.fillStyle='rgba(230,250,255,.5)';
 for(let i=0;i<30;i++){C(rnd()*w,rnd()*380,.8+rnd()*1.6,c.fillStyle);}
}
export default{name:'Coral Reef',paint,diffs};
