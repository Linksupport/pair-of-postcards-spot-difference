// audio.js — WebAudio-synthesized SFX; AudioContext starts after first gesture
const A={ctx:null,muted:false};
const ac=()=>{if(!A.ctx){const C=window.AudioContext||window.webkitAudioContext;
 if(C)A.ctx=new C();}return A.ctx;};

function tone(f,t0,dur,type,vol,slide){
 const c=ac();if(!c||A.muted)return;
 const o=c.createOscillator(),g=c.createGain();
 o.type=type||'sine';o.frequency.setValueAtTime(f,t0);
 if(slide)o.frequency.exponentialRampToValueAtTime(slide,t0+dur);
 g.gain.setValueAtTime(0,t0);
 g.gain.linearRampToValueAtTime(vol,t0+.015);
 g.gain.exponentialRampToValueAtTime(.0001,t0+dur);
 o.connect(g);g.connect(c.destination);
 o.start(t0);o.stop(t0+dur+.05);
}

const SFX={
 click(){const c=ac();if(c)tone(660,c.currentTime,.06,'triangle',.12);},
 found(){const c=ac();if(!c)return;const t=c.currentTime;
  [523.25,659.25,783.99,1046.5].forEach((f,i)=>  // rising arpeggio chime
   tone(f,t+i*.09,.22,'sine',.16));},
 wrong(){const c=ac();if(!c)return;const t=c.currentTime;
  tone(180,t,.18,'sawtooth',.14,110);
  tone(140,t+.06,.16,'square',.09);},
 hint(){const c=ac();if(!c)return;const t=c.currentTime;
  tone(880,t,.1,'sine',.12,1320);
  tone(1108,t+.09,.16,'sine',.12,1660);},
 fanfare(){const c=ac();if(!c)return;const t=c.currentTime;
  [[523,0],[659,.12],[784,.24],[1047,.36],[784,.5],[1047,.62]]
  .forEach(v=>tone(v[0],t+v[1],.28,'triangle',.15));
  tone(261,t,.7,'sine',.1);},
};

export default{SFX,A,
 // unlock on first gesture
 unlock(){const c=ac();if(c&&c.state==='suspended')c.resume();
  if(c&&!A._t){A._t=1;SFX.click();}},
 setMuted(m){A.muted=!!m;},
 get muted(){return A.muted;}
};
