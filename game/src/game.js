// game.js — state, input, HUD, screenshot modes
import audio from './audio.js';
import Scenes from './scenes.js';
const $=id=>document.getElementById(id);
const A=$('cA'),B=$('cB'),ca=A.getContext('2d'),cb=B.getContext('2d');
const W=615,H=532;

const G={
 lv:0,found:[],flags:[],miss:0,t0:0,elapsed:0,ticks:0,score:0,
 hints:3,shots:[],over:false,markAnim:0,
};
const qs=new URLSearchParams(location.search);
const shot=qs.get('shot')||'';

function draw(){
 const sc=Scenes[G.lv];
 ca.clearRect(0,0,W,H);cb.clearRect(0,0,W,H);
 sc.paint(ca,W,H,[0,0,0,0,0,0,0]);
 sc.paint(cb,W,H,G.flags);
 // markers on both pictures
 [ca,cb].forEach(c=>{
  c.lineCap='round';
  G.found.forEach((ok,i)=>{if(!ok)return;const d=sc.diffs[i];
   const t=Date.now()/900,pw=1+Math.sin(Date.now()/300+i)*1;
   c.save();c.translate(d.x,d.y);c.rotate(t);
   c.strokeStyle='#ffdf3c';c.lineWidth=3.6;  // ring marker
   c.beginPath();c.arc(0,0,d.r+2,0,7);c.stroke();
   c.strokeStyle='#e2281e';c.lineWidth=2.2;
   c.beginPath();c.moveTo(0,-7);c.lineTo(0,7);c.moveTo(-5,-2);c.lineTo(0,7);c.lineTo(5,-2);c.stroke();
   c.restore();});
  // hint pulse
  if(G.hintR&&Date.now()-G.hintT<2500){const d=G.hintR,el=(Date.now()-G.hintT)/2500;
   c.save();c.globalAlpha=1-Math.abs(.5-el)*2;
   c.strokeStyle='#b57edc';c.lineWidth=5;c.setLineDash([9,7]);
   c.beginPath();c.arc(d.x,d.y,d.r+18+Math.sin(el*12)*7,0,7);c.stroke();c.restore();}
 });
}

function hud(){
 $('lvname').textContent=Scenes[G.lv].name;
 $('foundN').textContent=G.found.filter(Boolean).length;
 $('dots').innerHTML=Scenes[G.lv].diffs.map((_,i)=>`<i class="${G.found[i]?'on':''}"></i>`).join('');
 $('timeN').textContent=fmt(G.elapsed);
 $('missN').textContent=G.miss;$('scoreN').textContent=Math.round(G.score);
 $('hintN').textContent=G.hints;
 $('levelsel').value=G.lv;
}

function fmt(s){const m=Math.floor(s/60),ss=Math.floor(s%60);return m+':'+String(ss).padStart(2,'0');}

function start(i){
 G.lv=i;G.found=Scenes[i].diffs.map(()=>false);
 // pick which picture gets the altered flag (right one)
 G.flags=Scenes[i].diffs.map(()=>true);
 G.miss=0;G.hints=3;G.t0=performance.now();G.elapsed=0;
 G.over=false;G.score=0;G.hintR=0;
 $('overlay').hidden=true;
 hud();draw();
}

function useHint(){
 if(G.over||G.hints<=0)return audio.SFX.wrong(),0;
 const pool=Scenes[G.lv].diffs.map((d,i)=>({d,i})).filter(o=>!G.found[o.i]);
 if(!pool.length)return;
 const o=pool[Math.floor(Math.random()*pool.length)];
 G.hints--;G.hintR=o.d;G.hintT=Date.now();
 audio.SFX.hint();hud();
}

function click(pic,x,y){
 if(G.over)return;
 audio.unlock();
 const sc=Scenes[G.lv];
 const d=sc.diffs.findIndex((dd,i)=>!G.found[i]&&Math.hypot(x-dd.x,y-dd.y)<dd.r+9);
 if(d>=0){
  G.found[d]=true;audio.SFX.found();
  const pic2=pic===A?$('picB'):$('picA');
  if(G.found.filter(Boolean).length===sc.diffs.length)win();
 }else{
  G.miss++;audio.SFX.wrong();
  (pic.closest?pic:pic).classList;
  const fig=(pic===A?A:B);
  const fEl=fig.parentElement;fEl.classList.add('shake');
  setTimeout(()=>fEl.classList.remove('shake'),360);
 }
 hud();draw();
}

function win(){
 G.over=true;audio.SFX.fanfare();
 const sc=Scenes[G.lv];
 const stars=G.miss<=1&&G.hints>=2?3:G.miss<=4&&G.hints>=1?2:1;
 const lvScore=Math.max(200,Math.round(4200-G.elapsed*6-G.miss*90+G.hints*140));
 G.score=lvScore;
 // persist best
 const k='postcards_v1',db=JSON.parse(localStorage.getItem(k)||'{}');
 const e=db[G.lv]||{};
 db[G.lv]={stars:Math.max(e.stars||0,stars),score:Math.max(e.score||0,lvScore)};
 try{localStorage.setItem(k,JSON.stringify(db));}catch(e){}
 panel(Scenes[G.lv].name+' Complete!',stars,
  `Found all 7 in <b>${fmt(G.elapsed)}</b> with <b>${G.miss}</b> mistake${G.miss==1?'':'s'} and <b>${G.hints}</b> hint${G.hints==1?'':'s'} left.<br>Level score: <b>${lvScore}</b>`,[
   G.lv<2?['Next Level ▶',()=>start(G.lv+1)]:null,
   ['Replay ↻',()=>start(G.lv)],
   G.lv==2?['Finale ✉',()=>finale()]:null,
  ].filter(Boolean));
}
function finale(){
 G.over=true;
 let tot=0,cnt=0;const db=JSON.parse(localStorage.getItem('postcards_v1')||'{}');
 Object.values(db).forEach(v=>{tot+=v.score;cnt++;});
 panel('All Postcards Collected!',cnt==3?3:cnt,
  cnt<3?`You've stamped <b>${cnt}/3</b> postcards.<br>Keep exploring!`:
  `Three scenes conquered.<br>Total best-score sum: <b>${tot}</b>`,
  [['Play Again ✉',()=>{G.lv=0;start(0);}]]);
}
function panel(title,stars,body,btns){
 $('ovTitle').textContent=title;
 $('ovStars').innerHTML='<span>★</span>'.repeat(stars)+'<span class="dim">★</span>'.repeat(3-stars);
 $('ovBody').innerHTML=body;
 const bs=$('ovBtns');bs.innerHTML='';
 btns.forEach(b=>{const x=document.createElement('button');
  x.textContent=b[0];x.onclick=()=>{audio.SFX.click();b[1]();};bs.appendChild(x);});
 $('overlay').hidden=false;
}

// ---- input ----
function pos(e,cv){const r=cv.getBoundingClientRect();
 return[ (e.clientX-r.left)*(cv.width/r.width), (e.clientY-r.top)*(cv.height/r.height)];}
A.addEventListener('pointerdown',e=>{const[x,y]=pos(e,A);click(A,x,y);});
B.addEventListener('pointerdown',e=>{const[x,y]=pos(e,B);click(B,x,y);});
$('hintB').onclick=()=>{audio.unlock();useHint();};
$('restartB').onclick=()=>{audio.unlock();audio.SFX.click();start(G.lv);};
$('muteB').onclick=()=>{const m=!audio.muted;audio.setMuted(m);
 $('muteB').textContent=m?'🔇':'🔊';audio.SFX.click();};
$('levelsel').onchange=e=>{audio.unlock();start(+e.target.value);};
addEventListener('keydown',e=>{
 if(e.key=='h'||e.key=='H')useHint();
 else if(e.key=='r'||e.key=='R')start(G.lv);
 else if(e.key=='m'||e.key=='M')$('muteB').click();
 else if('123'.includes(e.key))start(+e.key-1);
});

// ---- timer ----
setInterval(()=>{if(G.over||shot)return;
 G.elapsed=(performance.now()-G.t0)/1000;hud();},500);

// ---- screenshot modes (deterministic, no input) ----
function initShot(){
 if(!shot)return false;
 const map={play:[0,3],oasis:[1,4],win:[2,3]};
 const[lv,nf]=map[shot]||[0,3];
 G.lv=lv;G.found=Scenes[lv].diffs.map((_,i)=>i<nf);
 G.flags=Scenes[lv].diffs.map(()=>true);
 G.miss=shot=='win'?1:0;G.hints=shot=='win'?2:3;
 G.elapsed=shot=='win'?142:87;G.score=shot=='win'?3650:2980;
 G.over=shot=='win';
 hud();draw();
 if(shot=='win'){
  G.found=Scenes[2].diffs.map(()=>true);draw(); // all 7 marked on reef
  panel('Coral Reef Complete!',3,
   `Found all 7 in <b>2:22</b> with <b>1</b> mistake and <b>2</b> hints left.<br>Level score: <b>3650</b> · Total: <b>9240</b>`,
   [['Next Level ▶',()=>{}],['Replay ↻',()=>{}]]);
 }
 return true;
}
if(!initShot())start(0);
