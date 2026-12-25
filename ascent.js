const ascentHikers={
 4:{name:'Pilo',food:'patatitas',drink:'Trina',icons:['chips','trina']},
 1:{name:'Miguel',food:'hamburguesa',drink:'agua',icons:['burger','water']},
 3:{name:'Vítor',food:'fabada',drink:'sidrina',icons:['fabada','cider']}
};
const ascentDuration=32000;
let ascent;
const trailSavePoints={
 busVictory:{title:'Autobús a Xixón (minijuego superado)',time:'8:30',resume:showBusPrize},
 joseQuizVictory:{title:'El Güeyu de Deva (JoseQuiz superado)',time:'9:45',resume:showJoseQuizPrize},
 staffVictory:{title:'Camino al Alto la Cruz (bastón tallado)',time:'10:45',resume:givePiloStaff},
 descentVictory:{title:'Bajada al río (minijuego superado)',time:'12:20',resume:()=>showDescentReward()},
 miguelVictory:{title:'Camino a Breceña (minijuego superado)',time:'15:00',resume:()=>showMiguelReward(),keyPieces:3},
 blueberryVictory:{title:'El Cierrón (arándanos recogidos)',time:'16:00',resume:()=>showBlueberryReward(),keyPieces:3},
 alto:{title:'Alto la Cruz (inicio de la ascensión)',time:'11:00',resume:showAltoDeLaCruz},
 summit:{title:'Alto la Cruz (cima)',time:'11:45',resume:save=>showAscentReward(save.hiker)},
 river:{title:'Bajada al río',time:'12:00',resume:()=>showRiverDescent()},
 picnic:{title:'Intermedio para comer',time:'12:20',resume:()=>showForestPicnic()},
 picnicEnd:{title:'Fin del intermedio para comer',time:'12:40',resume:()=>showPicnicFarewell()}
};
for(const [key,point] of Object.entries(trailSavePoints)){
 scenarios[key]={...point,validate:save=>Number.isFinite(save.savedAt)&&
  (save.time===point.time||(key==='blueberryVictory'&&save.time==='14:30')||(key==='picnic'&&save.time==='12:00')||(['alto','river','picnic'].includes(key)&&save.time==='9:20'))&&
  (key!=='summit'||Object.hasOwn(ascentHikers,save.hiker))};
}
function saveTrailCheckpoint(scenario,hiker){
 const feedback=app.querySelector('.save-feedback');
 const {time,keyPieces=2}=trailSavePoints[scenario];
 try{
  localStorage.setItem(saveKey,JSON.stringify([{scenario,time,savedAt:Date.now(),keyPieces,hiker},...readSavedGames()]));
  feedback.textContent='Partida guardada · '+time;
 }catch(error){feedback.textContent=saveFailureMessage(error)}
}
function chooseAscentHiker(){globalThis.musicCue?.('ascent');
 const options=[[4,'Pilo'],[0,'Mariño'],[1,'Miguel'],[2,'Jose'],[3,'Vítor'],[-1,'Cuervo']];
 specialScene('Jose','Ya solo nos queda la última cuesta para coronar el Alto la Cruz. ¿A quién quieres echarle una mano para que la subida se le haga más llevadera?',time=>closePortrait(2,time),options.map(([id,name])=>[name,()=>chooseAscentRoute(id)]));
 const controls=app.querySelector('.story-buttons');
 controls.classList.add('ascent-people');
 Array.from(controls.children).forEach((button,i)=>{
  const [id,name]=options[i];
  button.className='icon-button ascent-face';button.setAttribute('aria-label',name);button.title=name;
  button.innerHTML=canvas(36,36,name);
  ctx.save();
  const sceneContext=ctx;
  ctx=button.querySelector('canvas').getContext('2d');
  ctx.setTransform(density,0,0,density,0,0);
  if(id<0)drawRaven(17,18,.73,0);
  else{ctx.translate(18,11);ctx.scale(1.8,1.8);drawFace(id,0,people[id].skin,true)}
  ctx=sceneContext;ctx.restore();
 });
}
function chooseAscentRoute(id){globalThis.musicCue?.('ascent');
 const back=['ELIGE A OTRO PERSONAJE',chooseAscentHiker];
 const hiker=ascentHikers[id];
 if(hiker){
  specialScene(hiker.name,'Gracias por elegirme. Dame de comer o de beber cuando la flecha de la barra correspondiente entre en la franja roja. Para el hambre, '+hiker.food+'. Para la sed, '+hiker.drink+'.',time=>closePortrait(id,time),[['¡VAMOS!',()=>startAscent(id)],back]);
  return;
 }
 if(id===0){
  specialScene('Mariño','Yo hace dos horas que subí para poder grabar un plano general de la ascensión.',()=>{
   drawAscentTerrain(3);
   tree(100,83,true);figure(0,100,54,.58);
  },[back],true,'ascent-raven');return;
 }
 if(id===2){
  specialScene('Jose','No necesito ayuda de nadie para subir este repechín.',time=>{
   closePortrait(2,time);
   for(let i=0;i<8;i++)rect(68+i*9,36+(time/30+i*11)%45,2,4,'#b9e4eb');
  },[back]);return;
 }
 playEffect('crow');
 specialScene('Cuervo','Evidentemente, el cuervo no necesita ayuda. Puede subir volando sin inmutarse.',time=>{
  drawAscentTerrain(3);
  const t=Math.min(1,(still.matches?2100:time)/2100);
  const landingX=165,landingY=ascentSlope(landingX,3)-42;
  drawRaven(19+t*(landingX-19),104+t*(landingY-104)-22*Math.sin(Math.PI*t),.8,t===1?0:time);
 },[back],true,'ascent-raven');
}
function startAscent(id){
 const hiker=ascentHikers[id];
 ascent={id,start:gameNow()+3500,lives:3,lastRelief:0,meters:[{window:-1,hit:false},{window:-1,hit:false}]};
 screen='ascent';app.dataset.screen=screen;
 app.innerHTML='<section class="story-scene ascent-play">'+canvas(200,138,'Sendero de ascensión al Alto la Cruz','ascent-landscape')+exitButton()+'<div class="ascent-hearts" role="status"></div><div class="ascent-countdown" role="status" aria-live="assertive"><strong>3</strong></div>'+
  ['hunger','thirst'].map((kind,i)=>'<div class="ascent-meter '+kind+'" role="meter" aria-label="'+(i?'Sed':'Hambre')+'" aria-valuemin="0" aria-valuemax="100"><i class="ascent-zone"></i><span class="ascent-pointer" aria-hidden="true">'+(i?'▶':'◀')+'</span></div>').join('')+
  '<div class="panel ascent-controls">'+[hiker.food,hiker.drink].map((label,i)=>'<div><button type="button" class="icon-button '+(i?'drink':'eat')+'" aria-label="'+label+'">'+ascentItemIcon(hiker.icons[i])+'</button></div>').join('')+'</div></section>';
 prepareCanvas();app.querySelector('.leave').onclick=confirmExit;
 app.querySelector('.eat').onclick=()=>feedAscent(0);
 app.querySelector('.drink').onclick=()=>feedAscent(1);
 ascent.ui={hearts:app.querySelector('.ascent-hearts'),meters:Array.from(app.querySelectorAll('.ascent-meter')).map(el=>({el,zone:el.firstElementChild,pointer:el.lastElementChild})),buttons:[app.querySelector('.eat'),app.querySelector('.drink')]};
 tickAscent(gameNow());window.scrollTo(0,0);
}
function ascentTiming(elapsed,index){
 const progress=Math.min(1,elapsed/ascentDuration);
 const half=.18-.065*progress;
 const phase=.47*progress+.38+(elapsed/5600)*(1+.18*progress)+index*.25;
 const fraction=phase%1;
 const triangle=1-Math.abs(2*fraction-1);
 const value=index?triangle+.035*Math.sin(2*Math.PI*triangle):triangle;
 const open=Math.abs(value-.5)<=half;
 return {value,half,window:open?Math.floor(phase*2):-1};
}
function feedAscent(index){
 if(screen!=='ascent'||gameNow()<ascent.start)return;
 const elapsed=gameNow()-ascent.start, meter=ascent.meters[index];
 tickAscent(ascent.start+elapsed);
 if(screen!=='ascent'||(meter.pressedUntil??0)>elapsed)return;
 meter.pressedUntil=elapsed+220;ascent.lastRelief=elapsed;
 ascent.ui.buttons[index].dataset.pressed='true';
 if(meter.window>=0&&meter.hit)return;
 if(ascentTiming(elapsed,index).window>=0){meter.hit=true;playEffect('success')}
 else loseAscentLife();
}
function loseAscentLife(){
 ascent.lives--;playEffect('tap');
 if(ascent.lives<=0)showAscentFailure(ascent.id);
}
function tickAscent(now){
 const remaining=ascent.start-now,ready=remaining>0;
 const countdown=app.querySelector('.ascent-countdown');
 if(countdown){
  countdown.hidden=!ready;
  const label=remaining>2500?'3':remaining>1500?'2':remaining>500?'1':'¡YA!';
  const number=countdown.firstElementChild;
  if(ready&&number.textContent!==label)number.textContent=label;
 }
 for(const button of ascent.ui.buttons)button.disabled=ready;
 const elapsed=Math.max(0,now-ascent.start);
 for(let i=0;i<2;i++){
  const timing=ascentTiming(elapsed,i),meter=ascent.meters[i],ui=ascent.ui.meters[i];
  if(meter.window!==timing.window){
   if(meter.window>=0&&!meter.hit)loseAscentLife();
   if(screen!=='ascent')return;
   meter.window=timing.window;meter.hit=false;
  }
  ui.zone.style.height=timing.half*200+'%';ui.pointer.style.top=(1-timing.value)*100+'%';
  ui.el.setAttribute('aria-valuenow',Math.round(timing.value*100));
  ascent.ui.buttons[i].dataset.pressed=String(elapsed<(meter.pressedUntil??0));
 }
 const hearts='♥'.repeat(ascent.lives)+'♡'.repeat(3-ascent.lives);
 if(ascent.ui.hearts.textContent!==hearts)ascent.ui.hearts.textContent=hearts;
 if(elapsed>=ascentDuration){showAscentSummit(ascent.id);return}
 const paint=()=>{
 const progress=elapsed/ascentDuration*4;
 const section=Math.floor(progress);
 drawAscentTerrain(section);
 const x=20+154*(progress-section),y=ascentSlope(x,section);
 const tilt=Math.min(.32,(elapsed-ascent.lastRelief)/12500);
 ctx.save();ctx.translate(x,y);ctx.rotate(tilt);
 figure(ascent.id,0,0,.72,1,false,Math.sin(elapsed/140)*1.8,{staff:true,plainStaff:ascent.id!==4,time:elapsed/1000});
 ctx.restore();
 };
 if(typeof fullSceneArt==='function')fullSceneArt(paint,elapsed,138);else paint();
}
function ascentSlope(x,section){
 return 134-x*(.23+section*.02);
}
function drawAscentTerrain(section){
 mountains(200,138,true);
 const peak=86+section*19;
 poly([[0,110],[peak,18],[200,61],[200,138],[0,138]],'#526963');
 poly([[peak,18],[200,61],[200,138],[peak+27,138]],'#3a5751');
 const path=Array.from({length:11},(_,i)=>[i*20,ascentSlope(i*20,section)]);
 poly([...path,[200,138],[0,138]],['#55734d','#536947','#617055','#687363'][section]);
 line(path,'#bc9d70',5);
 for(let i=0;i<12;i++){
  const x=seed(section*21+i+9)*200,y=ascentSlope(x,section)+7+seed(i+22)*15;
  rect(x,y,2+seed(i+40)*4,1.5,'#8a8a70');
 }
 if(section<2){tree(39,ascentSlope(39,section)-5,true);tree(142,ascentSlope(142,section)-5,true)}
 if(section===3){
  const y=ascentSlope(165,3);
  rect(164,y-32,3,33,'#755640');
  rect(132,y-34,66,13,'#304c43');avLabel('ALTO LA CRUZ',165,y-25,'#fff1ca',5.5);
 }
}
function showAscentFailure(id){
 gameOverScene('',time=>{
  closePortrait(id,time);
  drawGameOverIris(time,1300);
 },[['REINTENTAR',()=>startAscent(id)],['ME RINDO',cover]]);
}
function showAscentSummit(id){globalThis.musicCue?.('ascent');
 if(typeof completeMinigame==='function'&&completeMinigame('ascent'))return;
 specialScene('Alto la Cruz','',time=>{
  drawAscentTerrain(3);
  const jump=still.matches?7:Math.abs(Math.sin(Math.PI*Math.min(time,3000)/500))*14;
  const x=117,y=ascentSlope(x,3)-jump;
  ctx.save();ctx.translate(x,y-44);ctx.scale(.92,.92);
  portraitLowerBodyReady=true;drawPortraitBody(id,time,{hands:{[-1]:[-12,1],1:[12,1]}});
  drawFace(id,0,people[id].skin,true);
  rect(-6,29,5,16,people[id].pants);rect(2,29,5,16,people[id].pants);
  rect(-8,43,8,4,'#302b28');rect(1,43,8,4,'#302b28');
  ctx.restore();
 },[],false,'staff-trail');
 sceneCue={delay:3000,action:()=>showAscentReward(id)};
}
function showAscentReward(id){globalThis.musicCue?.('ascent');
 const buttons=[['GUARDAR',()=>saveTrailCheckpoint('summit',id)],['CONTINUAR',showRiverDescent]];
 specialScene(ascentHikers[id].name,'¡MUCHAS GRACIAS! Sin tu ayuda no lo hubiera logrado.',time=>{
  drawAscentTerrain(3);
  if(id===1)figure(1,100,125,1.9,1,false,0,{time:time/1000},true);
  else if(id===4)drawAscentPiloPushups(still.matches?5000:time);
  else drawVitorPoem(still.matches?3600:time);
  const colors=['#ffd076','#ff7d83','#83dabc','#94adff','#fff1ce'];
  for(let i=0;i<56;i++){
   const x=seed(i+573)*200+Math.sin(time/380+i)*3;
   const y=typeof fullSceneParticleY==='function'?fullSceneParticleY(seed(i+773),time,.04+seed(i+41)*.05):(seed(i+773)*142+time*(.04+seed(i+41)*.05))%142;
   rect(x,y,2+seed(i+12)*2,1.6,colors[i%colors.length]);
  }
 },buttons,true,'bus-prize');
 if(id===1)playGuitarRiff();
 if(id===4||id===3){
  const controls=app.querySelector('.story-buttons');
  controls.hidden=true;
  sceneCue={delay:id===4?5000:3600,action:()=>{controls.hidden=false}};
 }
}
function drawAscentPiloPushups(time){
 const skin=people[4].skin;
 if(time<600){
  figure(4,100,128,1.7);
  const y=99-time/13;
  poly([[86,y],[91,y-8],[108,y-8],[114,y],[108,y+3],[106,y+12],[92,y+12],[91,y+3]],'#a89573');
  return;
 }
 const cycle=Math.min(8,(time-600)/550);
 const lift=3+Math.abs(Math.cos(cycle*Math.PI))*9;
 line([[66,106-lift],[96,110-lift],[124,114],[150,120]],'#342731',12);
 line([[66,106-lift],[96,110-lift]],skin,9);
 line([[96,110-lift],[124,114],[150,120]],people[4].pants,8);
 limb([[77,108-lift],[80,115-lift/2],[75,123]],skin);
 ctx.save();ctx.translate(58,95-lift);ctx.scale(1.15,1.15);drawFace(4,0,skin,true);ctx.restore();
 rect(147,117,8,6,'#332923');
}
function drawVitorPoem(time){
 figure(3,93,125,1.9,1,false,0,{time:time/1000},true);
 if(time>1700){
  const t=Math.min(1,(time-1700)/1600),x=104+t*70,y=83-Math.sin(t*Math.PI*.68)*56;
  ctx.save();ctx.translate(x,y);ctx.rotate(t*2);
  rect(-6,-8,12,16,'#f8e7bd');
  for(let i=0;i<4;i++)rect(-4,-5+i*2,7-i%2,1,'#8f775e');
  ctx.restore();
 }
}
function ascentItemIcon(item){
 const bottles={water:['#bce9ff','#286d9b'],trina:['#f7a84a','#a54623'],cider:['#a6ba66','#3f6334']};
 if(bottles[item]){
  const [label,glass]=bottles[item];
  return '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M13 4h6v6l3 5v12H10V15l3-5z" fill="'+glass+'" stroke="#172b38" stroke-width="1.5"/><path d="M12 3h8v3h-8zM11 16h10v7H11z" fill="'+label+'"/><path d="M13 17v5" stroke="#fff4d4" stroke-width="1.4"/></svg>';
 }
 const food={
  chips:'<path d="M7 5h18l-2 23H9z" fill="#eeb355"/><path d="M7 5h18v4H7zM9 25h14v3H9z" fill="#af5233"/><ellipse cx="16" cy="17" rx="5" ry="3" fill="#fff0ad"/>',
  burger:'<path d="M4 14a12 9 0 0 1 24 0zM4 23h24l-3 4H7z" fill="#edb35b"/><path d="M4 17h24v5H4z" fill="#68382a"/><path d="M4 16h24v2H4z" fill="#9fbe61"/><path d="M11 9h2m6 1h2" stroke="#fff4c6" stroke-width="1.5"/>',
  fabada:'<path d="M3 15h26l-5 11H8z" fill="#e0c7a5"/><ellipse cx="16" cy="15" rx="13" ry="5" fill="#ad603e"/><path d="M8 14h3m2 3h3m3-4h4m0 4h2" stroke="#ffdfa0" stroke-width="2.5" stroke-linecap="round"/>'
 };
 return '<svg viewBox="0 0 32 32" aria-hidden="true">'+food[item]+'</svg>';
}
