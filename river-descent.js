const descentDuration=60000;
const descentRunnerX=56;
const descentObstacleTypes=['rock','bird','bush','branch','droppings','rock','branch','bush','bird','droppings','branch','rock','bird','bush','droppings','branch'];
let descent;

function showRiverDescent(){globalThis.musicCue?.('descent');
 specialScene('Mariño','Ahora toca lo mejor: la bajada a Niévares. Por el camino haremos una parada para comer, así que me voy a adelantar para buscar un buen lugar y grabar planos.',time=>closePortrait(0,time,true),[['CONTINUAR',showDescentInstructions]]);
}
function showDescentInstructions(){globalThis.musicCue?.('descent');
 specialScene('Mariño','Debes ayudarme a saltar y a agacharme cuando aparezca un obstáculo. Sólo tienes 3 vidas.',time=>closePortrait(0,time,true),[['¡VAMOS!',startRiverDescent]]);
}
function startRiverDescent(){
 let arrival=4200;
 const obstacles=descentObstacleTypes.map((kind,i)=>{
  const obstacle={kind,arrival,duck:kind==='bird'||kind==='branch'};
  arrival+=[3550,3200,3850,3450][i%4];
  return obstacle;
 });
 descent={start:gameNow(),lives:3,next:0,obstacles,jump:-Infinity,duck:-Infinity,hit:-Infinity};
 mountTrailRunner(descent,'river-descent','Mariño corre por un sendero cuesta abajo hacia el río',tickRiverDescent);
}
function mountTrailRunner(run,screenId,label,tick){
 screen=screenId;app.dataset.screen=screen;
 app.innerHTML='<section class="story-scene descent-play">'+
  canvas(200,245,label,'descent-landscape')+exitButton()+
  '<div class="descent-hud"><span class="descent-hearts" role="status"></span><time class="descent-clock" aria-label="Tiempo restante">1:00</time></div>'+
  '<div class="panel descent-controls">'+
  '<button type="button" class="icon-button descent-jump" aria-label="Saltar" title="Saltar">'+iconMarkup('<path fill="currentColor" stroke="none" d="M12 2 2 12h6v10h8V12h6Z"/>')+'</button>'+
  '<button type="button" class="icon-button descent-duck" aria-label="Agacharse" title="Agacharse">'+iconMarkup('<path fill="currentColor" stroke="none" d="M8 2h8v10h6L12 22 2 12h6Z"/>')+'</button></div></section>';
 prepareCanvas();
 app.querySelector('.leave').onclick=confirmExit;
 run.ui={hearts:app.querySelector('.descent-hearts'),clock:app.querySelector('.descent-clock'),
  jump:app.querySelector('.descent-jump'),duck:app.querySelector('.descent-duck')};
 for(const action of ['jump','duck'])run.ui[action].onclick=()=>moveTrailRunner(run,screenId,tick,action);
 tick(gameNow());window.scrollTo(0,0);
}
function descentJumpHeight(age){
 return age>=0&&age<960?Math.sin(Math.PI*age/960)*35:0;
}
function trailRunnerDucking(run,at){
 return at>=run.duck&&at-run.duck<850;
}
function moveTrailRunner(run,screenId,tick,action){
 const now=gameNow();
 tick(now);
 if(screen!==screenId)return;
 const elapsed=now-run.start;
 if(action==='jump'&&descentJumpHeight(elapsed-run.jump)>0)return;
 if(action==='duck'&&trailRunnerDucking(run,elapsed))return;
 run[action]=elapsed;
 run[action==='jump'?'duck':'jump']=-Infinity;
 playEffect(action==='jump'?'step':'paper');
}
function tickRiverDescent(now){
 const elapsed=Math.max(0,now-descent.start);
 let obstacle=descent.obstacles[descent.next];
 while(obstacle&&obstacle.arrival<=elapsed){
  const avoided=obstacle.duck?trailRunnerDucking(descent,obstacle.arrival):descentJumpHeight(obstacle.arrival-descent.jump)>=10;
  if(!avoided){
   descent.lives--;descent.hit=elapsed;playEffect('slap');
   if(!descent.lives){showDescentFailure();return}
  }
  obstacle=descent.obstacles[++descent.next];
 }
 if(elapsed>=descentDuration){showDescentFinish();return}
 updateTrailRunnerHUD(descent,elapsed,descentDuration);
 drawDescentRun(elapsed);
}
function updateTrailRunnerHUD(run,elapsed,duration){
 const seconds=Math.ceil((duration-elapsed)/1000);
 const time=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
 if(run.ui.clock.textContent!==time)run.ui.clock.textContent=time;
 const hearts='♥'.repeat(run.lives)+'♡'.repeat(3-run.lives);
 if(run.ui.hearts.textContent!==hearts){
  run.ui.hearts.textContent=hearts;run.ui.hearts.setAttribute('aria-label',run.lives+' vidas');
 }
 for(const action of ['jump','duck'])run.ui[action].dataset.pressed=String(elapsed-run[action]<220);
}
function descentGround(x){
 return 175+x*.12;
}
function drawDescentRun(time){
 mountains(200,245,true);
 poly([[0,128],[55,117],[111,142],[200,124],[200,245],[0,245]],'#436b52');
 poly([[0,151],[53,142],[107,163],[200,153],[200,245],[0,245]],'#53784f');
 for(let i=0;i<5;i++){
  const x=((i*48-time*.022)%240+240)%240-20;
  tree(x,159+x*.10,true);
 }
 const start=descentGround(0),end=descentGround(200);
 poly([[0,start-9],[200,end-9],[200,end+9],[0,start+9]],'#b99b73');
 line([[0,start+9],[200,end+9]],'#8d755a',1.8);
 for(let i=0;i<16;i++){
  const x=((i*15-time*.071)%220+220)%220-10;
  rect(x,descentGround(x)+seed(i+80)*12-6,2+seed(i+18)*3,.8,'#987c58');
 }
 for(const obstacle of descent.obstacles){
  const speed=obstacle.kind==='bird'?.094:.071;
  const x=descentRunnerX+(obstacle.arrival-time)*speed;
  if(x>-38&&x<236)drawDescentObstacle(obstacle.kind,x,descentGround(x),time);
 }
 const lift=descentJumpHeight(time-descent.jump),duck=trailRunnerDucking(descent,time);
 const y=descentGround(descentRunnerX);
 rect(descentRunnerX-7,y,14,1.6,'#302c2860');
 ctx.save();ctx.translate(descentRunnerX,y-lift);
 ctx.rotate(duck?.36:.10);
 if(duck)ctx.scale(1,.58);
 figure(0,0,0,1.02,1,false,still.matches||lift?0:Math.sin(time/84)*2.6);
 ctx.restore();
 if(time-descent.hit<780){
  for(let i=0;i<3;i++){
   const angle=(time-descent.hit)/100+i*2*Math.PI/3;
   const x=descentRunnerX+Math.cos(angle)*12,sy=y-lift-(duck?25:39)+Math.sin(angle)*4;
   poly([[x,sy-3],[x+.9,sy-1],[x+3,sy],[x+.9,sy+1],[x,sy+3],[x-.9,sy+1],[x-3,sy],[x-.9,sy-1]],'#ffe690');
  }
 }
}
function drawDescentObstacle(kind,x,y,time){
 if(kind==='bird'){drawRaven(x,y-32,.60,time,-1);return}
 ctx.save();ctx.translate(x,y);
 if(kind==='branch'){
  line([[17,-69],[17,0]],'#69513a',5);
  line([[17,-39],[8,-36],[-1,-31],[-13,-32]],'#604735',4);
  line([[1,-32],[-5,-41],[-11,-44]],'#785d41',2);
  poly([[-15,-45],[-12,-49],[-6,-47],[-3,-42],[-10,-42]],'#769058');
 }else if(kind==='rock'){
  poly([[-8,0],[-7,-6],[-2,-10],[4,-9],[8,-4],[7,0]],'#59636b');
  poly([[-7,-6],[-2,-10],[4,-9],[1,-5]],'#a2adb0');
 }else if(kind==='bush'){
  poly([[-10,0],[-10,-5],[-6,-10],[-2,-8],[3,-12],[8,-8],[9,0]],'#395a3d');
  rect(-5,-6,3,1,'#a0a35c');rect(3,-8,2,2,'#8ba45e');
 }else{
  poly([[-8,0],[-8,-3],[-5,-5],[-3,-5],[-2,-8],[1,-10],[4,-7],[4,-5],[7,-3],[7,0]],'#674330');
  line([[-3,-5],[3,-5]],'#a4744d',1.3);
  const t=still.matches?0:time;
  // One thin, wavering thread rises and fades above the obstacle.
  for(let i=0;i<30;i++){
   const a=i/30,b=(i+1)/30;
   const drift=q=>Math.sin(t/850-q*8)*(.5+q*3)+q*2;
   ctx.save();ctx.globalAlpha=(1-a)*.53;
   line([[drift(a),-10-a*65],[drift(b),-10-b*65]],'#d6d4bb',.55);ctx.restore();
  }
  for(let i=0;i<6;i++){
   const phase=t/(380+i*37)+i*2.1;
   const fx=Math.cos(phase)*(7+i*.95),fy=-13+Math.sin(phase*1.35+i)*(4+i*.5);
   const wing=.7+Math.abs(Math.sin(t/43+i))*1.1;
   line([[fx,fy],[fx-wing,fy-1],[fx-1.6*wing,fy-.4]],'#d8e0d0',.5);
   line([[fx+.4,fy],[fx+wing,fy-1.1],[fx+1.5*wing,fy-.2]],'#d8e0d0',.5);
   rect(fx-.65,fy-.3,1.4,.85,'#25272a');rect(fx+.7,fy-.3,.65,.6,'#202124');
  }

 }
 ctx.restore();
}
function showDescentFailure(){
 gameOverScene('',time=>{
  closePortrait(0,time);
  drawGameOverIris(time,1300);
 },[['REINTENTAR',startRiverDescent],['ME RINDO',cover]]);
}
function showDescentFinish(){
 if(typeof completeMinigame==='function'&&completeMinigame('descent'))return;
 playEffect('success');
 specialScene('Mariño en el claro del bosque','',()=>{
  drawPicnicCanopy();
  ctx.save();ctx.translate(0,picnicCanopyHeight);
  drawPicnicForest();
  figure(0,116,112,1.16,1,false,0,null,true);
  ctx.restore();
 },[['¡CONSEGUIDO!',showDescentReward]],false,'picnic-scene',picnicArtHeight);
}
function showDescentReward(){globalThis.musicCue?.('descent');
 specialScene('Mariño','¡Genial! Gracias por tu ayuda. Creo que este será un buen lugar para pararse a comer.',marinoPhotoCelebration(),[['GUARDAR',()=>saveTrailCheckpoint('descentVictory')],['A COMER',showForestPicnic]],true,'bus-prize');
}
function marinoPhotoCelebration(){
 let lastPhoto=-1;
 return time=>{
  closePortrait(0,time,true);
  const colors=['#ffd076','#ff7d83','#83dabc','#94adff','#fff1ce'];
  for(let i=0;i<52;i++){
   const x=seed(i+573)*200+Math.sin(time/380+i)*3;
   const y=typeof fullSceneParticleY==='function'?fullSceneParticleY(seed(i+773),time,.04+seed(i+41)*.05):(seed(i+773)*142+time*(.04+seed(i+41)*.05))%142;
   rect(x,y,2+seed(i+12)*2,1.6,colors[i%colors.length]);
  }
  if(!still.matches){
   const shot=Math.floor(time/620);
   if(shot!==lastPhoto){lastPhoto=shot;playEffect('photo')}
   const flash=Math.max(0,1-time%620/105);
   const x=139,y=43;
   poly([[x,y-13*flash],[x+3*flash,y-3*flash],[x+13*flash,y],[x+3*flash,y+3*flash],[x,y+13*flash],[x-3*flash,y+3*flash],[x-13*flash,y],[x-3*flash,y-3*flash]],'#fff5ce');
  }
 };
}
