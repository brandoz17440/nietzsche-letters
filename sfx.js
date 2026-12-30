'use strict';
// Sounds for moving about the app, made in the browser like the wind. Leaving the mountains rises, coming home falls and takes
// its time, and a low rush of air follows the land whenever it runs past, at the speed it is running.
// Everything is computed sample by sample, with no recordings: a wide roar of dark air, a deep soft landing, a low trembling under
// it and a long fade. No narrow bands of noise, because they rasp.
const Sfx=(()=>{let ac=null,out=null,rush=null,tm=0,off=0,on=false,vol=.5,now=null;const ready={};
 try{const s=JSON.parse(localStorage.getItem('nl.sfx')||'{}');on=s.on===true;if(s.vol>0&&s.vol<=1)vol=s.vol;}catch(e){}
 const keep=()=>{try{localStorage.setItem('nl.sfx',JSON.stringify({on,vol}));}catch(e){}};
 const level=()=>vol*vol*3.2;
 // Each sound is a list of layers. air: wide dark noise [start, seconds, colour from, to, swell, loudness]. thump: a low note that
 // falls [start, seconds, from Hz, to Hz, loudness, seconds to swell]. ground: a low trembling [start, seconds, swell, loudness].
 const KINDS={
  // down into a section: a roar of air, a first soft beat, then the landing
  out:{d:2.3,air:[[0,.66,330,620,.4,1.05],[.3,.95,560,250,.22,.62]],thump:[[.04,.5,120,66,.3,.07],[.38,1,150,56,.52,.07]],ground:[[.08,1.5,.25,.4]],room:.34},
  // between sections: the same, lighter and with no landing
  across:{d:1.5,air:[[0,.8,300,520,.4,.55]],thump:[[.24,.7,118,62,.22,.08]],ground:[],room:.3},
  // back up to the mountains: a longer draw of air, a beat, a second breath above it, the landing, and a slow roll away with the fog
  home:{d:4.2,air:[[0,1.15,300,600,.6,.85],[.42,.75,820,1050,.5,.2],[.74,2.5,520,190,.12,.6]],thump:[[.26,.6,140,64,.26,.08],[.84,1.4,138,54,.52,.08]],ground:[[.3,3.2,.2,.4]],room:.42},
  open:{d:1,air:[[0,.8,280,430,.38,.24]],thump:[],ground:[],room:.2},
  close:{d:1,air:[[0,.8,420,250,.3,.22]],thump:[],ground:[],room:.2}};
 const TAU=Math.PI*2,smooth=u=>{u=Math.min(1,Math.max(0,u));return u*u*(3-2*u);},hump=(u,a,p)=>u<a?Math.sin(Math.PI/2*u/a)**2:Math.cos(Math.PI/2*(u-a)/(1-a))**p;
 function bake(r,kind){const o=KINDS[kind],N=o.d*r|0,L=new Float32Array(N),R=new Float32Array(N);
  for(const[t0,d,from,to,up,loud]of o.air){const s=t0*r|0,n=d*r|0,q=[new Float64Array(6),new Float64Array(6)];let a=0,h=0,e=0;for(let i=0;i<n&&s+i<N;i++){if(!(i&15)){const u=i/n,f=from*Math.exp(Math.log(to/from)*smooth(u));a=1-Math.exp(-TAU*f*2.1/r);h=1-Math.exp(-TAU*f*.42/r);e=hump(u,up,1.9)*loud*Math.sqrt(r/f)*.09;}
   for(const z of q){z[0]+=(Math.random()*2-1-z[0])*a;z[1]+=(z[0]-z[1])*a;z[2]+=(z[1]-z[2])*a;z[3]+=(z[2]-z[3])*a;z[4]+=(z[3]-z[4])*h;}L[s+i]+=(q[0][3]-q[0][4])*e;R[s+i]+=(q[1][3]-q[1][4])*e;}}
  for(const[t0,d,from,to,loud,soft]of o.ground.map(g=>[g[0],g[1],0,0,g[3],g[2]])){const s=t0*r|0,n=d*r|0,a=1-Math.exp(-TAU*130/r),h=1-Math.exp(-TAU*45/r),w=1-Math.exp(-TAU*6/r),q=new Float64Array(6);let k=0;for(let i=0;i<n&&s+i<N;i++){q[0]+=(Math.random()*2-1-q[0])*a;q[1]+=(q[0]-q[1])*a;q[2]+=(q[1]-q[2])*h;q[3]+=(Math.random()*2-1-q[3])*a;q[4]+=(q[3]-q[4])*a;q[5]+=(q[4]-q[5])*h;k+=(Math.random()*2-1-k)*w;const e=hump(i/n,soft,2)*loud*(.7+Math.min(.8,Math.abs(k)*20))*3.2;L[s+i]+=(q[1]-q[2])*e;R[s+i]+=((q[4]-q[5])*.75+(q[1]-q[2])*.45)*e;}}
  // the landing, gently overdriven so that a phone speaker can carry it
  for(const[t0,d,from,to,loud,soft]of o.thump){const s=t0*r|0,n=d*r|0;let ph=0;for(let i=0;i<n&&s+i<N;i++){const t=i/r;ph+=TAU*(to+(from-to)*Math.exp(-t*11))/r;const e=Math.sin(Math.PI/2*Math.min(1,t/soft))**2*Math.exp(-t*2.6/d)*Math.cos(Math.PI/2*i/n);const v=Math.tanh(2.6*e*(Math.sin(ph)+.3*Math.sin(2*ph)))*loud*.105;L[s+i]+=v;R[s+i]+=v*.94;}}
  // a dark hall: eight echoes that feed one another
  const T=[.0297,.0371,.0411,.0437,.0531,.0613,.0677,.0739].map(t=>({b:new Float32Array(t*r|0),i:0,l:0})),g=.83;for(let i=0;i<N;i++){let sum=0;const v=T.map(x=>{x.l+=(x.b[x.i]-x.l)*.16;return x.l;});for(const x of v)sum+=x;sum*=.25;for(let k=0;k<8;k++){const x=T[k];x.b[x.i]=(k&1?R[i]:L[i])+(v[k]-sum)*g;x.i=(x.i+1)%x.b.length;}
   const f=smooth((N-i)/(.7*r))*smooth(i/(.05*r));L[i]=Math.tanh((L[i]+(v[0]-v[2]+v[4]-v[6])*o.room*1.5)*1.2*f)/1.2;R[i]=Math.tanh((R[i]+(v[1]-v[3]+v[5]-v[7])*o.room*1.5)*1.2*f)/1.2;}
  return[L,R];}
 const make=(c,kind)=>{const[L,R]=bake(c.sampleRate,kind),b=c.createBuffer(2,L.length,c.sampleRate);b.getChannelData(0).set(L);b.getChannelData(1).set(R);return b;};
 function play(c,to,buf,t){const s=c.createBufferSource(),g=c.createGain();s.buffer=buf;s.connect(g).connect(to);s.start(t);return{s,g,end:t+buf.duration};}
 // the land running past
 function wake(){if(!on||document.hidden)return null;const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;clearTimeout(off);
  if(!ac){ac=new A();out=ac.createGain();out.gain.value=level();out.connect(ac.destination);
   const g=ac.createGain(),s=ac.createBufferSource(),f=[0,1].map(()=>{const x=ac.createBiquadFilter();x.type='lowpass';x.frequency.value=220;x.Q.value=.3;return x;}),h=ac.createBiquadFilter();h.type='highpass';h.frequency.value=110;h.Q.value=.3;g.gain.value=0;s.buffer=Wind.noise(ac,7);s.loop=true;s.connect(h).connect(f[0]).connect(f[1]).connect(g).connect(out);s.start();rush={g,f};let k=0;for(const x of['out','home','across','open','close'])setTimeout(()=>{if(!ready[x])ready[x]=make(ac,x);},350*++k);}
  out.gain.setTargetAtTime(level(),ac.currentTime,.2);if(!tm)tm=setInterval(follow,80);return ac.state==='running'?Promise.resolve():ac.resume().catch(()=>{});}
 let was=0;function follow(){if(!rush||ac.state!=='running')return;const S=Scene.s,w=S.still||!S.run?0:Math.min(1,Math.abs(S.wind)/1.5),t=ac.currentTime,v=w<.15?0:.3*((w-.15)/.85)**1.6;rush.g.gain.setTargetAtTime(v,t,v>was?.3:.7);was=v;for(const f of rush.f)f.frequency.setTargetAtTime(220+330*w,t,.4);}
 function go(kind){const p=wake();if(p)p.then(()=>{if(!on||ac.state!=='running')return;const t=ac.currentTime+.02;
   // a new breath takes over from the last one gently
   if(now&&now.end>t){now.g.gain.setTargetAtTime(0,t,.22);try{now.s.stop(t+1.6);}catch(e){}}
   now=play(ac,out,ready[kind]=ready[kind]||make(ac,kind),t);});}
 function rest(){if(!ac)return;out.gain.setTargetAtTime(0,ac.currentTime,.18);clearTimeout(off);off=setTimeout(()=>{if(!on||document.hidden){clearInterval(tm);tm=0;ac.suspend().catch(()=>{});}},1100);}
 // a browser lets a page make sound only after the reader has pressed something
 for(const e of['pointerup','keydown'])addEventListener(e,()=>{if(on&&(!ac||ac.state!=='running'))wake();},true);
 document.addEventListener('visibilitychange',()=>document.hidden?rest():ac&&wake());
 return{go,bake,KINDS,set(v){on=v;keep();if(v)go('out');else rest();},setVol(v){vol=Math.min(1,Math.max(.05,v));keep();if(ac)out.gain.setTargetAtTime(level(),ac.currentTime,.1);},get on(){return on},get vol(){return vol},get level(){return level()},get state(){return ac?ac.state:'none'},get rush(){return rush?rush.g.gain.value:0},get last(){return now&&now.s.buffer.duration}};})();
