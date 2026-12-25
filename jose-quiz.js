const joseQuestions=[
 ['Mi güelo inventó el chimichanga.',false,'Lo que inventó fue el chimichurri.'],
 ['La boina de lana merina enfría la cabeza cuando hace sol.',true],
 ['Mi güelo fue el primero que cultivó una lechuga en la Península Ibérica.',false,'En realidad sólo fue el primero en cultivarla en Asturias.'],
 ['Mi velocidad de lectura de código morse es de 10 PPM.',false,'Es de 25 PPM.'],
 ['Mi peor pesadilla está relacionada con bobinas de cable gigantes que se caen de trenes.',true],
 ['Mi güelo cargaba sacos de 50 kilos, uno en cada mano.',false,'Cargaba dos sacos de 50 kilos en cada mano.'],
 ['Me bebí 12 botellas de sidra de una sentada.',true],
 ['Mi güelo acuñó la frase «A inteligencia ganarasme, pero a fuerza non» al cargar a hombros a un burro para atravesar un arroyo.',true]
];
let joseAnswers=[];
function drawJoseQuizPortrait(time){
 drawDevaLandscape();
 const frame=typeof fullPortraitFrame==='function'?fullPortraitFrame():null;
 ctx.save();ctx.translate(98,frame?frame.y:29);const scale=frame?frame.scale:3.85;ctx.scale(scale,scale);
 drawPortraitBody(2,time,null);
 drawFace(2,0,people[2].skin,true,false,false,[0,.85,1.45,.55][Math.floor(time/100)%4]);
 ctx.restore();
}
function joseQuizIntro(){globalThis.musicCue?.('jose');
 specialScene('Jose','Ahora tomo yo el mando. Para saber si eres digno de esta misión, tendrás que responder una serie de preguntas correctamente. ¿Estás preparado?',drawJoseQuizPortrait,[['SÍ',joseQuizInstructions],['NO',joseQuizGameOver]]);
}
function joseQuizInstructions(){globalThis.musicCue?.('jose');
 specialScene('JoseQuiz','Responde las ocho preguntas de verdadero o falso. Necesitas al menos cinco aciertos para conseguir la recompensa. Si llegas al tercer fallo, se acaba la partida.',drawJoseQuizPortrait,[['EMPEZAR',()=>{
  joseAnswers=[];showJoseQuestion();
 }]]);
}
function showJoseQuestion(){globalThis.musicCue?.('jose');
 const [question]=joseQuestions[joseAnswers.length];
 specialScene('Jose',question,drawJoseQuizPortrait,[['VERDADERO',()=>answerJoseQuestion(true)],['FALSO',()=>answerJoseQuestion(false)]],true,'jose-quiz');
 const [trueButton,falseButton]=app.querySelector('.story-buttons').children;
 trueButton.classList.add('quiz-true');
 falseButton.classList.add('quiz-false');
 renderJoseProgress();
}
function renderJoseProgress(){
 const progress=document.createElement('ol');
 progress.className='jose-progress';
 progress.setAttribute('aria-label','Progreso de JoseQuiz');
 for(let index=0;index<joseQuestions.length;index++){
  const dot=document.createElement('li'),answer=joseAnswers[index];
  const state=answer===undefined?'pending':answer?'correct':'wrong';
  dot.className=state;
  dot.textContent=answer===undefined?'':answer?'✓':'×';
  dot.setAttribute('aria-label','Pregunta '+(index+1)+': '+({pending:'pendiente',correct:'acierto',wrong:'fallo'}[state]));
  progress.append(dot);
 }
 app.querySelector('.story-scene').append(progress);
}
function answerJoseQuestion(answer){
 const [,truth,explanation]=joseQuestions[joseAnswers.length];
 const correct=answer===truth;
 joseAnswers.push(correct);
 playEffect(correct?'success':'tap');
 const failed=joseAnswers.filter(result=>!result).length>=3;
 const finished=joseAnswers.length===joseQuestions.length;
 const feedback=(correct?'¡Correcto!':'Has fallado. La respuesta era '+(truth?'verdadero':'falso')+'.')+(explanation?' '+explanation:'');
 specialScene('Jose',feedback,drawJoseQuizPortrait,[['CONTINUAR',failed?joseQuizGameOver:finished?showJoseQuizPrize:showJoseQuestion]],true,'jose-quiz');
 renderJoseProgress();
}
function joseQuizGameOver(){
 gameOverScene('',time=>{
  drawJoseQuizPortrait(time);
  drawGameOverIris(time,1250);
 },[['REINTENTAR',joseQuizIntro],['SALIR',cover]]);
}
function drawJoseBack(head,skin){
 ctx.save();ctx.translate(0,head);
 poly([[-5.8,2],[5.7,2],[5.5,7],[4.4,10.2],[2.7,12],[-2.7,12],[-4.5,10.2],[-5.7,7]],'#34252b');
 poly([[-5,3],[4.9,3],[4.8,7.3],[3.8,10],[2.4,11.3],[-2.5,11.3],[-4,9.8],[-5,7]],skin);
 poly([[-4.8,7.1],[-2.8,9.6],[2.6,9.6],[4.6,7.4],[3.7,10],[2.3,11.2],[-2.5,11.2],[-4,9.7]],'#a96950');
 rect(-6,5.5,1.4,2.7,'#bc7a59');rect(4.6,5.5,1.4,2.7,'#bc7a59');
 poly([[-7,2.1],[-6.4,.1],[-4.4,-2.1],[3.1,-2.3],[5.8,-.8],[6.8,1.6],[4.6,3.6],[-4.8,3.6]],'#111116');
 line([[-5.4,.9],[-3.6,-1],[2.9,-1.3],[5.1,.1]],'#44444e',.65);
 line([[-4.7,3.2],[-1.5,3.6],[2.1,3.6],[4.7,3.1]],'#252631',.6);
 ctx.restore();
}
function showJoseQuizPrize(){globalThis.musicCue?.('jose');
 if(typeof completeMinigame==='function'&&completeMinigame('jose'))return;
 specialScene('Jose','Eres increíble, sabía que lo podías conseguir. Ahora empieza el Camín de verdad. ¡Vamos!',time=>{
  drawDevaLandscape();
  const turn=Math.cos(time/340);
  const scale=Math.max(.28,Math.abs(turn))*Math.sign(turn||1);
  ctx.save();ctx.translate(100,123-Math.abs(Math.sin(time/155))*5);
  ctx.scale(scale,1);figure(2,0,0,1.85,1,false,Math.sin(time/100)*2,null,true,turn<0);
  ctx.restore();
  const colors=['#facd70','#f08e9f','#7ed4af','#9abaff'];
  for(let i=0;i<64;i++){
   const x=seed(i+909)*200+Math.sin(time/360+i)*5;
   const y=typeof fullSceneParticleY==='function'?fullSceneParticleY(seed(i+804),time,.033+seed(i+29)*.052):(seed(i+804)*142+time*(.033+seed(i+29)*.052))%142-3;
   rect(x,y,2+seed(i+63)*2,1.6,colors[i%colors.length]);
  }
 },[['GUARDAR',()=>saveTrailCheckpoint('joseQuizVictory')],['A CAMINAR',()=>showStaffTrail(false)]],true,'bus-prize');
 playEffect('success');
}
