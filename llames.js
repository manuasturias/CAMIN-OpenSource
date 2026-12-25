// Escenario 7 · Miguel, la Posada y el reparto de habitaciones.
const llamesZones=['Reciclaje','Plaza','Terraza','Posada','Tendejón','Camino','Caballos','La Pesa de Arriba','Mirador'];
const llamesFriends=['pilo','marino','jose','vitor'];
let llames,llamesTarget=null,llamesSelected=null,llamesChoices=null,llamesCamera=600;
scenarios.llames={title:s=>s.room==='reception'?'Llames · Recepción':s.room==='upstairs'?['Llames · Baño','Llames · Habitación','Llames · Cama de Miguel'][s.insideZone]:'Llames',time:s=>llamesClock(s),gameDate:'2026-07-11',validate:s=>Number.isFinite(s.savedAt)&&[5,6].includes(s.keyPieces)&&[0,1,2,3].includes(s.phase)&&Number.isInteger(s.zone)&&s.zone>=-1&&s.zone<9&&Number.isFinite(s.x)&&s.x>=8&&s.x<=192&&Number.isFinite(s.y)&&s.y>=132&&s.y<=172&&(!s.room||['outside','reception','upstairs'].includes(s.room))&&(s.excuses===undefined||[0,1,2,3].includes(s.excuses))&&(s.room!=='upstairs'||s.phase>=2&&[0,1,2].includes(s.insideZone))&&(s.volvoPlatePhotographed===undefined||typeof s.volvoPlatePhotographed==='boolean')&&(s.windowOpen===undefined||typeof s.windowOpen==='boolean')&&Array.isArray(s.consulted)&&s.consulted.every(id=>llamesFriends.includes(id)),resume:startLlames};
// Older arrival checkpoints now lead into Miguel's introduction.
scenarios.llamesPosada.time='18:30';scenarios.llamesPosada.resume=()=>showLlamesIntro(0);
function showLlamesIntro(step=0){globalThis.musicCue?.('llames');
 specialScene('Miguel',step?'Hay una habitación pa dos y otra pa tres. ¿Cómo las dividimos?':'Pues ya estamos en Llames y tenemos que decidir quién duerme con quién.',time=>drawLlamesMiguelPortrait(time),[[step?'A DEBATIR':'HABLAR',()=>step?startLlames():showLlamesIntro(1)]],true,'anayo-portrait',180);
 app.querySelector('.speech').dataset.speaker='1';
}
function startLlames(save){
 llamesReceptionArrival=null;llamesReceptionParty=null;llamesMarinoExit=null;llamesPiloRise=null;llamesTrail=[];
 llames={zone:3,x:101,y:157,dir:1,phase:0,consulted:[],hintUsed:false,room:'outside',insideZone:1,windowOpen:false,volvoPlatePhotographed:false,walkStage:'idle',marinoInvited:false,piloWake:0,piloAwake:false,night:false,excuses:0,mustExit:false,motherVisible:true,mother:{x:650,y:157},...save};
 llames.consulted=[...new Set((save?.consulted??[]).filter(id=>llamesFriends.includes(id)))];
 llames.mother={x:Math.max(20,Math.min(1780,save?.mother?.x??650)),y:Math.max(140,Math.min(170,save?.mother?.y??157))};
 llamesTarget=llamesSelected=llamesChoices=null;llamesCamera=llamesMapZone()*200;mountLlames();
}
function llamesMaxZone(){return llames?.hideMode&&llames.hideCount>=5?9:8}
function llamesTime(){return llamesClock(llames)}
function mountLlames(){
 screen='llames';app.dataset.screen=screen;
 app.innerHTML='<div class="map av-map anayo-map llames-map">'+canvas(200,180,'Llames, escenario 7, Miguel')+'<header class="anayo-hud"><div class="hud"></div><small class="place">LLAMES<br><time>'+llamesTime()+'</time></small><div class="anayo-tools">'+saveButton('save-game')+'<button class="hint" aria-label="Pista">?</button>'+exitButton()+'</div></header><button class="edge west" aria-label="Caminar a la izquierda">‹</button><button class="edge east" aria-label="Caminar a la derecha">›</button></div><div class="gamepanel"><p class="dialogue" aria-live="polite"></p><div class="choices"></div><div class="controls"><div class="target-actions"></div></div><p class="save-feedback" role="status"></p></div>';
 prepareCanvas();app.querySelector('canvas').onclick=llamesTap;app.querySelector('.west').onclick=()=>moveLlames(-1);app.querySelector('.east').onclick=()=>moveLlames(1);app.querySelector('.leave').onclick=confirmExit;app.querySelector('.save-game').onclick=saveLlames;
 app.querySelector('.hint').onclick=()=>{if(llamesTarget||llamesChoices||llames.hintUsed)return;llames.hintUsed=true;llamesSay(llamesHint());};
 refreshLlames();drawLlames(gameNow());window.scrollTo(0,0);
}
function saveLlames(){
 if(llamesTarget||llamesChoices)return;
 try{localStorage.setItem(saveKey,JSON.stringify([{...llames,scenario:'llames',time:llamesTime(),gameDate:'2026-07-11',keyPieces:llames.keyPieces??5,savedAt:Date.now()},...readSavedGames()]));app.querySelector('.save-feedback').textContent='Partida guardada · '+llamesTime()}catch(error){app.querySelector('.save-feedback').textContent=saveFailureMessage(error)}
}
function llamesCrow(now){const t=(now/80)%160;return {x:38+(t<80?t:160-t),y:158,dir:t<80?1:-1}}
function llamesSpots(zone=llames.zone,now=gameNow()){
 if(llames.room&&llames.room!=='outside')return llamesInsideSpots();
 const s=(id,name,kind,x,y=149,height=36)=>({id,name,kind,x,y,height}),out=[];
 if(zone===-1)out.push(s('volvo','Volvo verde','object',71,143,36),s('llamesChurch','Iglesia','object',157,132,90));
 if(zone===0)out.push(s('bins','Contenedores de reciclaje','object',61,143,39),s('garage','Garaje','object',151,136,54),s('crow','Cuervo','animal',llamesCrow(now).x,158,20));
 if(zone===1)out.push(s('fountain','Fuente','object',73,141,37),s('bikeStation','Máquina para arreglar bicis','object',151,144,43),s('jose','Jose','human',132,161,39));
 if(zone===2)out.push(s('touristMan','Turista','human',23,137,33),s('touristWoman','Turista','human',69,137,33),s('touristChild','Niño turista','human',46,123,24),s('pilo','Pilo','human',172,160,40),s('marino','Mariño','human',136,157,39),s('terraceTable','Mesa de la terraza','object',106,132,19));
 if(zone===3)out.push(s('posadaDoor','Puerta de la Posada de la Venta','object',113,134,48),s('esther','Esther','human',156,151,46));
 if(zone===4)out.push(s('vitor','Vítor','human',109,144,38),s('longTable','Mesa larga del tendejón','object',102,134,19),s('millstone','Piedras de molino','object',71,137,24));
 if(zone===5)out.push(s('villageDoor','Puerta de una casa','object',58,134,37));
 if(zone===6)out.push(s('horse1','Caballo castaño','animal',76,143,35),s('horse2','Caballo gris','animal',143,137,34));
 if(zone===7)out.push(s('pesaSign','Cartel La Pesa de Arriba','object',127,131,39));
 if(zone===8)out.push(s('viewpoint','Mirador','object',99,137,27));
 return llames.phase>=1?out.filter(s=>!llamesFriends.includes(s.id)&&!(llames.phase>=2&&['esther','touristMan','touristWoman','touristChild'].includes(s.id))):out;
}
function llamesTap(event){
 if(llamesChoices||llamesTarget?.crossing)return;
 const box=event.currentTarget.getBoundingClientRect(),v=anayoViewport(box),x=(event.clientX-box.left)/v.scale+llamesCamera-llamesMapZone()*200,y=(event.clientY-box.top)/v.scale/v.yScale-v.top;
 const spot=llamesSpots().filter(s=>s.id==='volvo'?llamesVolvoHit(x,y):Math.abs(s.x-x)<(s.kind==='object'?17:12)&&y>=s.y-s.height&&y<=s.y+9).sort((a,b)=>Math.hypot(a.x-x,(a.y-y)*.65)-Math.hypot(b.x-x,(b.y-y)*.65))[0];
 if(!spot){if(x<18){moveLlames(-1);return}if(x>182){moveLlames(1);return}if(y<130)return}
 llamesSelected=spot?.id??null;llamesTarget={x:llamesMapZone()*200+Math.max(8,Math.min(192,spot?.x??x)),y:Math.max(140,Math.min(172,(spot?.y??y)+6))};clearLlamesText();refreshLlames();
}
function moveLlames(dir){
 if(llames.room&&llames.room!=='outside'){moveLlamesInside(dir);return}
 if(llamesChoices||llamesTarget?.crossing||llames.zone+dir<-1||llames.zone+dir>llamesMaxZone())return;
 llames.dir=dir;llamesSelected=null;llamesTarget={x:(llames.zone+dir)*200+100,y:160,crossing:true};clearLlamesText();refreshLlames();
}
function clearLlamesText(){renderDialogue('');app.querySelector('.save-feedback').textContent=''}
function llamesSay(text,choices=null){
 llamesChoices=choices;renderDialogue(text);const speaker=Object.entries({Miguel:1,Jose:2,Pilo:4,'Mariño':0,'Vítor':3}).find(([name])=>text.startsWith(name+':'))?.[1];if(speaker!==undefined)app.querySelector('.speech')?.setAttribute('data-speaker',speaker);refreshLlames();
}
function refreshLlames(){
 app.querySelector('.hud').innerHTML=[0,1,2].map(i=>crossIcon(i<llames.phase)).join('');app.querySelector('.hud').setAttribute('aria-label',llames.phase+' de 3 cruces iluminadas');app.querySelector('.place time').textContent=llamesTime();
 app.querySelector('.west').hidden=llames.room==='reception'||(llames.room==='upstairs'?llames.insideZone===0:llames.zone===-1);app.querySelector('.east').hidden=llames.room==='reception'||(llames.room==='upstairs'?llames.insideZone===2:llames.zone===llamesMaxZone());app.querySelector('.west').disabled=app.querySelector('.east').disabled=!!llamesChoices;
 if(typeof setHintBulbs==='function')setHintBulbs(app.querySelector('.hint'),1,llames.hintUsed?1:0);app.querySelector('.hint').disabled=!!llamesTarget||!!llamesChoices||llames.hintUsed;app.querySelector('.save-game').disabled=!!llamesTarget;app.querySelector('.controls').hidden=!!llamesChoices;
 refreshLlamesWalkButton();
 const choices=app.querySelector('.choices');choices.classList.toggle('llames-response-options',llamesChoices?.length===3);choices.replaceChildren();for(const [label,action] of llamesChoices??[]){const b=document.createElement('button');b.className=llamesChoices.length>1?'dialogue-option':'gold big';b.textContent=label;b.onclick=action;choices.append(b)}updateLlamesActions();
}
function llamesActionSpot(reach=32){
 if(llamesTarget||llamesChoices)return null;
 const spots=llamesSpots(),selected=spots.find(s=>s.id===llamesSelected&&(s.id==='volvo'?llamesVolvoInReach():Math.hypot(s.x-llames.x,s.y-llames.y)<reach));
 return selected??(llamesVolvoInReach()?spots.find(s=>s.id==='volvo'):null);
}
function updateLlamesActions(){
 const spot=llamesActionSpot();actionPanel(spot,spot?.kind,interactLlames);
}
function tickLlames(now,elapsed){
 if(llames.room&&llames.room!=='outside'){tickLlamesInside(now,elapsed);return}
 const dt=Math.max(0,Math.min(100,elapsed));
 if(llamesTarget&&!llamesChoices){const dx=llamesTarget.x-(llames.zone*200+llames.x),dy=llamesTarget.y-llames.y,d=Math.hypot(dx,dy),step=Math.min(d,dt*.115);if(d<1){llamesTarget=null;refreshLlames()}else{const next=llames.zone*200+llames.x+dx*step/d,old=llames.zone;llames.zone=Math.max(-1,Math.min(llamesMaxZone(),Math.floor(next/200)));llames.x=next-llames.zone*200;llames.y+=dy*step/d;if(Math.abs(dx)>1)llames.dir=Math.sign(dx);if(old!==llames.zone)refreshLlames();if(now-lastFootstep>350){playEffect('step');lastFootstep=now}}}
 const goal=llames.zone*200+llames.x;
 const target=Math.max(-200,Math.min(llamesMaxZone()*200,goal-100));llamesCamera+=(target-llamesCamera)*(1-Math.exp(-dt/145));updateLlamesActions();drawLlames(now);
}
const llamesRoomTurns={
 pilo:['Yo quiero dormir con Vítor. Así me canta algo antes de dormir.','¿Y si duermes con Jose y Mariño, y Vítor conmigo?','No. Eso ye demasiada gente pa descansar.'],
 marino:['Yo prefiero ir con Jose. Así repasamos los vídeos del día.','¿Y si duermes con Pilo y conmigo, y Jose con Vítor?','No. Yo quiero poder dormir sin que me cambiéis el plan.'],
 jose:['Yo me pido la habitación de dos con Pilo. Nos llevamos el walkie por si acaso.','¿Y si vas con Vítor y conmigo, y Pilo con Mariño?','No. Tres personas y dos walkies van a ser demasiadas ondas.'],
 vitor:['Yo dormiría con Mariño. Pilo, Jose y tú podéis ir a la de tres.','¿Y si tú vas con Pilo y Jose, y Mariño conmigo?','No. A estas alturas del día no pienso discutir también dónde pongo la mochila.']
};
function talkLlamesRooms(id,turn=0){
 const name={pilo:'Pilo',marino:'Mariño',jose:'Jose',vitor:'Vítor'}[id],lines=llamesRoomTurns[id];
 const text=turn===0?'Miguel: ¿Cómo dividimos las habitaciones?':turn===1?name+': '+lines[0]:turn===2?'Miguel: '+lines[1]:name+': '+lines[2];
 llamesSay(text,[[turn===3?'VOLVER':'HABLAR',()=>{
  if(turn<3){talkLlamesRooms(id,turn+1);return}
  if(!llames.consulted.includes(id))llames.consulted.push(id);llamesChoices=null;
  if(llames.consulted.length===4&&llames.phase===0){llamesTarget=null;showLlamesAlgorithmIntro(0)}else llamesSay('');
 }]]);
}
function interactLlames(spot,verb){
 if(llamesTarget||llamesChoices)return;if(llames.room&&llames.room!=='outside'){interactLlamesInside(spot,verb);return}if(spot.id==='volvo'||spot.id==='llamesChurch'){interactLlamesVolvo(spot,verb);return}playEffect(spot.id==='crow'?'crow':'tap');
 if(verb==='Examinar'){
  const descriptions={posadaDoor:'La puerta tiene un marco de piedra y un letrero de madera: Posada de la Venta.',esther:'Esther, la dueña de la Posada. Ya recibió a Jano cuando trajo la mochila.',mother:'La madre de Esther no pierde de vista a Miguel. Está esperando su DNI.',pilo:'Pilo está en la terraza, mientras Mariño lo graba.',marino:'Mariño está grabando a Pilo con la cámara.',jose:'Jose toca las herramientas de la máquina para arreglar bicis.',vitor:'Vítor descansa sentado bajo el tendejón.',touristMan:'Un turista con sombrero y camisa clara está a la izquierda de la mesa.',touristWoman:'Una turista con ropa de viaje está a la derecha de la mesa.',touristChild:'El niño está sentado detrás de la mesa, en el centro.',fountain:'Una fuente de piedra ocupa el centro de la plaza.',bikeStation:'Una máquina de reparación de bicicletas, con bomba y herramientas sujetas a cables.',bins:'Contenedores para separar papel, envases y vidrio.',garage:'Un garaje con persiana metálica.',crow:'El cuervo camina rebuscando comida junto a los contenedores.',longTable:'Una mesa muy larga ocupa la zona cubierta del tendejón.',millstone:'Las piedras de molino adornan el murete del tendejón.',horse1:'Un caballo castaño pasta tranquilo en el prao.',horse2:'Un caballo gris levanta la cabeza entre bocado y bocado.',pesaSign:'El cartel indica La Pesa de Arriba. El camino sube una cuesta.',viewpoint:'Desde el mirador se ven las montañas y una preciosa puesta de sol.',villageDoor:'Una puerta de madera entre fachadas de piedra.'};llamesSay(descriptions[spot.id]??'Miguel observa con atención.');return;
 }
 if(llamesWalkInteraction(spot,verb))return;
 if(verb==='Hablar'){
  if(llamesFriends.includes(spot.id)&&llames.phase===0){talkLlamesRooms(spot.id);return}
  const after={pilo:'Pilo: Yo voy a coger el bus en Cangas de Onís.',marino:'Mariño: Si tu algoritmo ya lo decidió, vamos a hacer el check in.',jose:'Jose: ¿El algoritmo tiene en cuenta la cobertura de los walkies?',vitor:'Vítor: Por mí, bien. Que la mochila tenga un sitio donde descansar también.',esther:'Esther: Mi madre, la recepcionista, os espera dentro para hacer el check in.',mother:'Señora: Miguel, el DNI. ¡Que todavía no me lo diste!',touristMan:'Turista: Qué sitio más guapo para pasar unos días.',touristWoman:'Turista: Nosotros ya tenemos habitación. Suerte con el reparto.',touristChild:'Niño: ¿Los caballos de ahí arriba tienen nombre?',crow:'Cuervo: ¡Cra! A ver si alguien dejó algo de merienda.',horse1:'Miguel: Buen provecho, compañero. · El caballo sigue pastando.',horse2:'Miguel: Tú no tienes que repartir habitaciones, ¿eh? · El caballo resopla.'};
  const before={esther:'Esther: Bienvenidos. Cuando decidáis cómo os repartís, podéis hacer el check in.',mother:'Señora: ¡Miguel! Dame el DNI, que tengo que apuntaros.',touristMan:'Turista: Nosotros siempre reservamos antes de venir. ¿Vosotros también?',touristWoman:'Turista: Con estas sillas rojas se está de maravilla al fresco.',touristChild:'Niño: ¿Vosotros vais andando hasta Cuadonga? ¡Menuda paliza!',crow:'Cuervo: ¡Cra! Aquí nunca tiran Huesitos.',horse1:'Miguel: Hola, guapu. · El caballo continúa comiendo hierba.',horse2:'Miguel: ¿Tú qué opinas de compartir habitación? · El caballo no responde.'};llamesSay((llames.phase?after:before)[spot.id]??'Miguel: Primero tenemos que resolver lo de las habitaciones.');return;
 }
 if(spot.id==='posadaDoor'){
  if(llames.phase===0){llamesSay('Miguel: Primero tengo que preguntar a los cuatro cómo repartimos las habitaciones.');return}
  llamesSay('',[['ENTRAR',showLlamesCheckInEntrance],['VOLVER',()=>llamesSay('')]]);return;
 }
 const lines={bikeStation:llames.phase?'Miguel: Jose ya subió. Mejor dejo las herramientas en su sitio.':'Miguel: Jose ya está toqueteando bastante. Voy a dejar las herramientas en su sitio.',fountain:'Miguel se refresca con el agua de la fuente.',bins:'Miguel: Cada cosa, a su contenedor.',garage:'Miguel: Mejor no abrir un garaje ajeno.',longTable:'Miguel: Aquí cabe todo el grupo, pero para dormir necesitamos habitaciones.',millstone:'Miguel: Estas piedras pesan bastante más que nuestras mochilas.',terraceTable:'Miguel: Me sentaré cuando resolvamos el reparto.',villageDoor:'Miguel llama a la puerta. Nadie responde.',pesaSign:'Miguel: Por aquí se sube a La Pesa de Arriba.',viewpoint:'Miguel se apoya en la barandilla y contempla el atardecer.',crow:'Miguel: No voy a quitarte la merienda.',horse1:'Miguel: Mejor te dejo pastar tranquilo.',horse2:'Miguel: No voy a molestarte mientras comes.'};llamesSay(lines[spot.id]??'Miguel: Ahora mismo estoy con otra cosa.');
}
function showLlamesAlgorithmIntro(step){globalThis.musicCue?.('llames');
 llamesChoices=null;llamesTarget=null;
 const lines=['Poner de acuerdo a estos ye imposible.','Voy a crear en mi mente un algoritmo para decidir la mejor opción posible.','Si soy capaz de caminar 61 minutos y 29 segundos en una hora, esto ta chupao.'];
 specialScene('Miguel',lines[step],time=>drawLlamesMiguelPortrait(time),[[step===2?'CALCULAR':'HABLAR',()=>step===2?showLlamesCalculation():showLlamesAlgorithmIntro(step+1)]],true,'anayo-portrait',180);app.querySelector('.speech').dataset.speaker='1';
}
function showLlamesCalculation(){globalThis.musicCue?.('llames');
 specialScene('','',drawLlamesCalculation,[['CHECK IN',finishLlamesRoomMission],['GUARDAR',saveLlames]],false,'anayo-portrait',180);
 app.querySelector('canvas').setAttribute('aria-label','Miguel calcula las combinaciones y permutaciones de las habitaciones');const controls=app.querySelector('.story-buttons');controls.hidden=true;
 sceneCue={delay:8500,action:()=>{llames.phase=1;llames.hintUsed=false;controls.hidden=false;playEffect('success');sceneDraw(8500)}};
}
function finishLlamesRoomMission(){
 Object.assign(llames,{phase:1,zone:3,x:101,y:157,dir:1,hintUsed:false});llamesTarget=llamesSelected=llamesChoices=null;llamesCamera=600;mountLlames();
}
function showLlamesCheckInEntrance(){enterLlamesReception()}
