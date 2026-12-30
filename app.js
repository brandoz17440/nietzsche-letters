'use strict';
{const $=s=>document.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(t,a={},...k)=>{const e=document.createElement(t);for(let[n,v]of Object.entries(a)){if(n.startsWith('aria-')&&typeof v==='boolean')v=String(v);if(v==null||v===false)continue;if(n==='class')e.className=v;else if(n==='html')e.innerHTML=v;else if(n.startsWith('on'))e.addEventListener(n.slice(2),v);else e.setAttribute(n,v===true?'':v);}e.append(...k.flat().filter(x=>x!=null&&x!==false));return e;};
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss');
const nf=new Intl.NumberFormat('en-AU');const plural=(n,w)=>nf.format(n)+' '+w+(n===1?'':'s');
const MON=['','January','February','March','April','May','June','July','August','September','October','November','December'];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// only these tags survive; everything else in a text is shown as characters
const TAGS=/(<\/?(?:b|i|cite|sup|small)>|<br>|<img src="img\/[\w.-]+" alt="[^"<>]*">)/;
const safe=h=>String(h).split(TAGS).map((x,i)=>i%2?x:x.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')).join('');
const dec=document.createElement('textarea');
const plain=h=>{const t=String(h).replace(/<sup>\[?\d+\]?<\/sup>/g,'').replace(/<br>/g,'\n').replace(/<[^>]+>/g,'');if(!t.includes('&'))return t;dec.innerHTML=t.replace(/</g,'&lt;');return dec.value;};
const json=async u=>{const r=await fetch(u);if(!r.ok)throw Error(u+' '+r.status);return r.json();};

/* ---------- data ---------- */
let R=[],byId=new Map(),NAMES=[],PLACES=[],YEARS=[],YC={},extra=[],mirror=new Map(),forged=[],after=[];
const EN={Unbekannt:'an unknown recipient','einen Freund':'a friend','einen Buchhändler':'a bookseller','Den erlauchten Polen':'the illustrious Poles','die Erziehungsbehörde':'the education authority, Basel','das Haus Baden':'the House of Baden','den Senat der Universität Leipzig':'the Senate of Leipzig University','die Redaktion des „Leipziger Tageblatts“':'the editors of the Leipziger Tageblatt','den Convent der Burschenschaft Frankonia':'the Frankonia fraternity','die Lese- und Redehalle der deutschen Studenten':'the Reading and Debating Hall of German Students','alle Empfänger des Hymnus an das Leben':'all recipients of the Hymn to Life','Kardinal Mariani':'Cardinal Mariani'};
const nm=n=>EN[n]||n;const cap=s=>s[0].toUpperCase()+s.slice(1);
const slug=id=>id.replace(/[^\w-]/g,'-');
const whoLine=r=>r.third?r.who[0]+' to '+r.to:(r.in?'From ':'To ')+r.who.map(n=>r.in&&n==='Unbekannt'?'a sender not named':nm(n)).join(' and ');
const dateLine=r=>r.m?(r.d?r.d+' ':'')+MON[r.m]+' '+r.y:String(r.y);
const placeName=r=>r.pl>=0?PLACES[r.pl][1]:'';
const texts=new Map(),yearP=new Map();
const fileOf=r=>(r.in?'in-':'')+r.y;
function loadFile(f){if(!yearP.has(f))yearP.set(f,json('data/'+f+'.json').then(a=>{a.forEach(x=>texts.set(x.id,x));}).catch(e=>{yearP.delete(f);throw e;}));return yearP.get(f);}
async function loadAll(tick){const fs=[...new Set(R.filter(r=>!r.mir).map(fileOf))];let i=0,n=0;const run=async()=>{while(i<fs.length){await loadFile(fs[i++]);tick&&tick(++n/fs.length);}};await Promise.all([run(),run(),run(),run()]);}
const enText=r=>(r.mir?r.ml.en:mirror.get(r.id)?.en)||Store.tr.get(slug(r.id));
const firstLine=(r,t)=>{if(!t)return'';for(const[c,h]of t.p){if(c==='d'||c==='s'||c==='a')continue;const s=plain(h).replace(/\s+/g,' ');if(s.length>24)return s.slice(0,220);}return t.p.length?plain(t.p[t.p.length-1][1]).slice(0,200):'';};

// a preview shows the English when there is any, and the German otherwise
const preview=(ln,r)=>{const e=enText(r);ln.lang=e?'en':'de';ln.textContent=firstLine(r,e||(r.mir?r.ml.de:texts.get(r.id)));};
const whenTr=y=>Store.ready.then(()=>Store.trYear(y));const soonTr=ys=>Promise.race([Promise.all([...new Set(ys)].map(whenTr)),new Promise(ok=>setTimeout(ok,1200))]);

/* ---------- storage: everything a reader saves stays in this browser ---------- */
const Store=(()=>{const marks=new Map(),gl=new Map(),tr=new Map(),trY=new Map(),st=new Map(),pics=new Map();let okR,picP=null;const ready=new Promise(f=>okR=f);const subs=new Set();const say=()=>subs.forEach(f=>f());
 const KEEP={marks:['nl.marks',marks],gleanings:['nl.gl',gl],settings:['nl.settings',st]};
 const read=n=>{const[k,m]=KEEP[n];let o=null;try{o=JSON.parse(localStorage.getItem(k)||'null');}catch(e){}m.clear();for(const[a,b]of Object.entries(o||{}))m.set(a,b);};
 const write=n=>{const[k,m]=KEEP[n];localStorage.setItem(k,JSON.stringify(Object.fromEntries(m)));};
 function init(){for(const n in KEEP)read(n);say();okR();}
 // a second tab of the app sees what the first one saves
 addEventListener('storage',e=>{for(const n in KEEP)if(e.key===KEEP[n][0]||e.key===null){read(n);say();}});
 const full=e=>e?.name==='QuotaExceededError'?'This browser’s storage is full. Delete some items first.':'This browser would not save that. Private windows and blocked site data can cause it.';
 const put=async(n,key,v)=>{const m=KEEP[n][1],old=m.get(key);if(v)m.set(key,v);else m.delete(key);try{write(n);}catch(e){if(old)m.set(key,old);else m.delete(key);say();toast(full(e));throw e;}say();};
 // portraits are pictures, so they go to the browser's larger store
 const picLoad=()=>picP||(picP=Idb.get('pics').then(o=>{for(const[k,v]of Object.entries(o||{}))if(!pics.has(k))pics.set(k,v);}));
 const pic=async(k,v)=>{await picLoad();const old=pics.get(k);if(v)pics.set(k,v);else pics.delete(k);try{await Idb.put(Object.fromEntries(pics),'pics');}catch(e){if(old)pics.set(k,old);else pics.delete(k);throw e;}};
 // the English sits beside the German, one file for each year
 function trYear(y){if(!YC[y])return Promise.resolve();if(!trY.has(y))trY.set(y,json('data/en-'+y+'.json').then(o=>{for(const k in o)tr.set(k,{p:o[k]});}).catch(()=>{trY.delete(y);toast('The English for '+y+' did not load. Check your connection and reload.');}));return trY.get(y);}
 const backup=async()=>{await picLoad();return{app:'nietzsche-letters',version:1,at:Date.now(),marks:Object.fromEntries(marks),gleanings:Object.fromEntries(gl),settings:Object.fromEntries(st),portraits:Object.fromEntries(pics)};};
 // a backup adds to what is here; where both hold the same item, the later one stays
 async function restore(o){if(o?.app!=='nietzsche-letters')throw Error('not a backup');await picLoad();let n=0;const str=x=>typeof x==='string'?x:'';const ob=x=>x&&typeof x==='object'?Object.entries(x).filter(([k,v])=>/^[\w-]+$/.test(k)&&v&&typeof v==='object'):[];const later=(m,k,v)=>!m.has(k)||(+v.at||0)>(+m.get(k).at||0);
  for(const[k,v]of ob(o.marks))if(later(marks,k,v)){marks.set(k,{b:!!v.b,note:str(v.note),at:+v.at||0});n++;}
  for(const[k,v]of ob(o.gleanings))if(str(v.t)&&later(gl,k,v)){const g={t:v.t,from:str(v.from),tag:str(v.tag),note:str(v.note),at:+v.at||0};if(/^[\w-]+$/.test(v.l||''))g.l=v.l;gl.set(k,g);n++;}
  for(const[k,v]of ob(o.portraits))if(/^data:image\/jpeg;base64,[\w+/=]+$/.test(v.img||'')&&later(pics,k,v)){pics.set(k,{img:v.img,credit:str(v.credit),at:+v.at||0});n++;}
  const rd=o.settings?.reading;if(rd&&typeof rd==='object')st.set('reading',Object.fromEntries(['hideDe','hideSrc','hideCav'].map(k=>[k,rd[k]===true])));
  try{for(const k in KEEP)write(k);await Idb.put(Object.fromEntries(pics),'pics');}catch(e){for(const k in KEEP)read(k);say();throw e;}say();return n;}
 return{init,ready,st,pics,picLoad,pic,backup,restore,set:(k,v)=>put('settings',k,v),marks,gl,tr,trYear,on:f=>subs.add(f),mark:(k,v)=>put('marks',k,v),glean:(k,v)=>put('gleanings',k,v)};})();

/* portraits and the key to the private letters live in IndexedDB, in this browser only */
const Idb=(()=>{const open=()=>new Promise((ok,no)=>{const q=indexedDB.open('nietzsche-letters',1);q.onupgradeneeded=()=>q.result.createObjectStore('k');q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error);});
 const tx=async(m,f)=>{const d=await open();return new Promise((ok,no)=>{const t=d.transaction('k',m),r=f(t.objectStore('k'));t.oncomplete=()=>{d.close();ok(r&&r.result);};t.onerror=t.onabort=()=>{d.close();no(t.error);};});};
 const put=(v,k)=>tx('readwrite',s=>{s.put(v,k);});
 return{get:k=>tx('readonly',s=>s.get(k)).catch(()=>null),put};})();
// fold the private letters into the edition's own order, by date
function takeBundle(b){for(const r of R.filter(r=>r.mir))byId.delete(r.id);R=R.filter(r=>!r.mir);mirror=new Map(Object.entries(b?.mirror||{}));extra=b?.extra||[];forged=b?.forged||[];after=b?.after||[];
 for(const r of[...extra,...forged,...after]){byId.set(r.id,r);r.who.forEach(n=>{if(!NAMES.includes(n)&&!r.third)NAMES.push(n);});}for(const k in b?.tr||{})Store.tr.set(k,{p:b.tr[k]});
 const v=r=>r.y*400+(r.m||12.9)*31+(r.d||0),out=[];let i=0;for(const r of R){while(i<extra.length&&r.m&&v(extra[i])<v(r))out.push(extra[i++]);out.push(r);}R=out.concat(extra.slice(i));bySlug=null;ptext.clear();}
let bySlug=null;const fromSlug=s=>{if(!bySlug)bySlug=new Map([...byId.keys()].map(k=>[slug(k),k]));return byId.get(bySlug.get(s));};

/* ---------- small helpers ---------- */
let tt;function toast(m,act,fn){const t=$('#toast');t.replaceChildren(m);if(act)t.append(el('button',{type:'button',onclick:()=>{t.classList.remove('on');fn();}},act));t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),act?7000:3800);}
const copy=async t=>{try{await navigator.clipboard.writeText(t);toast('Copied');}catch(e){toast('Copying was refused. Select the text and copy it by hand.');}};
const go=h=>{if(location.hash==='#'+h)route();else location.hash=h;};
const markOf=r=>Store.marks.get(slug(r.id));

/* ---------- letter rows ---------- */
const KINDS={postcard:'postcard',note:'note',card:'visiting card',telegram:'telegram',typescript:'typescript',dedication:'dedication',form:'form'};
let ctx=[];
function row(r,o){const m=markOf(r);const b=el('button',{class:'row',type:'button',onclick:()=>{ctx=o.list;rq=o.q||null;go('l-'+slug(r.id));}});
 const place=placeName(r)||r.place||'';const date=o.group==='month'?(r.d?r.d+' '+MON[r.m].slice(0,3):r.m?MON[r.m]:'Undated'):dateLine(r).replace(/(\d+ )?([A-Z][a-z]{2})[a-z]*( )/,'$1$2$3');
 const line=o.snip?o.snip(r):null;const ln=el('span',{class:'ln'});if(line)ln.innerHTML=line;else{preview(ln,r);if(!enText(r))whenTr(r.y).then(()=>{if(enText(r))preview(ln,r);});}
 b.append(el('span',{class:'dt'},date),el('span',{class:'to'},whoLine(r),r.forged&&el('span',{class:'tag f'},'forged'),r.k&&KINDS[r.k]&&el('span',{class:'tag'},KINDS[r.k]),r.dr&&el('span',{class:'tag'},'draft'),r.fr&&el('span',{class:'tag'},'fragment'),m?.b&&el('span',{class:'tag b'},'bookmarked'),m?.note&&el('span',{class:'tag b'},'note')),el('span',{class:'dt'},o.hidePlace?'':place),ln);
 b.children[2].style.gridColumn='1';ln.style.gridRow='2';return b;}
function list(box,rs,o={}){o.list=rs;box.replaceChildren();if(!rs.length){box.append(el('div',{class:'empty'},o.none||'No letters match. Clear a filter or try fewer words.'));return;}
 let i=0,last='';const more=el('div',{style:'height:1px'});box.append(more);const add=()=>{const f=document.createDocumentFragment();for(const end=Math.min(rs.length,i+80);i<end;i++){const r=rs[i];const g=o.group==='month'?(r.m?MON[r.m]:'Date uncertain'):o.group==='year'?String(r.y):'';if(g!==last&&g){f.append(el('h3',{class:'grp'},g));last=g;}f.append(row(r,o));}box.insertBefore(f,more);if(i>=rs.length)io.disconnect();};
 const io=new IntersectionObserver(e=>{if(e[0].isIntersecting)add();},{root:$('#sheet'),rootMargin:'900px'});add();io.observe(more);}
const tally=(rs,f)=>{const m=new Map();rs.forEach(r=>[].concat(f(r)).forEach(k=>k&&m.set(k,(m.get(k)||0)+1)));return[...m].sort((a,b)=>b[1]-a[1]);};

/* ---------- years ---------- */
let yi=0,moved=false,edge=0;
// pressing on past the last summit
function pastEdge(){if(yi<YEARS.length-1)return setYear(yi+1,true);if(!moved){moved=true;$('#hero').classList.add('gone');}edge++;Scene.s.tx=yi*Scene.SP+.07*edge;Scene.s.dirty=true;
 if(edge<3){$('#nowText').replaceChildren(el('p',{class:'on'},edge===1?'The letters stop here.':'He lived on for eleven years. Take one more step to walk them with him.'));return;}
 edge=0;Beyond.start({el,go,last:yi,has:id=>byId.has(id),done:()=>setYear(YEARS.length-1)});}
const own=y=>YC[y]||[];
function setYear(i,user){edge=0;i=Math.max(0,Math.min(YEARS.length-1,i));if(user&&!moved){moved=true;$('#hero').classList.add('gone');}yi=i;Scene.s.tx=i*Scene.SP;$('#yRange').value=i;const y=YEARS[i],rs=own(y);
 $('#nowYear').textContent=y;const pl=tally(rs,r=>placeName(r)).slice(0,3).map(x=>x[0]);const t=$('#nowText');t.replaceChildren(el('p',{},el('b',{},plural(rs.length,'letter')),y===1889?', in the last days before and after his collapse':y>1844?', '+(y===1850?'aged 5 and 6':'aged '+(y-1845)+' to '+(y-1844)):''));
 if(pl.length)t.append(el('p',{class:'small',style:'color:inherit'},'Mostly from '+(pl.length>1?pl.slice(0,-1).join(', ')+' and '+pl.at(-1):pl[0])));if(BOOKS[y])t.append(el('p',{class:'book'},y===1885?'Printed privately: ':'Published: ',...BOOKS[y].flatMap((b,k)=>[k?' and ':'',el('i',{},b)])));
 const more=(LIFE[y]?.[0]||'').replace(BOOKS[y]?/^(Publishes|Begins Thus|Finishes Thus)[^.]*\.\s*/:/^$/,'');if(more)t.append(el('p',{class:'more'},more));
 $('#openYear').textContent='Open '+y;$('#yRange').setAttribute('aria-valuetext',y+', '+plural(rs.length,'letter'));$$('#bars i').forEach((b,k)=>b.classList.toggle('on',k===i));$$('#peaks button:not(#him)').forEach((b,k)=>b.classList.toggle('on',k===i));}
const lum=c=>{const f=c.map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*f[0]+.7152*f[1]+.0722*f[2];};
const css=c=>'rgb('+c.map(v=>Math.round(v*255)).join(' ')+')';
let inkY=-1;function inks(){const y=Math.round(Scene.s.year*4)/4;if(y===inkY)return;inkY=y;const L=Scene.light(y),fog=L[4],sky=L[2].map((v,i)=>v*.5+L[3][i]*.5);const st=document.documentElement.style;st.setProperty('--onfog',lum(fog)>.19?'#111a1c':'#f2f5fb');st.setProperty('--fogc',lum(fog)>.19?css(fog):'#111a2c');st.setProperty('--onsky',lum(sky)>.2?'#111a24':'#fff');}
// keep the strip behind the iPhone's clock the colour of the sky beneath it
const IOS=CSS.supports('-webkit-touch-callout','none');if(IOS)document.documentElement.classList.add('ios');
let eT=0;function edgeColour(){const n=performance.now(),R=document.documentElement;if(!R.classList.contains('ios')||n-eT<500)return;eT=n;let c=Scene.top(12);if(!c||!Array.isArray(c[0]))return;if(view&&view!=='years')c=c.map(p=>p.map((v,i)=>v*.31+[13,26,53][i]*.69));
 const rgb=p=>'rgb('+p.map(Math.round).join(' ')+')',g='linear-gradient(90deg,'+c.map(rgb).join(',')+')';if(g===edgeColour.last)return;edgeColour.last=g;R.style.setProperty('--edge',rgb([0,1,2].map(i=>c.reduce((a,p)=>a+p[i],0)/c.length)));R.style.setProperty('--edge-sky',g);}
// the books by the year they appeared, named under the letters of that year
const BOOKS={
1872:["The Birth of Tragedy"],
1873:["David Strauss, the Confessor and the Writer"],
1874:["On the Uses and Disadvantages of History for Life", "Schopenhauer as Educator"],
1876:["Richard Wagner in Bayreuth"],
1878:["Human, All-Too-Human"],
1879:["Mixed Opinions and Maxims"],
1880:["The Wanderer and his Shadow"],
1881:["Daybreak"],
1882:["The Gay Science"],
1883:["Thus Spoke Zarathustra, Parts I and II"],
1884:["Thus Spoke Zarathustra, Part III"],
1885:["Thus Spoke Zarathustra, Part IV"],
1886:["Beyond Good and Evil"],
1887:["On the Genealogy of Morals"],
1888:["The Case of Wagner"],
1889:["Twilight of the Idols"]};
// tap him in one of those years and he speaks a line from the book; tap again for the next. The German follows the critical
// edition on Nietzsche Source, and the English is new. [German, English, where it stands]
const LINES={
1872:[["… nur als aesthetisches Phänomen ist das Dasein und die Welt ewig gerechtfertigt …", "… only as an aesthetic phenomenon are existence and the world eternally justified …", "The Birth of Tragedy, 5"]],
1873:[["Wie, wenn wir auch noch erführen, wie viel Pfeifen der Philister täglich nach der Ordnung des neuen Glaubens raucht …", "What if we could also learn how many pipes the philistine smokes each day under the rules of the new faith …", "David Strauss, the Confessor and the Writer, 4"]],
1874:[["Betrachte die Heerde, die an dir vorüberweidet: sie weiss nicht was Gestern, was Heute ist …", "Look at the herd grazing past you: it does not know what yesterday is, or today …", "On the Uses and Disadvantages of History for Life, 1"], ["Niemand kann dir die Brücke bauen, auf der gerade du über den Fluss des Lebens schreiten musst, niemand ausser dir allein.", "No one can build you the bridge on which you, of all people, must cross the river of life, no one but you alone.", "Schopenhauer as Educator, 1"]],
1876:[["Damit ein Ereignis Grösse habe, muss zweierlei zusammenkommen: der grosse Sinn Derer, die es vollbringen und der grosse Sinn Derer, die es erleben.", "For an event to have greatness, two things must come together: the great spirit of those who bring it about, and the great spirit of those who live through it.", "Richard Wagner in Bayreuth, 1"]],
1878:[["Ueberzeugungen sind gefährlichere Feinde der Wahrheit, als Lügen.", "Convictions are more dangerous enemies of truth than lies.", "Human, All-Too-Human, 483"]],
1879:[["Auch ich bin in der Unterwelt gewesen, wie Odysseus, und werde es noch öfter sein …", "I too have been in the underworld, like Odysseus, and I will be there many times more …", "Mixed Opinions and Maxims, 408"]],
1880:[["Du wirst es wissen, ich liebe den Schatten, wie ich das Licht liebe.", "You will know this: I love the shadow as I love the light.", "The Wanderer and his Shadow, opening dialogue"]],
1881:[["Es giebt so viele Morgenröthen, die noch nicht geleuchtet haben.", "There are so many dawns that have not yet shone.", "The motto of Daybreak, from the Rigveda"]],
1882:[["Habt ihr nicht von jenem tollen Menschen gehört, der am hellen Vormittage eine Laterne anzündete, auf den Markt lief und unaufhörlich schrie: ‚Ich suche Gott! Ich suche Gott!‘", "Have you not heard of the madman who lit a lantern in the bright morning, ran to the marketplace and cried without ceasing: ‘I seek God! I seek God!’", "The Gay Science, 125"]],
1883:[["Was gross ist am Menschen, das ist, dass er eine Brücke und kein Zweck ist …", "What is great in man is that he is a bridge and not a goal …", "Thus Spoke Zarathustra, Part I, Prologue 4"], ["Was ist schwer? so fragt der tragsame Geist, so kniet er nieder, dem Kameele gleich, und will gut beladen sein.", "What is heavy? asks the spirit that would bear much, and it kneels down like the camel and wants to be well laden.", "Thus Spoke Zarathustra, Part I, Of the Three Metamorphoses"], ["Neue Werthe schaffen — das vermag auch der Löwe noch nicht: aber Freiheit sich schaffen zu neuem Schaffen — das vermag die Macht des Löwen.", "To create new values: even the lion cannot yet do that. But to create for itself the freedom for new creating: that is in the lion’s power.", "Thus Spoke Zarathustra, Part I, Of the Three Metamorphoses"], ["Unschuld ist das Kind und Vergessen, ein Neubeginnen, ein Spiel, ein aus sich rollendes Rad, eine erste Bewegung, ein heiliges Ja-sagen.", "The child is innocence and forgetting, a new beginning, a game, a wheel that rolls of itself, a first movement, a sacred Yes.", "Thus Spoke Zarathustra, Part I, Of the Three Metamorphoses"], ["Die stillsten Worte sind es, welche den Sturm bringen. Gedanken, die mit Taubenfüssen kommen, lenken die Welt.", "It is the stillest words that bring the storm. Thoughts that come on doves’ feet guide the world.", "Thus Spoke Zarathustra, Part II, The Stillest Hour"]],
1884:[["Alles geht, Alles kommt zurück; ewig rollt das Rad des Seins.", "Everything goes, everything comes back; the wheel of being rolls for ever.", "Thus Spoke Zarathustra, Part III, The Convalescent 2"]],
1885:[["Mit meinem besten Köder ködere ich mir heute die wunderlichsten Menschen-Fische!", "With my best bait I shall lure the strangest human fish today!", "Thus Spoke Zarathustra, Part IV, The Honey Sacrifice"]],
1886:[["Wer mit Ungeheuern kämpft, mag zusehn, dass er nicht dabei zum Ungeheuer wird. Und wenn du lange in einen Abgrund blickst, blickt der Abgrund auch in dich hinein.", "Whoever fights monsters should take care not to become a monster himself. And if you look long into an abyss, the abyss looks into you as well.", "Beyond Good and Evil, 146"]],
1887:[["Dass die Lämmer den grossen Raubvögeln gram sind, das befremdet nicht …", "That the lambs bear the great birds of prey a grudge is nothing strange …", "On the Genealogy of Morals, first essay, 13"]],
1888:[["Das Gute ist leicht, alles Göttliche läuft auf zarten Füssen …", "What is good is light, everything divine runs on tender feet …", "The Case of Wagner, 1"]],
1889:[["Es giebt mehr Götzen als Realitäten in der Welt …", "There are more idols than realities in the world …", "Twilight of the Idols, Foreword"]]};
let said=null,scene=0;function sayLine(i){const v=$('#verse');if(!v)return;const L=LINES[scene];if(i===null||!L||i>=L.length){said=null;v.classList.remove('on');return;}said=i;const[d,q,w]=L[i];v.replaceChildren(el('p',{lang:'de',class:'de'},'„'+d+'“'),el('p',{},'“'+q+'”'),el('p',{class:'small'},w+'.'+(L.length>1?' '+(i+1)+' of '+L.length+'.':'')));v.classList.add('on');}
function heSpeaks(){const S=Scene.s,y=Math.round(S.year),b=$('#him'),on=view==='years'&&!Beyond.on&&LINES[y]&&Math.abs(S.year-y)<.3&&S.veil<.3;if(said!==null&&(!on||y!==scene))sayLine(null);if(!b)return;b.hidden=!on;if(!on)return;
 if(scene!==y||!b.ariaLabel){scene=y;b.setAttribute('aria-label','Nietzsche. Tap for a line from the work of '+y);}const[x0,y0,x1,y1]=Scene.walkerBox();b.style.width=x1-x0+'px';b.style.height=y1-y0+'px';b.style.transform=`translate(${x0}px,${y0}px)`;}
function labels(){inks();edgeColour();heSpeaks();if(view!=='years')return;const b=$$('#peaks button:not(#him)');const w=innerWidth;const N=$('#now'),nx=N.offsetLeft-30,ny=N.offsetTop-20;b.forEach((e,i)=>{const[x,y]=Scene.peak(i);const vis=x>-40&&x<w+40&&y>90&&!(x>nx&&y>ny)&&(moved||x>w*.36||i===yi);e.style.opacity=vis?Math.max(0,1-Scene.s.veil*2.2):0;e.style.pointerEvents=vis?'':'none';if(vis)e.style.transform=`translate(${x}px,${y-4}px) translate(-50%,-100%)`;});}
function buildYears(){const mx=Math.max(...YEARS.map(y=>own(y).length));$('#bars').replaceChildren(...YEARS.map(y=>el('i',{style:'height:'+(6+94*Math.sqrt(own(y).length/mx))+'%'})));
 $('#peaks').replaceChildren(...YEARS.map((y,i)=>el('button',{type:'button',tabindex:-1,'aria-label':y+', '+plural(own(y).length,'letter'),onclick:()=>{if(dragged)return;if(i===yi)go('y-'+y);else setYear(i,true);}},String(y))),el('button',{type:'button',id:'him',hidden:true,onclick:()=>{if(!dragged)sayLine(said===null?0:said+1);}}));if(!$('#verse'))$('#years').append(el('div',{id:'verse',role:'status',onclick:()=>sayLine(said===null?null:said+1)}));
 $('#yRange').max=YEARS.length-1;$('#yRange').oninput=e=>setYear(+e.target.value,true);$('#yPrev').onclick=()=>setYear(yi-1,true);$('#yNext').onclick=pastEdge;$('#openYear').onclick=()=>go('y-'+YEARS[yi]);
 const v=$('#years');let px=0,sx=0,down=false,wt=0,wa=0;v.addEventListener('pointerdown',e=>{if(Beyond.on||e.target.closest('#track,#now'))return;down=true;dragged=false;px=e.clientX;sx=Scene.s.tx;});
 addEventListener('pointermove',e=>{Scene.s.tmx=(e.clientX/innerWidth-.5)*2;Scene.s.tmy=(e.clientY/innerHeight-.5)*2;if(!down)return;const dx=e.clientX-px;if(Math.abs(dx)>8&&!dragged){dragged=true;v.classList.add('drag');}if(dragged){const x=sx-dx/innerHeight*1.25;const i=Math.round(x/Scene.SP);if(i!==yi)setYear(i,true);Scene.s.tx=Math.max(-.2,Math.min((YEARS.length-1)*Scene.SP+.2,x));}});
 addEventListener('pointerup',()=>{if(!down)return;down=false;v.classList.remove('drag');if(dragged)setYear(yi);setTimeout(()=>dragged=false,0);});
 v.addEventListener('wheel',e=>{e.preventDefault();if(Beyond.on)return;wa+=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;const t=performance.now();if(Math.abs(wa)>50&&t-wt>110){setYear(yi+Math.sign(wa),true);wa=0;wt=t;}},{passive:false});}
let dragged=false;

/* ---------- sheets ---------- */
const hero=(t,p,low)=>{const h=$('#sheetHero');h.className=low?'low':'';h.replaceChildren(el('h2',{},t),...[].concat(p||[]).map(x=>el('p',{},x)));};
const body=(...k)=>{const w=el('div',{class:'wrap'},...k);$('#sheetBody').replaceChildren(w);return w;};
const src=()=>el('p',{class:'small'},el('a',{href:SEP},'Source: Stanford Encyclopedia of Philosophy'));
async function vYear(y){const i=YEARS.indexOf(y);if(i<0)return go('years');setYear(i);const rs=R.filter(r=>r.y===y);const mine=own(y);
 hero(y===1889?'1889, the last letters':String(y),y===1889?['Nietzsche collapsed in Turin on 3 January. The edition dates these items from the turn of the year to the days that followed. He signed some of them Dionysos and Der Gekreuzigte, the Crucified.']:(LIFE[y]||[]));
 const L=el('div'),bar=el('div',{class:'bar'}),side=el('aside',{class:'side'});let show='out';const nIn=rs.filter(r=>r.in).length;
 const paint=()=>{const q=rs.filter(r=>show==='all'||(show==='in'?r.in:!r.in));list(L,q,{group:'month'});$$('button[data-s]',bar).forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===show));};
 const seg=(k,t)=>el('button',{class:'quiet',type:'button','data-s':k,onclick:()=>{show=k;paint();}},t);
 if(nIn)bar.append(seg('out','From him, '+mine.length+(rs.length-nIn>mine.length?' +'+(rs.length-nIn-mine.length):'')),seg('in','To him, '+nIn),seg('all','Both'));
 body(bar,el('div',{class:'cols'},L,side));
 const link=(t,n,h)=>el('button',{class:'plink',type:'button',onclick:()=>go(h)},el('span',{},t),el('span',{},nf.format(n)));
 const pp=tally(mine,r=>r.who).slice(0,8),pl=tally(mine,r=>r.pl>=0?r.pl:null).slice(0,8);const p0=tally(mine,r=>r.pl>=0?[String(r.pl)]:[]).slice(0,8);
 side.append(el('section',{},el('h3',{},'Written to'),...pp.map(([n,c])=>link(cap(nm(n)),c,'person-'+NAMES.indexOf(n)))),el('section',{},el('h3',{},'Written from'),...p0.map(([k,c])=>link(PLACES[k][1],c,'place-'+PLACES[k][0]))),LIFE[y]&&el('section',{},src(),y===1889&&el('p',{class:'small'},AFTER)));
 side.append(el('section',{class:'bar'},i>0&&el('button',{class:'quiet',type:'button',onclick:()=>go('y-'+YEARS[i-1])},'‹ '+YEARS[i-1]),i<YEARS.length-1&&el('button',{class:'quiet',type:'button',onclick:()=>go('y-'+YEARS[i+1])},YEARS[i+1]+' ›')));
 paint();const key=location.hash;const tr0=soonTr([y]);try{await loadFile(String(y));if(nIn&&y>=1881&&y<=1884)await loadFile('in-'+y);}catch(e){toast('The letters for '+y+' did not load. Check your connection and reload.');}await tr0;if(location.hash===key&&!cur)paint();}
// every letter, the Channel's own collections included
const everything=()=>R.concat(forged,after);

function vPeople(){hero('People','Each range is one correspondence, 1850 to 1889. A summit marks a year of many letters.',true);const mx={};R.filter(r=>!r.in&&!r.mir).forEach(r=>r.who.forEach(n=>{(mx[n]=mx[n]||{n:0,y:{}}).n++;mx[n].y[r.y]=(mx[n].y[r.y]||0)+1;}));R.filter(r=>r.in).forEach(r=>r.who.forEach(n=>{(mx[n]=mx[n]||{n:0,y:{}}).i=(mx[n].i||0)+1;}));
 const all=Object.entries(mx).filter(([n,v])=>NAMES.includes(n)).sort((a,b)=>b[1].n-a[1].n||(b[1].i||0)-(a[1].i||0));const box=el('div',{class:'ppl'});const inp=el('input',{type:'search',id:'pq',placeholder:'Find a name, such as Rohde or Salomé','aria-label':'Find a name'});
 const top=Math.sqrt(Math.max(...all.map(([,v])=>Math.max(0,...Object.values(v.y)))));
 const svg=v=>{const X=y=>(y-1850)/39*400;let d='M0 46';for(let y=1850;y<=1889;y++){const c=v.y[y]||0;if(!c)continue;const h=6+40*Math.sqrt(c)/top;d+=`L${(X(y)-7.5).toFixed(1)} 46L${(X(y)-2.5).toFixed(1)} ${(46-h*.62).toFixed(1)}L${X(y).toFixed(1)} ${(46-h).toFixed(1)}L${(X(y)+3).toFixed(1)} ${(46-h*.55).toFixed(1)}L${(X(y)+8).toFixed(1)} 46`;}return`<svg viewBox="0 0 400 46" preserveAspectRatio="none" aria-hidden="true"><path d="${d}L400 46Z"/></svg>`;};
 const paint=()=>{const q=fold(inp.value.trim());const a=all.filter(([n])=>!q||fold(n+' '+nm(n)+(n==='Heinrich Köselitz'?' Peter Gast':'')+(n==='Elisabeth Nietzsche'?' Förster':'')).includes(q));box.replaceChildren(...a.map(([n,v])=>{const b=el('button',{class:'per',type:'button',onclick:()=>go('person-'+NAMES.indexOf(n)),html:svg(v)});const pic=Store.pics.get(slug(n));if(pic){b.classList.add('has');b.append(face(pic,n));}b.prepend(el('span',{class:'nm'},cap(nm(n))),el('span',{class:'ct'},v.n?nf.format(v.n):'wrote to him'));return b;}));if(!a.length)box.append(el('p',{class:'empty'},'No correspondent has that name.'));};
 inp.oninput=paint;body(el('div',{class:'bar'},el('div',{class:'grow'},inp),el('span',{class:'small'},plural(all.length,'correspondent'))),box);paint();Store.picLoad().then(()=>{if(box.isConnected&&Store.pics.size)paint();});}
const face=(p,n)=>el('img',{class:'face',src:/^data:image\/jpeg;base64,/.test(p.img)?p.img:'',alt:'Portrait of '+cap(nm(n))});
// shrink the chosen picture so that it opens quickly on every device
async function shrink(f){const b=await createImageBitmap(f);const k=Math.min(1,640/Math.max(b.width,b.height));const c=el('canvas',{width:Math.max(1,Math.round(b.width*k)),height:Math.max(1,Math.round(b.height*k))}),g=c.getContext('2d');g.imageSmoothingQuality='high';g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(b,0,0,c.width,c.height);let q=.88,u;do{u=c.toDataURL('image/jpeg',q);q-=.1;}while(u.length>140000&&q>.3);return u;}
const COMMONS={'Elisabeth Nietzsche':'Elisabeth Förster-Nietzsche','Heinrich Köselitz':'Heinrich Köselitz Peter Gast'};
function portraitDlg(n,done){const d=$('#dlg'),k=slug(n),old=Store.pics.get(k);let img=old?.img||'';const name=cap(nm(n));
 const msg=el('p',{class:'small',role:'status'}),zone=el('div',{class:'drop'}),save=el('button',{class:'solid',type:'button'},'Save portrait');const credit=el('input',{type:'text',id:'pCredit',placeholder:'Photographer, year, where you found it'});credit.value=old?.credit||'';
 const show=()=>{zone.replaceChildren(img?el('img',{src:img,alt:'Chosen picture'}):el('p',{},'Paste or drop a picture here'));save.disabled=!img;};
 const take=async f=>{if(!f)return;msg.textContent='Reading the picture …';try{img=await shrink(f);msg.textContent='';}catch(e){msg.textContent='That file could not be read as a picture. Try a JPEG or PNG.';}show();};
 const file=el('input',{type:'file',id:'pFile',accept:'image/*',hidden:true,onchange:()=>take(file.files[0])});
 const pic=l=>[...(l||[])].find(f=>f.type.startsWith('image/'));const onPaste=e=>{const f=pic(e.clipboardData?.files);if(f){e.preventDefault();take(f);}};document.addEventListener('paste',onPaste);d.addEventListener('close',()=>document.removeEventListener('paste',onPaste),{once:true});
 zone.ondragover=e=>{e.preventDefault();zone.classList.add('on');};zone.ondragleave=()=>zone.classList.remove('on');zone.ondrop=e=>{e.preventDefault();zone.classList.remove('on');const f=pic(e.dataTransfer.files);if(f)take(f);else msg.textContent='That did not include a picture file. Save the picture first, then choose it here.';};
 save.onclick=async()=>{save.disabled=true;try{await Store.pic(k,{img,credit:credit.value.trim(),at:Date.now()});d.close();done();toast('Portrait saved');}catch(e){save.disabled=false;msg.textContent='The portrait did not save. Try again.';}};
 d.replaceChildren(el('h2',{},'Portrait of '+name),zone,file,el('div',{class:'bar'},el('button',{class:'quiet',type:'button',onclick:()=>file.click()},'Choose a picture'),el('a',{href:'https://commons.wikimedia.org/w/index.php?search='+encodeURIComponent(COMMONS[n]||n)},'Look on Wikimedia Commons')),msg,el('label',{class:'fld'},'Credit',credit),el('p',{class:'small'},'Saved in this browser only.'),
  el('div',{class:'bar'},save,el('button',{class:'quiet',type:'button',onclick:()=>d.close()},'Cancel'),old&&el('button',{class:'quiet',type:'button',onclick:async()=>{try{await Store.pic(k,null);d.close();done();toast('Portrait removed','Undo',()=>Store.pic(k,old).then(done,()=>{}));}catch(e){}}},'Remove')));show();d.showModal();}
async function vPerson(i){const n=NAMES[i];if(!n)return go('people');const rs=R.filter(r=>r.who.includes(n));const o=rs.filter(r=>!r.in),b=rs.length-o.length;const ys=o.map(r=>r.y);hero(cap(nm(n)),[plural(o.length,'letter')+' from Nietzsche'+(ys.length?', '+(ys[0]===ys.at(-1)?ys[0]:ys[0]+' to '+ys.at(-1)):'')+(b?'. '+plural(b,'letter')+' to him.':'.')],true);
 const L=el('div'),fig=el('figure',{class:'portrait',hidden:true}),addB=el('button',{class:'quiet',type:'button'},'Add a portrait'),cols=el('div',{},fig,L);
 const figure=()=>{if(!L.isConnected)return;const p=Store.pics.get(slug(n));fig.hidden=!p;cols.className=p?'who':'';addB.textContent=p?'Change portrait':'Add a portrait';fig.replaceChildren(...(p?[face(p,n),p.credit&&el('figcaption',{class:'small'},p.credit)].filter(Boolean):[]));};addB.onclick=()=>portraitDlg(n,figure);
 body(el('div',{class:'bar'},el('button',{class:'quiet',type:'button',onclick:()=>go('people')},'‹ All people'),n!=='Unbekannt'&&addB),cols);figure();Store.picLoad().then(figure);list(L,rs,{group:'year'});const k=location.hash;await Promise.all([...new Set(rs.filter(r=>!r.mir).map(fileOf))].map(loadFile)).catch(()=>{});await soonTr(rs.map(r=>r.y));if(location.hash===k)list(L,rs,{group:'year'});}

/* ---------- places ---------- */
let GEO=null,playT=0;const rad=Math.PI/180,X0=4.6,mer=la=>Math.log(Math.tan(Math.PI/4+la*rad/2))/rad;const pj=(lo,la)=>[(lo-X0)*80,(mer(52)-mer(la))*80];
async function vPlaces(){hero('Places','From 1880 he wandered between lodgings with no settled home. Every circle is a place he wrote from, sized by the number of letters.',true);
 const cnt=new Map();R.forEach(r=>{if(r.pl>=0&&!r.in)cnt.set(r.pl,(cnt.get(r.pl)||0)+1);});
 const NS='http://www.w3.org/2000/svg';const sv=(t,a={})=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e;};
 const svg=sv('svg',{role:'img','aria-label':'Map of the places Nietzsche wrote from'}),g=sv('g');svg.append(g);const capt=el('div',{id:'mapCap',hidden:true});const zb=(t,l,f)=>el('button',{class:'quiet',type:'button','aria-label':l,onclick:f},t);
 const box=el('div',{id:'mapBox'},svg,capt,el('div',{id:'mapTools'},zb('+','Zoom in',()=>zoom(1.6)),zb('−','Zoom out',()=>zoom(1/1.6))));
 const views=[['Whole map',4.6,40.0,16.4,51.9],['Upper Engadin',9.2,46.2,10.3,47.0],['Riviera',6.9,43.4,10.2,45.3],['Lakes and Oberland',6.2,45.8,9.4,47.7],['Saxony and Thuringia',11.2,50.8,12.8,51.6]];
 const range=el('input',{type:'range',id:'walk',min:0,value:0,'aria-label':'Move through his letters by date'}),play=el('button',{class:'solid',type:'button'},'Follow his path');const L=el('div');
 body(box,el('div',{class:'play'},play,range),el('div',{class:'bar'},...views.map(v=>el('button',{class:'quiet',type:'button',onclick:()=>fit(v)},v[0]))),L);
 const tbl=[...cnt].sort((a,b)=>b[1]-a[1]);L.append(el('h3',{class:'grp'},plural(tbl.length,'place')),el('div',{class:'ppl'},...tbl.map(([k,c])=>el('button',{class:'plink',type:'button',onclick:()=>go('place-'+PLACES[k][0])},el('span',{},PLACES[k][1]),el('span',{},nf.format(c))))));
 if(!GEO)try{GEO=await json('data/geo.json');}catch(e){toast('The map did not load. The list of places still works.');return;}if(!box.isConnected)return;
 const P=(a,z)=>a.map(r=>'M'+r.map(p=>{const q=pj(p[0],p[1]);return q[0].toFixed(1)+' '+q[1].toFixed(1);}).join('L')+(z?'Z':'')).join('');
 g.append(sv('path',{class:'land',d:P(GEO.land,1),'vector-effect':'non-scaling-stroke'}),sv('path',{class:'riv',d:P(GEO.rivers),'vector-effect':'non-scaling-stroke'}),sv('path',{class:'lake',d:P(GEO.lakes,1)}));
 const trail=sv('path',{class:'trail','vector-effect':'non-scaling-stroke','stroke-width':2.5});g.append(trail);const pts=tbl.map(([k,c])=>{const p=PLACES[k],[x,y]=pj(p[3],p[2]);const e=sv('g',{class:'pt',tabindex:0,role:'link','aria-label':p[1]+', '+plural(c,'letter')});const ci=sv('circle'),tx=sv('text');tx.textContent=p[1].split(',')[0];const ti=sv('title');ti.textContent=p[1]+', '+plural(c,'letter');e.append(ci,tx,ti);g.append(e);const open=()=>{if(!panned)go('place-'+p[0]);};e.addEventListener('click',open);e.addEventListener('keydown',ev=>{if(ev.key==='Enter')open();});return{k,c,x,y,e,ci,tx,r:4+Math.sqrt(c)*1.05};});
 const me=sv('circle',{class:'me',r:0});g.append(me);
 let V={x:470,y:470,k:1},T={...V},panned=false,af=0;const W=()=>box.clientWidth,Hh=()=>box.clientHeight;
 const draw=()=>{g.setAttribute('transform',`translate(${W()/2} ${Hh()/2}) scale(${V.k}) translate(${-V.x} ${-V.y})`);const used=[];const cx=x=>(x-V.x)*V.k+W()/2,cy=y=>(y-V.y)*V.k+Hh()/2;
  for(const p of pts){const r=p.r*Math.min(1.5,.75+V.k*.16);p.ci.setAttribute('cx',p.x);p.ci.setAttribute('cy',p.y);p.ci.setAttribute('r',r/V.k);p.ci.setAttribute('stroke-width',1/V.k);const w=p.tx.textContent.length*8.6+8,X=cx(p.x),Y=cy(p.y);let ok=false;if(X>-20&&X<W()+20&&Y>-20&&Y<Hh()+20)for(const s of[1,-1]){const b=[s>0?X+r+4:X-r-4-w,Y-11,s>0?X+r+4+w:X-r-4,Y+11];if(!used.some(u=>b[0]<u[2]&&b[2]>u[0]&&b[1]<u[3]&&b[3]>u[1])){used.push(b);p.tx.setAttribute('x',p.x+s*(r+5)/V.k);p.tx.setAttribute('text-anchor',s>0?'start':'end');ok=true;break;}}
   used.push([X-r*.7,Y-r*.7,X+r*.7,Y+r*.7]);p.tx.setAttribute('y',p.y+5/V.k);p.tx.setAttribute('font-size',17/V.k);p.tx.setAttribute('stroke-width',4/V.k);p.tx.style.display=ok?'':'none';}
  me.setAttribute('stroke-width',2/V.k);me.setAttribute('r',me.dataset.on?8/V.k:0);};
 const ani=()=>{cancelAnimationFrame(af);const f=()=>{const e=still?1:.16;V.x+=(T.x-V.x)*e;V.y+=(T.y-V.y)*e;V.k*=(T.k/V.k)**e;draw();if(box.isConnected&&(Math.abs(T.k/V.k-1)>.002||Math.abs(T.x-V.x)*V.k>.4||Math.abs(T.y-V.y)*V.k>.4))af=requestAnimationFrame(f);};f();};
 const fit=v=>{const a=pj(v[1],v[4]),b=pj(v[3],v[2]);T={x:(a[0]+b[0])/2,y:(a[1]+b[1])/2,k:Math.min(W()/(b[0]-a[0]),Hh()/(b[1]-a[1]))*.94};ani();};
 const zoom=(f,mx=W()/2,my=Hh()/2)=>{const k=Math.max(.4,Math.min(60,T.k*f));const wx=(mx-W()/2)/T.k+T.x,wy=(my-Hh()/2)/T.k+T.y;T={x:wx-(mx-W()/2)/k,y:wy-(my-Hh()/2)/k,k};ani();};
 box.addEventListener('wheel',e=>{e.preventDefault();const b=box.getBoundingClientRect();zoom(Math.exp(-e.deltaY*.0022),e.clientX-b.left,e.clientY-b.top);},{passive:false});
 const ps=new Map();let pd=0;box.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;ps.set(e.pointerId,[e.clientX,e.clientY]);panned=false;pd=0;});box.addEventListener('pointermove',e=>{const o=ps.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];if(ps.size===1){if(!panned&&Math.hypot(dx,dy)<5)return;panned=true;T.x-=dx/T.k;T.y-=dy/T.k;V.x=T.x;V.y=T.y;draw();}ps.set(e.pointerId,[e.clientX,e.clientY]);if(ps.size===2){const[a,b]=[...ps.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);const q=box.getBoundingClientRect();if(pd)zoom(d/pd,(a[0]+b[0])/2-q.left,(a[1]+b[1])/2-q.top);pd=d;panned=true;}});const up=e=>{ps.delete(e.pointerId);pd=0;setTimeout(()=>panned=false,0);};box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);box.addEventListener('pointerleave',up);
 // stops along the way: consecutive letters from one place count as a single stay
 const stops=[];R.forEach(r=>{if(r.pl<0||r.in)return;const l=stops.at(-1);if(l&&l.pl===r.pl){l.n++;l.b=r;}else stops.push({pl:r.pl,a:r,b:r,n:1});});range.max=stops.length-1;
 const at=i=>{range.value=i;const s=stops[i],p=PLACES[s.pl],[x,y]=pj(p[3],p[2]);me.dataset.on=1;me.setAttribute('cx',x);me.setAttribute('cy',y);trail.setAttribute('d',stops.slice(Math.max(0,i-14),i+1).map((q,k)=>{const z=pj(PLACES[q.pl][3],PLACES[q.pl][2]);return(k?'L':'M')+z[0].toFixed(1)+' '+z[1].toFixed(1);}).join(''));capt.hidden=false;const a=dateLine(s.a),b=dateLine(s.b);capt.replaceChildren(el('b',{},p[1]),a===b?a:a+' to '+b,el('br'),el('span',{class:'small'},plural(s.n,'letter')));pts.forEach(q=>q.e.classList.toggle('on',q.k===s.pl));
  const sx=(x-T.x)*T.k+W()/2,sy=(y-T.y)*T.k+Hh()/2;if(sx<W()*.12||sx>W()*.86||sy<Hh()*.16||sy>Hh()*.88){T.x=x;T.y=y;ani();}else draw();};
 const stop=()=>{clearInterval(playT);playT=0;play.textContent='Follow his path';};stop();play.onclick=()=>{if(playT)return stop();if(+range.value>=stops.length-1)range.value=0;play.textContent='Pause';at(+range.value);playT=setInterval(()=>{if(!box.isConnected)return stop();const n=+range.value+1;if(n>=stops.length)return stop();at(n);},still?1400:850);};range.oninput=()=>{stop();at(+range.value);};
 new ResizeObserver(()=>{if(box.isConnected)draw();}).observe(box);fit(views[0]);V={...T};draw();}
async function vPlace(k){const i=PLACES.findIndex(p=>p[0]===k);if(i<0)return go('places');const rs=R.filter(r=>r.pl===i&&!r.in);hero(PLACES[i][1],[plural(rs.length,'letter')+' written here, '+rs[0].y+(rs.at(-1).y!==rs[0].y?' to '+rs.at(-1).y:'')+'.'],true);const L=el('div');body(el('div',{class:'bar'},el('button',{class:'quiet',type:'button',onclick:()=>go('places')},'‹ The map')),L);const o={group:'year',hidePlace:true};list(L,rs,o);const h=location.hash;await Promise.all([...new Set(rs.map(fileOf))].map(loadFile)).catch(()=>{});await soonTr(rs.map(r=>r.y));if(location.hash===h)list(L,rs,o);}

/* ---------- search and the full list ---------- */
// one letter of the query can stand for its older or accented spellings: muss finds muß, Teil finds Theil
const LET={a:'[aàáâä]',e:'[eèéêë]',i:'[iìíîïj]',o:'[oòóôö]',u:'[uùúûü]',c:'[cç]',n:'[nñ]',t:'th?'};
function rx(q){const T=[];q.replace(/["“”„]([^"“”„]+)["“”„]|(\S+)/g,(m,a,b)=>{T.push(a||b);return'';});if(!T.length)return null;return T.map(t=>{let o='';const s=t.toLowerCase();for(let i=0;i<s.length;i++){const c=s[i],n=s[i+1];if((c==='s'&&n==='s')||c==='ß'){o+='(?:ss|ß)';if(c==='s')i++;}else if('aou'.includes(c)&&n==='e'){o+='(?:'+c+'e|'+({a:'ä',o:'ö',u:'ü'}[c])+')';i++;}else if(c==='t'&&n==='h'){o+='th?';i++;}else o+=LET[c]||(/\s/.test(c)?'\\s+':c.replace(/[^\p{L}\p{N}]/gu,'\\$&'));}return new RegExp(o,'giu');});}
const ptext=new Map();const de=r=>{let t=ptext.get(r.id);if(t===undefined){const x=r.mir?r.ml.de:texts.get(r.id);t=x?x.p.map(p=>plain(p[1])).join(' '):'';if(t)ptext.set(r.id,t);}return t;};
const en=r=>{const a=r.mir?r.ml.en:mirror.get(r.id)?.en,b=Store.tr.get(slug(r.id));return(a?a.p.map(p=>plain(p[1])).join(' '):'')+' '+(b?b.p.map(p=>plain(p[1])).join(' '):'');};
const escp=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function snippet(t,X){X[0].lastIndex=0;const m=X[0].exec(t);if(!m)return null;const a=Math.max(0,m.index-70);let s=t.slice(a,m.index+m[0].length+130);const all=new RegExp(X.map(x=>x.source).join('|'),'giu');let o='',i=0;for(const k of s.matchAll(all)){if(!k[0])continue;o+=escp(s.slice(i,k.index))+'<mark>'+escp(k[0])+'</mark>';i=k.index+k[0].length;}return(a?'… ':'')+o+escp(s.slice(i))+' …';}
const F={q:'',from:'',to:'',who:'',pl:'',kind:'',lang:'both'};
async function vLetters(){hero('All letters',null,true);const S=(id,l,o)=>{const s=el('select',{id,'aria-label':l},...o.map(([v,t])=>el('option',{value:v},t)));s.value=F[id.slice(2)]??'';return s;};
 const q=el('input',{type:'search',id:'f-q',placeholder:'Search the text, such as Einsamkeit or “Jenseits von Gut”','aria-label':'Search the text'});q.value=F.q;
 const who=tally(R.filter(r=>!r.mir),r=>r.who);const plc=tally(R,r=>r.pl>=0?[String(r.pl)]:[]);
 const ctl=[S('f-from','From year',[['','From 1850'],...YEARS.map(y=>[y,'From '+y])]),S('f-to','To year',[['','To 1889'],...YEARS.map(y=>[y,'To '+y])]),S('f-who','Person',[['','Anyone'],...who.map(([n,c])=>[n,cap(nm(n))+' ('+c+')'])]),S('f-pl','Place',[['','Anywhere'],...plc.map(([k,c])=>[k,PLACES[k][1]+' ('+c+')'])]),S('f-kind','Kind',[['','Everything'],['out','Letters from him'],['in','Letters to him'],['draft','Drafts and fragments'],['postcard','Postcards'],['telegram','Telegrams'],['mark','Bookmarked'],['note','With my notes']]),S('f-lang','Search in',[['both','German and English'],['de','German only'],['en','English only']])];
 const head=el('p',{class:'small',role:'status'}),L=el('div'),pr=el('progress',{max:1,value:0,hidden:true});
 const ch=(t,p,h)=>el('button',{class:'quiet',type:'button',style:'text-align:left;padding:12px 16px;flex:1 1 240px',onclick:()=>go(h)},el('span',{style:'font:400 21px/1.2 var(--serif);display:block'},t),el('span',{class:'small'},p));
 body(el('div',{class:'bar'},ch('The last letters','January 1889, from Turin','y-1889'),ch('Letters to Nietzsche',plural(R.filter(r=>r.in).length,'letter')+(extra.length?'':', 1881 to 1884'),'to-him'),forged.length>0&&ch('Elisabeth’s forgeries',plural(forged.length,'text')+' from The Nietzsche Channel','forgeries'),after.length>0&&ch('After the collapse',plural(after.length,'letter')+', Peter Gast to Carl Fuchs','after')),
  el('div',{class:'bar'},el('div',{class:'grow',style:'flex-basis:100%'},q),...ctl.map(c=>{c.style.flex='1 1 150px';c.style.width='auto';return c;}),el('button',{class:'quiet',type:'button',onclick:()=>{Object.assign(F,{q:'',from:'',to:'',who:'',pl:'',kind:'',lang:'both'});vLetters();}},'Clear')),folderLine(),pr,head,L);
 let run=0;const paint=async()=>{const me=++run;F.q=q.value;ctl.forEach(c=>F[c.id.slice(2)]=c.value);const X=rx(F.q.trim());if(X){pr.hidden=false;const D=F.lang!=='en',E=F.lang!=='de',ys=YEARS;let a=D?0:1,b=0;const show=()=>pr.value=D&&E?(a+b)/2:D?a:b;show();await Promise.all([D&&loadAll(p=>{a=p;show();}).catch(()=>toast('Some years did not load, so the search is incomplete.')),E&&Promise.all(ys.map(y=>Store.trYear(y).then(()=>{b+=1/ys.length;show();})))]);pr.hidden=true;}if(me!==run||!L.isConnected)return;
  const a=+F.from||0,b=+F.to||9999;let rs=(X?everything().sort((p,q)=>p.y-q.y):R).filter(r=>r.y>=a&&r.y<=b&&(!F.who||r.who.includes(F.who))&&(F.pl===''||r.pl===+F.pl)&&(!F.kind||({out:!r.in,in:r.in,draft:r.dr||r.fr,mark:markOf(r)?.b,note:markOf(r)?.note}[F.kind]??r.k===F.kind)));
  const hit=new Map();if(X)rs=rs.filter(r=>{const d=F.lang!=='en'?de(r):'',e=F.lang!=='de'?en(r):'';const h=whoLine(r)+' '+r.dt;const ok=X.every(x=>{x.lastIndex=0;if(x.test(d))return true;x.lastIndex=0;if(x.test(e))return true;x.lastIndex=0;return x.test(h);});if(ok)hit.set(r.id,snippet(e,X)||snippet(d,X));return ok;});
  head.textContent=X?plural(rs.length,'letter')+' found':plural(rs.length,'letter')+' shown';list(L,rs,{group:'year',snip:X?r=>hit.get(r.id):null,q:X?F.q:null});};
 let t;q.oninput=()=>{clearTimeout(t);t=setTimeout(paint,260);};ctl.forEach(c=>c.onchange=paint);await paint();}
async function vToHim(){const rs=R.filter(r=>r.in);hero('Letters to Nietzsche',extra.length?'The critical edition online carries 1881 to 1884. The others come from The Nietzsche Channel.':'The critical edition online carries 1881 to 1884.',true);const L=el('div');body(folderLine(),L);list(L,rs,{group:'year'});const h=location.hash;await Promise.all([1881,1882,1883,1884].map(y=>loadFile('in-'+y))).catch(()=>{});if(location.hash===h)list(L,rs,{group:'year'});}
function vAfter(){hero('After the collapse','Peter Gast, whose real name was Heinrich Köselitz, writes to Carl Fuchs about their friend, from January 1889 to October 1891.',true);const L=el('div');body(folderLine(true),L);list(L,after,{group:'year',none:'The letters are locked.'});}
function vForged(){hero('Elisabeth’s forgeries','Texts that Nietzsche’s sister passed off as copies of his letters to her. The Nietzsche Channel collects them in German with their edition references.',true);const L=el('div');body(folderLine(true),L);list(L,forged,{group:'year',none:'The texts are locked.'});}

/* ---------- the private letters ---------- */
// data/channel.bin is a gzipped JSON file under AES-256-GCM. Without the key it is noise.
const Vault=(()=>{let key='',state='locked',pend='';
 const b64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
 async function open(k){const raw=b64(k);if(raw.length!==32)throw{code:'key'};const r=await fetch('data/channel.bin');if(!r.ok)throw{code:'net'};const buf=new Uint8Array(await r.arrayBuffer());const ck=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt']);let z;try{z=await crypto.subtle.decrypt({name:'AES-GCM',iv:buf.slice(0,12)},ck,buf.slice(12));}catch(e){throw{code:'key'};}
  return JSON.parse(await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('gzip'))).text());}
 const why=e=>e?.code==='key'||e?.name==='InvalidCharacterError'?'That key does not open the letters. Copy all of it and try again.':'The private letters did not load. Check your connection and reload.';
 // show the new letters without moving a reader off the page they are on
 function show(){if(pend){const h=pend;pend='';if(fromSlug(h.slice(2)))return go(h);}if(cur){$('#reader')._paint?.();return;}if(view&&!['years','gleanings','places'].includes(view)&&$('#sheet').scrollTop<60&&!document.activeElement?.matches('input,textarea,select'))route(true);}
 async function unlock(k){k=k.trim().replace(/^.*#?unlock-/,'');const b=await open(k);key=k;state='open';await Idb.put(k,'key').catch(()=>{});navigator.storage?.persist?.().catch(()=>{});takeBundle(b);show();return extra.length;}
 async function resume(){const k=await Idb.get('key');if(!k){state='locked';if(pend){pend='';toast('That letter is private. Open Sources to enter the key.');}return;}key=k;state='wait';try{takeBundle(await open(k));state='open';show();}catch(e){state='failed';pend='';toast(why(e));}}
 async function lock(){await Idb.put('','key');key='';state='locked';Store.tr.forEach((v,k)=>{if(/^(TNC|EFN|PGF)-/.test(k))Store.tr.delete(k);});takeBundle(null);route(true);}
 return{unlock,resume,lock,why,wait:h=>{if(state==='wait'||state==='start'){pend=h;return true;}return false;},begin:()=>{state='start';},get open(){return state==='open'}};})();
const folderLine=ask=>{const d=el('div',{class:'bar small folderline'});if(ask&&!Vault.open)d.append(el('span',{class:'grow'},'These texts are private. Enter the key to open them.'),el('button',{class:'quiet',type:'button',onclick:()=>$('#bSources').click()},'Enter the key'));else d.hidden=true;return d;};

/* ---------- reader ---------- */
let cur=null,rq=null,mode='both',enSrc='';try{mode=localStorage.getItem('nl.mode')||'both';}catch(e){}
const paras=(p,lang)=>{const d=el('div',{class:'txt',lang});for(const[c,h]of p)d.append(el('p',{class:c,html:safe(h)}));return d;};
function hilite(root,q){const X=rx(q);if(!X)return;const all=new RegExp(X.map(x=>x.source).join('|'),'giu');const w=document.createTreeWalker(root,4),ns=[];while(w.nextNode())ns.push(w.currentNode);for(const n of ns){const ms=[...n.data.matchAll(all)].filter(m=>m[0]);if(!ms.length)continue;const f=document.createDocumentFragment();let i=0;for(const m of ms){f.append(n.data.slice(i,m.index),el('mark',{},m[0]));i=m.index+m[0].length;}f.append(n.data.slice(i));n.replaceWith(f);}}
// the setting: once a letter has English, its German stays out of sight until asked for
// all three start switched on; a choice made in Settings is kept on the device
const OPT={hideDe:true,hideSrc:true,hideCav:true};let hideDe=false;
function useOpt(o){for(const k in OPT)if(typeof o?.[k]==='boolean')OPT[k]=o[k];hideDe=OPT.hideDe;document.body.classList.toggle('nosrc',OPT.hideSrc);document.body.classList.toggle('nocav',OPT.hideCav);}
try{const old=localStorage.getItem('nl.hideDe');useOpt({hideDe:old===null?true:old==='1',...JSON.parse(localStorage.getItem('nl.opt')||'{}')});}catch(e){}
Store.on(()=>{if(cur)$('#reader')._sync?.();});
Store.on(()=>{const v=Store.st.get('reading');if(!v)return;const was=hideDe;useOpt(v);try{localStorage.setItem('nl.opt',JSON.stringify(OPT));}catch(e){}if(cur&&was!==hideDe)$('#reader')._paint?.();});
async function openLetter(r){cur=r;let peek=false,trOk=false;const box=$('#reader');const L=ctx.includes(r)?ctx:R;const i=L.indexOf(r);const step=d=>{const n=L[i+d];if(n)go('l-'+slug(n.id));};box._step=step;
 const mk=markOf(r)||{};const bm=el('button',{class:'quiet',type:'button','aria-pressed':!!mk.b,onclick:async()=>{const m={...(markOf(r)||{}),at:Date.now()};m.b=!m.b;bm.setAttribute('aria-pressed',m.b);bm.textContent=m.b?'Bookmarked':'Bookmark';await Store.mark(slug(r.id),m.b||m.note?m:null).catch(()=>{});}},mk.b?'Bookmarked':'Bookmark');
 const seg=(k,t)=>el('button',{class:'quiet',type:'button','aria-pressed':mode===k,onclick:()=>{mode=k;try{localStorage.setItem('nl.mode',k);}catch(e){}paint();$$('[data-m]',box).forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===k));},'data-m':k},t);
 const pk=el('button',{class:'quiet',type:'button',hidden:true,onclick:()=>{peek=!peek;paint();}});
 const head=el('div',{class:'lhead'}),panes=el('div',{class:'panes'}),under=el('div',{class:'under'});
 const kinds=[r.forged&&'forged by his sister',KINDS[r.k],r.dr&&'draft',r.fr&&'fragment',r.pb&&'recipient or details presumed by the editors'].filter(Boolean);
 head.append(el('h2',{},r.forged?'Forged letter to Elisabeth Nietzsche':whoLine(r)),el('p',{},dateLine(r)+(placeName(r)||r.place?', '+(r.in?'':'from ')+(placeName(r)||r.place):'')+(kinds.length?'. '+cap(kinds.join(', '))+'.':'')),el('p',{class:'small'},r.mir?r.dt+': '+r.h+(r.ref?' '+r.ref:''):'Nr. '+r.n+'. '+r.h+(r.dt?' · '+r.dt:'')));
 box.replaceChildren(el('div',{class:'rbar'},el('button',{class:'quiet',type:'button',onclick:closeLetter},'Close'),el('button',{class:'quiet',type:'button','aria-label':'Previous letter',disabled:i<=0,onclick:()=>step(-1)},'‹'),el('button',{class:'quiet',type:'button','aria-label':'Next letter',disabled:i>=L.length-1,onclick:()=>step(1)},'›'),el('span',{class:'gap'}),seg('en','English'),seg('de','German'),seg('both','Both'),pk,bm),head,panes,under);
 box.hidden=false;box.scrollTop=0;document.body.classList.add('reading');box.style.animation='none';box.offsetWidth;box.style.animation='';setTimeout(()=>{if(cur)Scene.s.run=false;},600);
 // notes and context
 const nt=el('textarea',{id:'note',placeholder:'Your thoughts on this letter','aria-label':'Private note'});nt.value=mk.note||'';const ns=el('p',{class:'small'},'Saves as you type, in this browser only.');let nT;const save=()=>{clearTimeout(nT);const v=nt.value.trim(),o=markOf(r)||{};if((o.note||'')===v)return;ns.textContent='Saving …';Store.mark(slug(r.id),v||o.b?{...o,note:v,at:Date.now()}:null).then(()=>ns.textContent='Saved.',()=>ns.textContent='Not saved.');};nt.oninput=()=>{clearTimeout(nT);nT=setTimeout(save,900);};nt.onblur=save;
 // a letter opened from a link can be on screen before the saved notes arrive
 let seen=nt.value;box._sync=()=>{const m=markOf(r)||{};if(nt.value===seen&&!nt.matches(':focus')&&(m.note||'')!==seen)nt.value=seen=m.note||'';if(nt.value===(m.note||'')&&!/Sav(ing|ed\.)/.test(ns.textContent))ns.textContent='Saves as you type, in this browser only.';bm.setAttribute('aria-pressed',!!m.b);bm.textContent=m.b?'Bookmarked':'Bookmark';};
 const lf=LIFE[r.y];const lastLife=lf?r.y:[...Object.keys(LIFE)].map(Number).filter(y=>y<r.y).pop();
 under.append(el('section',{},el('h3',{},'Your note'),nt,ns),el('section',{},el('h3',{},'His life in '+(lf?r.y:'these years')),...(LIFE[lastLife]||[]).map(t=>el('p',{},(lf?'':lastLife+': ')+t)),el('div',{class:'srcd'},src()),r.y>1850&&!r.in&&!r.third&&el('p',{class:'small'},'Written in the same '+(r.m?'month':'year')+': ',nearby(r))),
  el('section',{class:'srcd'},el('h3',{},'Source'),r.mir?el('p',{},'The Nietzsche Channel, from your own copy.'):el('p',{},el('a',{href:'https://www.nietzschesource.org/eKGWB/'+encodeURI(r.id)},'eKGWB/'+r.id),', Nietzsche Source. German text based on the critical edition by Colli and Montinari, edited by Paolo D’Iorio.'),el('button',{class:'quiet',type:'button',onclick:()=>copy(cite(r))},'Copy citation')));
 // text
 let deT=null;const enOf=()=>({ch:r.mir?r.ml.en:mirror.get(r.id)?.en,tr:Store.tr.get(slug(r.id))});
 const paneDe=()=>{const p=el('section',{class:'pane de'},el('div',{class:'src'},el('h3',{style:'margin:0'},'German',el('span',{class:'srcd'},r.mir?', The Nietzsche Channel':', critical edition'))));if(!deT)p.append(el('p',{},r.mir?'Your copy of the Channel has no German text for this letter.':'Loading …'));else{p.append(paras(deT.p,'de'));if(r.mir&&deT.f?.length)p.append(notes(deT.f));if(deT.f&&!r.mir)p.append(el('div',{class:'notes'},el('p',{html:safe(deT.f)})));}return p;};
 const notes=f=>el('details',{class:'notes'},el('summary',{},plural(f.length,'editorial note')),...f.map(x=>el('p',{html:safe(x)})));
 const paneEn=()=>{const e=enOf();const k=e[enSrc]?enSrc:e.ch?'ch':e.tr?'tr':'';const bar=el('div',{class:'src'});const p=el('section',{class:'pane en'},bar);
  if(e.ch&&e.tr)bar.append(...[['ch','The Nietzsche Channel'],['tr','New translation']].map(([s,t])=>el('button',{class:'quiet',type:'button','aria-pressed':s===k,onclick:()=>{enSrc=s;paint();}},t)));else bar.append(el('h3',{style:'margin:0'},'English',k==='ch'&&el('span',{class:'srcd'},', The Nietzsche Channel')));
  p.dataset.k=k;
  if(k==='ch'){if(!r.mir&&!e.ch.sure)bar.append(el('span',{class:'small cav'},'Paired by recipient and approximate date: '+e.ch.head));p.append(paras(e.ch.p,'en'));if(e.ch.f?.length)p.append(notes(e.ch.f));}
  else if(k==='tr')p.append(paras(e.tr.p,'en'));
  else if(!trOk)p.append(el('p',{},'Looking for the English …'));
  else p.append(el('p',{},'The English for this letter did not load. Check your connection and reload.'));return p;};
 function paint(){const e=enOf(),has=!!(e.ch||e.tr);const m=!hideDe?mode:(has||!trOk)&&!peek?'en':'both';$$('[data-m]',box).forEach(b=>b.hidden=hideDe);pk.hidden=!hideDe||!has;pk.textContent=peek?'Hide German':'Show German';panes.className='panes '+(m==='both'?'two':'one');head.classList.toggle('one',m!=='both');panes.replaceChildren(...(m==='de'?[paneDe()]:m==='en'?[paneEn()]:[paneEn(),paneDe()]));if(rq)hilite(panes,rq);}
 box._paint=()=>{if(cur===r)paint();};
 if(r.mir)deT=r.ml.de||null;else deT=texts.get(r.id)||null;paint();
 if(!r.mir&&!deT){try{await loadFile(fileOf(r));}catch(e){toast('This letter did not load. Check your connection and reload.');}deT=texts.get(r.id)||null;if(cur===r)paint();}
 if(!trOk){await whenTr(r.y);trOk=true;if(cur===r)box._paint();}}
function nearby(r){const q=R.filter(x=>x!==r&&!x.in&&x.y===r.y&&(!r.m||x.m===r.m)&&!x.mir);const f=el('span');if(!q.length){f.textContent='nothing else survives.';return f;}q.slice(0,4).forEach((x,i)=>f.append(i?', ':'',el('a',{href:'#l-'+slug(x.id)},x.who.map(nm).join(' and ')+(x.d?' ('+x.d+' '+MON[x.m]+')':''))));if(q.length>4)f.append(' and '+(q.length-4)+' more.');return f;}
const cite=r=>r.third?`${r.who[0]}, letter to ${r.to}, ${dateLine(r)}. The Nietzsche Channel.`:`Friedrich Nietzsche, ${r.in?'letter from ':'letter to '}${r.who.join(' and ')}, ${dateLine(r)}. `+(r.mir?'The Nietzsche Channel.':`eKGWB/${r.id}. https://www.nietzschesource.org/eKGWB/${encodeURI(r.id)}`);
let back='years';function closeLetter(){go(back);}
function hideReader(){if(!cur)return;$('#note')?.blur();cur=null;$('#reader').hidden=true;$('#keep').hidden=true;held=null;document.body.classList.remove('reading');Scene.s.run=true;}

/* keep a passage */
function selInfo(){const s=getSelection();if(!cur||!s.rangeCount||s.isCollapsed)return null;const t=s.toString().trim();if(t.length<3)return null;const n=s.anchorNode.nodeType===1?s.anchorNode:s.anchorNode.parentElement;const x=n.closest('.txt');if(!x||!$('#reader').contains(x))return null;const pane=x.closest('.pane');const lang=x.lang;const who=lang==='de'?'German':(pane.dataset.k==='tr'?'English':'trans. The Nietzsche Channel');return{t,who,rc:s.getRangeAt(0).getBoundingClientRect()};}
// phones drop the selection as soon as the button is tapped, so the passage is remembered while the button shows
let sT,held=null,pressing=false;const touch=matchMedia('(pointer:coarse)');
function offerKeep(){const k=$('#keep');if(pressing)return;const i=selInfo();if(!i){held=null;k.hidden=true;return;}held={...i,r:cur};k.hidden=false;if(touch.matches){k.style.left=k.style.top='';return;}const w=k.offsetWidth;k.style.left=Math.max(10,Math.min(innerWidth-w-10,i.rc.left+i.rc.width/2-w/2))+'px';k.style.top=Math.max(120,Math.min(innerHeight-60,i.rc.bottom+10))+'px';}
document.addEventListener('selectionchange',()=>{clearTimeout(sT);sT=setTimeout(offerKeep,180);});
async function keepHeld(){const i=held;held=null;pressing=false;$('#keep').hidden=true;if(!i)return;getSelection().removeAllRanges();try{await Store.glean(newId(),{t:i.t,l:slug(i.r.id),from:whoLine(i.r)+', '+dateLine(i.r)+' ('+i.who+')',tag:'',note:'',at:Date.now()});toast('Kept in Gleanings','See it',()=>go('gleanings'));}catch(e){}}
{const k=$('#keep');k.addEventListener('pointerdown',e=>{pressing=true;e.preventDefault();});
 // act on the touch itself; the click that follows can arrive late or not at all
 k.addEventListener('touchend',e=>{if(e.cancelable)e.preventDefault();const t=e.changedTouches[0],b=k.getBoundingClientRect();if(t.clientX>=b.left&&t.clientX<=b.right&&t.clientY>=b.top&&t.clientY<=b.bottom)keepHeld();else{pressing=false;offerKeep();}});
 k.addEventListener('touchcancel',()=>{pressing=false;offerKeep();});k.onclick=keepHeld;addEventListener('pointerup',e=>{if(e.pointerType==='mouse'&&pressing)setTimeout(()=>{pressing=false;offerKeep();},0);});}
const saveFile=(name,data,type)=>{const u=URL.createObjectURL(new Blob([data],{type}));const a=el('a',{href:u,download:name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),20000);};
const newId=()=>'g'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);

/* ---------- gleanings: a commonplace book ---------- */
let gq='',edit=null;const draft={t:'',from:'',tag:'',note:''};
function vGlean(){hero('Gleanings','Passages worth keeping. Select any text in a letter to keep it, or paste words from anywhere.',true);
 const fld=(k,l,t,ph)=>{const i=el(t,{id:'g-'+k,placeholder:ph,type:t==='input'?'text':null});i.value=draft[k];i.oninput=()=>draft[k]=i.value;return el('label',{},l,i);};
 const form=el('form',{onsubmit:async e=>{e.preventDefault();const t=draft.t.trim();if(!t){$('#g-t').focus();return;}const o=edit?Store.gl.get(edit):{};const id=edit||newId();const v={...o,t,from:draft.from.trim(),tag:draft.tag.trim(),note:draft.note.trim(),at:o.at||Date.now()};if(!v.l)delete v.l;try{await Store.glean(id,v);reset();toast('Saved');}catch(x){}}},el('h3',{style:'font-size:26px'},edit?'Edit passage':'Add a passage'),fld('t','Passage','textarea','Paste or type the words'),fld('from','Where it comes from','input','Letter, book or page'),fld('tag','Theme','input','Such as solitude or eternal return'),fld('note','Your thought','textarea','Optional'),el('div',{class:'bar'},el('button',{class:'solid',type:'submit'},edit?'Save changes':'Save passage'),edit&&el('button',{class:'quiet',type:'button',onclick:()=>reset()},'Cancel')));
 const reset=()=>{edit=null;Object.assign(draft,{t:'',from:'',tag:'',note:''});vGlean();};
 const find=el('input',{type:'search',id:'gq',placeholder:'Search your gleanings','aria-label':'Search your gleanings'});find.value=gq;const L=el('div');
 for(const g of Store.gl.values())if(g.from)g.from=g.from.replace('(machine translation by Claude)','(English)');const all=()=>[...Store.gl].sort((a,b)=>b[1].at-a[1].at);const md=()=>all().map(([,g])=>'> '+g.t.replace(/\n/g,'\n> ')+'\n\n'+(g.from?g.from+'\n':'')+(g.tag?'Theme: '+g.tag+'\n':'')+(g.note?'\n'+g.note+'\n':'')).join('\n---\n\n');
 const tools=el('div',{class:'bar'},el('div',{class:'grow'},find),el('button',{class:'quiet',type:'button',onclick:()=>copy(md())},'Copy all'),el('button',{class:'quiet',type:'button',onclick:()=>saveFile('nietzsche-gleanings.md',md(),'text/markdown')},'Download'));
 const paint=()=>{const f=fold(gq.trim());const a=all().filter(([,g])=>!f||fold([g.t,g.from,g.tag,g.note].join(' ')).includes(f));L.replaceChildren(...a.map(([id,g])=>el('div',{class:'q'},el('blockquote',{},g.t),g.from&&el('p',{class:'small'},g.l&&fromSlug(g.l)?el('a',{href:'#l-'+g.l},g.from):g.from),g.note&&el('p',{},g.note),g.tag&&el('p',{class:'small'},'Theme: '+g.tag),el('div',{class:'bar'},el('button',{type:'button',onclick:()=>copy(g.t+(g.from?'\n\n'+g.from:''))},'Copy'),el('button',{type:'button',onclick:()=>{edit=id;for(const k in draft)draft[k]=g[k]||'';vGlean();$('#g-t').focus();}},'Edit'),el('button',{type:'button',onclick:async()=>{try{await Store.glean(id,null);toast('Deleted','Undo',()=>Store.glean(id,{...g}).catch(()=>{}));}catch(e){}}},'Delete')))));if(!a.length)L.append(el('p',{class:'empty'},Store.gl.size?'Nothing matches that search.':'Nothing kept yet. Open a letter, select a sentence, and press Keep this passage.'));tools.hidden=!Store.gl.size;};
 find.oninput=()=>{gq=find.value;paint();};body(el('div',{class:'glean'},form,el('div',{},tools,L)));vGlean.paint=paint;paint();}
Store.on(()=>{if(view==='gleanings'&&!cur&&$('.glean'))vGlean.paint();$('#reader')._paint&&cur&&!$('#note')?.matches(':focus')&&0;});

/* ---------- settings ---------- */
$('#bSettings').onclick=()=>{const d=$('#dlg');
 // the two sounds share one kind of row: a switch, then a volume slider while it is on
 const snd=(S,id,t,more,extra)=>{const vr=el('input',{type:'range',id:id+'Vol',min:10,max:100,step:5,'aria-label':t+' volume',oninput:()=>S.setVol(vr.value/100)});vr.value=Math.round(S.vol*100);const vb=el('div',{hidden:!S.on},el('label',{class:'vol'},el('span',{},'Volume'),vr),extra);
  const wc=el('input',{type:'checkbox',id,role:'switch',onchange:()=>{S.set(wc.checked);vb.hidden=!wc.checked;}});wc.checked=S.on;return el('div',{},el('label',{class:'sw'},wc,el('span',{},el('b',{},t),el('span',{class:'small'},more))),vb);};
 const np=el('span',{class:'small',role:'status'}),nx=el('button',{class:'quiet',type:'button',onclick:()=>Parlour.next()},'Next piece');const nowP=()=>{const p=Parlour.now;nx.hidden=!p;np.textContent=Parlour.err||(p?p.who+': '+p.title:Parlour.loading?'Tuning the piano …':'');};nowP();const unP=Parlour.sub(nowP);d.addEventListener('close',unP,{once:true});
 const wind=[el('h3',{},'Ambience'),snd(Wind,'sWind','Mountain wind','A soft wind while you read and walk.'),snd(Parlour,'sPiano','Piano from his time','Quiet pieces by Chopin, Schumann, Schubert, Beethoven and Liszt. His letters name all five.',el('div',{class:'np'},np,nx)),el('h3',{},'Sound effects'),snd(Sfx,'sSfx','Sounds as you move about','A rising rush when you leave the mountains, a long falling one when you return, and paper when you open a letter.'),el('p',{class:'small',style:'margin-top:16px'},'Sound choices stay on this device. After a reload, the sound returns with your first press.')];
 const inF=el('input',{type:'file',id:'bkFile',accept:'.json,application/json',hidden:true,onchange:async()=>{const f=inF.files[0];inF.value='';if(!f)return;let o;try{o=JSON.parse(await f.text());if(o?.app!=='nietzsche-letters')throw 0;}catch(e){bkS.textContent='That is not a backup from this app.';return;}try{const n=await Store.restore(o);bkS.textContent=n?plural(n,'item')+' added.':'Nothing new in that file.';d.addEventListener('close',()=>route(true),{once:true});}catch(e){bkS.textContent='This browser would not save them. Its storage may be full.';}}});const bkS=el('p',{class:'small',role:'status'});
 const keepB=[el('h3',{},'Your saved items'),el('p',{class:'small'},'Bookmarks, notes, gleanings and portraits stay in this browser. Save a backup to move them to another device, or before you clear your browsing data.'),el('div',{class:'bar'},el('button',{class:'quiet',type:'button',onclick:async()=>saveFile('nietzsche-letters-backup.json',JSON.stringify(await Store.backup()),'application/json')},'Save a backup'),el('button',{class:'quiet',type:'button',onclick:()=>inF.click()},'Add from a backup'),inF),bkS];
 const sw=(k,id,t,more)=>{const c=el('input',{type:'checkbox',id,role:'switch'});c.checked=OPT[k];c.onchange=()=>Store.set('reading',{...OPT,[k]:c.checked}).catch(()=>{useOpt({[k]:!c.checked});c.checked=OPT[k];});return el('label',{class:'sw'},c,el('span',{},el('b',{},t),el('span',{class:'small'},more)));};
 d.replaceChildren(el('h2',{},'Settings'),sw('hideDe','sHide','Hide the German when a letter has English','Letters without English still show the German. Press Show German in any letter to bring it back.'),
  sw('hideSrc','sSrc','Hide sources inside letters','Removes the Source section with its citation button, the edition names and the Sources button while you read.'),
  sw('hideCav','sCav','Hide translation notes inside letters','Removes the notes on how a translation was matched to its letter.'),...wind,...keepB,el('div',{class:'bar',style:'margin-top:18px'},el('button',{class:'solid',type:'button',onclick:()=>d.close()},'Done'),el('button',{class:'quiet',type:'button',onclick:()=>{d.close();$('#bSources').click();}},'Sources')));d.showModal();};
/* ---------- sources ---------- */
const vaultUi=d=>{const box=el('div'),say=el('p',{class:'small',role:'status'});const draw=()=>{if(Vault.open){box.replaceChildren(el('p',{},plural([...mirror.values()].filter(m=>m.en).length+extra.filter(r=>r.ml.en).length,'letter')+' in The Nietzsche Channel’s English, with its notes, and '+plural(extra.length,'letter')+' the edition does not print online. The translations and notes are that site’s property, so this copy is private and stays locked for everyone without the key.'),el('div',{class:'bar'},el('button',{class:'quiet',type:'button',onclick:async()=>{await Vault.lock();draw();}},'Lock them on this device')));return;}
 const i=el('input',{type:'text',id:'vKey',autocomplete:'off',spellcheck:'false','aria-label':'Key',placeholder:'Paste the key'});box.replaceChildren(el('p',{},'This site also holds a private set of letters. They open with a key.'),el('form',{class:'bar',onsubmit:async e=>{e.preventDefault();if(!i.value.trim())return i.focus();say.textContent='Opening …';try{await Vault.unlock(i.value);say.textContent='';draw();}catch(x){say.textContent=Vault.why(x);}}},el('div',{class:'grow'},i),el('button',{class:'quiet',type:'submit'},'Open')),say);};draw();return[el('h3',{},'Private letters'),box];};
$('#bSources').onclick=()=>{const d=$('#dlg');const out=R.filter(r=>!r.in&&!r.mir).length,inn=R.filter(r=>r.in&&!r.mir).length;d.replaceChildren(el('h2',{},'Sources'),
 el('h3',{},'German text'),el('p',{},nf.format(out)+' items by Nietzsche and '+nf.format(inn)+' addressed to him, from the ',el('a',{href:'https://www.nietzschesource.org/eKGWB/'},'Digitale Kritische Gesamtausgabe'),' (eKGWB), edited by Paolo D’Iorio and based on the critical text by Giorgio Colli and Mazzino Montinari. Nietzsche Source releases it under CC BY-NC-ND 4.0. The wording follows the edition, with its editors’ published corrections in place. Angle brackets mark their additions.'),
 el('h3',{},'What the app worked out'),el('p',{},'A program read the date, place and recipient from the edition’s own headings. '+nf.format(R.filter(r=>!r.in&&!r.mir&&r.pl<0).length)+' items name no place it could read, and '+nf.format(R.filter(r=>!r.mir&&!r.m).length)+' name no month. Letters to two people count for both.'),
 el('h3',{},'English text'),el('p',{},'The English is a machine translation, and no one has checked it. Check the German before you quote a letter.'),
 ...vaultUi(d),el('h3',{},'Piano music'),el('p',{},'Scores from the ',el('a',{href:'https://www.mutopiaproject.org/'},'Mutopia Project'),', typeset by Magnus Lewis-Smith, Ying-Chun Liu, Ph. Raynaud, Chris Sawer and Rune Zedeler (all CC0), and Ryan Prince (the Liszt, ',el('a',{href:'https://creativecommons.org/licenses/by/4.0/'},'CC BY 4.0'),'). The app shapes the tempo, touch and pedal. The instrument is the ',el('a',{href:'https://archive.org/details/SalamanderGrandPianoV3'},'Salamander Grand Piano'),' by Alexander Holm, ',el('a',{href:'https://creativecommons.org/licenses/by/3.0/'},'CC BY 3.0'),', shortened for this app.'),el('h3',{},'Life and works'),el('p',{},el('a',{href:SEP},'Nietzsche’s Life and Works'),', Stanford Encyclopedia of Philosophy.'),el('h3',{},'Map'),el('p',{},'Natural Earth, public domain. It shows present-day coasts and rivers. Town positions are approximate.'),
 el('div',{class:'bar',style:'margin-top:18px'},el('button',{class:'solid',type:'button',onclick:()=>d.close()},'Close')));d.showModal();};

/* ---------- moving between views ---------- */
let view='',swap=0,lastKey='';
function route(force){let h=decodeURIComponent(location.hash.slice(1))||'years';if(h.startsWith('unlock-')){history.replaceState(null,'',location.pathname+'#years');toast('Opening the private letters …');Vault.unlock(h).then(n=>{toast('The private letters are open on this device.');},e=>toast(Vault.why(e)));h='years';}
 if(h.startsWith('l-')){const r=fromSlug(h.slice(2));if(r){const fresh=!view,had=!!cur;if(fresh)paintView('years');if(!fresh&&!had)Sfx.go('open');openLetter(r);return;}if(/^l-(TNC|EFN|PGF)/.test(h)&&!Vault.wait(h))toast('That letter is private. Open Sources to enter the key.');return go('years');}
 const was=!!cur;hideReader();if(h===lastKey&&!force){if(was)Sfx.go('close');return;}back=h;lastKey=h;const v=h.split('-')[0];if(was&&force!==true&&h===back&&view&&$('#sheet').dataset.key===h)return;
 const S=Scene.s;clearTimeout(swap);const first=!view;if(!first&&force!==true)Sfx.go(v==='years'?'home':view==='years'?'out':'across');if(first||still||force===true){paintView(h);return;}S.tveil=.94;S.tz=v==='years'?1:2.0;swap=setTimeout(()=>paintView(h),430);}
function paintView(h){Beyond.stop();const[v,...rest]=h.split('-'),arg=rest.join('-');const S=Scene.s,sh=$('#sheet');clearInterval(playT);playT=0;const top={y:'years',years:'years',places:'places',place:'places',people:'people',person:'people',letters:'letters',to:'letters',forgeries:'letters',after:'letters',gleanings:'gleanings'}[v]||'years';
 view=v==='years'||top==='years'&&v!=='y'?'years':v;$$('#top nav a').forEach(a=>{if(a.dataset.v===top)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 const isY=view==='years';$('#years').classList.toggle('off',!isY);$('#years').inert=!isY;sh.hidden=isY;sh.dataset.key=h;document.body.classList.remove('scrolled');S.quiet=!isY;S.tveil=isY?0:.30;S.tz=isY?1:v==='y'?1.9:1.35;S.tcy=isY?0:v==='y'?-.35:.15;S.dirty=true;if(isY){if(!YEARS.length)return;setYear(yi);return;}
 sh.scrollTop=0;sh.style.animation='none';sh.offsetWidth;sh.style.animation='';
 ({y:()=>vYear(+arg),places:vPlaces,place:()=>vPlace(arg),people:vPeople,person:()=>vPerson(+arg),letters:vLetters,to:vToHim,forgeries:vForged,after:vAfter,gleanings:vGlean}[v]||(()=>go('years')))();sh.focus({preventScroll:true});}
$('#sheet').addEventListener('scroll',e=>{const y=e.currentTarget.scrollTop;document.body.classList.toggle('scrolled',y>$('#sheetHero').offsetHeight-90);Scene.s.run=y<innerHeight*.7;},{passive:true});
addEventListener('hashchange',()=>route());addEventListener('resize',()=>{if(!YEARS.length)return;try{Scene.size();}catch(e){}Scene.s.dirty=true;});
addEventListener('keydown',e=>{if(e.target.matches('input,textarea,select')||e.metaKey||e.ctrlKey||e.altKey||$('#dlg').open)return;if(cur){if(e.key==='Escape')closeLetter();else if(e.key==='ArrowLeft')$('#reader')._step(-1);else if(e.key==='ArrowRight')$('#reader')._step(1);return;}if(Beyond.on&&view==='years'&&Beyond.key(e))return;if(e.key==='/'){e.preventDefault();go('letters');setTimeout(()=>$('#f-q')?.focus(),700);return;}if(view==='years'){if(e.key==='ArrowLeft'||e.key==='ArrowDown')setYear(yi-1,true);else if(e.key==='ArrowRight'||e.key==='ArrowUp')pastEdge();else if(e.key==='Home')setYear(0,true);else if(e.key==='End')setYear(YEARS.length-1,true);else if(e.key==='Enter'&&!e.target.closest('button,a'))go('y-'+YEARS[yi]);}else if(e.key==='Escape')go('years');});

/* ---------- no page zoom ---------- */
// Safari ignores the viewport setting, so refuse its pinch here. The map keeps its own zoom.
// On an iPhone's Home Screen, iOS can leave the app short after the keyboard closes or on the way back from another page, with
// bare background below it. When the height drops under the tallest seen at this width, make iOS measure the screen again:
// lay the page out afresh, then give it the full height and scroll it a little, which is what a finger would do.
// If iOS still reports the short height after three tries, keep the full height and leave the page alone until the report changes.
if(IOS&&navigator.standalone===true){const root=document.documentElement,tall={};let timers=[],busy=false,held=0;
 const typing=()=>document.activeElement?.matches('textarea,select,input:not([type=range])'),gap=()=>{const w=innerWidth,h=innerHeight;tall[w]=Math.max(tall[w]||0,h);return tall[w]-h;};
 const done=()=>{busy=false;held=0;root.classList.remove('short');root.style.removeProperty('--tall');scrollTo(0,0);try{Scene.size();}catch(e){}Scene.s.dirty=true;};
 const mend=n=>{if(typing()||document.hidden||$('#dlg').open){busy=false;return;}if(gap()<5)return done();if(n>2){busy=false;held=innerHeight;return;}
  busy=true;root.style.setProperty('--tall',tall[innerWidth]+'px');root.classList.add('short');const at=['#sheet','#reader'].map($).filter(e=>e&&!e.hidden).map(e=>{e.style.animation='none';return[e,e.scrollTop];});
  document.body.style.display='none';void root.offsetHeight;document.body.style.display='';at.forEach(([e,y])=>e.scrollTop=y);
  requestAnimationFrame(()=>{scrollTo(0,24);requestAnimationFrame(()=>requestAnimationFrame(()=>{scrollTo(0,0);setTimeout(()=>mend(n+1),260);}));});};
 const look=()=>{timers.forEach(clearTimeout);timers=[180,700,1600].map(t=>setTimeout(()=>{if(!busy&&!typing()&&gap()>=5&&innerHeight!==held)mend(0);else if(!busy&&root.classList.contains('short')&&gap()<5)done();},t));};
 gap();for(const t of['resize','focusout','pageshow','focus','orientationchange','hashchange'])addEventListener(t,look);document.addEventListener('visibilitychange',look);window.visualViewport?.addEventListener('resize',look);}
for(const t of['gesturestart','gesturechange'])document.addEventListener(t,e=>e.preventDefault(),{passive:false});
document.addEventListener('touchmove',e=>{if(e.touches.length>1&&e.cancelable)e.preventDefault();},{passive:false});

/* ---------- start ---------- */
async function start(){let idx;try{[idx,NAMES,PLACES]=await Promise.all([json('data/index.json'),json('data/names.json'),json('data/places.json')]);}catch(e){$('#heroLine').textContent='The letters did not load. Check your connection and reload the page.';return;}
 R=idx.map(x=>({id:x[0],n:x[0].split(',')[1],y:x[1],m:x[2],d:x[3],pl:x[0].startsWith('BAN')?-1:x[4],who:x[5].map(k=>NAMES[k]),dest:x[6],h:x[7],dt:x[8],k:x[9],dr:!!(x[10]&1),fr:!!(x[10]&2),pb:!!(x[10]&4),w:x[11],in:x[0].startsWith('BAN')}));
 R.forEach(r=>{byId.set(r.id,r);if(!r.in)(YC[r.y]=YC[r.y]||[]).push(r);});YEARS=Object.keys(YC).map(Number).sort((a,b)=>a-b);
 const mx=Math.max(...YEARS.map(y=>own(y).length));let ok=false;try{ok=Scene.init($('#sky'),YEARS,YEARS.map(y=>.07+.33*Math.sqrt(own(y).length/mx)));}catch(e){}
 if(!ok)document.documentElement.style.setProperty('--onsky','#111a24');Scene.s.still=still;Scene.s.onframe=labels;buildYears();
 $('#heroLine').textContent=nf.format(R.filter(r=>!r.in).length)+' letters, cards and drafts from the critical edition, 1850 to 1889. Each summit is a year. Its height shows how many he wrote.';
 // the opening flight: from childhood to the summer of 1881
 const S=Scene.s;const goal=YEARS.indexOf(1881);yi=goal;if(still){S.x=S.tx=goal*Scene.SP;S.veil=S.tveil=0;}else{S.x=(goal-7)*Scene.SP;S.cy=-.5;S.z=1.25;S.tz=1;}
 if(ok)Scene.start();Vault.begin();const keyed=location.hash.startsWith('#unlock-');
 route();if(ok&&still){Scene.draw();labels();}if(!keyed)Vault.resume();
}
Store.init();start();
}
