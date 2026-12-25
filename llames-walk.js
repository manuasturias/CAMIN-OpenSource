// Misión 3 · despertar a Pilo, paseo al mirador y regreso a la Posada.
let llamesMarinoExit=null,llamesPiloRise=null,llamesTrail=[],llamesLastThunder=-20000;
function llamesClock(s){return s.phase>=3?'21:45':['returning','sunsetDone'].includes(s.walkStage)?'21:30':s.phase>=2?'19:30':s.phase>=1?'19:15':'18:30'}
function refreshLlamesWalkButton(){
 let b=app.querySelector('.walk-mission');if(!b){b=document.createElement('button');b.className='gold big walk-mission';app.querySelector('.gamepanel').append(b)}
 const ready=llames.room==='outside'&&!llamesTarget&&!llamesChoices;
 b.hidden=!ready||!((llames.walkStage==='waitingOutside'&&llames.zone===3&&gameNow()-(llames.piloDoorStart??0)>=1200)||(llames.walkStage==='walking'&&llames.zone===8));
 b.textContent=llames.walkStage==='walking'?'HABLAR':'A PASEAR';b.onclick=()=>{if(llames.walkStage==='walking')showLlamesSunset(0);else{llames.walkStage='walking';llamesTrail=[];llamesSay('')}};
}
function llamesWalkInsideInteraction(spot,verb){
 if(llames.phase<2||verb!=='Hablar')return false;
 if(spot.id==='phoneMarino'){
  if(llames.phase===3){showLlamesMarinoQuizIntro(0);return true}
  if(llames.marinoInvited){llamesSay('Miguel: Mariño ya fue a avisar a Jose y Vítor.');return true}
  llamesConversation(['Miguel: ¿Vamos a dar una vuelta por el pueblo antes de que llegue la tormenta?','Mariño: Vale. Voy a avisar a Jose y Vítor.'],()=>{llames.marinoInvited=true;llames.walkStage='preparing';llamesMarinoExit={start:gameNow(),duration:2300};llamesSay('')});return true;
 }
 if(spot.id==='sleepingPilo'){
  if(llames.piloAwake){llamesSay('Pilo: Ahora bajo. Esperadme fuera.');return true}
  offerLlamesWake();return true;
 }
 return false;
}
const llamesWakeOptions=[['Hay que madrugar mañana.','Décimo de lotería','Vamos a repasar las etapas.'],['El autobús lleva retraso.','Te llama Miguel.','Helado de Vainilla'],['Se hundió la bolsa.','Vamos a ordenar las mochilas.','Vítor está leyendo poesía.']];
const llamesWakeCorrect=['Décimo de lotería','Helado de Vainilla','Se hundió la bolsa.'];
function offerLlamesWake(){
 const round=llames.piloWake??0;
 llamesSay('',llamesWakeOptions[round].map(label=>[label,()=>{
  if(label!==llamesWakeCorrect[round]){llamesSay('Pilo: Zzz…',[['VOLVER A INTENTAR',offerLlamesWake]]);return}
  llames.piloWake=round+1;
  if(round<2){llames.piloStirAt=gameNow();llamesSay('Pilo bosteza y se mueve en la cama.',[['HABLAR',offerLlamesWake]]);return}
  llames.piloAwake=true;llamesPiloRise={start:gameNow(),duration:800};
  llamesConversation(['Pilo: ¿Qué pasa? ¿Qué pasó con la bolsa?','Miguel: Vamos a dar una vuelta por el pueblo antes de que llegue la tormenta. Te espero abajo.'],()=>{llames.walkStage='preparing';llamesSay('')});
 }]));
}
function drawLlamesBedroomFriends(now){
 if(llames.phase===3){for(const [id,x] of [[4,40],[0,103],[2,133]])figure(id,x,151,.87,1,false,0,{plain:true,noPack:true});return}
 if(!llames.piloAwake){const stir=now-(llames.piloStirAt??-5000);drawLlamesRestingFriend(4,40+(stir<1400?Math.sin(stir/100)*1.3:0),106,false,now)}
 else if(llames.walkStage==='idle'||llames.walkStage==='preparing'){
  const t=llamesPiloRise?Math.min(1,(now-llamesPiloRise.start)/800):1;
  figure(4,43+19*t,143+10*t,.85,1,false,t<1?Math.sin(now/100):0,{plain:true,noPack:true});
 }
 if(!llames.marinoInvited)drawLlamesRestingFriend(0,103,109,true,now);
 if(llamesMarinoExit){const t=Math.min(1,(now-llamesMarinoExit.start)/llamesMarinoExit.duration);figure(0,105+79*t,153-20*t,.87,1,false,Math.sin(now/110)*1.5,{plain:true,noPack:true});if(t===1)llamesMarinoExit=null}
}
const llamesOriginalInsideSpots=llamesInsideSpots;
llamesInsideSpots=function(){return llamesOriginalInsideSpots().filter(s=>!(s.id==='phoneMarino'&&llames.marinoInvited&&llames.phase<3)&&!(s.id==='sleepingPilo'&&['waitingOutside','walking','sunsetDone','returning','complete'].includes(llames.walkStage)))};
const llamesOriginalLeave=leaveLlamesReception;
leaveLlamesReception=function(){
 llamesOriginalLeave();
 if(llames.phase===2&&llames.marinoInvited&&llames.piloAwake&&llames.walkStage==='preparing'){
  llames.walkStage='waitingOutside';llames.piloDoorStart=gameNow();llamesTrail=[];refreshLlames();
 }
};
function llamesWalkInteraction(spot,verb){
 if(!['waitingOutside','walking','sunsetDone','returning'].includes(llames.walkStage))return false;
 if(verb==='Hablar'){
  const texts={pilo:'Pilo: Vamos, pero sin alargar mucho el paseo.',jose:'Jose: Vítor se quedó descansando en la Posada. Vamos tirando nosotros.',marino:'Mariño: Vamos hasta el mirador antes de que llegue la tormenta.'};
  llamesSay(texts[spot.id]??(llames.walkStage==='returning'?'Miguel: Mejor volvemos a la Posada antes de que arrecie.':'Miguel: Estamos dando un paseo hasta el mirador.'));return true;
 }
 return false;
}
const llamesBaseSpots=llamesSpots;
llamesSpots=function(zone=llames.zone,now=gameNow()){
 const out=llamesBaseSpots(zone,now);
 if(llames.room==='outside'&&['waitingOutside','walking','sunsetDone','returning'].includes(llames.walkStage))for(const f of llamesGroupPositions(now)){if(Math.floor(f.x/200)===zone)out.push({id:f.name,name:f.label,kind:'human',x:f.x-zone*200,y:f.y,height:40})}
 return out;
};
function llamesGroupPositions(now){
 const ids=[[2,'jose','Jose'],[0,'marino','Mariño'],[4,'pilo','Pilo']];
 if(llames.walkStage==='waitingOutside')return ids.map(([id,name,label],i)=>({id,name,label,x:200*3+[72,148,116][i],y:i===2?134+22*Math.min(1,(now-(llames.piloDoorStart??0))/1200):157,dir:1,walk:i===2&&now-(llames.piloDoorStart??0)<1200}));
 const lead={x:llames.zone*200+llames.x,y:llames.y,dir:llames.dir};
 return ids.map(([id,name,label],i)=>{let remaining=36*(i+1),prev=lead,pos=null;for(let j=llamesTrail.length-1;j>=0;j--){const next=llamesTrail[j],d=Math.hypot(next.x-prev.x,next.y-prev.y);if(d>=remaining&&d>0){const t=remaining/d;pos={x:prev.x+(next.x-prev.x)*t,y:prev.y+(next.y-prev.y)*t,dir:next.x<prev.x?1:-1};break}remaining-=d;prev=next}return {id,name,label,...(pos??{x:prev.x-lead.dir*remaining,y:prev.y,dir:lead.dir}),walk:!!llamesTarget}});
}
function drawLlamesWalkGroup(now){if(llames.room!=='outside'||!['waitingOutside','walking','sunsetDone','returning'].includes(llames.walkStage))return;for(const f of llamesGroupPositions(now))figure(f.id,f.x,f.y,.87,f.dir,false,f.walk&&!still.matches?Math.sin(now/110+f.id)*1.5:0,{plain:true,noPack:true})}
const llamesBaseTick=tickLlames;
tickLlames=function(now,elapsed){
 if(llames.room==='outside'&&['walking','returning'].includes(llames.walkStage)){
  const p={x:llames.zone*200+llames.x,y:llames.y};const last=llamesTrail.at(-1);if(!last||Math.hypot(p.x-last.x,p.y-last.y)>1){llamesTrail.push(p);if(llamesTrail.length>700)llamesTrail.shift()}
 }
 if(llames.walkStage==='returning'&&llames.zone<8)llames.night=true;
 llamesBaseTick(now,elapsed);if(screen==='llames')refreshLlamesWalkButton();
};
const llamesSunsetLines=[
 [2,'Como os decía, un T-rex podía vivir mejor que nosotros.'],[4,'¿Tenía que subir esta cuesta?'],[1,'Con aquella longitud de zancada, la subiría en bastante menos tiempo.'],[2,'Ni cuestas ni hostias. Comía cuando quería, dormía cuando quería y nadie le pedía explicaciones.'],[4,'Pues yo mañana voy a vivir como un T-rex. Hasta que salga el bus de Cangas.'],[1,'Estás suponiendo que encontraba comida siempre. Un animal de ese tamaño necesitaría una cantidad considerable de calorías.'],[2,'Yo también y voy resolviendo.'],[4,'Sí, a cambio de tenernos esperando mientras comes dos jabalíes.'],[2,'Por eso os digo que vivía mejor. Él no tenía que escucharos.'],[1,'Pero tenía unos brazos muy cortos. No podría manejar un walkie.'],[2,'Se le adapta un pinganillo.'],[4,'Y unos bastones, ya puestos.'],[1,'Bastones no. No le llegarían al suelo.'],[2,'Os centráis en detalles. Aquel bicho era libre. Sin facturas, sin obligaciones…'],[1,'Sin tener que entregar el DNI en una posada.'],[4,'Pues haber pedido una habitación pa dinosaurios.'],[2,'Reíos, pero si no llega a caer el meteorito, seguían aquí.'],[1,'Dependiendo del punto de impacto, quizá habría tenido margen para desplazarse.'],[2,'Con que le hubieran avisado una hora antes…'],[1,'A mí me habrían bastado cincuenta y ocho minutos y treinta y un segundos.'],[4,'Pues avísame a mí cuando falte eso pa llegar, que voy sentame aquí.']];
// Interpolate between turns without resetting the light when the speaker changes.
let llamesDuskFrom=0,llamesDuskTo=0,llamesDuskStart=0;
function llamesDuskLevel(now=gameNow()){
 const t=Math.max(0,Math.min(1,(now-llamesDuskStart)/1600)),smooth=t*t*(3-2*t);
 return llamesDuskFrom+(llamesDuskTo-llamesDuskFrom)*smooth;
}
function drawLlamesWalkPortrait(time,id,bedroom=false){
 if(bedroom){drawLlamesBedroom(time,0,0);rect(0,0,200,180,'rgba(9,15,34,.72)')}else drawLlamesPanorama(time,0,0,1600,llamesDuskLevel());
 ctx.save();ctx.translate(100,25);ctx.scale(3.9,3.9);drawPortraitBody(id,time,{hands:{1:[7,25],'-1':[-7,25]}});drawFace(id,0,people[id].skin,true,false,false,[.4,1,.6,0][Math.floor(time/115)%4]);ctx.restore();
 if(bedroom)rect(0,0,200,180,'rgba(8,12,25,.23)');
 else rect(0,0,200,180,'rgba(8,15,36,'+(.75*llamesDuskLevel())+')');
}
function showLlamesSunset(index){globalThis.musicCue?.('night');
 llamesDuskFrom=index===0?0:llamesDuskLevel();llamesDuskTo=index/(llamesSunsetLines.length-1);llamesDuskStart=gameNow();
 llames.sunsetLine=index;llamesTarget=llamesChoices=null;
 const [id,text]=llamesSunsetLines[index],last=index===llamesSunsetLines.length-1;
 if(last)llames.walkStage='sunsetDone';
 specialScene({2:'Jose',4:'Pilo',1:'Miguel'}[id],text,time=>drawLlamesWalkPortrait(time,id),[[last?'VOLVER A LA POSADA':'HABLAR',()=>last?beginLlamesReturn():showLlamesSunset(index+1)]],true,'anayo-portrait',180);app.querySelector('p').dataset.speaker=String(id);
 if(last){const controls=app.querySelector('.story-buttons');controls.hidden=true;sceneCue={delay:1600,action:()=>{llames.night=true;controls.hidden=false}}}
}
function beginLlamesReturn(){llames.night=true;llames.walkStage='returning';llames.zone=8;llames.x=72;llames.y=159;llames.dir=-1;llamesTrail=[];mountLlames()}
// Physical lamp posts belong to the scenery, behind all four walkers.
function drawLlamesLampPosts(){
 if(!llames.night)return;
 for(let zone=Math.floor(llamesCamera/200)-1;zone<=Math.ceil((llamesCamera+200)/200);zone++){
  const x=zone*200+173;line([[x,147],[x,83],[x-8,83]],'#28333b',1.8);
 }
}
function drawLlamesWeather(now,top,bottom){
 if(!llames.night)return;
 const {yScale}=anayoViewport(ctx.canvas.getBoundingClientRect());ctx.save();ctx.scale(1,yScale);ctx.translate(0,top);
 rect(0,-top,200,180+top+bottom,'rgba(8,15,36,.75)');
 // Lamps stand in world space; the warm pools of light survive camera movement.
 for(let zone=Math.floor(llamesCamera/200)-1;zone<=Math.ceil((llamesCamera+200)/200);zone++){
  const x=zone*200+173-llamesCamera;rect(x-11,82,6,6,'#ffd688');
  const glow=ctx.createRadialGradient(x-8,87,1,x-8,100,30);glow.addColorStop(0,'rgba(255,215,126,.25)');glow.addColorStop(1,'rgba(255,215,126,0)');ctx.fillStyle=glow;ctx.fillRect(x-40,65,65,92);
 }
 const cycle=now%17000;
 if(cycle<170){rect(0,-top,200,180+top+bottom,'rgba(204,222,255,.32)');line([[132,-top],[121,24],[134,23],[116,58]],'#e8f2ff',1.3)}
 if(cycle>800&&cycle<1000&&now-llamesLastThunder>15000){llamesLastThunder=now;playLlamesThunder()}
 ctx.restore();
}
function playLlamesThunder(){
 if(typeof soundEnabled==='undefined'||!soundEnabled||!audio||audio.state!=='running')return;
 const buffer=audio.createBuffer(1,audio.sampleRate*1.8,audio.sampleRate),data=buffer.getChannelData(0);let rumble=0;
 for(let i=0;i<data.length;i++){rumble=rumble*.94+(Math.random()*2-1)*.06;data[i]=rumble*Math.pow(1-i/data.length,1.3)*2}
 const source=audio.createBufferSource(),gain=audio.createGain();source.buffer=buffer;gain.gain.value=.5;source.connect(gain).connect(caminBuses.fx);source.start();
}
function finishLlamesWalk(){llames.phase=3;llames.walkStage='complete';llames.night=true;llames.hintUsed=false;playEffect('success');showLlamesMarinoQuizIntro(0)}
const llamesMarinoQuizLines=['Ye muy pronto pa dormir ahora.','Voy a enseñaros unas fotos, ¿vale?','Tenéis que acertar de qué año son.','Pa Miguel esto estará chupao, ¿jugamos?'];
function showLlamesMarinoQuizIntro(index=0){globalThis.musicCue?.('marino');
 llames.quizIntro=index;
 specialScene('Mariño',llamesMarinoQuizLines[index],time=>drawLlamesWalkPortrait(time,0,true),index===3?[['SÍ',showLlamesMarinoQuizEntrance],['NO',showLlamesMarinoQuizOver]]:[['HABLA',()=>showLlamesMarinoQuizIntro(index+1)]],true,'anayo-portrait',180);
 app.querySelector('p').dataset.speaker='0';
}
function showLlamesMarinoQuizEntrance(){globalThis.musicCue?.('marino');
 llames.quizPending=true;
 specialScene('MariñoQuiz','Las fotos y las reglas de MariñoQuiz estarán disponibles en la próxima actualización.',time=>drawLlamesWalkPortrait(time,0,true),[['GUARDAR',saveLlames],['VOLVER A LA HABITACIÓN',mountLlames]],true,'anayo-portrait',180);
}
function showLlamesMarinoQuizOver(){
 specialScene('GAME OVER','',time=>{drawLlamesWalkPortrait(time,0,true);rect(0,0,200,180,'rgba(0,0,0,'+Math.min(1,time/1200)+')')},[['REINTENTAR',()=>showLlamesMarinoQuizIntro(3)],['SALIR',cover]],true,'anayo-portrait',180);
 const buttons=app.querySelector('.story-buttons');buttons.hidden=true;sceneCue={delay:1300,action:()=>buttons.hidden=false};
}
const llamesOriginalHint=llamesHint;
llamesHint=function(){if(llames.phase===3)return 'Mariño quiere enseñaros unas fotos. Habla con él en la habitación.';if(llames.phase===2)return llames.walkStage==='returning'?'Vuelve a la Posada, entra en recepción y sube a la habitación.':llames.walkStage==='walking'?'Sube por el pueblo hasta el mirador, a la derecha del todo.':llames.marinoInvited&&llames.piloAwake?'Baja a recepción y sal a la calle para reunirte con los demás.':'Habla con Mariño en la habitación y despierta a Pilo. Hay tres palabras que lo harán reaccionar.';return llamesOriginalHint()};

const llamesBaseDrawInside=drawLlamesInside;
drawLlamesInside=function(now){llamesBaseDrawInside(now);if(llames.night){ctx.save();ctx.setTransform(density,0,0,density,0,0);rect(0,0,200,ctx.canvas.height/density,'rgba(8,15,34,.55)');ctx.restore()}};

// Miguel leads Jose, Mariño and Pilo in through reception after the night walk.
let llamesReceptionParty=null;
function beginLlamesReceptionParty(){
 llamesReceptionParty={start:gameNow(),entering:true,trail:[]};llames.x=18;llames.y=160;llames.dir=1;llamesChoices=[];refreshLlames();
}
function llamesReceptionPartyPositions(now){
 if(llames.room!=='reception'||llames.walkStage!=='returning')return [];
 const ids=[2,0,4],party=llamesReceptionParty;
 if(party?.entering){const distance=Math.max(0,(now-party.start)*.115);return ids.map((id,i)=>({id,x:18+Math.max(0,Math.min(110-(i+1)*36,distance-(i+1)*36)),y:160,visible:distance>=(i+1)*36,walk:distance<110,dir:1}))}
 const trail=party?.trail??[];
 return ids.map((id,i)=>{
  let remaining=(i+1)*36,prev={x:llames.x,y:llames.y},pos=null;
  for(let n=trail.length-1;n>=0;n--){const next=trail[n],d=Math.hypot(next.x-prev.x,next.y-prev.y);if(d>=remaining&&d>0){const t=remaining/d;pos={x:prev.x+(next.x-prev.x)*t,y:prev.y+(next.y-prev.y)*t,dir:next.x<prev.x?1:-1};break}remaining-=d;prev=next}
  return {id,...(pos??{x:Math.max(16,Math.min(184,prev.x-llames.dir*remaining)),y:prev.y,dir:llames.dir}),visible:true,walk:!!llamesTarget};
 });
}
function tickLlamesReceptionParty(now){
 if(llames.room!=='reception'||llames.walkStage!=='returning')return false;
 const party=llamesReceptionParty;
 if(party?.entering){
  const distance=Math.max(0,(now-party.start)*.115);llames.x=18+Math.min(110,distance);llames.y=160;
  if(distance>=110){party.entering=false;party.trail=[20,56,92,128].map(x=>({x,y:160}));llamesChoices=null;refreshLlames()}
  else if(now-lastFootstep>350){playEffect('step');lastFootstep=now}
  drawLlames(now);return true;
 }
 if(party){const p={x:llames.x,y:llames.y},last=party.trail.at(-1);if(!last||Math.hypot(p.x-last.x,p.y-last.y)>1){party.trail.push(p);if(party.trail.length>400)party.trail.shift()}}
 return false;
}
function drawLlamesReceptionParty(now){
 for(const f of llamesReceptionPartyPositions(now))if(f.visible)figure(f.id,f.x,f.y,.87,f.dir,false,f.walk&&!still.matches?Math.sin(now/110+f.id)*1.5:0,{plain:true,noPack:true});
}
