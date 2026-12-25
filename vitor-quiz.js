const vitorQuestions=[
 ['En mitad de la partida, tu rival te dice «Apúrreme’l dau». ¿Qué quiere que hagas?',['Que cambies el dado por otro','Que le pases el dado','Que recojas el dado del suelo','Que tires el dado por él'],1],
 ['A la hora de recoger la mesa, tu primo esmúcese por la puerta. ¿Qué acaba de hacer?',['Se ha asomado','Se ha tropezado','Se ha agachado','Se ha escabullido'],3],
 ['En la peluquería te sueltan «Enguedeyóse-y el pelo». ¿Qué te espera en el sillón?',['Se le apelmazó el pelo','Se le enredó el pelo','Se le encrespó el pelo','Se le erizó el pelo'],1],
 ['Te metes en la cama y oyes «Espurri’l cobertor». ¿Qué tienes que hacer con la manta?',['Darle la vuelta','Doblarla','Sacudirla','Estirarla'],3],
 ['Llevas una semana con gripe y tu vecina te pregunta «¿Yá alicaste?». ¿Qué quiere saber?',['Si ya te ha visto el médico','Si ya sabes quién te contagió','Si ya te has tomado la medicina','Si ya has empezado a recuperarte'],3],
 ['Tu amigo promete llegar en cinco minutos y alguien comenta «Nun te enfotes nél». ¿Qué te aconseja?',['Que no te enfades con él','Que no le metas prisa','Que no le pongas excusas','Que no te fíes de él'],3],
 ['Se acaba el último trozo de tarta y Pilo amurnia. ¿Qué le pasa?',['Se entristece','Se queda perplejo','Se muere de vergüenza','Se pone furioso'],0],
 ['Te ofrecen un sitiu afayadizu para echar la siesta. ¿Qué te están prometiendo?',['Un sitio que se encuentra enseguida','Un sitio donde estarás a gusto','Un sitio donde nadie te verá','Un sitio que acaba de quedar libre'],1]
];
let vitorAnswers=[];
scenarios.vitorVictory={title:'Sietes · VítorQuiz superado',time:'10:10',gameDate:'2026-07-11',resume:()=>showVitorReward(),validate:s=>Number.isFinite(s.savedAt)&&s.keyPieces===4};
function drawSietesHorreu(time=0){
 const extra=Math.max(0,ctx.canvas.height/density-180);
 rect(0,-extra*.45,200,180+extra,'#86aab4');mountains(200,138,true);
 rect(0,119,200,61+extra*.55,'#6e8254');
 for(const [x,y] of [[12,107],[191,119]])tree(x,y,true,.32);
 for(const x of [40,139]){poly([[x,122],[x+4,85],[x+12,85],[x+16,122]],'#9c927b');rect(x-3,83,22,4,'#cec1a2')}
 rect(33,48,128,36,'#71553d');for(let x=38;x<160;x+=7)rect(x,49,1,33,'#3f332b');
 brecenaRoof(28,26,139,24);rect(85,58,21,26,'#40382e');line([[88,61],[88,81]],'#a68a62',1);
 line([[101,119],[101,103],[110,103],[110,85]],'#a38d6d',4);
}
function drawVitorClose(time,id=3,angry=false,flag=false){
 drawSietesHorreu(time);
 ctx.save();ctx.translate(100,27);ctx.scale(3.1,3.1);
 drawBrecenaPortraitLegs(id);
 const pose=flag?{side:1,hand:[14,18],grip:true}:null;
 drawPortraitBody(id,time,pose);drawFace(id,0,people[id].skin,!angry,false,false,[.3,1,.6,0][Math.floor(time/120)%4]);
 if(angry){
  line([[-4.7,2.6],[-1.3,3.4]],'#65503f',1.1);line([[1.3,3.4],[4.7,2.6]],'#65503f',1.1);
 }
 if(flag){
  const wave=Math.sin(time/190)*1.3;
  line([[14,-7],[14,39]],'#9d7950',1.1);
  poly([[14,-7],[30,-7+wave],[29,4+wave],[14,4]],'#3675bd');
  line([[20,-4],[20,2]],'#f2d25e',.9);line([[17.5,-2],[23.2,-2]],'#f2d25e',.9);
  drawHand(14,18,people[id].skin,-1,true);
 }
 ctx.restore();
 if(flag)for(let i=0;i<64;i++)rect(seed(i+819)*200,(i*13+time*.04)%180,2,1.4,['#f4d26a','#7ba9dd','#a0d1aa','#e99baf'][i%4]);
}
function showVitorQuizIntro(step=0){globalThis.musicCue?.('vitor');
 const lines=[
  ['Vítor','Mira, Pilo, ¿sabes cómo se llaman estas construcciones típicas asturianas que hay en Sietes?'],
  ['Pilo','¡Claro! Son aparcamientos elevados pa tractores pequeños. Así no se mojan cuando llueve.'],
  ['Vítor','¡Pero qué dices, ho! ¡Son hórreos! Es hora de darte unas lecciones de lengua asturiana. ¿Estás preparado?']
 ];
 const [name,text]=lines[step],id=step===1?4:3;
 specialScene(name,text,t=>drawVitorClose(t,id,step===2),
  step<2?[['HABLAR',()=>showVitorQuizIntro(step+1)]]:[['SÍ',showVitorInstructions],['NO',showVitorGameOver]],true,'vitor-quiz');
}
function showVitorInstructions(){globalThis.musicCue?.('vitor');
 specialScene('VítorQuiz','Responde correctamente las ocho preguntas. Puedes cometer dos errores: al tercer fallo termina la partida. Necesitas al menos cinco aciertos para seguir el Camín.',t=>drawVitorClose(t),[['EMPEZAR',()=>{vitorAnswers=[];showVitorQuestion()}]],true,'vitor-quiz');
}
function addVitorProgress(){
 const progress=document.createElement('ol');progress.className='vitor-progress';progress.setAttribute('aria-label','Progreso de VítorQuiz');
 for(let i=0;i<8;i++){
  const answer=vitorAnswers[i],dot=document.createElement('li');
  dot.className=answer===undefined?'pending':answer?'correct':'wrong';dot.textContent=answer===undefined?'':answer?'✓':'×';
  dot.setAttribute('aria-label','Pregunta '+(i+1)+': '+(answer===undefined?'pendiente':answer?'acierto':'fallo'));progress.append(dot);
 }
 app.querySelector('.story-scene').append(progress);
}
function showVitorQuestion(){globalThis.musicCue?.('vitor');
 const [question,answers]=vitorQuestions[vitorAnswers.length];
 specialScene('Vítor',question,t=>drawVitorClose(t),answers.map((answer,index)=>[answer,()=>answerVitorQuestion(index)]),true,'vitor-quiz');
 addVitorProgress();
}
function answerVitorQuestion(index){
 if(vitorAnswers.length>=8)return;
 const [,answers,correctIndex]=vitorQuestions[vitorAnswers.length],correct=index===correctIndex;
 vitorAnswers.push(correct);playEffect(correct?'success':'slap');
 if(vitorAnswers.filter(value=>!value).length>=3){showVitorGameOver();return}
 const finished=vitorAnswers.length===8;
 specialScene('Vítor',correct?'¡Bien dicho! Así se habla.':'Esta vez no, ho. La respuesta correcta es: '+answers[correctIndex]+'.',t=>drawVitorClose(t,3,!correct),[['CONTINUAR',finished?()=>vitorAnswers.filter(Boolean).length>=5?showVitorReward():showVitorGameOver():showVitorQuestion]],true,'vitor-quiz');
 addVitorProgress();
}
function showVitorGameOver(){
 gameOverScene('',time=>{
  drawVitorClose(time,3,true);
  drawGameOverIris(time,1500);
 },[['REINTENTAR',showVitorInstructions],['SALIR',cover]]);
}
function showVitorReward(){globalThis.musicCue?.('vitor');
 if(typeof completeMinigame==='function'&&completeMinigame('vitor'))return;
 playEffect('success');
 specialScene('Vítor','Eres increíble, sabía que lo podías conseguir. Te mereces seguir con nosotros en el Camín. ¡Vamos!',t=>drawVitorClose(t,3,false,true),[['A CAMINAR',showAnayoTransition],['GUARDAR',()=>saveJanoChapter('vitorVictory')]],true,'vitor-quiz');
}
