// The secret cave: one explorer, simultaneous touch input and explicit ladder movement.
let cfPointers=new Map(),cfKeyboard=new Set(),cfJumpBuffer=0,cfCoyote=0,cfPhysicsRemainder=0,cfCaveHeight=180;
const cfCaveFinds=[
 {id:'tooth',x:458,y:885,type:'tooth',label:'Diente fósil'},
 {id:'bones1',x:748,y:705,type:'bones',label:'Esqueleto'},
 {id:'bones2',x:58,y:345,type:'bones',label:'Esqueleto'},
 {id:'relic1',x:272,y:525,type:'relic',label:'Santo Grial'},
 {id:'relic2',x:677,y:345,type:'relic',label:'Ídolo dorado'},
 {id:'relic3',x:850,y:165,type:'relic',label:'Arca de la Alianza'},
 {id:'santina',x:954,y:165,type:'santina',label:'Virgen de la cueva'}
];
function cfSyncInput(){cfKeys.clear();for(const key of cfPointers.values())cfKeys.add(key);for(const key of cfKeyboard)cfKeys.add(key)}
function cfClearInput(){cfPointers.clear();cfKeyboard.clear();cfKeys.clear();cfJumpBuffer=0}
function cfCaveControlIcon(key){const paths={up:'M12 19V5m-6 6 6-6 6 6',down:'M12 5v14m-6-6 6 6 6-6',left:'M19 12H5m6-6-6 6 6 6',right:'M5 12h14m-6-6 6 6-6 6',jump:'M5 19c0-15 14-15 14 0M14 14l5 5 3-6',inspect:'M16 16l5 5M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14'};return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[key]+'"/></svg>'}
function cfCaveMount(){
 cuadonga9.part='cavePlay';cfCave=cuadonga9.caveState??{x:65,y:885,vx:0,vy:0,ground:true,tooth:false,seen:[],cameraX:0,cameraY:720};cfCave.seen??=[];cfCave.dir??=1;cfClearInput();cfPhysicsRemainder=0;cfCoyote=0;
 screen='caveFinal';app.dataset.screen=screen;
 app.innerHTML='<section class="cf-platform"><div class="cf-cave-stage">'+canvas(200,180,'Jose explora la cueva a la luz de su vela')+exitButton()+'</div><p class="cf-cave-text" hidden aria-live="polite"></p><div class="cf-platform-controls"><div class="cf-dpad">'+['up','left','down','right'].map(k=>'<button data-key="'+k+'" aria-label="'+({up:'Subir',down:'Bajar',left:'Izquierda',right:'Derecha'}[k])+'">'+cfCaveControlIcon(k)+'</button>').join('')+'</div><div class="cf-ps-actions"><button class="cf-inspect ps-triangle" aria-label="Examinar con triángulo">△</button><button class="cf-square ps-square" aria-label="Examinar con cuadrado">□</button><button class="cf-circle ps-circle" aria-label="Saltar con círculo">○</button><button class="cf-jump ps-cross" aria-label="Saltar con equis">×</button></div></div></section>';
 prepareCanvas();
 const bind=(button,key)=>{button.style.touchAction='none';button.onpointerdown=e=>{e.preventDefault();cfPointers.set(e.pointerId,key);button.setPointerCapture?.(e.pointerId);if(key==='jump')cfJumpBuffer=160;cfSyncInput();button.classList.add('pressed')};const release=e=>{cfPointers.delete(e.pointerId);cfSyncInput();button.classList.remove('pressed')};button.onpointerup=button.onpointercancel=button.onlostpointercapture=release};
 for(const b of app.querySelectorAll('[data-key]'))bind(b,b.dataset.key);bind(app.querySelector('.cf-jump'),'jump');bind(app.querySelector('.cf-circle'),'jump');app.querySelector('.cf-square').onclick=cfCaveInspect;app.querySelector('.cf-inspect').onclick=cfCaveInspect;app.querySelector('.leave').onclick=()=>{cfClearInput();confirmExit()};cfCaveDraw(gameNow())
}
if(typeof window!=='undefined'&&window.addEventListener){
 const keys={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',' ':'jump',a:'left',d:'right',w:'up',s:'down'};
 window.addEventListener('keydown',e=>{if(screen!=='caveFinal')return;const key=keys[e.key];if(!key)return;e.preventDefault();if(key==='jump'&&!e.repeat)cfJumpBuffer=160;cfKeyboard.add(key);cfSyncInput()});
 window.addEventListener('keyup',e=>{const key=keys[e.key];if(key){cfKeyboard.delete(key);if(screen==='caveFinal'){e.preventDefault();cfSyncInput()}}});window.addEventListener('blur',cfClearInput);
 document.addEventListener?.('visibilitychange',()=>{if(document.hidden)cfClearInput()})
}
function cfFloorAt(){return true}
function cfPlatformStep(dt){
 const p=cfCave,axis=(cfKeys.has('right')?1:0)-(cfKeys.has('left')?1:0),vertical=(cfKeys.has('down')?1:0)-(cfKeys.has('up')?1:0),ladder=Math.floor(p.x/200)*200+116;
 cfJumpBuffer=Math.max(0,cfJumpBuffer-dt);cfCoyote=p.ground?100:Math.max(0,cfCoyote-dt);
 const onLadder=Math.abs(p.x-ladder)<22;
 if(onLadder&&vertical){p.climbing=true;p.ground=false}
 if(p.climbing&&!onLadder)p.climbing=false;
 if(cfJumpBuffer>0&&(p.ground||cfCoyote>0||p.climbing)){p.vy=-.245;p.ground=false;p.climbing=false;cfJumpBuffer=0;cfCoyote=0}
 p.vx=axis;if(axis)p.dir=axis;
 p.x=Math.max(12,Math.min(988,p.x+axis*dt*.09));
 if(p.climbing){if(axis){if(Math.abs(p.x-ladder)>21)p.climbing=false}else p.x+=(ladder-p.x)*Math.min(1,dt*.025);p.vy=0;if(vertical)p.y+=vertical*dt*.085;}
 else {const oldY=p.y;p.vy+=dt*.00055;p.y+=p.vy*dt;p.ground=false;for(const floor of cfLandings(p.x))if(oldY<=floor+.01&&p.y>=floor&&p.vy>=0){p.y=floor;p.vy=0;p.ground=true;break}}
 p.y=Math.max(38,Math.min(885,p.y));if(p.y>=885){p.ground=true;p.vy=0}
}
function cfPlatformTick(now,dt){if(screen!=='caveFinal')return;cfPhysicsRemainder+=Math.max(0,Math.min(120,dt));while(cfPhysicsRemainder>=8){cfPlatformStep(8);cfPhysicsRemainder-=8}const p=cfCave,h=cfCaveHeight;
 const gx=Math.max(0,Math.min(800,p.x-100)),gy=Math.max(0,Math.min(Math.max(0,900-h),p.y-h*.73));const ease=1-Math.exp(-Math.min(120,dt)/110);p.cameraX+=(gx-p.cameraX)*ease;p.cameraY+=(gy-p.cameraY)*ease;cuadonga9.caveState=p;cfCaveDraw(now);cfChiptune(now)
}
function cfNearCaveFind(){const p=cfCave;return cfCaveFinds.filter(o=>!(o.id==='tooth'&&p.tooth)&&Math.abs(o.x-p.x)<58&&Math.abs(o.y-p.y)<82).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0]}
function cfSkeleton(x,y){
 ctx.save();ctx.translate(x,y);ctx.rotate(-.08);const bone='#c6bda0',shade='#807e6c';
 ctx.beginPath();ctx.ellipse(-10,-8,4,5,-.4,0,Math.PI*2);ctx.fillStyle=bone;ctx.fill();river18Circle(-11,-9,1.3,'#363e38');river18Circle(-8,-9,1.1,'#363e38');poly([[-10,-7],[-9,-5],[-8,-7]],shade);line([[-12,-4],[-7,-4]],bone,1.4);for(let i=0;i<4;i++)line([[-11+i,-4],[-11+i,-3]],shade,.4);
 line([[-6,-7],[6,-4],[14,-3]],bone,1.2);for(let i=0;i<6;i++){river18Circle(-4+i*2,-6+i*.3,.8,shade);ctx.beginPath();ctx.ellipse(-3+i*1.8,-5,2.4,4-i*.2,-.4,0,Math.PI*1.75);ctx.strokeStyle=bone;ctx.lineWidth=.8;ctx.stroke()}
 line([[10,-5],[14,-7],[17,-3],[13,0],[10,-5]],bone,1.2);for(const a of [[[0,-9],[-3,-15],[-9,-12]],[[0,-2],[3,3],[8,1]],[[15,-4],[23,-7],[30,-3]],[[14,-1],[22,3],[31,2]]]){line(a,shade,2);line(a,bone,1.2)}for(let i=0;i<4;i++)line([[-9,-12],[-12-i*.6,-11+i*.5]],bone,.5);for(let i=0;i<3;i++)line([[31,2],[34,1+i*.7]],bone,.6);ctx.restore()
}
function cfCaveDraw(t){
 const p=cfCave,box=ctx.canvas?.getBoundingClientRect?.();cfCaveHeight=box?.width&&box?.height?Math.max(140,200*box.height/box.width):180;const h=cfCaveHeight;if(ctx.canvas){const height=Math.round(h*density);if(ctx.canvas.height!==height)ctx.canvas.height=height}ctx.setTransform(density,0,0,density,0,0);
 rect(0,0,200,h,'#353d36');const cx=p.cameraX,cy=p.cameraY;ctx.save();ctx.translate(-cx,-cy);
 const r0=Math.max(0,Math.floor(cy/180)),r1=Math.min(4,Math.floor((cy+h)/180)),c0=Math.max(0,Math.floor(cx/200)),c1=Math.min(4,Math.floor((cx+200)/200));
 for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++){const x=c*200,y=r*180;for(let i=0;i<24;i++){const xx=x+i*37%200,yy=y+i*53%180;poly([[xx,yy],[xx+19,yy-5],[xx+29,yy+11],[xx+3,yy+24]],i%2?'#4b5345':'#3e493e');line([[xx+2,yy+2],[xx+16,yy-1]],'#69715b',.5)}rect(x,y+165,200,15,'#636d52');line([[x,y+165],[x+200,y+165]],'#a39c72',1.2);for(let i=0;i<11;i++)rect(x+i*19,y+170,14,3,'#4e5c46');
 const l=cfLadder(c,r);for(const xx of [l.x-5,l.x+5])line([[xx,y],[xx,y+180]],'#a18b5c',1.8);for(let yy=y;yy<y+180;yy+=7)line([[l.x-5,yy],[l.x+5,yy]],'#d2b37a',1.2);rect(x+25,y+92,43,5,'#667453');rect(x+158,y+114,32,5,'#667453');}
 for(const o of cfCaveFinds){if(o.x<cx-40||o.x>cx+240||o.y<cy-60||o.y>cy+h+40)continue;if(o.type==='tooth'){if(p.tooth)continue;poly([[o.x-9,o.y-1],[o.x,o.y-20],[o.x+9,o.y-1],[o.x,o.y-5]],'#e3d8b3');line([[o.x-9,o.y-1],[o.x+9,o.y-1]],'#8b8268',1.4)}else if(o.type==='bones')cfSkeleton(o.x,o.y-2);else if(o.type==='santina'){rect(o.x-26,o.y-7,52,7,'#a4a184');c9Santina(o.x,o.y-8,.85)}else{cfGoldenRelic(o.x,o.y,o.id,t)}}
 const dir=p.dir??1;figure(2,p.x,p.y,.74,dir,false,p.vx?Math.sin(t/120):0,{plain:true,noPack:true,smoothPosition:true,hands:{1:[10,-24]},gripSides:[1]});cfCandle(p.x+dir*7.4,p.y-20,t);
 if(t%6000<2600){const x=cx+200-(t%2600)/13,y=cy+35+Math.sin(t/160)*6;poly([[x,y],[x-8,y-6],[x-5,y+2],[x,y+3],[x+5,y+2],[x+8,y-6]],'#252d30')}
 ctx.restore();ctx.save();const light=ctx.createRadialGradient(p.x-cx+dir*7,p.y-cy-20,15,p.x-cx+dir*7,p.y-cy-20,104);light.addColorStop(0,'rgba(0,0,0,0)');light.addColorStop(.58,'rgba(0,0,0,.2)');light.addColorStop(1,'rgba(0,0,0,.94)');ctx.fillStyle=light;ctx.fillRect(0,0,200,h);ctx.restore();
 const near=cfNearCaveFind(),button=app.querySelector('.cf-inspect');if(button){button.classList?.toggle?.('available',!!near);button.setAttribute('aria-label',near?'Examinar · '+near.label:'Examinar');button.title=near?.label??'Examinar'}
}
function cfCaveInspect(){const p=cfCave,o=cfNearCaveFind(),el=app.querySelector('.cf-cave-text');let text='Acércate a un hallazgo y pulsa Examinar.';if(o){if(o.type==='santina'){cfClearInput();return cfWishes(0)}if(o.type==='tooth'){p.tooth=true;text='Jose recoge un gran diente de tiburón fósil. Lo guarda para estudiarlo al salir.';playEffect('success')}else if(o.type==='bones')text='Un cráneo, costillas y huesos humanos descansan en la roca. Jose: «Este también dijo que conocía un atajo». ';else text=o.id==='relic1'?'Un cáliz de oro: el Santo Grial. Su superficie resplandece a la luz de la vela.':o.id==='relic2'?'Un ídolo dorado de sonrisa inquietante. Jose decide no tocarlo: seguro que hay una trampa.':'El Arca de la Alianza, custodiada por dos querubines de oro. Mejor dejar la tapa cerrada.';if(!p.seen.includes(o.id))p.seen.push(o.id)}el.textContent=text;el.hidden=false;cuadonga9.caveState=p}
