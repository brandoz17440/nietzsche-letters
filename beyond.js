'use strict';
// Past 1889. There are no letters after January 1889, so there are no summits, but he lived until 25 August 1900.
// Reached by pressing on three times at the last summit. Every statement here has a source, listed on the last card. The walk ends with a climb (ascent.js).
const Beyond=(()=>{
const STEPS=[ // year, how high the fog stands, date line, text, letter it comes from
{y:1889,v:.06,d:'3 January, Turin',t:'He breaks down at the age of 44. Franz Overbeck brings him to a clinic in Basel, and his mother has him moved to another in Jena.'},
{y:1890,v:.12,d:'31 January, Jena',t:'Peter Gast brings him a bag of six doughnuts. Nietzsche sets them aside, because he wants to play the piano first and they would make his fingers sticky. He improvises, and Gast hears no wrong note.',l:'PGF-1890,10',play:true},
{y:1891,v:.20,d:'5 February, Naumburg',t:'He lives with his mother now. Gast finds him tanned and strong in body, while his mind sinks. They drive out to Schulpforta, his old school. He will not set foot across the threshold.',l:'PGF-1891,13'},
{y:1892,v:.28,d:'Naumburg',t:'A steam tram opens between the station and his mother’s house. He watches it from the veranda. A local account calls him its most prominent passenger.'},
{y:1894,v:.36,d:'Naumburg',t:'His sister founds an archive for his papers. In October he turns 50.'},
{y:1896,v:.40,d:'27 November, Frankfurt',t:'Richard Strauss conducts the first performance of Also sprach Zarathustra. The man who wrote the book is alive, at home with his mother in Naumburg.'},
{y:1897,v:.45,d:'20 April, Naumburg',t:'His mother dies. She has nursed him for seven years. His sister moves him to the Villa Silberblick in Weimar.'},
{y:1899,v:.47,d:'Weimar',t:'At least two strokes in 1898 and 1899 take his speech and his power to walk. He lives on.'},
{y:1900,v:.10,d:'25 August, Weimar',t:'He dies around noon, aged 55. He has lived 4,251 days since Turin.'}];
const SRC=[['Stanford Encyclopedia of Philosophy','https://plato.stanford.edu/entries/nietzsche-life-works/'],['Wikipedia, Friedrich Nietzsche (the clinics and the strokes)','https://en.wikipedia.org/wiki/Friedrich_Nietzsche'],['f-nietzsche.de, on the Naumburg tram','http://www.f-nietzsche.de/krank.htm'],['Weimarweb, on the archive and the villa','https://www.weimarweb.com/en/people/friedrich-nietzsche'],['Boston Symphony Orchestra, on the Strauss premiere','https://bso.org/works/strauss-also-sprach-zarathustra'],['Nietzsche Source, Schopenhauer als Erzieher','http://www.nietzschesource.org/texts/eKGWB/SE'],['nietzsche-poparts.ch, on his mother’s death','https://www.nietzsche-poparts.ch/en/posts/franzchen-heisst-sie-franzchen-heisst-sie']];
let on=false,i=0,o=null;const box=()=>document.querySelector('#beyond');
// the words drift in once. A style rule would play it again whenever the page is laid out afresh.
const drift=n=>{if(!Scene.s.still)n.querySelector('.in')?.animate([{opacity:0,transform:'translateX(26px)'},{opacity:1,transform:'none'}],{duration:1100,easing:'cubic-bezier(.2,.7,.2,1)'});};

/* ---------- the piano: original music, made up as it goes, thinner with every year ---------- */
const Piano=(()=>{let ac=null,out=null,tm=0,bar=0,next=0,thin=0,live=false;const hz=m=>440*2**((m-69)/12);
 const CH=[[45,57,60,64,71],[41,53,60,64,69],[50,57,62,65,72],[40,56,59,62,68],[45,55,60,64,72],[46,53,62,65,69],[43,55,59,62,65],[48,55,60,64,71]];
 function note(c,to,t,m,v,len){const g=c.createGain(),f=hz(m);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.setTargetAtTime(v*.32,t+.01,.28);g.gain.setTargetAtTime(0,t+.5,len);g.connect(to);
  [1,.42,.2,.1,.05].forEach((a,k)=>{const n=k+1,q=f*n*Math.sqrt(1+.0004*n*n);if(q>9000)return;const w=c.createOscillator(),h=c.createGain();w.frequency.value=q;h.gain.setValueAtTime(a,t);h.gain.setTargetAtTime(a*.12,t+.02,.9/n);w.connect(h).connect(g);w.start(t);w.stop(t+.6+len*5);});}
 function room(c){const mix=c.createGain(),dry=c.createGain(),wet=c.createGain(),cv=c.createConvolver(),n=c.sampleRate*2.6|0,b=c.createBuffer(2,n,c.sampleRate);for(let k=0;k<2;k++){const d=b.getChannelData(k);let z=0;for(let j=0;j<n;j++){z+=((Math.random()*2-1)-z)*.35;d[j]=z*(1-j/n)**3.2;}}cv.buffer=b;dry.gain.value=.75;wet.gain.value=.5;mix.gain.value=.5;mix.connect(dry).connect(c.destination);mix.connect(cv).connect(wet).connect(c.destination);return mix;}
 // one bar: a rolled left hand and a searching right hand; "thin" drops notes until single tones remain
 function phrase(c,to,t,n,th){const ch=CH[n%8],len=3.5+th*2.2,keep=()=>Math.random()>th*.85;note(c,to,t,ch[0],.17-.05*th,1.5);
  [1,2,3,2].forEach((k,j)=>{if(keep())note(c,to,t+(j+1)*len/6+Math.random()*.03,ch[k],.075+Math.random()*.02,.8);});
  const m=n%4===3?1:2+(Math.random()*2|0);for(let k=0;k<m;k++)if(k===0&&th<.8||keep()){const top=ch[4-(Math.random()*2|0)]+12,at=t+len*(k/m)+.12+Math.random()*.08;if(Math.random()<.4&&th<.6)note(c,to,at-.16,top-1,.05,.25);note(c,to,at,top,.12+Math.random()*.04,1.1);}
  return len;}
 function tick(){if(!live)return;while(next<ac.currentTime+1.2)next+=phrase(ac,out,next,bar++,thin);tm=setTimeout(tick,350);}
 return{phrase,room,get live(){return live},year:y=>thin=Math.min(1,Math.max(0,(y-1890)/9)),
  play(){const A=window.AudioContext||window.webkitAudioContext;if(!A)return false;if(!ac){ac=new A();out=room(ac);}ac.resume();out.gain.cancelScheduledValues(ac.currentTime);out.gain.setTargetAtTime(1.3,ac.currentTime,.1);live=true;next=ac.currentTime+.15;tick();return true;},
  stop(end){if(!live)return;live=false;clearTimeout(tm);if(end){const t=Math.max(next,ac.currentTime+.2);[45,57,64,69,73].forEach((m,k)=>note(ac,out,t+k*.22,m,.1,2.2));}else out.gain.setTargetAtTime(0,ac.currentTime,.35);}};})();

// two lines from "Schopenhauer as Educator": for the climb and for the ascent
const SE=[['There is one single path in the world that no one can walk but you. Where does it lead? Do not ask. Walk it.',1],['Your true nature does not lie hidden deep within you, but immeasurably high above you.',1]];
function finale(){const{el}=o,b=box(),S=Scene.s;b.classList.add('fin');Ascent.stop();S.tx=(o.last+12.4)*Scene.SP;
 const btn=(c,t,f)=>el('button',{class:c,type:'button',onclick:f},t),say=el('div'),bar=el('div',{class:'bar',style:'margin:0'},btn('plain','Return to the letters',leave));b.replaceChildren(say,bar);
 Ascent.start((q,done,was)=>{if(Math.floor(was)!==q||was<0)say.replaceChildren(el('div',{class:'in'},el('blockquote',{},'“'+SE[q][0]+'”'),el('p',{class:'tx'},'Schopenhauer as Educator, 1874, section\u00a0'+SE[q][1]+'.')));if(Math.floor(was)!==q||was<0)drift(say);
  if(done&&bar.children.length<2){bar.append(btn('plain','Watch again',finale));b.append(el('details',{},el('summary',{},'Sources'),el('p',{},'Peter Gast to Carl Fuchs, 1 February 1890 and 5 February 1891.'),...SRC.map(([t,h])=>el('p',{},el('a',{href:h},t)))));}});
 bar.querySelector('button').focus({preventScroll:true});}
function paint(){if(i>STEPS.length)return finale();Ascent.stop();box().classList.remove('fin');const{el,go,has}=o,b=box(),s=STEPS[i],S=Scene.s,end=i===STEPS.length;const y=end?1900:s.y;
 S.tx=(o.last+y-1889+(end?.10:0)+.12)*Scene.SP;S.tveil=end?0:s.v;S.tcy=innerWidth/innerHeight<.8?-1.7:0;S.dirty=true;Piano.year(y);if(y===1900&&Piano.live)Piano.stop(true);
 const btn=(c,t,f)=>el('button',{class:c,type:'button',onclick:f},t);const bar=el('div',{class:'bar',style:'margin:0'});
 if(end){b.replaceChildren(el('div',{class:'in'},el('blockquote',{},'“All the world already thinks us drowned, but there we are, coming up again and again.”'),el('p',{class:'tx'},'To Paul Rée, from Sils-Maria, 8 July 1881.')),bar);
  bar.append(btn('solid','Climb with him',()=>move(1)),btn('plain','Read that letter',()=>go('l-BVN-1881-124')));}
 else{b.replaceChildren(el('div',{class:'in'},el('div',{class:'yr'},String(s.y)),el('p',{class:'dy'},s.d),el('p',{class:'tx'},s.t)),bar);bar.append(btn('solid','Go on',()=>move(1)));
  if(s.play){const pb=btn('plain',Piano.live?'Quiet':'Let him play',()=>{if(Piano.live)Piano.stop();else if(!Piano.play())pb.hidden=true;pb.textContent=Piano.live?'Quiet':'Let him play';cr.hidden=!Piano.live;});const cr=el('p',{style:'margin:10px 0 0;font-size:14px',hidden:!Piano.live},'The app makes this music up as it plays. It is not a piece by Nietzsche.');bar.append(pb);b.append(cr);}
  else if(Piano.live)bar.append(btn('plain','Quiet',e=>{Piano.stop();e.currentTarget.remove();}));
  if(s.l&&has(s.l))bar.append(btn('plain','Read Gast’s letter',()=>go('l-'+s.l.replace(/[^\w-]/g,'-'))));if(i===0)bar.append(btn('plain','Turn back',leave));}
 drift(b);bar.querySelector('.solid').focus({preventScroll:true});}
function move(d){const was=i;i=Math.max(0,Math.min(STEPS.length+1,i+d));if(i!==was)paint();}
function start(opt){o=opt;on=true;i=0;document.body.classList.add('beyond');box().hidden=false;paint();}
function stop(){if(!on)return;on=false;Piano.stop();Ascent.stop();document.body.classList.remove('beyond');box().hidden=true;box().classList.remove('fin');box().replaceChildren();Scene.s.tveil=Scene.s.tcy=0;Scene.s.dirty=true;}
function leave(){stop();o.done();}
function key(e){if(e.key==='Escape')leave();else if(e.key==='ArrowRight'||e.key==='ArrowUp')move(1);else if(e.key==='ArrowLeft'||e.key==='ArrowDown')move(-1);else return false;e.preventDefault();return true;}
return{start,stop,key,Piano,STEPS,get on(){return on}};})();
