'use strict';
// Piano music from Nietzsche's world: real scores (Mutopia Project), played on a sampled concert grand.
// data/piano.json holds each piece as [seconds, key, loudness, length] for every note.
const Parlour=(()=>{let ac=null,out=null,pieces=null,bufs=new Map(),on=false,vol=.45,cur=-1,i=0,t0=0,tm=0,live=new Set(),order=[],err='',busy=null,ducked=false;const subs=new Set();const say=()=>subs.forEach(f=>f());
 try{const s=JSON.parse(localStorage.getItem('nl.piano')||'{}');on=s.on===true;if(s.vol>0&&s.vol<=1)vol=s.vol;}catch(e){}
 const keep=()=>{try{localStorage.setItem('nl.piano',JSON.stringify({on,vol}));}catch(e){}};
 const KEYS=Array.from({length:27},(_,k)=>24+3*k);const near=p=>KEYS.reduce((a,b)=>Math.abs(b-p)<Math.abs(a-p)?b:a);
 const level=()=>vol*vol*5.4*(document.body.classList.contains('reading')?.7:1)*(Beyond.Piano.live?0:1);
 async function load(c){if(!pieces){const r=await fetch('data/piano.json');if(!r.ok)throw Error('notes');pieces=await r.json();}
  const need=KEYS.filter(k=>!bufs.has(k));let j=0;const run=async()=>{while(j<need.length){const k=need[j++];const r=await fetch('piano/p'+k+'.mp3');if(!r.ok)throw Error('p'+k);const b=await c.decodeAudioData(await r.arrayBuffer());
   // skip the silence before the hammer strikes
   const d=b.getChannelData(0);let s=0;while(s<d.length&&Math.abs(d[s])<.004)s++;bufs.set(k,{b,at:Math.max(0,s/b.sampleRate-.002)});}};await Promise.all([run(),run(),run(),run()]);}
 function room(c,to){const g=c.createGain(),dry=c.createGain(),wet=c.createGain(),cv=c.createConvolver(),n=c.sampleRate*2.2|0,b=c.createBuffer(2,n,c.sampleRate);for(let k=0;k<2;k++){const d=b.getChannelData(k);let z=0;for(let j=0;j<n;j++){z+=((Math.random()*2-1)-z)*.3;d[j]=z*(1-j/n)**3.4;}}cv.buffer=b;dry.gain.value=.85;wet.gain.value=.28;g.connect(dry).connect(to);g.connect(cv).connect(wet).connect(to);return g;}
 // softer notes are darker as well as quieter, as on a real piano
 function strike(c,to,t,[,p,v,len],set){const k=near(p),B=bufs.get(k);if(!B)return;const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=B.b;s.playbackRate.value=2**((p-k)/12);f.type='lowpass';f.Q.value=.3;f.frequency.value=Math.min(12000,500+v*4200+440*2**((p-69)/12)*1.6);
  const a=v**1.5,e=t+len;g.gain.setValueAtTime(a,t);g.gain.setValueAtTime(a,e);g.gain.setTargetAtTime(0,e,.16);s.connect(f).connect(g).connect(to);s.start(t,B.at);s.stop(e+1.1);if(set){const o={s,g};set.add(o);s.onended=()=>set.delete(o);}}
 const nextUp=()=>{if(!order.length){order=pieces.map((_,k)=>k).sort(()=>Math.random()-.5);if(order[0]===cur)order.push(order.shift());}return order.shift();};
 function begin(wait){cur=nextUp();i=0;t0=ac.currentTime+wait;say();}
 function hush(f=.25){for(const o of live){try{o.g.gain.cancelScheduledValues(ac.currentTime);o.g.gain.setTargetAtTime(0,ac.currentTime,f);o.s.stop(ac.currentTime+f*6);}catch(e){}}}
 function tick(){clearTimeout(tm);if(!on||!ac||!pieces)return;const t=ac.currentTime;out.to.gain.setTargetAtTime(level(),t,.7);
  // the walk past 1889 has its own piano, so this one waits
  if(Beyond.Piano.live){if(!ducked){ducked=true;hush(.4);}t0+=.25;tm=setTimeout(tick,250);return;}ducked=false;
  const n=pieces[cur].n;while(i<n.length&&t0+n[i][0]<t+1.5){if(t0+n[i][0]>=t-.05)strike(ac,out.g,Math.max(t,t0+n[i][0]),n[i],live);i++;}
  if(i>=n.length&&!live.size)begin(6+Math.random()*5);tm=setTimeout(tick,250);}
 async function wake(){if(!on||document.hidden)return;const A=window.AudioContext||window.webkitAudioContext;if(!A){err='This browser cannot play sound here.';say();return;}
  if(!ac){ac=new A();const to=ac.createGain();to.gain.value=0;to.connect(ac.destination);out={to,g:room(ac,to)};}ac.resume().catch(()=>{});if(busy)return;err='';
  if(cur<0){busy=load(ac);say();try{await busy;}catch(e){err='The piano did not load. Switch it off and on to try again.';busy=null;say();return;}busy=null;if(!on)return say();if(document.hidden){return;}begin(.4);}tick();}
 function rest(){clearTimeout(tm);if(!ac)return;out.to.gain.cancelScheduledValues(ac.currentTime);out.to.gain.setTargetAtTime(0,ac.currentTime,.25);tm=setTimeout(()=>{if(!on||document.hidden)ac.suspend().catch(()=>{});},1500);}
 for(const e of['pointerup','keydown'])addEventListener(e,()=>{if(on&&(!ac||ac.state!=='running'||cur<0&&!err))wake();});
 document.addEventListener('visibilitychange',()=>document.hidden?rest():ac&&wake());
 return{load,room,strike,sub:f=>{subs.add(f);return()=>subs.delete(f);},set(v){on=v;keep();if(v)wake();else{rest();if(ac)hush();cur=-1;}say();},setVol(v){vol=Math.min(1,Math.max(.05,v));keep();if(on&&out)out.to.gain.setTargetAtTime(level(),ac.currentTime,.1);},
  next(){if(!on||!pieces||!ac)return;hush();begin(.7);tick();},get pieces(){return pieces},get on(){return on},get vol(){return vol},get now(){return on&&cur>=0?pieces[cur]:null},get err(){return err},get loading(){return!!busy},get state(){return ac?ac.state:'none'},get dbg(){return{cur,i,live:live.size,gain:out?out.to.gain.value:0}}};})();
