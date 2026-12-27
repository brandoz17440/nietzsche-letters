// The living scene: a range of 38 summits (one per year), a sea of fog and a lone walker.
// One WebGL2 fragment shader paints everything; the walker is drawn once to a canvas and used as a texture.
// One small scene for every year in which a work of his appeared, drawn once into a four by four sheet and painted into the
// picture by the shader. Red is how much light a shape takes, green is light of its own. The water stands at y = 384 of 512.
function works(){const c=document.createElement('canvas');c.width=c.height=2048;const g=c.getContext('2d');g.lineCap=g.lineJoin='round';let n=0;const P=Math.PI,W=384;
 const cell=fn=>{g.save();g.translate((n%4)*512,(n>>2)*512);g.beginPath();g.rect(6,6,500,500);g.clip();fn();g.restore();n++;};
 const ink=(l,e=0,a=1)=>`rgba(${l*255|0},${e*255|0},0,${a})`,D=.10;
 const fill=(d,l=D,e=0)=>{g.fillStyle=ink(l,e);g.fill(new Path2D(d));},line=(d,w,l=D,e=0)=>{g.lineWidth=w;g.strokeStyle=ink(l,e);g.stroke(new Path2D(d));};
 const dot=(x,y,r,l=D,e=0)=>{g.fillStyle=ink(l,e);g.beginPath();g.arc(x,y,r,0,7);g.fill();},put=(x,y,k,fn,r=0)=>{g.save();g.translate(x,y);g.rotate(r);if(Array.isArray(k))g.scale(k[0],k[1]);else g.scale(k,k);fn();g.restore();};
 const glow=(x,y,r,e=.9)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,ink(1,1,e));q.addColorStop(.25,ink(1,1,e*.42));q.addColorStop(1,ink(1,1,0));g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill();};
 const isle=(a,b,h)=>fill(`M${a} 392C${a+20} ${W-h*.5} ${a+(b-a)*.25} ${W-h} ${(a+b)/2} ${W-h}C${b-(b-a)*.25} ${W-h} ${b-20} ${W-h*.5} ${b} 392Z`,.20);
 const bird=(x,y,k,r=0,l=D)=>put(x,y,k,()=>line('M-26 -10C-16 -18 -6 -12 0 0C6 -12 16 -18 26 -10',6,l),r);
 const swan=()=>{fill('M-62 6C-60 -26 -30 -40 0 -36C22 -34 34 -24 40 -10C52 -26 40 -48 36 -66C32 -90 48 -108 64 -104C78 -100 82 -90 84 -82L104 -74L82 -70C70 -72 58 -80 56 -66C56 -48 74 -28 66 0C58 20 30 26 0 26C-34 26 -58 22 -62 6Z',.96);fill('M-62 4C-84 -10 -78 -34 -66 -46C-50 -34 -20 -30 4 -14C-10 6 -40 10 -62 4Z',.80);fill('M82 -84L104 -74L82 -70Z',.2);};
 const boat=()=>{fill('M-92 -34C-70 -20 -40 -14 0 -14C40 -14 66 -22 84 -52C92 -30 78 16 40 28C0 34 -44 32 -66 18C-84 4 -92 -14 -92 -34Z',.14);line('M-84 -22C-50 -6 40 -4 76 -34',5,.62);line('M-14 -14L-14 -128',6,.16);fill('M-10 -126C22 -120 34 -108 62 -112C48 -96 50 -84 60 -70C32 -72 14 -84 -10 -80Z',.60);};
 const man=(x,y,k,f=1)=>put(x,y,[k*f,k],()=>{dot(0,-122,13);fill('M-13 -106C-4 -112 8 -112 16 -104C24 -78 24 -50 26 -26L-22 -26C-22 -52 -20 -82 -13 -106Z');fill('M-16 -30L-20 0L-6 0L0 -26L8 0L22 0L16 -30Z');});
 const sheep=(x,y,k,f=1,graze=0)=>put(x,y,[k*f,k],()=>{[[-26,-10],[-14,-10],[14,-10],[25,-10]].forEach(([a,b])=>line(`M${a} ${b-10}L${a} 0`,6));[[-24,-34,17],[-8,-42,19],[12,-41,19],[27,-32,16],[2,-26,22],[-14,-24,17],[18,-24,17]].forEach(q=>dot(...q,.93));
  if(graze)fill('M34 -34C46 -30 52 -14 50 -4C44 2 36 -2 36 -10C34 -18 30 -24 34 -34Z');else fill('M30 -46C34 -58 48 -60 56 -50C64 -44 60 -36 50 -36C42 -34 30 -36 30 -46Z');});
 const cow=(x,y,k,f,graze)=>put(x,y,[k*f,k],()=>{fill('M-86 -96C-80 -108 -40 -110 0 -106C30 -104 52 -110 66 -104C74 -80 66 -56 50 -48C20 -38 -50 -38 -72 -48C-90 -58 -92 -80 -86 -96Z');[-74,-56,38,54].forEach((a,i)=>fill(`M${a-8} -60L${a-5} 0L${a+7} 0L${a+9} -60Z`,i%3?.05:D));line('M-86 -94C-98 -80 -96 -50 -94 -34',4);fill('M-44 -44C-38 -28 -20 -28 -16 -44Z',.4);
  fill('M-50 -106C-40 -84 -20 -86 -14 -106Z',.75);fill('M10 -44C16 -70 40 -72 46 -48Z',.75);
  if(graze){fill('M58 -100C80 -88 88 -50 92 -26C92 -12 76 -4 70 -14C62 -30 58 -46 46 -58Z');line('M66 -36L52 -46M84 -40L96 -50',5,.6);}else{fill('M56 -98C66 -120 80 -138 98 -138C116 -136 130 -122 128 -112C122 -106 108 -108 98 -110C90 -92 80 -74 60 -62Z');line('M92 -136C88 -148 94 -156 100 -158M106 -136C110 -148 118 -150 122 -152',5,.6);line('M84 -100L78 -82',4,.6);fill('M70 -84L88 -82L90 -66L66 -68Z',.75);}});
 // 1872 Dionysus at sea, after the old story: vine climbs the mast and the pirates have become dolphins
 cell(()=>{fill('M96 300C120 330 160 340 256 340C340 340 372 326 398 268C412 262 420 270 414 284C404 340 372 388 330 394L180 394C130 390 104 340 96 300Z');line('M112 322C170 352 340 352 392 300',5,.65);dot(372,322,7,.9);line('M250 340L250 106',9);fill('M132 146C190 128 310 128 372 146C388 200 386 240 366 276C310 256 190 256 138 276C120 240 118 200 132 146Z',.78);
  [176,214,290,330].forEach(x=>line(`M${x} 138C${x-4} 180 ${x-4} 220 ${x} 262`,3,.45));line('M250 330C228 290 272 250 250 210C230 176 268 140 250 100C214 84 170 96 140 118M250 100C290 78 340 90 372 116',6,.16);
  [[142,122],[170,100],[206,92],[300,88],[338,96],[374,120],[236,176],[266,240],[234,296]].forEach(([x,y])=>fill(`M${x} ${y-13}C${x+15} ${y-12} ${x+16} ${y+6} ${x} ${y+14}C${x-16} ${y+6} ${x-15} ${y-12} ${x} ${y-13}Z`,.16));
  [[186,112],[322,108],[250,122]].forEach(([x,y])=>[[0,0],[-9,3],[9,3],[-5,12],[5,12],[0,21]].forEach(([a,b])=>dot(x+a,y+b,6,.05)));fill('M196 338C200 310 214 296 236 300C262 306 296 312 322 330L318 340Z',.12);dot(212,290,14,.12);
  [[60,350,-.5],[450,346,.35]].forEach(([x,y,r],i)=>put(x,y,[i?-.9:.9,.9],()=>fill('M-44 22C-38 -14 -6 -34 26 -20C36 -16 46 -8 56 -8C48 0 38 2 28 0C6 0 -20 8 -34 30L-54 40L-46 28L-60 20Z M-4 -26L-14 -44L12 -30Z'),i?-r:r));});
 // 1873 the Philistine in his armchair, pipe and coffee, on a raft
 cell(()=>{for(let i=0;i<7;i++)fill(`M${92+i*46} 366h40a9 9 0 0 1 0 22h-40a9 9 0 0 1 0 -22Z`,i%2?.24:.34);line('M84 362H424',7,.16);fill('M150 356L150 210C150 176 176 160 202 168C222 174 222 200 220 230L222 290L316 290C330 290 334 300 334 312L334 356L318 356L316 340L170 340L168 356Z',.12);line('M166 344L166 214C166 190 184 178 200 184',5,.52);
  dot(248,196,21,.10);fill('M226 188C232 160 262 154 276 178C292 168 306 176 304 196C296 190 288 190 270 192C254 184 240 182 226 188Z',.88);dot(305,197,7,.88);fill('M226 220C250 212 270 224 276 250L278 292L214 292C212 262 214 236 226 220Z',.10);fill('M224 280L310 282C322 284 324 298 322 356L300 356L298 310L224 310Z',.07);fill('M296 348L336 350C340 356 338 362 330 362L296 362Z',.6);
  line('M262 246C282 252 292 236 290 222',11,.10);line('M270 208L294 218C300 220 304 214 304 206',6,.5);[[314,186,8],[326,164,12],[316,136,15],[338,106,19],[322,70,22]].forEach(([x,y,r],i)=>{g.globalAlpha=.75-i*.12;dot(x,y,r,.95);});g.globalAlpha=1;line('M360 362L366 318M404 362L398 318M352 316H412',7,.14);fill('M370 312L374 290L400 290L402 312Z',.9);line('M402 296C412 294 412 306 402 306',4,.9);});
 // 1874 the herds that are feeding yonder
 cell(()=>{isle(30,482,30);cow(176,366,.92,1,false);cow(366,364,.74,-1,true);[[60,372],[250,358],[280,360],[440,374]].forEach(([x,y])=>line(`M${x} ${y}l-6 -13M${x} ${y}l1 -16M${x} ${y}l8 -12`,3,.45));});
 // 1876 the swan draws its boat
 cell(()=>{put(158,366,1.12,boat);line('M252 346C286 366 316 366 342 352',4,.6);put(384,364,.98,swan);man(168,350,.78);line('M190 316L190 226',5,.7);});
 // 1878 the open cage
 cell(()=>{isle(130,360,18);line('M246 372L246 312',12);line('M206 372H286',8);fill('M166 300H326V316H166Z',.16);line('M172 300L172 206C172 150 206 122 246 122C286 122 320 150 320 206L320 300',7,.5);line('M200 300L200 160M228 300L228 128M264 300L264 128M292 300L292 160',4,.5);line('M172 232H320',4,.5);line('M246 122V100',5,.5);dot(246,94,9,.5);
  g.save();g.globalCompositeOperation='destination-out';fill('M284 224H330V298H284Z');g.restore();line('M284 224H320M284 298H320M284 224V298M320 224L374 210L374 290L320 298M340 220V294M357 215V292',5,.62);bird(380,170,1.05,-.2);bird(330,96,.85,-.3);bird(424,112,.8,-.1);bird(400,54,.66,-.3);bird(300,44,.5,-.2);});
 // 1879 the ferry to Hades
 cell(()=>{fill('M62 318C88 346 130 354 256 354C372 354 414 344 446 296C456 300 458 312 452 326C434 372 394 394 340 396L170 396C110 392 76 360 62 318Z');line('M80 340C150 366 370 366 436 326',4,.5);
  fill('M150 350C146 296 150 246 168 222C160 196 176 172 194 176C214 178 220 200 210 220C230 244 236 300 238 350Z');fill('M178 198C184 188 198 190 200 202C196 212 184 212 178 198Z',.02);line('M206 244C222 250 238 244 250 236',13);line('M282 96L214 410',7,.42);fill('M320 350C316 312 324 288 342 282C336 262 350 250 362 252C376 256 378 274 368 284C388 296 392 322 392 350Z',.13);line('M344 300C330 312 326 322 334 330',9,.13);
  line('M440 306L448 250',5,.4);line('M448 250C456 240 468 244 468 256',4,.4);glow(468,274,46);fill('M458 260H478L481 286H455Z',.2);dot(468,274,8,1,1);});
 // 1880 his own shadow, thrown on the mist and ringed with light, as climbers see it
 cell(()=>{g.translate(26,44);g.scale(.9,.9);const X=256,Y=150;for(let i=0;i<3;i++){const r=96+i*34,q=g.createRadialGradient(X,Y,r-20,X,Y,r+20);q.addColorStop(0,ink(1,.6,0));q.addColorStop(.5,ink(1,.75,.62-i*.17));q.addColorStop(1,ink(1,.6,0));g.fillStyle=q;g.fillRect(-40,-60,600,480);}
  g.globalAlpha=.74;g.filter='blur(3px)';fill('M232 110C228 84 246 68 264 72C286 70 294 92 286 110C284 126 276 132 272 138C308 142 318 158 322 186C332 232 338 282 360 330C346 344 322 344 306 338L312 392L284 392L272 344L254 344L240 392L212 392L216 338C204 336 196 330 190 324C204 276 206 232 208 184C202 206 190 232 180 250L170 246C176 214 184 170 206 148C220 138 236 142 244 136C236 130 232 122 232 110Z',.02);line('M174 246L150 392',6,.02);g.filter='none';g.globalAlpha=1;});
 // 1881 a dawn that has not yet shone
 cell(()=>{glow(256,W,236,.55);for(let i=0;i<13;i++){const a=P+P*(i+.5)/13,r0=92,r1=i%2?150:186;put(0,0,1,()=>{g.fillStyle=ink(1,1,.85);g.beginPath();g.moveTo(256+Math.cos(a-.035)*r0,W+Math.sin(a-.035)*r0);g.lineTo(256+Math.cos(a)*r1,W+Math.sin(a)*r1);g.lineTo(256+Math.cos(a+.035)*r0,W+Math.sin(a+.035)*r0);g.fill();});}
  g.fillStyle=ink(1,1);g.beginPath();g.arc(256,W,74,P,0);g.fill();[[8,190],[24,140],[42,92]].forEach(([y,w])=>{g.fillStyle=ink(1,1,.7);g.fillRect(256-w/2,W+y,w,5);});});
 // 1882 the madman with his lantern
 cell(()=>{isle(96,424,22);glow(356,214,120);dot(236,164,20);fill('M214 160C206 132 240 124 254 142C268 140 266 156 258 162C246 150 230 150 214 160Z',.05);fill('M218 190C236 180 258 186 264 204C272 240 270 272 284 300C262 312 220 312 196 300C176 312 150 322 132 318C156 290 200 240 218 190Z');line('M252 206C286 214 312 206 338 186',15);line('M222 212C200 236 186 244 164 240',13);line('M246 298C254 330 278 334 280 366',16);line('M280 366L300 366',10);line('M216 298C206 326 190 336 166 340',16);line('M166 340L158 354',10);
  line('M338 186L352 178V186',5,.3);line('M340 186H368',6,.3);fill('M338 192H370L376 236H332Z',.16);fill('M345 198H363L367 230H341Z',1,1);line('M336 240H372',7,.3);});
 // 1883 the bridge: camel, lion and child
 cell(()=>{fill('M0 392C10 350 40 338 66 344C86 350 96 370 100 392Z',.22);fill('M420 392C424 366 440 346 464 344C490 344 508 364 512 392Z',.22);
  [118,186,256,326,394].forEach(x=>{const y=322-26*(1-((x-256)/200)**2);line(`M${x-9} ${y}V396M${x+9} ${y}V396`,7,.16);line(`M${x-9} ${y+22}L${x+9} ${y+46}M${x+9} ${y+22}L${x-9} ${y+46}`,3,.16);});fill('M34 344C120 304 190 292 256 292C322 292 392 304 478 344L478 356C392 318 322 306 256 306C190 306 120 318 34 356Z',.34);line('M36 343C120 303 190 291 256 291C322 291 392 303 476 343',4,.82);
  put(52,205,.44,()=>beast(0),-.17);put(182,167,.45,()=>beast(1));put(322,168,.43,()=>beast(2),.13);});
 // 1884 his animals: the eagle, and the serpent round its neck
 cell(()=>{fill('M256 214C220 176 160 130 40 128C48 140 58 146 70 150C54 152 48 156 44 160C60 170 76 172 90 172C80 178 76 182 74 188C96 194 114 192 128 190C122 198 122 202 122 206C160 212 196 222 226 240Z');fill('M256 214C292 170 350 112 468 98C462 112 454 118 442 124C458 124 464 126 470 130C456 142 440 146 426 148C436 152 440 156 444 162C424 172 406 172 392 172C398 178 400 182 400 188C362 198 320 214 290 240Z');
  fill('M224 236C228 214 244 200 262 200C290 200 300 224 294 252C288 284 272 300 262 312L288 352L256 342L234 354L240 312C228 290 220 262 224 236Z',.12);fill('M252 206C250 180 266 166 284 170C300 174 306 186 304 194L318 204L298 204C286 208 276 212 270 220Z',.72);line('M250 214C240 226 286 232 288 214C290 200 246 200 244 218C242 240 300 246 306 228C312 250 296 282 316 300C334 314 322 338 336 352',8,.52);dot(336,354,6,.52);});
 // 1885 the fisher of men with his golden rod
 cell(()=>{fill('M96 330C120 350 160 354 230 354C300 354 340 350 372 326C372 368 344 396 304 396L164 396C122 394 98 366 96 330Z');line('M110 344C160 364 310 364 360 342',5,.62);fill('M182 352C176 304 180 262 206 250C230 244 246 262 248 290L252 316L290 318C300 320 302 330 300 352Z');dot(220,224,19);fill('M236 210C226 194 202 196 198 218C192 238 190 258 184 276C200 270 210 252 210 236C210 224 218 212 236 210Z',.9);fill('M212 238C224 250 236 250 240 238C240 262 232 276 222 280C212 268 208 254 212 238Z',.9);line('M226 272C246 286 262 284 274 276',11);
  line('M262 288C320 210 380 150 446 124',11,.06);line('M262 288C320 210 380 150 446 124',6,1,1);line('M446 124C452 200 450 300 440 388',3,.12);line('M424 392C434 386 448 386 458 392',4,.95);glow(446,124,26,.7);});
 // 1886 the monster
 cell(()=>{const s=.10;line('M56 392C60 330 110 330 116 392',34,s);line('M150 392C158 306 226 306 234 392',42,s);fill('M284 396C286 330 292 262 318 214C330 186 356 168 388 172C424 172 456 188 470 206C474 220 462 226 446 226C430 226 410 226 396 236C372 254 356 300 350 396Z',s);line('M394 222C420 214 444 214 466 212',4,.6);fill('M350 176C344 152 352 136 366 126C366 146 372 160 382 172ZM376 170C376 150 386 138 398 132C396 150 400 162 406 172Z',s);
  [[320,206],[304,236],[294,268],[288,302],[284,336]].forEach(([x,y])=>fill(`M${x+8} ${y-14}L${x-18} ${y-8}L${x+2} ${y+14}Z`,s));[[172,338],[192,328],[212,338]].forEach(([x,y])=>fill(`M${x-9} ${y}L${x} ${y-26}L${x+9} ${y}Z`,s));[[76,354],[90,348]].forEach(([x,y])=>fill(`M${x-7} ${y}L${x} ${y-20}L${x+7} ${y}Z`,s));glow(412,196,20,.8);dot(412,196,7,1,1);fill('M448 226L452 238L456 225ZM430 227L434 240L439 226Z',.95);line('M30 394C22 372 34 356 22 338',12,s);fill('M22 344L4 324L30 326L40 318Z',s);});
 // 1887 the lambs and the great bird of prey
 cell(()=>{isle(40,440,28);sheep(140,366,1.05,1,1);sheep(238,360,1.12,-1);sheep(330,366,.86,1);sheep(392,376,.6,-1,1);put(330,120,1,()=>{fill('M0 0C-22 -34 -70 -50 -140 -34C-122 -28 -112 -20 -102 -12C-116 -12 -124 -10 -130 -4C-108 4 -92 4 -78 2C-88 10 -92 14 -94 22C-60 24 -36 22 -14 26C-22 42 -28 52 -36 62L-6 54L18 66C16 48 18 36 22 26C48 16 76 10 112 14C108 6 104 2 94 -4C108 -6 116 -8 124 -16C114 -22 106 -22 92 -24C100 -32 108 -38 126 -46C68 -58 28 -36 0 0Z');fill('M-4 4C-4 -16 14 -20 24 -10L34 -2L22 2C14 10 4 14 -4 4Z',.5);},.12);});
 // 1888 the same boat, going down, and the swan swimming off
 cell(()=>{put(210,372,1.15,boat,-.62);line('M100 392C140 380 190 396 230 386M250 394C270 386 290 390 306 386',5,.8);[[112,356,6],[128,336,8],[104,322,5],[282,366,6]].forEach(q=>dot(...q,.85));put(424,374,.62,swan);line('M300 340C320 348 340 352 360 356',3,.6);});
 // 1889 the idols, sounded with a hammer
 cell(()=>{const l=.30;put(150,398,1,()=>{fill('M-58 0L-54 -40L54 -40L58 0Z',.2);fill('M-44 -40L-40 -130L-54 -136L-48 -214L-26 -232L-30 -262C-30 -292 30 -292 30 -262L26 -232L48 -214L54 -136L40 -130L44 -40Z',l);fill('M-34 -262L-40 -304L-18 -288L0 -312L18 -288L40 -304L34 -262Z',.5);line('M-14 -262H-6M8 -262H16M-10 -244H12',5,.05);line('M-10 -210L6 -176L-12 -150L10 -110L-6 -70',5,.02);line('M-44 -130H44',4,.12);},-.13);
  put(330,404,1,()=>{fill('M-46 0L-42 -34L42 -34L46 0Z',.2);fill('M-34 -34L-30 -120L-40 -126L-34 -180L34 -186L40 -126L30 -120L34 -34Z',l);line('M8 -186L-8 -150L12 -120L-6 -84',5,.02);},.16);put(404,372,1,()=>{fill('M-34 14C-42 -20 -22 -42 6 -38C32 -34 42 -10 34 14Z',l);line('M-12 -12H-4M10 -12H18',5,.05);},.5);
  put(256,392,1,()=>{line('M0 0L0 -150',13,.55);fill('M-46 -196H46V-146H-46Z',.12);line('M-42 -190H42',5,.7);},.24);[[40,.75],[62,.5],[84,.3]].forEach(([r,a])=>{g.lineWidth=5;g.strokeStyle=ink(1,1,a);g.beginPath();g.arc(300,222,r,-1.15,.35);g.stroke();});});
 // camel, lion and child, each on the line y = 280 of a box of 300
 function beast(i){const F=d=>fill(d),L=(d,w)=>line(d,w);
  if(i===0){fill('M44 150C46 122 62 118 74 116C80 84 96 66 110 68C124 70 130 92 138 108C146 84 160 70 172 73C186 77 190 100 198 118C214 134 224 138 232 120C238 104 240 84 243 66C244 54 250 46 262 45C276 45 288 52 294 62C297 68 292 74 284 74C274 74 267 76 264 82C260 104 258 128 248 148C240 164 226 172 208 176C190 184 100 186 76 182C56 178 44 168 44 150Z');  fill('M252 48L250 34L260 46Z');fill('M56 160C50 190 58 206 56 228C54 248 50 262 48 274L46 281L62 281L66 270C70 250 74 232 74 214C78 200 84 190 86 178Z');fill('M80 172C82 196 90 208 92 226C94 246 92 262 92 274L90 281L106 281L107 268C108 246 108 226 106 208C106 196 108 186 110 176Z');  fill('M178 174C182 196 182 210 180 230C178 250 176 264 174 274L172 281L188 281L191 268C194 246 198 226 198 208C200 196 202 184 204 172Z');fill('M204 168C210 190 216 204 218 224C220 244 222 262 223 274L222 281L238 281L238 268C236 244 236 222 232 204C230 188 230 174 232 160Z');line('M46 146C36 160 36 176 38 194',6);}
  if(i===1){fill('M50 164C54 146 78 140 108 142C140 146 164 142 184 130L214 186C196 204 172 206 146 200C122 196 100 204 78 200C58 196 46 184 50 164Z');  fill('M176 118C176 96 194 78 218 78C236 74 256 84 262 100C272 104 284 112 286 122C288 132 280 138 270 138C268 146 262 152 254 154C252 172 246 192 228 204C206 212 184 196 178 172C172 154 172 134 176 118Z');fill('M214 82C212 72 222 66 230 74Z');  fill('M56 176C52 200 64 212 58 232C54 246 50 258 50 270L44 281L66 281L70 266C76 250 82 234 84 218C90 208 98 200 100 188Z');fill('M88 186C94 206 104 216 104 234C104 250 102 262 102 272L98 281L120 281L121 266C122 246 124 226 118 210L122 192Z');  fill('M176 180C180 204 178 220 176 240C174 256 172 266 172 273L168 281L190 281L193 268C196 246 200 224 202 200Z');fill('M204 188C212 206 214 222 216 240C218 256 220 266 221 273L219 281L241 281L240 266C238 242 238 222 236 192Z');  line('M54 162C30 158 18 176 22 200C24 214 16 222 10 224',7);fill('M16 212C4 214 -2 228 4 238C16 238 26 228 24 216Z');}
  if(i===2){dot(112,88,27);fill('M88 76C84 58 104 48 120 54C136 56 142 72 136 82C124 70 104 70 88 76Z');fill('M94 116C104 110 124 112 130 122C136 144 138 166 146 190C130 200 98 202 80 194C86 168 86 138 94 116Z');  line('M124 130C140 140 156 140 174 134',13);line('M98 128C84 140 72 152 58 154',13);line('M174 134L196 176',5);line('M120 190C128 212 146 222 152 238C154 252 152 262 150 274',16);line('M150 275L166 275',11);line('M98 190C92 212 84 226 66 236C56 240 46 240 38 238',16);line('M37 238L30 252',11);  g.lineWidth=9;g.strokeStyle=ink(.7);g.beginPath();g.arc(232,234,43,0,7);g.stroke();}}
 return c;}
const Scene=(()=>{
const VERT=`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const FRAG=`#version 300 es
precision highp float;out vec4 o;
uniform vec2 R;uniform float T,CX,CY,Z,V,VEIL,STAR,ASP,FS,FXO;uniform vec2 M,SUN;uniform float H[40];uniform float N;
uniform float UP;uniform vec2 MP;uniform float PR[72];
uniform vec3 S0,S1,S2,FG,RK,LT,SC;uniform sampler2D W,B;
uniform float QM,WET,FAR,FYO;uniform vec4 EG[40];uniform sampler2D TW;uniform highp sampler2D GEO;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n1(float x){float i=floor(x),f=x-i;f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
float n2(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
float fb3(vec2 p){float s=0.,a=.55;for(int i=0;i<3;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
float rid(float x){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*(1.-abs(2.*n1(x)-1.));x=x*2.07+11.7;a*=.48;}return s;}
const float SP=.46;
// noise with flat facets, so that rock breaks along planes; sharp crests where the folds meet
float nf(vec2 p){vec2 i=floor(p),f=p-i;return f.x>f.y?h2(i)*(1.-f.x)+h2(i+vec2(1,0))*(f.x-f.y)+h2(i+1.)*f.y:h2(i)*(1.-f.y)+h2(i+vec2(0,1))*(f.y-f.x)+h2(i+1.)*f.x;}
float rg(vec2 p){float s=0.,a=.56;for(int i=0;i<4;i++){s+=a*(1.-abs(2.*nf(p)-1.));p=mat2(1.55,1.15,-1.15,1.55)*p+5.7;a*=.5;}return s;}
// Piz da la Margna from the shore of Lake Silvaplana, after a photograph: across, and up, in units of its own height
const float MX[20]=float[20](-1.62,-1.22,-.93,-.65,-.54,-.39,-.31,-.21,-.11,0.,.09,.17,.40,.76,1.06,1.23,1.40,1.56,2.30,2.90);
const float MY[20]=float[20](0.,.50,.76,.76,.88,.86,.83,.930,.965,1.,.955,.965,.79,.74,.50,.38,.46,.32,.26,0.);
float margna(float u){if(u<=MX[0]||u>=MX[19])return 0.;for(int i=0;i<19;i++)if(u<MX[i+1])return mix(MY[i],MY[i+1],(u-MX[i])/(MX[i+1]-MX[i]));return 0.;}
// the country under each half-year: kind of water (0 river, 1 lake, 2 sea), share of conifers, how thickly wooded
vec4 geo(float x){float k=x/(SP*.5),i=floor(k),m=2.*N-2.;vec4 a=texelFetch(GEO,ivec2(clamp(i,0.,m),1),0),b=texelFetch(GEO,ivec2(clamp(i+1.,0.,m),1),0);return mix(a,b,smoothstep(.15,.85,k-i));}
float alp(float q){return texelFetch(GEO,ivec2(q*2.,1),0).x;}
// one summit: exact height at its centre, then shoulders, notches and teeth to either side
float pk(float x,float q,out float dx){dx=x-q*SP;float hh=H[int(q)],k=smoothstep(0.,.045,abs(dx)),amp=.3+hh*1.6;
 if(q==QM)return hh*margna(dx/hh)+(rid(x*17.)-.55)*.018*k;
 if(alp(q)<.5){float w=(.34+hh*.9)*(1.+(h1(q*1.7)-.5)*.45*sign(dx)),t=max(0.,1.-abs(dx)/w);return hh*t*t*(3.-2.*t)+((n1(x*6.)-.5)*.045+(n1(x*17.)-.5)*.012)*hh*3.*smoothstep(0.,.10,abs(dx))*smoothstep(0.,.3,t)+.0042*(n1(x*170.)-.3)*smoothstep(0.,.1,t);}
 float lop=1.+(h1(q*1.7)-.5)*.5*sign(dx),w=(.30+hh*.95)*lop,t=max(0.,1.-abs(dx)/w),a=smoothstep(0.,.25,t)*k;
 float h=hh*(t*t*.62+t*.38);
 // a broad shoulder on one side, as the Engadine summits have
 float sx=(.30+.22*h1(q*3.1))*w*(h1(q*5.3)<.5?-1.:1.);h+=hh*.17*smoothstep(.15*w,.0,abs(dx-sx))*k;
 h+=(rid(x*5.+q*3.)-.52)*.115*amp*a+(rid(x*21.+q*7.)-.55)*.026*amp*a;
 return h;}
// rock faces in flat planes, ribs running down from the summit, snow where the slope can hold it. bl: how far below the summit
vec3 rock(vec3 base,vec3 lit,float dx,float dd,float bl,vec2 p,float snowy){
 float sun=clamp((SUN.x-.02)*13.,-1.,1.),e=.045;
 float wob=(n1(bl*15.+p.x-dx)-.5)*.11*smoothstep(0.,.10,bl)+(n1(bl*43.+p.x-dx)-.5)*.035;
 float side=smoothstep(-.02,.025,(dx+wob*(.4+bl*2.2))*sun);
 vec2 q=vec2(dx*(3.6+2.4/(1.+bl*7.))+(p.x-dx)*3.1,bl*4.4-abs(dx)*2.6);q+=.35*vec2(n2(p*5.),n2(p*5.+9.));
 float a=rg(q*1.25),b=rg(q*1.25+e*vec2(sun<0.?-1.:1.,-.55));float facet=clamp(.5+(a-b)/e*.23,0.,1.);
 float grain=nf(vec2(p.x*61.+p.y*24.,p.y*83.))*.6+nf(vec2(p.x*150.,p.y*170.))*.4;
 float l=mix(facet,side,.42)*(.78+.34*grain)+.03;
 vec3 c=mix(base*.80,mix(base,lit,.80),clamp(l,0.,1.));
 float hold=.55*(1.-abs(facet-.62)*1.5)+.42*(1.-smoothstep(.35,.85,a))+.16*grain+.46*(1.-bl*4.1)+snowy;
 float sn=smoothstep(.50,.62,hold);
 vec3 shade=mix(mix(base,FG,.42),S1,.30),sunny=mix(lit,vec3(1.),.45);
 return mix(c,mix(shade,sunny,clamp(facet*.62+side*.46,0.,1.)),sn*.92);}
// the hills of Saxony, Thuringia and the upper Rhine: woods in rows of crowns, with meadows and a few strips of vine low down
vec3 hill(vec3 lit,float dx,float bl,float y,float q,float den){float sun=clamp((SUN.x-.02)*13.,-1.,1.);vec2 p=vec2(dx+h1(q*2.3)*4.,y);
 float fold=fb3(vec2(p.x*7.+y*5.,bl*3.+q)),side=smoothstep(-.20,.20,dx*sun+(fold-.45)*.62);
 // crowns: the nearest of a scatter of trees, lit from the sun's side and dark between
 vec2 k=vec2(p.x*104.,y*150.+dx*sin(q)*30.),ki=floor(k),best=vec2(9.);float bid=0.;for(int a=-1;a<2;a++)for(int b=-1;b<2;b++){vec2 c=ki+vec2(a,b);float h=h2(c+q*3.);vec2 e=c+vec2(.5)+.42*vec2(sin(h*40.),cos(h*71.))-k;if(dot(e,e)<dot(best,best)){best=e;bid=h;}}
 float crown=clamp(.52-best.y*.62-best.x*sun*.30-dot(best,best)*.42+(bid-.5)*.34,0.,1.);
 vec3 dark=mix(RK,lit,.17+.12*side)*vec3(.84,.98,.84),lite=mix(RK,lit,.29+.25*side)*vec3(.89,.99,.79),forest=mix(dark,lite,crown);forest*=.92+.16*fold;
 float m=fb3(vec2(p.x*9.,y*24.+3.)),open_=smoothstep(.50,.535,m+(.9-den)*.16-smoothstep(.10,.24,y)*.16);
 vec3 field=mix(RK,lit,.44+.28*side)*vec3(.95,1.,.80);float strip=h1(floor(p.x*13.+y*6.));field*=.96+.07*strip;field=mix(field,field*.86,step(.62,strip)*smoothstep(.3,.7,abs(fract(p.x*92.+y*30.)-.5)*2.));
 return mix(mix(forest,field,open_),mix(FG,S1,.25),.15+.13*smoothstep(.30,.0,bl)+.10*(1.-side));}
// where the far shore runs, in the height of the screen; in the lagoon it draws back and leaves the city in the water
float shore(float x,float den){return -.145+.012*(n1(x*2.3)-.5)+.004*(n1(x*9.)-.5)+.092*smoothstep(.52,.24,den);}
float cloudAt(float x,float y){return 1.-.17*smoothstep(.48,.66,fb3(vec2(x*2.4-T*.016,y*7.)));}
// the valley floor from above: hedged fields, crops and woods, closing up with distance
vec3 ground(float x,float y,float v,vec4 G){float sun=clamp(SUN.x*13.,-1.,1.),z=.205/(.06-y);
 vec2 q0=vec2(x*5.,z*3.2),a=vec2(x*13.+z*2.2,z*7.5-x*2.6)+1.5*vec2(n2(q0),n2(q0+9.)),f=fract(a);float id=h2(floor(a)),id2=h2(floor(a)+7.),e=min(min(f.x,1.-f.x)*.55,min(f.y,1.-f.y));
 float coast=smoothstep(.8,.45,G.z);
 vec3 r=mix(RK,LT,.46+.22*id)*mix(vec3(.90,1.,.74),vec3(1.05,1.,.74),step(.58,id2)*(1.-smoothstep(.5,.9,G.y)));r=mix(r,mix(RK,LT,.62+.14*id)*vec3(1.05,1.,.86),coast*.7);
 r*=1.-.05*step(.55,id)*(1.-smoothstep(.5,.9,G.y))*step(.5,fract((id2>.5?a.x*9.:a.y*8.)+a.x*2.));r=mix(r,RK*vec3(.62,.86,.62),smoothstep(.060,.015,e+.03*(n2(a*7.)-.5))*.26);
 float w=fb3(vec2(x*8.,z*6.)),thr=mix(.70,.40,G.z)-.16*smoothstep(.62,1.,v)*step(.3,G.z),m=smoothstep(thr,thr+.02,w);
 if(m>.01){vec2 k=vec2(x*158.,y*262.),ki=floor(k),b=vec2(9.);float h=0.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 c=ki+vec2(i,j);float q=h2(c);vec2 d=c+.5+.40*vec2(sin(q*40.),cos(q*71.))-k;if(dot(d,d)<dot(b,b)){b=d;h=q;}}
  float con=step(h,G.y),cr=clamp(.56-b.y*.75-b.x*sun*.34-dot(b,b)*.42+(h-.5)*.25,0.,1.);
  r=mix(r,mix(mix(RK*.86,LT,.05),mix(RK,LT,.42-.13*con),cr)*mix(vec3(.88,1.,.76),vec3(.80,.97,.82),con),m);}
 return r;}
void main(){
 vec2 uv=gl_FragCoord.xy/R;vec2 p=(gl_FragCoord.xy-.5*R)/R.y;
 float px=1./R.y;
 vec2 c=vec2(p.x,p.y+.04)/Z;c.y-=.04;c+=M*vec2(.004,-.003);
 vec3 acc=vec3(0.),col=vec3(0.);float see=1.;
 // the water runs the whole length of the walk and only fades into fog past his last letter
 float wx=c.x+CX,wet=WET*(1.-smoothstep((N-.45)*SP,(N+.6)*SP,wx));
 // the years
 {float x=c.x+CX;float base=-.048+CY*.12;float y=c.y-base;float k=floor(x/SP+.5);
  float fx=fb(vec2(x*2.6-T*.030,c.y*5.+T*.012));float f=clamp(smoothstep(.20,-.03,y-.19*(fx-.42)),0.,1.);
  // even summits stand behind odd ones, so neighbours overlap like real ridges
  for(int j=5;j>=0&&see>.01;j--){float q=2.*floor(k*.5)+(j<3?float(j)*2.-2.:float(j-3)*2.-1.);if(q<0.||q>=N)continue;float dx;float hh=pk(x,q,dx);float dd=hh-y;
   float a=smoothstep(-px/Z,px*1.5/Z,dd)*smoothstep(.0,.012,hh);if(a<=0.)continue;
   float ht=H[int(q)];vec3 r=alp(q)<.5?hill(LT,dx,max(dd,0.),y,q,texelFetch(GEO,ivec2(q*2.,1),0).z):rock(RK,LT,dx,dd,max(ht-y,0.),vec2(x,y)+q*3.7,-.22+ht*.28);if(alp(q)>.5){float tl=.066+.040*(n1(x*8.)-.5)+.012*(n1(x*31.)-.5);if(y<tl+.004)r=mix(r,hill(LT,dx,max(dd,0.),y,q,1.8),smoothstep(tl+.003,tl-.003,y)*texelFetch(GEO,ivec2(q*2.,1),0).z);}r=mix(r,FG,j<3?.20:.07);acc+=see*a*mix(r,mix(FG,S2,.15),f*mix(1.,.20,wet));see*=1.-a;}
 }
 if(see>.01){
 // sky
 float sy=clamp(uv.y+(1./Z-1.)*.05,0.,1.);
 col=mix(S2,S1,smoothstep(.40,.66,sy));col=mix(col,S0,smoothstep(.60,1.,sy));
 vec2 sp=vec2(p.x-SUN.x*ASP,p.y-SUN.y);float sd=length(sp);
 col+=SC*(.55*exp(-sd*4.2)+.30*exp(-sd*15.)+.9*smoothstep(.032,.026,sd)*step(.0,SUN.y+.12))*(1.-STAR);
 float cl=fb(vec2(c.x*1.5+CX*.05+T*.006,c.y*6.5+3.));col=mix(col,mix(FG,SC,.28),smoothstep(.50,.80,cl)*.42*smoothstep(-.05,.22,p.y)*(1.-STAR*.8));
 if(STAR>.01){vec2 g=(p+vec2(CX*.02,0.))*58.;vec2 id=floor(g);float r=h2(id);vec2 f=fract(g)-.5-(vec2(h2(id+3.),h2(id+9.))-.5)*.7;
  float tw=.65+.35*sin(T*1.6+r*90.);col+=STAR*smoothstep(.09,.0,length(f)*(1.1-.55*fract(r*17.)))*step(.80,r)*tw*smoothstep(-.12,.22,p.y);
  float mw=fb(vec2(p.x*2.2-p.y*2.5,p.y*2.+p.x)*2.);col+=STAR*vec3(.10,.12,.19)*smoothstep(.45,.8,mw)*smoothstep(.55,.0,abs(p.y-.2-p.x*.35));}
 // distant ranges
 for(int i=0;i<3;i++){float f=float(i);float par=.10+.13*f;float x=c.x*(1.+.10*(2.-f))+CX*par+f*17.;
  float hh=.018-.030*f+(.155+.050*f)*mix(.16+.34*n1(x*2.6+f*3.)+.10*n1(x*6.3+f),pow(rid(x*(1.35+.32*f)+f*5.),1.75),FAR)+.012*FAR*(rid(x*13.+f*9.)-.5)+CY*(.06+.04*f);
  float dd=hh-c.y;float a=smoothstep(-px,px*1.5,dd);
  if(a>0.){float g=fb3(vec2(x*8.+dd*9.,dd*17.+f));float s=smoothstep(.45,.62,g+.18*clamp(SUN.x*13.,-1.,1.)*(rid((x+.02)*(1.15+.28*f)+f*5.)-rid((x-.02)*(1.15+.28*f)+f*5.))*6.);
   vec3 r=mix(mix(RK,FG,.30),LT,s*.6*FAR);float far=.80-.17*f;r=mix(r,mix(S2,FG,.35),far);
   r=mix(r,mix(FG,S2,.25),smoothstep(.0,.17,dd+.05*fb3(vec2(x*4.-T*.02,c.y*8.))));col=mix(col,r,a);}}
 }col=col*see+acc;
 // the country below him, seen from the crag: valley floor, water and the towns he lived in. Nothing down there reaches the
 // height of his eye. Each summit is the summer of its year, each valley the winter between
 if(wet>.01){vec4 G=geo(wx);float y=c.y-CY*.12,sh=shore(wx,(geo(wx-.12).z+G.z+geo(wx+.12).z)/3.),ft=-.028+.018*(n1(wx*6.)-.5)+.004*(n1(wx*38.)-.5),d=sh-y,night=clamp(STAR*1.3+.75*smoothstep(.12,.02,SUN.y),0.,1.);
  // a river has a near bank too
  float rv=smoothstep(.25,.95,1.-G.w),nb=sh-mix(.27,.066+.022*n1(wx*2.7+3.),rv);
  if(y<ft&&y>-.40){float cloud=cloudAt(wx,y);
   if(d<.003||y<nb+.003){float v=clamp((y-sh)/(ft-sh),0.,1.);vec3 r=ground(wx,min(y,.03),v,G)*cloud;r=mix(r,mix(RK,LT,.72)*vec3(1.02,1.,.88),(d<.003?smoothstep(.0045,.001,-d):smoothstep(.0045,.001,nb-y))*.6);
    r=mix(r,mix(FG,S2,.22),.10+.40*v*v);col=mix(col,r,smoothstep(-px,px*1.5,ft-y)*wet);}
   if(d>-.002&&y>nb-.002){float river=max(0.,1.-G.w),sea=clamp(G.w-1.,0.,1.);
    float dr=-.145-y,rp=n2(vec2(wx*9./(max(dr,0.)*2.+.10),dr*190.-T*.22)),gl=n2(vec2(wx*46.,dr*300.+T*.6));
    vec3 w=mix(mix(S1,S0,.55),S2,.18+.20*smoothstep(.0,.07,d));w=mix(w,mix(mix(S1,RK,.42),LT,.16)*vec3(.94,1.,.86),river*.62);w=mix(w,mix(S0,S1,.30)*vec3(.90,1.,1.03),sea*.55);
    w=mix(w,RK*vec3(.60,.86,.78),smoothstep(.013,.0,d+.006*(rp-.5))*.42);w=mix(w,mix(S2,LT,.35),smoothstep(.62,.9,rp)*mix(.30,.18,river));
    w+=SC*smoothstep(.58,.9,gl)*exp(-abs(p.x-SUN.x*ASP)*7.)*.70*(1.-STAR)*smoothstep(.115,.03,d);w=mix(w,mix(FG,LT,.3),smoothstep(.0028,.0,d)*.45);w*=mix(1.,cloud,.6);
    float mist=smoothstep(.46,.76,fb(vec2(wx*2.1-T*.02,c.y*7.+T*.008)));w=mix(w,FG,mist*.40);col=mix(col,w,smoothstep(-px,px*1.5,d)*smoothstep(-px,px*1.5,y-nb)*wet*.96);}}
  if(y<.09&&y>-.26){float s0=floor(wx/(SP*.5)+.5);for(int j=0;j<3;j++){float ev=step(mod(s0,2.),.5),s=s0+(ev>.5?(j==0?0.:j==1?-1.:1.):(j==0?-1.:j==1?1.:0.));if(s<0.||s>2.*N-2.)continue;vec4 P=texelFetch(GEO,ivec2(s,0),0);if(P.x<0.)continue;
   float z=abs(P.z),tx=(wx-s*SP*.5-P.y)/z;if(abs(tx)>.485)continue;if(P.z<0.)tx=-tx;tx+=.5;float up=(y+.149)/(z*.5),ty=.742-up;if(ty<.02||ty>.98)continue;
   vec4 v=textureLod(TW,(vec2(mod(P.x,4.),floor(P.x/4.))+vec2(tx,ty))/vec2(4.,8.),clamp(log2(512./(z*R.y*Z))-.25,0.,4.));if(v.a<.004)continue;
   float l=v.r/v.a,b=v.b/v.a*2.,gn=max(0.,1.-b),wm=max(0.,b-1.);vec3 w=mix(RK*.56,mix(LT,vec3(1.),.24),l*1.04)*vec3(1.-.15*gn+.12*wm,1.-.08*wm,1.-.25*gn-.24*wm);
   w=mix(w*cloudAt(wx,y),mix(SC,vec3(1.,.80,.42),.62)*1.05,min(1.,v.g/v.a*night*1.2));w=mix(w,mix(FG,S2,.22),.09+.20*clamp(up,0.,1.));col=mix(col,w,v.a*wet);}}
  // wisps of cloud between him and the valley
  {float k=smoothstep(.54,.80,fb(vec2(c.x*2.0+CX*1.25-T*.018,y*10.+T*.006)))*smoothstep(-.24,-.12,y)*smoothstep(.02,-.05,y);col=mix(col,mix(FG,LT,.25),k*.42*wet);}}
 // the work of the year, out on the water
 {float x=c.x+CX,y=c.y+.215-CY*.12,k=floor(x/SP+.5);for(int i=0;i<2;i++){float q=k+float(i);if(q<0.||q>=N)continue;vec4 e=EG[int(q)];if(e.w<0.)continue;
  float cell=floor(e.w),bob=e.w-cell>.2?1.:0.;vec2 t=vec2((x-q*SP-e.x)/e.z+.5,(y-e.y-bob*.0016*sin(T*.9+q))/e.z+.25);if(t.x<.015||t.x>.985||t.y<.015||t.y>.985)continue;
  float lod=max(0.,log2(512./(e.z*R.y*Z))),low=e.y<.12?1.:0.;vec2 o=vec2(mod(cell,4.),floor(cell/4.));vec3 warm=mix(SC,vec3(1.,.80,.42),.62);
  // its reflection first, broken by the ripples
  if(low*wet>.01&&t.y<.25){vec2 m=vec2(clamp(t.x+.012*sin(t.y*150.+T*1.3)*(1.+(.25-t.y)*6.),.02,.98),.5-t.y);vec4 v=textureLod(B,(o+vec2(m.x,1.-m.y))/4.,lod+.6);if(v.a>.004)col=mix(col,mix(mix(RK*.5,S1,.35),warm,v.g/v.a),v.a*.42*wet*smoothstep(.02,.22,t.y)*(1.-.72*smoothstep(.22,.44,q*SP-CX)));}
  vec4 v=textureLod(B,(o+vec2(t.x,1.-t.y))/4.,lod);if(v.a<.004)continue;float l=v.r/v.a,g=v.g/v.a;
  float rim=clamp(v.a-textureLod(B,(o+clamp(vec2(t.x,1.-t.y)+vec2(.010*clamp(SUN.x*13.,-1.,1.),-.014),.02,.98))/4.,lod).a,0.,1.)*(1.-g);
  vec3 w=mix(RK*.40,mix(LT,vec3(1.),.25),l);w=mix(w,mix(LT,SC,.4),rim*.38);w=mix(w,FG,.03+low*(1.-wet)*.42*smoothstep(.31,.21,t.y));w=mix(w,warm,g);
  col=mix(col,w,v.a*mix(1.,smoothstep(.17,.245,t.y),low)*(1.-.72*smoothstep(.22,.44,q*SP-CX)));}}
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
 if(UP<.5){float s=FS;vec2 q=vec2((p.x-FXO*ASP-V*.02)/s+.5,(p.y+.5-FYO+.012*(1.-VEIL)+CY*.10-(Z-1.)*-.02)/s);
  float lift=smoothstep(.46,.72,q.y);
  if(q.x>-.2&&q.x<1.2&&q.y<1.02){vec2 w=q;float coat=smoothstep(.555,.50,q.x)*0.+smoothstep(.505,.60,q.x)*smoothstep(.44,.50,q.y)*smoothstep(.72,.60,q.y);
   w.x+=coat*.0065*sin(T*3.1+q.y*46.)+coat*.004*sin(T*5.3+q.x*70.)-V*.010*coat;w.y+=coat*.0045*sin(T*2.7+q.x*52.);
   vec4 t=texture(W,vec2(w.x,1.-w.y));
   if(t.a>.002){float l=t.r/max(t.a,.001);float fig=t.g/max(t.a,.001);float g=fb(q*vec2(26.,30.));
    vec3 r=mix(RK*.62,mix(LT,RK,.18),clamp(l*(.62+.7*g*(1.-fig)+.35*fig),0.,1.));r=mix(r,mix(RK*.42,LT,l*l*.95),fig);
    r=mix(r,FG,.35*smoothstep(.36,.0,q.y)*(1.-fig));col=mix(col,r,t.a);}}}
 // the last summit, which he climbs at the end of the walk past 1889 (see ascent.js)
 else{vec2 w=p-MP;float s=clamp((w.x+1.5)/.0375,0.,70.999);int i=int(s);float dd=mix(PR[i],PR[i+1],s-float(i))-w.y;float a=smoothstep(-px,px*1.5,dd);
  if(a>0.){vec2 z=w*1.9+vec2(9.,4.);float d2=dd*1.5;vec3 r=rock(RK*.85,LT*.92,w.x,d2,max(-w.y,0.)*1.2,z,-.22);
   // cracks and ledges that follow the slope
   float ck=fb3(vec2(w.x*21.+dd*26.*clamp(w.x*9.,-1.,1.),w.y*34.-dd*9.));r*=.66+.62*smoothstep(.30,.66,ck);r=mix(r,RK*.7,.55*smoothstep(.60,.72,fb(vec2(w.x*9.-dd*8.*clamp(w.x*9.,-1.,1.),dd*13.+3.))));
   r=mix(r,LT,.60*smoothstep(.006,.0,dd)*step(w.x,.0));r=mix(r,mix(FG,S2,.18),smoothstep(-.14,-.47,p.y+.16*(fb3(vec2(w.x*3.-T*.03,p.y*6.))-.45))*.94);col=mix(col,r,a);}}
 // near fog
 {float x=p.x+CX*1.7;float b=fb(vec2(x*1.6-T*.045,p.y*3.4-T*.012));float d=-.35+FYO*1.5-p.y+.24*(b-.46);col=mix(col,mix(FG,S1,.10),smoothstep(-.02,.20,d)*.93);}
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
// The places he lived in, as seen from the crag: small models laid out in plan and looked down upon at thirty degrees.
// red: light, green: lamplight, blue: tint (0 green, .5 stone, 1 tile and sandstone). Eight rows of four cells, 512 by 256.
// In a cell x runs across, y away from the viewer, z up; the water's edge is y = 0, drawn at 190
function shores(){const C=document.createElement('canvas');C.width=C.height=2048;const g=C.getContext('2d');g.lineCap=g.lineJoin='round';let n=0;const SE=.5,CE=.866,B=190;
 const ink=(l,b=.5,e=0,a=1)=>`rgba(${Math.max(0,Math.min(1,l))*255|0},${e*255|0},${b*255|0},${a})`;let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
 let Q=[],gz=()=>0,keep=[];const put=(y,f)=>Q.push([y,f]),P=(x,y,z)=>[256+x,B-y*SE-z*CE];
 const cell=(f,hill)=>{Q=[];keep=[];gz=hill||(()=>0);g.save();g.translate((n%4)*512,(n>>2)*256);g.beginPath();g.rect(5,5,502,246);g.clip();f();Q.sort((a,b)=>b[0]-a[0]).forEach(q=>q[1]());g.restore();n++;};
 const poly=(p,c,w=0)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));if(w){g.lineWidth=w;g.strokeStyle=c;g.stroke();}else{g.closePath();g.fillStyle=c;g.fill();}};
 // light falls from the right and in front
 const lit=(nx,ny,nz)=>.50+.50*Math.max(0,nx*.62-ny*.42+nz*.66);
 const face=(p,l,b)=>{const u=p[1].map((v,i)=>v-p[0][i]),w=p[2].map((v,i)=>v-p[0][i]);let N=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];const k=Math.hypot(...N)||1;N=N.map(v=>v/k);if(N[1]*-CE+N[2]*SE<=.001)return false;poly(p.map(q=>P(...q)),ink(l*lit(...N),b));return N;};
 // a building: walls and a gabled, hipped, pyramid or flat roof. o.a turns it, o.z lifts it
 const block=(x,y,w,d,h,r=0,o={})=>{const{a=0,l=.86,b=.58,t=.56,tb=.92,kind='gable',win=1,sh=1}=o,z=(o.z??gz(x,y)),c=Math.cos(a),s=Math.sin(a),q=(u,v,k)=>[x+u*c-v*s,y+u*s+v*c,z+k];
  const W=w/2,D=d/2,lo=[q(-W,-D,0),q(W,-D,0),q(W,D,0),q(-W,D,0)],hi=lo.map(p=>[p[0],p[1],z+h]);
  if(sh)poly([lo[0],lo[1],lo[2],lo[3]].map(p=>P(p[0]-h*.42,p[1]-h*.10,z)).concat([P(...lo[3]),P(...lo[0])]),ink(.12,.3,0,.34));
  for(let i=0;i<4;i++){const A=lo[i],E=lo[(i+1)%4],F=hi[(i+1)%4],G=hi[i],N=face([A,E,F,G],l,b);if(N&&win&&h>5){const len=Math.hypot(E[0]-A[0],E[1]-A[1]),nx=Math.max(1,Math.round(len/(o.wx||7))),ny=Math.max(1,Math.floor(h/(o.wy||8)));for(let j=0;j<nx;j++)for(let k=0;k<ny;k++){const u=(j+.5)/nx,p=P(A[0]+(E[0]-A[0])*u,A[1]+(E[1]-A[1])*u,z+h*(k+.55)/ny);g.fillStyle=ink(.18,.5,rnd()<.55?1:.15);g.fillRect(p[0]-(o.ww||1.5)/2,p[1]-(o.wh||2.4)/2,o.ww||1.5,o.wh||2.4);}}}
  const e=1.3,R=[q(-W-e,-D-e,h),q(W+e,-D-e,h),q(W+e,D+e,h),q(-W-e,D+e,h)];if(kind==='flat'||!r){face(R,o.tl||t*1.2,o.fb??.55);return;}
  if(kind==='pyr'){const T=q(0,0,h+r);for(const i of[2,3,1,0])face([R[i],R[(i+1)%4],T],t,tb);return;}
  const cut=kind==='hip'?Math.min(W,D)*.8:0,T0=q(-W-e+cut,0,h+r),T1=q(W+e-cut,0,h+r);face([R[2],R[3],T0,T1],t,tb);kind==='hip'?face([R[3],R[0],T0],t,tb):face([hi[3],hi[0],T0],l,b);kind==='hip'?face([R[1],R[2],T1],t,tb):face([hi[1],hi[2],T1],l,b);face([R[0],R[1],T1,T0],t,tb);};
 const house=(x,y,w,d,h,r,o={})=>put(y,()=>block(x,y,w,d,h,r,o));
 // round things: a drum with an optional cone, dome or battlement
 const drum=(x,y,r,h,o={})=>{const z=o.z??gz(x,y),l=o.l??.84,b=o.b??.55,[X,Y]=P(x,y,z),T=Y-h*CE,q=g.createLinearGradient(X-r,0,X+r,0);q.addColorStop(0,ink(l*.52,b));q.addColorStop(.62,ink(l*.98,b));q.addColorStop(1,ink(l*.80,b));g.fillStyle=q;g.beginPath();g.ellipse(X,Y,r,r*SE,0,0,Math.PI);g.lineTo(X-r,T);g.ellipse(X,T,r,r*SE,0,Math.PI,0,true);g.closePath();g.fill();
  const t=o.t??.5,tb=o.tb??.55,s=g.createLinearGradient(X-r,0,X+r,0);s.addColorStop(0,ink(t*.55,tb));s.addColorStop(.6,ink(t*1.25,tb));s.addColorStop(1,ink(t*.95,tb));g.fillStyle=s;g.beginPath();
  if(o.cone){g.ellipse(X,T,r*1.1,r*1.1*SE,0,0,Math.PI);g.lineTo(X,T-o.cone*CE);g.closePath();g.fill();}else if(o.dome){const k=o.dome;g.ellipse(X,T,r,r*SE,0,0,Math.PI);g.bezierCurveTo(X-r,T-r*k*.8,X-r*.5,T-r*k,X,T-r*k*1.04);g.bezierCurveTo(X+r*.5,T-r*k,X+r,T-r*k*.8,X+r,T);g.fill();if(r>5){g.fillStyle=ink(l,b);g.fillRect(X-1.6,T-r*k*1.04-5,3.2,6);}poly([[X,T-r*k-4],[X,T-r*k-9]],ink(.3,.5),1.2);}
  else{g.ellipse(X,T,r,r*SE,0,0,7);g.fillStyle=ink(o.top??.62,b);g.fill();if(o.cren)for(let i=0;i<10;i++){const a=i/10*6.283;g.fillStyle=ink(l*(.7+.3*Math.cos(a)),b);g.fillRect(X+Math.cos(a)*r-1.3,T+Math.sin(a)*r*SE-3.4,2.6,3.6);}}};
 const round=(x,y,r,h,o)=>put(y,()=>drum(x,y,r,h,o));
 // square towers: spire, baroque hood, pyramid or plain
 const tower=(x,y,w,h,cap,k=0,o={})=>put(y-(o.f??0),()=>{const z=o.z??gz(x,y);block(x,y,w,w,h,cap==='pyr'||cap==='spire'?k:0,{a:.35,wx:w/2,wy:14,wh:4,kind:cap==='pyr'||cap==='spire'?'pyr':'flat',t:.46,tb:.6,z,...o});const[X,Y]=P(x,y,z+h);
  if(cap==='hood'){const r=w*.62;g.fillStyle=ink(.36,.45);g.beginPath();g.moveTo(X-r,Y);g.bezierCurveTo(X-r,Y-k*.36,X-r*.42,Y-k*.32,X-r*.34,Y-k*.5);g.lineTo(X+r*.34,Y-k*.5);g.bezierCurveTo(X+r*.42,Y-k*.32,X+r,Y-k*.36,X+r,Y);g.ellipse(X,Y,r,r*.5,0,0,Math.PI);g.fill();g.fillStyle=ink(.62,.5);g.beginPath();g.moveTo(X+r*.1,Y+r*.4);g.bezierCurveTo(X+r*.9,Y,X+r*.9,Y-k*.34,X+r*.3,Y-k*.42);g.lineTo(X+r*.1,Y-k*.4);g.fill();g.fillStyle=ink(.7,.5);g.fillRect(X-r*.3,Y-k*.62,r*.6,k*.14);poly([[X-r*.42,Y-k*.60],[X,Y-k],[X+r*.42,Y-k*.60]],ink(.4,.45));}
  if(cap==='spire'||cap==='pyr'||cap==='hood')poly([[X,Y-k*(cap==='hood'?1:CE)],[X,Y-k*(cap==='hood'?1:CE)-5]],ink(.3,.5),1.1);if(cap==='cren')for(const[i,j]of[[-1,-1],[0,-1],[1,-1],[1,0],[-1,0],[1,1],[-1,1],[0,1]]){const c=Math.cos(.35),s=Math.sin(.35),u=i*w*.42,v=j*w*.42,q=P(x+u*c-v*s,y+u*s+v*c,z+h);g.fillStyle=ink(.74-.1*j,o.b??.58);g.fillRect(q[0]-1.5,q[1]-3.6,3,4);}});
 const blob=(x,y,r,l,b=.12)=>{g.fillStyle=ink(l,b);g.beginPath();g.arc(x,y,r,0,7);g.fill();};
 const tree=(x,y,r=4,l=.34,b=.06)=>put(y,()=>{const[X,Y]=P(x,y,gz(x,y));g.fillStyle=ink(.1,.2,0,.32);g.beginPath();g.ellipse(X-r*.7,Y,r*1.1,r*.5,0,0,7);g.fill();blob(X,Y-r*.8,r,l*.72,b);blob(X+r*.25,Y-r*1.05,r*.66,l*1.12,b);});
 const fir=(x,y,h=13,l=.27)=>put(y,()=>{const[X,Y]=P(x,y,gz(x,y));g.fillStyle=ink(.1,.2,0,.32);g.beginPath();g.ellipse(X-h*.16,Y,h*.26,h*.1,0,0,7);g.fill();poly([[X-h*.26,Y],[X,Y-h],[X+h*.26,Y]],ink(l*.75,.05));poly([[X+h*.02,Y],[X,Y-h],[X+h*.26,Y]],ink(l*1.35,.08));});
 const poplar=(x,y,h=20)=>put(y,()=>{const[X,Y]=P(x,y,gz(x,y));g.fillStyle=ink(.24,.06);g.beginPath();g.ellipse(X,Y-h*.5,h*.13,h*.5,0,0,7);g.fill();g.fillStyle=ink(.42,.08);g.beginPath();g.ellipse(X+h*.04,Y-h*.52,h*.06,h*.4,0,0,7);g.fill();});
 const palm=(x,y,h=13)=>put(y,()=>{const[X,Y]=P(x,y,gz(x,y));poly([[X,Y],[X+1,Y-h]],ink(.34,.6),1.4);for(let i=0;i<7;i++){const a=i/7*6.28;poly([[X+1,Y-h],[X+1+Math.cos(a)*h*.36,Y-h+Math.sin(a)*h*.18+1]],ink(.36+.14*Math.cos(a),.1),1.5);}});
 // ground: a pad in plan with a quay, streets of houses that leave room for what is named in keep
 const pad=(p,l=.56,b=.38,q=0,a=.9)=>put(9e3,()=>{const s=(k)=>{g.beginPath();const m=p.length,M=(i,j)=>[(p[i%m][0]+p[j%m][0])/2,(p[i%m][1]+p[j%m][1])/2];const o=M(0,1);g.moveTo(...P(o[0],o[1],k));for(let i=1;i<=m;i++){const e=M(i,i+1);g.quadraticCurveTo(...P(p[i%m][0],p[i%m][1],k),...P(e[0],e[1],k));}g.closePath();};if(q){g.fillStyle=ink(l*.62,.6);for(let k=0;k<q;k++){s(-k);g.fill();}}g.fillStyle=ink(l,b,0,a);s(0);g.fill();});
 const town=(x0,x1,y0,y1,o={})=>{const{a=.18,s=19,h=9,den=.9,l=.84,b=.6,tb=.92,t=.56,edge=1}=o,c=Math.cos(a),k=Math.sin(a),X=(x0+x1)/2,Y=(y0+y1)/2,R=(x1-x0)/2,S=(y1-y0)/2;for(let v=-S*1.6;v<S*1.6;v+=s*1.25)for(let u=-R*1.3;u<R*1.3;u+=s*.92){const x=X+u*c-v*k+(rnd()-.5)*4,y=Y+u*k+v*c+(rnd()-.5)*4,e=((x-X)/R)**2+((y-Y)/S)**2;const z=rnd();if(e>1||z>den*(edge?1.25-e*.7:1)||keep.some(q=>Math.abs(x-q[0])<q[2]&&Math.abs(y-q[1])<q[3]))continue;const w=s*(.62+rnd()*.34),d=s*(.50+rnd()*.24),tn=rnd()<.28;
   house(x,y,tn?d:w,tn?w:d,h*(.7+rnd()*.6),4.5+rnd()*2.5,{a:a+(tn?1.571:0),l:l*(.88+rnd()*.24),b,tb,t:t*(.86+rnd()*.3),kind:rnd()<.3?'hip':'gable'});}};
 const grove=(k,x0,x1,y0,y1,f=tree,r=4)=>{for(let i=0;i<k;i++)f(x0+rnd()*(x1-x0),y0+rnd()*(y1-y0),r*(.75+rnd()*.5));};
 // rising ground, painted in strips from the back; cliff: bare rock where it is steep
 const land=(x0,x1,y0,y1,l=.42,b=.1,cliff=0)=>{const N=46,K=120,G=(x,y)=>gz(x,y);for(let j=N;j>0;j--){const y=y0+(y1-y0)*j/N,y2=y0+(y1-y0)*(j-1)/N;put(y2+.01,()=>{for(let i=0;i<K;i++){const xa=x0+(x1-x0)*i/K,xb=x0+(x1-x0)*(i+1)/K,xm=(xa+xb)/2,ym=(y+y2)/2,z=[G(xa,y),G(xb,y),G(xb,y2),G(xa,y2)],zm=Math.max(...z);if(zm<.4)continue;
   const sx=(G(xm+5,ym)-G(xm-5,ym))/10,sy=(G(xm,ym+5)-G(xm,ym-5))/10,k=1/Math.hypot(sx,sy,1),L=lit(-sx*k,-sy*k,k),st=Math.min(1,Math.hypot(sx,sy)*cliff)*(.85+.15*Math.sin(xm*.09+ym*.05)),e=Math.min(1,zm/5,(xm-x0)/16+.05,(x1-xm)/16+.05,(y1-ym)/20+.05);
   poly([P(xa,y,z[0]),P(xb+(e>.98?.7:0),y,z[1]),P(xb+(e>.98?.7:0),y2-(e>.98?.9:0),z[2]),P(xa,y2-(e>.98?.9:0),z[3])],ink((l+(.62-l)*st)*L*(.98+.03*Math.sin(xm*.12+Math.sin(ym*.05)*3)),b+(.6-b)*st,0,e));}});}};
 const bump=(x,y,cx,cy,rx,ry,h,p=1)=>{const d=((x-cx)/rx)**2+((y-cy)/ry)**2;return d>=1?0:h*Math.pow(1-d,p);};
 const road=(p,w=2.2,l=.8,b=.6)=>put(p[0][1]+500,()=>poly(p.map(([x,y])=>P(x,y,gz(x,y))),ink(l,b,0,.85),w));
 const boat=(x,y,k=1,m=1)=>put(y,()=>{const[X,Y]=P(x,y,0);g.fillStyle=ink(.12,.6);g.beginPath();g.ellipse(X,Y,9*k,2.6*k,0,0,7);g.fill();for(let i=0;i<m;i++){const u=X+(m===1?0:(i-.5)*7*k);poly([[u,Y],[u,Y-19*k]],ink(.2,.6),1.1);poly([[u-4*k,Y-14*k],[u+4*k,Y-14*k]],ink(.2,.6),.9);poly([[u-5*k,Y-8*k],[u+5*k,Y-8*k]],ink(.2,.6),.9);}});
 const sail=(x,y,k=1)=>put(y,()=>{const[X,Y]=P(x,y,0);g.fillStyle=ink(.25,.7);g.beginPath();g.ellipse(X,Y,6*k,2*k,0,0,7);g.fill();poly([[X,Y-1],[X,Y-15*k],[X+7*k,Y-3]],ink(.95,.5));});
 // a stone bridge from the bank toward the viewer
 const bridge=(x0,y0,x1,y1,w,N,l=.8,b=.55,wood=0)=>put(-5,()=>{const L=Math.hypot(x1-x0,y1-y0),nx=-(y1-y0)/L*w/2,ny=(x1-x0)/L*w/2,z=9;for(let i=1;i<N;i++){const u=i/N,x=x0+(x1-x0)*u,y=y0+(y1-y0)*u,wd=wood&&u<wood;for(const s of[-1,1]){const q=P(x+nx*s,y+ny*s,0),t=P(x+nx*s,y+ny*s,z);poly([q,t],ink(wd?.25:.42,.6),wd?2:6);}}
  const p=(u,s,k)=>P(x0+(x1-x0)*u+nx*s,y0+(y1-y0)*u+ny*s,k);poly([p(0,-1,z),p(1,-1,z),p(1,-1,z-4),p(0,-1,z-4)],ink(l*.55,b));poly([p(0,1,z),p(1,1,z),p(1,1,z-4),p(0,1,z-4)],ink(l*.45,b));poly([p(0,-1,z),p(1,-1,z),p(1,1,z),p(0,1,z)],ink(l,b));poly([p(0,-1,z+1.4),p(1,-1,z+1.4)],ink(l*1.15,b),1.4);poly([p(0,1,z+1.4),p(1,1,z+1.4)],ink(l*.8,b),1.4);});
 const std=(l=.54,b=.32)=>pad([[-205,34],[-150,2],[-40,-5],[70,0],[160,3],[210,40],[170,120],[60,158],[-80,160],[-180,112]],l,b,4);
 // 0 Roecken: church, parsonage and a street of farms
 cell(()=>{pad([[-190,40],[-90,8],[60,6],[190,34],[170,100],[30,120],[-150,104]],.50,.2,0,.8);road([[-190,30],[-70,38],[40,34],[190,56]],3.4);keep=[[-20,72,46,26],[60,74,22,18]];house(-14,72,44,20,15,14,{a:.12,wx:12,wh:5});tower(-44,68,18,32,'pyr',15,{tb:.92,f:4});house(56,76,30,19,13,8,{kind:'hip',a:.12});town(-170,170,10,64,{s:24,den:.55,h:9,edge:0});grove(26,-170,170,44,118,tree,6);});
 // 1 Naumburg: the cathedral before 1884, its south-west tower still a stump
 cell(()=>{std();keep=[[-6,70,66,30]];const a=.10;house(-8,70,86,24,25,17,{a,wx:11,wh:9,wy:26});house(40,75,22,17,24,12,{a,wx:7,wh:12,wy:26,kind:'hip'});house(2,69,18,42,22,14,{a:a+0,wx:9,wh:7,wy:24});tower(-52,78,17,80,'pyr',11,{tb:.7});tower(-49,54,17,42,'pyr',8,{tb:.7});tower(22,86,15,60,'hood',30);tower(25,62,15,60,'hood',30);house(-20,38,46,10,10,5,{a});town(-196,196,8,150,{s:19,den:.95});grove(16,-190,190,0,150,tree,4);});
 // 2 Naumburg: St Wenceslas on the market
 cell(()=>{std();keep=[[-34,84,30,24],[26,62,34,22]];house(-28,84,42,26,27,19,{a:.12,wx:9,wh:11,wy:28});tower(-60,82,18,84,'hood',38);house(32,92,34,18,19,13,{a:.12});town(-196,196,8,152,{s:18,den:1});grove(12,-196,196,0,150,tree,4);});
 // 3 Schulpforta: abbey church, cloister and school inside the wall
 cell(()=>{pad([[-190,40],[-110,8],[90,4],[190,36],[170,118],[20,140],[-150,120]],.48,.16,0,.85);put(8e3,()=>poly([[-140,18],[128,12],[146,108],[-126,122],[-140,18]].map(q=>P(...q,0)),ink(.72,.55),2.6));house(-6,86,96,22,26,22,{a:.05,wx:10,wh:11,wy:28});house(8,86,20,44,24,18,{a:.05,win:0});tower(12,86,5,46,'pyr',14,{win:0,f:20});house(-26,38,62,12,14,8,{a:.05});house(-62,56,12,38,14,8,{a:.05});house(16,56,12,34,14,8,{a:.05});house(82,60,46,15,15,9,{a:.05});house(-104,70,16,40,13,8,{a:.05});house(92,96,36,14,12,8,{a:.05});grove(34,-120,136,20,112,tree,5);grove(34,-190,190,112,138,tree,6);grove(12,-190,190,2,16,tree,5);});
 // 4 Bonn: the Minster, and the Drachenfels upstream
 cell(()=>{std();keep=[[-38,76,44,24]];const a=.10;house(-38,76,66,20,24,14,{a,wx:9,wh:9,wy:26});house(-30,76,18,40,22,12,{a,win:0});tower(-31,78,21,46,'spire',56,{tb:.55,f:6});[[-70,86],[-67,65],[2,89],[5,69]].forEach(([x,y])=>tower(x,y,11,46,'spire',24,{tb:.55}));town(-196,92,8,140,{s:18,den:.95});land(92,206,6,150,.34,.08,.5);tower(153,92,9,16,'flat',0);house(163,94,11,6,7,0,{kind:'flat'});grove(30,104,200,10,130,tree,5);},(x,y)=>bump(x,y,152,84,60,78,62,1.2));
 // 5 Leipzig: St Thomas and St Nicholas
 cell(()=>{std();keep=[[-76,64,38,26],[70,86,36,26],[0,84,26,18]];house(-72,64,58,26,24,34,{a:.10,wx:9,wh:12,wy:26});tower(-46,48,15,64,'hood',28);house(72,86,54,28,24,18,{a:.10,wx:9,wh:11,wy:26});tower(48,96,11,46,'spire',20);tower(51,74,11,46,'spire',20);tower(49,85,14,64,'hood',32,{f:14});house(0,102,54,15,18,13,{a:.10});town(-198,198,6,154,{s:17,den:1.05,h:11});grove(14,-200,200,-2,156,tree,4);});
 // 6 Basel: the Minster on the Pfalz above the Rhine
 cell(()=>{land(-200,205,1,160,.5,.3,1.2);keep=[[2,52,58,34]];const z=22,a=.06;put(9,()=>{poly([P(-34,8,0),P(56,12,0),P(56,12,z+2),P(-34,8,z+2)],ink(.62,.8));for(let i=0;i<6;i++)poly([P(-24+i*15,9,0),P(-24+i*15,9,z)],ink(.42,.8),2);});house(6,56,74,24,23,18,{a,z,l:.8,b:.96,t:.62,tb:.72,wx:10,wh:10,wy:25});house(12,56,18,44,22,15,{a,z,l:.8,b:.96,t:.62,tb:.72,win:0});house(46,58,20,18,20,12,{a,z,kind:'hip',l:.8,b:.96,t:.6,tb:.72,wx:6,wh:9});tower(-47,66,13,56,'spire',44,{z,l:.82,b:.98,t:.66,tb:.96});tower(-27,42,13,53,'spire',42,{z,l:.82,b:.98,t:.66,tb:.96});house(-10,24,30,10,9,5,{a,z});tree(22,20,5);tree(36,22,5);tree(46,24,5);town(-196,200,14,150,{s:18,den:1});boat(120,-26,.8,0);},(x,y)=>22*Math.min(1,Math.max(0,(y-3)/16))*Math.min(1,Math.max(0,(200-Math.abs(x))/40)));
 // 7 Basel: the old Rhine bridge, part timber, part stone, with its chapel
 cell(()=>{std(.56,.4);town(-198,198,8,150,{s:18,den:1});bridge(-20,4,44,-128,13,8,.80,.6,.5);put(-60,()=>{block(14,-62,11,9,15,11,{a:-1.1,z:9,l:.9,b:.8,kind:'pyr',t:.6});});tower(-60,96,13,44,'spire',26);house(-42,96,30,16,17,11,{a:.1});tower(92,80,14,40,'pyr',18,{b:.95,tb:.95});boat(-100,-40,.9,0);boat(116,-54,.9,0);},);
 // 8 Basel: the Spalentor and the old town wall, by his rooms on the Schuetzengraben
 cell(()=>{std(.52,.3);keep=[[0,40,42,24]];const wl=(x0,y0,x1,y1)=>put(Math.min(y0,y1)+4,()=>{poly([P(x0,y0,0),P(x1,y1,0),P(x1,y1,13),P(x0,y0,13)],ink(.6,.66));poly([P(x0,y0,13),P(x1,y1,13),P(x1,y1+5,13),P(x0,y0+5,13)],ink(.82,.66));});wl(-190,52,-24,40);wl(24,40,190,58);tower(-128,46,15,28,'pyr',12,{b:.7,f:6});tower(118,50,15,28,'pyr',12,{b:.7,f:6});
  put(38,()=>{block(0,42,30,24,62,34,{a:.04,kind:'pyr',l:.88,b:.72,t:.7,tb:.96,wx:10,wy:16,wh:4});const[X,Y]=P(0,30,0);g.fillStyle=ink(.08,.5);g.beginPath();g.moveTo(X-5,Y);g.lineTo(X-5,Y-11);g.arc(X,Y-11,5,Math.PI,0);g.lineTo(X+5,Y);g.fill();drum(-20,36,9,46,{cren:1,b:.7});drum(20,36,9,46,{cren:1,b:.7});});town(-196,196,62,158,{s:18,den:1});town(-190,190,0,34,{s:20,den:.5});grove(26,-190,190,2,36,tree,5);});
 // 9 Tribschen: the Wagners' house on its headland
 cell(()=>{pad([[-150,110],[-130,40],[-90,-10],[-30,-46],[40,-48],[100,-14],[140,44],[150,112],[0,140]],.44,.06,3,1);house(0,34,50,25,24,14,{a:.08,kind:'hip',l:.98,b:.5,t:.5,wx:7,wy:8});house(76,62,26,16,11,8,{a:.3});house(-84,70,24,15,10,8,{a:-.2});[[-40,46],[-46,34],[-40,20],[40,50],[48,38],[44,22]].forEach(([x,y],i)=>poplar(x,y,30-(i%3)*3));road([[0,18],[-14,-6],[-60,10],[-96,60]],2.4);grove(38,-140,-56,10,120,tree,6);grove(38,60,146,10,120,tree,6);grove(10,-60,70,-40,-20,tree,5);sail(-150,-40,1);sail(170,-26,.8);});
 // 10 Vesuvius over the bay, and Sorrento on its cliff
 cell(()=>{land(-200,190,20,250,.40,.60,.5);put(19,()=>{const T=(a,r)=>{const x=-18+Math.cos(a)*r*150,y=125+Math.sin(a)*r*125;return P(x,y,gz(x,y));};for(let i=0;i<13;i++){const a=3.35+i*.225,m=[];for(let k=0;k<9;k++)m.push(T(a+Math.sin(k*1.3+i*2)*.035,.07+k*.075+(i%3)*.01*k));poly(m,ink(i<6?.16:.26,.6,0,.55),1.5);const h=m.map(([x,y])=>[x+2,y-.6]);poly(h,ink(i<6?.34:.62,.62,0,.45),1.2);}
   const[X,Y]=P(-18,125,gz(-18,125));g.fillStyle=ink(.10,.6);g.beginPath();g.ellipse(X,Y-1,8,2.6,0,0,7);g.fill();poly([[X-8,Y-1],[X-3,Y+2],[X+4,Y+2],[X+8,Y-1]],ink(.66,.6),1.2);
   for(let i=0;i<11;i++){const u=i/10,x=X+2+u*u*74,y=Y-5-Math.pow(u,.62)*24,r=4+u*12,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,ink(1,.5,0,.62-u*.42));q.addColorStop(1,ink(1,.5,0,0));g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill();}});town(-190,40,8,34,{s:15,den:.7,h:7,l:.95});
  put(-1,()=>{poly([P(84,4,0),P(204,14,0),P(204,14,24),P(150,-6,24),P(84,4,24)],ink(.5,.66));poly([P(84,-20,0),P(150,-34,0),P(150,-34,22),P(84,-20,22)],ink(.46,.66));poly([P(150,-34,0),P(204,-10,0),P(204,-10,22),P(150,-34,22)],ink(.66,.66));poly([P(84,-20,22),P(150,-34,22),P(204,-10,22),P(204,40,22),P(96,40,22)],ink(.62,.3));[[104,22],[126,26],[148,24],[172,26],[112,4],[136,2],[160,4],[182,10],[146,-14]].forEach(([x,y])=>block(x,y,16,11,10,3,{z:22,a:.1,l:1,t:.7,kind:'hip'}));});sail(-60,-40,.9);sail(20,-54,1);},(x,y)=>{const d=Math.hypot((x+18)/150,(y-125)/125);return d>=1?0:84*Math.pow(1-d,2.2)+24*(1-d)-(d<.055?4:0);});
 // 11 Rosenlaui and the Oberland: a mountain inn, chalets, firs
 cell(()=>{pad([[-180,50],[-100,8],[60,4],[180,30],[170,110],[0,136],[-150,120]],.56,.06,0,.9);house(0,54,66,22,26,12,{a:.08,l:.9,b:.62,t:.5,tb:.8,wx:7,wy:8.5});house(-2,50,18,28,30,10,{a:.08,l:.92,b:.62,t:.5,tb:.8,wx:7,wy:8.5});[[-74,42,.3],[-104,76,-.2],[70,34,-.2],[96,74,.25],[40,96,.1],[-46,100,.2]].forEach(([x,y,a])=>house(x,y,22,18,9,8,{a,l:.62,b:.92,t:.46,tb:.8}));road([[-180,34],[-90,22],[0,30],[90,16],[180,40]],3);grove(60,-190,190,98,150,fir,20);grove(26,-190,-110,10,110,fir,20);grove(26,112,190,10,110,fir,20);});
 // 12 St Moritz: the old church beside its leaning tower
 cell(()=>{land(-200,200,2,170,.52,.08);keep=[[-20,62,46,22]];house(4,62,42,20,21,14,{a:.08,l:.95,wx:9,wh:7,wy:22});put(54,()=>{const z=gz(-34,58);g.save();const[X,Y]=P(-34,58,z);g.translate(X,Y);g.rotate(-.096);g.translate(-X,-Y);block(-34,58,17,17,58,20,{a:.3,z,kind:'pyr',l:.98,b:.52,t:.46,tb:.6,wx:8,wy:15,wh:4.5});g.restore();});house(74,78,60,20,26,10,{a:.06,l:.96,kind:'hip',wx:7,wy:8});town(-160,170,14,140,{s:21,den:.62,l:.98,t:.5,tb:.62});grove(40,-196,196,120,166,fir,17);grove(14,-196,-140,10,120,fir,16);},(x,y)=>Math.max(0,(y-8)*.20)*Math.min(1,(205-Math.abs(x))/60));
 // 13 Venice: St Mark's, the campanile and the palace; the Salute across the mouth of the canal
 cell(()=>{pad([[-205,60],[-150,6],[-60,-6],[62,-4],[76,40],[96,110],[40,158],[-120,156],[-200,120]],.70,.55,3,1);pad([[96,30],[120,-22],[168,-30],[208,10],[208,110],[140,130],[110,80]],.70,.55,3,1);keep=[[-14,40,62,44],[148,8,30,26]];
  house(28,26,42,34,17,0,{a:0,kind:'flat',l:1,b:.72,tl:.72,wx:5,wy:9,wh:4});house(28,26,24,18,17.5,0,{a:0,kind:'flat',tl:.4,sh:0,win:0});house(22,66,44,28,17,0,{a:0,kind:'flat',l:.94,tl:.7,wx:8,wh:7,wy:18});[[8,66,6],[22,66,8],[36,66,6],[22,76,6],[22,55,6]].forEach(([x,y,r])=>put(y-20,()=>drum(x,y,r,3,{z:17,dome:1.35,t:.74,tb:.5})));house(-62,44,9,62,13,5,{a:0,l:.95});house(-30,82,66,9,13,5,{a:0,l:.95});tower(-12,40,12,74,'spire',24,{b:.95,l:.82,t:.6,tb:.55,a:0,wy:80,f:4});
  put(6,()=>{block(150,14,34,30,14,0,{a:0,kind:'flat',l:1,tl:.8,sh:1,wx:9,wh:7,wy:15});drum(146,14,14,13,{z:14,l:1,dome:1.25,t:.72,tb:.5});});put(20,()=>drum(168,26,8,9,{z:14,l:1,dome:1.3,t:.7,tb:.5}));town(-200,92,10,154,{s:16,den:1.05,h:11,b:.75});town(112,206,34,124,{s:16,den:1,h:10,b:.75});[[-110,-34],[-50,-50],[40,-40],[96,-52]].forEach(([x,y],i)=>i%2?sail(x,y,.9):boat(x,y,.8,0));});
 // 14 Genoa: the Lanterna on its rock, the harbour and the amphitheatre of houses
 cell(()=>{land(-205,205,40,190,.5,.25);pad([[-205,54],[-120,36],[0,44],[120,34],[206,30],[206,80],[-200,90]],.66,.55,4,1);put(7,()=>{poly([P(-190,20,0),P(-60,-26,0),P(-54,-14,0),P(-60,-26,7),P(-190,20,7)],ink(.5,.55));poly([P(-190,20,7),P(-60,-26,7),P(-52,-14,7),P(-186,34,7)],ink(.74,.55));});
  put(-20,()=>{const z=0;poly([P(-100,-20,0),P(-70,-40,0),P(-30,-34,0),P(-16,-10,0),P(-26,-12,14),P(-50,-26,17),P(-84,-14,14)],ink(.42,.6));poly([P(-84,-14,14),P(-50,-26,17),P(-26,-12,14),P(-40,8,14),P(-76,8,14)],ink(.62,.5));block(-54,-6,20,20,44,0,{z:14,a:.25,kind:'flat',l:.92,wx:10,wy:18,wh:4});block(-54,-6,24,24,3,0,{z:58,a:.25,kind:'flat',win:0,sh:0});block(-54,-6,13,13,32,0,{z:61,a:.25,kind:'flat',l:.96,sh:0,wx:7,wy:16});block(-54,-6,17,17,3,0,{z:93,a:.25,kind:'flat',win:0,sh:0});const[X,Y]=P(-54,-6,97);g.fillStyle=ink(1,.6,1);g.fillRect(X-3.5,Y-8,7,8);g.fillStyle=ink(.4,.5);g.beginPath();g.arc(X,Y-8,4.6,Math.PI,0);g.fill();});
  town(-200,204,44,186,{s:16,den:1.1,h:13,l:.95,b:.72,edge:0});[[20,14],[52,4],[88,16],[122,2],[158,12],[70,-26],[140,-34],[10,-40]].forEach(([x,y],i)=>boat(x,y,.95,2));},(x,y)=>Math.max(0,(y-56)*.34));
 // 15 Genoa: houses climbing to the domes of Carignano
 cell(()=>{land(-200,200,2,190,.5,.3,.3);pad([[-200,40],[-120,4],[60,-4],[190,16],[200,50],[-190,60]],.66,.55,4,1);keep=[[0,104,34,26]];const z=gz(0,104);put(80,()=>{block(0,104,44,36,20,0,{z,a:.1,kind:'flat',l:1,b:.5,tl:.86,wx:9,wh:8,wy:21});[[-16,116],[18,118],[-14,92],[20,94]].forEach(([x,y],i)=>i<2&&(block(x,y,8,8,18,6,{z:z+20,kind:'pyr',sh:0,l:1,t:.6,tb:.5})));drum(1,105,12,12,{z:z+20,l:1,dome:1.3,t:.7,tb:.5});[[-18,90],[19,92]].forEach(([x,y])=>block(x,y,8,8,20,7,{z:z+18,kind:'pyr',sh:0,l:1,t:.6,tb:.5}));});town(-196,196,6,180,{s:15.5,den:1.15,h:14,l:.95,b:.74});[[-120,-34],[60,-40],[120,-26]].forEach(([x,y])=>boat(x,y,.95,2));grove(12,-196,196,140,186,tree,4);},(x,y)=>bump(x,y,0,120,205,125,56,1.1));
 // 16 Rapallo: the castle in the water and the headland toward Portofino
 cell(()=>{land(40,206,-30,190,.40,.08,.5);pad([[-205,60],[-150,24],[-60,30],[40,20],[90,40],[80,110],[-60,140],[-190,120]],.64,.5,3,1);town(-196,70,34,140,{s:17,den:1,l:.97,b:.78,h:11});tower(-110,80,11,46,'hood',18);put(-6,()=>{poly([P(-84,22,0),P(-56,4,0),P(-50,8,0),P(-50,8,5),P(-78,28,5)],ink(.62,.55));poly([P(-84,24,5),P(-56,2,5),P(-48,8,5),P(-76,30,5)],ink(.8,.55));block(-34,-4,40,34,5,0,{z:0,a:.2,kind:'flat',win:0,l:.6});block(-34,-4,31,26,23,0,{z:5,a:.2,kind:'flat',l:.84,wx:9,wy:12});});tower(-42,4,12,38,'cren',0,{f:18,b:.6});grove(64,70,200,-10,160,tree,6);house(146,70,18,12,9,5,{a:.3,l:1});house(112,24,16,11,9,5,{a:-.2,l:1});sail(10,-40,1);sail(-120,-30,.8);},(x,y)=>bump(x,y,146,86,92,120,50,1));
 // 17 Tautenburg: a clearing in the forest
 cell(()=>{pad([[-190,40],[-90,6],[70,2],[190,34],[180,130],[0,150],[-170,130]],.52,.06,0,.9);keep=[[-6,62,40,20]];house(6,62,38,18,14,12,{a:.1,wx:11,wh:6});tower(-20,60,14,34,'hood',22);town(-130,130,22,104,{s:23,den:.62,h:8});road([[-190,30],[-60,34],[60,28],[190,44]],2.8);grove(110,-200,200,96,170,fir,19);grove(40,-200,-120,6,110,fir,18);grove(40,124,200,6,110,fir,18);});
 // 18 Nice: the castle hill, the old town at its foot, palms along the bay
 cell(()=>{pad([[-205,60],[-180,24],[-90,14],[0,2],[60,-10],[150,-6],[206,30],[200,130],[0,160],[-190,140]],.70,.5,2,1);land(10,170,-16,140,.40,.08,.55);keep=[[88,50,86,74]];town(-200,40,28,154,{s:16,den:1.05,l:1,b:.76,h:11});town(140,206,20,140,{s:16,den:1,l:1,b:.76,h:11});tower(-28,70,10,40,'hood',14);put(50,()=>drum(-46,66,9,16,{dome:1.2,t:.62,tb:.95,l:1}));put(-2,()=>drum(22,4,11,22,{cren:1,b:.6}));grove(76,24,156,-6,128,tree,5.5);house(92,66,20,9,8,0,{kind:'flat',win:0});road([[-196,24],[-90,10],[-6,0]],3.4,.95,.55);for(let i=0;i<10;i++)palm(-186+i*20,18-i*1.6,14);[[-120,-24],[-60,-44],[40,-46]].forEach(([x,y])=>sail(x,y,.9));},(x,y)=>bump(x,y,88,54,78,72,54,.8));
 // 19 Eze on its rock, with the path up from the sea
 cell(()=>{pad([[-150,20],[-60,-8],[70,-8],[150,16],[140,60],[-140,60]],.5,.2,0,.8);land(-160,160,-6,210,.40,.12,.9);const ring=(R,k,s)=>{for(let i=0;i<k;i++){const a=i/k*6.283+s,x=4+Math.cos(a)*R,y=96+Math.sin(a)*R*.92;house(x,y,14,10,10+rnd()*5,4,{a:a+1.57,l:.96,b:.76});}};ring(39,17,.1);ring(24,10,.4);tower(-14,92,9,28,'hood',12,{f:-3});house(6,98,14,12,14,0,{kind:'flat',b:.6,l:.8});house(18,104,8,14,9,0,{kind:'flat',b:.6,l:.7});put(-7,()=>poly([[-60,2],[-20,8],[-54,24],[-8,28],[-44,42],[4,44],[-26,56],[14,60]].map(([x,y])=>P(x,y,gz(x,y)+1)),ink(.95,.6),2.2));grove(44,-150,150,-2,60,tree,4.5);house(-96,14,16,11,9,4,{a:.2,l:1});house(-70,8,14,10,9,4,{a:0,l:1});sail(-120,-34,.9);sail(90,-40,1);},(x,y)=>{const d=Math.hypot((x-4)/140,(y-96)/108);return d>=1?0:Math.min(92,150*Math.pow(1-d,1.35));});
 // 20 Sils-Maria: the church, and the white house where he took a room each summer
 cell(()=>{pad([[-196,46],[-120,8],[40,0],[180,18],[196,80],[110,140],[-120,140]],.60,.06,0,.92);keep=[[-46,52,34,20],[52,58,30,22]];house(-38,54,34,18,19,13,{a:.1,l:1,t:.5,tb:.6,wx:9,wh:6,wy:20});tower(-60,50,11,42,'spire',36,{l:1,b:.5,t:.46,tb:.55,f:4});house(52,58,38,24,24,12,{a:.08,l:1.05,b:.5,t:.5,tb:.66,wx:7,wy:8});house(48,50,13,14,27,7,{a:1.65,l:1.05,b:.5,t:.5,tb:.66,wx:7,wy:9});town(-160,160,14,120,{s:25,den:.5,l:1.02,b:.5,t:.5,tb:.62,h:12});road([[-196,34],[-80,28],[10,34],[90,26],[196,56]],2.8);grove(56,-200,200,118,160,fir,20);grove(12,20,110,72,104,fir,20);grove(12,-200,-150,20,110,fir,18);});
 // 21 the stone by the lake near Surlej
 cell(()=>{pad([[-190,60],[-120,14],[-40,-10],[50,-12],[130,10],[196,54],[150,120],[-140,124]],.56,.08,2,.95);road([[-190,44],[-90,30],[-10,-1],[50,6],[190,44]],2.6);put(12,()=>{const q=p=>P(p[0],p[1],p[2]||0),A=[-10,34,104],b=[[-66,22],[-34,-2],[18,-8],[60,8],[78,40],[10,62]],m=[[-40,22,44],[6,10,58],[36,24,62]];poly([[-66,22],[-34,-2],[18,-8],[60,8],[10,62],[-90,40]].map(([x,y])=>P(x-24,y-4,0)),ink(.12,.2,0,.4));
  [[[b[0],b[1],m[0]],.40],[[b[1],m[1],A,m[0]],.54],[[b[0],m[0],A],.32],[[b[1],b[2],m[1]],.66],[[b[2],b[3],m[2],m[1]],.84],[[m[1],m[2],A],.92],[[b[3],b[4],m[2]],.62],[[b[4],A,m[2]],.72]].forEach(([p,l])=>poly(p.map(q),ink(l*.86,.48)));
  [[[6,10,58],[0,2,34],[-6,-4,12]],[[36,24,62],[40,14,34],[46,6,14]],[[-40,22,44],[-26,28,72]]].forEach(c=>poly(c.map(q),ink(.26,.5),1.3));});[[-88,8,6],[92,2,6],[106,14,4],[-104,20,4]].forEach(([x,y,r])=>put(y,()=>{const[X,Y]=P(x,y,0);blob(X,Y-r*.5,r,.46,.5);blob(X+r*.3,Y-r*.8,r*.6,.74,.5);}));grove(60,-196,196,62,140,fir,21);grove(8,-150,-80,22,50,fir,17);grove(8,90,160,22,50,fir,17);});
 // 22 the Chaste peninsula, reaching into the lake
 cell(()=>{pad([[60,120],[20,50],[-30,-8],[-90,-50],[-130,-74],[-100,-82],[-30,-60],[60,-20],[130,40],[190,110]],.52,.06,3,1);land(-120,180,-80,130,.44,.06,.6);road([[150,96],[90,38],[30,-4],[-40,-36],[-104,-70]],2);put(-72,()=>{const[X,Y]=P(-112,-72,2);poly([[X-14,Y+2],[X-4,Y-10],[X+8,Y-7],[X+15,Y+3]],ink(.72,.5));});for(let i=0;i<120;i++){const u=rnd(),x=-104+u*250+(rnd()-.5)*22,y=-66+u*u*60+u*92+(rnd()-.5)*44;fir(x,y,15+rnd()*8,.27);}grove(26,-200,200,112,150,fir,18);sail(-170,-20,.8);},(x,y)=>{const u=(x+104)/250,c=-66+u*u*60+u*92;return u<0||u>1.1?0:Math.max(0,16*(1-((y-c)/42)**2))*Math.min(1,u*5);});
 // 23 Turin: the bridge over the Po to the Gran Madre, the Capuchins on their hill, Superga behind
 cell(()=>{land(-205,205,20,240,.38,.06);pad([[-205,40],[-120,10],[10,0],[120,8],[205,40],[190,70],[-190,70]],.62,.5,3,1);bridge(-6,6,-54,-128,18,6,.92,.55);put(24,()=>{block(0,34,40,30,16,0,{a:-.05,kind:'flat',l:1.02,tl:.8,wx:6,wh:9,wy:17});drum(0,36,17,9,{z:16,l:1,dome:1.05,t:.72,tb:.5});block(-2,13,30,9,14,7,{a:-.05,l:1.05,t:.8,tb:.5,wx:5,wh:10,wy:15,z:0});});const z=gz(96,80);put(60,()=>{block(96,80,34,22,18,0,{z,a:.1,kind:'flat',l:1,wx:8,wy:9});drum(94,80,11,10,{z:z+18,l:1,dome:1.25,t:.66,tb:.5});});const s=gz(-104,176);put(150,()=>{block(-104,176,26,16,12,0,{z:s,a:0,kind:'flat',l:1,wx:7});drum(-104,176,9,11,{z:s+12,l:1,dome:1.3,t:.7,tb:.5});block(-120,176,5,5,20,5,{z:s,kind:'pyr',sh:0,l:1});block(-88,176,5,5,20,5,{z:s,kind:'pyr',sh:0,l:1});});keep=[[0,30,34,30]];town(-200,200,8,64,{s:18,den:.9,l:.95,h:12,b:.66});grove(120,-200,200,66,220,tree,6);for(let i=0;i<9;i++)house(-180+i*42+rnd()*14,84+rnd()*60,13,10,8,5,{a:rnd(),l:1});},(x,y)=>Math.max(bump(x,y,96,92,86,66,44,1),bump(x,y,-104,190,130,110,64,1),Math.max(0,(y-70)*.16)*Math.min(1,(205-Math.abs(x))/50)));
 // 24 Turin: the Mole Antonelliana over the straight streets
 cell(()=>{std(.62,.5);keep=[[-4,56,30,26],[-104,60,26,18]];put(38,()=>{const x=-4,y=56,a=.14;block(x,y,42,42,30,0,{a,kind:'flat',l:1,b:.56,tl:.8,wx:6,wh:10,wy:16});block(x,y-22,30,8,26,6,{a,l:1.05,t:.8,tb:.5,wx:5,wh:16,wy:27,sh:0});block(x,y,34,34,12,0,{a,z:30,kind:'flat',l:.96,sh:0,wx:5,wh:7,wy:13});
   const c=Math.cos(a),s=Math.sin(a),q=(u,v,k)=>P(x+u*c-v*s,y+u*s+v*c,k),R=t=>17*(1-Math.pow(t,1.9)*.80);for(let i=0;i<14;i++){const t0=i/14,t1=(i+1)/14,r0=R(t0),r1=R(t1),z0=42+48*t0,z1=42+48*t1;poly([q(-r0,-r0,z0),q(r0,-r0,z0),q(r1,-r1,z1),q(-r1,-r1,z1)],ink(.60+(i%2)*.05,.5));poly([q(r0,-r0,z0),q(r0,r0,z0),q(r1,r1,z1),q(r1,-r1,z1)],ink(.82+(i%2)*.05,.5));}
   block(x,y,9,9,9,0,{a,z:90,kind:'flat',l:1,sh:0,wx:4});block(x,y,6.5,6.5,9,0,{a,z:99,kind:'flat',l:1,sh:0,wx:4});poly([q(-3,-3,108),q(3,-3,108),q(0,0,142)],ink(.62,.5));poly([q(3,-3,108),q(3,3,108),q(0,0,142)],ink(.9,.5));});for(let v=0;v<8;v++)for(let u=0;u<11;u++){const X=-190+u*36,Y=14+v*19,x=X*Math.cos(.14)-Y*Math.sin(.14)+12,y=X*Math.sin(.14)+Y*Math.cos(.14);if(((x)/200)**2+((y-76)/84)**2>1||keep.some(k=>Math.abs(x-k[0])<k[2]+6&&Math.abs(y-k[1])<k[3]))continue;house(x,y,31,12,11+rnd()*4,5.5,{a:.14,l:.92+rnd()*.12,b:.66,t:.52+rnd()*.1});}tower(-104,64,10,46,'hood',20);house(-86,66,30,15,17,9,{a:.14});grove(14,-190,190,-4,8,tree,4.5);});
 // 25 the Schoenburg above the Saale, where the Germania was founded
 cell(()=>{land(-150,150,-6,190,.40,.1,.85);const z=gz(0,84);put(40,()=>{const w=[[-46,78],[-30,60],[24,56],[50,74],[40,100],[-20,108]];for(let i=0;i<3;i++){const a=w[i],b=w[i+1];poly([P(...a,z-8),P(...b,z-8),P(...b,z+13),P(...a,z+13)],ink(.6+.12*i,.6));}});put(41,()=>{block(26,84,26,18,15,0,{z,a:.2,kind:'flat',l:.8,wx:7});block(-26,86,22,16,11,9,{z,a:-.1,t:.5});});tower(-2,84,19,62,'cren',0,{z,b:.62,l:.92,f:30,wy:20});grove(120,-150,150,-2,170,tree,6);keep=[[0,84,60,60]];town(-196,-110,10,60,{s:20,den:.7});town(112,196,10,60,{s:20,den:.7});road([[-120,16],[-70,24],[-40,40],[-60,60]],2.2);},(x,y)=>{const d=Math.hypot(x/138,(y-84)/92);return d>=1?0:Math.min(50,78*Math.pow(1-d,1.05));});
 // 26 Saaleck and the Rudelsburg above the river at Koesen
 cell(()=>{land(-200,205,-4,190,.40,.1,.85);const z=gz(-104,80),w=gz(84,84);put(60,()=>{drum(-122,82,10,44,{z,cone:20,b:.6,t:.5});});put(58,()=>{drum(-88,80,10,48,{z,cren:1,b:.6});});put(56,()=>{poly([P(-134,66,z-6),P(-76,62,z-6),P(-76,62,z+8),P(-134,66,z+8)],ink(.62,.6));});put(50,()=>{block(84,86,60,26,14,0,{z:w,a:.08,kind:'flat',l:.82,b:.6,tl:.5,wx:8});block(62,90,22,16,22,10,{z:w,a:.08,t:.5});});tower(108,84,16,56,'cren',0,{z:w,f:44,b:.6,l:.92,wy:18});grove(130,-196,200,0,170,tree,6);keep=[[-104,80,56,50],[84,86,66,54]];town(-46,34,4,44,{s:18,den:1});},(x,y)=>Math.max(bump(x,y,-104,80,84,78,40,.75),bump(x,y,84,86,104,82,46,.75)));
 // 27 Nice: the old town and the shore where the boats are drawn up
 cell(()=>{pad([[-205,60],[-190,16],[-90,4],[40,8],[150,0],[206,30],[200,130],[0,160],[-190,140]],.72,.52,2,1);land(110,206,30,190,.40,.08,.4);keep=[[-30,74,20,18]];put(56,()=>{block(-30,76,28,22,16,0,{a:.1,kind:'flat',l:1,wx:9,wh:7,wy:17});drum(-30,76,10,9,{z:16,dome:1.2,t:.66,tb:.95,l:1});});tower(-6,82,9,48,'hood',16);tower(-104,70,9,36,'hood',13);town(-202,130,22,156,{s:15.5,den:1.15,l:1,b:.78,h:12});grove(36,116,204,50,170,tree,6);road([[-196,18],[-90,10],[40,14],[190,14]],3.4,.95,.55);[[-150,2],[-128,0],[-60,-3],[-36,-2],[60,-1],[84,-3]].forEach(([x,y])=>put(y,()=>{const[X,Y]=P(x,y,0);g.fillStyle=ink(.24,.8);g.beginPath();g.ellipse(X,Y,7,2.2,-.25,0,7);g.fill();}));for(let i=0;i<9;i++)palm(-180+i*42,15,13);sail(-90,-40,1);sail(30,-52,.9);sail(140,-36,.8);},(x,y)=>bump(x,y,180,110,80,90,40,1));
 return C;}
let gl,pr,U={},cv,ok=false,last=0,acc=0,raf=0,scale=1,slow=0;
const s={x:0,tx:0,vx:0,z:1,tz:1,cy:0,tcy:0,veil:1,tveil:0,year:1850,mx:0,my:0,tmx:0,tmy:0,t:40,heights:[],years:[],still:false,run:true,quiet:false,wind:0,up:0,mp:[0,0],sunAt:null,prof:null,extra:null};
const SP=.46;
// where each year's scene lies: cell on the sheet, across from the summit, height of its waterline above the base of the
// summits, size, whether it floats, and the parts of the cell that answer a tap
const A=.030,WORKS={1872:{c:0,x:-.09,y:A,s:.216,f:1,hit:[[90,80,420,394]]},1873:{c:1,x:-.10,y:A,s:.216,f:1,hit:[[90,60,424,390]]},1874:{c:2,x:-.10,y:A,s:.216,hit:[[40,220,470,390]]},1876:{c:3,x:-.095,y:A,s:.216,f:1,hit:[[60,220,490,390]]},
 1878:{c:4,x:-.10,y:A,s:.232,hit:[[140,40,450,390]]},1879:{c:5,x:-.10,y:A,s:.224,f:1,hit:[[60,100,490,395]]},1880:{c:6,x:-.11,y:.040,s:.248,hit:[[130,60,390,390]]},1881:{c:7,x:-.10,y:A,s:.200,hit:[[80,190,430,440]]},
 1882:{c:8,x:-.10,y:A,s:.224,hit:[[110,130,440,390]]},1883:{c:9,x:-.090,y:A,s:.234,hit:[[50,190,180,325],[182,165,318,300],[318,160,450,310],[0,300,512,396]]},1884:{c:10,x:-.115,y:.335,s:.160,hit:[[40,100,470,370]]},1885:{c:11,x:-.10,y:A,s:.224,f:1,hit:[[90,110,470,395]]},
 1886:{c:12,x:-.10,y:A,s:.216,f:1,hit:[[20,120,480,395]]},1887:{c:13,x:-.10,y:A,s:.232,hit:[[60,60,470,390]]},1888:{c:14,x:-.095,y:A,s:.224,f:1,hit:[[90,230,470,410]]},1889:{c:15,x:-.10,y:A,s:.216,hit:[[70,90,460,400]]}};
// Where he was. A whole number is the summer of a year and sits under its summit; a half is the winter that follows, in the
// valley. [drawing, across, width (negative: seen from the other side)], then the country: a = alpine summit, w = water
// (0 river, 1 lake, 2 sea), c = share of conifers, d = how thickly wooded. The dates follow the letters
const TOWNS={1850:[0,-.105,.34],1850.5:[1,.010,.31],1851.5:[2,.010,.31],1854:[1,-.025,.34],1855:[2,.010,.34],1856:[1,-.025,.34],1857:[2,.010,.34],1858:[1,-.025,.34],1859:[3,-.030,.34],1860:[25,-.029,.34],1861:[3,-.030,.34],1862:[26,-.023,.34],1863:[3,-.030,.34],1864:[2,.010,.34],1865:[4,-.009,.34],1866:[5,-.022,.34],1866.5:[26,.010,.31],1867:[2,.010,.34],1868:[1,-.025,.34],1869:[6,-.006,.34],1869.5:[9,.010,.31],1870:[7,-.026,.34],1870.5:[9,.010,.31],1871:[8,-.030,.34],1872:[6,.036,.34],1872.5:[1,.010,.31],1873:[7,.016,.34],1873.5:[2,.010,.31],1874:[8,.012,.34],1875:[6,-.006,.34],1876:[7,.016,.34],1876.5:[10,.004,.46],1877:[11,-.030,.34],1877.5:[8,.010,.31],1878:[11,.012,.34],1878.5:[6,.010,.31],1879:[12,.035,.34],1879.5:[1,.010,.31],1880:[13,.016,.34],1880.5:[14,.010,.31],1881:[21,.011,.31],1881.5:[15,.010,.31],1882:[17,.025,.34],1882.5:[16,.010,.31],1883:[20,.015,.34],1883.5:[19,.010,.31],1884:[22,.032,.34],1884.5:[18,.010,.31],1885:[20,.009,-.34],1885.5:[27,.010,.31],1886:[22,-.008,-.34],1886.5:[18,.010,-.31],1887:[20,.015,.34],1887.5:[27,.010,-.31],1888:[22,.032,.34],1888.5:[23,.010,.31],1889:[24,.015,.34]};
const LAND={1850:{w:0,c:.12,d:.8},1864.5:{c:.05},1868.5:{c:.12},1869:{c:.22},1869.5:{w:1,c:.45,d:.9},1870:{w:0,c:.22,d:.75},1870.5:{w:1,c:.45,d:.9},1871:{w:0,c:.22,d:.75},1876.5:{w:2,c:.1,d:.46},1877:{a:1,w:.35,c:.95,d:1},1877.5:{w:0,c:.4,d:.75},1878:{a:1,w:1,c:.9,d:.95},1878.5:{w:0,c:.4,d:.75},
 1879:{a:1,w:1,c:1,d:.95},1879.5:{w:0,c:.2,d:.7},1880:{a:1,w:1.7,c:.1,d:.06},1880.5:{w:2,c:.1,d:.44},1881:{a:1,w:1,c:1,d:.95},1881.5:{w:2,c:.1,d:.44},1882:{w:.1,c:.9,d:1},1882.5:{w:2,c:.2,d:.5},1883:{a:1,w:1,c:1,d:.95},1883.5:{w:2,c:.1,d:.44},1884:{a:1,w:1,c:1,d:.95},1884.5:{w:2,c:.1,d:.44},1885:{a:1,w:1,c:1,d:.95},1885.5:{w:2,c:.1,d:.44},
 1886:{a:1,w:1,c:1,d:.95},1886.5:{w:2,c:.1,d:.44},1887:{a:1,w:1,c:1,d:.95},1887.5:{w:2,c:.1,d:.44},1888:{a:1,w:1,c:1,d:.95},1888.5:{w:0,c:.1,d:.6},1889:{a:1,w:0,c:.15,d:.5}};
// the name of each drawing and where its landmark stands across the cell, for the lettering on the water
const NAMES=[['Röcken',.41],['Naumburg',.48],['Naumburg',.38],['Schulpforta',.50],['Bonn',.44],['Leipzig',.48],['Basel',.43],['Basel',.49],['Basel',.50],['Tribschen',.50],['Vesuvius, from Sorrento',.46],['Rosenlauibad',.50],['St. Moritz',.43],['Venice',.49],['Genoa',.39],['Genoa',.50],['Rapallo',.43],['Tautenburg',.46],['Nice',.62],['Èze',.51],['Sils-Maria',.49],['Surlej',.50],['Chastè, Sils',.44],['Turin',.49],['Turin',.49],['The Schönburg',.50],['The Saale at Kösen',.48],['Nice',.46]];
function towns(){const a=asp(),o=[];if(!ok)return o;for(const k in TOWNS){const i=s.years.indexOf(Math.floor(+k));if(i<0)continue;const[c,dx,z]=TOWNS[k],[n,u]=NAMES[c],x=(i+(k%1))*SP+dx+(u-.5)*z;o.push([(((x-s.x-s.mx*.004)*s.z)/a+.5)*innerWidth,(.5-((-.166+s.cy*.12+s.my*.003+.04)*s.z-.04))*innerHeight,+k===1878?'Interlaken':n,k]);}return o;}
// how much of the screen he and his crag take up at a given height
function walkerAt(y){const f=fig(),H=innerHeight,q=(1-y/H-f.y+s.cy*.10-(s.z-1)*-.02)/f.s,o=q<.41?.41-q:0,at=u=>(.5+f.x)*innerWidth+(u-.5)*f.s*H;return[at(.44-o*.95-(o?.05:0)),at(.60+o*1.0+(q>.44?.02:0))];}
function geography(years){const n=years.length*2,A=new Float32Array(n*8);let L={a:0,w:0,c:.12,d:.8};for(let i=0;i<n;i++){const k=years[i>>1]+(i%2)*.5,t=TOWNS[k];L={...L,a:0,...LAND[k]};A.set(t?[...t,0]:[-1,0,1,0],i*4);A.set([L.a,L.c,L.d,L.w],(n+i)*4);}return[n,A];}
// low hills on the horizon in Saxony, the Jura and Black Forest from Basel, then the Alps
const far=y=>{const e=(a,b)=>{const t=Math.max(0,Math.min(1,(y-a)/(b-a)));return t*t*(3-2*t);};return .06+.34*e(1868,1869.5)+.60*e(1875.6,1877);};
function init(canvas,years,heights){cv=canvas;s.years=years;s.heights=heights.map(h=>h*.58);
 gl=cv.getContext('webgl2',{antialias:false,alpha:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});if(!gl)return false;
 const sh=(t,src)=>{const x=gl.createShader(t);gl.shaderSource(x,src);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x;};
 try{pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VERT));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FRAG));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));}catch(e){console.warn('scene',e.message);return false;}
 gl.useProgram(pr);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 'R T CX CY Z V VEIL STAR ASP FS FXO M SUN H N UP MP PR S0 S1 S2 FG RK LT SC W B QM WET FAR FYO EG TW GEO'.split(' ').forEach(k=>U[k]=gl.getUniformLocation(pr,k));
 gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);[works,walker].forEach((art,i)=>{gl.activeTexture(i?gl.TEXTURE0:gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,art());gl.generateMipmap(gl.TEXTURE_2D);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);});gl.uniform1i(U.W,0);gl.uniform1i(U.B,1);
 const tex=(u,f)=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());f();[['MIN_FILTER',u===2?gl.LINEAR_MIPMAP_LINEAR:gl.NEAREST],['MAG_FILTER',u===2?gl.LINEAR:gl.NEAREST],['WRAP_S',gl.CLAMP_TO_EDGE],['WRAP_T',gl.CLAMP_TO_EDGE]].forEach(([k,v])=>gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+k],v));};
 tex(2,()=>{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,shores());gl.generateMipmap(gl.TEXTURE_2D);});
 gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);tex(3,()=>{const[n,A]=geography(years);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,n,2,0,gl.RGBA,gl.FLOAT,A);});gl.uniform1i(U.TW,2);gl.uniform1i(U.GEO,3);gl.activeTexture(gl.TEXTURE0);
 gl.uniform1f(U.QM,years.indexOf(1881));const eg=new Float32Array(160).fill(-1);for(const y in WORKS){const w=WORKS[y],i=years.indexOf(+y);if(i>=0)eg.set([w.x,w.y,w.s,w.c+(w.f?.5:0)],i*4);}gl.uniform4fv(U.EG,eg);
 ok=true;size();return true;}
function size(){const w=innerWidth,h=innerHeight;let k=Math.min(devicePixelRatio||1,1.5);const cap=1500000;k=Math.min(k,Math.sqrt(cap/(w*h)))*scale;cv.width=Math.max(2,w*k|0);cv.height=Math.max(2,h*k|0);if(ok)gl.viewport(0,0,cv.width,cv.height);}
const asp=()=>innerWidth/innerHeight;
// size of the walker, where he stands, and how far his crag lifts him
const fig=()=>{const a=asp();return a<.8?{s:.74,x:.17,y:.075}:a<1.25?{s:.86,x:-.10,y:.045}:{s:.92,x:-.24,y:0};};
function draw(){if(!ok)return;const L=light(s.year);const a=asp(),f=fig();
 gl.uniform2f(U.R,cv.width,cv.height);gl.uniform1f(U.T,s.t);gl.uniform1f(U.CX,s.x);gl.uniform1f(U.CY,s.cy);gl.uniform1f(U.Z,s.z);gl.uniform1f(U.V,s.wind);gl.uniform1f(U.VEIL,s.veil);gl.uniform1f(U.STAR,L[10]);gl.uniform1f(U.WET,s.up?0:1);gl.uniform1f(U.FAR,far(s.year));gl.uniform1f(U.ASP,a);gl.uniform1f(U.FS,f.s);gl.uniform1f(U.FXO,f.x);gl.uniform1f(U.FYO,f.y);
 gl.uniform2f(U.M,s.mx,s.my);const[sx,sy]=sunAt(L,a);gl.uniform2f(U.SUN,sx,sy+.05);gl.uniform1f(U.UP,s.up);if(s.up&&s.prof){gl.uniform2f(U.MP,s.mp[0],s.mp[1]);gl.uniform1fv(U.PR,new Float32Array(s.prof));gl.uniform2f(U.SUN,s.sunAt[0]/a,s.sunAt[1]);}const H=new Float32Array(40);s.heights.forEach((v,i)=>H[i]=v);gl.uniform1fv(U.H,H);gl.uniform1f(U.N,s.heights.length);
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
 if(!s.quiet){if(d>.040)slow++;else slow=Math.max(0,slow-.25);if(slow>24&&scale>.45){scale*=.8;slow=0;size();draw();}}}
function start(){last=performance.now();raf=requestAnimationFrame(loop);}
// screen position of a summit, for the labels
function peak(i){const a=asp();const x=(i*SP-s.x-s.mx*.004)*s.z;const y=((-.048+s.cy*.12+s.heights[i]+s.my*.003+.04)*s.z-.04);return[(x/a+.5)*innerWidth,(.5-y)*innerHeight];}
// screen boxes for the parts of a year's scene, for taps
function spots(year){const w=WORKS[year],i=s.years.indexOf(+year),a=asp();if(!ok||!w||i<0)return[];return w.hit.map(([x0,y0,x1,y1])=>{const X=u=>((((i*SP+w.x+(u/512-.5)*w.s-s.x-s.mx*.004)*s.z)/a+.5)*innerWidth),Y=v=>(.5-((-.215+s.cy*.12+w.y+(.75-v/512)*w.s+s.my*.003+.04)*s.z-.04))*innerHeight;return[X(x0),Y(y0),X(x1),Y(y1)];});}
// the colour along the top edge, read straight after a frame is drawn
function top(h=0){if(!ok)return null;const q=new Uint8Array(4),y=Math.max(0,cv.height-2-Math.round(h/innerHeight*cv.height)),o=[];for(let k=0;k<9;k++){gl.readPixels(Math.min(cv.width-1,cv.width*k/8|0),y,1,1,gl.RGBA,gl.UNSIGNED_BYTE,q);o.push([q[0],q[1],q[2]]);}return o.some(c=>c[0]+c[1]+c[2]>0)?o:null;}
return{init,start,size,top,draw,step,peak,spots,towns,walkerAt,WORKS,light,s,SP,yearAt,get ok(){return ok},walker};})();
