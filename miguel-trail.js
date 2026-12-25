const miguelTrailDuration=60000;
const miguelPuffInterval=3000;
const miguelPuffTravel=1450;
const miguelTrailX={marino:67,miguel:131};
const marinoSickTint='#a3b956';
let miguelTrail;

function showMiguelMinigameEntrance(){globalThis.musicCue?.('farts');
 specialScene('Mariño','Ya queda poco para llegar a Breceña, pero no sé si lo conseguiré. Miguel no para de tirarse pedos y voy a morir asfixiado.',drawMarinoWithStaff,[['CONTINUAR',showMiguelInstructions]]);
 const clock=document.createElement('time');
 clock.className='place';clock.textContent=trailSavePoints.miguelVictory.time;
 app.querySelector('.story-scene').append(clock);
}
function showMiguelInstructions(){globalThis.musicCue?.('farts');
 specialScene('Mariño','Debes ayudarme a esquivar los pedos de Miguel. Salta o agáchate para que no te alcancen. Sólo tienes 3 vidas.',drawMarinoWithStaff,[['¡VAMOS!',startMiguelTrail]]);
}
function drawMarinoWithStaff(time){
 drawMiguelPath(138,111,0);
 ctx.save();ctx.translate(98,18);ctx.scale(3.85,3.85);
 line([[13,2],[9.5,33]],'#344851',2.8);
 line([[13,2],[9.5,33]],'#b4cbd0',1.65);
 drawPortraitBody(0,time,{side:1,hand:[11.4,17.5],grip:true});
 drawHand(11.4,17.5,people[0].skin,-1,true);
 drawFace(0,0,people[0].skin,false,false,false,[.45,1.25,.65,0][Math.floor(time/120)%4]);
 ctx.restore();
}
function startMiguelTrail(){
 const puffs=[];
 for(let emitted=miguelPuffInterval;emitted<miguelTrailDuration;emitted+=miguelPuffInterval){
  puffs.push({emitted,arrival:emitted+miguelPuffTravel,high:Math.random()<.5});
 }
 miguelTrail={start:gameNow(),lives:3,next:0,lastEmission:-1,puffs,jump:-Infinity,duck:-Infinity,hit:-Infinity};
 mountTrailRunner(miguelTrail,'miguel-trail','Miguel y Mariño caminan por un sendero. Esquiva las nubes amarillas.',tickMiguelTrail);
 app.querySelector('.descent-play').classList.add('miguel-trail');
}
function tickMiguelTrail(now){
 const run=miguelTrail,elapsed=Math.max(0,now-run.start);
 const latest=Math.floor(elapsed/miguelPuffInterval)-1;
 if(latest>run.lastEmission&&latest<run.puffs.length){
  run.lastEmission=latest;
  playEffect('puff');
 }
 let puff=run.puffs[run.next];
 while(puff&&puff.arrival<=elapsed){
  const dodged=puff.high?trailRunnerDucking(run,puff.arrival):descentJumpHeight(puff.arrival-run.jump)>=12;
  if(!dodged){
   run.hit=puff.arrival;
   run.lives--;
   playEffect('slap');
   if(!run.lives){showMiguelFailure();return}
  }
  puff=run.puffs[++run.next];
 }
 if(elapsed>=miguelTrailDuration){showMiguelFinish();return}
 updateTrailRunnerHUD(run,elapsed,miguelTrailDuration);
 drawMiguelTrail(run,elapsed);
}
function drawMiguelPath(height,ground,time){
 mountains(200,height,true);
 poly([[0,ground-39],[51,ground-46],[117,ground-33],[200,ground-44],[200,height],[0,height]],'#4c7354');
 for(let i=0;i<5;i++){
  const x=((i*51-time*.012)%255+255)%255-21;
  tree(x,ground-18+(i%2)*5,true);
 }
 rect(0,ground-10,200,22,'#bfa077');
 rect(0,ground+12,200,2,'#907650');
 for(let i=0;i<24;i++){
  const x=((i*10-time*.047)%240+240)%240-10;
  rect(x,ground+seed(i+89)*16-7,2+seed(i+11)*4,.8,'#947b57');
 }
}
function drawMiguelTrail(run,time){
 const field=ctx.canvas,box=field.getBoundingClientRect();
 if(!box.width||!box.height)return;
 const pixels=Math.max(1,Math.round(box.height/box.width*200*density));
 if(field.height!==pixels)field.height=pixels;
 ctx.setTransform(density,0,0,density,0,0);
 ctx.imageSmoothingEnabled=false;
 const height=pixels/density,ground=height*.74;
 drawMiguelPath(height,ground,still.matches?0:time);
 drawAmandiHiker(1,miguelTrailX.miguel,ground,1.04,1,time);
 for(const puff of run.puffs){
  const age=time-puff.emitted;
  if(age>=0&&age<miguelPuffTravel+550)drawMiguelPuff(puff,ground,age);
 }
 const lift=descentJumpHeight(time-run.jump),duck=trailRunnerDucking(run,time);
 const green=time-run.hit<1000;
 rect(miguelTrailX.marino-8,ground,16,1.8,'#272c2b60');
 ctx.save();ctx.translate(miguelTrailX.marino,ground-lift);
 if(duck){ctx.rotate(.28);ctx.scale(1,.56)}
 drawAmandiHiker(0,0,0,1.04,1,lift?0:time,0,green?marinoSickTint:undefined);
 ctx.restore();
}
function drawMiguelPuff(puff,ground,age){
 const progress=age/miguelPuffTravel;
 const x=miguelTrailX.miguel-10-(miguelTrailX.miguel-10-miguelTrailX.marino)*progress;
 const lane=puff.high?ground-32:ground-5;
 const emerge=Math.min(1,age/460);
 const y=ground-16+(lane-ground+16)*emerge;
 ctx.save();ctx.translate(x,y);
 ctx.scale(.43+.57*emerge,.43+.57*emerge);
 ctx.globalAlpha=Math.min(1,Math.max(0,(miguelPuffTravel+550-age)/550));
 poly([[-13,0],[-14,-3],[-10,-6],[-6,-6],[-3,-10],[3,-10],[7,-6],[12,-5],[14,0],[10,5],[-7,5]],'#ae913d');
 poly([[-11,-1],[-9,-4],[-5,-3],[-2,-8],[3,-8],[6,-4],[11,-3],[12,0],[8,3],[-7,3]],'#e6cd63');
 poly([[-7,-3],[-3,-6],[2,-7],[5,-4],[2,-2],[-3,0]],'#f8e68b');
 rect(12,-4,3,1.5,'#e5d17c');rect(17,-1,2,1.4,'#dcc169');
 ctx.restore();
}
function showMiguelFailure(){
 gameOverScene('',time=>{
  drawMiguelPath(138,115,0);
  const fall=still.matches?1:Math.min(1,time/760);
  const x=83+31*fall,y=115-fall*4;
  const angle=fall*1.37,scale=1.65;
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);
  figure(0,0,0,scale,1,false,0,{plain:true,faceTint:marinoSickTint});
  ctx.restore();
  if(time<760&&!still.matches)return;
  drawGameOverIris(time-760,1150);
 },[['REINTENTAR',startMiguelTrail],['ME RINDO',cover]]);
}
function showMiguelFinish(){
 if(typeof completeMinigame==='function'&&completeMinigame('farts'))return;
 playEffect('success');
 specialScene('Los pedos de Miguel','',()=>{
  drawMiguelPath(138,112,0);
  drawAmandiHiker(1,131,112,1.1,1,0);drawAmandiHiker(0,67,112,1.1,1,0);
 },[['¡CONSEGUIDO!',showMiguelReward]],false,'staff-trail');
}
function showMiguelReward(){globalThis.musicCue?.('farts');
 specialScene('Mariño','¡Genial! Gracias a ti, todavía soy capaz de respirar.',marinoPhotoCelebration(),[['GUARDAR',()=>saveTrailCheckpoint('miguelVictory')],['CONTINUAR',showBlueberryTrail]],true,'bus-prize');
}
