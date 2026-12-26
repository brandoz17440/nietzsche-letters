'use strict';
// The end of the walk past 1889: he climbs a last summit, and his spirit rises to meet a larger figure of light above him.
// After "Schopenhauer as Educator" (1874): a true nature that lies "unermesslich hoch über dir", and the search for a "höheres Selbst".
// The mountain is painted by scene.js from the same profile that his boots stand on. He, the spirit and the light are drawn here.
const Ascent=(()=>{
const DU=.0375,U0=-1.5,NP=72,Z0=40;// profile samples; number 40 is the summit
let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const PR=Array.from({length:NP},(_,k)=>{const u=U0+k*DU,a=Math.abs(u);if(k===Z0)return 0;if(k===Z0-1)return-.004;if(k===Z0+1)return-.010;const j=(rnd()-.5)*.030*Math.min(1,a*5);// broken steps
  return u<0?-(.012+(a-.0375)*.60+.045*Math.sin((a-.0375)*5.2)+.012*Math.sin(a*43))+j:-(.03+(a-.0375)*.92+.02*Math.sin(a*31))+j*1.5;});
const ground=u=>{const s=Math.max(0,Math.min(NP-1.001,(u-U0)/DU)),k=Math.floor(s);return PR[k]+(PR[k+1]-PR[k])*(s-k);};
const T={walk0:.8,walk1:15.4,stand:16.5,rise0:18,rise1:29,end:31},UA=-1.02,UB=-.010;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x);},mix=(a,b,k)=>a+(b-a)*k;
let on=false,t=0,phase=0,stage=-1,cb=null,cv,g,W=0,H=0,k=1;const mk=()=>document.createElement('canvas');const A=mk(),B=mk(),C=mk(),D=mk();
const lay=()=>{const a=innerWidth/innerHeight;return a<.8?{x:0,y:.075,b:.115,hb:.20,hy:.205,run:.10}:a<1.25?{x:-.12,y:-.07,b:.14,hb:.24,hy:.13,run:.16}:{x:-.24*a,y:-.10,b:.15,hb:.27,hy:.115,run:.22};};

/* ---------- the figure: one silhouette, in units of his own height, facing right ---------- */
function bones(p,q,a,b,dir){let dx=q[0]-p[0],dy=q[1]-p[1],d=Math.hypot(dx,dy)||1e-6;const m=Math.min(d,(a+b)*.999);if(m<d){q=[p[0]+dx/d*m,p[1]+dy/d*m];dx=q[0]-p[0];dy=q[1]-p[1];d=m;}const x=(a*a-b*b+d*d)/(2*d),h=Math.sqrt(Math.max(0,a*a-x*x))*dir;return[[p[0]+dx/d*x-dy/d*h,p[1]+dy/d*x+dx/d*h],q];}
function limb(c,p,q,r,w0,w1,w2){const s=(a,b,u,v)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,n=[-(b[1]-a[1])/l,(b[0]-a[0])/l];c.beginPath();c.moveTo(a[0]+n[0]*u,a[1]+n[1]*u);c.lineTo(b[0]+n[0]*v,b[1]+n[1]*v);c.lineTo(b[0]-n[0]*v,b[1]-n[1]*v);c.lineTo(a[0]-n[0]*u,a[1]-n[1]*u);c.fill();c.beginPath();c.arc(b[0],b[1],v,0,7);c.fill();};s(p,q,w0/2,w1/2);s(q,r,w1/2,w2/2);}
function figure(c,P,cl_){c.fillStyle=c.strokeStyle='#fff';c.lineCap=c.lineJoin='round';const h=[0,P.hip],S=[P.lean,P.hip+.325],wv=n=>Math.sin(cl_*2.6+n)*.012*P.wind;
 const leg=f=>{const an=[f[0]-.004,f[1]+.042];const[kn,a2]=bones(h,an,.235,.225,1);limb(c,h,kn,a2,.098,.070,.050);c.save();c.translate(a2[0],a2[1]-.042);c.rotate(f[2]||0);c.beginPath();c.moveTo(-.030,.052);c.lineTo(-.034,.006);c.quadraticCurveTo(-.034,0,-.026,0);c.lineTo(.066,0);c.quadraticCurveTo(.082,.004,.072,.018);c.quadraticCurveTo(.040,.028,.028,.054);c.closePath();c.fill();c.restore();};
 const arm=(hd,w)=>{const sh=[S[0]+.004,S[1]-.018];const[el,h2]=bones(sh,hd,.165,.155,-1);limb(c,sh,el,h2,.066*w,.054*w,.034*w);c.beginPath();c.arc(h2[0]+.008,h2[1]-.004,.019,0,7);c.fill();return h2;};
 leg(P.f2);arm(P.h2,.9);leg(P.f1);
 // frock coat, with tails that trail behind him
 const fl=P.flow,hy=P.hip-.225;c.beginPath();c.moveTo(S[0]-.056,S[1]+.034);c.bezierCurveTo(S[0]-.118,S[1]-.03,h[0]-.078,h[1]+.17,h[0]-.076,h[1]+.085);c.bezierCurveTo(h[0]-.085,h[1]-.02,h[0]-.10-fl*.5,hy+.13+wv(1),h[0]-.115-fl,hy+.012+fl*.45+wv(2));
 c.quadraticCurveTo(h[0]-.06-fl*.5,hy-.016+wv(3),h[0]-.012,hy+.004);c.quadraticCurveTo(h[0]+.05,hy-.012,h[0]+.092+P.open*.01,hy+.016+wv(4));c.bezierCurveTo(h[0]+.100,h[1]-.06,h[0]+.072,h[1]+.03,h[0]+.066,h[1]+.10);c.bezierCurveTo(h[0]+.092,h[1]+.18,S[0]+.108,S[1]-.07,S[0]+.060,S[1]+.026);c.closePath();c.fill();
 // head in profile: thick hair the wind has been at, the heavy brow, and the moustache nobody mistakes
 c.save();c.translate(S[0]+.020,S[1]+.026);c.rotate(P.look*.30-(P.lean>.05?.05:0));c.fillRect(-.040,-.03,.076,.07);c.translate(.006,.098);c.scale(.066,.066);const w=wv(5)*5,w2=wv(6.5)*6;c.beginPath();c.moveTo(-.60,-1.05);c.bezierCurveTo(-1.02,-1.02,-1.42+w,-.96,-1.62+w,-.70);c.quadraticCurveTo(-1.36,-.66,-1.34,-.46);c.quadraticCurveTo(-1.66+w2,-.40,-1.84+w2,-.12);c.quadraticCurveTo(-1.50,-.10,-1.44,.14);c.quadraticCurveTo(-1.72+w,.30,-1.74+w,.62);c.quadraticCurveTo(-1.42,.54,-1.24,.74);
 c.quadraticCurveTo(-1.28+w2,1.12,-1.00+w2,1.34);c.quadraticCurveTo(-.86,1.12,-.62,1.18);c.quadraticCurveTo(-.40,1.50,.02,1.46);c.quadraticCurveTo(.10,1.30,.30,1.26);c.bezierCurveTo(.72,1.26,.94,.96,.88,.52);c.lineTo(1.02,.36);c.quadraticCurveTo(.98,.20,1.02,.10);c.lineTo(1.30,-.20);c.quadraticCurveTo(1.22,-.32,1.02,-.30);c.bezierCurveTo(1.46,-.36,1.56,-.76,1.30,-1.06);c.quadraticCurveTo(1.12,-.86,.92,-.86);c.quadraticCurveTo(1.00,-1.14,.76,-1.26);c.quadraticCurveTo(.44,-1.34,.20,-1.16);c.lineTo(.10,-1.5);c.lineTo(-.55,-1.5);c.closePath();c.fill();c.restore();
 const hd=arm(P.h1,1);if(P.tip){c.lineWidth=.021;c.beginPath();c.moveTo(hd[0]+.012,hd[1]+.030);c.lineTo(P.tip[0],P.tip[1]);c.stroke();}return hd;}
const cane=(c,x,y)=>{c.lineCap='round';c.lineWidth=.021;c.beginPath();c.moveTo(x,y);c.lineTo(x-.020,y+.50);c.stroke();c.lineWidth=.015;c.beginPath();c.arc(x-.045,y+.50,.025,0,Math.PI);c.stroke();};
// draw a pose once in white on a square of side 1.7 body heights; his feet stand at (.85,1.42)
function stamp(c,P,px,time){const n=Math.max(8,Math.ceil(px*1.7));if(c.width!==n)c.width=c.height=n;const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,n,n);x.setTransform(px,0,0,-px,.85*px,1.42*px);figure(x,P,time);return n;}
function tint(src,dst,col){const n=src.width;if(dst.width!==n)dst.width=dst.height=n;const x=dst.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='copy';x.globalAlpha=1;x.drawImage(src,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,n,n);return x;}
// a blur that every browser has: shrink in steps, then let the smoothing do the work
function blur(src,dst,f){const m=Math.max(6,Math.round(src.width/f));if(dst.width!==m)dst.width=dst.height=m;const x=dst.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,m,m);x.imageSmoothingQuality='high';x.globalAlpha=.2;for(const[a,b]of[[0,0],[.9,.3],[-.9,-.3],[.3,-.9],[-.3,.9],[.6,.6],[-.6,-.6]])x.drawImage(src,a,b,m,m);x.globalAlpha=1;}

// the shaft of light: soft on every side, strongest at the top
let bm=null;function beam(){if(bm)return bm;bm=mk();bm.width=96;bm.height=128;const x=bm.getContext('2d'),d=x.createImageData(96,128);for(let j=0;j<128;j++)for(let i=0;i<96;i++){const v=j/127,w=mix(.42,.17,v),z=(i/95-.5)/w,a=Math.exp(-z*z*3.2)*Math.min(1,(1-Math.abs(i/95-.5)*2)*5)*ss(0,.30,v)*mix(1,.45,v)*(1-ss(.93,1,v)*.5),q=(j*96+i)*4;d.data.set([255,240,206,a*255],q);}x.putImageData(d,0,0);return bm;}

/* ---------- one step of the climb: a planted boot stays where it is while he passes over it ---------- */
const L=.050;
function foot(u,off){const q=u/(2*L)+off,n=Math.floor(q),f=q-n,at=m=>(m+.29-off)*2*L;if(f<.58){const x=at(n);return[x,ground(x),0];}const s=(f-.58)/.42,e=s*s*(3-2*s),x=mix(at(n),at(n+1),e);const y=Math.max(ground(x),mix(ground(at(n)),ground(at(n+1)),e));return[x,y+.020*Math.sin(Math.PI*s),-.35*Math.sin(Math.PI*2*s)];}
function pose(u,b,st,look,time){const G=ground(u),loc=p=>[(p[0]-u)/b,(p[1]-G)/b,p[2]+Math.atan2(ground(p[0]+.012)-ground(p[0]-.012),.024)*(1-st)*.8];
 const a=loc(foot(u,0)),c=loc(foot(u,.5)),s1=[.050,(ground(u+.05*b)-G)/b,0],s2=[-.055,(ground(u-.055*b)-G)/b,0],f1=a.map((v,i)=>mix(v,s1[i],st)),f2=c.map((v,i)=>mix(v,s2[i],st));
 const ph=u/(2*L)*Math.PI*2,hip=mix((a[1]+c[1])/2+.395+.012*Math.cos(ph*2),.488,st);const tp=foot(u+.030,.5),tl=[(tp[0]+.030-u)/b*.8+.05,0];const gx=u+tl[0]*b;tl[1]=(Math.max(ground(gx),ground(gx)+(tp[1]-ground(tp[0]))*.8)-G)/b;const tipS=[.215,(ground(u+.215*b)-G)/b],tip=[mix(tl[0],tipS[0],st),Math.min(mix(tl[1],tipS[1],st),hip-.20)];
 return{hip,lean:mix(.075,.004,st),look:mix(-.25,look,st),open:0,wind:mix(1.2,.7,st),flow:mix(.055+.012*Math.sin(ph),.018,st),f1,f2,h1:[mix(.165+.03*Math.sin(ph),.185,st),mix(hip+.10,.50,st)],h2:[mix(.02-.13*Math.sin(ph),-.03,st),mix(hip+.035,.44,st)],tip};}
const spirit=(o,time)=>({hip:.488,lean:.004,look:.55+.35*o,open:o,wind:1.1+o,flow:.02+.075*o,f1:[mix(.05,.012,o),mix(0,-.015,o),-.55*o],f2:[mix(-.055,-.050,o),mix(0,.012,o),-.75*o],h1:[mix(.185,.250,o),mix(.50,.60+.012*Math.sin(time*.9),o)],h2:[mix(-.03,-.215,o),mix(.44,.545+.012*Math.sin(time*.9+1),o)],tip:null});

function frame(dt){if(!on)return;const S=Scene.s;
 if(phase===0){if(S.still||S.veil>.965){phase=1;t=S.still?60:0;S.up=1;S.x=S.tx;S.cy=S.tcy;S.tveil=0;if(S.still)S.veil=0;}else return;}
 else if(!S.still)t+=dt;
 const Y=lay(),u0=cl((t-T.walk0)/(T.walk1-T.walk0)),e1=u0<.06?u0*u0/.12:u0>.94?.94-(1-u0)*(1-u0)/.12:u0-.03,pr=cl(e1/.94),u=mix(UA,UB,pr),st=ss(T.walk1-.25,T.stand,t);
 const cam=pr*pr*(3-2*pr),X=Y.x-Y.run*(1-cam),V=Y.y-.15*(1-cam);S.mp=[X-u,V-ground(u)];S.sunAt=[Y.x,Y.y-.055];S.tcy=-.9*cam;S.cy=S.tcy;S.prof=PR;
 paint(Y,u,X,V,st);const q=t<T.stand-.5?0:t<T.rise0+5.5?1:2,done=t>T.end;const key=q+(done?.5:0);if(key!==stage){const was=stage;stage=key;cb(q,done,was);}}
function paint(Y,u,X,V,st){const w=innerWidth,h=innerHeight,r=Math.min(devicePixelRatio||1,1.6);if(w!==W||h!==H||k!==r){W=w;H=h;k=r;cv.width=w*r;cv.height=h*r;}
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,cv.width,cv.height);const vis=(1-cl(Scene.s.veil*1.15))**1.4;if(vis<=.004)return;const hh=h*k,sx=x=>w*k/2+x*hh,sy=y=>hh/2-y*hh,put=(c,x,y,b,al)=>{if(al<=.003)return;const z=b*1.7*hh;g.globalAlpha=cl(al)*vis;g.drawImage(c,sx(x)-z/2,sy(y)-b*1.42*hh,z,z);};
 g.imageSmoothingQuality='high';const time=Scene.s.t,R=cl((t-T.rise0)/(T.rise1-T.rise0)),e=R*R*(3-2*R),call=ss(T.stand,T.rise0+3,t),join=ss(T.rise1-3.4,T.end-.4,t),br=.5+.5*Math.sin(time*.8);
 const cx=Y.x,cy=Y.hy+Y.hb*.55;
 const glow=(x,y,rad,al,c0,c1)=>{const q=g.createRadialGradient(sx(x),sy(y),0,sx(x),sy(y),rad*hh);q.addColorStop(0,c0);q.addColorStop(.35,c1);q.addColorStop(1,'rgba(255,214,150,0)');g.globalAlpha=cl(al)*vis;g.fillStyle=q;g.fillRect(sx(x)-rad*hh,sy(y)-rad*hh,rad*2*hh,rad*2*hh);};
 // the light above him, then the shaft that joins it to the summit
 if(call>0){glow(cx,cy,.52+.10*join,call*.42+join*.38+br*.04,'rgba(255,247,225,.95)','rgba(255,226,172,.42)');
  const hw=.050+.030*join;for(const[m,al]of[[1,.34],[2.4,.20]]){g.globalAlpha=vis*al*ss(T.rise0,T.rise0+3,t);g.drawImage(beam(),sx(cx-hw*m*2),sy(cy+Y.hb*.35),hw*m*4*hh,(cy+Y.hb*.35-Y.y+.01)*hh);}}
 // his higher self: the same man, larger, made of light, already there before he looks up
 if(call>0){stamp(A,spirit(1,time),Math.min(560,Y.hb*hh),time);tint(A,B,'#fff3d6');blur(B,C,13);put(C,cx,Y.hy,Y.hb,call*.50+join*.42);blur(B,D,30);put(D,cx,Y.hy,Y.hb*1.04,call*.30+join*.45);put(B,cx,Y.hy,Y.hb,call*.10+join*(.80+.08*br));}
 // the man
 const body=1-ss(T.rise0+4.5,T.rise1-1,t);if(body>.003){const P=pose(u,Y.b,st,ss(T.stand,T.rise0,t)*.75,time);const px=Y.b*hh;if(t>T.rise0)P.tip=null;stamp(A,P,px,time);const x=tint(A,B,'#ffdfae');const o=Math.max(1,px*.009);tint(A,C,'#151b29');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';x.drawImage(C,-o*1.25,o*.7);put(B,X,V,Y.b,body);}
 // the stick he leaves standing on the summit
 if(t>T.rise0){const b=Y.b*hh;g.save();g.globalAlpha=vis;g.translate(sx(X),sy(V));g.scale(b,-b);const y=(ground(u+.215*Y.b)-ground(u))/Y.b;g.strokeStyle='#ffdfae';cane(g,.226,y);g.strokeStyle='#151b29';cane(g,.215,y-.004);g.restore();}
 // the spirit steps out of him and grows as it climbs
 if(R>0&&join<1){const o=ss(.02,.55,R),b=mix(Y.b,Y.hb,e),x=X+.012*Math.sin(e*7)*(1-e),y=mix(V,Y.hy,e),al=ss(0,.10,R)*(1-join);stamp(A,spirit(o,time),Math.min(560,b*hh),time);tint(A,B,'#fff6e0');glow(x,y+b*.5,b*1.15,al*.75,'rgba(255,246,222,.75)','rgba(255,224,168,.30)');blur(B,C,11);put(C,x,y,b*1.02,al*.95);put(B,x,y,b,al*.90);}
 // sparks drawn up the shaft
 if(t>T.rise0){const on_=ss(T.rise0,T.rise0+2,t);g.fillStyle='#fff4d8';for(let j=0;j<64;j++){const a=Math.sin(j*127.1)*43758.5453,f=a-Math.floor(a),d=Math.sin(j*311.7)*24634.63,m=d-Math.floor(d),z=(time*(.045+.05*f)+m)%1,y=mix(Y.y+.02,cy+.02,z),x=cx+(f-.5)*mix(.07,.24,z)+.010*Math.sin(time*.7+j);g.globalAlpha=vis*on_*Math.sin(Math.PI*z)*(.35+.6*m);g.beginPath();g.arc(sx(x),sy(y),hh*(.0009+.0016*f),0,7);g.fill();}}
 g.globalAlpha=1;}
function start(f){cb=f;stage=-1;t=0;phase=0;on=true;if(!cv){cv=document.querySelector('#rise');g=cv.getContext('2d');}if(!Scene.ok){phase=2;cb(2,true,-1);return;}cv.hidden=false;const S=Scene.s;S.tveil=1.02;S.extra=frame;S.dirty=true;}
// the cut back to the ridge hides inside a bank of fog
function stop(){if(!on)return;on=false;const S=Scene.s;S.extra=null;if(S.up&&!S.still)S.veil=1;S.up=0;S.dirty=true;if(cv){g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);cv.hidden=true;}}
return{start,stop,again(){const f=cb;stop();start(f);},seek(v){t=v;},PR,ground,T,get on(){return on},get t(){return t},get phase(){return phase},get mp(){return Scene.s.mp}};})();
