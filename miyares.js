// Walk to Miyares and the picnic conversation preceding minigame 14.
let miyaresProgress=null,miyaresWalkStart=0,miyaresFinalStart=0;
scenarios.toMiyares={title:'Camino a Miyares',time:'14:20',gameDate:'2026-07-11',validate:s=>Number.isFinite(s.savedAt)&&s.keyPieces===5&&Number.isInteger(s.walkStep)&&s.walkStep>=0&&s.walkStep<=4,resume:s=>startMiyaresWalk(s)};
scenarios.miyaresBookIntro={title:'Miyares · El libro de Vítor',time:'16:00',gameDate:'2026-07-11',validate:s=>Number.isFinite(s.savedAt)&&s.keyPieces===5&&Number.isInteger(s.dialogueStep)&&s.dialogueStep>=0&&s.dialogueStep<=8,resume:s=>{miyaresProgress={time:'16:00',dialogueStep:s.dialogueStep};showMiyaresPicnic(s.dialogueStep)}};
function startMiyaresWalk(save){
 miyaresProgress={time:'14:20',walkStep:save?.walkStep??0};miyaresWalkStart=gameNow()-(save?.walkElapsed??0);miyaresFinalStart=gameNow()-(save?.finalElapsed??0);
 showMiyaresWalkStep(miyaresProgress.walkStep);
}
function showMiyaresWalkStep(step){globalThis.musicCue?.('miyares');
 miyaresProgress.walkStep=step;
 const speakers=['Pilo','Pilo','Vítor','Jose',''];
 const words=['','Esta ruta se me está haciendo eterna.','Dura más que la que hicimos en el MundoReal™.','Si aguantamos hasta el 2040 ya no moriremos, viviremos eternamente en este juego.',''];
 const label=step===3?'CAMINAR':step===4?'A DESCANSAR':'HABLAR';
 specialScene(speakers[step],words[step],()=>drawMiyaresWalk(),[[label,()=>{
  if(step===4){miyaresProgress.time='16:00';showMiyaresPicnic(0)}
  else{if(step===3)miyaresFinalStart=gameNow();showMiyaresWalkStep(step+1)}
 }],['GUARDAR',saveMiyares]],step!==4,'miyares-walk',235);
 if(step===0||step===4){
  const controls=app.querySelector('.story-buttons');controls.hidden=true;
  const delay=step===0?Math.max(0,4000-(gameNow()-miyaresWalkStart)):Math.max(0,6000-(gameNow()-miyaresFinalStart));
  sceneCue={delay,action:()=>{controls.hidden=false;sceneDraw(0)}};
 }
 const speech=app.querySelector('.speech');if(speech)speech.dataset.speaker=step===2?'3':step===3?'2':'4';
}
function drawMiyaresWalk(){
 const now=gameNow(),arrived=miyaresProgress.walkStep===4&&now-miyaresFinalStart>=6000;
 const time=arrived?miyaresFinalStart-miyaresWalkStart+6000:now-miyaresWalkStart,box=ctx.canvas.getBoundingClientRect();
 const height=Math.max(180,200*box.height/box.width),top=Math.max(0,height-235);
 if(ctx.canvas.height!==Math.round(height*density))ctx.canvas.height=Math.round(height*density);
 ctx.setTransform(density,0,0,density,0,0);ctx.imageSmoothingEnabled=false;
 rect(0,0,200,height,'#84bcdb');rect(0,0,200,height*.32,'#78afd6');
 ctx.beginPath();ctx.arc(165,24,12,0,Math.PI*2);ctx.fillStyle='#ffdc87';ctx.fill();
 for(const [i,x,y,w] of [[0,26,20,40],[1,87,53,44],[2,190,81,39]])anayoCloud((x-time*.0007+400)%240-20,y,w);
 const offset=top+35;
 poly([[0,offset+70],[27,offset+42],[65,offset+79],[108,offset+32],[157,offset+73],[200,offset+44],[200,height],[0,height]],'#6c9691');
 poly([[0,offset+95],[47,offset+68],[92,offset+102],[143,offset+72],[200,offset+98],[200,height],[0,height]],'#789660');
 const camera=time*.019,ground=x=>top+177+Math.sin(x/47)*9+Math.sin(x/91)*6;
 const ridge=Array.from({length:44},(_,i)=>{const x=i*5;return [x,ground(x+camera)]});
 poly([...ridge,[215,height],[0,height]],'#6c8c50');line(ridge,'#c7af84',11);
 // Taller groves on both hills, with treetops reaching into the upper half of the frame.
 for(let i=Math.floor(camera/23)-3;i<(camera+240)/23;i++){
  const x=i*23-camera,y=ground(i*23)-17;
  tree(x,y,true,.82+seed(i+529)*.4);if(i%3===0)tree(x+9,y-22,true,.78);
 }
 if(miyaresProgress.walkStep===4&&now-miyaresFinalStart>=6000){
  const y=Math.min(...[38,68,98,128,158].map(x=>ground(x+camera)))-79;drawTransitionTownSign('MIYARES',120,y,76,45);
 }
 for(const [i,id] of [2,1,3,4,0].entries()){
  const x=38+i*30,y=ground(x+camera);
  const speaking=miyaresProgress.walkStep<2?4:miyaresProgress.walkStep===2?3:miyaresProgress.walkStep===3?2:-1;
  drawAmandiHiker(id,x,y,.76,1,arrived?0:time,id===speaking?[.3,1,.6,0][Math.floor(time/115)%4]:0);
 }

}
const miyaresPicnicLines=[
 [3,'Cagüen ros, casi me abro la mano en canal.'],
 [3,'¿Quién 💩 se dejó la navaja abierta en mi mochila?'],
 [2,'Vaya, perdón, Vitorín.'],
 [2,'Es que le estaba explicando a Miguel que las ondas de onda corta pueden refractarse en la ionosfera y…'],
 [2,'también me estaba cortando una pata de jabalí que me sobró y no sé cómo dejé la navaja ahí.'],
 [2,'¿Estás bien?'],
 [3,'Sí, sí, no te preocupes, toy bien, pero tu navaja taba tan afilada que cortó mi libro en trozos.'],
 [2,'¡Qué desastre! No te preocupes, que ahora mismo te lo arreglo.']
];
function drawMiyaresPicnicBackground(time){
 rect(0,0,200,180,'#87b6d0');anayoCloud(30,22,44);anayoCloud(148,32,48);
 poly([[0,84],[31,55],[69,82],[112,49],[165,81],[200,57],[200,180],[0,180]],'#70968b');
 poly([[0,115],[50,84],[107,107],[160,87],[200,108],[200,180],[0,180]],'#7d985c');rect(0,128,200,52,'#708b50');
 for(const [x,y,s] of [[8,122,.8],[179,124,.95],[43,111,.65],[134,116,.7]])tree(x,y,true,s);
 for(const [x,y] of [[38,139],[157,146]]){
  line([[x-19,y],[x-24,y+18]],'#69583e',3);line([[x+19,y],[x+24,y+18]],'#69583e',3);rect(x-28,y-3,56,5,'#a38551');
  rect(x-32,y+10,64,3,'#937747');
  for(const dx of [-13,9]){rect(x+dx,y-14,4,11,'#3f6846');rect(x+dx+1,y-18,2,4,'#40553a');rect(x+dx+1,y-12,2,5,'#b4b47d')}
  for(const dx of [-3,18]){rect(x+dx,y-8,3,5,'#d7e3ce');line([[x+dx,y-4],[x+dx+3,y-4]],'#a7c7ba',.5)}
 }
}
function drawMiyaresOpenBackpack(x,y){
 ctx.save();ctx.translate(x,y);
 poly([[-8,1],[-9,-10],[-5,-15],[6,-15],[10,-10],[9,1]],'#303e4d');line([[-8,-10],[-4,-13],[5,-13],[9,-10]],'#8b9b9c',.8);
 poly([[-8,-11],[-8,-18],[-3,-23],[5,-22],[9,-17],[8,-11]],'#587082');line([[-6,-17],[-2,-20],[5,-19]],'#869caa',.7);
 ctx.beginPath();ctx.ellipse(0,-11,8,3,0,0,Math.PI*2);ctx.fillStyle='#17242d';ctx.fill();
 // The torn book and open pocket knife are visible in the open bag.
 poly([[-5,-10],[-2,-15],[2,-12],[0,-9]],'#e5d6b3');poly([[1,-10],[5,-14],[7,-10],[5,-7]],'#d2c19e');
 line([[-4,-13],[2,-16]],'#c5d4ce',.8);line([[2,-16],[5,-14]],'#875e3d',1.1);
 rect(-6,-4,12,4,'#465c6a');ctx.restore();
}
function drawMiyaresPicnicPortrait(time,id){
 drawMiyaresPicnicBackground(time);
 ctx.save();ctx.translate(100,25);ctx.scale(3.9,3.9);
 drawPortraitBody(id,time,id===3?{hands:{1:[9,25],'-1':[-9,24]},gripSides:[-1,1]}:{hands:{1:[7,25],'-1':[-7,25]}});
 drawFace(id,0,people[id].skin,false,false,false,[.4,1,.6,0][Math.floor(time/115)%4]);
 if(id===2){
  rect(-4,3.6,3.8,1.3,people[2].skin);rect(.7,3.6,3.8,1.3,people[2].skin);
  line([[-3.8,4.6],[-1.2,3.8]],'#34252b',.7);line([[1.1,3.8],[3.8,4.6]],'#34252b',.7);
 }else{ctx.save();ctx.translate(0,32);ctx.scale(.78,.78);drawMiyaresOpenBackpack(0,0);ctx.restore();drawHand(-9,24,people[3].skin,1,true);drawHand(9,25,people[3].skin,-1,true)}
 ctx.restore();
}
function showMiyaresPicnic(step=0){globalThis.musicCue?.('book');
 miyaresProgress={...miyaresProgress,time:'16:00',dialogueStep:step};
 if(step===8){showPoemFourteenIntro(0);return}
 const [id,text]=miyaresPicnicLines[step];
 specialScene(id===3?'Vítor':'Jose',text,time=>drawMiyaresPicnicPortrait(time,id),[[step===7?'ARREGLAR LIBRO':'HABLAR',()=>showMiyaresPicnic(step+1)]],true,'anayo-portrait',180);
 app.querySelector('.speech').dataset.speaker=String(id);
}
function drawMiyaresTornBook(time){
 drawMiyaresPicnicBackground(time);rect(10,95,180,69,'#9b7b4c');
 for(const [i,x,y,r] of [[0,36,113,-.1],[1,77,122,.18],[2,113,110,-.16],[3,151,131,.13]]){
  ctx.save();ctx.translate(x,y);ctx.rotate(r);poly([[-14,-18],[11,-18],[14,-5],[9,0],[14,8],[-1,11],[-14,7]],i%2?'#e4d3a9':'#d6c192');
  for(let n=0;n<4;n++)line([[-9,-11+n*4],[7,-11+n*4]],'#8e8369',.7);ctx.restore();
 }
}
function showBookFourteenEntrance(){globalThis.musicCue?.('book');showPoemFourteenIntro(0)}
function saveMiyares(){
 const walking=miyaresProgress.time==='14:20';
 const save=walking?{scenario:'toMiyares',walkStep:miyaresProgress.walkStep,walkElapsed:Math.max(0,gameNow()-miyaresWalkStart),finalElapsed:Math.max(0,gameNow()-miyaresFinalStart)}:{scenario:'miyaresBookIntro',dialogueStep:miyaresProgress.dialogueStep};
 try{localStorage.setItem(saveKey,JSON.stringify([{...save,time:miyaresProgress.time,gameDate:'2026-07-11',keyPieces:5,savedAt:Date.now()},...readSavedGames()]));app.querySelector('.save-feedback').textContent='Partida guardada.'}catch(error){app.querySelector('.save-feedback').textContent=saveFailureMessage(error)}
}
