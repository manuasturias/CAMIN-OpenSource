const picnicDuration=8000;
const picnicCanopyHeight=62;
const picnicArtHeight=138+picnicCanopyHeight;
const picnicDialogue=[
 [1,'Miguel','Mariño ha encontrado un lugar perfecto para comer.'],
 [2,'Jose','Eso lo dices porque eres un personaje creado por él.'],
 [3,'Vítor','Es verdad que en este juego Mariño todo lo hace bien.'],
 [4,'Pilo','A los demás nos caricaturiza y él se va de rositas.'],
 [1,'Miguel','Todo eso ye verdad, pero yo no me quejo. A mí me está tratando bien en el juego.'],
 [2,'Jose','A mí el JoseQuiz me pareció un poco faltón.'],
 [3,'Vítor','¿Y yo por qué voy en madreñas, vamos a ver?'],
 [4,'Pilo','Por lo menos a ti no te llamó Vítor el Viejo.'],
 [1,'Miguel','Vamos a callar, que creo que viene por ahí.']
];
const picnicMeals=[
 ['sandwich','#b3343d','#442f2e'],
 ['salad','#87c9e1','#71a9c1'],
 ['boar','#f7dfad','#a16b41'],
 ['fabada','#eac777','#597443'],
 ['sausages','#f0a247','#d86d31']
];
function showForestPicnic(){globalThis.musicCue?.('picnic');
 specialScene('Intermedio para comer','Ñam, ñam, ñam…',time=>{
  drawPicnicMeal(still.matches?picnicDuration:Math.min(time,picnicDuration),true);
 },[['CONTINUAR',showPicnicDeparture]],false,'picnic-scene',picnicArtHeight);
 const copy=app.querySelector('.story-copy p');
 const typed=document.createElement('span');
 typed.className='picnic-typing';typed.textContent=copy.textContent;
 copy.replaceChildren(typed);
 addPicnicClock();
}
function showPicnicDeparture(){globalThis.musicCue?.('picnic');
 specialScene('Mariño','Me voy a dar una vuelta a ver si grabo algunas tomas, enseguida vuelvo.',
  time=>closePortrait(0,time,true),[['CONTINUAR',showPicnicConversation]]);
 app.querySelector('.speech').dataset.speaker='0';
}
function showPicnicConversation(){globalThis.musicCue?.('picnic');
 let lineIndex=0, speaker=-1;
 specialScene('Intermedio para comer','',time=>{
  drawPicnicMeal(still.matches?0:time,false,speaker,time);
 },[['HABLAR',()=>{
  const [id,name,copy]=picnicDialogue[lineIndex++];
  speaker=id;
  heading.textContent=name;heading.hidden=false;
  speechRow.hidden=false;
  dialogue.textContent=copy;
  dialogue.dataset.speaker=String(id);
  dialogue.hidden=false;
  if(lineIndex===picnicDialogue.length){
   talk.hidden=true;
   finish.hidden=false;
   finish.focus({preventScroll:true});
  }
 }],['TERMINAR DE COMER',showPicnicFarewell]],false,'picnic-scene',picnicArtHeight);
 const scene=app.querySelector('.story-scene');
 const heading=scene.querySelector('h2'),dialogue=scene.querySelector('.story-copy p');
 const speechRow=document.createElement('div');speechRow.className='picnic-speech-row';speechRow.hidden=true;
 heading.className='picnic-speaker';
 heading.parentElement.insertBefore(speechRow,heading);speechRow.append(heading,dialogue);
 dialogue.className='speech';dialogue.setAttribute('aria-live','polite');
 const [talk,finish]=scene.querySelector('.story-buttons').children;
 finish.hidden=true;
 addPicnicClock();
}
function addPicnicClock(checkpoint='picnic'){
 const clock=document.createElement('time');
 clock.className='picnic-clock';clock.textContent=trailSavePoints[checkpoint].time;
 app.querySelector('.story-scene').append(clock);
}
function drawPicnicMeal(time,withMarino,speaker=-1,talkTime=0){
 drawPicnicCanopy();
 ctx.save();ctx.translate(0,picnicCanopyHeight);
 drawPicnicForest();
 drawPicnicFire(time);
 for(const [id,x,y] of [[3,24,111],[2,65,102],[4,101,120],[1,137,103],[0,174,113]]){
  if(id!==0||withMarino)drawPicnicDiner(id,x,y,time,speaker===id?talkTime:0);
 }
 drawPicnicRaven(time,withMarino);
 ctx.restore();
}
function drawPicnicCanopy(){
 rect(0,0,200,picnicCanopyHeight,'#738b63');
 for(const [x,w] of [[18,7],[65,6],[97,17],[145,8],[186,10]]){
  line([[x,picnicCanopyHeight],[x-3,23],[x+2,1]],'#5b503b',w);
  line([[x-2,54],[x-13,32],[x-23,26]],'#69573e',w*.6);
  line([[x,43],[x+14,22],[x+23,16]],'#5b503b',w*.5);
 }
 for(let i=0;i<20;i++){
  const x=seed(i+329)*210-5,y=seed(i+477)*43-6,w=15+seed(i+521)*25;
  poly([[x-w,y],[x-w*.6,y-8],[x+w*.5,y-9],[x+w,y],[x+w*.7,y+10],[x-w*.7,y+9]],['#345941','#486e4e','#557953'][i%3]);
  rect(x-w*.3,y+2,5,1.2,'#87975e');
 }
}
function drawPicnicRaven(time,arriving){
 const x=126,y=130;
 if(arriving&&time<2000){
  const p=time/2000;
  drawRaven(222+(x-222)*p,15+(y-19)*p*p,.46,time,-1);
  return;
 }
 ctx.save();ctx.translate(2*x,0);ctx.scale(-1,1);
 poly([[x-9,y-5],[x-6,y-9],[x+2,y-9],[x+5,y-4],[x+2,y-1],[x-4,y-2],[x-11,y-1]],'#202734');
 line([[x-1,y-3],[x-1,y],[x+1,y]],'#362f2c',.85);
 line([[x+2,y-3],[x+3,y],[x+5,y]],'#362f2c',.85);
 const headY=y-10+Math.sin(time/570)*.6;
 poly([[x+1,headY-1],[x+3,headY-4],[x+7,headY-3],[x+8,headY],[x+11,headY+1],[x+6,headY+2],[x+3,headY+4]],'#192331');
 line([[x-6,y-5],[x-2,y-7],[x+2,y-5]],'#435363',1);
 rect(x+6,headY-2,.9,.8,'#e0c478');
 ctx.restore();
}
function drawPicnicForest(){
 rect(0,0,200,138,'#738b63');
 for(const [x,y,s] of [[5,83,1.6],[45,87,1.75],[79,75,1.55],[126,86,1.65],[169,82,1.7],[193,90,1.8]]){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);tree(0,0,true);ctx.restore();
 }
 poly([[0,88],[37,80],[76,86],[112,82],[155,88],[200,80],[200,138],[0,138]],'#54724e');
 poly([[0,111],[62,97],[132,102],[200,100],[200,138],[0,138]],'#688253');
 for(let i=0;i<80;i++){
  const x=seed(i+981)*200,y=86+seed(i+655)*52;
  rect(x,y,1+seed(i+765)*3,.75,i%2?'#89975a':'#415f46');
 }
 poly([[85,89],[89,63],[88,27],[104,19],[107,72],[116,91],[104,86],[97,92],[94,85]],'#69513d');
 line([[97,78],[98,45],[75,29],[59,22]],'#8b6948',3);
 line([[99,51],[123,31],[149,20]],'#765b42',5);
 for(const [x,y,w,shade] of [[8,5,54,'#365741'],[34,13,61,'#466b4c'],[78,0,60,'#345941'],[101,9,55,'#486e4e'],[133,4,57,'#365b44'],[162,12,51,'#466d4b']]){
  poly([[x,y],[x+w,y],[x+w+5,y+13],[x+w-6,y+22],[x+3,y+18],[x-7,y+10]],shade);
 }
}
function drawPicnicFire(time){
 const x=66,y=126;
 line([[x-12,y+3],[x+10,y-2]],'#503b31',3);
 line([[x-9,y-1],[x+12,y+3]],'#6d4c35',3);
 const sway=Math.sin(time/130)*2;
 poly([[x-7,y],[x-8,y-6],[x-3,y-5],[x+sway,y-15],[x+7,y-7],[x+6,y]],'#f39548');
 poly([[x-4,y],[x-3,y-5],[x+1-sway,y-9],[x+4,y-3],[x+3,y]],'#ffdb73');
 line([[x-16,y+1],[x-16,y-16],[x+16,y-16],[x+16,y+1]],'#654a35',1.7);
 poly([[x-12,y-19],[x-9,y-23],[x+4,y-22],[x+8,y-19],[x+12,y-19],[x+13,y-16],[x+7,y-15],[x+1,y-13],[x-8,y-14]],'#925535');
 poly([[x+6,y-19],[x+7,y-24],[x+10,y-20]],'#9e6740');
 rect(x+9,y-18,1,1,'#352b29');
 line([[x-8,y-20],[x-3,y-22],[x+2,y-21]],'#ce8c56',1.2);
 line([[x-10,y-17],[x-12,y-13],[x-9,y-12]],'#714332',1.8);
 line([[x+3,y-15],[x+5,y-12],[x+8,y-13]],'#714332',1.8);
 line([[x+10,y-16],[x+13,y-16]],'#ead5af',.9);
}
function drawPicnicDiner(id,x,y,time,talkTime){
 const [meal,label,drink]=picnicMeals[id],person=people[id];
 const phase=(time+id*460)%3600;
 const eating=phase<1500;
 const progress=Math.sin(Math.PI*Math.min(1,(eating?phase:Math.max(0,phase-1750))/1500));
 const lift=talkTime?0:progress*13;
 const left=[-9,23-(eating?lift:0)];
 const right=[9,23-(eating?0:lift)];
 ctx.save();ctx.translate(x,y-32);ctx.scale(1.03,1.03);
 poly([[-9,29],[-13,34],[-10,37],[0,34],[9,37],[13,34],[8,29]],person.pants);
 rect(-13,35,6,2,'#41372d');rect(7,35,6,2,id===3?'#b47d3e':'#41372d');
 portraitLowerBodyReady=true;drawPortraitBody(id,time,{hands:{[-1]:left,1:right}});
 drawFace(id,0,person.skin,true,false,false,talkTime?[0,1.4,.6][Math.floor(talkTime/125)%3]:lift>9?1.2:0);
 if(id!==2)drawPicnicPlate(meal,-3,38);
 drawPicnicFood(meal,left[0],left[1]);
 if(id===2){
  const dy=right[1]-4;
  poly([[7,dy-4],[16,dy-4],[18,dy],[16,dy+5],[7,dy+5],[6,dy]],drink);
  line([[9,dy-4],[8,dy],[9,dy+5]],'#e5c495',1);
  line([[14,dy-4],[15,dy],[14,dy+5]],'#e5c495',1);
  rect(15,dy,2,1,label);
 }else{
  const dy=right[1]-5;
  poly([[10,dy-2],[12,dy-2],[12,dy],[14,dy+2],[14,dy+9],[8,dy+9],[8,dy+2],[10,dy]],drink);
  rect(10,dy-3,2,1,label);rect(8,dy+3,6,3,label);rect(9,dy+3.5,4,.7,'#fff1c8');
 }
 ctx.restore();
}
function drawPicnicPlate(meal,x,y){
 const beans=meal==='fabada',salad=meal==='salad';
 ctx.save();ctx.translate(x,y);
 poly([[-11,-2],[-8,-5],[7,-5],[11,-2],[10,1],[6,4],[-6,4],[-10,1]],'#f1dfb8');
 poly([[-9,-2],[-6,-4],[6,-4],[9,-2],[7,1],[-7,1]],beans?'#a35836':salad?'#49763b':'#cfaf82');
 if(beans){
  for(const [bx,by] of [[-6,-2],[-4,-3],[-2,-1],[0,-3],[3,-2],[5,-1],[6,-3]]){
   line([[bx,by],[bx+1.3,by-.35]],'#ffe1a2',1.25);
  }
  rect(-1,-2,2,1.3,'#832f29');rect(2,-.8,2,1.3,'#832f29');
 }else if(salad){
  for(const [lx,ly,color] of [[-7,-2,'#a4c65e'],[-4,-4,'#c0d66f'],[-2,-1,'#81ad52'],[1,-4,'#a4c65e'],[4,-2,'#bad279'],[6,-4,'#79a647']]){
   poly([[lx,ly],[lx+2,ly-1],[lx+3,ly+1],[lx+1,ly+2]],color);
  }
  for(const [tx,ty] of [[-4,-1],[0,-3],[5,-1]])rect(tx,ty,1.7,1.5,'#dc6250');
 }else if(meal==='sausages'){
  for(const dy of [-4,-1])drawPicnicFood(meal,-3,dy);
 }else drawPicnicFood(meal,0,-2);
 ctx.restore();
}
function drawPicnicFood(meal,x,y){
 ctx.save();ctx.translate(x,y);
 if(meal==='sandwich'){
  poly([[-6,-1],[-5,-4],[4,-5],[7,-3],[6,1],[4,3],[-6,4]],'#a96b38');
  poly([[-6,0],[-3,-1],[0,0],[3,-2],[7,-2],[6,1],[-5,2]],'#708b43');
  line([[-5,1],[5,-.1]],'#e3a685',1);
  poly([[-6,-1],[-5,-4],[-2,-5],[4,-5],[7,-3],[4,-1],[-5,0]],'#edba70');
  line([[-3,-4],[-1,-3],[0,-4]],'#fff0ad',.9);
  line([[2,-4],[4,-3],[5,-4]],'#fff0ad',.9);
 }else if(meal==='sausages'){
  line([[-4,0],[-2,-1.7],[1,-2.1],[4,-1]],'#623629',3.7);
  line([[-4,-.2],[-2,-1.7],[1,-2.1],[4,-1]],'#bc6a4c',2.6);
  for(const mx of [-2,0,2])line([[mx,-2.5],[mx+.4,-1]],'#f1ad78',.55);
 }else if(meal==='boar'){
  poly([[-4,0],[-5,-3],[-3,-5],[2,-5],[4,-2],[2,1],[-1,2]],'#a6613d');
  line([[-3,-3],[1,-4],[2,-2]],'#d68d58',1);
  line([[2,0],[5,2],[6,1]],'#e8d9ae',1.6);
 }else{
  line([[-1,1],[5,-2]],'#dfe1ce',1);
  if(meal==='fabada'){
   line([[4,-2],[6,-3]],'#f3edd2',2);
   rect(4,-3,1.5,1,'#dbab67');
  }else{
   for(let i=0;i<3;i++)rect(4+i*.75,-3,.42,1.8,'#e7ecd7');
   rect(5,-4.4,1.6,1.4,'#9ec560');
  }
 }
 ctx.restore();
}
function showPicnicFarewell(){globalThis.musicCue?.('picnic');
 specialScene('Mariño','¿Qué pasa, por qué os habéis callado todos de repente? ¿Ya terminásteis de comer? Pues vamos caminando pa Amandi.',time=>closePortrait(0,time,true),[['GUARDAR',()=>saveTrailCheckpoint('picnicEnd')],['A CAMINAR',showWalkToAmandi]],true,'picnic-farewell');
 addPicnicClock('picnicEnd');
 app.querySelector('.speech').dataset.speaker='0';
}
