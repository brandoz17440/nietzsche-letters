'use strict';
// Sounds for moving about the app, made in the browser like the wind. Leaving the mountains rises, coming home falls and takes
// its time, and a rush of air follows the land whenever it runs past, at the speed it is running.
const Sfx=(()=>{let ac=null,out=null,src=null,rush=null,tm=0,on=false,vol=.5;
 try{const s=JSON.parse(localStorage.getItem('nl.sfx')||'{}');on=s.on===true;if(s.vol>0&&s.vol<=1)vol=s.vol;}catch(e){}
 const keep=()=>{try{localStorage.setItem('nl.sfx',JSON.stringify({on,vol}));}catch(e){}};
 const level=()=>vol*vol*3.2;
 const band=(c,f,q)=>{const x=c.createBiquadFilter();x.type='bandpass';x.frequency.value=f;x.Q.value=q;return x;};
 const curve=(p,pts,t,d,n=48)=>{const a=new Float32Array(n+1);for(let i=0;i<=n;i++){const u=i/n;let k=0;while(k<pts.length-2&&u>pts[k+1][0])k++;const[A,B]=[pts[k],pts[k+1]];const w=Math.min(1,Math.max(0,(u-A[0])/(B[0]-A[0])));a[i]=A[1]+(B[1]-A[1])*w*w*(3-2*w);}p.setValueCurveAtTime(a,t,d);};
 // One breath of air. A wide band gives the body and two narrow ones the hollow note that glides, so it never turns to hiss.
 function breath(c,to,noise,t,o){const g=c.createGain(),lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=o.top;lp.Q.value=.3;g.gain.value=0;curve(g.gain,o.swell.map(([u,v])=>[u,v*o.loud]),t,o.d);
  const pan=c.createStereoPanner?c.createStereoPanner():null;if(pan){pan.pan.setValueAtTime(o.pan[0],t);pan.pan.linearRampToValueAtTime(o.pan[1],t+o.d);g.connect(lp).connect(pan).connect(to);}else g.connect(lp).connect(to);
  for(const[mul,q,a]of[[.8,.75,.8],[1,5,1.5],[1.5,7,.8]]){const s=c.createBufferSource(),b=band(c,200,q),v=c.createGain();s.buffer=noise;s.loop=true;v.gain.value=a;curve(b.frequency,o.pitch.map(([u,f])=>[u,f*mul]),t,o.d);s.connect(b).connect(v).connect(g);s.start(t,Math.random()*(noise.duration-1));s.stop(t+o.d+.05);}}
 const KINDS={
  // off the summit and into a section
  out:{d:1.15,loud:1,top:2600,pan:[-.25,.3],pitch:[[0,170],[.7,1250],[1,1500]],swell:[[0,0],[.42,1],[.6,.75],[1,0]]},
  // from one section to another
  across:{d:.75,loud:.5,top:2200,pan:[-.2,.2],pitch:[[0,300],[1,1050]],swell:[[0,0],[.4,1],[1,0]]},
  // home: down out of the height while the fog lifts
  home:{d:3.6,loud:1.05,top:2300,pan:[.3,-.1],pitch:[[0,1350],[.16,1100],[.55,360],[1,120]],swell:[[0,0],[.13,1],[.3,.72],[.62,.3],[1,0]]}};
 // a sheet of paper lifted, or laid down again: a few dry flecks inside a soft brush
 function paper(c,to,noise,t,up){const d=up?.34:.26,g=c.createGain(),h=c.createBiquadFilter(),l=c.createBiquadFilter(),s=c.createBufferSource();h.type='highpass';h.frequency.value=700;l.type='lowpass';l.frequency.setValueAtTime(up?1900:3400,t);l.frequency.exponentialRampToValueAtTime(up?3800:1500,t+d);
  const n=40,a=new Float32Array(n+1);for(let i=1;i<n;i++){const u=i/n;a[i]=.42*Math.sin(Math.PI*Math.pow(u,.7))**1.5*(.45+.55*Math.random());}g.gain.value=0;g.gain.setValueCurveAtTime(a,t,d);s.buffer=noise;s.connect(h).connect(l).connect(g).connect(to);s.start(t,Math.random()*(noise.duration-1));s.stop(t+d+.05);}
 function play(c,to,noise,t,kind){if(kind==='open'||kind==='close')paper(c,to,noise,t,kind==='open');else breath(c,to,noise,t,KINDS[kind]);}
 // the land running past
 function wake(){if(!on||document.hidden)return null;const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;
  if(!ac){ac=new A();src=Wind.noise(ac,5);out=ac.createGain();out.gain.value=level();out.connect(ac.destination);
   const g=ac.createGain(),s=ac.createBufferSource(),a=band(ac,260,.8),b=band(ac,420,4),p=ac.createStereoPanner?ac.createStereoPanner():ac.createGain();g.gain.value=0;s.buffer=src;s.loop=true;s.connect(a).connect(g);s.connect(b).connect(g);g.connect(p).connect(out);s.start();rush={g,a,b,p};}
  if(!tm)tm=setInterval(follow,60);return ac.state==='running'?Promise.resolve():ac.resume().catch(()=>{});}
 function follow(){if(!rush||ac.state!=='running')return;const S=Scene.s,w=S.still||!S.run?0:Math.min(1,Math.abs(S.wind)/1.5),t=ac.currentTime;rush.g.gain.setTargetAtTime(w<.12?0:.95*(w-.12)**1.5,t,.09);rush.a.frequency.setTargetAtTime(230+620*w,t,.12);rush.b.frequency.setTargetAtTime(330+900*w,t,.12);if(rush.p.pan)rush.p.pan.setTargetAtTime(-Math.sign(S.wind)*.35*w,t,.2);}
 function go(kind){const p=wake();if(p)p.then(()=>{if(on&&ac.state==='running')play(ac,out,src,ac.currentTime+.01,kind);});}
 function rest(){clearInterval(tm);tm=0;if(ac)ac.suspend().catch(()=>{});}
 // a browser lets a page make sound only after the reader has pressed something
 for(const e of['pointerup','keydown'])addEventListener(e,()=>{if(on&&(!ac||ac.state!=='running'))wake();},true);
 document.addEventListener('visibilitychange',()=>document.hidden?rest():ac&&wake());
 return{go,play,KINDS,set(v){on=v;keep();if(v)go('out');else rest();},setVol(v){vol=Math.min(1,Math.max(.05,v));keep();if(ac)out.gain.setTargetAtTime(level(),ac.currentTime,.05);},get on(){return on},get vol(){return vol},get level(){return level()},get state(){return ac?ac.state:'none'},get rush(){return rush?rush.g.gain.value:0}};})();
