// Escenario 6. Nine contiguous outdoor screens; original shared character art.
const anayoZones=['Casa amarilla','Casa naranja','Casa azul','Bar La Bolera','Terraza','Iglesia','Atrio','Camino','Bosque'];
let anayo,anayoTarget=null,anayoSelected=null,anayoChoices=null,anayoCamera=600,anayoBirdStart=0;
scenarios.anayo={title:s=>s.churchInside?'Anayo · Iglesia':'Anayo',time:save=>save.secondMealFinished?'13:45':save.mealFinished?'13:30':save.huntWins?'13:00':save.bowReceived?'12:45':'12:30',gameDate:'2026-07-11',
 validate:s=>Number.isFinite(s.savedAt)&&[4,5].includes(s.keyPieces)&&Number.isInteger(s.zone)&&s.zone>=0&&s.zone<9&&
  Number.isFinite(s.x)&&s.x>=8&&s.x<=192&&Number.isFinite(s.y)&&s.y>=132&&s.y<=172&&
  [-1,1].includes(s.dir)&&[0,1,2,2.5,3].includes(s.phase),
 resume:startAnayo};
scenarios.toAnayo={title:'Camino a Anayo',time:'11:20',gameDate:'2026-07-11',
 validate:s=>Number.isFinite(s.savedAt)&&s.keyPieces===4,resume:showAnayoTransition};

function anayoCloud(x,y,w=30){
 poly([[x-w*.5,y+4],[x-w*.45,y-1],[x-w*.22,y-2],[x-w*.1,y-7],[x+w*.15,y-7],[x+w*.29,y-2],[x+w*.45,y-1],[x+w*.52,y+4]],'#edf1e8');
 line([[x-w*.4,y+5],[x+w*.4,y+5]],'#d2e0dc',2);
}
function anayoSky(time=0,height=180,top=0){
 rect(0,-top,200,height+top,'#84bcdb');rect(0,-top,200,40+top*.65,'#78afd6');
 ctx.beginPath();ctx.arc(162,30-top*.35,12,0,Math.PI*2);ctx.fillStyle='#ffdc87';ctx.fill();
 for(const [i,x,y,w] of [[0,27,24,38],[1,91,47,45],[2,188,65,33]])anayoCloud(x+Math.sin(time/13000+i)*3,y-top*.35,w);
 poly([[0,114],[27,87],[47,103],[78,80],[107,107],[144,85],[173,101],[200,85],[200,height],[0,height]],'#6f9691');
 poly([[0,127],[40,102],[84,122],[127,103],[168,121],[200,110],[200,height],[0,height]],'#75935d');
}
function drawAnayoBoar(x,y,time,dir=1){
 ctx.save();ctx.translate(x,y);ctx.scale(dir,1);
 const trot=Math.sin(time/125)*2;
 for(const side of [-1,1]){
  line([[-9,-5],[-10+side*trot,1],[ -7+side*trot,2]],'#3a302a',2.4);
  line([[9,-5],[9-side*trot,1],[12-side*trot,2]],'#3a302a',2.4);
 }
 poly([[-17,-10],[-13,-18],[-3,-21],[10,-18],[15,-14],[23,-12],[24,-7],[16,-6],[10,-3],[-10,-4]],'#675043');
 poly([[5,-16],[7,-24],[12,-21],[13,-16]],'#4b3b34');
 line([[-15,-16],[-6,-20],[4,-19]],'#9c8060',1.2);
 line([[18,-7],[20,-10],[21,-7]],'#eddfbc',1);
 rect(15,-13,1.3,1.3,'#151c22');rect(22,-10,2,2,'#3b2e2b');
 line([[-15,-10],[-20,-13],[-22,-10]],'#45362e',1.1);ctx.restore();
}
function showAnayoTransition(){globalThis.musicCue?.('anayo');
 const duration=8000;
 specialScene('Jose','¡Qué fame tengo! Me comería un jabalí.',time=>{
  const field=ctx.canvas,box=field.getBoundingClientRect();
  const height=box.width?200*box.height/box.width:235,extra=Math.max(0,height-235),top=extra*.65,bottom=extra*.35;
  const pixels=Math.max(1,Math.round(height*density));if(field.height!==pixels)field.height=pixels;
  ctx.setTransform(density,0,0,density,0,0);ctx.imageSmoothingEnabled=false;
  ctx.save();ctx.scale(1,Math.min(1,height/235));ctx.translate(0,top);
  const t=still.matches?duration:Math.min(time,duration),camera=600-t*.075;
  anayoSky(t,235+bottom,top);
  const ground=x=>181+Math.sin(x/49)*16+Math.sin(x/107)*9;
  ctx.save();ctx.translate(-camera,0);
  const ridge=Array.from({length:201},(_,i)=>[i*5,ground(i*5)]);
  poly([...ridge,[1000,235+bottom],[0,235+bottom]],'#6a8a50');line(ridge,'#c7af84',10);
  for(let i=0;i<32;i++){
   const x=i*31+7;
   tree(x,ground(x)-16,true,.52+seed(i+417)*.23);
  }
  // The sign remains fixed at the destination, revealed on arrival.
  if(time>=duration){
   drawTransitionTownSign('ANAYO',6,Math.min(...[49,78,107,136,165].map(ground))-76,66,23);
  }
  for(const [i,id] of [2,1,3,4,0].entries()){
   const x=camera+49+i*29;
   drawAmandiHiker(id,x,ground(x),.76,-1,time<duration?t:0,
    id===2&&time<duration?[.3,1,.6,0][Math.floor(t/110)%4]:0);
  }
  ctx.restore();
  if(time<duration){const x=-25+time*.033;drawAnayoBoar(x,ground(camera+x)+5,time,1)}
  ctx.restore();
 },[['A ZAMPAR',()=>showAnayoIntro(0)],['GUARDAR',saveAnayoWalk]],true,'staff-trail anayo-walk',235);
 const buttons=app.querySelector('.story-buttons');buttons.hidden=true;
 app.querySelector('.speech').dataset.speaker='2';
 sceneCue={delay:duration,action:()=>{
  const copy=app.querySelector('.story-copy>p');copy.hidden=true;
  const heading=app.querySelector('h2');heading.hidden=true;
  buttons.hidden=false;sceneDraw(duration);
 }};
}
function saveAnayoWalk(){
 try{
  localStorage.setItem(saveKey,JSON.stringify([{scenario:'toAnayo',time:'11:20',gameDate:'2026-07-11',keyPieces:4,savedAt:Date.now()},...readSavedGames()]));
  app.querySelector('.save-feedback').textContent='Partida guardada.';
 }catch(error){app.querySelector('.save-feedback').textContent=saveFailureMessage(error)}
}
function drawAnayoJose(time,bar=false){
 if(bar)drawAnayoBarInterior(time);else{anayoSky(time);drawAnayoHouse(2)}
 ctx.save();ctx.translate(100,20);ctx.scale(4.3,4.3);
 drawPortraitBody(2,time,{hands:{1:[4,26],'-1':[-8,25]}});
 drawFace(2,0,people[2].skin,false,false,false,[.4,1.1,.7,0][Math.floor(time/115)%4]);
 ctx.restore();
}
function showAnayoIntro(step=0){globalThis.musicCue?.('anayo');
 specialScene('Jose',step?'Voy a preguntar en el bar a ver si hay.':'Pues ya estamos en Anayo y tengo antojo de jabalí.',
  time=>drawAnayoJose(time),[[step?'A ZAMPAR':'HABLAR',()=>step?startAnayo():showAnayoIntro(1)]],true,'anayo-portrait',180);
 app.querySelector('.speech').dataset.speaker='2';
}
function startAnayo(save){
 anayo={zone:3,x:101,y:155,dir:1,phase:0,hintUsed:false,ambrosiaTalks:0,...save};
 // Earlier saves counted the bar conversation as a cross. Only the bow unlocks it.
 anayo.barVisited=save?.barVisited===true||save?.phase===1;
 anayo.bowReceived=save?.bowReceived===true;
 anayo.huntWins=Math.max(0,Number.isInteger(save?.huntWins)?save.huntWins:0);
 anayo.carryingBoar=save?.carryingBoar===true;anayo.mealFinished=save?.mealFinished===true;
 anayo.secondMealFinished=save?.secondMealFinished===true;
 anayo.friendsFollowing=save?.friendsFollowing===true;anayo.berriesEaten=save?.berriesEaten===true;
 anayo.churchKeyCompleted=save?.churchKeyCompleted===true;
 anayo.keyCollected=save?.keyCollected===true||anayo.churchKeyCompleted;anayo.keyPieces=anayo.keyCollected?5:4;
 anayo.churchInside=save?.churchInside===true;anayo.churchZone=Math.max(0,Math.min(2,save?.churchZone??1));
 anayo.churchX=Math.max(8,Math.min(192,save?.churchX??100));anayo.churchY=save?.churchY??158;
 anayoChurchTarget=null;anayoPickupStart=null;
 anayo.phase=anayo.secondMealFinished?3:anayo.mealFinished?2.5:anayo.huntWins?2:anayo.bowReceived?1:0;
 anayo.ambrosiaTalks=Math.max(0,Math.min(3,Number.isInteger(save?.ambrosiaTalks)?save.ambrosiaTalks:0));
 if(anayo.friendsFollowing)initAnayoFollowers();
 anayoTarget=anayoSelected=anayoChoices=null;anayoCamera=anayo.zone*200;anayoBirdStart=gameNow();mountAnayo();
}
function mountAnayo(){
 screen='anayo';app.dataset.screen=screen;
 app.innerHTML='<div class="map av-map anayo-map">'+canvas(200,180,'Anayo, escenario 6')+
  '<header class="anayo-hud"><div class="hud"></div><small class="place">ANAYO<br><time>12:30</time></small><div class="anayo-tools">'+saveButton('save-game')+'<button class="hint" aria-label="Pista">?</button>'+exitButton()+'</div></header>'+
  '<button class="edge west" aria-label="Caminar a la izquierda">‹</button><button class="edge east" aria-label="Caminar a la derecha">›</button></div>'+
  '<div class="gamepanel"><p class="dialogue" aria-live="polite"></p><div class="choices"></div><div class="controls"><div class="target-actions"></div></div><button class="gold hunt-entry" hidden>A CAZAR</button><p class="save-feedback" role="status"></p></div>';
 prepareCanvas();app.querySelector('canvas').onclick=e=>anayo.churchInside?anayoChurchTap(e):anayoTap(e);
 app.querySelector('.west').onclick=()=>anayo.churchInside?moveAnayoChurch(-1):moveAnayo(-1);app.querySelector('.east').onclick=()=>anayo.churchInside?moveAnayoChurch(1):moveAnayo(1);
 app.querySelector('.leave').onclick=confirmExit;app.querySelector('.save-game').onclick=saveAnayo;
 app.querySelector('.hunt-entry').onclick=()=>anayo.churchInside?assembleAnayoKey():anayo.berriesEaten?tryAnayoDeparture():showHuntThirteenEntrance();
 app.querySelector('.hint').onclick=()=>{
  if(anayoTarget||anayoChurchTarget||anayoChoices||anayo.hintUsed)return;
  if(anayo.churchInside){anayo.hintUsed=true;anayoSay(anayo.keyCollected?'Ensambla la pieza que has recogido.':'Busca a los pies de la Virgen, en la pantalla de la izquierda.');return}
  anayo.hintUsed=true;anayoSay(anayo.berriesEaten&&!anayo.churchKeyCompleted?'Antes de ir a Miyares, queda la misión especial de la llave dentro de la iglesia.':anayo.secondMealFinished?(anayo.friendsFollowing?'Entrad por la puerta del atrio para comer los arándanos.':'Habla con tus amigos en la terraza para compartir los arándanos.'):anayo.carryingBoar?'Lleva el jabalí al Bar La Bolera para que te lo preparen.':anayo.bowReceived?'Ve al bosque, a la derecha del todo, para cazar el jabalí.':anayo.barVisited?'Pregunta a los vecinos por casa Ambrosia, la casa amarilla del fondo.':'Acércate a la puerta del Bar La Bolera, pulsa Actuar y elige ENTRAR.');
 };
 refreshAnayo();drawAnayo(gameNow());window.scrollTo(0,0);
}
function anayoTime(){return anayo.secondMealFinished?'13:45':anayo.mealFinished?'13:30':anayo.huntWins?'13:00':anayo.bowReceived?'12:45':'12:30'}
function saveAnayo(){
 if(anayoTarget||anayoChurchTarget||anayoPickupStart!==null||anayoChoices||anayo.berryStage)return;
 try{
  localStorage.setItem(saveKey,JSON.stringify([{...anayo,scenario:'anayo',time:anayoTime(),gameDate:'2026-07-11',keyPieces:anayo.keyPieces??4,savedAt:Date.now()},...readSavedGames()]));
  app.querySelector('.save-feedback').textContent='Partida guardada · '+anayoTime();
 }catch(error){app.querySelector('.save-feedback').textContent=saveFailureMessage(error)}
}
function anayoRaven(now){
 const p=((now-anayoBirdStart)/75)%280,forward=p<140;
 return {x:1460+(forward?p:280-p),y:158,dir:forward?1:-1};
}
function anayoSpots(zone=anayo.zone,now=gameNow()){
 const spot=(id,name,kind,x,y=146,height=36)=>({id,name,kind,x,y,height});
 const list=[];
 if(zone===0)list.push(spot('yellowDoor','Puerta de la casa amarilla','object',111,133,36),spot('oldYellow',anayo.barVisited?'Ambrosia':'Vecina de la casa amarilla','human',151,151));
 if(zone===1)list.push(spot('orangeDoor','Puerta de la casa naranja','object',78,133,36),spot('oldOrange','Vecina de la casa naranja','human',124,151));
 if(zone===2)list.push(spot('blueDoor','Puerta de la casa azul','object',75,133,36),spot('oldBlue','Vecino de la casa azul','human',143,148));
 if(zone===3)list.push(spot('barDoor','Puerta del Bar La Bolera','object',113,133,46));
 if(zone===4)list.push(spot('pilo','Pilo','human',27,145),spot('marino','Mariño','human',87,145),
  spot('miguel','Miguel','human',118,167),spot('vitor','Vítor','human',144,167),
  spot('cyclist1','Ciclista del maillot azul','human',170,135),spot('cyclist2','Ciclista del maillot rojo','human',190,151),
  spot('table','Mesa','object',57,140,19),spot('table2','Mesa de la terraza','object',145,111,19),
  spot('bottle','Botellas de agua','object',58,127,17),spot('bike1','Bicicleta azul','object',39,104,27),spot('bike2','Bicicleta roja','object',83,104,27));
 if(zone===5)list.push(spot('church','Puerta de la iglesia','object',161,135,58));
 if(zone===6)list.push(spot('atrium','Entrada del atrio','object',167,135,43));
 if(zone===7)list.push(spot('forestSign','Cartel AL BOSQUE','object',137,139,38));
 if(zone===8)list.push(spot('trees','Árboles','object',115,128,45));
 const bird=anayoRaven(now);
 if(Math.floor(bird.x/200)===zone)list.push(spot('crow','Cuervo','animal',bird.x-zone*200,bird.y,20));
 if(anayo.friendsFollowing){
  for(let i=list.length-1;i>=0;i--)if(['pilo','marino','miguel','vitor'].includes(list[i].id))list.splice(i,1);
  for(const f of anayo.followers??[])if(Math.floor(f.x/200)===zone)list.push(spot(f.name,f.label,'human',f.x-zone*200,f.y));
 }
 return list;
}
function anayoViewport(box){
 const scale=box.width/200,height=box.height/scale,extra=Math.max(0,height-180);
 return {scale,height,yScale:Math.min(1,height/180),top:extra*.56,bottom:extra*.44};
}
function anayoTap(event){
 if(anayo.berryStage)return;leaveAnayoBerryPose();
 if(anayoChoices||anayoTarget?.crossing)return;
 const box=event.currentTarget.getBoundingClientRect();
 const view=anayoViewport(box);
 const x=(event.clientX-box.left)/view.scale+anayoCamera-anayo.zone*200,y=(event.clientY-box.top)/view.scale/view.yScale-view.top;
 const target=anayoSpots().filter(s=>Math.abs(s.x-x)<(s.kind==='object'?17:11)&&y>=s.y-s.height&&y<=s.y+9)
  .sort((a,b)=>Math.hypot(a.x-x,(a.y-y)*.65)-Math.hypot(b.x-x,(b.y-y)*.65))[0];
 if(!target){if(y<128)return;if(x<14){moveAnayo(-1);return}if(x>186){moveAnayo(1);return}}
 anayo.enterAtriumPending=false;
 anayoSelected=target?.id??null;
 const stand=target?interactionStandPoint(target,anayoSpots(),anayo.x,8,192,140,172):{x:Math.max(8,Math.min(192,x)),y:Math.max(140,Math.min(172,y+6))};anayoTarget={x:anayo.zone*200+stand.x,y:stand.y};
 clearAnayoText();refreshAnayo();
}
function moveAnayo(dir){
 if(anayo.berryStage)return;leaveAnayoBerryPose();
 const zone=anayo.zone+dir;
 if(anayoChoices||anayoTarget?.crossing||zone<0||zone>=9)return;
 anayo.enterAtriumPending=false;
 anayo.dir=dir;anayoSelected=null;
 anayoTarget={x:zone*200+100,y:165,crossing:true};
 clearAnayoText();refreshAnayo();
}
function clearAnayoText(){renderDialogue('');app.querySelector('.save-feedback').textContent=''}
function anayoSay(text,choices=null){
 anayoChoices=choices;renderDialogue(text);
 const id=Object.entries({Jose:2,Pilo:4,'Mariño':0,'Vítor':3,Miguel:1}).find(([name])=>text.startsWith(name+':'))?.[1];
 if(id!==undefined)app.querySelector('.speech')?.setAttribute('data-speaker',id);
 refreshAnayo();
}
function refreshAnayo(){
 if(anayo.churchInside){refreshAnayoChurch();return}
 const hud=app.querySelector('.hud');hud.innerHTML=[0,1,2].map(i=>anayo.phase===2.5&&i===2?'<span class="half-cross">'+crossIcon(false)+'<span>'+crossIcon(true)+'</span></span>':crossIcon(i<Math.floor(anayo.phase))).join('');
 hud.setAttribute('aria-label',anayo.phase+' de 3 cruces iluminadas');
 app.querySelector('.place time').textContent=anayoTime();
 app.querySelector('.west').hidden=anayo.zone===0;app.querySelector('.east').hidden=anayo.zone===8;
 app.querySelector('.controls').hidden=!!anayoChoices;app.querySelector('.save-game').disabled=!!anayoTarget||!!anayo.berryStage;
 if(typeof setHintBulbs==='function')setHintBulbs(app.querySelector('.hint'),1,anayo.hintUsed?1:0);app.querySelector('.hint').disabled=!!anayoTarget||!!anayoChoices||anayo.hintUsed||!!anayo.berryStage;
 app.querySelector('.west').disabled=app.querySelector('.east').disabled=!!anayo.berryStage;
 const entry=app.querySelector('.hunt-entry');entry.textContent=anayo.berriesEaten?'A CAMINAR':'A CAZAR';
 entry.hidden=!( !anayoTarget&&!anayoChoices&&(anayo.berriesEaten&&anayo.zone===6||!anayo.secondMealFinished&&anayo.bowReceived&&!anayo.carryingBoar&&anayo.zone===8));
 const choices=app.querySelector('.choices');choices.replaceChildren();
 for(const [label,action] of anayoChoices??[]){const b=document.createElement('button');b.textContent=label;b.onclick=action;choices.append(b)}
 updateAnayoActions();
}
function updateAnayoActions(){
 if(anayo.churchInside){updateAnayoChurchActions();return}
 const spot=!anayoTarget&&!anayoChoices?(anayoSpots().find(s=>s.id===anayoSelected&&Math.hypot(s.x-anayo.x,s.y-anayo.y)<65)??nearbyMapSpot(anayoSpots(),anayo.x,anayo.y)):null;
 if(spot)anayo.dir=Math.sign(spot.x-anayo.x)||anayo.dir;actionPanel(spot,spot?.kind,interactAnayo);
}
function tickAnayo(now,elapsed){
 if(anayo.churchInside){tickAnayoChurch(now,elapsed);return}
 if(anayo.berryStage){tickAnayoMapBerries(now,elapsed);return}
 if(anayo.berriesInAtrium){anayoCamera=1200;drawAnayo(now);return}
 const dt=Math.max(0,Math.min(250,elapsed));
 if(anayoTarget&&!anayoChoices){
  const world=anayo.zone*200+anayo.x,dx=anayoTarget.x-world,dy=anayoTarget.y-anayo.y,d=Math.hypot(dx,dy),step=Math.min(d,dt*.115);
  if(d<1){anayoTarget=null;refreshAnayo()}
  else{
   const next=world+dx*step/d,previousZone=anayo.zone;anayo.zone=Math.max(0,Math.min(8,Math.floor(next/200)));anayo.x=next-anayo.zone*200;anayo.y+=dy*step/d;
   if(Math.abs(dx)>1)anayo.dir=Math.sign(dx);
   if(now-lastFootstep>350){playEffect('step');lastFootstep=now}
   if(previousZone!==anayo.zone)refreshAnayo();
  }
 }
 const target=Math.max(0,Math.min(1600,anayo.zone*200+anayo.x-100));
 anayoCamera+=(target-anayoCamera)*(1-Math.exp(-dt/145));
 tickAnayoFollowers(now,dt);if(screen!=='anayo')return;updateAnayoActions();drawAnayo(now);
}
function interactAnayo(spot,verb){
 if(anayoTarget||anayoChoices)return;
 playEffect(spot.id==='crow'?'crow':'tap');
 const details={
  barDoor:'La puerta está abierta. Sobre el toldo se lee Bar La Bolera.',blueDoor:'Una puerta de madera en la fachada azul.',orangeDoor:'La puerta de la casa naranja está cerrada.',yellowDoor:'La casa amarilla tiene tres plantas y una puerta de madera.',
  oldBlue:'Un señor con boina descansa en el banco, apoyado en su bastón.',oldOrange:'Una vecina barre con calma junto a la puerta.',oldYellow:'Una vecina está sentada en una silla al fresco.',
  pilo:'Pilo descansa sentado y bebe agua.',marino:'Mariño está sentado al otro lado de la mesa, bebiendo agua.',miguel:'Miguel charla con los ciclistas.',vitor:'Vítor conversa con los ciclistas mientras descansa.',
  cyclist1:'Un ciclista con maillot azul y casco.',cyclist2:'Un ciclista con maillot rojo y casco.',bike1:'Una bicicleta de montaña azul, con cuadro de acero y frenos de zapata.',bike2:'Una bicicleta roja con horquilla rígida y cambios de los noventa.',
  table:'Una mesa entre Pilo y Mariño, con botellas de agua encima.',table2:'La segunda mesa de la terraza está libre.',bottle:'Las botellas de agua están sobre la mesa de tus amigos.',
  church:'La iglesia tiene tejados de teja y una torre con campana y arco de paso.',atrium:'El atrio está cubierto por un tejado de teja, con postes de madera y un murete amarillo.',forestSign:'El cartel señala el camino: AL BOSQUE.',trees:'Un bosque frondoso de árboles altos y sombra fresca.',crow:'El cuervo camina entre el camino y el bosque.'};
 if(verb==='Examinar'){anayoSay(details[spot.id]??'Jose observa con atención.');return}
 if(verb==='Hablar'){
  if(anayo.secondMealFinished&&['pilo','marino','miguel','vitor'].includes(spot.id)){inviteAnayoFriends(spot.id);return}
  if(anayo.huntWins){anayoSay(anayoHuntConversation(spot.id));return}
  if(anayo.barVisited&&!anayo.bowReceived&&['oldBlue','oldOrange','oldYellow'].includes(spot.id)){
   if(spot.id==='oldYellow'){talkToAmbrosia();return}
   anayoSay('Jose: ¿Dónde queda casa Ambrosia?',[['HABLAR',()=>anayoSay((spot.id==='oldBlue'?'Vecino':'Vecina')+': La casa del fondo, la amarilla.')]]);return;
  }
  if(anayo.bowReceived&&['pilo','marino','miguel','vitor'].includes(spot.id)){
   anayoSay('Jose: Esperadme aquí, que voy a cazar un jabalí.');return;
  }
  const lines={oldBlue:'Vecino: Hoy aprieta el sol. Pero no te fíes: aquí la nube llega sin pedir permiso.',oldOrange:'Vecina: Como no llueva pronto, voy a barrer más polvo que hojas.',oldYellow:'Vecina: Esta mañana estaba fresco, pero ahora se está de gloria a la sombra.',
   pilo:'Pilo: Déjame en paz un momentín, Jose, que estamos descansando.',marino:'Mariño: Déjanos descansar un poco, Jose. Ahora mismo solo quiero agua y esta silla.',
   miguel:'Miguel: Déjanos en paz, Jose, que estamos descansando y hablando de bicis.',vitor:'Vítor: Déjanos descansar, ho. Ahora estamos con los ciclistas.',
   cyclist1:'Ciclista: Las bicis de los noventa sí que tenían mérito: cuadro de acero, horquilla rígida y a tirar de piernas.',
   cyclist2:'Ciclista: Yo todavía guardo una de los noventa con cambios de siete coronas. Pesa lo suyo, pero sigue subiendo puertos.',
   crow:'Cuervo: ¡Cra! ¿Tienes otro Huesitos? · Jose lo ignora. Ahora solo piensa en el jabalí.'};
  anayoSay(lines[spot.id]??'Jose: Ahora mismo solo puedo pensar en comer.');return;
 }
 if(spot.id==='barDoor'){
  if(anayo.carryingBoar){anayoSay('',[['ENTRAR',showAnayoCooking],['VOLVER',()=>anayoSay('')]]);return}
  if(anayo.secondMealFinished){anayoSay('Jose: Ya comí. Ahora toca compartir los arándanos con los amigos.');return}
  if(anayo.bowReceived){anayoSay('Jose: No puedo entrar ahora al bar. Tengo que cazar un jabalí.');return}
  anayoSay('',[['ENTRAR',()=>showAnayoPepe(0)],['VOLVER',()=>anayoSay('')]]);return;
 }
 if(spot.id==='atrium'&&anayo.secondMealFinished){requestAnayoAtrium();return}
 if(spot.id==='church'){anayoSay('',[['ENTRAR',showAnayoChurchInterior],['VOLVER',()=>anayoSay('')]]);return}
 if(spot.id==='crow'){anayoSay('Jose: No tengo Huesitos. Bastante fame tengo yo.');return}
 const actions={blueDoor:'Jose llama a la puerta. Nadie abre.',orangeDoor:'Jose llama a la puerta, pero no obtiene respuesta.',yellowDoor:'Jose llama a la puerta. La vecina sigue descansando fuera.',
  bike1:'Jose: Las bicis son de los ciclistas. Yo lo que necesito es comida.',bike2:'Jose: Mejor no tocar una bici ajena.',
  table:'Jose: Me sentaré cuando encuentre algo para comer.',table2:'Jose: Primero voy a buscar el jabalí.',bottle:'Jose: Agua ya tengo. Lo que tengo es fame.',
  church:'Jose: Primero voy a buscar algo para comer.',atrium:'Jose mira el atrio desde la entrada. No hay nadie comiendo jabalí.',
  forestSign:anayo.bowReceived?'Jose: Por aquí se va al bosque. Voy a buscar ese jabalí.':'Jose: Antes de meterme en el bosque, voy a resolver lo de la comida.',trees:anayo.bowReceived?'Jose: Ya estoy en el bosque. Es hora de cazar.':'Jose: Con esta fame, no estoy pa ponerme a explorar el bosque.'};
 anayoSay(actions[spot.id]??'Jose: Primero tengo que comer.');
}
function talkToAmbrosia(){
 const next=Math.min(3,anayo.ambrosiaTalks+1);
 const jose=['¿Es usted Ambrosia? En el bar me dijeron que podía tener jabalí.','Pero necesito comer jabalí. ¿Seguro que no tiene nada?','Necesito comer jabalí, Ambrosia. ¡Tengo muchísima fame!'][next-1];
 const reply=['Ayer salí de caza, pero no encontré nada.','Ya te dije que no encontré nada. ¡No tengo jabalí!','Si tantas ganas tienes de jabalí, cázalo tú mismo.'][next-1];
 anayoSay('Jose: '+jose,[['HABLAR',()=>{
  if(next===3)anayo.ambrosiaAngry=true;
  anayoSay('Ambrosia: '+reply,[[next===3?'COGER EL ARCO':'VOLVER',()=>{
   anayo.ambrosiaTalks=next;
   if(next===3)receiveAmbrosiaBow();else anayoSay('');
  }]]);
 }]]);
}
function receiveAmbrosiaBow(){
 Object.assign(anayo,{barVisited:true,bowReceived:true,ambrosiaTalks:3,phase:1,hintUsed:false,zone:0,x:124,y:161,dir:1});
 anayoTarget=anayoSelected=anayoChoices=null;anayoCamera=0;playEffect('success');mountAnayo();
}
function drawAnayoJoseHiker(x,y,scale,dir,walk=0,hands=null){
 if(anayo.carryingBoar){ctx.save();ctx.translate(x,y-38*scale);ctx.scale(scale*dir*1.1,scale*1.1);drawAnayoBoar(-2,0,0,-1);ctx.restore()}
 figure(2,x,y,scale,dir,false,walk,{plain:true,noPack:true,hands:{...(anayo.carryingBoar?{'-1':[-13,-39]}:{}),...hands},gripSides:anayo.bowReceived&&!anayo.secondMealFinished&&!anayo.carryingBoar?[1]:[]});
 if(anayo.carryingBoar)return;
 if(!anayo.bowReceived||anayo.secondMealFinished)return;
 const handX=x+(people[2].width/2+2-walk*1.35)*scale*dir;
 const handY=y+(-Math.round(people[2].height/4)+28)*scale;
 ctx.save();ctx.translate(handX,handY);ctx.scale(scale*dir,scale);
 line([[-8,-23],[-3,-18],[0,-9],[1,0],[0,9],[-3,18],[-8,23]],'#493427',2.4);
 line([[-8,-23],[-3,-18],[0,-9],[1,0],[0,9],[-3,18],[-8,23]],'#bd8d50',1.25);
 line([[-8,-23],[-8,23]],'#e5d6b3',.65);line([[0,-3],[0,3]],'#5e4430',2.5);
 drawHand(.5,0,people[2].skin,-1,true);ctx.restore();
}
function showHuntThirteenEntrance(){globalThis.musicCue?.('hunt');
 if(!anayo.bowReceived||anayo.secondMealFinished||anayo.carryingBoar||anayo.zone!==8||anayoTarget)return;
 showHuntThirteenIntro(0);
}
function drawAnayoBarInterior(time){
 rect(0,0,200,180,'#c4b79b');rect(0,106,200,74,'#87674e');
 for(let row=0;row<3;row++){
  rect(12,21+row*24,176,3,'#594333');
  for(let i=0;i<12;i++){const x=17+i*14;rect(x,10+row*24,5,11,['#426447','#8d5543','#d8c590'][i%3]);rect(x+1,7+row*24,3,4,'#405644')}
 }
 rect(0,124,200,30,'#694633');rect(0,122,200,4,'#b68b5f');
 avLabel('BAR LA BOLERA',100,96,'#473a30',8);
}
function drawAnayoPepe(time){
 drawAnayoBarInterior(time);
 ctx.save();ctx.translate(100,26);ctx.scale(3.2,3.2);
 ctx.save();ctx.scale(.82,1);
 drawPortraitBody(-1,time,{noLegs:true},'#648074','#d7a17c');
 rect(-5,21,10,9,'#e1d7bc');line([[-4.5,20],[4.5,20]],'#b7ac95',.7);line([[-4,16],[-3,22],[3,22],[4,16]],'#f0e5cf',1);rect(-2.8,24,5.6,3.8,'#c7bda5');line([[-2.8,24],[2.8,24]],'#f6ebd4',.5);line([[-4,22],[-4,29]],'#b9ab90',.45);ctx.restore();
 ctx.save();
 drawFace(-1,0,'#d7a17c',true,false,false,[.4,1.1,.7,0][Math.floor(time/115)%4]);
 poly([[-6.3,3],[-6,-1],[-4.3,-4.5],[3.6,-4.5],[5.7,-1],[6,3]],'#a53536');
 rect(-6.3,1,12.6,3,'#c24b45');
 for(let x=-5;x<=5;x+=1.5)line([[x,1.4],[x,3.6]],'#e07161',.45);
 for(let x=-4;x<=4;x+=2)line([[x,-2.7],[x-.4,0]],'#ce5750',.5);
 poly([[-2.8,8.5],[0,8],[2.8,8.5],[2.3,9.3],[0,8.9],[-2.4,9.3]],'#3c302c');
 ctx.restore();ctx.restore();
}
function showAnayoPepe(step){globalThis.musicCue?.('bar');
 const texts=['Buenas tardes, qué le pongo?','Lo siento, el último se lo comieron unos madrileños hace un ratín.','Pero puedes preguntar en casa Ambrosia, que ayer tuvo cazando a ver si le queda algo.'];
 specialScene('Pepe',texts[step],drawAnayoPepe,
  [[step===2?'GRACIAS':'HABLAR',()=>step===0?showAnayoOrder():step===1?showAnayoPepe(2):finishAnayoMission()]],true,'anayo-portrait',180);
 app.querySelector('.story-copy>p').className='speech';
}
function showAnayoOrder(){globalThis.musicCue?.('bar');
 specialScene('Jose','',drawAnayoPepe,[
  ['Quería un jabalí entero pa comer.',()=>showAnayoPepe(1)],
  ['¿Qué cobertura tienen aquí los walkie-talkies?',()=>showAnayoWrongOrder('Pepe: De walkie-talkies no entiendo, pero desde la barra se oye todo el pueblo. ¿Qué quieres comer?')],
  ['¿A qué hora pasa el autobús?',()=>showAnayoWrongOrder('Pepe: Eso tendrás que preguntarlo en la parada. ¿Qué te pongo?')]
 ],true,'anayo-portrait',180);
 app.querySelector('canvas').setAttribute('aria-label','Pepe, camarero del Bar La Bolera');
}
function showAnayoWrongOrder(text){globalThis.musicCue?.('bar');
 specialScene('Pepe',text.replace('Pepe: ',''),drawAnayoPepe,[['HABLAR',showAnayoOrder]],true,'anayo-portrait',180);
 app.querySelector('.story-copy>p').className='speech';
}
function finishAnayoMission(){
 anayo.barVisited=true;anayo.phase=anayo.bowReceived?1:0;anayo.zone=3;anayo.x=113;anayo.y=155;anayo.dir=1;
 anayoTarget=anayoSelected=anayoChoices=null;anayoCamera=600;playEffect('success');mountAnayo();
}

// Architecture adapted from the three supplied photographs, in the game's art style.
function anayoStone(x,y,w,h){
 rect(x,y,w,h,'#8e938a');
 for(let row=0;row<h;row+=6)for(let col=-5;col<w;col+=10){
  const xx=Math.max(x,x+col+(row%12?5:0)),ww=Math.min(9,x+w-xx);
  if(ww>0){rect(xx,y+row,ww,5,(row+col)%3?'#a4a79a':'#777f78');rect(xx,y+row,ww,.6,'#c0bdac')}
 }
}
function anayoWindow(x,y,w=21,h=22){
 rect(x-2,y-2,w+4,h+4,'#c9c6af');rect(x,y,w,h,'#3d5460');
 rect(x+w/2,y,1,h,'#252e32');rect(x,y+h-3,w,2,'#a4b9b7');
 line([[x+2,y+2],[x+5,y+2],[x+2,y+6]],'#c5e1da',.7);
 rect(x-3,y+h+1,w+6,3,'#a57154');
 for(const dx of [2,w-5]){rect(x+dx,y+h-2,5,3,'#b16f50');rect(x+dx+1,y+h-5,3,3,'#698154')}
}
function anayoDoor(x,y,w=20,h=36){
 rect(x-2,y-h-2,w+4,h+2,'#c1baa4');rect(x,y-h,w,h,'#443a31');
 rect(x+2,y-h+2,w-4,h-4,'#66513e');line([[x+w/2,y-h+4],[x+w/2,y-3]],'#3c322b',.8);
 rect(x+w-4,y-h*.45,1.5,2,'#dab77a');rect(x-3,y,w+6,2,'#b1aa97');
}
function drawAnayoHouse(zone){
 const floors=[3,1,2][zone],wall=['#dcc071','#d89669','#779da9'][zone],top=132-floors*29;
 rect(15,top,170,132-top,wall);anayoStone(15,122,170,12);brecenaRoof(14,top-16,172,18);
 for(let f=0;f<floors;f++)for(const x of [36,93,150])if(f!==floors-1||x!==93)anayoWindow(x,top+7+f*28,17,17);
 anayoDoor(zone===0?101:zone===1?68:65,133,20,33);
 if(zone===2){
  rect(117,129,57,3,'#695642');rect(117,118,57,3,'#816c4c');
  for(const x of [120,170])rect(x,129,2,12,'#423a30');
 }
}
function drawAnayoBar(){
 rect(0,39,200,94,'#b7bfc0');brecenaRoof(-2,20,203,22);
 anayoStone(0,115,200,19);anayoStone(190,40,10,94);
 for(const x of [31,83,145])anayoWindow(x,52,21,24);
 // Small tiled porch to the left, satellite dishes, dark branded awning.
 rect(4,93,58,39,'#d0cbc0');anayoStone(5,93,7,40);brecenaRoof(2,77,64,16);
 rect(18,103,34,19,'#deded0');rect(16,123,40,3,'#71634f');
 for(const x of [57,69]){ctx.beginPath();ctx.ellipse(x,75,5,7,-.3,0,Math.PI*2);ctx.fillStyle='#e2e5df';ctx.fill();line([[x,79],[x+4,87]],'#707872',1)}
 rect(74,84,108,14,'#41494b');line([[73,84],[183,82]],'#b8b2a1',2);
 avLabel('BAR LA BOLERA',128,94,'#f1e7d0',8);
 anayoStone(100,99,27,35);anayoDoor(103,133,20,34);
 rect(142,103,36,26,'#d0d4cb');for(let y=105;y<128;y+=2)rect(144,y,32,.5,'#adb5b1');
 rect(157,111,6,18,'#698251');
 ctx.beginPath();ctx.ellipse(177,64,8,11,0,0,Math.PI*2);ctx.fillStyle='#43745e';ctx.fill();
 line([[174,55],[174,72]],'#e5ddbd',1);avLabel('LA BOLERA',177,67,'#fff0cc',2.9);
}
function drawAnayoChurch(atrium=false){
 if(atrium){
  // One church and one tower: the nave continues into the adjoining atrium.
  rect(0,76,176,57,'#e1d5b3');brecenaRoof(-3,62,179,16);
  for(const x of [31,139]){
   rect(x,77,11,23,'#b69c6d');ctx.beginPath();ctx.arc(x+5.5,77,5.5,Math.PI,0);ctx.fillStyle='#b69c6d';ctx.fill();
   rect(x+2,79,7,20,'#4e4b40');
  }
  rect(0,109,173,24,'#686352');brecenaRoof(-4,93,179,16);
  for(const x of [16,54,94,133,173])rect(x,112,2,21,'#514b3d');
  rect(0,132,151,12,'#c5ad70');anayoStone(0,143,151,3);
  rect(151,128,28,18,'#494d45');for(let x=153;x<179;x+=4)line([[x,129],[x,145]],'#a7a78e',.7);
  rect(178,105,13,39,'#d5c9a6');brecenaRoof(176,93,16,13);
  rect(181,115,7,13,'#494d45');
  return;
 }
 rect(4,76,143,57,'#dfd2ad');brecenaRoof(1,62,150,16);
 rect(1,106,145,27,'#c8bd9d');brecenaRoof(-3,93,153,16);
 rect(5,133,136,4,'#9b8b6a');
 rect(144,39,39,96,'#dfd0a2');rect(143,37,5,98,'#b69d68');rect(180,37,5,98,'#c2a257');
 poly([[142,38],[145,26],[153,15],[163,10],[173,18],[181,29],[185,38]],'#534b45');
 line([[163,3],[163,13]],'#504337',1);line([[160,6],[166,6]],'#504337',1);
 rect(157,58,14,20,'#423e37');ctx.beginPath();ctx.arc(164,58,7,Math.PI,0);ctx.fillStyle='#423e37';ctx.fill();
 poly([[160,61],[160,67],[157,70],[171,70],[168,67],[168,61]],'#a29b7b');rect(163,70,2,3,'#665c48');
 rect(153,115,23,22,'#78957c');ctx.beginPath();ctx.arc(164.5,115,11.5,Math.PI,0);ctx.fillStyle='#758b76';ctx.fill();
 anayoStone(144,127,8,14);anayoStone(177,127,8,14);
 line([[17,130],[123,130]],'#687174',3);for(const x of [24,57,90,121])rect(x,130,2,6,'#d1d1b8');
}
function anayoBike(x,y,color){
 for(const dx of [-13,13]){ctx.beginPath();ctx.arc(x+dx,y,10,0,Math.PI*2);ctx.strokeStyle='#303c43';ctx.lineWidth=1.5;ctx.stroke();
  line([[x+dx-7,y],[x+dx+7,y]],'#b8c5c0',.6);line([[x+dx,y-8],[x+dx,y+8]],'#b8c5c0',.6)}
 line([[x-13,y],[x-3,y-14],[x+2,y],[x-13,y],[x+12,y-14],[x+13,y],[x-3,y-14]],color,1.6);
 line([[x+12,y-14],[x+9,y-20],[x+15,y-20]],'#40464a',1.2);line([[x-5,y-15],[x+1,y-15]],'#30363b',2);
}
function anayoChair(x,y,dir=1){
 rect(x-8,y-7,16,2,'#657274');line([[x-dir*7,y-21],[x-dir*7,y+6]],'#526368',1.5);
 line([[x-6,y-6],[x-6,y+7]],'#526368',1.2);line([[x+6,y-6],[x+6,y+7]],'#526368',1.2);
}
function anayoTable(x,y,w=39){
 line([[x-w*.36,y],[x-w*.4,y+15]],'#606d6b',1.4);line([[x+w*.36,y],[x+w*.4,y+15]],'#606d6b',1.4);
 rect(x-w/2,y-2,w,4,'#d3d4be');line([[x-w/2,y-2],[x+w/2,y-2]],'#f1e8ce',1);
}
function drawAnayoTerrace(now){
 anayoBike(39,102,'#528fa3');anayoBike(83,103,'#b85c50');
 anayoChair(127,114,-1);anayoChair(165,114);anayoTable(145,111,37);
 for(const [id,x,dir] of (anayo.friendsFollowing?[]:[[4,27,1],[0,87,-1]])){
  anayoChair(x,146,dir);
  drawAnayoSeatedFriend(id,x,139,dir,now);
 }
 anayoTable(57,136,45);
 for(const [i,x] of [50,62].entries()){
  rect(x,126,4,9,'#a9d0d4');rect(x+1,123,2,3,'#4b7f9a');rect(x+.6,128,2,4,'#d5e9dd');
  if(Math.sin(now/2200+i)>0)line([[x+1,124],[x+2,124]],'#e1f5ed',.5);
 }
 if(!anayo.friendsFollowing){figure(1,118,167,.73,1,false,0,{plain:true,noPack:true,mouth:Math.sin(now/300)>0?.5:0});
 figure(3,144,167,.73,1,false,0,{plain:true,noPack:true,mouth:Math.sin(now/300)<0?.5:0})}
 for(const [i,x,y,color] of [[0,170,135,'#4b94b1'],[1,190,151,'#b95d57']])drawAnayoLocal(x,y,'hiker',now,color,i);

}
function drawAnayoSeatedFriend(id,x,seat,dir,now){
 const p=people[id],scale=.72,sip=still.matches?0:Math.max(0,Math.sin(now/850+id));
 ctx.save();ctx.translate(x,seat-30*scale);ctx.scale(scale*dir,scale);
 // Thighs rest on the seat, knees turn under the table, feet reach the paving.
 for(const [hip,knee,depth] of [[-3,8,0],[3,13,1]]){
  const joints=[[hip,30],[knee,32+depth],[knee,45+depth]];
  line(joints,'#252b30',5.5);line(joints,p.pants,4);
  rect(knee-1,44+depth,7,3,'#493b30');line([[knee-1,47+depth],[knee+6,47+depth]],'#252b30',.8);
 }
 const hand=[10-sip*4,23-sip*13];
 portraitLowerBodyReady=true;drawPortraitBody(id,now,{side:1,hand,grip:true});
 drawFace(id,0,p.skin,true);
 rect(hand[0]-1.5,hand[1]-9,4,9,'#a9d0d4');rect(hand[0]-.6,hand[1]-11,2.2,2,'#4b7f9a');
 rect(hand[0]-.7,hand[1]-6,2.2,3.8,'#d7e8df');drawHand(hand[0]+1,hand[1]-.5,p.skin,-1,true,.9);
 ctx.restore();
}
function drawAnayoOld(zone,now){
 const x=zone===0?151:zone===1?124:143,y=zone===2?148:151;
 if(zone===1){
  drawAnayoLocal(x,y,'elder',now,'#836d84');
  const sway=Math.sin(now/650)*3;
  line([[x+5,y-17],[x+14+sway,y+1]],'#9e7d4e',1.3);
  poly([[x+10+sway,y-2],[x+18+sway,y-2],[x+21+sway,y+3],[x+8+sway,y+3]],'#c0a472');
 }else drawAnayoSeatedElder(x,y,zone===2);
}
function drawAnayoLocalFace(kind,angry=false){
 drawFace(-1,0,'#d7a17c',true,false,false,.2);
 const hair=kind==='hiker'?'#514139':'#d3d0c4';
 poly([[-6,3],[-6,-1],[-3,-4],[3,-4],[6,-1],[6,3],[4,1],[2,-1],[-3,0],[-4,3]],hair);
 line([[-4,-2],[-1,-3],[3,-2]],kind==='hiker'?'#766251':'#efead9',.7);
 if(kind==='woman'){poly([[-6,1],[-7,6],[-5,8],[-4,3]],hair);poly([[5,1],[7,4],[6,8],[4,7]],hair);rect(-6,8,1,1.4,'#e7c56e');rect(5,8,1,1.4,'#e7c56e')}
 if(kind==='man')poly([[-7,1],[-6,-2],[-2,-4],[4,-3],[6,0],[7,2],[-7,2]],'#3c4742');
 if(kind!=='hiker'){
  line([[-4,5],[-1,5]],'#796354',.45);line([[2,5],[4,5]],'#796354',.45);
  line([[-4,9],[-3,10]],'#b98163',.45);line([[3,9],[4,10]],'#b98163',.45);
 }
 if(angry){line([[-4,5],[-1,6]],'#51423c',.7);line([[1,6],[4,5]],'#51423c',.7);line([[-2,11],[0,10],[2,11]],'#874d43',.65)}
}
function drawAnayoLocal(x,y,kind,now,shirt,variant=0){
 ctx.save();ctx.translate(x,y-38);ctx.scale(.8,.8);
 ctx.save();ctx.globalAlpha=.22;ctx.fillStyle='#192e2a';ctx.beginPath();ctx.ellipse(0,47,10,2,0,0,Math.PI*2);ctx.fill();ctx.restore();
 drawPortraitBody(-1,now,{side:1,hand:[8,25]},shirt,'#d7a17c');
 line([[-4,16],[-3,29]],'#ffffff33',.8);line([[3,16],[4,28]],'#20384266',.8);
 rect(-3,19,5,4,'#ffffff22');line([[-3,19],[2,19]],'#d9dcc1',.5);
 if(kind==='hiker'){
  line([[-5,15],[-4,28]],'#c4b786',1.8);line([[5,15],[4,28]],'#c4b786',1.8);
  rect(-4,29,8,1.3,'#5b4b37');rect(-.8,29,1.8,1.3,'#c9b57e');
  line([[8,25],[11,47]],'#795d3d',1.3);rect(10.3,44,1.5,3,'#303b3d');
 }
 drawAnayoLocalFace(kind==='hiker'?'hiker':'woman');
 if(kind==='hiker'){
  poly([[-7,0],[-5,-4],[4,-4],[6,0]],variant?'#d1b27b':'#cbd7d1');
  line([[-8,1],[8,1]],variant?'#8f7651':'#788f8b',1.7);
  line([[-4,-3],[3,-3]],'#f0e9ce',.65);
 }
 ctx.restore();
}
function drawAnayoSeatedElder(x,y,man){
 if(!man)anayoChair(x,y+1);
 const shirt=man?'#6a7c74':'#7c7984',skin='#d7a17c';
 ctx.save();ctx.translate(x,y-35);
 for(const side of [-1,1]){
  line([[side*3,24],[side*8,26],[side*8,35]],'#242d34',4.4);
  line([[side*3,24],[side*8,26],[side*8,35]],man?'#545f62':'#4b505c',2.8);
  rect(side*8-2,34,6,2.5,'#34302d');line([[side*8-2,36],[side*8+4,36]],'#b29a76',.6);
 }
 drawPortraitBody(-1,0,{noLegs:true,side:1,hand:[7,24]},shirt,skin);
 if(!man){poly([[-5,14],[0,17],[5,14],[4,20],[-4,20]],'#c5b7cd');line([[-4,16],[0,19],[4,16]],'#e4d8df',.7)}
 drawAnayoLocalFace(man?'man':'woman',!man&&anayo.ambrosiaAngry);
 ctx.restore();

 if(man)line([[x+7,y-16],[x+12,y-17],[x+13,y+2]],'#78573c',1.8);
}
function drawAnayoPanorama(now,top,bottom){
 rect(0,-top,200,180+top+bottom,'#84bcdb');rect(0,-top,200,40+top*.65,'#78afd6');
 for(let i=-1;i<8;i++){
  const world=i*100+33,x=world-anayoCamera*.2;
  anayoCloud(x,24+(i%3)*16-top*.35,34+(i%2)*8);
 }
 const sun=762-anayoCamera;
 if(sun>-12&&sun<212){ctx.beginPath();ctx.arc(sun,30-top*.35,12,0,Math.PI*2);ctx.fillStyle='#ffdc87';ctx.fill()}
 for(const [base,amp,color] of [[109,18,'#6f9691'],[123,10,'#75935d']]){
  const points=Array.from({length:42},(_,i)=>{
   const x=i*5,world=x+anayoCamera*.24;
   return [x,base+Math.sin(world/39)*amp+Math.sin(world/71)*amp*.3];
  });poly([...points,[205,180+bottom],[0,180+bottom]],color);
 }
 for(let x=0;x<200;x+=2){
  const blend=Math.max(0,Math.min(1,(x+anayoCamera-1110)/300));
  const from=[194,185,162],to=[105,139,80],c=from.map((v,i)=>Math.round(v+(to[i]-v)*blend));
  rect(x,130,2,50+bottom,'rgb('+c.join(',')+')');
 }
 const road=x=>153+Math.sin(x/79)*4;
 line(Array.from({length:43},(_,i)=>[i*5,road(i*5+anayoCamera)]),'#c7b18b',13);
 for(let i=Math.floor(anayoCamera/17);i<(anayoCamera+200)/17;i++){
  const x=i*17+seed(i+215)*10-anayoCamera,y=164+seed(i+41)*(15+bottom);
  rect(x,y,1.3,.7,i%2?'#a1a777':'#c3ba91');
 }
 ctx.save();ctx.translate(-anayoCamera,0);
 const trees=[];
 for(let i=0;i<18;i++)trees.push([1405+i*23,120+seed(i+93)*12,.63+seed(i+53)*.28]);
 for(let i=0;i<11;i++)trees.push([1607+i*18,111+seed(i+173)*17,.65+seed(i+153)*.34]);
 for(const [x,y,size] of trees)if(x>anayoCamera-45&&x<anayoCamera+245)tree(x,y,true,size);
 ctx.restore();
}
function drawAnayoZone(zone,now,top=0,bottom=0){
 if(zone<3){drawAnayoHouse(zone);drawAnayoOld(zone,now)}
 else if(zone===3)drawAnayoBar();
 else if(zone===4){
  rect(0,95,200,36,'#aab18d');line([[0,95],[200,95]],'#5e6f4f',2);
  for(let x=0;x<200;x+=28)rect(x,95,2,29,'#7c775d');
  for(let y=133;y<180+bottom;y+=9)line([[0,y],[200,y]],'#aa9d82',.6);
  for(let x=0;x<200;x+=15)line([[x,131],[x+13,180+bottom]],'#aa9d82',.6);
  drawAnayoTerrace(now);
 }else if(zone===5)drawAnayoChurch();
 else if(zone===6)drawAnayoChurch(true);
 else if(zone===7){
  rect(136,107,3,36,'#795b3e');
  poly([[108,106],[159,106],[171,113],[159,120],[108,120]],'#45634f');
  avLabel('AL BOSQUE',136,115.5,'#fff0cf',6.3);
  line([[160,109],[165,113],[160,117]],'#fff0cf',1.1);

 }
}
function drawAnayo(now){
 if(anayo.churchInside){drawAnayoChurchMap(now);return}
 const field=ctx.canvas,box=field.getBoundingClientRect();
 if(!box.width||!box.height)return;
 const {height,yScale,top,bottom}=anayoViewport(box);
 const pixels=Math.max(1,Math.round(height*density));if(field.height!==pixels)field.height=pixels;
 ctx.setTransform(density,0,0,density,0,0);ctx.imageSmoothingEnabled=false;
 ctx.save();ctx.scale(1,yScale);ctx.translate(0,top);
 drawAnayoPanorama(now,top,bottom);ctx.translate(-anayoCamera,0);
 for(let zone=Math.floor(anayoCamera/200);zone<=Math.min(8,Math.floor((anayoCamera+200)/200));zone++){
  ctx.save();ctx.translate(zone*200,0);ctx.beginPath();ctx.rect(0,-top,200,180+top+bottom);ctx.clip();drawAnayoZone(zone,now,top,bottom);ctx.restore();
 }
 const bird=anayoRaven(now);drawAnayoWalkingRaven(bird,now);
 if(anayo.friendsFollowing&&!anayo.berryStage&&!anayo.berriesInAtrium)for(const f of anayo.followers??[])figure(f.id,f.x,f.y,.73,f.dir,false,f.walk??0,{plain:true,noPack:true});
 if(anayo.berryStage||anayo.berriesInAtrium)drawAnayoMapBerries(now);
 else drawAnayoJoseHiker(anayo.zone*200+anayo.x,anayo.y,.88,anayo.dir,anayoTarget&&!still.matches?Math.sin(now/110)*1.5:0);
 ctx.restore();
}
function drawAnayoWalkingRaven(bird,now){
 ctx.save();ctx.translate(bird.x,bird.y);ctx.scale(bird.dir,1);
 const step=still.matches?0:Math.sin(now/130)*1.5;
 line([[-3,-3],[-3+step,0],[-1+step,0]],'#3a352c',.8);
 line([[2,-3],[2-step,0],[4-step,0]],'#3a352c',.8);
 poly([[-10,-5],[-5,-10],[3,-10],[7,-6],[3,-3],[-4,-3],[-12,-3]],'#202b38');
 poly([[-6,-7],[0,-9],[3,-6],[-4,-5]],'#3d4b58');
 poly([[3,-9],[4,-15],[8,-16],[11,-13],[15,-11],[10,-10],[8,-7]],'#1b2633');
 rect(8,-13,1,1,'#e1c675');ctx.restore();
}
