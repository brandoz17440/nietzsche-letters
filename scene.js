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
uniform float QM,WET,FAR;uniform vec4 EG[40];uniform sampler2D TW;uniform highp sampler2D GEO;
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
// the wooded edge of the water, three rows deep: spruce and larch in the Alps, round crowns in the low country
vec3 wood(vec3 r,float x,float y,float con,float den){float tl=.106+.020*(n1(x*9.)-.5)+.014*(n1(x*31.)-.5);if(y>tl+.03)return r;float sd=clamp(SUN.x*13.,-1.,1.);
 for(int i=0;i<3;i++){float f=float(i),cx=x*(104.-17.*f)+f*4.37,id=floor(cx),h=h1(id*1.3+f*7.1);if(h1(id*9.7+f*3.3)>den)continue;float u=fract(cx)-.5-(h1(id*3.7+f)-.5)*.3;bool c=h1(id*5.1+f*2.7)<con;
  float tri=c?max(0.,1.-abs(u)*2.1):sqrt(max(0.,1.-u*u*4.6))*(.86+.14*n1(cx*9.)),st=c?.72+.28*fract(tri*3.2+h):.74;
  float top=tl-.015*f-.012+(c?.012+.016*h:.006+.013*h)*tri*st;float m=smoothstep(.0016,-.0016,y-top)*step(.02,tri);
  vec3 g=mix(mix(RK*vec3(.62,.84,.72),mix(RK,LT,c?.45:.56)*vec3(.84,.97,.74),(.26+(c?.0:.16))*(.35+.65*smoothstep(-.35,.3,u*sd))*(.5+.5*h)),FG,.24-.10*f);r=mix(r,g,m*.96);}
 return r;}
void main(){
 vec2 uv=gl_FragCoord.xy/R;vec2 p=(gl_FragCoord.xy-.5*R)/R.y;
 float px=1./R.y;
 vec2 c=vec2(p.x,p.y+.04)/Z;c.y-=.04;c+=M*vec2(.004,-.003);
 vec3 acc=vec3(0.),col=vec3(0.);float see=1.;
 // the water runs the whole length of the walk and only fades into fog past his last letter
 float wx=c.x+CX,wet=WET*(1.-smoothstep((N-.45)*SP,(N+.6)*SP,wx));
 // the years
 {float x=c.x+CX;float base=-.215+CY*.12;float y=c.y-base;float k=floor(x/SP+.5);
  float fx=fb(vec2(x*2.6-T*.030,c.y*5.+T*.012));float f=clamp(smoothstep(.20,-.03,y-.19*(fx-.42)),0.,1.);
  // even summits stand behind odd ones, so neighbours overlap like real ridges
  for(int j=5;j>=0&&see>.01;j--){float q=2.*floor(k*.5)+(j<3?float(j)*2.-2.:float(j-3)*2.-1.);if(q<0.||q>=N)continue;float dx;float hh=pk(x,q,dx);float dd=hh-y;
   float a=smoothstep(-px/Z,px*1.5/Z,dd)*smoothstep(.0,.012,hh);if(a<=0.)continue;
   float ht=H[int(q)];vec3 r=alp(q)<.5?hill(LT,dx,max(dd,0.),y,q,texelFetch(GEO,ivec2(q*2.,1),0).z):rock(RK,LT,dx,dd,max(ht-y,0.),vec2(x,y)+q*3.7,-.22+ht*.28);r=mix(r,FG,j<3?.20:.07);acc+=see*a*mix(r,mix(FG,S2,.10),f*mix(1.,.55,wet));see*=1.-a;}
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
  float hh=-.055-.030*f+(.155+.050*f)*mix(.16+.34*n1(x*2.6+f*3.)+.10*n1(x*6.3+f),pow(rid(x*(1.35+.32*f)+f*5.),1.75),FAR)+.012*FAR*(rid(x*13.+f*9.)-.5)+CY*(.06+.04*f);
  float dd=hh-c.y;float a=smoothstep(-px,px*1.5,dd);
  if(a>0.){float g=fb3(vec2(x*8.+dd*9.,dd*17.+f));float s=smoothstep(.45,.62,g+.18*clamp(SUN.x*13.,-1.,1.)*(rid((x+.02)*(1.15+.28*f)+f*5.)-rid((x-.02)*(1.15+.28*f)+f*5.))*6.);
   vec3 r=mix(mix(RK,FG,.30),LT,s*.6*FAR);float far=.80-.17*f;r=mix(r,mix(S2,FG,.35),far);
   r=mix(r,mix(FG,S2,.25),smoothstep(.0,.17,dd+.05*fb3(vec2(x*4.-T*.02,c.y*8.))));col=mix(col,r,a);}}
 }col=col*see+acc;
 // the far bank, the water before it, and the towns he lived in: each summit is the summer of its year, each valley the winter between
 if(wet>.01){vec4 G=geo(wx);float base=-.215+CY*.12,y=c.y-base,sh=.066+.003*(n1(wx*5.)-.5),d=sh-y,night=clamp(STAR*1.3+.75*smoothstep(.07,-.03,SUN.y),0.,1.);
  if(y<.16&&d<.23){
   float land=.080+.011*(n1(wx*7.)-.5)+.005*(n1(wx*23.)-.5);
   if(d<.004){vec3 b=mix(RK,LT,.34+.16*n2(vec2(wx*60.,y*300.)))*vec3(.90,1.,.82);b=mix(b,FG,.26);vec3 w=mix(col,b,smoothstep(-px,px*2.,land-y));w=wood(w,wx,y,G.y,G.z);
    float haze=fb3(vec2(wx*3.-T*.02,y*14.));w=mix(w,mix(FG,S2,.12),smoothstep(.40,.72,haze)*.42*smoothstep(.115,.066,y));col=mix(col,w,wet);}
   if(d>-.004){float river=max(0.,1.-G.w),sea=clamp(G.w-1.,0.,1.);
    float rp=n2(vec2(wx*9./(d*2.+.10),d*190.-T*.22)),gl=n2(vec2(wx*46.,d*300.+T*.6));
    vec3 w=mix(mix(S1,S0,.55),S2,.18+.25*smoothstep(.0,.07,d));w=mix(w,mix(mix(S1,RK,.42),LT,.16)*vec3(.94,1.,.86),river*.62);w=mix(w,mix(S0,S1,.30)*vec3(.90,1.,1.03),sea*.55);
    w=mix(w,RK*vec3(.60,.86,.78),smoothstep(.030,.0,d+.012*(rp-.5))*.60*mix(.35,1.,G.z));w=mix(w,mix(S2,LT,.35),smoothstep(.62,.9,rp)*mix(.34,.22,river));
    w+=SC*smoothstep(.58,.9,gl)*exp(-abs(p.x-SUN.x*ASP)*7.)*.75*(1.-STAR)*smoothstep(.115,.03,d);w=mix(w,mix(FG,LT,.3),smoothstep(.0035,.0,d)*.55);
    float mist=smoothstep(.46,.76,fb(vec2(wx*2.1-T*.02,c.y*7.+T*.008)));w=mix(w,FG,mist*.52);col=mix(col,w,smoothstep(-px,px*1.5,d)*wet*.95);}}
  if(y<.28&&d<.10){float s0=floor(wx/(SP*.5)+.5);for(int j=0;j<3;j++){float ev=step(mod(s0,2.),.5),s=s0+(ev>.5?(j==0?0.:j==1?-1.:1.):(j==0?-1.:j==1?1.:0.));if(s<0.||s>2.*N-2.)continue;vec4 P=texelFetch(GEO,ivec2(s,0),0);if(P.x<0.)continue;
   float z=abs(P.z),tx=(wx-s*SP*.5-P.y)/z;if(abs(tx)>.485)continue;if(P.z<0.)tx=-tx;tx+=.5;float up=(y-.0655)/(z*.5),lod=clamp(log2(512./(z*R.y*Z)),0.,4.);vec2 o=vec2(mod(P.x,4.),floor(P.x/4.));
   if(up<0.){float rx=clamp(tx+.0045*sin(up*64.+T*1.3)*(1.-up*7.),.015,.985);vec4 v=textureLod(TW,(o+vec2(rx,clamp(.93+up*1.1,.02,.98)))/vec2(4.,8.),lod+.8);
    if(v.a>.004){vec3 w=mix(mix(RK*.62,LT,v.r/v.a*.55),S1,.34);w=mix(w,mix(SC,vec3(1.,.78,.40),.6),v.g/v.a*night);col=mix(col,w,v.a*.46*wet*smoothstep(-.62,-.02,up));}}
   if(up<.90){vec4 v=textureLod(TW,(o+vec2(tx,clamp(.93-up,.02,.98)))/vec2(4.,8.),lod);if(v.a<.004||.93-up>.985)continue;float l=v.r/v.a;
    vec3 w=mix(RK*.60,mix(LT,vec3(1.),.20),l);w*=mix(vec3(1.),vec3(1.12,.94,.80),v.b/v.a);w=mix(w,mix(SC,vec3(1.,.80,.42),.62),v.g/v.a*night);w=mix(w,mix(FG,S2,.2),.15+.10*smoothstep(.12,.0,up));col=mix(col,w,v.a*wet);}}}}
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
  if(a>0.){vec2 z=w*1.9+vec2(9.,4.);float d2=dd*1.5;vec3 r=rock(RK*.85,LT*.92,w.x,d2,max(-w.y,0.)*1.2,z,-.22);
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
// The far bank: the towns he lived in, drawn in light and shade. red: light, green: lamplight in the windows, blue: warmth of
// tile and sandstone. Eight rows of four cells, 512 by 256, with the waterline at 236
function shores(){const c=document.createElement('canvas');c.width=c.height=2048;const g=c.getContext('2d');g.lineCap=g.lineJoin='round';let n=0;const B=238;
 const ink=(l,w=0,e=0,a=1)=>`rgba(${l*255|0},${e*255|0},${w*255|0},${a})`;
 const cell=fn=>{g.save();g.translate((n%4)*512,(n>>2)*256);g.beginPath();g.rect(5,5,502,246);g.clip();fn();g.restore();n++;};
 let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const fill=(d,l=.4,w=0)=>{g.fillStyle=ink(l,w);g.fill(new Path2D(d));},line=(d,q,l=.3,w=0)=>{g.lineWidth=q;g.strokeStyle=ink(l,w);g.stroke(new Path2D(d));};
 const box=(x,y,w,h,l=.55,m=.1)=>{g.fillStyle=ink(l,m);g.fillRect(x,y,w,h);g.fillStyle=ink(l*.62,m);g.fillRect(x,y,w*.34,h);};
 const wins=(x,y,w,h,nx,ny,ww=3.4,wh=5)=>{for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){g.fillStyle=ink(.10,0,rnd()<.62?1:.25);g.fillRect(x+w*(i+.5)/nx-ww/2,y+h*(j+.5)/ny-wh/2,ww,wh);}};
 // a house: walls, a roof along the ridge or gable on, windows
 const house=(x,w,h,r,{y=B,l=.62,m=.12,t=.34,nx=Math.max(1,w/11|0),ny=Math.max(1,h/13|0),gable=false}={})=>{box(x,y-h,w,h,l,m);
  gable?fill(`M${x-2} ${y-h}L${x+w/2} ${y-h-r}L${x+w+2} ${y-h}Z`,t,.8):fill(`M${x-3} ${y-h}L${x+r*.45} ${y-h-r}L${x+w-r*.45} ${y-h-r}L${x+w+3} ${y-h}Z`,t,.8);wins(x+2,y-h+2,w-4,h-4,nx,ny);};
 const roofs=(a,b,h,o={})=>{for(let x=a;x<b;){const w=17+rnd()*17;house(x,Math.min(w,b-x),h*(.65+rnd()*.6),9+rnd()*9,{gable:rnd()<.4,l:.5+rnd()*.22,...o});x+=w-1;}};
 const spire=(x,y,w,h,l=.34,m=.3)=>{fill(`M${x-w/2} ${y}L${x} ${y-h}L${x+w/2} ${y}Z`,l,m);fill(`M${x-w/2} ${y}L${x} ${y-h}L${x-w*.1} ${y}Z`,l*.55,m);line(`M${x} ${y-h}v-7`,1.6,.25);};
 // baroque hood: bell, lantern, small spire
 const hood=(x,y,w,h)=>{fill(`M${x-w/2-1} ${y}C${x-w*.5} ${y-h*.30} ${x-w*.2} ${y-h*.30} ${x-w*.17} ${y-h*.46}H${x+w*.17}C${x+w*.2} ${y-h*.30} ${x+w*.5} ${y-h*.30} ${x+w/2+1} ${y}Z`,.30,.05);box(x-w*.13,y-h*.62,w*.26,h*.18,.5);fill(`M${x-w*.2} ${y-h*.62}C${x-w*.12} ${y-h*.76} ${x-1} ${y-h*.78} ${x} ${y-h}C${x+1} ${y-h*.78} ${x+w*.12} ${y-h*.76} ${x+w*.2} ${y-h*.62}Z`,.30,.05);};
 const tower=(x,w,h,y=B,l=.58,m=.12)=>{box(x-w/2,y-h,w,h,l,m);};
 const dome=(x,y,r,k=1,l=.42,m=.05)=>{fill(`M${x-r} ${y}C${x-r} ${y-r*1.15*k} ${x-r*.45} ${y-r*1.32*k} ${x} ${y-r*1.36*k}C${x+r*.45} ${y-r*1.32*k} ${x+r} ${y-r*1.15*k} ${x+r} ${y}Z`,l,m);fill(`M${x-r} ${y}C${x-r} ${y-r*1.15*k} ${x-r*.45} ${y-r*1.32*k} ${x} ${y-r*1.36*k}C${x-r*.4} ${y-r*.9*k} ${x-r*.45} ${y-r*.4*k} ${x-r*.4} ${y}Z`,l*.62,m);};
 const tree=(x,y,r,l=.20)=>{for(let i=0;i<6;i++){g.fillStyle=ink(l+(i>3?.13:0));g.beginPath();g.arc(x+(rnd()-.5)*r*1.3+(i>3?r*.25:0),y-r*(.7+rnd()*.7)-(i>3?r*.2:0),r*(.45+rnd()*.25),0,7);g.fill();}line(`M${x} ${y}V${y-r}`,2,.12);};
 const fir=(x,y,h,l=.17)=>{for(let i=0;i<4;i++){const a=h*(.10+.22*i),w=h*(.24-.05*i);fill(`M${x-w} ${y-a}L${x} ${y-a-h*.36}L${x+w} ${y-a}Z`,l+.03*i);}line(`M${x} ${y}v${-h*.2}`,2,.1);};
 const poplar=(x,y,h,l=.18)=>{fill(`M${x} ${y-h}C${x+h*.11} ${y-h*.6} ${x+h*.10} ${y-h*.16} ${x} ${y-3}C${x-h*.10} ${y-h*.16} ${x-h*.11} ${y-h*.6} ${x} ${y-h}Z`,l);line(`M${x+h*.03} ${y-h*.8}C${x+h*.08} ${y-h*.5} ${x+h*.07} ${y-h*.2} ${x+h*.02} ${y-8}`,2,l+.2);};
 const palm=(x,y,h,b=6)=>{line(`M${x} ${y}C${x+b*.2} ${y-h*.4} ${x+b} ${y-h*.7} ${x+b} ${y-h}`,3.2,.24);for(let i=0;i<9;i++){const a=-Math.PI*(.02+i*.12),r=h*.34;line(`M${x+b} ${y-h}q${Math.cos(a)*r*.6} ${Math.sin(a)*r*.75-3} ${Math.cos(a)*r} ${Math.sin(a)*r*.45+r*.22}`,2.2,.2+(i<4?.14:0));}};
 const pine=(x,y,h)=>{line(`M${x} ${y}C${x-3} ${y-h*.4} ${x+3} ${y-h*.6} ${x} ${y-h*.8}M${x} ${y-h*.6}l-10 -13M${x} ${y-h*.6}l10 -13`,2.6,.18);fill(`M${x-h*.42} ${y-h*.74}C${x-h*.4} ${y-h*.95} ${x-h*.15} ${y-h*1.03} ${x} ${y-h}C${x+h*.2} ${y-h*1.05} ${x+h*.42} ${y-h*.92} ${x+h*.42} ${y-h*.74}C${x+h*.2} ${y-h*.68} ${x-h*.2} ${y-h*.68} ${x-h*.42} ${y-h*.74}Z`,.2);};
 // the bank itself, tapering into the water at both ends
 const bank=(a=8,b=504,h=8,l=.26)=>fill(`M${a} 245C${a+24} ${B-h*.5} ${a+46} ${B-h} ${a+90} ${B-h}H${b-90}C${b-46} ${B-h} ${b-24} ${B-h*.5} ${b} 245Z`,l);
 const hillock=(a,b,h,l=.27,p=.5)=>fill(`M${a} 246C${a+(b-a)*.18} ${B-h*.2} ${a+(b-a)*(p-.2)} ${B-h} ${a+(b-a)*p} ${B-h}C${a+(b-a)*(p+.2)} ${B-h} ${b-(b-a)*.16} ${B-h*.25} ${b} 246Z`,l);
 const arches=(a,b,k,top,h,l=.5,m=.1)=>{g.fillStyle=ink(l,m);g.fillRect(a,top,b-a,h);const w=(b-a)/k;g.globalCompositeOperation='destination-out';for(let i=0;i<k;i++){g.beginPath();g.ellipse(a+w*(i+.5),top+h+2,w*.40,h*.72,0,Math.PI,0);g.fill();}g.globalCompositeOperation='source-over';};
 // 0 Roecken: the church where his father preached, and the parsonage
 cell(()=>{bank();house(196,96,44,34,{l:.6,ny:1,nx:4});tower(190,40,86);fill('M168 152L178 122H202L212 152Z',.33,.7);wins(174,160,32,26,2,1,4,9);house(312,62,36,26,{});[[120,30],[146,24],[398,34],[430,26]].forEach(([x,r])=>tree(x,B-6,r));});
 // 1 Naumburg: the cathedral before 1884, when the south-west tower still stood unfinished
 cell(()=>{bank();roofs(56,160,26);roofs(350,456,28);box(196,176,150,56,.6);fill('M192 176L204 138H338L350 176Z',.33,.8);wins(200,184,142,34,8,1,5,20);
  tower(186,32,136);[0,1,2].forEach(i=>wins(172,112+i*30,28,24,2,1,5,15));fill('M168 102L186 84L204 102Z',.3,.5);tower(224,30,76,B,.5);fill('M207 162L224 150L241 162Z',.3,.5);
  tower(318,27,112);hood(318,126,31,62);tower(354,27,112,B,.52);hood(354,126,31,62);wins(306,136,24,40,2,2,4,10);wins(342,136,24,40,2,2,4,10);tree(150,B-4,16);tree(404,B-2,18);});
 // 2 Naumburg: St Wenceslas over the market roofs, vines on the slope
 cell(()=>{hillock(290,505,66,.34,.62);for(let i=0;i<9;i++)line(`M${352+i*13} ${B-52+Math.abs(i-4)*3}l${-6+i*1.4} 44`,1.6,.2);bank();roofs(70,206,30);roofs(262,372,27);box(228,186,64,46,.58);fill('M224 186L234 152H288L296 186Z',.33,.8);tower(216,31,128);wins(202,124,28,60,2,3,4,10);hood(216,110,36,74);house(396,44,26,18,{});tree(376,B-4,17);tree(452,B-4,15);});
 // 3 Schulpforta: the abbey church, the school and its wall under the wooded slope
 cell(()=>{hillock(20,492,84,.22,.44);for(let i=0;i<34;i++){const x=70+i*11,u=(x-20)/472,h=84*Math.exp(-Math.pow((u-.44)/.24,2));tree(x,B-h*.86+5,13,.18+.05*rnd());}bank();box(182,172,150,60,.6);fill('M176 172L190 128H322L334 172Z',.32,.8);fill('M166 174L188 118L210 174V236H166Z',.68,.1);fill('M181 190C181 172 195 172 195 190V212H181Z',.10);line('M272 128V104',4,.3);spire(272,112,10,16);wins(216,182,110,28,7,1,5,18);house(338,96,34,24,{});house(84,72,34,24,{});line('M60 230H452',7,.44,.1);});
 // 4 Bonn: the Minster, with the Drachenfels upstream
 cell(()=>{fill('M320 246C356 214 384 150 402 134L412 128L424 138C444 168 476 206 506 246Z',.24);box(402,118,9,14,.5);box(412,124,8,9,.4);bank(8,400);roofs(50,142,27);roofs(286,366,27);box(150,184,132,50,.58);fill('M146 184L156 158H276L288 184Z',.32,.6);wins(154,190,124,30,8,1,4,14);
  [[156,60],[176,60],[258,64],[278,64]].forEach(([x,h])=>{tower(x,15,h+18,B,.6);spire(x,B-h-18,19,42);});tower(216,34,92);wins(202,152,28,20,3,1,4,12);spire(216,146,40,106);tree(134,B-3,15);tree(304,B-3,15);});
 // 5 Leipzig: St Thomas and St Nicholas over the flat country
 cell(()=>{bank();roofs(44,140,30);roofs(208,300,32);roofs(382,462,28);box(136,178,86,56,.6);fill('M132 178L144 110H214L226 178Z',.32,.8);wins(140,184,78,34,5,1,5,20);tower(196,26,126);wins(184,118,24,40,2,2,4,10);hood(196,112,32,58);
  box(300,182,82,52,.56);fill('M296 182L308 154H374L386 182Z',.32,.8);tower(312,19,82);spire(312,156,23,34);tower(370,19,82);spire(370,156,23,34);tower(341,25,118);wins(329,126,24,34,2,2,4,9);hood(341,120,30,66);tree(284,B-2,14);});
 // 6 Basel: the Minster on its terrace over the Rhine
 cell(()=>{roofs(40,170,28,{y:214});roofs(330,470,26,{y:214});fill('M26 246L34 214H168V200H338V214H474L488 246Z',.40,.35);for(let i=0;i<7;i++)line(`M${176+i*25} 204V240`,2,.3,.3);[180,322].forEach(x=>tree(x,202,13));
  box(206,152,122,50,.52,.9);fill('M202 152L216 112H316L332 152Z',.36,.7);for(let i=0;i<9;i++)line(`M${220+i*11} 118l8 14l-8 14`,1.6,.62,.4);wins(212,158,110,30,7,1,5,18);
  [[208,0],[240,4]].forEach(([x,q])=>{tower(x,21,104-q,202,.56,.95);wins(x-9,104+q,18,50,2,3,3.6,10);spire(x,98+q,25,74,.42,.95);[-11,11].forEach(a=>spire(x+a,100+q,5,16,.42,.95));for(let i=1;i<5;i++)line(`M${x-9.5+i*1.9} ${98+q-i*13}h${19-i*3.8}`,1.4,.68,.7);});});
 // 7 Basel: the old Rhine bridge, stone toward one bank and timber toward the other, with its chapel
 cell(()=>{roofs(18,92,34);roofs(420,494,28);line('M60 206H456',9,.52,.35);line('M60 200H456',2,.3);[112,162,212,262].forEach(x=>fill(`M${x-11} 246L${x-9} 208H${x+9}L${x+11} 246Z`,.5,.45));[304,336,368,400,430].forEach(x=>line(`M${x-6} 244V210M${x+5} 244V210M${x-7} 226L${x+6} 214`,3.4,.2,.2));
  box(249,168,26,36,.6,.8);fill('M244 170L262 142L280 170Z',.40,.9);line('M262 142V130',2,.3);fill('M257 200V184C257 178 267 178 267 184V200Z',.08);[[142,1],[190,1],[350,-1]].forEach(([x])=>line(`M${x} 199v-13`,4,.12));});
 // 8 Basel: the Spalentor, by his rooms on the Schuetzengraben
 cell(()=>{bank();roofs(40,176,31);roofs(320,470,30);box(216,122,60,112,.6,.5);wins(224,132,44,34,3,2,4,8);fill('M210 122L240 62H252L282 122Z',.36,.85);for(let i=0;i<4;i++)line(`M${220+i*5} ${110-i*13}H${272-i*5}`,1.6,.62,.5);line('M246 62V48',2,.3);
  [[200,1],[292,1]].forEach(([x])=>{box(x-19,138,38,96,.52,.5);for(let i=0;i<4;i++)box(x-20+i*11,130,7,9,.5,.5);wins(x-12,152,24,40,2,2,3,8);});fill('M232 236V196C232 178 260 178 260 196V236Z',.06);tree(338,B-3,18);tree(160,B-3,16);});
 // 9 Tribschen: the Wagners' house on its headland in the lake
 cell(()=>{hillock(40,480,44,.26,.46);house(196,112,54,32,{y:B-36,l:.78,ny:3,nx:7});box(244,130,16,16,.7);fill('M241 132L252 120L263 132Z',.33,.7);[[150,96],[168,112],[184,90],[326,104],[344,118],[362,92]].forEach(([x,h])=>poplar(x,B-28,h));[[96,22],[122,26],[392,26],[420,22]].forEach(([x,r])=>tree(x,B-14,r));line('M300 244h34M306 244v-9M328 244v-9',3,.3);});
 // 10 Vesuvius across the bay from Sorrento, with its plume, and the cliff
 cell(()=>{g.globalAlpha=.55;[[214,66,16],[226,48,21],[246,34,25],[276,26,28],[312,24,28],[350,28,24],[384,34,18]].forEach(([x,y,r],i)=>{const q=g.createRadialGradient(x,y,0,x,y,r*1.3);q.addColorStop(0,ink(.92,.1,0,.75-i*.08));q.addColorStop(1,ink(.92,.1,0,0));g.fillStyle=q;g.beginPath();g.arc(x,y,r*1.3,0,7);g.fill();});g.globalAlpha=1;
  fill('M8 246C60 232 108 206 146 164C168 138 184 106 194 88L204 84L214 88L222 86C236 112 254 142 276 160C296 154 310 158 322 172C360 206 410 232 470 246Z',.46,.25);fill('M8 246C60 232 108 206 146 164C168 138 184 106 194 88L204 84C196 130 176 190 130 246Z',.30,.2);[[214,96,250,200],[208,100,214,214],[228,112,300,214]].forEach(q=>line(`M${q[0]} ${q[1]}Q${(q[0]+q[2])/2-10} ${(q[1]+q[3])/2} ${q[2]} ${q[3]}`,2.4,.34,.2));
  fill('M368 246L378 206L412 199L470 198L492 214L506 246Z',.34,.4);roofs(400,474,19,{y:200,l:.76,t:.5});pine(388,204,46);});
 // 11 Rosenlaui and the Oberland: a mountain inn among firs
 cell(()=>{bank(8,504,10);house(196,118,50,26,{l:.56,m:.5,ny:3,nx:9,t:.28});house(322,46,28,20,{l:.36,m:.6,gable:true,t:.24});house(120,48,26,20,{l:.36,m:.6,gable:true,t:.24});fill('M238 164L256 146L274 164Z',.3,.6);line('M256 146V126',2,.2);fill('M256 127l15 4l-15 5Z',.7,.7);[[84,70],[104,92],[176,76],[380,96],[402,74],[424,88],[62,56]].forEach(([x,h])=>fir(x,B-4,h));});
 // 12 St Moritz: the old church and its tower, already leaning
 cell(()=>{bank(8,504,12);roofs(80,178,28,{l:.74});house(312,96,44,22,{l:.76,ny:3});box(236,184,62,46,.72);fill('M232 184L242 160H292L302 184Z',.32,.4);wins(242,192,50,22,4,1,4,12);g.save();g.translate(224,B-4);g.rotate(-.096);tower(0,27,112,0,.72);wins(-11,-104,22,34,2,2,4,10);fill('M-17 -111L-15 -116H15L17 -111Z',.4);fill('M-14 -115L0 -146L14 -115Z',.32,.3);g.restore();[[426,64],[446,48],[62,52]].forEach(([x,h])=>fir(x,B-5,h));});
 // 13 Venice from the lagoon: campanile, palace, the domes of St Mark, the Salute
 cell(()=>{fill('M20 246V234H492V246Z',.42);roofs(30,110,24,{l:.66,m:.5});roofs(290,350,24,{l:.66,m:.5});box(120,190,20,42,.6,.5);[[172,17],[197,22],[222,17]].forEach(([x,r])=>{box(x-r*.8,186,r*1.6,16,.6);dome(x,188,r*.72,1.1,.62);line(`M${x} ${188-r*1.05}v-9`,1.6,.4);});
  box(166,198,110,38,.74,.55);for(let i=0;i<12;i++)line(`M${171+i*9} 236v-9M${171+i*9} 222v-7`,2.6,.22,.1,1);tower(146,23,126,B,.56,.9);wins(136,114,20,14,3,1,3,11);box(134,100,24,12,.64,.7);spire(146,100,24,50,.46,.4);
  box(368,196,82,38,.72);dome(404,184,27,1.15,.60);box(379,178,50,20,.70);line('M404 146v-16',2.6,.5);dome(441,194,15,1.1,.58);[[362,38],[466,30]].forEach(([x,h])=>{tower(x,9,h+22,B,.62);dome(x,B-h-20,5,1.2,.5);});
  [[92,206],[104,212],[312,210],[324,206]].forEach(([x,y])=>line(`M${x} 247V${y}`,3,.10));fill('M54 238C62 246 120 247 138 238L146 226C142 240 134 250 118 251H70C60 250 54 246 54 238Z',.05);});
 // 14 Genoa: the Lanterna on its rock and masts in the harbour
 cell(()=>{roofs(300,486,42,{l:.66,m:.6});fill('M110 246L128 214L170 202H252L282 218L304 246Z',.34,.2);tower(210,37,84,206,.66,.3);for(let i=0;i<5;i++)box(188+i*9.4,116,6,8,.6,.3);box(187,122,46,5,.7);tower(210,25,60,122,.68,.3);box(194,58,32,5,.7);box(203,40,14,19,.4);g.fillStyle=ink(1,.5,1);g.fillRect(205,44,10,12);dome(210,40,8,1,.35);wins(198,136,24,60,1,3,4,9);
  [[70,1],[344,.9],[394,1.05],[446,.85]].forEach(([x,k])=>{g.save();g.translate(x,247);g.scale(k,k);fill('M-34 -10C-20 -4 20 -4 36 -14C34 -4 26 2 18 2H-22C-30 0 -34 -4 -34 -10Z',.10);line('M-14 -8V-86M12 -8V-94M-26 -66H-2M-28 -46H0M-1 -72H25M-3 -50H27M-14 -84L-34 -10M12 -92L36 -14',2,.14);g.restore();});});
 // 15 Genoa: tall houses up the hill to the domes of Carignano
 cell(()=>{hillock(24,490,96,.36,.5);[[70,8],[60,30],[92,50],[142,68]].forEach(([a,h],i)=>roofs(a+i*4,452-i*52,34-i*3,{y:B-h,l:.6+i*.05,m:.6}));box(222,126,72,34,.74);fill('M232 126L258 112L284 126Z',.6);box(243,98,30,18,.7);dome(258,100,17,1.25,.5);line('M258 74v-9',2.6,.5);[224,292].forEach(x=>{tower(x,11,62,160,.7);dome(x,98,6,1.2,.5);});[[60,34],[440,40],[456,30]].forEach(([x,h])=>poplar(x,B-4,h,.16));});
 // 16 Rapallo: the castle in the water, pines on the headland toward Portofino
 cell(()=>{fill('M260 246C300 232 330 186 372 172C414 164 468 188 506 246Z',.26);[[318,46],[350,52],[386,54],[418,50],[446,42]].forEach(([x,h])=>pine(x,x<340?212:x<370?190:x<430?178:196,h));roofs(40,132,34,{l:.7,m:.7});tower(104,16,86,B,.7,.4);dome(104,152,9,1.3,.45);fill('M172 247L178 230H262L270 247Z',.34);box(188,176,64,56,.56,.35);for(let i=0;i<6;i++)box(187+i*11.4,168,7,9,.56,.35);box(192,150,24,20,.6,.35);wins(196,186,48,30,3,2,4,7);line('M132 238H176',5,.42);});
 // 17 Tautenburg: a village church among the woods
 cell(()=>{hillock(12,500,62,.21,.55);for(let i=0;i<30;i++){const x=60+i*13,u=(x-12)/488,h=62*Math.exp(-Math.pow((u-.55)/.27,2));fir(x,B-h*.8+4,30+rnd()*18,.15+.05*rnd());}bank();house(206,72,34,26,{ny:1,nx:4});tower(206,28,68);wins(195,176,22,14,2,1,4,8);fill('M190 170C190 158 200 156 202 148H210C212 156 222 158 222 170Z',.3);spire(206,150,9,24);house(300,46,26,20,{gable:true});house(348,54,24,20,{});house(138,46,24,18,{});tree(286,B-3,14);tree(410,B-3,16);});
 // 18 Nice: the castle hill, the round tower at its foot, palms along the bay
 cell(()=>{fill('M214 246C228 196 246 146 282 134C318 126 350 132 374 152C396 176 408 214 420 246Z',.30,.1);for(let i=0;i<20;i++){const x=246+i*7.4,h=104*Math.pow(Math.sin(Math.PI*(x-214)/206),.6);tree(x,B-h+16+rnd()*30,10,.20);}box(300,124,18,14,.5);roofs(26,226,30,{l:.8,m:.55,t:.5});dome(168,196,13,1.2,.5,.6);tower(188,11,62,B,.74,.5);dome(188,176,6,1.2,.4);box(228,192,31,44,.66,.4);for(let i=0;i<4;i++)box(227+i*8.6,186,5,7,.6,.4);roofs(396,490,24,{l:.8,m:.55,t:.5});line('M14 239H498',6,.66);[[44,48],[84,56],[126,50],[164,58],[436,52],[474,46]].forEach(([x,h],i)=>palm(x,B,h,i%2?6:-6));});
 // 19 Eze on its rock above the sea; he worked out part of Zarathustra on the path up
 cell(()=>{fill('M70 246C120 232 142 190 172 160C190 134 200 112 222 98L262 88L288 96C306 116 318 146 344 170C372 196 392 232 452 246Z',.40,.25);fill('M70 246C120 232 142 190 172 160C190 134 200 112 222 98L240 94C226 130 214 190 190 246Z',.26,.2);[[176,166,17],[196,142,18],[222,122,18],[262,122,19],[290,146,18],[312,168,17]].forEach(([x,y,h])=>roofs(x-13,x+22,h,{y,l:.72,m:.6}));box(232,70,16,34,.5,.2);box(252,82,18,18,.46,.2);tower(292,10,42,138,.72,.5);dome(292,96,5.5,1.2,.4);line('M150 238C190 226 180 212 214 204C236 196 208 184 240 172C258 164 236 154 254 144',2.6,.78,.3);[[112,13],[132,15],[372,15],[396,14],[416,12]].forEach(([x,r])=>tree(x,B-3-(x>120&&x<380?8:0),r));});
 // 20 Sils-Maria: the church and the white house where he took a room each summer
 cell(()=>{bank(8,504,10);house(286,74,48,26,{l:.92,m:.02,ny:3,nx:5,gable:false,t:.36});fill('M306 164L323 146L340 164Z',.8);wins(316,152,14,10,1,1);house(120,54,34,20,{l:.84,ny:2});house(66,46,30,20,{l:.8,gable:true});house(384,58,32,20,{l:.84,ny:2});box(206,192,52,40,.88);fill('M202 192L212 172H252L262 192Z',.34,.2);wins(210,200,44,18,3,1,4,11);tower(200,21,82,B,.90);wins(191,160,18,14,2,1,3.6,9);spire(200,156,25,58,.32,.1);[[44,60],[180,66],[272,74],[368,82],[454,72],[472,54]].forEach(([x,h])=>fir(x,B-5,h));});
 // 21 the stone by the lake of Silvaplana, near Surlej, August 1881
 cell(()=>{bank(60,470,7,.34);fill('M186 244L206 196L222 158L246 118L256 110L268 122L294 160L322 206L344 244Z',.60);fill('M186 244L206 196L222 158L246 118L256 110L250 150L234 196L240 244Z',.26);fill('M250 150L268 122L294 160L322 206L298 196L276 168Z',.78);line('M250 150L276 168L298 196L320 208M276 168L270 244M234 196L262 210M298 196L304 244',2.2,.24);[[92,26],[112,34],[388,40],[408,30],[430,36]].forEach(([x,h])=>fir(x,B-3,h+18));[[172,8],[356,10],[368,6]].forEach(([x,r])=>fill(`M${x-r*1.5} 244L${x-r*.4} ${243-r*1.4}L${x+r} ${243-r}L${x+r*1.6} 244Z`,.44));});
 // 22 the Chaste peninsula, running out into the lake of Sils
 cell(()=>{fill('M14 246C60 238 96 226 150 214C200 202 262 200 312 208C366 216 420 236 498 246Z',.30);fill('M330 246L352 222L392 226L430 246Z',.52);[[92,44],[116,60],[142,78],[166,70],[188,92],[212,84],[234,98],[258,82],[282,90],[306,70],[330,60],[352,42]].forEach(([x,h])=>fir(x,B-16+Math.abs(x-235)*.10,h,.15+.05*rnd()));fill('M196 214L214 196L236 202L246 216Z',.6);line('M110 238C180 222 260 218 340 230',2.4,.7);});
 // 23 Turin: the bridge over the Po, the Gran Madre, the Capuchins on their hill, Superga beyond
 cell(()=>{fill('M250 246C290 206 330 176 368 170C410 166 466 196 506 246Z',.24);hillock(8,250,96,.19,.52);box(110,136,40,12,.6);dome(130,130,12,1.3,.55);box(120,124,20,12,.66);[108,152].forEach(x=>{tower(x,7,36,146,.6);dome(x,110,4,1.2,.4);});for(let i=0;i<13;i++)tree(24+i*17,B-6-60*Math.exp(-Math.pow((i-6)/3.4,2)),13);
  box(196,186,66,48,.76);dome(229,176,31,.95,.56);box(196,172,66,16,.74);fill('M200 188L229 172L258 188Z',.86);for(let i=0;i<6;i++)line(`M${205+i*9.6} 232V192`,3.4,.92);box(356,146,42,26,.72,.6);dome(377,146,17,1.3,.5);roofs(262,346,26,{l:.68,m:.5});arches(40,474,5,214,34,.68,.2);line('M36 212H478',4,.84);});
 // 24 Turin: the Mole Antonelliana, which he christened Ecce homo
 cell(()=>{roofs(18,186,34,{l:.66,m:.5});roofs(288,494,32,{l:.66,m:.5});box(196,168,86,68,.66,.4);for(let i=0;i<8;i++)line(`M${202+i*10.6} 232V210M${202+i*10.6} 200V178`,3.2,.86);fill('M194 168L239 152L284 168Z',.74);box(204,146,70,20,.62,.3);wins(206,150,66,12,8,1,4,9);
  fill('M203 146C204 120 218 92 231 78H247C260 92 274 120 275 146Z',.52,.05);fill('M203 146C204 120 218 92 231 78H238C228 104 224 126 224 146Z',.32,.05);for(let i=1;i<6;i++)line(`M${204+i*1.2+i*i*.55} ${146-i*12}H${274-i*1.2-i*i*.55}`,1.2,.7);box(230,66,18,13,.8);box(232,56,14,9,.7);box(234,47,10,9,.76);fill('M234 47L238.4 10H239.6L244 47Z',.5);line('M239 12V6',1.6,.8);line('M12 240H500',5,.5);});
 // 25 the Schoenburg above the Saale, where he and two friends founded their Germania in July 1860
 cell(()=>{fill('M96 246C140 226 168 176 206 154L236 146L300 148L344 160C372 184 392 226 436 246Z',.38,.3);fill('M96 246C140 226 168 176 206 154L228 148C206 180 190 214 180 246Z',.26,.25);for(let i=0;i<15;i++)tree(120+i*21,B-2-(i>2&&i<12?6+rnd()*26:0),12,.17);box(214,120,100,32,.54,.35);fill('M214 122l10 -10l8 7l12 -5l10 9l14 -8l12 6l16 -4l18 7Z',.54,.35);wins(222,126,84,20,6,1,4,8);tower(258,31,92,152,.62,.35);for(let i=0;i<4;i++)box(243+i*8.4,54,5,8,.62,.35);wins(250,72,16,60,1,3,3.6,8);fill('M314 152V132l12 6v14Z',.5,.35);house(44,40,24,18,{});house(440,34,22,16,{});});
 // 26 the twin towers of Saaleck and the Rudelsburg, over the river at Koesen
 cell(()=>{fill('M14 246C44 220 66 178 96 170H176C204 180 214 206 250 206C286 200 296 168 330 158H420C450 172 474 220 500 246Z',.32,.2);for(let i=0;i<24;i++){const x=34+i*19,h=x<60?20:x<200?52:x<290?26:x<440?60:22;tree(x,B-rnd()*h*.8,12,.17);}[[112,58],[158,64]].forEach(([x,h])=>{tower(x,21,h,174,.6,.3);wins(x-6,122,12,36,1,2,3.4,8);});fill('M100 116L112 98L124 116Z',.34,.6);box(312,128,112,34,.56,.35);tower(402,28,84,162,.64,.35);for(let i=0;i<3;i++)box(389+i*10,72,6,7,.64,.35);fill('M312 128V108l14 -4l4 14l16 4v6Z',.56,.35);wins(320,134,66,22,5,1,4,9);wins(395,92,14,50,1,3,3.6,8);house(236,40,24,18,{});house(276,34,20,16,{});});
 // 27 Nice: the old town by the shore, boats drawn up on the stones
 cell(()=>{hillock(300,504,58,.25,.62);for(let i=0;i<11;i++)tree(330+i*14,B-16-30*Math.sin(i/10*Math.PI),11,.20);roofs(34,330,40,{l:.82,m:.6,t:.5});dome(196,186,17,1.3,.46,.7);box(178,184,36,20,.78,.5);tower(232,13,86,B,.78,.5);dome(232,152,7.5,1.3,.4);box(90,176,26,62,.8,.5);fill('M86 178L103 162L120 178Z',.6,.7);wins(94,184,18,30,2,2,4,9);roofs(20,120,24,{l:.86,m:.6,t:.5});roofs(238,336,24,{l:.86,m:.6,t:.5});line('M10 240H502',6,.72);[[150,1],[272,-1],[372,1]].forEach(([x,f])=>{fill(`M${x-26*f} 230C${x-10*f} 242 ${x+14*f} 241 ${x+27*f} 226C${x+22*f} 246 ${x-18*f} 248 ${x-26*f} 230Z`,.14,.3);line(`M${x} 238V196M${x} 198L${x+22*f} 230`,2,.16);});[[410,40],[452,46],[62,44]].forEach(([x,h],i)=>palm(x,B,h,i%2?5:-5));});
 return c;}
let gl,pr,U={},cv,ok=false,last=0,acc=0,raf=0,scale=1,slow=0;
const s={x:0,tx:0,vx:0,z:1,tz:1,cy:0,tcy:0,veil:1,tveil:0,year:1850,mx:0,my:0,tmx:0,tmy:0,t:40,heights:[],years:[],still:false,run:true,quiet:false,wind:0,up:0,mp:[0,0],sunAt:null,prof:null,extra:null};
const SP=.46;
// where each year's scene lies: cell on the sheet, across from the summit, height of its waterline above the base of the
// summits, size, whether it floats, and the parts of the cell that answer a tap
const A=.047,WORKS={1872:{c:0,x:-.09,y:A,s:.27,f:1,hit:[[90,80,420,394]]},1873:{c:1,x:-.10,y:A,s:.27,f:1,hit:[[90,60,424,390]]},1874:{c:2,x:-.10,y:A,s:.27,hit:[[40,220,470,390]]},1876:{c:3,x:-.095,y:A,s:.27,f:1,hit:[[60,220,490,390]]},
 1878:{c:4,x:-.10,y:A,s:.29,hit:[[140,40,450,390]]},1879:{c:5,x:-.10,y:A,s:.28,f:1,hit:[[60,100,490,395]]},1880:{c:6,x:-.11,y:.055,s:.31,hit:[[130,60,390,390]]},1881:{c:7,x:-.10,y:A,s:.25,hit:[[80,190,430,440]]},
 1882:{c:8,x:-.10,y:A,s:.28,hit:[[110,130,440,390]]},1883:{c:9,x:-.090,y:A,s:.292,hit:[[50,190,180,325],[182,165,318,300],[318,160,450,310],[0,300,512,396]]},1884:{c:10,x:-.115,y:.30,s:.20,hit:[[40,100,470,370]]},1885:{c:11,x:-.10,y:A,s:.28,f:1,hit:[[90,110,470,395]]},
 1886:{c:12,x:-.10,y:A,s:.27,f:1,hit:[[20,120,480,395]]},1887:{c:13,x:-.10,y:A,s:.29,hit:[[60,60,470,390]]},1888:{c:14,x:-.095,y:A,s:.28,f:1,hit:[[90,230,470,410]]},1889:{c:15,x:-.10,y:A,s:.27,hit:[[70,90,460,400]]}};
// Where he was. A whole number is the summer of a year and sits under its summit; a half is the winter that follows, in the
// valley. [drawing, across, width (negative: seen from the other side)], then the country: a = alpine summit, w = water
// (0 river, 1 lake, 2 sea), c = share of conifers, d = how thickly wooded. The dates follow the letters
const TOWNS={1850:[0,-.10,.26],1850.5:[1,0,.30],1851.5:[2,0,.29],1854:[1,-.05,.29],1855:[2,-.115,-.28],1856:[1,-.05,-.29],1857:[2,-.03,.29],1858:[1,-.06,.29],1859:[3,-.045,.29],1860:[25,-.045,.30],1861:[3,-.05,-.29],1862:[26,-.04,.32],1863:[3,-.045,.29],1864:[2,-.06,-.28],
 1865:[4,-.035,.32],1866:[5,-.05,.31],1866.5:[26,0,.29],1867:[2,-.02,.29],1868:[1,-.05,-.29],1869:[6,-.03,.33],1869.5:[9,.01,.28],1870:[7,-.03,.32],1870.5:[9,0,-.28],1871:[8,-.03,.30],1872:[6,.03,.32],1872.5:[1,.02,.27],1873:[7,.01,-.32],1873.5:[2,.02,.27],1874:[8,.015,-.30],
 1875:[6,-.03,.33],1876:[7,.01,.32],1876.5:[10,.01,.37],1877:[11,0,.27],1877.5:[8,.02,.27],1878:[11,.015,-.28],1878.5:[6,.02,.28],1879:[12,.032,.30],1879.5:[1,.02,.27],1880:[13,.055,.33],1880.5:[14,.02,.29],1881:[21,.004,.31],1881.5:[15,.02,.28],1882:[17,.045,.30],1882.5:[16,.02,.28],
 1883:[20,.045,.29],1883.5:[19,.02,.31],1884:[22,.01,.29],1884.5:[18,.02,.30],1885:[20,.045,-.29],1885.5:[27,.02,.29],1886:[22,0,-.29],1886.5:[18,.02,-.30],1887:[20,.045,.29],1887.5:[27,.02,-.29],1888:[22,.01,.29],1888.5:[23,0,.31],1889:[24,.022,.31]};
const LAND={1850:{w:0,c:.12,d:.8},1864.5:{c:.05},1868.5:{c:.12},1869:{c:.22},1869.5:{w:1,c:.45,d:.9},1870:{w:0,c:.22,d:.75},1870.5:{w:1,c:.45,d:.9},1871:{w:0,c:.22,d:.75},1876.5:{w:2,c:.1,d:.25},1877:{a:1,w:.35,c:.95,d:1},1877.5:{w:0,c:.4,d:.75},1878:{a:1,w:1,c:.9,d:.95},1878.5:{w:0,c:.4,d:.75},
 1879:{a:1,w:1,c:1,d:.95},1879.5:{w:0,c:.2,d:.7},1880:{a:1,w:1.7,c:.1,d:.06},1880.5:{w:2,c:.1,d:.2},1881:{a:1,w:1,c:1,d:.95},1881.5:{w:2,c:.1,d:.2},1882:{w:.1,c:.9,d:1},1882.5:{w:2,c:.2,d:.35},1883:{a:1,w:1,c:1,d:.95},1883.5:{w:2,c:.1,d:.2},1884:{a:1,w:1,c:1,d:.95},1884.5:{w:2,c:.1,d:.2},1885:{a:1,w:1,c:1,d:.95},1885.5:{w:2,c:.1,d:.2},
 1886:{a:1,w:1,c:1,d:.95},1886.5:{w:2,c:.1,d:.2},1887:{a:1,w:1,c:1,d:.95},1887.5:{w:2,c:.1,d:.2},1888:{a:1,w:1,c:1,d:.95},1888.5:{w:0,c:.1,d:.6},1889:{a:1,w:0,c:.15,d:.5}};
// the name of each drawing and where its landmark stands across the cell, for the lettering on the water
const NAMES=[['Röcken',.37],['Naumburg',.53],['Naumburg',.46],['Schulpforta',.48],['Bonn',.42],['Leipzig',.5],['Basel',.5],['Basel',.51],['Basel',.48],['Tribschen',.5],['Vesuvius, from Sorrento',.42],['Rosenlauibad',.5],['St. Moritz',.5],['Venice',.4],['Genoa',.41],['Genoa',.5],['Rapallo',.43],['Tautenburg',.45],['Nice',.55],['Èze',.51],['Sils-Maria',.52],['Surlej',.5],['Chastè, Sils-Maria',.47],['Turin',.45],['Turin',.47],['The Schönburg',.5],['The Saale at Kösen',.5],['Nice',.4]];
function towns(){const a=asp(),o=[];if(!ok)return o;for(const k in TOWNS){const i=s.years.indexOf(Math.floor(+k));if(i<0)continue;const[c,dx,z]=TOWNS[k],[n,u]=NAMES[c],x=(i+(k%1))*SP+dx+(u-.5)*z;o.push([(((x-s.x-s.mx*.004)*s.z)/a+.5)*innerWidth,(.5-((-.215+s.cy*.12+.052+s.my*.003+.04)*s.z-.04))*innerHeight,+k===1878?'Interlaken':n,k]);}return o;}
// how much of the screen he and his crag take up at a given height
function walkerAt(y){const f=fig(),H=innerHeight,q=(1-y/H+s.cy*.10-(s.z-1)*-.02)/f.s,o=q<.41?.41-q:0,at=u=>(.5+f.x)*innerWidth+(u-.5)*f.s*H;return[at(.44-o*.95-(o?.05:0)),at(.60+o*1.0+(q>.44?.02:0))];}
function geography(years){const n=years.length*2,A=new Float32Array(n*8);let L={a:0,w:0,c:.12,d:.8};for(let i=0;i<n;i++){const k=years[i>>1]+(i%2)*.5,t=TOWNS[k];L={...L,a:0,...LAND[k]};A.set(t?[...t,0]:[-1,0,1,0],i*4);A.set([L.a,L.c,L.d,L.w],(n+i)*4);}return[n,A];}
// low hills on the horizon in Saxony, the Jura and Black Forest from Basel, then the Alps
const far=y=>{const e=(a,b)=>{const t=Math.max(0,Math.min(1,(y-a)/(b-a)));return t*t*(3-2*t);};return .06+.34*e(1868,1869.5)+.60*e(1875.6,1877);};
function init(canvas,years,heights){cv=canvas;s.years=years;s.heights=heights;
 gl=cv.getContext('webgl2',{antialias:false,alpha:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});if(!gl)return false;
 const sh=(t,src)=>{const x=gl.createShader(t);gl.shaderSource(x,src);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x;};
 try{pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VERT));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FRAG));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));}catch(e){console.warn('scene',e.message);return false;}
 gl.useProgram(pr);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 'R T CX CY Z V VEIL STAR ASP FS FXO M SUN H N UP MP PR S0 S1 S2 FG RK LT SC W B QM WET FAR EG TW GEO'.split(' ').forEach(k=>U[k]=gl.getUniformLocation(pr,k));
 gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);[works,walker].forEach((art,i)=>{gl.activeTexture(i?gl.TEXTURE0:gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,art());gl.generateMipmap(gl.TEXTURE_2D);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);});gl.uniform1i(U.W,0);gl.uniform1i(U.B,1);
 const tex=(u,f)=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());f();[['MIN_FILTER',u===2?gl.LINEAR_MIPMAP_LINEAR:gl.NEAREST],['MAG_FILTER',u===2?gl.LINEAR:gl.NEAREST],['WRAP_S',gl.CLAMP_TO_EDGE],['WRAP_T',gl.CLAMP_TO_EDGE]].forEach(([k,v])=>gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+k],v));};
 tex(2,()=>{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,shores());gl.generateMipmap(gl.TEXTURE_2D);});
 gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);tex(3,()=>{const[n,A]=geography(years);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,n,2,0,gl.RGBA,gl.FLOAT,A);});gl.uniform1i(U.TW,2);gl.uniform1i(U.GEO,3);gl.activeTexture(gl.TEXTURE0);
 gl.uniform1f(U.QM,years.indexOf(1881));const eg=new Float32Array(160).fill(-1);for(const y in WORKS){const w=WORKS[y],i=years.indexOf(+y);if(i>=0)eg.set([w.x,w.y,w.s,w.c+(w.f?.5:0)],i*4);}gl.uniform4fv(U.EG,eg);
 ok=true;size();return true;}
function size(){const w=innerWidth,h=innerHeight;let k=Math.min(devicePixelRatio||1,1.5);const cap=1500000;k=Math.min(k,Math.sqrt(cap/(w*h)))*scale;cv.width=Math.max(2,w*k|0);cv.height=Math.max(2,h*k|0);if(ok)gl.viewport(0,0,cv.width,cv.height);}
const asp=()=>innerWidth/innerHeight;
const fig=()=>{const a=asp();return a<.8?{s:.74,x:.17}:a<1.25?{s:.86,x:-.10}:{s:.92,x:-.24};};
function draw(){if(!ok)return;const L=light(s.year);const a=asp(),f=fig();
 gl.uniform2f(U.R,cv.width,cv.height);gl.uniform1f(U.T,s.t);gl.uniform1f(U.CX,s.x);gl.uniform1f(U.CY,s.cy);gl.uniform1f(U.Z,s.z);gl.uniform1f(U.V,s.wind);gl.uniform1f(U.VEIL,s.veil);gl.uniform1f(U.STAR,L[10]);gl.uniform1f(U.WET,s.up?0:1);gl.uniform1f(U.FAR,far(s.year));gl.uniform1f(U.ASP,a);gl.uniform1f(U.FS,f.s);gl.uniform1f(U.FXO,f.x);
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
// screen boxes for the parts of a year's scene, for taps
function spots(year){const w=WORKS[year],i=s.years.indexOf(+year),a=asp();if(!ok||!w||i<0)return[];return w.hit.map(([x0,y0,x1,y1])=>{const X=u=>((((i*SP+w.x+(u/512-.5)*w.s-s.x-s.mx*.004)*s.z)/a+.5)*innerWidth),Y=v=>(.5-((-.215+s.cy*.12+w.y+(.75-v/512)*w.s+s.my*.003+.04)*s.z-.04))*innerHeight;return[X(x0),Y(y0),X(x1),Y(y1)];});}
// the colour along the top edge, read straight after a frame is drawn
function top(h=0){if(!ok)return null;const q=new Uint8Array(4),y=Math.max(0,cv.height-2-Math.round(h/innerHeight*cv.height)),o=[];for(let k=0;k<9;k++){gl.readPixels(Math.min(cv.width-1,cv.width*k/8|0),y,1,1,gl.RGBA,gl.UNSIGNED_BYTE,q);o.push([q[0],q[1],q[2]]);}return o.some(c=>c[0]+c[1]+c[2]>0)?o:null;}
return{init,start,size,top,draw,step,peak,spots,towns,walkerAt,WORKS,light,s,SP,yearAt,get ok(){return ok},walker};})();
