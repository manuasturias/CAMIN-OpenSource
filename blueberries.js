const blueberryDuration=60000;
const blueberryTarget=100;
const blueberryTraySize=20;
const blueberryFallTime=1700;
const blueberryTrayColors=['#e1c499','#c9d48c','#b7d9d9','#e6a8a1','#cab1e6'];
let blueberryRun;

function showBlueberryTrail(){globalThis.musicCue?.('berries');
 const duration=6000;
 specialScene('Jose','Como me apetecerían ahora unos arándanos.',time=>{
  if(time>=duration){drawBlueberryArrival();return}
  const t=still.matches?4000:time;
  drawBlueberryCountryside(174,t);
  const hill=x=>131+Math.sin((x-t*.018)/26)*10;
  const path=Array.from({length:31},(_,i)=>[i*7,hill(i*7)]);
  poly([...path,[210,174],[0,174]],'#628552');
  line(path,'#bb9d71',6);
  for(const [i,id] of staffHikers.entries()){
   const x=30+i*33+Math.sin(t/2100)*4;
   const mouth=id===2&&!still.matches&&time<duration?[.25,1.25,.65,0][Math.floor(t/120)%4]:0;
   drawAmandiHiker(id,x,hill(x),.74,1,time<duration?t:0,mouth);
  }
 },[['COMPRAR ARÁNDANOS',showBlueberryVendor]],true,'staff-trail',174);
 app.querySelector('.speech').dataset.speaker='2';
 const controls=app.querySelector('.story-buttons');
 controls.hidden=true;
 sceneCue={delay:duration,action:()=>{
  showBlueberryClock('14:30');
  drawBlueberryArrival();
  controls.hidden=false;
 }};
}
function drawBlueberryArrival(){
 drawBlueberryCountryside(174,0);
 rect(0,132,200,42,'#628552');
 poly([[0,148],[43,143],[110,149],[200,143],[200,157],[117,164],[24,156],[0,160]],'#bb9d71');
 ctx.save();ctx.translate(22,15);ctx.scale(.78,.78);
 drawBlueberryMarketStall();
 for(const [i,color] of blueberryTrayColors.entries())drawBlueberryTray(44+i*28,109,.58,color,20);
 ctx.restore();
 for(const [i,id] of staffHikers.entries())drawAmandiHiker(id,27+i*36,151+(i%2)*7,.76,i>2?-1:1,0);
}
function drawBlueberryCountryside(h,time){
 mountains(200,h,true);
 ctx.beginPath();ctx.arc(157,h*.15,11,0,Math.PI*2);ctx.fillStyle='#edcf76';ctx.fill();
 for(const [x,y] of [[18,h*.12],[74,h*.21],[126,h*.07]]){
  const drift=Math.sin(time/2700+x)*5;
  poly([[x-10+drift,y],[x-6+drift,y-4],[x+1+drift,y-5],[x+8+drift,y-2],[x+16+drift,y-1],[x+17+drift,y+3],[x-10+drift,y+3]],'#dce5cc');
 }
 for(let i=0;i<12;i++)tree(i*19-15,h*.50+(i%4)*9,true,Math.sin(time/740+i));
}
function showBlueberryClock(time=trailSavePoints.blueberryVictory.time){
 const clock=document.createElement('time');
 clock.className='place';clock.textContent=time;
 app.querySelector('.story-scene').append(clock);
}
function showBlueberryVendor(){globalThis.musicCue?.('berries');
 specialScene('Granjero','Lo siento, gente, acabo de vender mi última tarrina de arándanos. Pero podéis recolectarlos vosotros mismos, os haré un buen precio.',drawBlueberryVendor,[['RECOLECTAR ARÁNDANOS',showBlueberryInstructions]]);
 showBlueberryClock();
}
function showBlueberryInstructions(){globalThis.musicCue?.('berries');
 specialScene('Granjero','Desliza la tarrina a derecha e izquierda para recolectar los arándanos. Cuidado con las arañas que caen, si te pican tres veces mueres.',drawBlueberryVendor,[['RECOLECTAR ARÁNDANOS',startBlueberryPicking]]);
 showBlueberryClock();
}
function drawBlueberryStand(){
 drawBlueberryCountryside(138,0);
 drawBlueberryMarketStall();
}
function drawBlueberryMarketStall(){
 rect(17,27,5,100,'#694835');rect(177,27,5,100,'#694835');
 rect(21,48,156,75,'#6d6144');rect(21,111,156,19,'#ac7952');
 poly([[11,28],[30,12],[169,12],[190,28]],'#3c6b61');
 for(let x=19;x<183;x+=20)poly([[x,27],[x+13,13],[x+22,13],[x+12,27]],'#87a98a');
 rect(11,28,179,18,'#4b684e');
 avLabel('Arándanos El Cierrón',100,40,'#fff3ce',9);
 for(const x of [33,152]){
  rect(x,92,24,14,'#bb8d62');line([[x,95],[x+24,95]],'#654c3a',1.1);
 }
}
function drawBlueberryVendor(time,jump=0){
 drawBlueberryStand();
 ctx.save();ctx.translate(100,54-jump);ctx.scale(2.62,2.62);
 const skin='#d8a77c',shirt='#b66550';
 drawPortraitBody(-1,time,{hands:{[-1]:[-10,24],1:[10,24]}},shirt,skin);
 ctx.save();ctx.beginPath();ctx.moveTo(-8,14);ctx.lineTo(8,14);ctx.lineTo(9,30);ctx.lineTo(-9,30);ctx.clip();
 for(const x of [-6,-2,2,6])rect(x,14,.65,16,'#efd5a4');
 for(const y of [16,19,22,25,28])rect(-9,y,18,.75,'#724847');
 ctx.restore();
 poly([[-7,14],[-5,14],[-4,20],[4,20],[5,14],[7,14],[6,22],[7,30],[-7,30],[-6,22]],'#486e93');
 rect(-3,23,6,4,'#6589a8');rect(-4.5,20,.9,.9,'#e5be76');rect(3.8,20,.9,.9,'#e5be76');
 poly([[-5.8,1],[-4,-1],[4,-1],[5.8,1],[5.5,8],[3.2,11],[-2.8,11],[-5.5,8]],skin);
 rect(-3.6,4,1.5,.95,'#3c312d');rect(2.1,4,1.5,.95,'#3c312d');
 poly([[-3.8,7.1],[-1.4,5.9],[0,6.4],[2,6],[3.8,7.4],[.5,8.2],[-1,7.9]],'#775542');
 line([[-1.8,8.8],[0,9.2+Math.sin(time/85)*.6],[1.9,8.8]],'#744936',.7);
 poly([[-9,2],[-7,.1],[-4.8,-.4],[-3.7,-5],[3.7,-5],[5.3,-.7],[7.1,.2],[9,1.7],[6.5,3],[-6.7,3]],'#e4be6a');
 line([[-5,.9],[5,.8]],'#ab773a',1);
 line([[-2.8,-3.8],[2.7,-3.8]],'#f5d994',.75);
 ctx.restore();
}
function startBlueberryPicking(){
 const lanes=[28,76,124,172];
 let lane=Math.floor(Math.random()*lanes.length);
 const drops=Array.from({length:180},(_,i)=>{
  // Small groups give the player time to cross the screen before following the next drop.
  if(i>0&&i%3===0)lane=(lane+1+Math.floor(Math.random()*(lanes.length-1)))%lanes.length;
  const x=lanes[lane]+(Math.random()-.5)*26;
  return {x,at:1800+i*(58000/179),spider:false};
 });
 for(let at=5000;at<=blueberryDuration;at+=5000){
  const nearest=drops[Math.min(179,Math.round((at-1800)*179/58000))];
  const x=Math.max(14,Math.min(186,nearest.x+(Math.random()<.5?-1:1)*13));
  const triple=at===20000||at===35000||at===50000;
  const positions=triple?[30,100,170].map(lane=>lane+(Math.random()-.5)*12):[x];
  for(const position of positions)drops.push({x:position,at,spider:true});
 }
 drops.sort((a,b)=>a.at-b.at);
 blueberryRun={start:gameNow(),x:100,lives:3,caught:0,index:0,hit:-Infinity,drops,pointer:null};
 screen='blueberry-pick';app.dataset.screen=screen;
 app.innerHTML='<section class="story-scene blueberry-play">'+canvas(200,245,'Recoge arándanos moviendo la tarrina','blueberry-field')+exitButton()+
  '<div class="descent-hud blueberry-hud"><span class="descent-hearts" role="status"></span><span class="blueberry-count"></span><time class="descent-clock" aria-label="Tiempo restante">1:00</time></div>'+
  '<div class="panel blueberry-trays" aria-label="Tarrinas recogidas">'+Array.from({length:5},(_,i)=>
   '<span role="img" aria-label="Tarrina '+(i+1)+' vacía">'+iconMarkup('<path d="M3 8h18m-16 1 2 11h10l2-11M9 13l.5 4m5.5-4-.5 4"/><path d="M8 7c0-3 5-3 5 0m0 0c0-2 4-2 4 0"/>')+'</span>').join('')+'</div></section>';
 prepareCanvas();
 app.querySelector('.leave').onclick=confirmExit;
 const field=app.querySelector('canvas');
 blueberryRun.ui={field,hearts:app.querySelector('.descent-hearts'),clock:app.querySelector('.descent-clock'),
  count:app.querySelector('.blueberry-count'),trays:[...app.querySelectorAll('.blueberry-trays span')]};
 field.tabIndex=0;
 field.onpointerdown=event=>{
  if(blueberryRun.pointer!==null)return;
  blueberryRun.pointer=event.pointerId;field.setPointerCapture(event.pointerId);
  moveBlueberryTray(event);
 };
 field.onpointermove=event=>{if(event.pointerId===blueberryRun.pointer)moveBlueberryTray(event)};
 field.onpointerup=field.onpointercancel=field.onlostpointercapture=event=>{
  if(event.pointerId===blueberryRun.pointer)blueberryRun.pointer=null;
 };
 field.onkeydown=event=>{
  if(!['ArrowLeft','ArrowRight'].includes(event.key))return;
  event.preventDefault();moveBlueberryTrayTo(blueberryRun.x+(event.key==='ArrowLeft'?-12:12));
 };
 tickBlueberries(gameNow());window.scrollTo(0,0);
}
function moveBlueberryTray(event){
 const box=event.currentTarget.getBoundingClientRect();
 if(box.width)moveBlueberryTrayTo((event.clientX-box.left)/box.width*200);
}
function moveBlueberryTrayTo(x){
 const now=gameNow();
 tickBlueberries(now);
 if(screen==='blueberry-pick'&&blueberryRun.wonAt===undefined)blueberryRun.x=Math.max(16,Math.min(184,x));
}
function tickBlueberries(now){
 const run=blueberryRun,elapsed=Math.min(blueberryDuration,Math.max(0,now-run.start));
 if(run.wonAt!==undefined&&now-run.wonAt>=450){showBlueberryReward();return}
 while(run.wonAt===undefined&&run.index<run.drops.length&&run.drops[run.index].at<=elapsed){
  const item=run.drops[run.index++];
  if(Math.abs(run.x-item.x)>17)continue;
  if(item.spider){
   run.hit=item.at;run.lives--;playEffect('slap');
   if(!run.lives){showBlueberryFailure('Las arañas te han picado tres veces.');return}
  }else{
   run.caught++;
   if(run.caught%blueberryTraySize===0)playEffect('success');
   if(run.caught===blueberryTarget)run.wonAt=now;
  }
 }
 if(elapsed>=blueberryDuration&&run.wonAt===undefined){showBlueberryFailure('Se acabó el tiempo. Quedaron tarrinas por llenar.');return}
 const seconds=Math.ceil((blueberryDuration-elapsed)/1000);
 const time=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
 if(run.ui.clock.textContent!==time)run.ui.clock.textContent=time;
 const count=run.caught+' / '+blueberryTarget;
 if(run.ui.count.textContent!==count)run.ui.count.textContent=count;
 const hearts='♥'.repeat(run.lives)+'♡'.repeat(3-run.lives);
 if(run.ui.hearts.textContent!==hearts){
  run.ui.hearts.textContent=hearts;run.ui.hearts.setAttribute('aria-label',run.lives+' vidas');
 }
 run.ui.trays.forEach((tray,i)=>{
  const filled=run.caught>=(i+1)*blueberryTraySize;
  if(filled&&!tray.classList.contains('filled')){
   tray.classList.add('filled');tray.setAttribute('aria-label','Tarrina '+(i+1)+' llena');
  }
 });
 drawBlueberryPicking(run,elapsed);
}
function drawBlueberryPicking(run,time){
 const field=run.ui.field,box=field.getBoundingClientRect();
 if(!box.width||!box.height)return;
 const pixels=Math.max(1,Math.round(box.height/box.width*200*density));
 if(field.height!==pixels)field.height=pixels;
 ctx.setTransform(density,0,0,density,0,0);ctx.imageSmoothingEnabled=false;
 const height=pixels/density,catchY=height-27;
 drawBlueberryCountryside(height,0);
 rect(0,height*.39,200,height*.61,'#42634a');
 for(let i=0;i<70;i++){
  const x=seed(i+983)*200,y=height*.41+seed(i+612)*height*.57;
  rect(x,y,3+seed(i+453)*6,1,i%2?'#57805a':'#365941');
 }
 // Lift the active fruit and spiders away from the foliage with a light outline.
 for(let i=run.index;i<run.drops.length;i++){
  const item=run.drops[i],until=item.at-time;
  if(until>blueberryFallTime)break;
  const y=catchY-(catchY-50)*until/blueberryFallTime;
  if(item.spider){
   ctx.save();ctx.translate(item.x,y);
   for(const side of [-1,1])for(let leg=0;leg<4;leg++){
    const dy=leg*2-3;
    line([[side*2,dy],[side*5.5,dy-1.5],[side*7,dy+1]],'#e3c6a3',1.9);
    line([[side*2,dy],[side*5.5,dy-1.5],[side*7,dy+1]],'#422b29',.9);
   }
   rect(-3,-4,6,8,'#402b2c');rect(-2,-2,4,4,'#c76350');
   ctx.restore();
  }else drawBlueberry(item.x,y,1);
 }
 drawBlueberryTray(run.x,catchY+3,1.85,blueberryTrayColors[Math.min(4,Math.floor(run.caught/blueberryTraySize))],run.wonAt===undefined?run.caught%blueberryTraySize:blueberryTraySize);
 if(time-run.hit<480)rect(run.x-20,catchY+1,40,2,'#f28d82');
}
function drawBlueberry(x,y,size){
 ctx.save();ctx.translate(x,y);ctx.scale(size,size);
 poly([[-4,0],[-3,-3],[0,-4],[3,-3],[4,0],[2,3],[-2,3]],'#28294e');
 poly([[-3,0],[-2,-2],[0,-3],[2,-2],[3,0],[1,2],[-2,2]],'#8993d2');
 rect(-.9,-2.1,2,1.15,'#373f74');
 ctx.restore();
}
function drawBlueberryTray(x,y,size,color,count){
 ctx.save();ctx.translate(x,y);ctx.scale(size,size);
 poly([[-10,0],[10,0],[8,7],[-8,7]],'#4b3c3c');
 poly([[-9,1],[9,1],[7,6],[-7,6]],color);
 for(const dx of [-4,0,4])line([[dx,2],[dx,5]],'#725251',.6);
 for(let i=0;i<Math.min(7,Math.ceil(count/3));i++)drawBlueberry(-6+i*2,1-i%2,.40);
 line([[-10,0],[10,0]],'#f6e3b7',1);
 ctx.restore();
}
function showBlueberryFailure(copy){
 gameOverScene(copy,time=>{
  drawBlueberryStand();
  ctx.save();ctx.globalAlpha=still.matches?1:Math.min(1,time/1250);
  rect(0,0,200,138,'#000');ctx.restore();
 },[['REINTENTAR',startBlueberryPicking],['ME RINDO',cover]]);
}
function showBlueberryReward(){globalThis.musicCue?.('berries');
 if(typeof completeMinigame==='function'&&completeMinigame('berries'))return;
 playEffect('success');
 specialScene('Granjero','¡ENHORABUENA! Lo habéis conseguido, parece que lo lleváis haciendo toda la vida.',time=>{
  drawBlueberryVendor(time,still.matches?0:Math.abs(Math.sin(time/235))*13);
  const colors=['#ffe18b','#eb9190','#a3dfb2','#aebcf0'];
  for(let i=0;i<54;i++){
   const x=seed(i+751)*200+Math.sin(time/325+i)*4;
   const y=(seed(i+341)*140+time*(.035+seed(i+51)*.05))%143;
   rect(x,y,2+seed(i+71)*2,1.8,colors[i%colors.length]);
  }
 },[['GUARDAR',()=>saveTrailCheckpoint('blueberryVictory')],['PAGAR LOS ARÁNDANOS',showBlueberryPrice]],true,'bus-prize');
 showBlueberryClock();
}
function showBlueberryPrice(){globalThis.musicCue?.('berries');
 specialScene('Granjero','Serían 20 € por cesta, pero por haberlos recogido vosotros, os lo dejo en 99 € todas las tarrinas. Muchas gracias, acepto Bizum.',drawBlueberryVendor,
  ['Mariño','Vítor','Jose'].map(name=>['Paga '+name,()=>showBlueberryHandout(name)]));
 showBlueberryClock();
}
function showBlueberryHandout(payer){globalThis.musicCue?.('berries');
 playEffect('coins');
 specialScene('Granjero','Gracias, '+payer+'. Una tarrina para cada uno. ¡Buen camín!',time=>{
  drawBlueberryVendor(time);
  for(const [i,color] of blueberryTrayColors.entries()){
   drawBlueberryTray(40+i*30,119,.98,color,20);
  }
 },[['A BRECEÑA',showBrecenaArrival]]);
 showBlueberryClock();
}
