// Cangas: inspiration, the seventh key fragment and MiguelQuiz.
Object.assign(scenarios.cangas,{validate:s=>Number.isFinite(s.savedAt)&&[5,6,7].includes(s.keyPieces)&&[...cangasParts,'poemIntro','poemSource','fountainPhoto','fountainComplaint','keyAssembly','miguelIntro','miguelInstructions','miguelQuiz','miguelFeedback','miguelReward','cuadongaWalk'].includes(s.part)&&[0,1,2,3].includes(s.phase)&&Number.isInteger(s.zone)&&s.zone>=-1&&s.zone<=10&&Number.isFinite(s.x)&&Number.isFinite(s.y)&&Array.isArray(s.visited)&&Array.isArray(s.poemAsked??[])&&Array.isArray(s.quizAnswers??[])&&(s.quizAnswers??[]).length<=8&&(s.quizAnswers??[]).every(v=>typeof v==='boolean')});
const cangasFinalDefault=defaultCangas;
defaultCangas=function(){return {...cangasFinalDefault(),poemStage:'none',poemAsked:[],fountainUnlocked:false,fountainPhotos:0,specialStage:'none',paid:false,quizAnswers:[]}};
cangasClock=function(s=cangas){return s.phase>=3?'14:45':s.poemStage==='source'?'14:30':s.phase>=2?'14:15':s.phase>=1?'13:45':'13:00'};
const cangasFinalResume=resumeCangas;
resumeCangas=function(s){cangasFinalResume(s);const routes={poemIntro:()=>showCangasPoemIntro(s.storyStep??0),poemSource:()=>showCangasSourceIntro(s.storyStep??0),fountainPhoto:()=>showCangasFountainPhoto(),fountainComplaint:showCangasFountainComplaint,keyAssembly:()=>assembleCangasKey(true),miguelIntro:showMiguel19Intro,miguelInstructions:showMiguel19Instructions,miguelQuiz:showMiguel19Question,miguelFeedback:showMiguel19Question,miguelReward:showMiguel19Reward,cuadongaWalk:showCuadongaWalk};routes[s.part]?.()};scenarios.cangas.resume=resumeCangas;
showCangasPhotoReward=function(){cangas.part='photoReward';specialScene('','¡Ahora sí! Esta foto ye pa enmarcar.',t=>drawLlamesWideScene(t,()=>drawCangasRomanPhoto(t),true),[['VOLVER',()=>showCangasPoemIntro()],['GUARDAR',saveCangas]],false,'anayo-portrait llames-wide-scene',180)};
function cangasVitorScene(text,back,buttons){specialScene('',text,t=>drawCangasFinalPortrait(t,3,back),buttons,true,'anayo-portrait',180)}
function drawCangasFinalPortrait(t,id,back='bridge'){
 if(back==='source')drawCangasFountain(t);else drawCangasRomanPhoto(t);
 ctx.save();ctx.translate(100,27);ctx.scale(3.6,3.6);drawPortraitBody(id,t,{hands:{1:[8,24],'-1':[-8,24]}});drawFace(id,0,people[id].skin,true,false,false,[0,.4,.7][Math.floor(t/110)%3]);ctx.restore();
}
function showCangasPoemIntro(step=0){globalThis.musicCue?.('cangas');cangas.part='poemIntro';cangas.storyStep=step;cangasVitorScene(step?'Voy a preguntar a la gente por cantares de aquí.':'De la que voy al bar, a ver si me inspiro pa algún poema.','bridge',[[step?'VOLVER':'HABLA',()=>step?beginCangasPoem():showCangasPoemIntro(1)]])}
function beginCangasPoem(){cangasTarget=cangasSelected=cangasChoices=null;Object.assign(cangas,{part:'walk',poemStage:'people',seated:false,zone:10,x:100,y:159});cangasCamera=2000;mountCangas()}
function showCangasSourceIntro(step=0){globalThis.musicCue?.('cangas');cangas.part='poemSource';cangas.storyStep=step;cangasVitorScene(step?'Buscaré una fuente que son mi obsesión, para grabarla y documentarla.':'Parece que no hay suerte, la gente de aquí no es muy habladora.','bridge',[[step?'BUSCAR FUENTE':'HABLA',()=>{if(!step)return showCangasSourceIntro(1);cangasTarget=cangasSelected=cangasChoices=null;Object.assign(cangas,{part:'walk',poemStage:'source',zone:9,x:100,y:159});cangasCamera=1800;mountCangas()}]])}
const cangasFinalSpots=cangasSpots;
cangasSpots=function(zone=cangas.zone,now=gameNow()){
 let out=zone<0?[{id:'fountain',name:'Fuente',kind:'object',x:100,y:143,height:75}]:cangasFinalSpots(zone,now);
 if(zone===9)out.push({id:'poet9',name:'Paseante',kind:'human',x:78,y:155,height:36});
 if(zone===7||zone===8)out=out.map(s=>s.id==='walker'?{...s,id:'poet'+zone}:s);
 if(zone===1){const p=cangasCrowPosition(now);out=out.map(s=>s.id==='crow'?{...s,x:p.x,y:p.y}:s)}
 if(zone===3&&cangas.phase===3)for(const [id,x] of [['pilo',13],['jose',64],['miguel',149],['marino',185]])out.push({id,name:id,kind:'human',x,y:164,height:42});
 const boat=cangasBoatPosition();if(boat.visible&&Math.floor(boat.x/200)===zone&&cangas.specialStage!=='assembled')out.unshift({id:'paperBoat',name:'Barquito de papel',kind:'object',x:boat.x-zone*200,y:boat.y,height:17});
 return out;
};
function cangasBoatPosition(){const x=(640+(cangas.boatTime??0)*.012)%2160+20,y=207+Math.sin(gameNow()/500)*1.3,g=cangasRoadGeometry(y);return {x,y,visible:!(x>1000+g.center-g.half-12&&x<1000+g.center+g.half+12)}}
const cangasFinalInteract=interactCangas;
interactCangas=function(s,verb){
 if(cangasTarget||cangasChoices)return;
 if(s.id==='paperBoat'){if(cangas.specialStage==='none')cangas.specialStage='noticed';cangasSay('Vítor: Parece que hay otro trozo de llave en el barquito, pero no llego. Tendré que buscar la manera.');return}
 if(s.id==='crow'&&cangas.specialStage!=='none'&&cangas.specialStage!=='assembled'&&verb!=='Examinar'){
  if(cangas.specialStage==='crowPiece'){cangas.specialStage='collected';cangasSay('Vítor: ¡Gracias, ho! Otra pieza de la llave.');return}
  if(cangas.specialStage==='noticed'){cangasSay('Cuervo: ¡Cra! ¿Tienes otro Huesitos?',[['HABLAR',()=>cangasSay('Vítor: Huesitos no tengo, pero a lo mejor te gusta este caramelo pegañoso.',[['HABLAR',()=>cangasSay('Cuervo: ¡Está riquísimo! Ahora te traigo lo que brilla.',[['CONTINUAR',()=>startCangasCrowFlight()]])]])]]);return}
 }
 if(verb==='Hablar'&&s.id.startsWith('poet')&&cangas.poemStage==='people'){
  if(!cangas.poemAsked.includes(s.id))cangas.poemAsked.push(s.id);
  const answer={poet7:'Paseante: Cantares no sé, rapaz. Prueba un poco más allá, que yo voy con prisa.',poet8:'Paseante: Hoy tengo la voz de descanso. Sigue preguntando, que seguro que encuentras a otro.',poet9:'Paseante: Yo solo canto en la ducha, y no te voy a invitar. ¡Buen paseo!'}[s.id];
  cangasSay(answer,cangas.poemAsked.length===3?[['CONTINUAR',()=>showCangasSourceIntro()]]:null);return;
 }
 if(s.id==='fisher'&&verb==='Hablar'&&cangas.poemStage==='source'){cangasSay('Vítor: ¿Hay alguna fuente bonita por el pueblo?',[['HABLAR',()=>{cangas.fountainUnlocked=true;cangasSay('Pescador: La tienes ahí al lado, ho. Sigue caminando un poco más.')}]]);return}
 if(s.id==='fountain'&&verb==='Actuar'){takeCangasFountainPhoto();return}
 if(['pilo','jose','miguel','marino'].includes(s.id)&&cangas.phase===3&&verb==='Hablar'){const speaker={pilo:'Pilo',jose:'Jose',miguel:'Miguel',marino:'Mariño'}[s.id];cangasSay('Vítor: ¿Ya pagasteis?',[['HABLAR',()=>{cangas.paid=true;cangasSay(speaker+': Sí, ya ta to pago, luego echamos cuentas.')}]]);return}
 cangasFinalInteract(s,verb);
};
const cangasFinalRefresh=refreshCangas;
refreshCangas=function(){cangasFinalRefresh();const west=app.querySelector('.west');west.hidden=cangas.seated||cangas.zone===(cangas.fountainUnlocked?-1:0);if(cangas.poemStage==='source'&&cangas.phase===2){const h=app.querySelector('.hud');h.innerHTML=crossIcon(true)+crossIcon(true)+'<span style="position:relative;display:inline-flex">'+crossIcon(false)+'<span style="position:absolute;inset:0;clip-path:inset(0 50% 0 0)">'+crossIcon(true)+'</span></span>';h.setAttribute('aria-label','2 cruces y media iluminadas')}const next=app.querySelector('.cangas-next');if(cangasChoices||cangasTarget)return;let action;
 if(cangas.specialStage==='collected')action=['ENSAMBLAR LLAVE',()=>assembleCangasKey()];else if(cangas.zone===-1&&cangas.phase===2)action=['SACAR FOTO',takeCangasFountainPhoto];else if(cangas.phase===3&&cangas.paid)action=['A CAMINAR',finishCangas];if(action){const b=document.createElement('button');b.className='gold big';b.textContent=action[0];b.onclick=action[1];next.append(b)}};
moveCangas=function(dir){if(cangasChoices||cangas.seated||cangasTarget?.crossing||cangas.zone+dir<(cangas.fountainUnlocked?-1:0)||cangas.zone+dir>10)return;cangas.dir=dir;cangasSelected=null;cangasTarget={x:(cangas.zone+dir)*200+100,y:159,crossing:true};cangasSay('')};
function takeCangasFountainPhoto(){if(cangas.fountainPhotos>=3)return showCangasFountainComplaint();cangas.fountainPhotos++;playEffect('photo');showCangasFountainPhoto()}
function showCangasFountainPhoto(){globalThis.musicCue?.('cangas');cangas.part='fountainPhoto';let image=null;specialScene('',cangas.fountainPhotos===3?'Esto parece un mojón…':'Otra foto borrosa…',t=>drawLlamesWideScene(t,()=>{if(!image){image=document.createElement('canvas');image.width=200;image.height=180;const saved=ctx;try{ctx=image.getContext('2d');drawCangasFountain(0);if(cangas.fountainPhotos===3){poly([[86,125],[91,99],[102,88],[109,111],[118,126]],'#776547')}}finally{ctx=saved}}ctx.save();ctx.filter='blur(8px)';ctx.drawImage(image,0,0);ctx.restore()},true),[['SACAR FOTO',takeCangasFountainPhoto],['GUARDAR',saveCangas]],false,'anayo-portrait llames-wide-scene',180)}
function showCangasFountainComplaint(){globalThis.musicCue?.('cangas');cangas.part='fountainComplaint';cangasVitorScene('Menuda porquería de fuente, con esto no me inspiro… Será mejor que vuelva ya al bar.','source',[['VOLVER',()=>{cangas.phase=3;cangas.part='walk';cangas.poemStage='done';cangas.hintUsed=false;mountCangas();playEffect('success')} ]])}
function drawCangasFountain(t){
 rect(0,-300,200,480,'#8eb8ce');rect(0,84,200,28,'#a0ae83');for(let i=0;i<5;i++)anayoCloud(i*47-20,5+i%2*10,33);
 for(const [x,w,c] of [[0,27,'#c7ae78'],[29,24,'#d7cdb5'],[154,23,'#d0b1a3'],[179,25,'#c89888']])cangasBuilding(x,48,w,46,c,2);
 // The church's stepped bell tower rises behind the garden.
 llamesStone(62,60,76,45);poly([[57,61],[100,45],[143,61]],'#a99582');llamesStone(79,35,42,30);
 for(const [x,y,w,h] of [[80,31,40,5],[84,18,32,14],[87,5,26,13],[91,-9,18,14]]){llamesStone(x,y,w,h);rect(x-2,y+h-2,w+4,2,'#746858')}
 for(const [y,xs] of [[23,[90,100,110]],[10,[94,106]],[-3,[100]]])for(const x of xs){ctx.beginPath();ctx.arc(x,y,2.4,Math.PI,0);ctx.lineTo(x+2.4,y+5);ctx.lineTo(x-2.4,y+5);ctx.fillStyle='#283430';ctx.fill();line([[x,y],[x,y+4]],'#a29b83',.5);river18Circle(x,y+3,1.2,'#71634f')}
 for(const x of [92,96,103,108])rect(x,-12,1.2,4,'#615f52');
 ctx.beginPath();ctx.arc(100,84,11,Math.PI,0);ctx.lineTo(111,105);ctx.lineTo(89,105);ctx.fillStyle='#5e493a';ctx.fill();line([[100,74],[100,105]],'#ae9b7d',1);for(const x of [72,128]){rect(x,72,4,8,'#39483f');rect(x,89,4,6,'#39483f')}
 rect(56,105,88,3,'#b7b2a1');rect(53,108,94,3,'#c9c4af');
 rect(0,111,200,69,'#b9b8a5');for(let y=116;y<180;y+=13)line([[0,y],[200,y]],'#9c9f90',.4);for(let x=0;x<200;x+=17)line([[x,111],[100+(x-100)*1.6,180]],'#969b8e',.4);
 for(const side of [-1,1]){poly([[100+side*16,111],[100+side*90,111],[100+side*96,131],[100+side*29,127]],'#517a3e');line([[100+side*31,124],[100+side*95,125]],'#95a94e',5)}
 ctx.beginPath();ctx.ellipse(100,151,66,23,0,0,Math.PI*2);ctx.fillStyle='#818879';ctx.fill();ctx.beginPath();ctx.ellipse(100,147,59,19,0,0,Math.PI*2);ctx.fillStyle='#b8c5a0';ctx.fill();
 for(let i=0;i<26;i++){const angle=i/26*Math.PI*2,x=100+Math.cos(angle)*62,y=148+Math.sin(angle)*22;poly([[x-5,y+2],[x-4,y-4],[x+1,y-7-i%3],[x+6,y-2],[x+4,y+4]],['#797869','#9b9378','#5e695b','#b0a084'][i%4])}
 for(let i=0;i<8;i++){const y=146-i*3.1,w=13-i*1.1;poly([[100-w,y],[98-w,y-4],[101,y-8],[100+w,y-4],[100+w-1,y+2]],i%2?'#a16d45':'#825c3f')}
 for(let i=0;i<9;i++){const a=i/8*Math.PI,x=100+Math.cos(a)*25,phase=(t/700+i*.13)%1;line([[100,121],[100+(x-100)*.5,118],[x,143]],'#d5e5ce',.5);river18Circle(100+(x-100)*phase,121+22*phase*phase,.6,'#f1f0d7')}
 for(let i=0;i<6;i++)line([[64+i*12,147+Math.sin(t/160+i)*2],[69+i*12,147+Math.sin(t/160+i)*2]],'#dce6c5',.7);
}

const cangasFinalBackdrop=drawCangasBackdrop;
drawCangasBackdrop=function(z,top){if(z===-1){cangasFinalBackdrop(0,top);return}cangasFinalBackdrop(z,top)};
const cangasFinalStreet=drawCangasStreet;
drawCangasStreet=function(z,t,top,bottom){if(z===-1){ctx.save();ctx.translate(0,18);ctx.scale(1,.7);drawCangasFountain(t);ctx.restore();rect(0,149,200,25,'#c5c0aa');return}cangasFinalStreet(z,t,top,bottom)};
function startCangasCrowFlight(){cangas.specialStage='fetching';cangas.crowFlightStart=gameNow();cangas.crowBoatX=cangasBoatPosition().x;cangasTarget=cangasSelected=null;cangasSay('',[])}
function cangasCrowPosition(t){if(cangas.specialStage==='fetching'){const p=Math.min(1,(t-cangas.crowFlightStart)/5000),f=p<.5?p*2:(1-p)*2;return {x:70+90*f,y:156-Math.sin(p*Math.PI)*100,dir:p<.5?1:-1,flying:true,hasPiece:p>.5}}return {x:cangas.specialStage==='crowPiece'?cangas.x-15:70,y:156,dir:1,hasPiece:cangas.specialStage==='crowPiece'}}
const cangasFinalPeck=drawCangasPeckingRaven;
drawCangasPeckingRaven=function(t){if(cangas.specialStage==='fetching')return;if(cangas.specialStage!=='crowPiece')return cangasFinalPeck(t);const bird=cangasCrowPosition(t);drawAnayoWalkingRaven(bird,t);if(bird.flying){const flap=Math.sin(t/65)*8;line([[bird.x-4,bird.y-6],[bird.x,bird.y-14-flap],[bird.x+7,bird.y-7]],'#26323a',3)}};
const cangasFinalTick=tickCangas;
tickCangas=function(t,dt){if(cangas.specialStage==='fetching'&&t-cangas.crowFlightStart>=5000){cangas.specialStage='crowPiece';cangasChoices=null;cangasSay('El cuervo vuelve con la pieza brillante en el pico.')}cangasFinalTick(t,dt)};
function assembleCangasKey(restored=false){globalThis.musicCue?.('cangas');if(!restored&&cangas.specialStage!=='collected')return;Object.assign(cangas,{specialStage:'assembled',keyPieces:7,part:'keyAssembly'});specialScene('Llave de la Cueva','¡Enhorabuena! Has encontrado la séptima pieza de la Llave de la Cueva. Solo falta una para completarla. Reúnela: sin la llave completa no podrás entrar en la cueva ni culminar tu viaje.',t=>{rect(0,0,200,138,'#202d3c');ctx.save();ctx.translate(10,32);drawMagicKey(t<900?6:7);ctx.restore()},[['A CAMINAR',()=>{if(cangas.phase===3&&cangas.paid)showMiguel19Intro();else{cangas.part='walk';mountCangas()}}],['GUARDAR',saveCangas]],false,'anayo-key');playEffect('success')}
function finishCangas(){if(cangas.specialStage!=='assembled'){cangasSay('Vítor: Antes de marchar tengo que recuperar la pieza del barquito y ensamblar la llave.');return}showMiguel19Intro()}
const miguel19Questions=[
['Pilo sale del Güeyu Deva. Jose arranca en el Camping Deva y jura que se encontrarán donde confluyen los dos itinerarios. ¿Dónde tienen que esperarse?',['En Faro','En Castañera','En La Olla','En Pedroco'],2],
['Acabas de subir desde Pión por Casamoria hasta el Altu la Cruz. Pilo asegura que ya pasó lo peor. ¿Hacia qué pueblo toca bajar?',['A Breceña','A Grases','A Niévares','A Amandi'],2],
['Has sacado tres fotos en la primera etapa y el móvil te las ha desordenado. ¿En qué orden pasaste por estos lugares?',['Les Vegues → Amandi → Grases','Grases → Amandi → Les Vegues','Amandi → Grases → Les Vegues','Grases → Les Vegues → Amandi'],1],
['Sales de Breceña hacia Sietes. Alguien dice «Vamos por el monte, que seguro que se tarda menos». ¿Por qué monte os está metiendo?',['Por el Curbieḷḷu','Por La Retuerta','Por el Tandión','Por el Sueve'],2],
['Llegas a Llares y tu compañero insiste en que seguís en el mismo concejo que en Sietes. ¿En qué concejo estáis ya?',['Villaviciosa','Cangas de Onís','Piloña','Parres'],2],
['En Anayo alguien anuncia que ya toca bajar y que «ahora sí se puede guardar el bastón». ¿A qué pueblo lleva la bajada por La Retuerta?',['A Sorribes','A Borines','A Miyares','A Vallobal'],1],
['Entre Sorribes y Villar de Güergu cruzas por El Puente. Pilo mira el agua y dice «Ya estamos en el Sella». ¿Qué río tiene debajo?',['El Piloña','El Güeña','El Sella','El Peñafrancia'],0],
['Ya estás entrando en el Real Sitio de Cuadonga. Quieres hacer la foto de «hemos llegado» antes de ponerte a los pies de la Santa Cueva. ¿Por qué campo entra el Camín?',['Por La Goleta','Por El Repelao','Por El Curviellu','Por El Collado de Llames'],1]];
function miguel19Scene(text,buttons,draw=t=>drawCangasFinalPortrait(t,1),layout=''){specialScene('',text,draw,buttons,true,'anayo-portrait night-pilo-quiz '+layout,180);if(buttons.length>1)for(const b of app.querySelectorAll('.story-buttons button:not(.icon-save)')){b.classList.remove('gold','big');b.classList.add('dialogue-option')}}
function showMiguel19Intro(){globalThis.musicCue?.('miguel');cangas.part='miguelIntro';miguel19Scene('Ya nos falta poco para finalizar el Camín, seguro que has aprendido mucho con nosotros, pero para poder continuar debes demostrar qué has aprendido en este viaje. ¿Estás preparado?',[['SÍ',showMiguel19Instructions],['NO',showMiguel19Over]])}
function showMiguel19Instructions(){globalThis.musicCue?.('miguel');cangas.part='miguelInstructions';cangas.quizAnswers=[];miguel19Scene('Soy el mayor experto mundial en el Camín. Te desafío a responder correctamente las 8 preguntas que te voy a proponer. Al tercer fallo termina la partida; necesitas al menos 6 aciertos.',[['EMPEZAR',showMiguel19Question]])}
function miguel19Progress(){const list=document.createElement('ol');list.className='llames-quiz-progress';list.setAttribute('aria-label','Progreso de MiguelQuiz');for(let i=0;i<8;i++){const d=document.createElement('li'),v=cangas.quizAnswers[i];d.className=v===undefined?'pending':v?'correct':'wrong';d.setAttribute('aria-label','Pregunta '+(i+1)+': '+(v===undefined?'pendiente':v?'acierto':'fallo'));list.append(d)}app.querySelector('.story-scene').append(list)}
function showMiguel19Question(){globalThis.musicCue?.('miguel');if(cangas.quizAnswers.filter(v=>!v).length>=3)return showMiguel19Over();if(cangas.quizAnswers.length===8)return showMiguel19Reward();cangas.part='miguelQuiz';const q=miguel19Questions[cangas.quizAnswers.length];miguel19Scene(q[0],[...q[1].map((s,i)=>[s,()=>{const good=i===q[2];cangas.quizAnswers.push(good);cangas.part='miguelFeedback';playEffect(good?'success':'tap');miguel19Scene(good?'¡Correcto!':'La respuesta correcta era: '+q[1][q[2]],[['CONTINUAR',showMiguel19Question]]);miguel19Progress()}])]);miguel19Progress()}
function showMiguel19Over(){specialScene('GAME OVER','',t=>{drawCangasFinalPortrait(t,1);rect(0,0,200,180,'rgba(0,0,0,'+Math.min(1,t/1200)+')')},[['REINTENTAR',showMiguel19Instructions],['SALIR',cover]],false,'anayo-portrait',180)}
function showMiguel19Reward(){globalThis.musicCue?.('miguel');
 if(typeof completeMinigame==='function'&&completeMinigame('miguel'))return;cangas.part='miguelReward';miguel19Scene('Nadie dijo que iba a ser fácil, pero lo has conseguido, ya sabes tanto como yo sobre el Camín. ¡Vamos!',[['A CAMINAR',showCuadongaWalk],['GUARDAR',saveCangas]],t=>{drawCangasRomanPhoto(t);const f=typeof fullSceneFrame!=='undefined'?fullSceneFrame:null,space=f?f.height/f.scale:180,size=Math.min(2.7,(space-18)/54),y=f?Math.min(space-f.offset-8,Math.max(size*50+8-f.offset,space*.62-f.offset)):150;figure(1,100,y,size,1,false,0,{time:t/1000,second:(t/1000)%5.2>2.55});llamesConfetti(t)},'miguel19-reward');llamesRewardButtons();playGuitarRiff()}
function showCuadongaWalk(){globalThis.musicCue?.('lastWalk');cangas.part='cuadongaWalk';specialScene('','¡Seguimos el Camín hacia Cuadonga!',t=>{drawRiverWalk(Math.min(t,6500),true,t>=7000?'CUADONGA':null)},[['GUARDAR',saveCangas]],false,'miyares-walk',235)}

const cangasFinalDraw=drawCangas;
drawCangas=function(t){
 if(cangas.specialStage==='fetching'){const p=Math.min(1,(t-cangas.crowFlightStart)/5000),f=p<.5?p*2:(1-p)*2;const x=270+(cangas.crowBoatX-270)*f;cangasCamera=Math.max(-200,Math.min(2000,x-100));}
 cangasFinalDraw(t);
 if(cangas.specialStage!=='fetching')return;
 const p=Math.min(1,(t-cangas.crowFlightStart)/5000),f=p<.5?p*2:(1-p)*2,x=270+(cangas.crowBoatX-270)*f,y=156+51*f-Math.sin(f*Math.PI)*70;
 const v=cangasViewport(ctx.canvas.getBoundingClientRect());ctx.save();ctx.setTransform(density,0,0,density,0,0);ctx.scale(1,v.yScale);ctx.translate(-cangasCamera,v.top);drawAnayoWalkingRaven({x,y,dir:p<.5?1:-1,hasPiece:p>.5},t);line([[x-5,y-7],[x,y-15-Math.sin(t/65)*8],[x+7,y-7]],'#26323a',3);ctx.restore();
};

const cangasFinalMount=mountCangas;
mountCangas=function(){cangasFinalMount();app.querySelector('.hint').onclick=()=>{if(cangas.hintUsed||cangasTarget||cangasChoices)return;cangas.hintUsed=true;const hint=cangas.phase===3?(cangas.specialStage!=='assembled'?'Examina el barquito y habla con el cuervo de El Águila para recuperar la pieza.':'Vuelve a La Regenta y pregunta a uno de tus amigos si ya pagaron.'):cangas.poemStage==='people'?'Pregunta por cantares a los tres paseantes a la derecha de El Polesu.':cangas.poemStage==='source'?(cangas.fountainUnlocked?'Sigue a la izquierda del pescador para encontrar la fuente.':'Pregunta al pescador del extremo izquierdo del paseo por una fuente.'):cangas.phase===0?'Pregunta por mesa en La Regenta, El Águila y El Polesu.':cangas.phase===1?'Ve al puente romano, a la derecha, y saca una foto.':'Pulsa VOLVER para buscar inspiración.';cangasSay(hint)}};
// The paper boat can be examined from anywhere on the promenade.
const cangasBoatTap=cangasTap;
cangasTap=function(e){if(!cangasChoices){const box=e.currentTarget.getBoundingClientRect(),v=cangasViewport(box),x=(e.clientX-box.left)/v.scale+cangasCamera,y=(e.clientY-box.top)/v.scale/v.yScale-v.top,b=cangasBoatPosition();if(b.visible&&Math.abs(x-b.x)<17&&Math.abs(y-b.y)<17){cangasTarget=null;cangasSelected=null;interactCangas({id:'paperBoat'},'Examinar');return}}cangasBoatTap(e)};

const cangasColoredSay=cangasSay;
cangasSay=function(text,choices=null){cangasColoredSay(text,choices);const bubble=app.querySelector('.dialogue .speech');if(bubble){const speaker=text.split(': ')[0],colors={Vítor:'3',Pilo:'4',Jose:'2',Miguel:'1',Mariño:'0',Pescador:'fisher'};if(colors[speaker])bubble.dataset.speaker=colors[speaker]}};
