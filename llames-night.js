// Llames · MariñoQuiz, noche en la Posada y PiloQuiz. Separate from De sol a luna.
let llamesChapter={part:'marinoIntro',step:0},nightQuiz={kind:'marino',answers:[]};
const llamesPhotoYears=[2005,2003,2012,2024,2011,2006,1988,2008];
const llamesPhotoChoices=[[2001,2005,2008,2010],[2003,1999,2006,2012],[2009,2015,2012,2006],[2019,2022,2020,2024],[2011,2007,2014,2009],[2004,2008,2006,2010],[1992,1986,1990,1988],[2005,2008,2011,2002]];
const piloQuizQuestions=[
 ['Cuando digo «voy a ver un vídeo y lo dejo», ¿cuántas horas acabo pasando en TikTok al día?',['Veinte minutos, con alarma.','Entre 8 y 9 horas al día, sin pausa.','Una hora, sólo los domingos.','Tres horas al mes.'],1],
 ['En mi poema «Verde» escribí «Ella tiene los ojos verdes que se confunden…». ¿Cómo rematé el verso?',['…con los prados del Sueve.','…con la esperanza del alba.','…con el semáforo en verde.','…con mis acciones de energía.'],2],
 ['¿Qué acciones de mi cartera espero que suban con el cambio de gobierno del 29N?',['Berkeley Energia Limited.','Helados del Cantábrico S. A.','Autobuses Interplanetarios.','Geranios del Norte.'],0],
 ['Me siento en un asador y abro la carta por puro disimulo. ¿Qué voy a pedir?',['Ensalada sin aliñar.','Sopa fría de pepino.','Tofu a la plancha.','Costillas.'],3],
 ['Si me mandas a por helado, ¿con qué combinación de sabor y marca voy a volver?',['Chocolate de La Ibense.','Vainilla de Los Valencianos.','Pistacho de La Escandinava.','Limón de Los Montañeses.'],1],
 ['Tengo que contarles una cosina a mis amigos. ¿Qué medio de comunicación elijo?',['Un burofax certificado.','Una paloma mensajera.','Un audio de WhatsApp.','Un mensaje en código morse.'],2],
 ['En mis tiempos mozos hice unas cuantas tonterías. ¿Qué llegué a fumarme una vez?',['Unas hojas de geranio del descansillo del piso de Jose.','El envoltorio de un Huesito.','Un mapa del Camín.','Una servilleta del asador.'],0],
 ['Hace años tenía una afición que a mis parejas les hacía más bien poca gracia. ¿En qué consistía?',['Cronometrar los semáforos.','Coleccionar tickets del autobús.','Recitar la bolsa durante la cena.','Quedarme contemplando el escaparate de un asador de pollos.'],3]
];
const nightParts=['marinoIntro','marinoQuiz','marinoReward','mosquitoArrival','laserIntro','laserInstructions','laserGame','laserClear','laserReward','sleep','hideIntro','hideGame','hideReward','breakfast','piloIntro','piloInstructions','piloQuiz','piloReward','nextStage'];
scenarios.llamesNight={title:s=>'Llames · '+({marinoIntro:'MariñoQuiz',marinoQuiz:'MariñoQuiz',marinoReward:'MariñoQuiz superado',mosquitoArrival:'Mosquitos en la habitación',laserIntro:'Láser antimosquitos',laserInstructions:'Láser antimosquitos · Instrucciones',laserGame:'Láser antimosquitos',laserClear:'Mosquitos eliminados',laserReward:'Una noche tranquila',sleep:'A dormir',hideIntro:'Pilo se despierta',hideGame:'El escondite',hideReward:'Pilo a salvo',breakfast:'Desayuno',piloIntro:'PiloQuiz',piloInstructions:'PiloQuiz',piloQuiz:'PiloQuiz',piloReward:'PiloQuiz superado',nextStage:'Listos para continuar'}[s.part]),time:s=>['hideIntro','hideGame','hideReward','breakfast','piloIntro','piloInstructions','piloQuiz','piloReward','nextStage'].includes(s.part)?'7:47':'22:42',gameDate:'2026-07-12',validate:s=>Number.isFinite(s.savedAt)&&[5,6].includes(s.keyPieces)&&nightParts.includes(s.part)&&s.base&&s.base.phase===3&&(!s.answers||Array.isArray(s.answers)&&s.answers.length<=8&&s.answers.every(x=>typeof x==='boolean'))&&(!s.laser||validMosquito15(s.laser))&&(!s.hide||validHide16(s.hide)),resume:resumeLlamesChapter};
function setLlamesChapter(part,step=0){llamesChapter={part,step}}
function saveLlamesChapter(){
 const extra=llamesChapter.part==='laserGame'?{laser:mosquito15Snapshot()}:llamesChapter.part==='hideGame'?{hide:hide16Snapshot()}:{};
 const save={scenario:'llamesNight',...llamesChapter,answers:[...nightQuiz.answers],quizKind:nightQuiz.kind,base:JSON.parse(JSON.stringify({...llames,zone:Math.min(8,llames.zone),hideMode:false})),...extra,keyPieces:llames.keyPieces??5,savedAt:Date.now(),gameDate:['hideIntro','hideGame','hideReward','breakfast','piloIntro','piloInstructions','piloQuiz','piloReward','nextStage'].includes(llamesChapter.part)?'2026-07-12':'2026-07-11'};
 try{localStorage.setItem(saveKey,JSON.stringify([save,...readSavedGames()]));const feedback=app.querySelector('.save-feedback');if(feedback)feedback.textContent='Partida guardada.'}catch(error){const f=app.querySelector('.save-feedback');if(f)f.textContent=saveFailureMessage(error)}
}
function resumeLlamesChapter(save){
 startLlames({...save.base,hideMode:false});llamesChapter={part:save.part,step:save.step??0};nightQuiz={kind:save.quizKind??'marino',answers:save.answers??[]};
 const routes={marinoIntro:showMarinoQuizInstructions,marinoQuiz:()=>showNightQuiz('marino'),marinoReward:showMarinoQuizReward,mosquitoArrival:showMosquitoArrival,laserIntro:()=>showLaserIntro(save.step??0),laserInstructions:showLaserInstructions,laserGame:()=>startMosquito15(save.laser),laserClear:showMosquito15Clear,laserReward:showMosquito15Reward,sleep:showLlamesSleep,hideIntro:()=>showHide16Intro(save.step??0),hideGame:()=>startHide16(save.hide),hideReward:()=>showHide16Reward(true),breakfast:()=>showLlamesBreakfast(save.step??1),piloIntro:()=>showPiloQuizIntro(save.step??0),piloInstructions:showPiloQuizInstructions,piloQuiz:()=>showNightQuiz('pilo'),piloReward:showPiloQuizReward,nextStage:showLlamesNextStage};routes[save.part]();
}
// Replace the previously prepared entrance, preserving the existing bedroom dialogue.
showLlamesMarinoQuizEntrance=showMarinoQuizInstructions;
function showMarinoQuizInstructions(){globalThis.musicCue?.('marino');
 setLlamesChapter('marinoIntro');specialScene('Mariño','Soy el director del documental Camín. Te desafío a calcular el año de las 8 fichas que te voy a mostrar. Al tercer fallo termina la partida; necesitas al menos 6 aciertos.',t=>drawLlamesWalkPortrait(t,0,true),[['EMPEZAR',()=>{nightQuiz={kind:'marino',answers:[]};showNightQuiz('marino')}]],true,'anayo-portrait',180);
}
const llamesPhotoCache=new Map();
function llamesQuizPhoto(index){
 if(llamesPhotoCache.has(index))return llamesPhotoCache.get(index);
 const entry={ready:false},im=new Image();llamesPhotoCache.set(index,entry);
 im.onload=()=>{
  // Render the sample cards at reduced resolution, with a fixed grain texture.
  const c=document.createElement('canvas'),ratio=Math.min(1,320/im.naturalWidth,240/im.naturalHeight);c.width=Math.round(im.naturalWidth*ratio);c.height=Math.round(im.naturalHeight*ratio);const g=c.getContext('2d');g.drawImage(im,0,0,c.width,c.height);
  const pixels=g.getImageData(0,0,c.width,c.height);let n=251+index;
  for(let i=0;i<pixels.data.length;i+=4){n=(Math.imul(n,1664525)+1013904223)>>>0;const grain=(n/4294967296-.5)*35;for(let j=0;j<3;j++)pixels.data[i+j]=Math.max(0,Math.min(255,pixels.data[i+j]+grain))}g.putImageData(pixels,0,0);entry.image=c;entry.ready=true;
 };im.onerror=()=>{entry.error=true};im.src='ficha'+index+'.svg';return entry;
}
function drawNightQuizPortrait(t,id){
 if(id===0){drawLlamesBedroom(t,0,0);rect(0,0,200,180,'rgba(9,15,34,.55)')}else{drawLlamesPanorama(t,0,0,800);drawLlamesTendejon(t)}
 ctx.save();ctx.translate(100,25);ctx.scale(3.9,3.9);drawPortraitBody(id,t,{hands:{1:[7,25],'-1':[-7,25]}});drawFace(id,0,people[id].skin,true,false,false,[.3,.8,.4,0][Math.floor(t/110)%4]);ctx.restore();
}
function drawMarinoPhotoQuestion(t,index){
 rect(0,0,200,180,'#172a38');ctx.save();ctx.translate(100,17);ctx.scale(.93,.93);drawPortraitBody(0,t,{hands:{1:[7,25],'-1':[-7,25]}});drawFace(0,0,people[0].skin,true,false,false,[.3,.8,0][Math.floor(t/110)%3]);ctx.restore();
 const entry=llamesQuizPhoto(index);rect(5,63,190,113,'#cfbda0');rect(7,65,186,109,'#101d27');
 if(entry.ready){const im=entry.image,scale=Math.min(182/im.width,105/im.height),w=im.width*scale,h=im.height*scale;ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(im,100-w/2,119.5-h/2,w,h);ctx.restore()}
 else avLabel(entry.error?'No se pudo cargar la foto':'Cargando fotografía…',100,120,'#fff0cc',5);
}
function addNightQuizProgress(){
 const progress=document.createElement('ol');progress.className='llames-quiz-progress';progress.setAttribute('aria-label','Progreso de '+(nightQuiz.kind==='marino'?'MariñoQuiz':'PiloQuiz'));
 for(let i=0;i<8;i++){const dot=document.createElement('li'),v=nightQuiz.answers[i];dot.className=v===undefined?'pending':v?'correct':'wrong';dot.textContent=v===undefined?'':v?'✓':'×';dot.setAttribute('aria-label','Pregunta '+(i+1)+': '+(v===undefined?'pendiente':v?'acierto':'fallo'));progress.append(dot)}app.querySelector('.story-scene').append(progress);
}
function showNightQuiz(kind){globalThis.musicCue?.(kind);
 nightQuiz.kind=kind;setLlamesChapter(kind==='marino'?'marinoQuiz':'piloQuiz');
 if(nightQuiz.answers.filter(x=>!x).length>=3){showNightQuizOver(kind);return}if(nightQuiz.answers.length>=8){kind==='marino'?showMarinoQuizReward():showPiloQuizReward();return}
 const index=nightQuiz.answers.length,options=kind==='marino'?llamesPhotoChoices[index]:piloQuizQuestions[index][1];
 specialScene(kind==='marino'?'Mariño':'Pilo',kind==='marino'?'¿De qué año es esta foto?':piloQuizQuestions[index][0],t=>kind==='marino'?drawMarinoPhotoQuestion(t,index):drawNightQuizPortrait(t,4),[...options.map((text,i)=>[kind==='pilo'?String(text).replace(/\.$/,''):String(text),()=>answerNightQuiz(i)])],true,kind==='marino'?'llames-photo-quiz':'anayo-portrait night-pilo-quiz',180);addNightQuizProgress();
 if(kind==='marino')app.querySelector('canvas').setAttribute('aria-label','Fotografía '+(index+1)+' de MariñoQuiz');
}
function answerNightQuiz(index){
 const kind=nightQuiz.kind,q=nightQuiz.answers.length;if(q>=8)return;
 const correct=kind==='marino'?llamesPhotoChoices[q][index]===llamesPhotoYears[q]:index===piloQuizQuestions[q][2];nightQuiz.answers.push(correct);playEffect(correct?'success':'tap');
 const failed=nightQuiz.answers.filter(x=>!x).length>=3;
 specialScene(kind==='marino'?'Mariño':'Pilo',correct?'¡Correcto!':kind==='marino'?'No, esta fotografía es de '+llamesPhotoYears[q]+'.':'La respuesta correcta era: '+piloQuizQuestions[q][1][piloQuizQuestions[q][2]],t=>kind==='marino'?drawMarinoPhotoQuestion(t,q):drawNightQuizPortrait(t,4),[['CONTINUAR',()=>failed?showNightQuizOver(kind):showNightQuiz(kind)]],true,kind==='marino'?'llames-photo-quiz':'anayo-portrait',180);addNightQuizProgress();
}
function showNightQuizOver(kind,face=kind==='marino'?0:4){
 specialScene('GAME OVER','',t=>{drawNightQuizPortrait(t,face);rect(0,0,200,180,'rgba(0,0,0,'+Math.min(1,t/1200)+')')},[['REINTENTAR',()=>kind==='marino'?showMarinoQuizInstructions():showPiloQuizInstructions()],['SALIR',cover]],true,'anayo-portrait',180);const b=app.querySelector('.story-buttons');b.hidden=true;sceneCue={delay:1300,action:()=>b.hidden=false};
}
function llamesRewardButtons(){for(const b of app.querySelector('.story-buttons').children)if(!b.classList.contains('icon-save')){b.classList.remove('dialogue-option');b.classList.add('gold','big')}}
function llamesConfetti(t){drawHuntConfetti(t)}
function drawMarinoCamera(t){
 drawLlamesBedroom(t,0,0);rect(0,0,200,180,'rgba(9,15,34,.35)');
 ctx.save();ctx.translate(100,22+Math.sin(t/120)*1.5);ctx.scale(3.5,3.5);drawPortraitBody(0,t,{hands:{1:[7,12],'-1':[-7,12]}});drawFace(0,0,people[0].skin,true);rect(-9,6,18,11,'#1b2b35');rect(-7,4,7,3,'#334650');ctx.beginPath();ctx.arc(0,11,4.7,0,Math.PI*2);ctx.fillStyle='#7798a2';ctx.fill();ctx.beginPath();ctx.arc(0,11,3,0,Math.PI*2);ctx.fillStyle='#17222e';ctx.fill();rect(5,5,4,3,'#f8eab9');drawHand(-7,12,people[0].skin,1,true);drawHand(7,12,people[0].skin,-1,true);ctx.restore();
 const pulse=t%650;if(pulse<80){rect(0,0,200,180,'rgba(255,255,235,'+(.6*(1-pulse/80))+')')}llamesConfetti(t);
 const count=Math.floor(t/650);if(count!==llamesChapter.flash){llamesChapter.flash=count;playEffect('photo')}
}
function showMarinoQuizReward(){globalThis.musicCue?.('marino');
 if(typeof completeMinigame==='function'&&completeMinigame('marino'))return;setLlamesChapter('marinoReward');specialScene('Mariño','Eres increíble, has demostrado tener más memoria que Miguel, que ya es decir. ¡Vamos!',drawMarinoCamera,[['A DORMIR',showMosquitoArrival],['GUARDAR',saveLlamesChapter]],true,'anayo-portrait',180);llamesRewardButtons();playEffect('success')}
// Adapt the wide bedroom drawings to the phone without cutting off the side beds.
function drawLlamesWideScene(time,painter,day=false){
 const box=ctx.canvas.getBoundingClientRect(),height=box.width?Math.max(180,box.height/box.width*200):180;
 if(ctx.canvas.height!==Math.round(height*density))ctx.canvas.height=Math.round(height*density);
 ctx.setTransform(density,0,0,density,0,0);const offset=(height-180)*.48;rect(0,0,200,height,day?'#83b1c8':'#172332');rect(0,offset+(day?134:112),200,height,day?'#87916b':'#29252c');ctx.save();ctx.translate(0,offset);painter();ctx.restore();
}
function drawNightBeds(t,{mobile=false,mosquitoes=false,day=false,three=false,waking=false}={}){
 rect(0,0,200,180,day?'#c9b592':'#202b3c');llamesStone(0,26,200,85);rect(0,112,200,68,day?'#ab865e':'#53483f');
 rect(153,20,37,48,'#654c3a');rect(156,23,31,42,day?'#9dc5c6':'#152b46');line([[171,23],[171,65]],'#9c8159',1);poly([[154,20],[145,26],[145,69],[154,65]],'#86664b');
 const beds=three?[[4,14],[1,76],[0,138]]:[[0,22],[1,105]];
 for(const [id,x] of beds){const w=three?47:65;drawLlamesBed(x,105,w);ctx.save();ctx.translate(x+w/2,99-(waking&&id===4?12:0));ctx.scale(1.25,1.25);drawFace(id,0,people[id].skin,false);if(!waking||id!==4){for(const side of [-1,1]){rect(side*3-1.6,4.5,3.3,1.7,people[id].skin);line([[side*3-1,5.6],[side*3+1,5.6]],'#5b4639',.6)}}ctx.restore();poly([[x+2,112],[x+w-2,112],[x+w+5,137],[x-4,137]],id===0?'#607c8e':'#7b8166');if((!mobile||id!==0)&&!(waking&&id===4))avLabel('ZZZ',x+w/2,88+Math.sin(t/500+id),'#d0d6ca',5)}
 if(!day)rect(0,0,200,180,'rgba(7,12,27,.56)');
 if(mobile){rect(65,105,6,10,'#192631');rect(66,106,4,7,'#d7f0ed');const glow=ctx.createRadialGradient(68,107,0,68,107,28);glow.addColorStop(0,'rgba(176,222,238,.5)');glow.addColorStop(1,'rgba(176,222,238,0)');ctx.fillStyle=glow;ctx.fillRect(40,78,56,56)}
 if(mosquitoes)for(let i=0;i<10;i++){const p=nightRoomMosquitoPosition(t,i);drawNightMosquito(p.x,p.y,t+i*100,.38)}
}
function nightRoomMosquitoPosition(t,i){
 const phase=i*Math.PI*2/10,spread=Math.min(1,Math.max(0,(t-i*95)/1200));
 const x=100+Math.sin(t/(1700+i*53)+phase)*78+Math.sin(t/190+phase)*3;
 const y=85+Math.cos(t/(1250+i*37)+phase*1.7)*53+Math.cos(t/230+i)*3;
 return {x:174+(x-174)*spread,y:40+(y-40)*spread};
}
function drawMosquitoArrival(t){
 drawLlamesWideScene(t,()=>drawNightBeds(t,{mobile:true,mosquitoes:true}));
 const buzz=Math.floor(t/700);if(llamesChapter.mosquitoBuzz!==buzz){llamesChapter.mosquitoBuzz=buzz;playEffect('mosquito')}
}
function showMosquitoArrival(){globalThis.musicCue?.('mosquito');
 setLlamesChapter('mosquitoArrival');llames.windowOpen=true;
 specialScene('','',drawMosquitoArrival,[['HABLAR',()=>showLaserIntro(0)]],false,'anayo-portrait llames-wide-scene',180);const b=app.querySelector('.story-buttons');b.hidden=true;sceneCue={delay:6000,action:()=>b.hidden=false};
}
function drawMiguelLaserBed(t,laser=false){
 // One reclining Miguel, drawn directly; no other character underneath his head.
 rect(0,0,200,180,'#253040');rect(29,12,142,168,'#654c3b');rect(35,18,130,161,'#b3b2a1');
 poly([[47,25],[151,25],[157,81],[42,81]],'#d9d3be');line([[47,27],[150,27]],'#f2e7ca',1.5);
 poly([[58,86],[83,75],[117,75],[142,86],[153,131],[48,131]],people[1].shirt);
 poly([[95,64],[112,64],[112,78],[104,84],[95,78]],people[1].skin);
 ctx.save();ctx.translate(100,31);ctx.scale(3.1,3.1);drawFace(1,0,people[1].skin,true,false,false,[.3,.7,0][Math.floor(t/115)%3]);ctx.restore();
 poly([[36,105],[165,105],[169,180],[33,180]],'#536d7c');line([[37,106],[163,106]],'#a8b7b2',2);
 for(let x=45;x<165;x+=17)line([[x,116],[x-3,179]],'#47616e',.6);
 if(laser){line([[139,110],[149,97],[158,90]],'#2a2930',6);line([[139,110],[149,97],[158,90]],people[1].skin,4.5);rect(153,72,13,22,'#425c65');rect(156,63,7,14,'#89b7b0');rect(153,83,13,3,'#c9b067');drawHand(158,90,people[1].skin,-1,true)}
 rect(0,0,200,180,'rgba(9,15,32,.43)');
}
function showLaserIntro(step=0){globalThis.musicCue?.('mosquito');
 setLlamesChapter('laserIntro',step);specialScene('Miguel',step?'Menos mal que traje el cañón láser casero que Jose me fabricó pa mi cumpleaños.':'Jo, Mariño, con la luz del móvil no haces más que atraer mosquitos, y los odio más que a Norman Osborn.',t=>drawMiguelLaserBed(t,step===1),[['HABLAR',()=>step?showLaserInstructions():showLaserIntro(1)]],true,'anayo-portrait',180);
}
function showLaserInstructions(){globalThis.musicCue?.('mosquito');
 setLlamesChapter('laserInstructions');specialScene('Miguel','Mueve el mando semicircular para apuntar y levanta el dedo para disparar. Tienes 100 disparos y 2 minutos para eliminar 28 mosquitos. Si llegan a mi mano, pierdo una vida. ¡Sólo tengo tres!',t=>drawMiguelLaserBed(t,true),[['QUE COMIENCE LA MATANZA',()=>startMosquito15()]],true,'anayo-portrait',180);
}
function showMosquito15Clear(){globalThis.musicCue?.('mosquito');
 if(typeof completeMinigame==='function'&&completeMinigame('mosquito'))return;setLlamesChapter('laserClear');specialScene('Miguel','',t=>drawLlamesWideScene(t,()=>{drawNightBeds(t)}),[['¡LOS MOSQUITOS HAN CAÍDO!',showMosquito15Reward],['GUARDAR',saveLlamesChapter]],true,'anayo-portrait llames-wide-scene',180)}
function showMosquito15Reward(){globalThis.musicCue?.('mosquito');setLlamesChapter('laserReward');specialScene('','¡Genial! Gracias a tu ayuda, nuestros amigos pasarán una buena noche.',t=>drawLlamesWideScene(t,()=>{drawNightBeds(t)}),[['A DORMIR',showLlamesSleep],['GUARDAR',saveLlamesChapter]],false,'anayo-portrait llames-wide-scene',180)}
let sleepSawArt;

// x is the horizontal centre and y the top of the effect in scene coordinates.
function drawLlamesSleepSaw(x,y,width,time){
 const scale=width/100;
 const phase=still.matches?0:time/150;
 const stroke=Math.sin(phase)*4;
 ctx.save();
 ctx.translate(x-width/2,y);
 ctx.scale(scale,scale);
 ctx.imageSmoothingEnabled=false;
 if(sleepSawArt.complete&&sleepSawArt.naturalWidth){
  ctx.drawImage(sleepSawArt,0,0,128,72,5,29,90,42);
  // Slide along the blade so its teeth stay on the cut.
  ctx.drawImage(sleepSawArt,128,0,96,88,7+stroke,4+stroke*.87,73,56);
  for(let i=0;i<3;i++){
   const lift=still.matches?0:Math.max(0,Math.sin(phase-i*.5))*5;
   rect(56+i*8,67-i*1.6-lift,3.8-i*.5,2.4,'#ffc365');
  }
 }
 for(let i=0;i<3;i++){
  const drift=still.matches?0:Math.sin(time/460-i*.65)*2;
  avLabel('Z',64+i*11,26-i*9+drift,'#fff0ae',10+i*2);
 }
 ctx.restore();
}

function showLlamesSleep(){globalThis.musicCue?.('night');
 if(!sleepSawArt){sleepSawArt=new Image();sleepSawArt.src='noche.svg'}
 setLlamesChapter('sleep');
 specialScene('','',t=>drawLlamesWideScene(t,()=>{
  const day=t>=10000;drawNightBeds(t,{three:true,day,waking:day});
  if(t<5000)rect(0,0,200,180,'rgba(0,0,0,'+Math.min(.6,t/5000*.6)+')');
  if(!day)drawLlamesSleepSaw(100,4,80,t);
  if(t>=5000){const mins=22*60+42+Math.round(Math.min(1,(t-5000)/5000)*545),h=Math.floor(mins/60)%24,m=mins%60;rect(47,64,106,30,'#0c1820');avLabel(String(h).padStart(2,'0')+':'+String(m).padStart(2,'0'),100,85,'#d5edb6',18)}
 }),[['DESPERTAR',()=>showHide16Intro(0)],['GUARDAR',saveLlamesChapter]],false,'anayo-portrait llames-wide-scene',180);
 const b=app.querySelector('.story-buttons');b.hidden=true;sceneCue={delay:10000,action:()=>{playEffect('alarm');llames.night=false;const copy=app.querySelector('.story-copy>p');copy.textContent='';copy.hidden=true;b.hidden=false}};
}
function showPiloQuizIntro(step=0){globalThis.musicCue?.('pilo');
 setLlamesChapter('piloIntro',step);specialScene('Pilo',step?'¿Estás preparado?':'Echa el freno, Madaleno, antes de ponernos a caminar te pondré a prueba. Para poder seguir conmigo, debes demostrarme que me conoces bien, que yo no me arrimo a cualquiera.',t=>drawNightQuizPortrait(t,4),step?[['SÍ',showPiloQuizInstructions],['NO',()=>showNightQuizOver('pilo',2)]]:[['VALE',()=>showPiloQuizIntro(1)]],true,'anayo-portrait',180);
}
function showPiloQuizInstructions(){globalThis.musicCue?.('pilo');setLlamesChapter('piloInstructions');specialScene('Pilo','Alguna gente dice que tengo gustos peculiares, pero no creo que sea para tanto. Te desafío a responder correctamente las 8 preguntas sobre mí. Al tercer fallo termina la partida; necesitas al menos 6 aciertos.',t=>drawNightQuizPortrait(t,4),[['EMPEZAR',()=>{nightQuiz={kind:'pilo',answers:[]};showNightQuiz('pilo')}]],true,'anayo-portrait',180)}
function drawLlamesPiloPushups(t){
 drawLlamesPanorama(t,0,0,800);drawLlamesTendejon(t);const rep=Math.min(10,Math.floor(t/450)),bend=rep<10?(1-Math.cos(t/450*Math.PI*2))*.5:0;
 ctx.save();ctx.translate(66,133+bend*9);ctx.scale(1.65,1.65);
 poly([[-17,0],[-13,-5],[13,-4],[17,1],[9,6],[-15,5]],people[4].skin);poly([[-20,-1],[-13,-4],[-12,6],[-22,6]],people[4].pants);line([[-21,3],[-32,12]],people[4].skin,4);rect(-35,11,8,3,'#3e3932');
 for(const side of [-1,1])line([[10+side*2,3],[15+side*3,9-bend*4],[13+side*4,17-bend*9]],people[4].skin,3);ctx.save();ctx.translate(19,-4);ctx.rotate(.2);drawFace(4,0,people[4].skin,true);ctx.restore();ctx.restore();avLabel(rep+' / 10',155,40,'#f9e3b2',8);llamesConfetti(t);
}
function showPiloQuizReward(){globalThis.musicCue?.('pilo');
 if(typeof completeMinigame==='function'&&completeMinigame('pilo'))return;
 setLlamesChapter('piloReward');specialScene('Pilo','Guau, me conoces mejor que yo a mí mismo. Eres digno de continuar el viaje. ¡Vamos!',t=>drawLlamesWideScene(t,()=>drawLlamesPiloPushups(t),true),[['A CAMINAR',tryLlamesNextStage],['GUARDAR',saveLlamesChapter]],true,'anayo-portrait llames-wide-scene',180);
 llamesRewardButtons();const b=app.querySelector('.story-buttons').children[0];b.hidden=true;sceneCue={delay:4500,action:()=>b.hidden=false};playEffect('success');
}
// Compatibility only: older saves can have reached the morning without the photo.
// Give them a dedicated photo action instead of crowding the map's interaction bar.
function showLlamesVolvoRecovery(){
 Object.assign(llames,{chapterDone:true,hideMode:false,room:'outside',zone:-1,x:71,y:157,dir:-1,night:false});
 llamesTarget=llamesSelected=llamesChoices=null;llamesCamera=-200;
 specialScene('Miguel','Antes de seguir, tengo que fotografiar la matrícula del Volvo de la iglesia.',t=>{
  drawLlamesPanorama(t,0,0,-200);drawLlamesChurchParking(t);figure(1,113,157,.87,-1,false,0,{plain:true,noPack:true});
 },[['FOTOGRAFIAR MATRÍCULA',photographLlamesVolvo],['GUARDAR',saveLlames]],true,'anayo-portrait volvo-photo',180);
}
function tryLlamesNextStage(){
 if(llames.volvoPlatePhotographed!==true){showLlamesVolvoRecovery();return}
 showLlamesNextStage();
}
function showLlamesNextStage(){globalThis.musicCue?.('breakfast');
 if(llames.volvoPlatePhotographed!==true){showLlamesVolvoRecovery();return}
 setLlamesChapter('nextStage');startPuenteWalk();
}
const llamesNightMount=mountLlames;
mountLlames=function(){
 if(llames.chapterDone&&!llames.hideMode){
  if(llames.volvoPlatePhotographed===true)showLlamesVolvoPhoto();else showLlamesVolvoRecovery();
  return;
 }
 llamesNightMount();
};
