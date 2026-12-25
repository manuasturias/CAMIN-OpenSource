const xixonFriends=[
 {id:'pilo',name:'Pilo',actor:4,x:564,y:122},
 {id:'miguel',name:'Miguel',actor:1,x:591,y:119},
 {id:'marino',name:'Mariño',actor:0,x:632,y:122},
 {id:'jose',name:'Jose',actor:2,x:665,y:120}
];
const xixonStart={x:611,y:133};
const xixonSpots=[
 ...xixonFriends,
 {id:'luxury',name:'Camarero',x:105,y:119},
 {id:'bar',name:'Camarera',x:286,y:118},
 {id:'drunk',name:'Cliente del bar',x:338,y:126},
 {id:'taxi1',name:'Taxista de la fila',x:462,y:128},
 {id:'taxi2',name:'Segundo taxista',x:528,y:127},
 {id:'clerk',name:'Taquillera',x:947,y:113},
 {id:'waiting',name:'Sala de espera',x:1024,y:124,kind:'object'},
 {id:'elder',name:'Anciana',x:1005,y:109},
 {id:'cat',name:'Gato negro',x:1110,y:106,kind:'animal'},
 {id:'raven',name:'Cuervo',x:1151,y:105,kind:'animal'},
 {id:'rat',name:'Rata',x:1188,y:133,kind:'animal'}
];
const xixonReplies={
 pilo:['Si encuentras café, que sea del que resucita.','Vítor: Primero la foto. Luego ya veremos si tienes pulso para el café.'],
 miguel:['En la cafetería elegante igual tienen buen café.','Vítor: Y si cobran por mirar la carta, salimos pitando.'],
 marino:['Mientras tú buscas dónde desayunar, yo guardo la cámara.','Vítor: Guarda la cámara, pero deja a mano el móvil.'],
 jose:['Busquemos un sitio donde sentarnos antes de ir a Deva.','Vítor: Vale, pero nada de otra conferencia durante el desayuno.'],
 taxi1:['Pa Deva os llevo cuando estéis listos. Eso sí, avisadme antes de cargar las cinco mochilas.'],
 taxi2:['Acabo de llegar. El primero de la fila ye mi compañero.'],
 luxury:['Buenos días, guapo. Tengo café de especialidad, bollería recién hecha y un novio que dice que hago el mejor cortado de Xixón.'],
 bar:['Si quieres desayunar, aparta ese vaso y haz sitio. El café sale fuerte.'],
 drunk:['¿Desayuno? Yo todavía estoy acabando lo de anoche.'],
 clerk:['Avilés y Uvieu, en los primeros andenes. Para Pekín, pregunta si hay transbordo.'],
 elder:['¿Vas a Uvieu, rapaz? Yo llegué con media hora de sobra y ya me comí el bocadillo del viaje.','Vítor: Yo todavía ando buscando el desayuno. Usted sí que sabe viajar.']
};
let xixon,xixonTarget,xixonCamera,xixonTop,xixonScale,xixonSelected,xixonChoices;
scenarios.xixon={
 title:'Estación de autobuses de Xixón',
 validate:save=>['8:30','8:15','8:50','9:10','9:20'].includes(save.time)&&(save.phase===undefined||Number.isInteger(save.phase)&&save.phase>=0&&save.phase<=7)&&Number.isFinite(save.savedAt)&&Number.isFinite(save.x)&&save.x>=20&&save.x<=1200&&Number.isFinite(save.y)&&save.y>=110&&save.y<=143&&[-1,1].includes(save.facing),
 resume:startXixon
};
function showXixonArrival(){globalThis.musicCue?.('xixon');
 playEffect('engine');
 specialScene('Autobús en la estación de Xixón','',time=>drawXixonArrival(still.matches?2000:time,false),[['BAJAR DEL AUTOBÚS',leaveXixonBus]],false,'xixon-arrival');
 showXixonArrivalCrosses();
 const buttons=app.querySelector('.story-buttons');
 buttons.hidden=true;
 sceneCue={delay:2000,action:()=>{buttons.hidden=false}};
}
function leaveXixonBus(){
 playEffect('door');playEffect('engine');
 specialScene('Xixón','',time=>drawXixonArrival(still.matches?1900:time,true),[['COMENZAR MISIÓN',xixonBriefing]],false,'xixon-arrival');
 showXixonArrivalCrosses();
 const buttons=app.querySelector('.story-buttons');
 buttons.hidden=true;
 sceneCue={delay:1900,action:()=>{buttons.hidden=false}};
}
function showXixonArrivalCrosses(){
 const hud=document.createElement('div');
 hud.className='hud';hud.setAttribute('aria-label','0 de 4 cruces iluminadas');
 hud.innerHTML=crossIcon(false).repeat(4);
 app.querySelector('.story-scene').append(hud);
}
function drawXixonArrival(time,leaving){
 const field=ctx.canvas,box=field.getBoundingClientRect();
 if(!box.width||!box.height)return;
 const height=Math.round(box.height/box.width*200*density);
 if(field.height!==height)field.height=height;
 const visibleHeight=height/density;
 const scale=Math.min(1,visibleHeight/138);
 const lower=Math.max(0,visibleHeight-138)*.76;
 ctx.setTransform(density,0,0,density,0,0);
 rect(0,0,200,visibleHeight,'#666c70');
 ctx.save();ctx.scale(1,scale);ctx.translate(0,lower);
 drawXixonCity(lower,time);
 rect(0,58,200,49,'#779095');rect(0,58,200,6,'#345565');
 rect(0,105,200,33,'#666c70');rect(0,113,200,2,'#decc96');
 avLabel('ESTACIÓN · XIXÓN',100,73,'#fff2cd',7);
 rect(176,78,24,27,'#273640');
 avLabel('SALIDA',186,85,'#d3c6a5',4);
 const t=Math.max(0,time-500);
 const x=leaving?91+Math.min(170,t*.125):Math.min(91,-47+time*.088);
 if(leaving){
  const spread=Math.min(1,time/480);
  [4,1,3,0,2].forEach((id,i)=>figure(id,115+(24+i*33-115)*spread,131-(i%2)*5,.74,i<2?-1:1));
 }
 ctx.save();ctx.translate(x,122);ctx.scale(1.22,1.22);ctx.translate(0,-84);
 drawBus(0,'Xixón',leaving?[]:[3,1,0,2]);ctx.restore();
 if(!leaving&&time<1700)drawRaven(12+time*.116,53+Math.sin(time/260)*6,.59,time,1);
 ctx.restore();
}
function drawXixonCity(extra,time,offset=0){
 rect(0,-extra-2,200,93+extra,'#789fa9');
 const skyline=[[-7,26,33,'#587786'],[18,31,49,'#667e89'],[48,24,65,'#547080'],
  [71,39,38,'#7a8b93'],[107,24,59,'#5c7484'],[130,29,44,'#677c86'],
  [158,24,71,'#526c7a'],[181,25,48,'#647f8b']];
 const facades=[[-5,29,31,'#987d71'],[23,32,46,'#b5a48e'],[53,27,31,'#887f78'],
  [79,37,53,'#9c9690'],[114,29,37,'#ab8878'],[141,34,55,'#a4a1a0'],[174,29,42,'#8a7d78']];
 const firstBlock=Math.floor(offset/200);
 for(const [layer,buildings] of [skyline,facades].entries()){
  for(let block=firstBlock;block<=firstBlock+1;block++){
   const left=block*200-offset;
   if(layer)drawXixonIndustry(left,extra,time);
   ctx.save();ctx.translate(left,0);
   for(const [x,w,baseHeight,color] of buildings){
    const top=59-baseHeight-extra*(layer?.62:.72);
    rect(x,top,w,59-top,color);
    rect(x,top,w,2,layer?'#6b6c6e':'#4c697b');
    rect(x+w-3,top+2,3,57-top,layer?'#77797a':'#496775');
    if(w>28)rect(x+5,top-3,11,3,color);
    for(let row=0,y=top+6;y<55;y+=8,row++){
     for(let col=0,wx=x+4;wx<x+w-5;wx+=6,col++){
      const glass=(row+col*2)%5===0?'#d6c2a0':layer?'#526e7b':'#8ca1a6';
      rect(wx,y,3.1,4.4,glass);
      if(layer)rect(wx-.5,y+4.4,4,.65,'#d1bda6');
     }
    }
   }
   ctx.restore();
  }
 }
}
function drawXixonIndustry(left,extra,time){
 const roof=42-extra*.68;
 ctx.save();ctx.translate(left,0);
 rect(4,roof,65,59-roof,'#535d62');
 poly([[4,roof],[16,roof-9],[16,roof],[29,roof-9],[29,roof],[42,roof-9],[42,roof],[69,roof]],'#535d62');
 for(const [x,height,width] of [[9,29,6],[22,36,7],[120,32,8],[139,23,5]]){
  const top=roof-height;
  const phase=still.matches?.18:(time/1900+x*.07)%1;
  for(let i=5;i>=0;i--){
   const drift=(i+phase)/6;
   const px=x+width/2+drift*36,py=top-2-drift*17;
   ctx.beginPath();ctx.arc(px,py,2.6+drift*7,0,Math.PI*2);
   ctx.fillStyle=i<3?'#45494bbb':'#55565366';ctx.fill();
  }
  rect(x,top,width,height+13,'#565254');
  rect(x-1,top,width+2,2,'#403e42');
  rect(x+width-2,top+2,2,height+11,'#3e4147');
 }
 ctx.restore();
}
function xixonBriefing(){globalThis.musicCue?.('xixon');
 specialScene('Vítor','Ahora el prota soy yo, que ya sé que tábais hartos de seguir a Pilo. Ya estamos en Xixón y muerro de fame. Toca buscar dónde desayunar antes de pillar un taxi pa Deva. Pero primero, vamos a inmortalizar el momento. ¡Una foto de los cinco!',time=>closePortrait(3,time),[['¡VAMOS!',()=>startXixon()]]);
}
function startXixon(save){
 xixon={...xixonStart,facing:1,selfie:false,key:false,hintsUsed:0,phase:0,taxiCalled:false,taxiSearch:false,...save,text:''};
 xixon.hintsUsed=save?.hintsUsed??(save?.hint?1:0);
 xixonAtDoor=false;
 xixonFriendArrival=null;
 xixonBagWalk=null;
 xixonTarget=xixonSelected=xixonChoices=null;
 xixonCamera=Math.max(0,Math.min(xixonInside()?390:1020,xixon.x-100));
 if(xixon.phase===7&&xixon.key)showXixonTaxiBoarding();else mountXixon();
}
function mountXixon(){
 screen='xixon';app.dataset.screen=screen;
 app.innerHTML='<div class="map av-map">'+canvas(200,162,xixonInside()?'Interior de El Último Vaso':'Estación de Xixón, cafeterías, parada de taxis y callejón')+'<div class="hud"></div><small class="place">Xixón<br><time>'+xixonTime()+'</time></small><div class="map-tools">'+saveButton('save-game')+'<button class="hint" aria-label="Usar pista">?</button>'+exitButton()+'</div><button class="edge west" aria-label="Caminar a la izquierda">‹</button><button class="edge east" aria-label="Caminar a la derecha">›</button></div><div class="gamepanel"><p class="dialogue" aria-live="polite"></p><div class="choices"></div><div class="controls"><div class="target-actions"></div></div><p class="save-feedback" role="status"></p></div>';
 prepareCanvas();drawXixon(gameNow());refreshXixon();
 const field=app.querySelector('canvas');
 field.onclick=event=>{
  if(xixonChoices||xixonFriendArrival||xixonBagWalk)return;
  const box=field.getBoundingClientRect(),scale=box.width/200;
  const x=xixonCamera+(event.clientX-box.left)/scale;
  const y=(event.clientY-box.top)/scale/xixonScale+xixonTop;
  const spot=activeXixonSpots().filter(s=>Math.abs(s.x-x)<13&&y>=s.y-38&&y<s.y+10)
   .sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0];
  if(spot||y>73)moveXixon(spot?.x??x,spot?Math.max(110,spot.y+3):y,spot?.id);
 };
 for(const [edge,direction] of [['west',-1],['east',1]]){
  app.querySelector('.'+edge).onclick=()=>{if(!xixonChoices&&!xixonFriendArrival&&!xixonBagWalk)moveXixon(xixon.x+direction*158,134)};
 }
 app.querySelector('.hint').onclick=()=>{
  if(xixon.hintsUsed>=2||xixonChoices||xixonFriendArrival||xixonBagWalk)return;
  xixon.hintsUsed++;
  sayXixon(xixonMissionHint(xixon.hintsUsed===2));
 };
 app.querySelector('.leave').onclick=confirmExit;
 app.querySelector('.save-game').onclick=()=>saveXixon(app.querySelector('.save-feedback'));
 window.scrollTo(0,0);
}
function saveXixon(status){
 try{
  const {x,y,facing,selfie,key,hintsUsed,phase,taxiCalled,taxiSearch}=xixon;
  const saves=readSavedGames();
  saves.unshift({scenario:'xixon',savedAt:Date.now(),time:xixonTime(),x,y,facing,selfie,key,hintsUsed,phase,taxiCalled,taxiSearch});
  localStorage.setItem(saveKey,JSON.stringify(saves));
  status.textContent='Partida guardada · '+xixonTime();
 }catch(error){status.textContent=saveFailureMessage(error)}
}
function moveXixon(x,y,id=null){
 const spot=activeXixonSpots().find(s=>s.id===id);xixonTarget=spot?interactionStandPoint({...spot,kind:spot.kind??'human'},activeXixonSpots(),xixon.x,20,xixonInside()?575:1200,110,143):{x:Math.max(20,Math.min(xixonInside()?575:1200,x)),y:Math.max(110,Math.min(143,y))};
 xixonSelected=id;
 app.querySelector('.save-feedback').textContent='';
 sayXixon('');
}
function sayXixon(text,choices=null){
 xixon.text=text;xixonChoices=choices;refreshXixon();
}
function refreshXixon(){
 renderDialogue(xixon.text);
 const marks=[xixon.selfie?2:0,xixon.phase>=2?2:xixon.phase===1?1:0,xixon.phase>=4?2:0,xixon.phase>=7?2:xixon.phase===6?1:0];
 const hud=app.querySelector('.hud');
 hud.innerHTML=marks.map(mark=>mark===1?'<span class="half-cross">'+crossIcon(false)+'<span>'+crossIcon(true)+'</span></span>':crossIcon(mark===2)).join('');
 hud.setAttribute('aria-label',marks.filter(mark=>mark===2).length+' cruces completas'+(marks.includes(1)?' y media cruz':''));
 app.querySelector('.place').innerHTML='Xixón<br><time>'+xixonTime()+'</time>';
 const hint=app.querySelector('.hint'),remaining=Number.isInteger(xixon.hintsUsed)?Math.max(0,2-xixon.hintsUsed):0;
 if(typeof setHintBulbs==='function')setHintBulbs(hint,2,2-remaining);

 hint.setAttribute('aria-label','Pistas disponibles: '+remaining+' de 2');
 hint.disabled=remaining===0||!!xixonChoices||!!xixonFriendArrival||!!xixonBagWalk;
 app.querySelector('.controls').hidden=!!xixonChoices||!!xixonFriendArrival||!!xixonBagWalk;
 const list=app.querySelector('.choices');list.replaceChildren();
 for(const [label,action] of xixonChoices??[]){
  const b=document.createElement('button');b.textContent=label;b.onclick=()=>{playEffect('tap');action()};list.append(b);
 }
 updateXixonAction();
}
function updateXixonAction(){
 let spot=null;
 if(!xixonTarget&&!xixonChoices&&!xixonFriendArrival&&!xixonBagWalk){
  const nearby=activeXixonSpots().filter(s=>Math.abs(s.x-xixon.x)<15&&Math.abs(s.y-xixon.y)<22);
  spot=activeXixonSpots().find(s=>s.id===xixonSelected&&Math.hypot(s.x-xixon.x,s.y-xixon.y)<60)??nearby.sort((a,b)=>Math.abs(a.x-xixon.x)-Math.abs(b.x-xixon.x))[0];
 }
 if(spot)xixon.facing=Math.sign(spot.x-xixon.x)||xixon.facing;actionPanel(spot,spot?.kind??'human',interactXixon);
}
function tickXixon(now,elapsed){
 const dt=Math.max(0,Math.min(65,elapsed));
 tickXixonFriendArrival(dt);
 if(tickXixonBagWalk(dt))return;
 if(xixonTarget){
  const dx=xixonTarget.x-xixon.x,dy=xixonTarget.y-xixon.y,d=Math.hypot(dx,dy);
  const step=Math.min(d,Math.max(0,Math.min(65,elapsed))*.15);
  if(d<1){xixonTarget=null;updateXixonAction()}
  else{
   xixon.x+=step*dx/d;xixon.y+=step*dy/d;
   if(Math.abs(dx)>1)xixon.facing=Math.sign(dx);
   if(now-lastFootstep>340){playEffect('step');lastFootstep=now}
  }
 }
 drawXixon(now);
}
const xixonDescriptions={
 pilo:'Pilo lleva una camiseta raída y una mochila ligera.',
 miguel:'Miguel lleva una camiseta negra de Metallica.',
 marino:'Mariño tiene el móvil listo para grabar.',
 jose:'Jose lleva una boina negra y un walkie en el pecho.',
 elder:'Una anciana espera sentada en el banco, con el bolso sobre las rodillas.',
 luxury:'El camarero del Miramar lleva el uniforme impecable.',
 bar:'La camarera de El Último Vaso vigila quién entra en el bar.',
 drunk:'Un hombre apura el vaso que le queda de anoche.',
 taxi1:'El taxista espera de pie junto al primer coche de la fila.',
 taxi2:'El segundo taxista acaba de aparcar.',
 clerk:'La taquillera tiene los horarios de los autobuses a mano.',
 waiting:'La sala de espera tiene un banco metálico y un reloj que va dos minutos por detrás.',
 raven:'Un cuervo negro vigila el callejón desde el muro.',
 cat:'Un gato negro duerme sobre el muro.',
 rat:'La rata lleva algo dorado en la boca.',
 toilet:'La puerta del baño apenas cierra y el lavabo está mugriento.',
 whisky:'Un hombre bebe whisky en la zona de mesas.',
 beer:'Un hombre toma una cerveza frente a la tele.',
 bag:'Una mochila amarilla descansa sobre la mesa.'
};
const xixonTalkTopics={
 pilo:'Preguntarle cómo lleva la espera',
 miguel:'Preguntarle qué le apetece hacer',
 marino:'Hablar de la foto y el documental',
 jose:'Preguntarle por el plan',
 elder:'Preguntarle dónde desayunar',
 luxury:'Preguntarle por el primer taxista',
 bar:'Preguntarle si podemos pasar',
 drunk:'Preguntarle por el barrio',
 taxi1:'Preguntarle por un taxi para cinco',
 taxi2:'Preguntarle cómo funciona la fila',
 clerk:'Preguntarle por los destinos',
 raven:'Preguntarle si ha visto a Pilo',
 cat:'Preguntarle si está cómodo',
 rat:'Preguntarle qué lleva en la boca',
 whisky:'Preguntarle si queda algún taburete libre',
 beer:'Preguntarle qué echan en la tele'
};
function interactXixon(spot,verb){
 if(verb==='Examinar'){
  const description=spot.id==='rat'&&xixon.key?'La rata se ha escondido entre los cubos.':xixonDescriptions[spot.id];
  sayXixon(description??spot.name+'.');return;
 }
 if(verb==='Hablar'){
  if(spot.id==='marino'&&!xixon.selfie){xixonSelfieQuestion(0);return}
  const directChoices=xixonInside()&&((spot.id==='bar'&&xixon.phase===2)||(spot.id==='jose'&&xixon.phase===4));
  if(directChoices){performXixonAction(spot,verb);return}
  const animal=spot.kind==='animal';
  const topic=spot.id==='luxury'&&!xixon.taxiSearch?'Preguntarle por la cafetería':xixonTalkTopics[spot.id];
  sayXixon('¿Qué le dices a '+(animal?'este animal':spot.name)+'?',[
   [topic??'Hacerle una pregunta',()=>performXixonAction(spot,verb)],
   [animal?'Saludarlo con cuidado':'Darle los buenos días',()=>{
    if(spot.id==='raven')playEffect('crow');
    sayXixon(animal?{raven:'El cuervo grazna y vuelve a mirar hacia el muro.',cat:'El gato mueve una oreja y sigue durmiendo.',rat:'La rata se queda quieta, con los bigotes en alerta.'}[spot.id]:spot.name+': Buenos días. ¿Qué tal va la mañana?');
   }],
   ['Despedirse',()=>sayXixon(animal?'Vítor se despide con un gesto.':spot.name+': Hasta luego.')]
  ]);return;
 }
 performXixonAction(spot,verb);
}
function performXixonAction(spot,verb){
 const id=spot.id;
 if(xixonInside()){interactXixonCafe(spot,verb);return}
 if(verb==='Hablar'&&xixon.selfie&&interactXixonMission(spot))return;
 if(id==='raven'){
  playEffect('crow');
  if(verb==='Actuar'){sayXixon('Vítor le ofrece la mano. El cuervo se aparta y mira hacia Pilo.');return}
  sayXixon('Vítor: Ya sé, ya sé. A ti el único que te cae bien ye Pilo. · El cuervo le da la espalda.');return;
 }
 if(id==='rat'){
  if(xixon.key){sayXixon('La rata se ha escondido entre los cubos.');return}
  if(verb!=='Actuar'){sayXixon('La rata lleva algo dorado en la boca. En cuanto Vítor se acerca, se pone en guardia.');return}
  sayXixon('Vítor: A ver cómo consigo que suelte eso.',[
   ['Sacarle una foto a la rata',ratPhotoScene],
   ['Darle un trozo de pan',()=>sayXixon('La rata olisquea el pan y se lo lleva sin soltar la pieza.')],
   ['Acariciarla',()=>sayXixon('La rata enseña los dientes. Vítor retira la mano.')]
  ]);return;
 }
 if(id==='cat'){sayXixon(verb==='Actuar'?'Vítor intenta acariciar al gato. El gato se acurruca fuera de su alcance.':'El gato negro abre un ojo, decide que Vítor no merece el esfuerzo y sigue durmiendo.');return}
 if(id==='waiting'){sayXixon('Vítor se asoma a la sala. Hay sitio en el banco junto a la anciana.');return}
 if(id.startsWith('taxi')){
  const reply=xixonReplies[id][0];
  const reminder=xixon.selfie&&!xixon.key?'Vítor: Antes de marchar, quiero mirar qué llevaba en la boca la rata del callejón.':null;
  sayXixon('Taxista: '+reply,reminder?[['Continuar',()=>sayXixon(reminder)]]:null);return;
 }
 const [reply,response]=xixonReplies[id];
 sayXixon(spot.name+': '+reply,response?[['Continuar',()=>sayXixon(response)]]:null);
}
const selfieQuestions=[
 ['Mariño: ¿Dónde nos hacemos el selfie?',[
  ['Aquí mismo al lado del bus.'],
  ['Dentro de la sala de espera.','Con esos fluorescentes vamos a salir todos con cara de no haber dormido.'],
  ['En medio de la parada de taxis.','A ver quién sonríe con un taxista pitándole detrás.']
 ]],
 ['Mariño: Esto es supercutre, molaría más al lado del mar.',[
  ['Vale, vamos dando un paseo.','Te dije al lado del mar por la foto. Con el hambre que tienes, no llegamos ni a la esquina.'],
  ['El mar ta a tomar pol #@%&.'],
  ['Entonces hazle una foto solo al bus.','Al bus ya le saqué tres planos. Quiero una en la que salgamos los cinco.']
 ]],
 ['Mariño: Pues en un parque o algo más guay.',[
  ['Busca uno en el mapa.','Como saque el mapa, Jose nos explica hasta cómo se orientan las palomas.'],
  ['Dejamos la foto pa mañana.','¿Y mañana quién nos reúne otra vez a los cinco a estas horas?'],
  ['Haz ya la foto que ya ta empezando a llover, #@%&.']
 ]]
];
function xixonSelfieQuestion(index){
 const [line,options]=selfieQuestions[index];
 sayXixon(line,options.map(([label,reply])=>[label,()=>{
  if(reply){sayXixon('Mariño: '+reply,[['Continuar',()=>xixonSelfieQuestion(index)]]);return}
  if(index+1===selfieQuestions.length)xixonSelfieSetup();
  else xixonSelfieQuestion(index+1);
 }]));
}
function xixonSelfieSetup(){globalThis.musicCue?.('xixon');
 specialScene('Mariño','A la de tres: CHO-RI-ZO.',time=>{
  closePortrait(0,time,true);
  if(time>=650&&time<830)rect(0,0,200,138,'#fff9e8db');
 },[['FOTO',xixonSelfiePhoto]]);
 const buttons=app.querySelector('.story-buttons');
 buttons.hidden=true;
 sceneCue={delay:650,action:()=>{playEffect('photo');buttons.hidden=false}};
}
function xixonSelfiePhoto(){globalThis.musicCue?.('xixon');
 specialScene('Selfie en Xixón','',time=>{
  rect(0,0,200,138,'#182530');
  rect(7,5,187,131,'#0c1721');rect(6,3,187,130,'#fffdf5');
  ctx.save();ctx.translate(12,9);
  ctx.beginPath();ctx.rect(0,0,175,105);ctx.clip();
  drawXixonCity(0,time);rect(0,59,175,26,'#779095');rect(0,85,175,20,'#666b70');
  ctx.save();ctx.translate(87,81);ctx.scale(1.78,1.05);ctx.translate(0,-84);
  drawBus(0,'Xixón',[]);ctx.restore();
  for(let i=0;i<19;i++){
   const x=seed(i+6)*175,y=65+seed(i+47)*34;
   ctx.beginPath();ctx.arc(x,y,6+seed(i+17)*14,0,Math.PI*2);ctx.fillStyle='#d9d8cc70';ctx.fill();
  }
  for(const [i,id] of [4,1,3,2,0].entries()){
   const x=18+i*34,y=98-(i%2)*3;
   ctx.globalAlpha=.24;figure(id,x+2,y-1,1.14,1,false,0,null,true);
   ctx.globalAlpha=1;figure(id,x,y,1.14,1,false,0,null,true);
  }
  ctx.restore();
 },[['CONTINUAR',()=>{
  xixon.selfie=true;xixon.text='Vítor: Salimos los cinco. Bueno, nosotros y media nube de humo.';
  xixonChoices=null;mountXixon();playEffect('success');
 }]],false,'xixon-selfie');
}
function ratPhotoScene(){
 playEffect('photo');
 specialScene('Vítor','¡Encontré la segunda pieza de la Llave de la Cueva!',time=>{
  const t=still.matches?1800:time;
  rect(0,0,200,138,'#41464c');rect(0,88,200,50,'#626268');
  for(let x=0;x<200;x+=20)line([[x,16],[x,88]],'#353940',.7);
  const flight=Math.min(1,Math.max(0,t-200)/600);
  if(flight<1)drawXixonRat(97+117*flight,103,1.4,t,t<200);
  const pick=Math.min(1,Math.max(0,t-750)/500);
  const bend=Math.sin(Math.PI*pick);
  figure(3,64+pick*22,120+bend*9,1.5,1,bend>.45);
  const x=100-14*pick,y=106-35*pick;
  poly([[x-4,y],[x+2,y-5],[x+5,y],[x+1,y+3]],'#f5cb62');
  if(t<200&&!still.matches)rect(0,0,200,138,'#fffbece0');
 },[['ENSAMBLAR LLAVE',assembleXixonKey]]);
 const buttons=app.querySelector('.story-buttons');
 buttons.hidden=true;sceneCue={delay:1450,action:()=>{buttons.hidden=false}};
}
function assembleXixonKey(){globalThis.musicCue?.('xixon');
 xixon.key=true;xixonChoices=null;
 playEffect('success');
 specialScene('Llave de la Cueva','¡Enhorabuena! Has encontrado la segunda pieza de la Llave de la Cueva. Aún te faltan seis. Reúnelas durante el Camín para poder entrar.',time=>{
  rect(0,0,200,138,'#202d3c');ctx.save();ctx.translate(10,32);
  drawMagicKey(still.matches||time>=650?2:1);ctx.restore();
 },[['GUARDAR',()=>saveXixon(app.querySelector('.save-feedback'))],['CONTINUAR',()=>{
  xixon.text='Vítor: Dos piezas. Va tomando forma la cosa.';mountXixon();
 }]]);
}
function drawXixon(now){
 const field=ctx.canvas,box=field.getBoundingClientRect();
 if(!box.width||!box.height)return;
 const height=Math.round(box.height/box.width*200*density);
 if(field.height!==height)field.height=height;
 const vh=height/density;
 xixonScale=Math.min(1,vh/151);
 xixonTop=Math.min(0,149-vh/xixonScale);
 const target=Math.max(0,Math.min(xixonInside()?390:1020,xixon.x-100));
 xixonCamera+=(target-xixonCamera)*.23;
 ctx.setTransform(density,0,0,density,0,0);
 ctx.save();ctx.scale(1,xixonScale);ctx.translate(-xixonCamera,-xixonTop);
 if(xixonInside()){drawXixonCafeInterior(now);ctx.restore();updateXixonEdges(target,390);return}
 ctx.save();ctx.translate(xixonCamera,0);drawXixonCity(-xixonTop,now,xixonCamera*.56);ctx.restore();
 rect(0,89,1220,62,'#777a78');rect(0,106,1220,3,'#c2bcaa');
 for(let x=0;x<1220;x+=23){
  rect(x,139,14,1.15,'#b4ae9a');
  for(let y=111;y<138;y+=8)rect(x+(y%3)*3,y,18,.45,'#96948b');
 }
 drawXixonBuildings(now);
 const actors=activeXixonSpots().filter(s=>s.actor!==undefined||['luxury','bar','drunk','taxi1','taxi2','clerk'].includes(s.id));
 actors.push({actor:3,x:xixon.x,y:xixon.y});
 const colors={luxury:'#263c50',bar:'#aa6658',drunk:'#7c644f',taxi1:'#746b4b',taxi2:'#4c616d',clerk:'#91577c'};
 actors.sort((a,b)=>a.y-b.y).forEach(s=>{
  if(s.actor===undefined){avPerson(s.x,s.y,colors[s.id],s.id==='clerk'?'long':'short',0,null,s.id==='bar'?1.45:1,1);return}
  const player=s.actor===3;
  const walking=s.walking||(player&&xixonTarget);
  figure(s.actor,s.x,s.y,player?.84:.76,player?xixon.facing:s.walking||s.x>xixon.x?-1:1,false,walking?Math.sin(now/74)*1.7:0);
 });
 ctx.restore();
 updateXixonEdges(target,1020);
}
function updateXixonEdges(target,end){
 app.querySelector('.west').style.visibility=target<3||xixonChoices||xixonFriendArrival||xixonBagWalk?'hidden':'visible';
 app.querySelector('.east').style.visibility=target>end-3||xixonChoices||xixonFriendArrival||xixonBagWalk?'hidden':'visible';
}
function drawXixonBuildings(now){
 drawXixonCafe(20,164,true);
 drawXixonCafe(196,169,false);
 rect(383,68,153,38,'#a9b3ac');rect(383,68,153,6,'#426b70');
 avLabel('TAXIS',459,85,'#293b40',8);
 for(const x of [450,520]){
  ctx.save();ctx.translate(x,114);ctx.scale(.79,.79);taxi(0,0);ctx.restore();
 }
 rect(543,36,526,9,'#446a79');
 rect(550,45,512,57,'#8ca2a1');
 avLabel('ESTACIÓN DE AUTOBUSES · XIXÓN',779,56,'#f7e6bd',9);
 const destinations=['Avilés','Uvieu','Madrid','Pekín'];
 for(const [i,destination] of destinations.entries()){
  const x=582+i*98;
  drawBus(x,destination,[]);
  rect(x-25,91,50,2,'#eed394');
 }
 rect(923,66,54,39,'#cbb58c');rect(928,77,44,19,'#375666');
 avLabel('TAQUILLA',950,74,'#283d4d',6);
 rect(986,66,74,42,'#485969');rect(991,78,63,24,'#719493');
 avLabel('SALA DE ESPERA',1023,74,'#f8e1ae',5);
 rect(998,94,49,4,'#48545d');rect(1001,98,2,4,'#222d38');rect(1042,98,2,4,'#222d38');
 const elder=xixonSpots.find(spot=>spot.id==='elder');
 avPerson(elder.x,elder.y,'#806079','grey',0,null,.92,.78);
 rect(elder.x-4,elder.y-10,8,5,'#654336');
 line([[elder.x-3,elder.y-10],[elder.x-2,elder.y-12],[elder.x+2,elder.y-12],[elder.x+3,elder.y-10]],'#43312d',.7);
 rect(1074,48,146,62,'#4c4d53');rect(1074,48,146,5,'#373b44');
 for(let y=58;y<107;y+=7){
  rect(1074,y,146,.8,'#383b44');
  for(let x=1074+(y%2)*8;x<1220;x+=17)rect(x,y,1,6,'#3c3e46');
 }
 avLabel('EL BARTO',1162,78,'#cb9572',10);
 line([[1133,82],[1177,84],[1193,79]],'#c79c66',1.4);
 rect(1087,101,74,10,'#737274');rect(1087,100,74,2,'#9a9290');
 poly([[1099,100],[1100,95],[1105,92],[1114,92],[1118,95],[1119,100]],'#191b25');
 poly([[1113,94],[1113,89],[1116,92],[1119,90],[1121,97]],'#191b25');
 line([[1100,97],[1097,96],[1094,98]],'#191b25',1.65);
 drawRaven(1151,95,.55,0);
 for(const x of [1090,1212]){
  poly([[x-8,115],[x+8,115],[x+6,134],[x-6,134]],'#34454b');
  rect(x-9,114,18,3,'#263037');rect(x-4,119,1,12,'#59686c');
 }
 drawXixonRat(1122+Math.sin(now/570)*15,133,1,now,false);
 if(!xixon.key)drawXixonRat(1188+Math.sin(now/230)*3,133,1,now,true);
}
function drawXixonCafe(x,width,luxury){
 const colors=luxury?['#b8b4a6','#ded3b1','#30525e','#e8c981']:['#796353','#a18463','#4d4041','#e4be82'];
 const [wall,trim,glass,sign]=colors;
 rect(x,54,width,51,wall);rect(x,54,width,4,trim);
 rect(x+6,59,width-12,10,glass);avLabel(luxury?'CAFÉ MIRAMAR':'BAR EL ÚLTIMO VASO',x+width/2,66,sign,7);
 for(const offset of [13,50,112]){
  rect(x+offset,75,28,24,glass);rect(x+offset+1,76,25,1,trim);
  rect(x+offset+13,76,1,22,trim);
 }
 rect(x+84,75,19,30,glass);rect(x+96,89,2,1,sign);
 if(luxury){
  for(const offset of [7,148]){rect(x+offset,94,8,8,'#9c7662');rect(x+offset,86,8,9,'#587b65')}
 }else{
  line([[x+17,77],[x+23,83],[x+20,90]],'#9f8c74',.8);
  rect(x+13,112,42,3,'#73504b');
  for(const [i,shirt] of ['#67526d','#887b5d','#695d63'].entries())avPerson(x+19+i*16,120,shirt,i===1?'bald':'long',0,null,.78,.78);
  rect(x+21,107,3,5,'#75886b');rect(x+38,107,3,5,'#887843');
 }
}
function drawXixonRat(x,y,size,time,shine){
 ctx.save();ctx.translate(x,y);ctx.scale(size,size);
 line([[-5,-2],[-9,-1],[-12,-3-Math.sin(time/120)]],'#b37f7b',.9);
 poly([[-6,-.5],[-7,-4],[-3,-7],[2,-6],[6,-3],[7,-1],[3,0]],'#66565d');
 rect(1,-7,2.4,3,'#b07e82');rect(3,-4,1.2,1.2,'#24212b');
 rect(5,-1,3,1,'#a77578');rect(-4+Math.sin(time/70),0,3,.8,'#b3847c');
 if(shine){
  poly([[6,-2],[8,-4],[10,-2],[8,0]],'#eec763');
  if(Math.sin(time/120)>.25){rect(8,-6,1,3,'#fff3b2');rect(7,-5,3,1,'#fff3b2')}
 }
 ctx.restore();
}
