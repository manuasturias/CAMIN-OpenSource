function ciderControlBottle(action){
 const id='bottle-'+action;
 return '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="'+id+'" x1="0" x2="1"><stop stop-color="#102c16"/><stop offset=".35" stop-color="#587a36"/><stop offset=".6" stop-color="#294e25"/><stop offset="1" stop-color="#102d18"/></linearGradient></defs><ellipse cx="27" cy="57" rx="13" ry="3" fill="#071710" opacity=".4"/><path d="M22 7h10v13c0 5 7 7 7 13v21q0 4-5 4H20q-5 0-5-4V33c0-6 7-8 7-13Z" fill="url(#'+id+')" stroke="#102519" stroke-width="1.5"/><rect x="21" y="5" width="12" height="5" rx="1" fill="#b99453"/><path d="M23 7h8" stroke="#efcf88"/><path d="M24 13v10c0 5-6 8-6 13v14" fill="none" stroke="#b6c488" stroke-width="2" opacity=".6"/><path d="M17 35h20v14H17z" fill="#ede1bc" stroke="#b49b62"/><path d="M19 38h16M20 46h14" stroke="#66764b"/><text x="27" y="43.5" text-anchor="middle" font-size="5" fill="#40532c" font-weight="bold">SIDRA</text><path d="'+(action==='take'?'M49 49V24m-7 8 7-8 7 8':'M49 23v26m-7-8 7 8 7-8')+'" fill="none" stroke="#eef3e5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'+(action==='drop'?'<path d="M13 60h44" stroke="#b9d1db" stroke-width="2"/>':'')+'</svg>';
}
let ciderRun;
const ciderBottleIcon='<path d="M10 2h4v5l3 4v10H7V11l3-4zM10 3h4M7 14h10"/>';
function showCiderIntro(step=0){globalThis.musicCue?.('cider');
 const lines=[
  'Tamos más secos que un bocadillo de polvorones. Ya va siendo hora de remojar el gaznate.',
  'Tengo que llevar a la mesa de la terraza todas las botellas de sidra necesarias para emborrachar a Pilo.',
  'Usa la cruceta para llevarme de un lado a otro, y los botones de coger sidra y dejar sidra para coger las botellas en el bar y dejarlas en la mesa.',
  'Pero cuidado, que poco a poco me voy a sentir un poco mareado y no se pueden romper las botellas. ¿Estás listo?'
 ];
 specialScene(step?'Jano':'Pilo y Jano',lines[step],time=>{
  if(step){brecenaClose(5,time,-1,'empty');return}
  drawBrecenaHorreu();
  for(const [id,x] of [[4,56],[5,145]]){
   ctx.save();ctx.translate(x,49);ctx.scale(1.8,1.8);
   drawBrecenaPortraitLegs(id);
   drawPortraitBody(id===5?-1:4,time,{side:1,hand:[11,20],grip:true},id===5?'#293646':people[4].shirt,id===5?'#c89173':people[4].skin);
   if(id===5)drawJanoHead(time);else drawFace(4,0,people[4].skin,true);
   drawBrecenaCider(11,17,1,true);drawHand(11,20,id===5?'#c89173':people[4].skin,-1,true);ctx.restore();
  }
 },[['¡MÁS SIDRINA!',()=>step<3?showCiderIntro(step+1):startCiderRun()]]);
}
function startCiderRun(){
 ciderRun={x:95,dir:1,elapsed:0,last:gameNow(),delivered:0,broken:0,carrying:false,moving:0,bubbleUntil:0,shardsUntil:0,shardsX:0,servedAt:-Infinity};
 screen='cider-game';app.dataset.screen=screen;
 app.innerHTML='<section class="story-scene cider-game">'+canvas(200,240,'Jano lleva sidra del bar a la terraza')+exitButton()+
  '<div class="cider-hud"><span class="cider-lives" role="status"></span><span class="cider-score">0 / 8</span><time class="cider-clock">2:00</time></div>'+
  '<div class="panel cider-controls"><div class="cider-directions"><button aria-label="Caminar a la izquierda" class="icon-button cider-left">'+'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M26 8H16L4 20l12 12h10V8Z" fill="#c5ccd3" stroke="#11151c" stroke-width="2"/><path d="M19 15l-6 5 6 5" fill="none" stroke="#555f6b" stroke-width="2"/></svg>'+'</button><button aria-label="Caminar a la derecha" class="icon-button cider-right">'+'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M14 8h10l12 12-12 12H14V8Z" fill="#c5ccd3" stroke="#11151c" stroke-width="2"/><path d="M21 15l6 5-6 5" fill="none" stroke="#555f6b" stroke-width="2"/></svg>'+'</button></div>'+
  '<button class="icon-button cider-drop" aria-label="Dejar botella" title="Dejar botella">'+ciderControlBottle('drop')+'</button>'+
  '<button class="icon-button cider-take" aria-label="Coger botella" title="Coger botella">'+ciderControlBottle('take')+'</button></div><p class="cider-feedback" role="status">Recoge una botella en la barra del bar.</p></section>';
 prepareCanvas();app.querySelector('.leave').onclick=()=>{ciderRun.moving=0;confirmExit()};
 for(const [selector,dir] of [['.cider-left',-1],['.cider-right',1]]){
  const button=app.querySelector(selector);
  button.onpointerdown=event=>{event.preventDefault();button.setPointerCapture(event.pointerId);ciderRun.moving=dir;button.dataset.pressed='true'};
  const release=()=>{if(ciderRun.moving===dir)ciderRun.moving=0;button.dataset.pressed='false'};
  button.onpointerup=button.onpointercancel=button.onlostpointercapture=release;
 }
 app.querySelector('.cider-take').onclick=()=>ciderAction('take');
 app.querySelector('.cider-drop').onclick=()=>ciderAction('drop');
 tickCiderRun(gameNow());window.scrollTo(0,0);
}
function ciderAction(button){
 if(screen!=='cider-game')return;
 tickCiderRun(gameNow());if(screen!=='cider-game')return;
 const run=ciderRun,action=run.delivered>=6?(button==='take'?'drop':'take'):button;
 const feedback=app.querySelector('.cider-feedback');
 const pressed=app.querySelector(button==='take'?'.cider-take':'.cider-drop');
 pressed.animate([{filter:'brightness(1.5)'},{filter:'brightness(1)'}],{duration:200});
 if(action==='take'){
  if(run.carrying){feedback.textContent='Ya llevas una botella.';return}
  if(run.x<287){feedback.textContent='Pídela a Laura otra botella de sidra.';return}
  if(run.delivered>=8){feedback.textContent='Ya no quedan botellas en la barra.';return}
  run.carrying=true;playEffect('tap');feedback.textContent='Lleva la botella a la mesa de Pilo.';
 }else{
  if(!run.carrying){feedback.textContent='Tienes las manos vacías.';return}
  run.carrying=false;
  if(Math.abs(run.x-91)<=35){
   run.delivered++;if(run.delivered>=8&&typeof completeMinigame==='function'&&completeMinigame('cider'))return;run.servedAt=run.elapsed;run.bubbleUntil=run.elapsed+2200;playEffect('success');
   feedback.textContent=run.delivered===2?'Jano empieza a caminar más despacio.':run.delivered===4?'A Jano le cuesta todavía más caminar…':run.delivered===5?'La cruceta funciona al revés.':run.delivered===6?'Ahora los botones de coger y dejar también se han intercambiado.':run.delivered>=7?'Jano apenas puede caminar. El reloj avanza al doble de velocidad.':'¡Otra botella en la mesa!';
  }else{
   run.broken++;run.shardsX=run.x;run.shardsUntil=run.elapsed+1700;
   playEffect('slap');feedback.textContent='¡Se ha roto una botella!';
   if(run.broken===3){showCiderFailure();return}
  }
 }
 drawCiderRun();
}
function tickCiderRun(now){
 const run=ciderRun,elapsed=Math.max(0,now-run.last),dt=Math.min(80,elapsed);run.last=now;
 run.elapsed+=elapsed*(run.delivered>=7?2:1);
 if(run.elapsed>=120000){showCiderFailure();return}
 const direction=run.moving*(run.delivered>=5?-1:1);
 if(direction){run.dir=direction;const speed=run.delivered>=7?.004:run.delivered>=4?.037:run.delivered>=2?.052:.09;run.x=Math.max(28,Math.min(356,run.x+direction*speed*dt))}
 const seconds=Math.ceil((120000-run.elapsed)/1000);
 app.querySelector('.cider-clock').textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
 app.querySelector('.cider-score').textContent=run.delivered+' / 8';
 const lives=app.querySelector('.cider-lives');
 lives.innerHTML=Array.from({length:3},(_,i)=>'<svg viewBox="0 0 24 24" aria-hidden="true" class="'+(i<3-run.broken?'':'lost')+'">'+ciderBottleIcon+'</svg>').join('');
 lives.setAttribute('aria-label',(3-run.broken)+' botellas de vida');
 drawCiderRun();
}
function drawCiderRun(){
 ctx.setTransform(density,0,0,density,0,0);
 ctx.imageSmoothingEnabled=false;
 const run=ciderRun,time=run.elapsed;
 const camera=Math.max(0,Math.min(200,run.x-100));
 ctx.save();
 ctx.translate(-camera,0);
 for(const zone of [0,1]){
  const base=zone*200;
  rect(base,0,200,240,zone?'#bdae92':'#76918a');
  if(!zone){
   ctx.save();drawBrecenaHorreu();ctx.restore();
   rect(0,120,200,120,'#9d9583');
   const age=time-run.servedAt,serving=age>=0&&age<3400,lift=ciderServingLift(age,serving);
   const hand=[(66+lift*35-2-98)/.84,(172-lift*20-2-143)/.84];
   drawAmandiChair(98,177,1);drawAmandiSeatedFriend(4,98,173,time,null,lift>0?{hands:{1:hand},gripSides:[1]}:null);
   drawAmandiTable(95,176,83);
   for(let i=0;i<run.delivered-(serving?1:0);i++)drawCiderBottle(80+i*6,172,.72);
   drawCiderServing(age,serving);
   if(run.delivered>=3)drawCiderBubbles(100,150,time);
   if(time<run.bubbleUntil){
    rect(76,109,88,18,'#fff0ce');poly([[98,127],[104,132],[108,127]],'#fff0ce');
    avLabel('¡MÁS SIDRINA!',120,121,'#383429',7);
   }
  }else{
   rect(base,22,200,8,'#665543');avLabel('BAR CASA PILOÑA',base+100,43,'#fff0cf',11);
   rect(base+13,58,174,53,'#5b4a3c');
   for(let row=0;row<2;row++)for(let i=0;i<12;i++)drawCiderBottle(base+23+i*13,79+row*22,.7);
   drawLaura(base+127,154,1.28,time,false);
   rect(base,150,200,33,'#8d6146');rect(base,148,200,5,'#c4a37b');rect(base,183,200,57,'#8b8274');
   for(let i=0;i<8-run.delivered-(run.carrying?1:0);i++)drawCiderBottle(base+25+i*20,149,1);
  }
 }
 if(time<run.shardsUntil)for(let i=0;i<8;i++){
  const x=run.shardsX-12+i*3;poly([[x,212],[x+2,208-seed(i)*3],[x+4,213]],'#65945b');
 }
 const sway=run.delivered>=2?Math.sin(time/430)*.035:0;
 ctx.save();ctx.translate(run.x,211);ctx.rotate(sway);
 const drinkAge=time-run.servedAt;
 const drinking=!run.carrying&&drinkAge>=0&&drinkAge<3000;
 const lift=drinking?Math.min(1,drinkAge/650)*Math.min(1,(3000-drinkAge)/650):0;
 drawJano(0,0,1.13,run.moving?time*.7:0,false,!run.carrying&&!drinking,drinking?{side:1,hand:[10,24-lift*15],grip:true}:run.carrying?{side:1,hand:[15/1.13,38-18/1.13],grip:true}:null);
 if(drinking){
  drawBrecenaCider(11.3,-18-lift*17,1,drinkAge>2100);
  drawHand(11.3,-16-lift*17,'#c89173',-1,true,1);
 }
 if(run.delivered>=3)drawCiderBubbles(0,-31,time+580);
 if(run.carrying){
  drawCiderBottle(17,-14,.9);drawHand(15,-18,'#c89173',-1,true,.9);
 }
 ctx.restore();ctx.restore();
}
function drawCiderBubbles(x,y,time){
 for(let i=0;i<4;i++){
  const age=(time/2100+i/4)%1;
  ctx.beginPath();ctx.arc(x+Math.sin(i*2+age*4)*5,y-age*19,.65+age*1.25,0,Math.PI*2);
  ctx.strokeStyle='#d0e7c5';ctx.lineWidth=.6;ctx.stroke();
 }
}
function ciderServingLift(age,serving){return serving?Math.max(0,Math.min(1,(age-950)/650))*Math.max(0,Math.min(1,(3400-age)/650)):0}
function drawCiderServing(age,serving){
 const lift=ciderServingLift(age,serving);
 const x=66+lift*35,y=172-lift*20;
 const filled=serving&&age>=300&&age<2300;
 drawBrecenaCider(x,y,.9,!filled);
 if(serving&&age<950){
  ctx.save();ctx.translate(72,153);ctx.rotate(-.8);drawCiderBottle(0,0,.8);ctx.restore();
  if(age>200)line([[69,154],[66,168]],'#c5d381',.9);
 }else if(serving)drawCiderBottle(80,172,.72);
 if(lift>0)drawHand(x-2,y-2,people[4].skin,1,true,.7);
}
function drawCiderBottle(x,y,size){
 ctx.save();ctx.translate(x,y);ctx.scale(size,size);
 poly([[-3,0],[-3,-10],[-1.4,-13],[-1.4,-18],[1.4,-18],[1.4,-13],[3,-10],[3,0]],'#355e38');
 rect(-1.8,-18.5,3.6,1.8,'#ba8761');rect(-2.7,-8,5.4,5,'#dfd39c');
 rect(-2.2,-12,.7,9,'#8bac6a');ctx.restore();
}
function showCiderFailure(){
 const run={...ciderRun};ciderRun.moving=0;
 gameOverScene('',time=>{
  drawCiderRun();
  drawGameOverIris(time,4200);
 },[['REINTENTAR',startCiderRun],['DORMIR LA MONA',showSleepCider]]);
 app.querySelector('canvas').height=240*density;
}
function drawDrunkPilo(time,church=false){
 if(church){drawBrecenaBackground(4,time);drawBrecenaNight(4,0,0)}else drawBrecenaHorreu();
 ctx.save();ctx.translate(98+Math.sin(time/650)*2,22);ctx.scale(2.9,2.9);
 drawBrecenaPortraitLegs(4);
 drawPortraitBody(4,time,null);drawFace(4,0,people[4].skin,true,false,false,[.2,1.3,.6][Math.floor(time/150)%3]);ctx.restore();
 for(let i=0;i<5;i++){
  const age=(time/1800+i/5)%1;
  ctx.beginPath();ctx.arc(105+Math.sin(i+age*5)*10,57-age*30,1+age*2,0,Math.PI*2);ctx.strokeStyle='#c8e8db';ctx.lineWidth=.6;ctx.stroke();
 }
}
function showSleepCider(){globalThis.musicCue?.('chapel');
 specialScene('Pilo','Creeeo que Jano no ha podío seguirme el riiitmo… Hip. Lo han llevao a la furgo a dormir la mona. Yo voy a dar una vueltecina por el pueblo… pa despejarme.',time=>drawDrunkPilo(time),[['DAR UN PASEO',()=>{
  brecena.night=true;brecena.zone=7;brecena.x=95;brecena.y=158;brecena.following=false;mountBrecena();
 }]]);
}
function showNightChurch(){globalThis.musicCue?.('chapel');
 specialScene('Pilo','Qué raaaaro… Hip. Juraría que antes taba cerrada con llave. Voy a ver qué pasa aquí dentro…',time=>drawDrunkPilo(time,true),[['INVESTIGAR',()=>{
  showStatueAccident();
 }]]);
}
