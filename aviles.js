const avilesId='aviles';
const avilesTitle='Avilés';
const avilesSteps=['search','jose','request','offer','change','ticket','handoff','chips','board','done'];
const avilesFuelAttendant={id:'fuel',name:'Gasolinero',x:23,y:109,person:true};
const avilesPlaces=[
 avilesFuelAttendant,
 {id:'pump',name:'Surtidor',x:35,y:116},
 {id:'shop',name:'Tienda',x:102,y:101},
 {id:'raven',name:'Cuervo',x:137,y:103,person:true},
 {id:'bus-x',name:'Autobús a Xixón',x:194,y:89},
 {id:'driver-x',name:'Conductor de Xixón',x:211,y:107,person:true},
 {id:'bus-u',name:'Autobús a Uvieu',x:288,y:89},
 {id:'driver-u',name:'Conductor de Uvieu',x:305,y:107,person:true},
 {id:'bus-l',name:'Autobús a Luanco',x:382,y:89},
 {id:'driver-l',name:'Conductor de Luanco',x:399,y:107,person:true},
 {id:'blonde',name:'Viajera',x:94,y:136,person:true},
 {id:'dog',name:'Perro',x:340,y:125,person:true},
 {id:'clerk',name:'Taquillera',x:455,y:107,person:true},
 {id:'tickets',name:'Máquina de billetes',x:492,y:107},
 {id:'vending',name:'Máquina de comida',x:527,y:107},
 {id:'coins',name:'Máquina de cambio',x:561,y:107},
 {id:'cafe-door',name:'Cafetería cerrada',x:671,y:103},
 {id:'waiter',name:'Camarero',x:637,y:107,person:true},
 {id:'women',name:'Baño de mujeres',x:728,y:107},
 {id:'men',name:'Baño de hombres',x:767,y:107},
 {id:'accessible',name:'Baño accesible',x:808,y:107}
];
const avilesMax=844;
const avilesHints={
 search:'Pregunta a la viajera rubia. Puede que sepa por dónde empezar.',
 jose:'Prueba las puertas de los baños, al este de la estación.',
 change:'La máquina de cambio admite el billete de 50 €.',
 ticket:'Vuelve a la taquilla y pide un billete para Xixón.',
 handoff:'Entrega el billete a Mariño.',
 chips:'En la tienda de la gasolinera venden bolsas de patatas.',
 board:'Si te falta la pieza de la llave, busca al cuervo cerca de la gasolinera.'
};
let av, avTarget, avChoices, avAfter, avCamera, avTop, avLast, avEffect, avFollow, avBoarding;
const bathroomChase = {exit:650, leave:3050, walkSpeed:.009};
const marinoDistance = 25;
const busWalkSpeed = .055;
const busWalkCadence = 128;
const taxiDepartureSpeed = .032;
let avContinueLabel="Continuar",avSelected=null;

scenarios[avilesId]={
 title:save=>save.step==='done'?'Dentro del autobús':'Estación de autobuses de Avilés',
 resume:save=>{startAviles(save);if(av.step==='done')showBusJourney()},
 validate:save=>Number.isFinite(save.savedAt)&&avilesSteps.includes(save.step)&&
  ['7:20','7:30','7:40','7:45','7:50','7:55','8:00'].includes(save.time)&&Number.isFinite(save.x)&&save.x>=10&&save.x<=avilesMax&&
  Number.isFinite(save.y)&&save.y>=91&&save.y<=147&&[-1,1].includes(save.facing)
};

function avilesTime(){
 const index=avilesSteps.indexOf(av.step);
 return ['7:20','7:40','7:45','7:45','7:45','7:50','7:55','7:55','8:00','8:00'][index];
}
function avilesCrosses(){
 const index=avilesSteps.indexOf(av.step);
 return [index>=2?2:index===1?1:0,index>=6?2:index===5?1:0,index>=8?2:0];
}
function avilesSave(status){
 try{
  const saves=readSavedGames();
  const {x,y,facing,step,key,usedHint,vendingTried,vitorBoarded}=av;
  saves.unshift({scenario:avilesId,time:avilesTime(),savedAt:Date.now(),x,y,facing,step,key,usedHint,vendingTried,vitorBoarded});
  localStorage.setItem(saveKey,JSON.stringify(saves));
  status.textContent='Partida guardada · '+avilesTime();
  playEffect('success');
 }catch(error){
  status.textContent=saveFailureMessage(error);
 }
}
function startAviles(save,arrive=false){
 av={
  x:save?.x??244,y:save?.y??132,facing:save?.facing??1,step:save?.step??'search',
  key:!!save?.key,usedHint:!!save?.usedHint,vendingTried:!!save?.vendingTried,
  vitorBoarded:save?.vitorBoarded??(!!save&&save.step!=='search'),
  text:'',arrivalMenu:false,
  arrival:arrive?gameNow():null
 };
 avTarget=avChoices=avAfter=avEffect=avBoarding=null;
 avLast=0;avContinueLabel='Continuar';avSelected=null;
 avFollow={x:Math.max(10,av.x-marinoDistance*av.facing),y:Math.min(147,av.y+6),facing:av.facing};
 avCamera=Math.max(0,Math.min(avilesMax+12-viewWidth,av.x-100));
 mountAviles();
 // A saved conversation has no serialized callbacks; reconstruct it from the mission step.
 if(save&&av.step==='request')askForTicket();
 else if(save&&av.step==='offer')askWithMoney();
 if(arrive)playEffect('engine');
}
function mountAviles(){
 screen='aviles';app.dataset.screen='aviles';
 app.innerHTML='<div class="map av-map">'+canvas(200,162,'Andenes, gasolinera, taquilla, cafetería y baños de Avilés')+'<div class="hud"></div><small class="place"></small><div class="map-tools">'+saveButton('save-game')+'<button class="hint" aria-label="Usar pista">?</button>' +exitButton()+ '</div><button class="edge west" aria-label="Desplazarse a la izquierda">‹</button><button class="edge east" aria-label="Desplazarse a la derecha">›</button></div><div class="gamepanel"><p class="dialogue" aria-live="polite"></p><div class="choices"></div><div class="controls"><div class="target-actions" aria-label="Acciones"></div></div><p class="save-feedback" role="status"></p></div>';
 prepareCanvas();
 app.querySelector('canvas').onclick=event=>{
  if(avilesBlocked())return;
  const box=event.currentTarget.getBoundingClientRect(),scale=box.width/viewWidth;
  const x=avCamera+(event.clientX-box.left)/scale,y=avTop+(event.clientY-box.top)/scale;
  const places=availableAvilesPlaces();
  // The raven is drawn at (124,41) on a high branch; its standing point stays at (137,103).
  // Keep the original trunk hit area as well, so either tap leads to the same interaction.
  const perchedRaven=x>=110&&x<=139&&y>=28&&y<=54?places.find(p=>p.id==='raven'):null;
  const spot=perchedRaven??places.filter(p=>Math.abs(p.x-x)<(p.id.startsWith('bus-')?29:13)&&y>=p.y-45&&y<=p.y+10)
   .sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0];
  if(spot)moveAviles(spot.x,Math.max(91,spot.y+2),spot.id);
  else if(y>=81)moveAviles(x,y);
 };
 for(const [side,direction] of [['west',-1],['east',1]]){
  app.querySelector('.'+side).onclick=()=>{if(!avilesBlocked())moveAviles(av.x+direction*137,130)};
 }
 app.querySelector('.save-game').onclick=()=>avilesSave(app.querySelector('.save-feedback'));
 app.querySelector('.leave').onclick=confirmExit;
 app.querySelector('.hint').onclick=()=>{
  if(av.usedHint||avilesBlocked())return;
  av.usedHint=true;
  sayAviles(avilesHints[av.step]??'Mariño tiene algo que decirte.');
 };
 refreshAviles();
 window.scrollTo(0,0);
}
function availableAvilesPlaces(){
 const spots=[...avilesPlaces];
 if(avilesSteps.indexOf(av.step)<7)spots.push({id:'marino',name:'Mariño',x:avFollow.x,y:avFollow.y,person:true});
 return spots;
}
function nearAviles(){
 const selected=availableAvilesPlaces().find(spot=>spot.id===avSelected&&Math.hypot(av.x-spot.x,av.y-spot.y)<60);
 if(selected)return selected;
 return availableAvilesPlaces().map(spot=>({spot,d:Math.hypot(av.x-spot.x,av.y-spot.y)}))
  .sort((a,b)=>a.d-b.d).find(item=>item.d<17)?.spot;
}
function avilesBlocked(){
 return av.arrival!==null||av.arrivalMenu||av.exitTaxi!==undefined||av.vitorApproach!==undefined||!!avChoices||!!avAfter||!!avEffect||!!avBoarding;
}
function moveAviles(x,y,id=null){
 avSelected=id;
 app.querySelector('.save-feedback').textContent='';
 av.text='';renderDialogue('');
 const spot=availableAvilesPlaces().find(s=>s.id===id);avTarget=spot?interactionStandPoint({...spot,kind:spot.person?'human':'object'},availableAvilesPlaces(),av.x,10,avilesMax,107,147):{x:Math.max(10,Math.min(avilesMax,x)),y:Math.max(107,Math.min(147,y))};
 updateAvilesAction();
}
function updateAvilesAction(){
 const spot=avTarget||avilesBlocked()?null:nearAviles();
 const kind=['dog','raven'].includes(spot?.id)?'animal':spot?.person?'human':'object';
 if(spot)av.facing=Math.sign(spot.x-av.x)||av.facing;actionPanel(spot,kind,(item,verb)=>interactAviles(item.id,verb));
}
const avDetails={
 blonde:'Una mujer rubia con minifalda espera junto a la gasolinera.',
 raven:'Un cuervo de plumaje negro vigila desde una rama.',
 dog:'Un perro duerme acurrucado junto a los andenes.',
 clerk:'La taquillera tiene el pelo negro y largo.',
 waiter:'El camarero calvo limpia la barra de la cafetería cerrada.',
 fuel:'El gasolinero atiende a los coches junto a la tienda.',
 marino:'Mariño graba planos de la estación para el documental.',
 women:'Una puerta con el pictograma del aseo de mujeres.',
 men:'Una puerta con el pictograma del aseo de hombres.',
 accessible:'Una puerta con el símbolo de acceso para silla de ruedas.',
 'cafe-door':'El cartel de la cafetería dice «CERRADO».'
};
function refreshAviles(){
 if(screen!=='aviles')return;
 app.querySelector('.place').innerHTML='Avilés<br><time>'+avilesTime()+'</time>';
 const marks=avilesCrosses(),hud=app.querySelector('.hud');
 hud.innerHTML=marks.map(mark=>mark===1?'<span class="half-cross">'+crossIcon(false)+'<span>'+crossIcon(true)+'</span></span>':crossIcon(mark===2)).join('');
 hud.setAttribute('aria-label',marks.filter(mark=>mark===2).length+' cruces completas'+(marks.includes(1)?' y media cruz':''));
 renderDialogue(av.text);
 const list=app.querySelector('.choices');
 list.replaceChildren();
 const options=avChoices??(avAfter?[[avContinueLabel,avAfter]]:[]);
 for(const [label,action] of options){
  const b=document.createElement('button');b.textContent=label;
  if(label==='COMENZAR MISIÓN')b.className='gold big';
  b.onclick=()=>{avChoices=avAfter=null;avContinueLabel='Continuar';playEffect('tap');action();refreshAviles()};
  list.append(b);
 }
 if(av.arrivalMenu)avilesArrivalChoices();
 if(typeof setHintBulbs==='function')setHintBulbs(app.querySelector('.hint'),1,av.usedHint?1:0);
 app.querySelector('.hint').disabled=av.usedHint||avilesBlocked();
 app.querySelector('.controls').hidden=avilesBlocked();
 app.querySelector('.controls').style.display=avilesBlocked()?'none':'flex';
 updateAvilesAction();
}
function sayAviles(text,after){
 av.text=text;avAfter=after??null;refreshAviles();
}
function chooseAviles(text,options){
 avChoices=options;sayAviles(text);
}
const npcReplies={
 'driver-x':'Conductor de Xixón: ¿Uno con walkie? Estuvo preguntando por la hora del bus. Sale en cuanto estéis todos.',
 'driver-u':'Conductor de Uvieu: No lo he visto. Yo solo llevo la cuenta de quienes van a Uvieu.',
 'driver-l':'Conductor de Luanco: ¿Alto y fuerte? Aquí todos me parecen altos desde el asiento.',
 fuel:'Gasolinero: No, y llevo desde las seis mirando matrículas. Pregunta en la estación.',
 clerk:'Taquillera: No me suena. Si ha pasado por aquí, no me ha comprado un billete.',
 waiter:'Camarero: ¡Está cerrado! ¿También te tengo que limpiar las orejas para que lo entiendas?',
 dog:'Pilo: Mucho gusto, señor. · El perro abre un ojo, bosteza y se vuelve a dormir.',
 shop:'La tienda tiene periódicos, bebidas y una estantería llena de bolsas de patatas.',
 pump:'El surtidor marca el importe del último repostaje. El gasolinero está atendiendo un coche.',
 tickets:'La pantalla de la máquina anuncia «Billetes de autobús».',
 vending:'Hay patatas fritas, galletas, chocolatinas y un sándwich que ha visto mejores días.',
 coins:'La máquina cambia billetes por monedas y billetes pequeños.'
};
const npcRepliesAfterBoarding={
 'driver-x':'Conductor de Xixón: Si vas a subir, apura. El motor ya está en marcha.',
 'driver-u':'Conductor de Uvieu: Siéntate a la derecha si quieres ver el paisaje. A la izquierda me ves a mí bostezar.',
 'driver-l':'Conductor de Luanco: Hoy huele a mar hasta en el andén. A ver si en Luanco abre el día.',
 fuel:'Gasolinero: Si vas a tirar de mochila, llévate algo salado. Tengo patatinas en la tienda.',
 clerk:'Taquillera: Mira bien el destino antes de subir. Cada mañana alguien acaba haciendo turismo sin querer.',
 waiter:'Camarero: Estoy limpiando la barra. Si quieres un café, vuelve cuando el cartel diga «ABIERTO».',
 dog:'Pilo: Tú sí que sabes aprovechar la mañana. · El perro se estira, da dos vueltas y vuelve a echarse.',
 blonde:'Viajera: Hoy el autobús va a salir antes de que me cargue el móvil. Y lo enchufé anoche.'
};
function interactAviles(id,verb){
 const joseBoarded=avilesSteps.indexOf(av.step)>=avilesSteps.indexOf('request')&&!av.joseWalk;
 if(id==='raven')playEffect('crow');
 if(verb==='Examinar'){
  const spot=availableAvilesPlaces().find(item=>item.id===id);
  sayAviles(avDetails[id]??(id.startsWith('driver-')?'Un conductor con uniforme de Salsa.':npcReplies[id]??(spot?.name+'.')));
  return;
 }
 if(id==='cafe-door')id='waiter';
 if(id==='bus-x'&&verb==='Actuar'){sayAviles('Pilo: Antes de subir, tengo que hablar con el conductor.');return}
 if(id==='driver-x'&&av.step==='board'){
  chooseAviles('Conductor: ¿Adónde vas?',[
   ['Uvieu',()=>sayAviles('Conductor: Ese autobús está en el otro andén.')],
   ['Xixón',()=>{
    if(!av.key){sayAviles('Pilo: Me falta algo. Aquel cuervo de la gasolinera parecía querer darme las gracias.');return}
    av.step='done';avBoarding={time:gameNow(),people:[[4,av.x,av.y]],done:showBusJourney};sayAviles('');
   }],
   ['Luanco',()=>sayAviles('Conductor: Pregunta en el andén de Luanco.')]
  ]);return;
 }
 app.querySelector('.save-feedback').textContent='';
 if(id!=='raven')playEffect(id==='dog'?'dog':id==='women'||id==='accessible'?'door':'tap');
 if(id==='raven'){
  if(av.key){sayAviles('El cuervo inclina la cabeza y grazna.');return}
  if(verb!=='Hablar'){sayAviles('El cuervo se aparta un poco en la rama.');return}
  chooseAviles('El cuervo ladea la cabeza. ¿Qué le dices?',[
   joseBoarded
    ?['¿Desde ahí arriba se ve el mar?',()=>sayAviles('El cuervo se asoma entre las ramas y ladea la cabeza.')]
    :['¿Has visto a un hombre alto con un walkie?',()=>sayAviles('El cuervo mira hacia los andenes.')],
   ['Cuervo bonito, recuerda que fui yo quien te dio el Huesito.',keyGiftScene],
   ['¿Quieres venir a Xixón?',()=>sayAviles('El cuervo grazna y se queda en su rama.')]
  ]);return;
 }
 if(id==='blonde'){
  if(joseBoarded){sayAviles(npcRepliesAfterBoarding.blonde);return}
  if(av.step!=='search'){sayAviles('Viajera: Sigo esperando mi autobús.');return}
  blondeScene();return;
 }
 if(id==='women'){
  av.x=728;av.y=110;av.facing=-1;
  avEffect={kind:'chase',start:gameNow(),swings:0};
  sayAviles('');
  return;
 }
 if(id==='men'){playEffect('door');sayAviles('AVERIADO. Suba a la segunda planta para encontrar otro baño.');return}
 if(id==='accessible'){
  if(av.step==='search'){sayAviles('La puerta está cerrada. Dentro se oye correr el agua.');return}
  if(av.step!=='jose'){sayAviles('El baño accesible ya está libre.');return}
  joseScene();return;
 }
 if(id==='marino'&&verb==='Hablar'&&av.step==='request'){askForTicket();return}
 if(id==='marino'&&verb==='Hablar'&&av.step==='offer'){askWithMoney();return}
 if(id==='marino'&&av.step!=='handoff'){sayAviles('Mariño: Sigue, sigue. Estoy grabando.');return}
 if(av.step==='change'||av.step==='ticket'){
  if(id==='tickets'){sayAviles('La máquina solo acepta tarjetas. El billete de 50 € no sirve aquí.');return}
  if(id==='waiter'){sayAviles('Camarero: ¡Esto es una cafetería cerrada, no un banco! ¡Fuera de aquí!');return}
  if(id==='coins'){
   if(av.step==='ticket'){sayAviles('Pilo ya tiene cambio para pagar el billete.');return}
   chooseAviles('La máquina acepta el billete de 50 €.',[
    ['Meter el billete de 50 €',changeScene],
    ['Dejar la máquina',()=>sayAviles('Pilo se guarda el billete.')]
   ]);return;
  }
  if(id==='clerk'){
   if(av.step==='change'){sayAviles('Taquillera: Lo siento, aquí no aceptamos billetes tan grandes.');return}
   chooseAviles('Taquillera: ¿A dónde vas?',[
    ['Un billete para Uvieu.',()=>sayAviles('Pilo: Uvieu no. Allí no me espera nadie.')],
    ['Un billete para Xixón.',ticketScene],
    ['Un billete para Luanco.',()=>sayAviles('Pilo: Luanco es otra excursión.')]
   ]);return;
  }
 }
 if(id==='marino'&&av.step==='handoff'){
  sayAviles('Mariño: ¡Gracias por el billete, Pilo!',()=>{
   sayAviles('Mariño: Ya subo. Date prisa, que estás viejo y, si te entretienes, no coges el bus.',()=>{
    av.step='chips';
    const {x,y}=avFollow;
    const duration=Math.hypot(x-211,y-95)/busWalkSpeed;
    avBoarding={time:gameNow(),people:[[0,x,y]],duration,done:showChipsScene};
    refreshAviles();
   });
  });return;
 }
 if(av.step==='chips'){
  if(id==='waiter'){sayAviles('Camarero: ¿Patatas? ¡Fuera! ¡Como vuelvas, te pongo a fregar la barra!');return}
  if(id==='vending'){
   if(av.vendingTried){sayAviles('Pilo: No pienso meterle más euros a esta máquina infernal.');return}
   av.vendingTried=true;avEffect={kind:'shake',start:gameNow()};playEffect('rattle');
   sayAviles('Pilo: No pienso meterle más euros a esta máquina infernal. · La bolsa se atasca. Pilo sacude la máquina.');return;
  }
  if(id==='fuel'){
   chooseAviles('Gasolinero: Tengo tres marcas de patatas. ¿Cuál te pongo?',[
    ['Crujientes del Norte · 2,20 €',()=>sayAviles('Pilo: Por ese precio, que vengan peladas a mano.')],
    ['Patatinas de la Casa · 1,10 €',bagScene],
    ['Patatas del Monte · 1,75 €',()=>sayAviles('Pilo: Voy a mirar la más barata.')]
   ]);return;
  }
 }
 if(id==='bus-x'){sayAviles('Pilo: Este es el bus de Xixón.');return}
 if(id==='bus-u'||id==='bus-l'){sayAviles('Pilo: Este autobús no va a Xixón.');return}
 const text=(joseBoarded?npcRepliesAfterBoarding[id]:null)??npcReplies[id];
 if(text&&['search','jose'].includes(av.step)&&['driver-x','driver-u','driver-l','fuel','clerk','waiter','dog'].includes(id)){
  sayAviles('Pilo: ¿Has visto a un hombre alto y fuerte con un walkie?',()=>sayAviles(text));return;
 }
 sayAviles(text??'Pilo mira alrededor de la estación.');
}
function askForTicket(){
 av.step='request';
 chooseAviles('Mariño: ¿Me compras el billete de autobús a Gijón? Tengo que grabar planos de la estación para el documental.',[
  ['Claro, ahora mismo.',()=>sayAviles('Pilo se lo piensa. Mariño puede comprárselo solo.',askForTicket)],
  ['Ni de coña, chaval, te lo compras tú solo que ya eres mayorcito.',askWithMoney],
  ['Pídeselo al conductor.',()=>sayAviles('Mariño: Primero escúchame, que tengo una propuesta.',askForTicket)]
 ]);
}
function askWithMoney(){
 av.step='offer';
 chooseAviles('Mariño: Toma 50 € y te quedas con el cambio.',[
  ['Por supuesto, por un colega hago lo que sea.',()=>{av.step='change';playEffect('paper');sayAviles('Pilo guarda el billete de 50 € en el bolsillo.');}],
  ['Quédate el cambio tú.',()=>sayAviles('Mariño: Piénsatelo bien, Pilo.',askWithMoney)],
  ['Con cincuenta euros no llega.',()=>sayAviles('Mariño: Llega de sobra. Te quedas con lo que sobre.',askWithMoney)]
 ]);
}
function showKeyPiece(){
 screen='key';app.dataset.screen='key';
 app.innerHTML='<section class="save-menu reward"><div class="scene-tools">'+saveButton('save-reward')+exitButton()+'</div><h2>Llave de la Cueva</h2>'+canvas(180,70,'Llave mágica dividida en ocho piezas. Primera pieza encontrada.')+'<p class="narration">¡Enhorabuena! El cuervo te ha dado la primera pieza de la Llave de la Cueva. Reúne las siete que faltan durante el viaje. Solo con la llave completa podrás entrar en la Cueva de Covadonga.</p><button class="gold big resume-aviles">CONTINUAR</button><p class="save-feedback" role="status"></p></section>';
 prepareCanvas();drawMagicKey();
 playEffect('success');
 app.querySelector('.leave').onclick=confirmExit;
 app.querySelector('.save-reward').onclick=()=>avilesSave(app.querySelector('.save-feedback'));
 app.querySelector('.resume-aviles').onclick=()=>{av.text='El cuervo agita las alas y vuelve a su rama.';mountAviles()};
 window.scrollTo(0,0);
}
function drawMagicKey(filled=1){
 const parts=[
  [[16,34],[24,14],[41,10],[40,23],[32,25],[28,34]],
  [[16,34],[28,34],[34,44],[43,46],[43,59],[24,54]],
  [[41,10],[58,14],[68,29],[56,33],[52,25],[40,23]],
  [[43,46],[52,43],[56,33],[68,29],[72,39],[57,56],[43,59]],
  [[68,29],[84,29],[84,40],[72,39]],
  [[84,29],[104,29],[104,40],[84,40]],
  [[104,29],[124,29],[124,40],[115,40],[115,51],[107,51],[107,40],[104,40]],
  [[124,29],[155,29],[161,34],[155,40],[149,40],[149,53],[140,53],[140,40],[124,40]]
 ];
 for(const [index,part] of parts.entries()){
  poly(part,index<filled?'#e4b45c':'#21303b');
  line([...part,part[0]],index<filled?'#fff1bb':'#ae9264',1.45);
 }
}
function showChipsScene(){
 specialScene('Pilo','Recórcholis, se me olvidó comprar una bolsa de patatas fritas. Yo sin mi bolsa de patatitas no voy a ninguna parte.',drawChipsScene,[['CONTINUAR',()=>{av.text='Pilo: A ver dónde consigo esas patatitas.';mountAviles()}]]);
}
function drawChipsScene(time){
 mountains(200,138,true);
 const gesture=time<1100?Math.sin(Math.PI*time/1100):0;
 const frame=fullPortraitFrame()||{y:12,scale:3.45};
 ctx.save();ctx.translate(100,frame.y-gesture);ctx.scale(frame.scale,frame.scale);
 drawPortraitBody(4,time,{side:1,hand:[5.2+gesture*3,26-gesture*4]});
 drawFace(4,0,people[4].skin,false,false,false,time<3000?[0,.8,1.4][Math.floor(time/95)%3]:0);
 ctx.restore();
}
function avLabel(text,x,y,color='#f5e9cd',size=6){
 ctx.fillStyle=color;ctx.font='bold '+size+'px monospace';ctx.textAlign='center';ctx.fillText(text,x,y);ctx.textAlign='left';
}
function drawBus(x,destination,windows){
 const y=84;
 poly([[x-39,y-39],[x+26,y-39],[x+38,y-34],[x+43,y-17],[x+43,y],[x-41,y],[x-43,y-8],[x-43,y-30]],'#e7eceb');
 rect(x-42,y-15,85,12,'#118d9c');rect(x-42,y-5,85,5,'#17627c');
 rect(x-38,y-33,69,16,'#193742');
 for(let i=0;i<4;i++){
  const wx=x-36+i*14;
  rect(wx,y-31,13,12,'#527e87');rect(wx+1,y-30,9,1,'#8fb0ae');
  const id=windows[i];
  if(id!==undefined){
   ctx.save();ctx.translate(wx+6,y-30);ctx.scale(.73,.73);
   drawFace(id,0,people[id].skin,true);ctx.restore();
  }
 }
 rect(x+10,y-40,29,7,'#222c36');avLabel(destination,x+24.5,y-35,'#ffcf77',5.2);
 rect(x+22,y-25,10,23,'#253a48');rect(x+23,y-23,7,16,'#66838c');rect(x+26.5,y-24,1,18,'#263742');
 rect(x+34,y-25,6,13,'#507c88');rect(x+36,y-5,6,2,'#ffe2a2');
 rect(x-40,y-7,3,2,'#dd7560');
 avLabel('salsa',x-9,y-7,'#fffaf0',11);
 for(const wheel of [x-28,x+28]){
  rect(wheel-5,y-3,10,9,'#242a31');rect(wheel-3,y-2,6,6,'#424b51');rect(wheel-1.5,y,3,3,'#a2acab');
 }
}
function avPerson(...args){
 if(screen==='aviles'||screen==='xixon')return drawStationPerson(...args);
 return avPersonSimple(...args);
}
function avPersonSimple(x,y,shirt,hair,walk=0,talking=null,width=1,height=1,bagSwing=null){
 ctx.save();ctx.translate(x,y);ctx.scale(width,height);
 rect(-6,0,13,1.6,'#44474a75');
 rect(-4,-12,8,10,'#353d47');
 rect(-4,-4+walk,3,4,'#292c36');rect(1,-4-walk,3,4,'#292c36');
 if(hair==='long'||hair==='blonde')rect(-5,-34,10,15,hair==='long'?'#1d2029':'#c79948');
 poly([[-6,-24],[-3,-27],[4,-27],[6,-24],[5,-11],[-5,-11]],shirt);
 if(bagSwing===null){
  line([[-6,-23],[-7,-17],[-6,-13+walk]],'#c88a65',2.2);
  drawHand(-6,-13+walk,'#d7a17c',1,false,.72);
 }
 else{
  const handX=-8-6*bagSwing,handY=-12-9*bagSwing;
  line([[-6,-23],[-8-3*bagSwing,-17-4*bagSwing],[handX,handY]],'#c88a65',2.2);
  line([[handX-5,handY+4],[handX-3,handY],[handX+1,handY+4]],'#412a26',1);
  rect(handX-7,handY+3,7,5,'#56372d');
  rect(handX-6,handY+4,5,2,'#a36b47');
  drawHand(handX-3,handY,'#d7a17c',-1,true,.78);
 }
 line([[6,-23],[7,-17],[6,-14-walk]],'#c88a65',2.2);
 drawHand(6,-14-walk,'#d7a17c',-1,false,.72);
 rect(-4,-33,8,8,'#d7a17c');rect(-3,-30,1,.75,'#30262b');rect(2,-30,1,.75,'#30262b');
 if(hair==='curly'){for(let i=0;i<5;i++)rect(-4.8+i*1.9,-34-(i%2),2,3,'#2a2530')}
 else if(hair!=='bald')rect(-4.5,-34,9,2.5,hair==='blonde'?'#e5bc64':hair==='grey'?'#c1bcb6':'#252733');
 else rect(-3.4,-33.6,6.6,1,'#e8b18a');
 if(hair==='blonde'){
  poly([[-5,-16],[5,-16],[6,-9],[-6,-9]],'#332839');
  rect(-3.5,-9,3,5,'#d7a17c');rect(1,-9,3,5,'#d7a17c');
 }
 if(talking!==null){
  line([[-3.5,-31],[-1.7,-30.7]],'#4d3335',.55);
  line([[1.5,-30.7],[3.3,-31.3]],'#4d3335',.55);
  rect(-1,-27.8,2.5,[.45,1.15,1.65][Math.floor(talking/125)%3],'#56313a');
 }
 ctx.restore();
}
function drawBathroomIcon(x,y,label){
 ctx.fillStyle='#f4e4bc';ctx.beginPath();ctx.arc(x,y-4,1.25,0,Math.PI*2);ctx.fill();
 if(label==='ACCESIBLE'){
  ctx.beginPath();ctx.arc(x-.8,y+2,3,0,Math.PI*1.62);ctx.strokeStyle='#f4e4bc';ctx.lineWidth=1;ctx.stroke();
  line([[x,y-2],[x,y+1],[x+3,y+1],[x+4,y+4]],'#f4e4bc',.9);return;
 }
 if(label==='MUJERES')poly([[x,y-2],[x-2.7,y+3],[x+2.7,y+3]],'#f4e4bc');
 else rect(x-1.5,y-2,3,5,'#f4e4bc');
 for(const dx of [-.9,.9])rect(x+dx-.3,y+2,.65,2.8,'#f4e4bc');
}
function drawAvMachine(x,color,label,type){
 rect(x-10,66,20,41,'#263542');rect(x-9,67,18,38,color);
 avLabel(label,x,73,'#fff3d4',3.7);
 rect(x-6,76,12,18,'#243542');
 if(type==='vending'){
  for(let row=0;row<3;row++)for(let col=0;col<3;col++)rect(x-5+col*4,78+row*5,2.5,3.2,['#ffcb72','#ea816a','#8cb896'][(col+row)%3]);
 }else{
  rect(x-4,79,8,5,'#91c7ab');rect(x-3,88,6,1,'#e1c48c');
 }
 rect(x-5,98,10,2.6,'#243542');
}
function drawFuelCar(){
 ctx.save();ctx.translate(39,108);ctx.scale(.68,.68);
 rect(0,9,65,6,'#44474a75');
 poly([[0,6],[2,-2],[12,-4],[21,-14],[41,-14],[51,-6],[61,-4],[65,1],[65,10],[2,10]],'#a52936');
 poly([[2,0],[12,-4],[21,-14],[41,-14],[51,-6],[61,-4],[63,0],[49,-2],[13,-1]],'#e45450');
 poly([[15,-4],[23,-12],[30,-12],[30,-4]],'#799ca7');
 poly([[32,-12],[40,-12],[48,-5],[32,-4]],'#405e6b');
 line([[30,-3],[30,7],[48,7],[50,-4]],'#79242e',.8);
 rect(34,-1,4,1,'#f2ad9c');rect(1,1,5,2,'#fff2c8');rect(60,-1,4,2,'#ff8578');
 for(const x of [9,48]){
  rect(x,6,10,9,'#27292d');rect(x+2,8,6,5,'#717d83');rect(x+4,9,2,3,'#b9bfba');
 }
 ctx.restore();
}
function drawAvBuildings(now){
 // Gasolinera y tienda.
 rect(11,55,106,5,'#c2a277');rect(11,60,106,6,'#a34d42');avLabel('GASOLINERA',61,64,'#fff3d4',5);
 for(const x of [16,116])rect(x,66,3,38,'#655d50');
 rect(81,70,37,30,'#e0c9a3');rect(84,77,18,15,'#597f85');rect(104,75,10,25,'#52463e');avLabel('TIENDA',98,75,'#2b2e32',4);
 rect(31,90,8,26,'#e1ddcf');rect(31,91,8,4,'#a24740');rect(33,98,4,4,'#344755');
 line([[39,97],[42,101],[42,110],[38,111]],'#293038',1);
 drawFuelCar();
 if(av.arrival===null||now-av.arrival>=1000)avRavenBranch(now);
 avPerson(avilesFuelAttendant.x,avilesFuelAttendant.y,'#995548','short');

 // Andenes, taquilla, cafetería y aseos.
 rect(151,38,429,5,'#d0bd94');rect(151,43,429,5,'#456978');
 for(const x of [156,430,574])rect(x,48,3,46,'#627777');
 rect(433,55,40,49,'#d7c49d');rect(438,65,29,29,'#789fa3');
 avLabel('TAQUILLA',454,62,'#293b40',5.8);
 avPerson(455,96,'#9a4c5e','long');
 rect(436,91,33,6,'#8d6f55');rect(437,91,31,1,'#c9a87c');
 drawAvMachine(492,'#3d7e8c','BILLETES','ticket');
 drawAvMachine(527+((avEffect?.kind==='shake')?Math.sin(now/40)*2:0),'#aa6650','COMIDA','vending');
 drawAvMachine(561,'#758568','CAMBIO','coins');

 rect(595,54,85,52,'#ad846c');rect(600,67,74,30,'#587f89');
 rect(595,54,85,9,'#473e46');avLabel('CAFETERÍA',637,61,'#f6deb0',6.7);
 avPerson(637,101,'#e0d5ad','bald');
 rect(601,91,72,7,'#7f533d');
 rect(632+Math.sin(now/350)*10,91,7,1.5,'#d8d1b0');
 rect(646,73,25,8,'#884343');avLabel('CERRADO',658,79,'#fff0db',4.5);
 for(let x=613;x<675;x+=18)rect(x,67,1.4,24,'#c9b594');

 rect(705,55,124,51,'#c6b99e');rect(704,53,127,6,'#786f69');
 avLabel('BAÑOS',766,64,'#24353e',6.8);
 for(const [x,label] of [[728,'MUJERES'],[767,'HOMBRES'],[808,'ACCESIBLE']]){
  rect(x-11,71,22,35,'#3e5965');rect(x-9,73,18,31,'#5b7981');
  rect(x+5,91,2,1.5,'#e9cea1');drawBathroomIcon(x,81,label);
 }
 if(av.step==='jose')rect(801,101,12,1.3,'#e1bf7d');
}
function drawAviles(now){
 const field=ctx.canvas,box=field.getBoundingClientRect();
 if(!box.width||!box.height)return;
 const height=Math.round(box.height/box.width*viewWidth*density);
 if(field.height!==height)field.height=height;
 const vh=height/density;
 avTop=Math.min(5,147-vh*.78);
 const slowBoarding=avBoarding?.duration!==undefined;
 const boardingProgress=slowBoarding?Math.min(1,(now-avBoarding.time)/Math.max(1,avBoarding.duration)):0;
 const cameraX=slowBoarding?avBoarding.people[0][1]*(1-boardingProgress)+211*boardingProgress:av.x;
 const wanted=Math.max(0,Math.min(avilesMax+12-viewWidth,cameraX-100));
 avCamera+=(wanted-avCamera)*.19;
 ctx.setTransform(density,0,0,density,0,0);
 mountains(viewWidth,Math.max(80,115-avTop),true);
 ctx.translate(-avCamera,-avTop);
 const bottom=Math.max(157,avTop+vh);
 rect(0,85,avilesMax+16,bottom-85,'#777e7b');
 rect(0,94,avilesMax+16,48,'#a6a491');
 rect(0,142,avilesMax+16,2,'#ddd0a5');
 for(let x=0;x<avilesMax;x+=24){
  rect(x,143,13,1,'#d5c88e');
  for(let y=99;y<=138;y+=8)rect(x+(y%3)*4,y,18,.45,'#7e8378');
 }
 for(let i=0;i<120;i++)rect(seed(i+86)*avilesMax,101+seed(i+66)*39,1.4,.5,'#d7ccab');
 drawAvBuildings(now);
 const step=avilesSteps.indexOf(av.step);
 const windowIds=av.vitorBoarded?[3,1]:[];
 if(step>=7&&!avBoarding?.people.some(([id])=>id===0))windowIds.push(0);
 if(step>=2&&!av.joseWalk)windowIds.push(2);
 drawBus(194,'Xixón',windowIds);
 drawBus(288,'Uvieu',[]);
 drawBus(382,'Luanco',[]);
 for(const x of [211,305,399]){avPerson(x,107,'#364b62','short');avLabel('salsa',x,89,'#e6efe9',2.7)}
 for(const [x,y,shirt,hair,width,height] of [[321,116,'#957c56','curly',1.2,.94],[365,119,'#775e7c','long',.93,1.04],[418,125,'#466a6a','grey',1.12,.85],[292,122,'#a95b54','short',.88,1.13]])avPerson(x,y,shirt,hair,0,null,width,height);
 const blonde=avilesPlaces.find(spot=>spot.id==='blonde');
 drawAvilesTraveller(blonde.x,blonde.y,.82,0);
 drawAvilesSleepingDog(340,125,now);
 const chase=avEffect?.kind==='chase'?now-avEffect.start:null;
 const riders=[];
 if(av.arrival!==null){
  const t=now-av.arrival,taxiX=365-89*Math.min(1,t/1000);
  taxi(taxiX,134,365-taxiX);
  if(t<1000)drawRaven(taxiX+17,108,.55,t,-1);
 }else{
  if(av.exitTaxi!==undefined){
   const t=Math.min(1,(now-av.exitTaxi)/850);
   taxi(276,134,89);
   [[4,av.x,av.y],[0,avFollow.x,avFollow.y],[1,266,123],[3,215,130]].forEach(([id,x,y])=>riders.push([id,251+(x-251)*t,137+(y-137)*t,1]));
  }else{
  if(av.step!=='done'){
   const hidden=chase!==null&&chase>=220&&chase<350;
   const recoil=chase>=bathroomChase.exit&&chase<bathroomChase.leave
    ?Math.pow(Math.sin((chase-bathroomChase.exit)*Math.PI/400),4)*2.5:0;
   if(!hidden)riders.push([4,av.x-recoil,av.y,av.facing]);
  }
  if(step<7)riders.push([0,avFollow.x,avFollow.y,avFollow.facing]);
  if(!av.vitorBoarded&&!avBoarding?.people.some(([id])=>id===3)){
   const vitorX=av.vitorApproach===undefined?(av.vitorBesidePilo?230:215):215+15*Math.min(1,(now-av.vitorApproach)/600);
   riders.push([1,266,123,-1],[3,vitorX,130,1]);
  }
  }


 }
 if(avBoarding){
  const elapsed=now-avBoarding.time;
  for(const [i,[id,x,y]] of avBoarding.people.entries()){
   const t=slowBoarding?boardingProgress:Math.min(1,Math.max(0,(elapsed-i*140)/790));
   if(t<1)riders.push([id,x+(211-x)*t,y+(95-y)*t,x>211?-1:1]);
  }
 }
 if(av.joseWalk)riders.push([2,av.joseWalk.x,av.joseWalk.y,-1]);
 riders.sort((a,b)=>a[2]-b[2]).forEach(([id,x,y,dir])=>{
  const moving=avBoarding?.people.some(([rider])=>rider===id)||
   (id===2?av.joseWalk?.started:id===0?avFollow.walking:id===3?av.vitorApproach!==undefined:id===4&&(avTarget||(chase!==null&&chase<bathroomChase.exit)));
  const cadence=id===2||(id===0&&slowBoarding)?busWalkCadence:74;
  figure(id,x,y,.73,dir,false,moving?Math.sin(now/cadence)*2:0);
 });
 if(av.taxiDeparture!==undefined){
  const distance=(now-av.taxiDeparture)*taxiDepartureSpeed;
  const taxiX=276-distance;
  if(taxiX+6<avCamera)delete av.taxiDeparture;
  else taxi(taxiX,134,89+distance);
 }
 if(chase!==null&&chase>=350){
  const approaching=Math.min(1,(chase-350)/(bathroomChase.exit-350));
  const leaving=chase>=bathroomChase.leave;
  const walkTime=leaving?chase-bathroomChase.leave:0;
  const swinging=chase>=bathroomChase.exit&&chase<bathroomChase.leave;
  const swing=swinging?Math.pow(Math.sin((chase-bathroomChase.exit)*Math.PI/400),4):leaving?Math.sin(walkTime/230)*.1:0;
  const walk=swinging?0:leaving?Math.sin(walkTime/230)*1.1:Math.sin(now/75)*1.5;
  avPerson(728-13*approaching+walkTime*bathroomChase.walkSpeed,110+14*approaching,
   '#875677','grey',walk,swinging?chase:null,leaving?-1:1,.94,swing);
 }
 const west=app.querySelector('.west'),east=app.querySelector('.east');
 west.style.visibility=avCamera<3||avilesBlocked()?'hidden':'visible';
 east.style.visibility=avCamera>avilesMax-viewWidth||avilesBlocked()?'hidden':'visible';
}
function tickAviles(now,elapsedFrame){
 const dt=Math.min(65,elapsedFrame);
 if(av.arrival!==null&&!av.arrivalMenu&&now-av.arrival>=1150){av.arrivalMenu=true;refreshAviles()}
 if(av.exitTaxi!==undefined&&now-av.exitTaxi>=900){
  delete av.exitTaxi;av.taxiDeparture=av.vitorApproach=now;
  playEffect('engine');refreshAviles();
 }
 if(av.vitorApproach!==undefined&&now-av.vitorApproach>=600){
  delete av.vitorApproach;av.vitorBesidePilo=true;
  avContinueLabel='OK';
  sayAviles('Vítor: Miguel y yo nos subimos al autobús.',()=>boardVitorAndMiguel(()=>{
   avContinueLabel='COMENZAR MISIÓN';
   sayAviles('',avilesBriefing);
  }));
 }
 if(avEffect?.kind==='chase'){
  const chase=now-avEffect.start;
  const escape=Math.max(0,Math.min(1,(chase-350)/(bathroomChase.exit-350)));
  av.x=728-28*escape;
  av.y=110+14*escape;
  if(chase>=bathroomChase.exit&&chase<bathroomChase.leave){
   if(av.text==='')sayAviles('Anciana: ¡Degenerado!');
   const swings=Math.floor((chase-bathroomChase.exit+200)/400);
   if(swings>avEffect.swings){avEffect.swings=swings;playEffect('slap')}
  }
  if(chase>=bathroomChase.leave){
   if(av.text!=='')sayAviles('');
   const rightEdge=avCamera+viewWidth;
   const womanX=715+(chase-bathroomChase.leave)*bathroomChase.walkSpeed;
   if(womanX>=rightEdge+10){avEffect=null;refreshAviles()}
  }
 }else if(avEffect&&now-avEffect.start>=1250){
  avEffect=null;refreshAviles();
 }
 if(avBoarding&&now-avBoarding.time>=(avBoarding.duration??1150)){
  const done=avBoarding.done;
  avBoarding=null;
  if(done){done();return}
  refreshAviles();
 }
 if(avTarget){
  const dx=avTarget.x-av.x,dy=avTarget.y-av.y,d=Math.hypot(dx,dy);
  if(d<1){
   avTarget=null;

   if(screen!=='aviles')return;
   updateAvilesAction();
  }else{
   const pace=Math.min(d,dt*.155);
   av.x+=dx*pace/d;av.y=Math.max(107,av.y+dy*pace/d);
   if(Math.abs(dx)>1)av.facing=dx<0?-1:1;
   if(now-avLast>360){avLast=now;playEffect('step')}
  }
 }
 if(av.joseWalk?.started){
  const jose=av.joseWalk;
  jose.x=Math.max(211,jose.x-dt*busWalkSpeed);
  if(jose.x<243)jose.y=95+(jose.x-211)/32*24;
  if(jose.x===211)delete av.joseWalk;
 }
 avFollow.walking=false;
 if(avilesSteps.indexOf(av.step)<7&&avSelected!=='marino'&&!(av.step==='request'&&(avAfter||avChoices))){
  const dx=av.x-avFollow.x,dy=av.y-avFollow.y,d=Math.hypot(dx,dy);
  if(d>marinoDistance+1){
   const pace=Math.min(d-marinoDistance,dt*.14);
   avFollow.x+=dx*pace/d;avFollow.y+=dy*pace/d;
   if(Math.abs(dx)>1)avFollow.facing=dx<0?-1:1;
   avFollow.walking=true;
  }
 }
 drawAviles(now);
}

// Richer station extras, retaining each actor's feet, scale and walking pose.
function drawStationPerson(x,y,shirt,hair,walk=0,talking=null,width=1,height=1,bagSwing=null){
 const ink='#29303a',variant=[...shirt+hair].reduce((n,c)=>n+c.charCodeAt(0),0),female=['long','blonde'].includes(hair),uniform=shirt==='#364b62';
 const skin=['#d7a17c','#e7ba94','#bd8867','#a66c51'][variant%4],shade=['#ae745d','#c58d70','#975f49','#80513f'][variant%4];
 const hc=hair==='grey'?'#babcb7':hair==='blonde'?'#dbb15e':hair==='curly'?'#493529':'#272831';
 ctx.save();ctx.translate(x,y);ctx.scale(width,height);
 poly([[-7,.3],[-4,-1],[5,-1],[8,.3],[5,1.8],[-5,1.8]],'#25303c55');
 if(female)poly([[-5,-34],[-4,-38],[2,-39],[5,-35],[6,-24],[-6,-24]],hc);
 for(const side of [-1,1]){
  const xx=side*2.5,step=side*walk;
  line([[xx,-13],[xx+step*.5,-7],[xx+step,-2]],ink,4.2);
  line([[xx,-12],[xx+step*.5,-7],[xx+step,-2]],female?'#3e4655':'#3e4b59',3);
  line([[xx-.5,-10],[xx+step*.5-.5,-5]],'#7c889055',.5);
  poly([[xx+step-1.6,-2.4],[xx+step+1.5,-2.4],[xx+step+2.6,-.6],[xx+step+2.2,.3],[xx+step-2,.3]],'#292b34');
  line([[xx+step-1.4,-.5],[xx+step+2,-.5]],'#998e77',.55);
 }
 poly([[-6,-25],[-3.4,-28],[3.4,-28],[6,-25],[5,-12],[-5,-12]],ink);
 poly([[-5,-24],[-3.2,-26.8],[3.2,-26.8],[5,-24],[4.3,-13],[-4.3,-13]],shirt);
 poly([[-4.8,-23],[-3.5,-24],[-3.2,-14],[-4.3,-13]],'#18293635');
 line([[-3.6,-14],[4,-14]],'#c5b49366',.5);
 rect(-1.6,-28,3.2,3.5,shade);rect(-1.3,-28,2.6,2.4,skin);
 poly([[-3.3,-26.7],[-1,-25.5],[0,-23.3],[-2.8,-24.3]],'#d6d3bf');
 poly([[3.3,-26.7],[1,-25.5],[0,-23.3],[2.8,-24.3]],'#b2b8ad');
 line([[0,-23.5],[0,-14]],'#212e3a80',.55);
 for(const yy of [-22,-19,-16])rect(.35,yy,.6,.6,'#d4c6a0');
 if(uniform||variant%3===0){rect(1.7,-23,2.6,3,'#182c3f55');line([[1.7,-22.3],[4.3,-22.3]],'#a6b0a7',.5)}
 if(uniform){poly([[-.7,-25],[.7,-25],[1,-19],[0,-17.8],[-1,-19]],'#b59d61');rect(-3.8,-22,2.5,1.4,'#e1c578')}
 if(shirt==='#e0d5ad'){poly([[-4,-25],[-1,-24],[-1,-15],[-4,-15]],'#3c4148');poly([[4,-25],[1,-24],[1,-15],[4,-15]],'#3c4148');rect(-4.3,-14,8.6,6,'#dbd6bd')}
 for(const side of [-1,1]){
  const hx=side===-1&&bagSwing!==null?-8-6*bagSwing:side*6.4;
  const hy=side===-1&&bagSwing!==null?-12-9*bagSwing:-13-side*walk;
  const elbow=[side*7.2,-18-side*walk*.4];
  line([[side*4.5,-24],elbow,[hx,hy]],ink,3.4);
  line([[side*4.5,-24],[side*6.5,-21]],shirt,2.8);
  line([[side*6.5,-21],elbow,[hx,hy]],skin,2.1);
  line([[side*6.8,-19],[side*7.3,-18]],shade,.5);
  if(side===-1&&bagSwing!==null){line([[hx-4,hy+4],[hx-2,hy],[hx+1,hy+4]],'#45362e',.9);poly([[hx-6,hy+3],[hx,hy+3],[hx+1,hy+8],[hx-6,hy+8]],'#77503d');rect(hx-5,hy+4,4,1,'#b68b62')}
  drawHand(hx,hy,skin,-side,bagSwing!==null&&side===-1,.75);
  if(side===1&&variant%2===0)line([[hx-1,hy-2],[hx+1,hy-2]],'#c9b272',.7);
 }
 // Face silhouette, ears, cheeks, brows, whites of the eyes and a clear nose.
 poly([[-4.4,-35.8],[-2.7,-37.4],[2.8,-37.4],[4.6,-35.3],[4.5,-30],[3.1,-27.2],[0,-26.4],[-3.1,-27.3],[-4.5,-30]],ink);
 poly([[-3.8,-35.3],[-2.4,-36.8],[2.5,-36.8],[4,-34.9],[3.8,-30],[2.7,-27.9],[0,-27],[-2.7,-27.8],[-3.8,-30]],skin);
 poly([[-3.8,-31.2],[-2.6,-28.4],[.6,-27.7],[2.7,-28.4],[2,-27.3],[-.2,-26.9],[-2.8,-27.6]],shade);
 rect(-4.8,-32.8,1.4,2.7,shade);rect(3.6,-32.8,1.4,2.7,skin);
 line([[-2.7,-35.7],[.4,-35.7]],'#ffe0b377',.6);
 for(const side of [-1,1]){const xx=side*2;line([[xx-.95,-33.5],[xx+.7,-33.7]],hc,.55);rect(xx-.9,-32.8,1.9,1.1,'#f3e7d4');rect(xx-.25,-32.8,.65,1.1,variant%2?'#4e6259':'#414350')}
 line([[.1,-32.5],[-.35,-30.6],[.6,-30.4]],shade,.6);
 if(talking!==null)rect(-1.2,-29.3,2.5,[.5,1,1.4][Math.floor(talking/125)%3],'#6b3e3a');
 else line([[-1.4,-29.2],[0,-28.8],[1.5,-29.3]],female?'#a75b62':'#744b43',.65);
 if(hair==='bald'){line([[-3.8,-34.7],[-3.5,-36.3],[-2.5,-36.8]],'#a39b89',1);line([[3.8,-34.7],[3.4,-36.3],[2.6,-36.8]],'#a39b89',1)}
 else if(hair==='curly')for(let i=0;i<6;i++)poly([[-4.7+i*1.6,-35.8],[-5+i*1.6,-37.7-(i%2)*.7],[-3.7+i*1.6,-38.7],[-2.4+i*1.6,-37.8],[-3+i*1.6,-35.6]],hc);
 else{poly([[-4.5,-33],[-4.8,-36.5],[-2.4,-38.4],[2.6,-38.2],[4.7,-36],[4.4,-33.5],[2.7,-35.9],[.6,-35.2],[-2.6,-35.5]],hc);line([[-2.7,-37.1],[.5,-37.5],[3,-36.6]],hair==='grey'?'#e4e0ce':hair==='blonde'?'#f7d58a':'#61534c',.65)}
 if(hair==='grey'){line([[-3.4,-33.2],[-.8,-33.2],[-.8,-31.5],[-3.4,-31.5],[-3.4,-33.2],[3.4,-33.2],[3.4,-31.5],[.8,-31.5],[.8,-33.2]],'#555c59',.45);line([[-2.8,-30.2],[-1.8,-30]],shade,.35);line([[1.8,-30],[2.8,-30.2]],shade,.35)}
 if(!female&&variant%4===0)line([[-1.8,-29.8],[0,-30.1],[1.8,-29.8]],hc,.8);
 if(uniform){poly([[-5,-36],[-4,-39],[3.6,-39],[5,-36],[6,-35.3],[-5.2,-35.3]],'#253b50');line([[-4,-36],[4.7,-36]],'#b7a16d',.65);rect(-.8,-38,1.6,1.2,'#d6bd7e')}
 ctx.restore();
}
function drawAvilesSleepingDog(x,y,time){
 const ink='#3c302c',fur='#a5734e',light='#cfaa7b',dark='#6a4838',breath=Math.sin(time/1350)*.3;
 ctx.save();ctx.translate(x,y);
 ctx.fillStyle='#28343c44';ctx.beginPath();ctx.ellipse(0,1.3,16,2.5,0,0,Math.PI*2);ctx.fill();
 // A curled tail, rounded ribcage and folded hind leg make the sleeping pose readable.
 line([[-8,-2],[-13,-3],[-15,-6],[-13,-10],[-8,-10],[-5,-7]],ink,4);
 line([[-8,-2],[-13,-3],[-14,-6],[-12,-9],[-8,-9],[-6,-7]],fur,2.4);
 poly([[-11,-2],[-12,-6+breath],[-9,-10+breath],[-3,-12+breath],[4,-11+breath],[9,-7],[10,-2],[6,.4],[-5,0]],ink);
 poly([[-10,-3],[-10.5,-6],[-8,-9+breath],[-2,-10.7+breath],[4,-9.6+breath],[8,-6],[8.5,-2.8],[5,-.5],[-5,-1]],fur);
 poly([[-7,-9],[-2,-10.4],[3,-9.5],[5,-6],[1,-4],[-4,-5]],dark);
 line([[-7,-5],[-6,-3],[-2,-2.4]],light,2.1);
 poly([[2,-2],[5,-3],[10,-2],[12,0],[10,1],[3,.7]],'#d7b78d');
 line([[7,-.5],[7,.6]],'#997451',.5);line([[9,-.4],[9,.6]],'#997451',.5);
 poly([[4,-6],[5,-10],[8,-12],[12,-11],[14,-8],[13,-4],[10,-2],[6,-3]],ink);
 poly([[5,-6],[6,-9],[8.5,-10.8],[11.5,-10],[13,-7.5],[12,-4.5],[9.5,-3.3],[6.5,-4]],fur);
 poly([[6,-10],[8,-11],[10,-8],[9,-4],[6.5,-4.5],[5.3,-7]],dark);
 line([[7,-9],[6.6,-7],[7.4,-5.7]],'#987253',.7);
 poly([[11,-6.8],[14.5,-6],[16,-4.8],[15,-2.8],[11.3,-3],[10,-4.3]],light);
 poly([[14.1,-5.4],[16,-5.1],[16.4,-4.1],[15.1,-3.6],[14,-4.4]],'#2a292c');
 line([[10,-7.1],[11,-6.7],[12,-7.1]],'#302a2d',.75);
 line([[12,-3.6],[14,-3]],'#805f48',.45);
 rect(8,-3.1,3.5,1,'#527d82');rect(10.3,-2.7,.8,1.2,'#e0c075');
 for(let i=0;i<3;i++){const age=(time/2400+i*.32)%1;ctx.save();ctx.globalAlpha=(1-age)*.55;avLabel('z',14+age*7,-15-age*9,'#e4ddbb',2.5+age*1.4);ctx.restore()}
 ctx.restore();
}
