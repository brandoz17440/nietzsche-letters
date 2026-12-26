// The living scene: a range of 38 summits (one per year), a sea of fog and a lone walker.
// One WebGL2 fragment shader paints everything; the walker is drawn once to a canvas and used as a texture.
const Scene=(()=>{
const VERT=`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const FRAG=`#version 300 es
precision highp float;out vec4 o;
uniform vec2 R;uniform float T,CX,CY,Z,V,VEIL,STAR,ASP,FS,FXO;uniform vec2 M,SUN;uniform float H[40];uniform float N;
uniform float UP;uniform vec2 MP;uniform float PR[72];
uniform vec3 S0,S1,S2,FG,RK,LT,SC;uniform sampler2D W;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n1(float x){float i=floor(x),f=x-i;f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
float n2(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
float fb3(vec2 p){float s=0.,a=.55;for(int i=0;i<3;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
float rid(float x){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*(1.-abs(2.*n1(x)-1.));x=x*2.07+11.7;a*=.48;}return s;}
const float SP=.46;
// one summit: exact height at its centre, crags to either side
float pk(float x,float q,out float dx){dx=x-q*SP;float hh=H[int(q)];float w=.30+hh*.95;float t=max(0.,1.-abs(dx)/w);
 return hh*(t*t*.45+t*.55)+(rid(x*5.+q*3.)-.52)*.10*smoothstep(0.,.10,abs(dx))*(.3+hh*1.6)*smoothstep(0.,.25,t);}
vec3 rock(vec3 base,vec3 lit,float dx,float dd,vec2 p,float snowy){
 float zig=(n1(dd*17.+p.x*2.5)-.5)*.11*smoothstep(0.,.08,dd)+(n1(dd*53.)-.5)*.03;
 float side=smoothstep(-.012,.014,(dx+zig*(.4+dd*2.5))*clamp((SUN.x-.02)*13.,-1.,1.));
 vec2 q=vec2(p.x*7.+dd*5.*clamp(dx*14.,-1.,1.),p.y*9.-dd*3.);
 float g=fb(q*1.7);float cr=abs(2.*fb3(q*3.3+4.)-1.);
 float l=side*(.42+.75*g)+.10*g;l*=.72+.5*smoothstep(.02,.4,cr);
 vec3 c=mix(base,lit,clamp(l,0.,1.));
 float sn=smoothstep(.50,.62,g+.38*(1.-dd*4.2)-.10+snowy);
 c=mix(c,mix(mix(base,FG,.52),mix(lit,vec3(1.),.45),side*.85+.08),sn*.82);
 return c;}
void main(){
 vec2 uv=gl_FragCoord.xy/R;vec2 p=(gl_FragCoord.xy-.5*R)/R.y;
 float px=1./R.y;
 vec2 c=vec2(p.x,p.y+.04)/Z;c.y-=.04;c+=M*vec2(.004,-.003);
 // sky
 float sy=clamp(uv.y+(1./Z-1.)*.05,0.,1.);
 vec3 col=mix(S2,S1,smoothstep(.40,.66,sy));col=mix(col,S0,smoothstep(.60,1.,sy));
 vec2 sp=vec2(p.x-SUN.x*ASP,p.y-SUN.y);float sd=length(sp);
 col+=SC*(.55*exp(-sd*4.2)+.30*exp(-sd*15.)+.9*smoothstep(.032,.026,sd)*step(.0,SUN.y+.12))*(1.-STAR);
 float cl=fb(vec2(c.x*1.5+CX*.05+T*.006,c.y*6.5+3.));col=mix(col,mix(FG,SC,.28),smoothstep(.50,.80,cl)*.42*smoothstep(-.05,.22,p.y)*(1.-STAR*.8));
 if(STAR>.01){vec2 g=(p+vec2(CX*.02,0.))*58.;vec2 id=floor(g);float r=h2(id);vec2 f=fract(g)-.5-(vec2(h2(id+3.),h2(id+9.))-.5)*.7;
  float tw=.65+.35*sin(T*1.6+r*90.);col+=STAR*smoothstep(.09,.0,length(f)*(1.1-.55*fract(r*17.)))*step(.80,r)*tw*smoothstep(-.12,.22,p.y);
  float mw=fb(vec2(p.x*2.2-p.y*2.5,p.y*2.+p.x)*2.);col+=STAR*vec3(.10,.12,.19)*smoothstep(.45,.8,mw)*smoothstep(.55,.0,abs(p.y-.2-p.x*.35));}
 // distant ranges
 for(int i=0;i<3;i++){float f=float(i);float par=.10+.13*f;float x=c.x*(1.+.10*(2.-f))+CX*par+f*17.;
  float hh=-.055-.030*f+(.15+.045*f)*pow(rid(x*(1.15+.28*f)+f*5.),1.55)+CY*(.06+.04*f);
  float dd=hh-c.y;float a=smoothstep(-px,px*1.5,dd);
  if(a>0.){float g=fb3(vec2(x*8.+dd*9.,dd*17.+f));float s=smoothstep(.45,.62,g+.18*clamp(SUN.x*13.,-1.,1.)*(rid((x+.02)*(1.15+.28*f)+f*5.)-rid((x-.02)*(1.15+.28*f)+f*5.))*6.);
   vec3 r=mix(mix(RK,FG,.30),LT,s*.6);float far=.80-.17*f;r=mix(r,mix(S2,FG,.35),far);
   r=mix(r,mix(FG,S2,.25),smoothstep(.0,.17,dd+.05*fb3(vec2(x*4.-T*.02,c.y*8.))));col=mix(col,r,a);}}
 // the years
 {float x=c.x+CX;float base=-.215+CY*.12;float y=c.y-base;float k=floor(x/SP+.5);
  float fx=fb(vec2(x*2.6-T*.030,c.y*5.+T*.012));float f=clamp(smoothstep(.20,-.03,y-.19*(fx-.42)),0.,1.);
  // even summits stand behind odd ones, so neighbours overlap like real ridges
  for(int j=0;j<6;j++){float q=2.*floor(k*.5)+(j<3?float(j)*2.-2.:float(j-3)*2.-1.);if(q<0.||q>=N)continue;float dx;float hh=pk(x,q,dx);float dd=hh-y;
   float a=smoothstep(-px/Z,px*1.5/Z,dd)*smoothstep(.0,.012,hh);if(a<=0.)continue;
   float ht=H[int(q)];vec3 r=rock(RK,LT,dx,dd,vec2(x,y)+q*3.7,-.10+ht*.25);r=mix(r,FG,j<3?.20:.07);col=mix(col,mix(r,mix(FG,S2,.10),f),a);}}
 // sea of fog in slow billows
 for(int i=0;i<3;i++){float f=float(i);float par=1.05+.22*f;float x=c.x*(1.+f*.15)+CX*par;float t=T*(.016+.012*f);
  float b=fb(vec2(x*(2.3-.35*f)-t,f*9.+T*.010));float top=-.205-.085*f+.115*(b-.45)+CY*.16;float d=top-c.y;
  float bil=fb(vec2(x*(3.4-.5*f)-t*1.6,c.y*8.5+f*4.+T*.008));
  vec3 fc=mix(FG,mix(S1,RK,.35),smoothstep(.62,.28,bil)*(.36+.10*f));fc+=SC*.10*smoothstep(.55,.85,bil)*(1.-STAR);
  float al=smoothstep(-.012,.085,d+.05*(bil-.5));col=mix(col,fc,al*(.90-.06*f));
  // rocks breaking the surface
  if(i<2){float rx=x*.9+f*31.;float hr=(rid(rx*.8+4.)-.72)*.58-.215-.09*f+CY*.17;float dr=hr-c.y;float ar=smoothstep(-px,px*1.5,dr);
   if(ar>0.){float g=fb(vec2(rx*13.+dr*11.,dr*23.));float s=smoothstep(.40,.62,g+(n1(rx*9.)-.5)*.3);vec3 r=mix(RK*.92,LT,s*.42);
    r=mix(r,FG,.16-.07*f);r=mix(r,FG,smoothstep(.015,.15,dr+.12*(fb3(vec2(x*5.-t*2.,c.y*9.))-.45)));col=mix(col,r,ar);}}}
 // the walker on his crag
 if(UP<.5){float s=FS;vec2 q=vec2((p.x-FXO*ASP-V*.02)/s+.5,(p.y+.5+.012*(1.-VEIL)+CY*.10-(Z-1.)*-.02)/s);
  float lift=smoothstep(.46,.72,q.y);
  if(q.x>-.2&&q.x<1.2&&q.y<1.02){vec2 w=q;float coat=smoothstep(.555,.50,q.x)*0.+smoothstep(.505,.60,q.x)*smoothstep(.44,.50,q.y)*smoothstep(.72,.60,q.y);
   w.x+=coat*.0065*sin(T*3.1+q.y*46.)+coat*.004*sin(T*5.3+q.x*70.)-V*.010*coat;w.y+=coat*.0045*sin(T*2.7+q.x*52.);
   vec4 t=texture(W,vec2(w.x,1.-w.y));
   if(t.a>.002){float l=t.r/max(t.a,.001);float fig=t.g/max(t.a,.001);float g=fb(q*vec2(26.,30.));
    vec3 r=mix(RK*.62,mix(LT,RK,.18),clamp(l*(.62+.7*g*(1.-fig)+.35*fig),0.,1.));r=mix(r,mix(RK*.42,LT,l*l*.95),fig);
    r=mix(r,FG,.35*smoothstep(.36,.0,q.y)*(1.-fig));col=mix(col,r,t.a);}}}
 // the last summit, which he climbs at the end of the walk past 1889 (see ascent.js)
 else{vec2 w=p-MP;float s=clamp((w.x+1.5)/.0375,0.,70.999);int i=int(s);float dd=mix(PR[i],PR[i+1],s-float(i))-w.y;float a=smoothstep(-px,px*1.5,dd);
  if(a>0.){vec2 z=w*1.9+vec2(9.,4.);float d2=dd*1.5;vec3 r=rock(RK*.85,LT*.92,w.x+.05*(n1(dd*9.)-.5)*smoothstep(0.,.1,dd),d2,z,-.17);
   // cracks and ledges that follow the slope
   float ck=fb3(vec2(w.x*21.+dd*26.*clamp(w.x*9.,-1.,1.),w.y*34.-dd*9.));r*=.66+.62*smoothstep(.30,.66,ck);r=mix(r,RK*.7,.55*smoothstep(.60,.72,fb(vec2(w.x*9.-dd*8.*clamp(w.x*9.,-1.,1.),dd*13.+3.))));
   r=mix(r,LT,.60*smoothstep(.006,.0,dd)*step(w.x,.0));r=mix(r,mix(FG,S2,.18),smoothstep(-.14,-.47,p.y+.16*(fb3(vec2(w.x*3.-T*.03,p.y*6.))-.45))*.94);col=mix(col,r,a);}}
 // near fog
 {float x=p.x+CX*1.7;float b=fb(vec2(x*1.6-T*.045,p.y*3.4-T*.012));float d=-.35-p.y+.24*(b-.46);col=mix(col,mix(FG,S1,.10),smoothstep(-.02,.20,d)*.93);}
 // veil: fog closes and parts
 if(VEIL>.001){float b=fb(p*vec2(1.7,2.5)*(1.+VEIL*.4)+vec2(-T*.05+CX*.4,T*.02));float k=smoothstep(1.02-VEIL*1.32,1.34-VEIL*1.20,b+.28);col=mix(col,mix(FG,S2,.22*b),clamp(k,0.,1.));}
 col*=1.-.20*pow(length(p*vec2(.62,.95)),2.6);
 col+=(h2(gl_FragCoord.xy+fract(T))-.5)*.016;
 o=vec4(pow(clamp(col,0.,1.),vec3(1.)),1.);}`;
// light keyed to the years of his life: pre-dawn, dawn, morning, high noon, gold, dusk, night
const K=[ // year, skyTop, skyMid, horizon, fog, rock, lit, sun, sunX, sunY, stars
[1850,'#141b36','#36426a','#7f7694','#8a93a8','#161d2f','#7f86a4','#b08a96',.34,-.16,.55],
[1861,'#26406d','#6f7aa3','#eab09c','#c5b4be','#212b40','#e0a690','#ffb088',.33,.00,.06],
[1870,'#2f6296','#7ea6c8','#f0d5b8','#dcdfe3','#273847','#edd6bb','#ffdca8',.27,.13,0],
[1876,'#2b6aa6','#6fa6cf','#dfe6e6','#eaf0f3','#2a3d49','#f3e9d8','#fff0cf',.21,.25,0],
[1882,'#17548f','#4a8dc2','#c6dfeb','#f5f9fb','#2b3f49','#ffffff','#ffffff',.10,.36,0],
[1885,'#1e5a90','#5f97bd','#e0e2d2','#f2f1ea','#2c3c44','#fff4dc','#fff3d0',-.14,.27,0],
[1887,'#31547f','#a08f98','#f4c489','#e7cfb6','#2a2f3e','#ffce8e','#ffd08a',-.27,.10,0],
[1888,'#252a55','#8b4a68','#f3824d','#c08c90','#1b1930','#f7986a','#ff9a5c',-.32,.00,.10],
[1889,'#060917','#111a36','#2c3659','#46527a','#070a15','#6c7cab','#8fa0d8',-.30,.30,1],
// past the last letter: deeper night, then the long dawn of 1900
[1892,'#050713','#0c1329','#1d2748','#333f63','#05070f','#55648f','#7f8fc4',-.26,.34,1],
[1896,'#0b1230','#1d2850','#46507a','#59658a','#0a1020','#7683ac','#a09cc0',-.12,-.06,.85],
[1899,'#1b274e','#444d7c','#94809a','#626a8e','#141a30','#a898b4','#d8a4a4',.10,-.08,.35],
[1900,'#2f679f','#86aed0','#f6d9b4','#eef0f0','#2b3d4a','#ffe9c4','#ffdca0',.16,.10,0],
// the last summit: a deep sky, so that light can stand out against it
[1901,'#11264c','#3f6a9b','#f0b67e','#d4c4ba','#1d2737','#efc294','#ffd08c',-.24,-.12,.14]];
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);
const KF=K.map(k=>[k[0],...k.slice(1,8).map(hex),...k.slice(8)]);
function light(y){let i=0;while(i<KF.length-2&&y>KF[i+1][0])i++;const a=KF[i],b=KF[i+1];let t=Math.min(1,Math.max(0,(y-a[0])/(b[0]-a[0])));t=t*t*(3-2*t);
 return a.map((v,j)=>j===0?y:Array.isArray(v)?v.map((x,k)=>x+(b[j][k]-x)*t):v+(b[j]-v)*t);}
// On a narrow screen the sun keeps to one side of the summit, clear of the year. Around 1883 it has to change sides, so
// it climbs over the top as it goes, high at noon and then down to the left.
function sunAt(L,a){if(a>=.8)return[L[8],L[9]];const q=Math.max(-1,Math.min(1,L[8]/.12));return[.33*q*(1.5-.5*q*q),Math.min(.14+.13*(1-q*q),L[9])];}
// --- the walker -------------------------------------------------------------
function walker(S=1400){const c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');g.scale(S/1000,S/1000);
 const col=(l,f=0)=>`rgb(${l*255|0},${f*255|0},0)`;
 const poly=(pts,fill)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fillStyle=fill;g.fill();};
 let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
 // crag outline, stepped by hand to a small standing ledge
 const out=[[24,1012],[44,968],[84,940],[104,892],[136,858],[168,812],[214,800],[246,754],[296,740],[322,694],[368,676],[392,640],[428,628],[446,601],[470,596],[486,588],[548,586],[566,597],[590,603],[604,640],[646,662],[664,712],[712,738],[738,790],[786,822],[812,874],[858,900],[884,950],[930,974],[956,1012]];
 poly(out,col(.20));
 g.save();g.beginPath();out.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.clip();
 // facets: planes struck by light on the right, falling away on the left
 for(let i=2;i<out.length-2;i++){const a=out[i],b=out[i+1];const right=a[0]>500;let x=(a[0]+b[0])/2,y=(a[1]+b[1])/2;let w=b[0]-a[0]+18;
  for(let k=0;k<7;k++){const dx=(right?1:-1)*(14+rnd()*26),dy=36+rnd()*50;const l=right?.34+rnd()*.42-k*.045:.07+rnd()*.24;
   poly([[x-w*.62,y+rnd()*8],[x+w*.55,y+rnd()*10],[x+dx+w*(.4+rnd()*.3),y+dy],[x+dx-w*(.35+rnd()*.35),y+dy*(.7+rnd()*.5)]],col(Math.max(.03,l)));x+=dx;y+=dy*.8;w*=1.12;}}
 for(let i=0;i<150;i++){const x=rnd()*1000,y=600+rnd()*400,r=x>500;const L=16+rnd()*58;g.strokeStyle=col(r?(rnd()<.55?.08:.80):(rnd()<.7?.02:.36));g.globalAlpha=.30+rnd()*.35;g.lineWidth=.7+rnd()*1.9;g.beginPath();g.moveTo(x,y);g.lineTo(x+(r?1:-1)*L*.42+rnd()*8,y+L*.6);g.lineTo(x+(r?1:-1)*L*.5+rnd()*14,y+L);g.stroke();}
 g.globalAlpha=1;g.restore();
 // light along the ledge
 g.strokeStyle=col(.72);g.lineWidth=2.4;g.beginPath();g.moveTo(486,588);g.lineTo(548,586);g.lineTo(566,597);g.lineTo(590,603);g.stroke();
 // figure, seen from behind; g channel marks him for the shader
 const F=(l)=>col(l,1);const path=(fn,l)=>{g.beginPath();fn();g.closePath();g.fillStyle=F(l);g.fill();};
 g.lineJoin=g.lineCap='round';
 // legs: weight on the left, right boot forward on the higher stone
 path(()=>{g.moveTo(497,500);g.bezierCurveTo(494,530,494,556,493,582);g.lineTo(486,588);g.lineTo(510,589);g.bezierCurveTo(511,560,514,530,517,505);},.05);
 path(()=>{g.moveTo(514,500);g.bezierCurveTo(521,528,528,552,530,580);g.lineTo(528,587);g.lineTo(553,587);g.bezierCurveTo(552,580,547,577,545,573);g.bezierCurveTo(544,548,539,524,533,500);},.10);
 // furled umbrella, planted as a stick
 g.strokeStyle=F(.10);g.lineWidth=5.2;g.beginPath();g.moveTo(462,476);g.lineTo(450,560);g.stroke();g.lineWidth=2.2;g.beginPath();g.moveTo(450,560);g.lineTo(446,600);g.stroke();
 g.lineWidth=3;g.beginPath();g.moveTo(462,476);g.bezierCurveTo(463,462,452,458,449,466);g.stroke();
 // long coat, wind from the left, tails carried right
 path(()=>{g.moveTo(497,385);g.bezierCurveTo(479,389,470,398,470,418);g.bezierCurveTo(476,440,484,452,486,468);g.bezierCurveTo(484,492,481,512,478,532);g.bezierCurveTo(492,541,508,540,520,536);
  g.bezierCurveTo(532,541,548,548,566,541);g.bezierCurveTo(582,535,596,541,613,528);g.bezierCurveTo(590,520,577,501,563,484);g.bezierCurveTo(552,470,545,458,543,444);g.bezierCurveTo(550,428,554,412,549,400);g.bezierCurveTo(543,390,531,386,522,385);},.09);
 // coat folds and the vent
 g.lineWidth=2.2;[[508,458,505,496,501,535,.02],[522,462,528,500,546,540,.03],[530,456,548,492,580,532,.30],[536,450,556,484,596,528,.46]].forEach(q=>{g.strokeStyle=F(q[6]);g.beginPath();g.moveTo(q[0],q[1]);g.quadraticCurveTo(q[2],q[3],q[4],q[5]);g.stroke();});
 // arms: left on the stick, right behind his back with a notebook
 path(()=>{g.moveTo(482,396);g.bezierCurveTo(470,412,461,436,457,462);g.lineTo(456,478);g.lineTo(467,480);g.lineTo(470,466);g.bezierCurveTo(477,444,486,428,492,414);},.07);
 path(()=>{g.moveTo(540,391);g.bezierCurveTo(558,406,564,428,559,446);g.bezierCurveTo(545,460,530,468,515,470);g.lineTo(511,460);g.bezierCurveTo(526,456,538,448,541,438);g.bezierCurveTo(540,424,535,412,531,404);},.20);
 g.save();g.translate(508,466);g.rotate(-.16);g.fillStyle=F(.62);g.fillRect(-6,-7,13,17);g.fillStyle=F(.12);g.fillRect(-6,-7,2.2,17);g.restore();
 // light on the right shoulder and coat edge
 g.strokeStyle=F(.92);g.lineWidth=2.6;g.beginPath();g.moveTo(530,387);g.bezierCurveTo(549,392,564,412,560,442);g.stroke();
 g.lineWidth=2;g.beginPath();g.moveTo(546,450);g.bezierCurveTo(556,474,582,518,611,527);g.stroke();
 // collar, neck, head; hair pushed to the right by the wind
 g.save();g.translate(511,392);g.scale(.84,.86);g.translate(-511,-392);
 path(()=>{g.moveTo(500,366);g.lineTo(499,390);g.lineTo(525,390);g.lineTo(523,364);},.14);
 path(()=>{g.moveTo(489,390);g.bezierCurveTo(500,376,522,375,534,389);g.lineTo(529,397);g.quadraticCurveTo(511,388,494,397);},.26);
 path(()=>{g.moveTo(493,352);g.bezierCurveTo(490,334,499,321,513,321);g.bezierCurveTo(521,317,533,320,537,327);g.bezierCurveTo(545,327,549,333,547,338);g.bezierCurveTo(551,343,549,349,543,349);g.bezierCurveTo(544,357,538,362,533,361);g.bezierCurveTo(531,371,522,376,512,376);g.bezierCurveTo(501,376,494,366,493,352);},.08);
 path(()=>{g.moveTo(493,349);g.bezierCurveTo(489,350,489,358,494,360);},.10);
 [[500,332,516,322,535,327,.20],[503,341,521,331,545,338,.16],[505,352,522,344,541,349,.22],[507,362,520,357,532,361,.14]].forEach(q=>{g.strokeStyle=F(q[6]);g.lineWidth=2.1;g.beginPath();g.moveTo(q[0],q[1]);g.quadraticCurveTo(q[2],q[3],q[4],q[5]);g.stroke();});
 g.strokeStyle=F(.85);g.lineWidth=1.9;g.beginPath();g.moveTo(538,328);g.bezierCurveTo(546,329,548,334,546,338);g.bezierCurveTo(550,344,548,348,543,349);g.bezierCurveTo(543,356,538,361,533,361);g.bezierCurveTo(531,368,527,372,522,374);g.stroke();g.restore();
 return c;}
let gl,pr,U={},cv,ok=false,last=0,acc=0,raf=0,scale=1,slow=0;
const s={x:0,tx:0,vx:0,z:1,tz:1,cy:0,tcy:0,veil:1,tveil:0,year:1850,mx:0,my:0,tmx:0,tmy:0,t:40,heights:[],years:[],still:false,run:true,quiet:false,wind:0,up:0,mp:[0,0],sunAt:null,prof:null,extra:null};
const SP=.46;
function init(canvas,years,heights){cv=canvas;s.years=years;s.heights=heights;
 gl=cv.getContext('webgl2',{antialias:false,alpha:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});if(!gl)return false;
 const sh=(t,src)=>{const x=gl.createShader(t);gl.shaderSource(x,src);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x;};
 try{pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VERT));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FRAG));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));}catch(e){console.warn('scene',e.message);return false;}
 gl.useProgram(pr);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 'R T CX CY Z V VEIL STAR ASP FS FXO M SUN H N UP MP PR S0 S1 S2 FG RK LT SC W'.split(' ').forEach(k=>U[k]=gl.getUniformLocation(pr,k));
 const tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,walker());gl.generateMipmap(gl.TEXTURE_2D);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.uniform1i(U.W,0);
 ok=true;size();return true;}
function size(){const w=innerWidth,h=innerHeight;let k=Math.min(devicePixelRatio||1,1.5);const cap=1500000;k=Math.min(k,Math.sqrt(cap/(w*h)))*scale;cv.width=Math.max(2,w*k|0);cv.height=Math.max(2,h*k|0);if(ok)gl.viewport(0,0,cv.width,cv.height);}
const asp=()=>innerWidth/innerHeight;
const fig=()=>{const a=asp();return a<.8?{s:.74,x:.17}:a<1.25?{s:.86,x:-.10}:{s:.92,x:-.24};};
function draw(){if(!ok)return;const L=light(s.year);const a=asp(),f=fig();
 gl.uniform2f(U.R,cv.width,cv.height);gl.uniform1f(U.T,s.t);gl.uniform1f(U.CX,s.x);gl.uniform1f(U.CY,s.cy);gl.uniform1f(U.Z,s.z);gl.uniform1f(U.V,s.wind);gl.uniform1f(U.VEIL,s.veil);gl.uniform1f(U.STAR,L[10]);gl.uniform1f(U.ASP,a);gl.uniform1f(U.FS,f.s);gl.uniform1f(U.FXO,f.x);
 gl.uniform2f(U.M,s.mx,s.my);const[sx,sy]=sunAt(L,a);gl.uniform2f(U.SUN,sx,sy);gl.uniform1f(U.UP,s.up);if(s.up&&s.prof){gl.uniform2f(U.MP,s.mp[0],s.mp[1]);gl.uniform1fv(U.PR,new Float32Array(s.prof));gl.uniform2f(U.SUN,s.sunAt[0]/a,s.sunAt[1]);}const H=new Float32Array(40);s.heights.forEach((v,i)=>H[i]=v);gl.uniform1fv(U.H,H);gl.uniform1f(U.N,s.heights.length);
 ['S0','S1','S2','FG','RK','LT','SC'].forEach((k,i)=>gl.uniform3fv(U[k],L[i+1]));gl.drawArrays(gl.TRIANGLES,0,3);}
function yearAt(x){const n=s.years.length-1,q=Math.min(n,Math.max(0,x/SP)),i=Math.floor(q);return i>=n?s.years[n]+Math.max(0,x/SP-n):s.years[i]+(s.years[i+1]-s.years[i])*(q-i);}
function step(dt){const e=(r)=>1-Math.exp(-dt*r);s.t+=dt*(s.quiet?.35:1);const px=s.x;s.x+=(s.tx-s.x)*e(3.1);s.vx=(s.x-px)/Math.max(dt,.001);s.wind+=(Math.max(-1.5,Math.min(1.5,s.vx))-s.wind)*e(4);
 s.z+=(s.tz-s.z)*e(2.6);s.cy+=(s.tcy-s.cy)*e(2.2);s.veil+=(s.tveil-s.veil)*e(s.tveil>s.veil?5:1.7);s.mx+=(s.tmx-s.mx)*e(2.5);s.my+=(s.tmy-s.my)*e(2.5);
 s.year=yearAt(s.x);if(s.onframe)s.onframe();if(s.extra)s.extra(dt);}
function loop(now){raf=requestAnimationFrame(loop);const dt=Math.min(.06,(now-last)/1000);last=now;if(document.hidden||!s.run)return;
 const moving=Math.abs(s.tx-s.x)>.0006||Math.abs(s.tz-s.z)>.002||Math.abs(s.tveil-s.veil)>.004;
 if(s.still){acc+=dt;if(moving||s.dirty||acc>.5){acc=0;s.x=s.tx;s.z=s.tz;s.veil=s.tveil;s.cy=s.tcy;s.year=yearAt(s.x);if(s.onframe)s.onframe();if(s.extra)s.extra(dt);draw();s.dirty=false;}return;}
 acc+=dt;const gap=s.quiet&&!moving?.066:0;if(acc<gap)return;const d=acc;acc=0;step(d);draw();
 // step the resolution down on machines that cannot hold the frame rate
 if(!s.quiet){if(d>.040)slow++;else slow=Math.max(0,slow-.25);if(slow>24&&scale>.45){scale*=.8;slow=0;size();}}}
function start(){last=performance.now();raf=requestAnimationFrame(loop);}
// screen position of a summit, for the labels
function peak(i){const a=asp();const x=(i*SP-s.x-s.mx*.004)*s.z;const y=((-.215+s.cy*.12+s.heights[i]+s.my*.003+.04)*s.z-.04);return[(x/a+.5)*innerWidth,(.5-y)*innerHeight];}
// the colour along the top edge, read straight after a frame is drawn
function top(){if(!ok)return null;const q=new Uint8Array(4),c=[0,0,0];for(const f of[.2,.5,.8]){gl.readPixels(cv.width*f|0,cv.height-3,1,1,gl.RGBA,gl.UNSIGNED_BYTE,q);for(let i=0;i<3;i++)c[i]+=q[i]/3;}return c.some(v=>v>0)?c:null;}
return{init,start,size,top,draw,step,peak,light,s,SP,yearAt,get ok(){return ok},walker};})();
