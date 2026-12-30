'use strict';
// Sounds for moving about the app, made in the browser like the wind. Leaving the mountains rises, coming home falls and takes
// its time, and a low rush of air follows the land whenever it runs past, at the speed it is running.
// Each breath is computed sample by sample: wide, dark noise whose colour glides without a step, no narrow bands (they rasp),
// a slow swell at the start and a long fade at the end.
const Sfx=(()=>{let ac=null,out=null,rush=null,tm=0,off=0,on=false,vol=.5,now=null;const ready={};
 try{const s=JSON.parse(localStorage.getItem('nl.sfx')||'{}');on=s.on===true;if(s.vol>0&&s.vol<=1)vol=s.vol;}catch(e){}
 const keep=()=>{try{localStorage.setItem('nl.sfx',JSON.stringify({on,vol}));}catch(e){}};
 const level=()=>vol*vol*4;
 // d: seconds. up: the part of it spent swelling. from, to: the colour in Hz. bend: how early the glide happens. pan: left to right.
 const KINDS={
  out:{d:2.4,up:.3,from:170,to:620,bend:.8,loud:.074,pan:[-.25,.25]},
  across:{d:1.7,up:.32,from:220,to:480,bend:.8,loud:.043,pan:[-.15,.15]},
  home:{d:5.4,up:.17,from:640,to:150,bend:.62,loud:.078,pan:[.25,-.1]},
  open:{d:1.1,up:.36,from:260,to:430,bend:1,loud:.030,pan:[-.08,.08]},
  close:{d:1.1,up:.3,from:420,to:230,bend:1,loud:.027,pan:[.08,-.08]}};
 function bake(rate,kind){const o=KINDS[kind],n=o.d*rate|0,L=new Float32Array(n),R=new Float32Array(n);const st=[0,1,2].map(()=>new Float64Array(6));const ratio=Math.log(o.to/o.from);
  let a=0,h=0,e=0,pl=.7,pr=.7;const smooth=u=>u*u*(3-2*u);
  for(let i=0;i<n;i++){if(!(i&15)){const u=i/n,f=o.from*Math.exp(ratio*smooth(Math.pow(u,o.bend)));a=1-Math.exp(-2*Math.PI*f*1.9/rate);h=1-Math.exp(-2*Math.PI*f*.45/rate);
    // a swell with no corner at either end, evened out so that a darker colour is not a quieter one
    const s=u<o.up?Math.sin(Math.PI/2*u/o.up)**2:Math.cos(Math.PI/2*(u-o.up)/(1-o.up))**2.6;e=s*o.loud*Math.sqrt(rate/f)*.62;const p=(o.pan[0]+(o.pan[1]-o.pan[0])*u+1)*Math.PI/4;pl=Math.cos(p)*1.41;pr=Math.sin(p)*1.41;}
   for(let k=0;k<3;k++){const q=st[k];q[0]+=(Math.random()*2-1-q[0])*a;q[1]+=(q[0]-q[1])*a;q[2]+=(q[1]-q[2])*a;q[3]+=(q[2]-q[3])*a;q[4]+=(q[3]-q[4])*h;q[5]=q[3]-q[4];}
   L[i]=(st[0][5]*.8+st[1][5]*.6)*e*pl;R[i]=(st[0][5]*.8+st[2][5]*.6)*e*pr;}
  return[L,R];}
 const make=(c,kind)=>{const[L,R]=bake(c.sampleRate,kind),b=c.createBuffer(2,L.length,c.sampleRate);b.getChannelData(0).set(L);b.getChannelData(1).set(R);return b;};
 function play(c,to,buf,t){const s=c.createBufferSource(),g=c.createGain();s.buffer=buf;s.connect(g).connect(to);s.start(t);return{s,g,end:t+buf.duration};}
 // the land running past
 function wake(){if(!on||document.hidden)return null;const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;clearTimeout(off);
  if(!ac){ac=new A();out=ac.createGain();out.gain.value=level();out.connect(ac.destination);
   const g=ac.createGain(),s=ac.createBufferSource(),f=[0,1].map(()=>{const x=ac.createBiquadFilter();x.type='lowpass';x.frequency.value=220;x.Q.value=.3;return x;}),h=ac.createBiquadFilter();h.type='highpass';h.frequency.value=110;h.Q.value=.3;g.gain.value=0;s.buffer=Wind.noise(ac,7);s.loop=true;s.connect(h).connect(f[0]).connect(f[1]).connect(g).connect(out);s.start();rush={g,f};}
  out.gain.setTargetAtTime(level(),ac.currentTime,.2);if(!tm)tm=setInterval(follow,80);return ac.state==='running'?Promise.resolve():ac.resume().catch(()=>{});}
 let was=0;function follow(){if(!rush||ac.state!=='running')return;const S=Scene.s,w=S.still||!S.run?0:Math.min(1,Math.abs(S.wind)/1.5),t=ac.currentTime,v=w<.15?0:.3*((w-.15)/.85)**1.6;rush.g.gain.setTargetAtTime(v,t,v>was?.3:.7);was=v;for(const f of rush.f)f.frequency.setTargetAtTime(220+330*w,t,.4);}
 function go(kind){const p=wake();if(p)p.then(()=>{if(!on||ac.state!=='running')return;const t=ac.currentTime+.02;
   // a new breath takes over from the last one gently
   if(now&&now.end>t){now.g.gain.setTargetAtTime(0,t,.22);try{now.s.stop(t+1.6);}catch(e){}}
   now=play(ac,out,ready[kind]||make(ac,kind),t);delete ready[kind];setTimeout(()=>{for(const k in KINDS)if(!ready[k]&&ac)setTimeout(()=>{if(!ready[k])ready[k]=make(ac,k);},60);},3000);});}
 function rest(){if(!ac)return;out.gain.setTargetAtTime(0,ac.currentTime,.18);clearTimeout(off);off=setTimeout(()=>{if(!on||document.hidden){clearInterval(tm);tm=0;ac.suspend().catch(()=>{});}},1100);}
 // a browser lets a page make sound only after the reader has pressed something
 for(const e of['pointerup','keydown'])addEventListener(e,()=>{if(on&&(!ac||ac.state!=='running'))wake();},true);
 document.addEventListener('visibilitychange',()=>document.hidden?rest():ac&&wake());
 return{go,bake,KINDS,set(v){on=v;keep();if(v)go('out');else rest();},setVol(v){vol=Math.min(1,Math.max(.05,v));keep();if(ac)out.gain.setTargetAtTime(level(),ac.currentTime,.1);},get on(){return on},get vol(){return vol},get level(){return level()},get state(){return ac?ac.state:'none'},get rush(){return rush?rush.g.gain.value:0},get last(){return now&&now.s.buffer.duration}};})();
