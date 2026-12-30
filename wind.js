'use strict';
// Mountain wind, made in the browser from filtered noise. It never repeats, and it swells a little when the walker moves.
const Wind=(()=>{let ac=null,g=null,tm=0,on=false,vol=.4;
 try{const s=JSON.parse(localStorage.getItem('nl.wind')||'{}');on=s.on===true;if(s.vol>0&&s.vol<=1)vol=s.vol;}catch(e){}
 const keep=()=>{try{localStorage.setItem('nl.wind',JSON.stringify({on,vol}));}catch(e){}};
 function noise(c,sec){const n=c.sampleRate*sec|0,f=c.sampleRate|0,b=c.createBuffer(2,n,c.sampleRate);
  for(let k=0;k<2;k++){const d=b.getChannelData(k),x=new Float32Array(n+f);let p0=0,p1=0,p2=0;for(let i=0;i<n+f;i++){const w=Math.random()*2-1;p0=.99765*p0+w*.0990460;p1=.963*p1+w*.2965164;p2=.57*p2+w*1.0526913;x[i]=(p0+p1+p2+w*.1848)*.16;}
   for(let i=0;i<n;i++)d[i]=x[i+f];for(let i=0;i<f;i++){const a=i/f;d[n-f+i]=x[n+i]*Math.sqrt(1-a)+x[i]*Math.sqrt(a);}}return b;}
 // A few hollow tones that slide with each gust, over a low bed of moving air. Every tone keeps its own weather,
 // so they rise at different moments and from different sides, and fall away almost to silence between gusts.
 function build(c,to){const out=c.createGain();out.gain.value=0;const soft=[0,1].map(()=>{const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=1300;f.Q.value=.5;return f;});soft[0].connect(soft[1]).connect(out);out.connect(to);
  const src=noise(c,19);const tap=at=>{const s=c.createBufferSource();s.buffer=src;s.loop=true;s.start(0,at);return s;};
  const hp=c.createBiquadFilter(),lp=c.createBiquadFilter(),bed=c.createGain();hp.type='highpass';hp.frequency.value=95;lp.type='lowpass';lp.frequency.value=210;lp.Q.value=.4;bed.gain.value=.1;tap(0).connect(hp).connect(lp).connect(bed).connect(soft[0]);
  const V=[[215,3.2,2.3,-.35],[345,4.2,2.7,.4],[520,5.5,2.5,-.15],[790,8,1.3,.25]].map(([f,q,a,pan],k)=>{const b=[0,1].map(()=>{const x=c.createBiquadFilter();x.type='bandpass';x.frequency.value=f;x.Q.value=q;return x;}),v=c.createGain();v.gain.value=0;tap(3+k*4).connect(b[0]).connect(b[1]).connect(v);if(c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=pan;v.connect(p).connect(soft[0]);}else v.connect(soft[0]);return{b,v,f,a,k,s:.2,at:0,was:0};});
  let air=.5,airAt=0;
  return{out,gust(t,push){if(t>=airAt){air=Math.random()<.35?.08+Math.random()*.15:.4+Math.random()*.6;airAt=t+3.5+Math.random()*5;bed.gain.setTargetAtTime(.05+.16*air,t,2.2);}
   for(const o of V){if(t>=o.at){o.s=Math.min(1.2,air*(.45+Math.random()*.75)*(o.k===3?Math.random()*1.1:1)+push);o.at=t+1.6+Math.random()*3;const g=o.f*(.70+.60*o.s+Math.random()*.08);o.b.forEach(x=>x.frequency.setTargetAtTime(g,t,1.1+Math.random()*.7));}
    const flick=1+(Math.random()-.5)*.35;const goal=o.a*Math.max(0,o.s)**1.9*flick;o.v.gain.setTargetAtTime(goal,t,goal>o.was?.75:1.35);o.was=goal;}
   return .35+Math.random()*.4;}};}
 const level=()=>vol*vol*1.5*(document.body.classList.contains('reading')?.6:1)*(Beyond.Piano.live?.45:1);
 function tick(){clearTimeout(tm);if(!on||!ac)return;const t=ac.currentTime;g.out.gain.setTargetAtTime(level(),t,.9);if(t>=next)next=t+g.gust(t,Math.min(.4,Math.abs(Scene.s.wind)*.35));tm=setTimeout(tick,300);}
 let next=0;
 function wake(){if(!on||document.hidden)return;const A=window.AudioContext||window.webkitAudioContext;if(!A)return;if(!ac){ac=new A();g=build(ac,ac.destination);}ac.resume().catch(()=>{});tick();}
 function rest(){clearTimeout(tm);if(!ac)return;g.out.gain.cancelScheduledValues(ac.currentTime);g.out.gain.setTargetAtTime(0,ac.currentTime,.4);tm=setTimeout(()=>{if(!on||document.hidden)ac.suspend().catch(()=>{});},1800);}
 // a browser lets a page make sound only after the reader has pressed something
 for(const e of['pointerup','keydown'])addEventListener(e,()=>{if(on&&(!ac||ac.state!=='running'))wake();});
 document.addEventListener('visibilitychange',()=>document.hidden?rest():ac&&wake());
 return{build,noise,set(v){on=v;keep();v?wake():rest();},setVol(v){vol=Math.min(1,Math.max(.05,v));keep();if(on&&ac)g.out.gain.setTargetAtTime(level(),ac.currentTime,.1);},get on(){return on},get vol(){return vol},get state(){return ac?ac.state:'none'},get gain(){return g?g.out.gain.value:0}};})();
