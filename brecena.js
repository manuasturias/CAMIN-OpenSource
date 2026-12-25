const brecenaTimes=['17:20','17:30','17:45','18:00','18:30','18:50'];
const brecenaNames=['Mariño','Miguel','Jose','Vítor','Pilo','Jano'];
const brecenaToiletries={gel:'gel',sponge:'esponja',shampoo:'champú',cap:'gorro de baño'};
let brecena,brecenaTarget,brecenaSelected,brecenaCamera,brecenaChoices,brecenaBirdStart,brecenaFadeStart=null;
scenarios.brecena={
 title:'Breceña',
 validate:save=>Number.isFinite(save.savedAt)&&Number.isInteger(save.phase)&&save.phase>=0&&save.phase<=5&&
  Number.isInteger(save.zone)&&save.zone>=0&&save.zone<=11&&Number.isFinite(save.x)&&save.x>=12&&save.x<=188&&
  Array.isArray(save.items)&&save.items.every(item=>Object.hasOwn(brecenaToiletries,item)),
 resume:save=>save.morning||save.toSietes?startBrecena(save):save.phase===5&&!save.night?resumeBrecenaToast(save):startBrecena(save)
};
function showBrecenaArrival(){globalThis.musicCue?.('brecena');
 const duration=8000;
 specialScene('Pilo','Qué ganas tengo de tomarme una sidrina… o dos o tres.',time=>{
  const t=still.matches?4000:Math.min(time,duration);
  const arrived=time>=duration;
  mountains(200,175,true);
  poly([[0,102],[45,52],[60,61],[81,45],[128,64],[167,39],[200,64],[200,175],[0,175]],'#4b6766');
  poly([[0,146],[60,125],[107,97],[166,49],[200,42],[200,175],[0,175]],'#638057');
  const y=x=>153-x*.48+Math.sin(t/700+x/34)*3;
  line(Array.from({length:21},(_,i)=>[i*10,y(i*10)]),'#bba173',9);
  ctx.beginPath();ctx.arc(165,20,11,0,Math.PI*2);ctx.fillStyle='#f8d47d';ctx.fill();
  for(const [x,cy] of [[25,32],[78,18],[128,32]])poly([[x-15,cy],[x-8,cy-4],[x,cy-7],[x+12,cy-3],[x+18,cy+1]],'#e0e8d6');
  if(arrived)brecenaRoadSign(167,76);
  for(const [i,id] of staffHikers.entries()){
   const x=17+i*32+t/480+Math.sin(t/1400)*2;
   const speaking=!arrived&&(time<6000?id===4:id===2);
   const mouth=speaking&&!still.matches?[.35,1.2,.7,0][Math.floor(time/100)%4]:0;
   drawAmandiHiker(id,x,y(x),.74,1,arrived?0:t,mouth);
  }
  drawRaven(50+t*.012,58+Math.sin(t/310)*5,.49,t);

 },[['IR AL ALBERGUE',showBrecenaWelcome]],true,'staff-trail',175);
 const controls=app.querySelector('.story-buttons'),heading=app.querySelector('h2'),speech=app.querySelector('.speech');
 controls.hidden=true;speech.dataset.speaker='4';
 addBrecenaClock('16:15');
 sceneCue={delay:6000,action:()=>{
  heading.textContent='';heading.hidden=true;speech.textContent='Borrachón.';speech.dataset.speaker='2';
  sceneCue={delay:duration,action:()=>{sceneDraw(duration);controls.hidden=false}};
 }};
}
function addBrecenaClock(time){
 const clock=document.createElement('time');
 clock.className='place';clock.textContent=time;
 app.querySelector('.story-scene').append(clock);
}
function showBrecenaWelcome(){globalThis.musicCue?.('brecena');
 // A fresh arrival can follow a previous playthrough in the same tab.
 brecena=undefined;
 specialScene('Pilo','Pues ya estamos en Breceña. Lo primero que tenemos que hacer es saludar a Laura.',t=>brecenaClose(4,t),[['HABLAR',()=>{
  specialScene('Pilo','Y luego una duchina y a beber sidra sin parar.',t=>brecenaClose(4,t),[['HABLAR',()=>{
   specialScene('Vítor','Pilo, voy matate, tienes que decir: a beber sidra a esgaya, voy tener que darte alguna lección de asturiano.',t=>brecenaClose(3,t),[['SALUDAR A LAURA',()=>startBrecena()]]);
   addBrecenaClock('17:20');
  }]]);
  addBrecenaClock('17:20');
 }]]);
 addBrecenaClock('17:20');
}
function startBrecena(save){
 brecena={phase:0,zone:6,x:92,y:151,dir:1,compliments:0,spokeToFriend:false,items:[],catAsked:false,cat:0,catWalk:null,climbed:false,whiteFled:0,following:false,saluted:false,jokes:0,intro:false,hints:0,friendTalks:{},...save};
 brecena.showerStarted=save?.showerStarted??(brecena.zone>=8||brecena.phase>=2||brecena.items.some(item=>item!=='cap'));
 brecenaBirdStart=gameNow();
 mountBrecena();
}
const brecenaPoolSign={x:160,y:176};
const brecenaPoolBank=172;
function brecenaGroundY(zone){
 if(zone===0)return brecenaPoolBank;
 if(zone>=8)return 124;
 if(zone>=4)return zone===7?120:123;
 return 99;
}
function brecenaWalkY(zone,y){
 return Math.max(brecenaGroundY(zone),Math.min(zone===0?179:170,y));
}
function mountBrecena(){
 brecenaFadeStart=null;
 if(!(brecena.zone===2&&brecena.climbed))brecena.y=brecenaWalkY(brecena.zone,brecena.y);
 brecenaTarget=brecenaSelected=brecenaChoices=null;
 brecenaCamera=brecena.zone*200;
 screen='brecena';app.dataset.screen=screen;
 app.innerHTML='<div class="map av-map brecena-map">'+canvas(200,180,'Breceña')+
  '<div class="hud"></div><small class="place">BRECEÑA<br><time></time></small><div class="map-tools">'+saveButton('save-game')+'<button class="hint" aria-label="Pista">?</button>'+exitButton()+
  '</div><button class="edge west" aria-label="Caminar a la izquierda">‹</button><button class="edge east" aria-label="Caminar a la derecha">›</button></div>'+
  '<div class="gamepanel"><p class="dialogue" aria-live="polite"></p><div class="choices"></div><div class="controls">'+
  '<div class="target-actions"></div></div><p class="save-feedback" role="status"></p></div>';
 prepareCanvas();
 app.querySelector('canvas').onclick=brecenaTap;
 for(const [edge,dir] of [['west',-1],['east',1]])app.querySelector('.'+edge).onclick=()=>brecenaGo(dir);
 app.querySelector('.leave').onclick=confirmExit;
 app.querySelector('.hint').onclick=()=>{if(brecena.hints<2&&!brecenaChoices){brecena.hints++;brecenaSay(brecenaHint())}};
 app.querySelector('.save-game').onclick=saveBrecena;
 const firstGreeting=brecena.zone===6&&brecena.phase===0&&!brecena.compliments;
 brecenaSay(firstGreeting?'Toca el suelo para caminar. Toca a Laura y pulsa Hablar para saludarla.':'');
 drawBrecena(gameNow());
}
function saveBrecena(){
 const status=app.querySelector('.save-feedback');
 try{
  localStorage.setItem(saveKey,JSON.stringify([{...brecena,x:Math.max(12,Math.min(188,brecena.x)),scenario:'brecena',gameDate:brecena.morning||brecena.toSietes?'2026-07-11':undefined,time:(brecena.toSietes?'10:10':brecena.morning?(brecena.chapterTime??'8:30'):brecena.night?(brecena.saintAdvice?'23:53':'21:00'):brecenaTimes[brecena.phase]),keyPieces:brecena.keyPieces??3,savedAt:Date.now()},...readSavedGames()]));
  status.textContent='Partida guardada · '+(brecena.toSietes?'10:10':brecena.morning?(brecena.chapterTime??'8:30'):brecena.night?(brecena.saintAdvice?'23:53':'21:00'):brecenaTimes[brecena.phase]);
 }catch(error){status.textContent=saveFailureMessage(error)}
}
function brecenaBounds(){return brecena.zone<8?[0,7]:[8,11]}
function brecenaGo(dir){
 const zone=brecena.zone+dir,[min,max]=brecenaBounds();
 if(brecenaChoices||(brecenaTarget&&brecenaTarget.zone!==brecena.zone)||zone<min||zone>max)return;
 const y=brecenaWalkY(zone,zone===0||brecena.zone===0?brecenaPoolBank:146);
 brecenaTarget={zone,x:dir>0?24:176,y};brecenaSelected=null;brecena.dir=dir;brecenaSay('');
}
function brecenaTap(event){
 if(brecenaChoices||brecenaTarget&&brecenaTarget.zone!==brecena.zone)return;
 const box=event.currentTarget.getBoundingClientRect(),view=brecenaViewport(box);
 const world=(event.clientX-box.left)/view.scale+brecenaCamera;
 const x=world-brecena.zone*200,y=(event.clientY-box.top)/view.scale/view.yScale-view.top;
 const object=brecenaSpots(brecena.zone).filter(s=>Math.abs(s.x-x)<(s.id==='poolSign'?24:s.kind==='object'?17:13)&&y>=s.y-(s.hitHeight??34)&&y<s.y+11)
  .sort((a,b)=>Math.hypot(a.x-x,(a.y-y)*.58)-Math.hypot(b.x-x,(b.y-y)*.58))[0];
 if(!object&&y<94)return;
 if(!object&&x<14){brecenaGo(-1);return}
 if(!object&&x>186){brecenaGo(1);return}
 if(!object&&brecena.zone===0&&y<brecenaPoolBank)return;
 brecenaSelected=object?.id??null;
 const stand=object?interactionStandPoint(object,brecenaSpots(brecena.zone),brecena.x,12,188,100,172):{x:Math.min(188,Math.max(12,x)),y};brecenaTarget={zone:brecena.zone,x:stand.x,y:brecenaWalkY(brecena.zone,stand.y)};
 brecenaSay('');
}
function brecenaSay(copy,choices=null){
 brecenaChoices=choices;renderDialogue(copy);
 const speaker=brecenaNames.findIndex(name=>copy.startsWith(name+':'));
 if(speaker>=0)app.querySelector('.dialogue .speech')?.setAttribute('data-speaker',speaker);
 const hud=app.querySelector('.hud');
 hud.innerHTML=Array.from({length:5},(_,i)=>crossIcon(i<brecena.phase)).join('');
 hud.setAttribute('aria-label',brecena.phase+' de 5 cruces iluminadas');
 app.querySelector('.place time').textContent=(brecena.toSietes?'10:10':brecena.morning?(brecena.chapterTime??'8:30'):brecena.night?(brecena.saintAdvice?'23:53':'21:00'):brecenaTimes[brecena.phase]);
 const hint=app.querySelector('.hint');
 const remaining=Number.isInteger(brecena.hints)?Math.max(0,2-brecena.hints):0;
 if(typeof setHintBulbs==='function')setHintBulbs(hint,2,2-remaining);
 hint.disabled=remaining===0||!brecenaHint()||!!choices;
 const [min,max]=brecenaBounds();
 for(const [selector,limit] of [['.west',min],['.east',max]]){
  const button=app.querySelector(selector);
  button.hidden=brecena.zone===limit;
  button.disabled=!!choices;
 }
 app.querySelector('.controls').hidden=!!choices;
 const list=app.querySelector('.choices');list.replaceChildren();
 for(const [label,action] of choices??[]){
  const button=document.createElement('button');button.textContent=label;button.onclick=action;list.append(button);
 }
 updateBrecenaAction();
}
function updateBrecenaAction(){
 const spot=!brecenaChoices&&!brecenaTarget?(brecenaSpots(brecena.zone).find(s=>s.id===brecenaSelected&&Math.abs(s.x-brecena.x)<32&&Math.abs(s.y-brecena.y)<Math.max(20,(s.hitHeight??0)+12))??nearbyMapSpot(brecenaSpots(brecena.zone),brecena.x,brecena.y)):null;
 if(spot)brecena.dir=Math.sign(spot.x-brecena.x)||brecena.dir;actionPanel(spot,spot?.kind,interactBrecena);
}
function tickBrecena(now,dt){
 dt=Math.min(60,Math.max(0,dt));
 tickBrecenaCat(dt);
 if(brecenaTarget){
  const goal=brecenaTarget,world=brecena.zone*200+brecena.x;
  const dx=goal.zone*200+goal.x-world,dy=goal.y-brecena.y,d=Math.hypot(dx,dy);
  if(d<1){brecenaTarget=null;brecenaSay('');}
  else{
   const step=Math.min(d,dt*.13),next=world+dx*step/d;
   if(Math.abs(dx)>1)brecena.dir=Math.sign(dx);
   const previous=brecena.zone;brecena.zone=Math.floor(next/200);brecena.x=next-brecena.zone*200;brecena.y+=dy*step/d;
   brecena.y=brecenaWalkY(brecena.zone,brecena.y);
   if(previous!==brecena.zone)brecenaSay('');
   if(now-lastFootstep>340){playEffect('step');lastFootstep=now}
  }
 }
 if(brecenaSelected==='crow'&&!brecenaTarget)updateBrecenaAction();
 const [min,max]=brecenaBounds();
 const target=Math.max(min*200,Math.min(max*200,brecena.zone*200+brecena.x-100));
 brecenaCamera+=(target-brecenaCamera)*Math.min(1,dt*.009);
 drawBrecena(now);
}
function brecenaHint(){
 if(brecena.toSietes)return 'Antes de marchar, entra en Casa Piloña para despedirte de Laura.';
 if(brecena.morning)return brecena.morningTask==='wash'?'Lávate las manos en el lavabo antes de volver con tus amigos.':brecena.morningTask==='toilet'?'Entra en el albergue y busca el váter.':brecena.morningTask==='ready'?'Sal y da los buenos días a cualquiera de tus amigos.':'Habla con cualquiera de tus amigos antes de entrar en el albergue.';
 if(brecena.night)return brecena.saintAdvice?'Vuelve al albergue para dormir la mona.':'Todo el pueblo duerme. Acércate a la puerta de la iglesia.';
 if(brecena.phase===0)return 'Saluda a Laura. Habla con algún amigo entre un piropo y el siguiente.';
 if(brecena.phase===1&&brecenaShowerReady())return 'Acércate a la ducha, elige Actuar y pulsa ENCENDER DUCHA.';
 if(brecena.phase===1)return brecena.showerStarted?'Busca gel en tu mochila, esponja en la de Vítor, champú en el lavabo y pide el gorro a Laura.':'Acércate a la puerta del albergue, elige Actuar y pulsa ENTRAR.';
 if(brecena.phase===2)return brecena.catAsked?'Fíjate en la dirección en la que camina Coca y síguela.':'Habla con Laura fuera del albergue.';
 if(brecena.phase===3)return brecena.following?'Baja hacia la izquierda hasta la poza.':'Habla con Mariño en la terraza.';
 return 'Saluda a Jano y pregunta a Mariño qué quiere grabar.';
}
function brecenaSpots(zone){
 const spot=(id,name,kind,x,y,hitHeight)=>({id,name,kind,x,y,hitHeight});
 const p=[];
 if(zone===0)p.push(spot('poolSign','Cartel de la poza','object',brecenaPoolSign.x,brecenaPoolSign.y,29));
 if(zone===2){
  p.push(spot('tree','Árbol','object',110,135,72));
  if(brecena.phase===2&&!brecena.catWalk&&brecena.cat===2&&brecena.climbed)p.push(spot('coca','Coca','animal',126,116,47));
 }
 if(zone===4){
  p.push(spot('church','Puerta de la iglesia','object',89,117,42),spot('priest','Cura','human',146,138),spot('black','Gato negro','animal',38,149,15));
  if(brecena.phase===2&&!brecena.catWalk&&brecena.cat===1)p.push(spot('coca','Coca','animal',117,151,17));
 }
 if(zone===5)p.push(spot('bar','Puerta de Casa Piloña','object',133,116,37),spot('farmer1','Cliente del bar','human',61,139),spot('farmer2','Cliente del chaleco','human',98,154));
 if(zone===6&&brecena.toSietes){
  const friends=[0,1,2,3].map((id,i)=>spot('depart'+id,brecenaNames[id],'human',29+i*43,148+i%2*9));
  return [...friends,spot('hostel','Puerta del albergue','object',73,120,31)];
 }
 if(zone===6&&brecena.morning){
  return [...[0,1,2,3,4].map((id,i)=>spot('morning'+id,brecenaNames[id],'human',25+i*35,149+(i%2)*8)),
   spot('hostel','Puerta del albergue','object',73,120,31)];
 }
 if(zone===6){
  p.push(spot('hostel','Puerta del albergue','object',73,120,31),spot('laura','Laura','human',120,137));
  if(brecena.phase>=3)p.push(spot('coca','Coca','animal',130,152,14));
  if(brecena.phase>=4&&brecena.intro)for(const [id,x] of [[1,34],[3,106],[2,159]])p.push(spot('window'+id,brecenaNames[id],'human',x,87,42));
 }
 if(zone===7){
  p.push(spot('client1','Clienta de la terraza','human',30,117),spot('client2','Clienta del jersey azul','human',62,117),
   spot('table','Mesa','object',99,145,19));
  if(!brecena.following)p.push(spot('friend0','Mariño','human',brecena.intro?169:180,145));
  if(brecena.phase<4)for(const [id,x,y] of [[1,65,151],[3,129,155],[2,150,131]])p.push(spot('friend'+id,brecenaNames[id],'human',x,y));
  if(brecena.phase>=4&&brecena.intro)p.push(spot('jano','Jano','human',65,151));
  if(brecena.phase<3&&!brecena.catWalk&&brecena.cat===0)p.push(spot('coca',brecena.catAsked?'Coca':'Gato blanco','animal',110,167,14));
 }
 if(zone===8||zone===9){
  for(const [i,id] of (zone===9?[4,3,0]:[1,2]).entries()){
   p.push(spot('bunk'+id,'Litera','object',30+i*66,113,42));
   if(id<5&&!brecena.toSietes)p.push(spot('pack'+id,'Mochila de '+brecenaNames[id],'object',40+i*66,129,15));
  }
  if(zone===8)p.push(spot('roomExit','Puerta de la habitación','object',164,125,65));
 }
 if(zone===10)p.push(spot('shower','Ducha','object',116,125,59));
 if(zone===11)p.push(spot('sink','Lavabo','object',76,123,24),spot('mirror','Espejo','object',75,97,33),spot('toilet','WC','object',144,129,26));
 if((brecena.night||brecena.morning)&&zone===7)p.push(spot('van','Furgoneta de Jano','object',139,122,32));
 if(brecena.toSietes){
  const places=p.filter(s=>s.kind==='object'||s.id==='priest');
  const bird=brecenaRaven(gameNow());
  if(!bird.flying&&Math.floor(bird.x/200)===zone)places.push(spot('crow','Cuervo','animal',bird.x-zone*200,bird.y,14));
  return places;
 }
 if(brecena.morning){
  const morning=p.filter(s=>s.kind==='object');
  if(zone===5)morning.push(spot('laura','Laura','human',133,126),spot('coca','Coca','animal',149,132,14));
  return morning;
 }
 if(brecena.night)return p.filter(spot=>spot.kind==='object'&&!spot.id.startsWith('pack'));
 const raven=brecenaRaven(gameNow());
 if(!raven.flying&&Math.floor(raven.x/200)===zone)p.push(spot('crow','Cuervo','animal',raven.x-zone*200,raven.y,14));
 return p;
}
function brecenaRaven(now){
 const route=[6,7,6,5,4,3,2,1,0,1,2,3,4,5];
 const elapsed=Math.max(0,now-(brecenaBirdStart??now)),leg=Math.floor(elapsed/7800);
 const zone=route[leg%route.length],next=route[(leg+1)%route.length];
 const dir=Math.sign(next-zone),age=elapsed%7800,x=zone*200+100;
 if(age<5100)return {x:x+dir*(age/5100*36+Math.sin(age/300)*1.7),y:zone===0?brecenaPoolBank:153,dir,flying:false,age};
 const t=(age-5100)/2700;
 return {x:x+dir*(36+164*t),y:(zone===0?brecenaPoolBank:153)+(next===0?brecenaPoolBank-153:zone===0?153-brecenaPoolBank:0)*t-Math.sin(Math.PI*t)*77,dir,flying:true,age};
}
function brecenaAdvance(phase,zone=6){
 brecena.phase=phase;brecena.zone=zone;brecena.x=108;brecena.y=151;brecena.hints=0;
 mountBrecena();
}
function brecenaChoicesFor(text,label,action,other='MIRAR DE CERCA'){
 brecenaSay(text,[[label,action],[other,()=>brecenaSay(text)],['VOLVER',()=>brecenaSay('')]]);
}
function interactBrecena(spot,action){
 const {id,name}=spot;
 if(action==='Examinar'){
  if(brecena.night&&id.startsWith('bunk')){
   const person=Number(id.slice(4));
   brecenaSay(person===4?'Tu cama está preparada para cuando vuelvas.':brecenaNames[person]+' duerme en su cama, junto a su mochila.');return;
  }
  const texts={van:'La furgoneta está aparcada al fondo de la terraza. Jano duerme dentro.',laura:'Laura atiende la entrada del albergue.',hostel:'La puerta da a la habitación de las literas.',church:'Una puerta de madera bajo las dos campanas.',poolSign:'El cartel indica dónde está la poza. La cascada cae sobre una laguna de agua clara.',tree:'Las ramas bajas permiten trepar. Hay una rama gruesa más arriba.',sink:'Sobre el lavabo hay un bote de champú.',crow:'Se pasea picoteando lo que encuentra antes de volver a alzar el vuelo.',mirror:'El espejo ya tiene marcas de vapor.',roomExit:'Por aquí se vuelve a la calle.',shower:'Dentro hay una ducha y un gancho para colgar la ropa.'};
  brecenaSay(texts[id]??('Estás examinando '+name.toLowerCase()+'.'));return;
 }
 if(action==='Hablar'&&brecena.morning&&id.startsWith('morning')){talkStageTwo();return}
 if(action==='Hablar'){if(brecena.toSietes&&id.startsWith('depart')){brecenaSay(name+': Vamos a despedirnos de Laura antes de seguir el Camín.');return}brecenaTalk(id,name);return}
 if(brecena.morning&&action==='Actuar'){
  if(id==='hostel'){
   if(!brecena.morningTask||brecena.morningTask==='greet'){brecenaSay('Jano: Antes de subir, voy a avisar a estos.');return}
   brecenaSay('La puerta del albergue está abierta.',[['ENTRAR',()=>{brecena.zone=9;brecena.x=108;brecena.y=151;mountBrecena()}]]);return;
  }
  if(id==='toilet'){stageTwoToilet();return}
  if(id==='sink'){stageTwoSink();return}
  if(brecena.toSietes&&action==='Hablar'&&id.startsWith('depart')){brecenaSay(name+': Vamos a despedirnos de Laura antes de seguir el Camín.');return}
 if(brecena.toSietes&&id==='bar'){
  brecenaSay('Laura está dentro del bar.',[['ENTRAR',()=>showLauraFarewell(0)]]);return;
 }
 if(id==='van'){brecenaSay('Jano: La dejo aquí aparcada. Ahora tengo otro asunto entre manos.');return}
 }
 if(brecena.toSietes&&action==='Hablar'&&id.startsWith('depart')){brecenaSay(name+': Vamos a despedirnos de Laura antes de seguir el Camín.');return}
 if(brecena.toSietes&&id==='bar'){
  brecenaSay('Laura está dentro del bar.',[['ENTRAR',()=>showLauraFarewell(0)]]);return;
 }
 if(id==='van'){brecenaSay('Pilo: Ssssh… Hip. Dejemos descansar a Jano.');return}
 if(id==='hostel'&&brecena.night&&brecena.saintAdvice){brecenaSay('Ya es hora de descansar.',[['IR A DORMIR LA MONA',showPiloSleep]]);return}
 if(id==='hostel'){
  if(brecena.phase<1){brecenaSay('Primero saluda a Laura.');return}
  brecenaChoicesFor('La puerta del albergue está abierta.','ENTRAR',()=>{if(brecena.phase===1)brecena.showerStarted=true;brecena.zone=9;brecena.x=108;brecena.y=151;mountBrecena()});return;
 }
 if(id==='roomExit'||id==='bar'){
  const intoBar=id==='bar';
  brecenaChoicesFor(intoBar?'Se oye hablar dentro del bar.':'La puerta comunica con la calle.',intoBar?'ENTRAR':'SALIR',()=>{
   if(intoBar){
    const greeting=brecena.night
     ?'¡Vaya nochecita me has dao, Pilo! ¿Todavía no has tenido bastante? El bar está cerrao y tú aquí no entras. ¡Anda, vete a tomar viento y déjanos dormir!'
     :'Bienvenido a Casa Piloña, Pilo. Pasa, que dentro se está más fresco.';
    specialScene('Laura',greeting,t=>drawLauraClose(t,true),[['VOLVER A LA CALLE',mountBrecena]]);
   }
   else{brecena.zone=6;brecena.x=76;brecena.y=146;mountBrecena()}
  });return;
 }
 if(id==='church'&&brecena.night&&brecena.saintAdvice){
  brecenaSay('La iglesia vuelve a estar cerrada. Es hora de regresar al albergue y dormir.');return;
 }
 if(id==='church'&&brecena.night){
  const curious=()=>brecenaSay('Pilo: Me pica la curiosidaaad… Hip. Creo que voy a entrar.',[['CONTINUAR',showNightChurch]]);
  brecenaSay('La puerta de la iglesia está entreabierta.',[
   ['ENTRAR',showNightChurch],['IR A DORMIR LA MONA',curious],['SEGUIR PASEANDO',curious]
  ]);return;
 }
 if(id==='church'){
  brecenaSay('La iglesia está en silencio.');return;
 }
 if(id==='pack4'||id==='pack3'||id==='sink'){
  const item=id==='pack4'?'gel':id==='pack3'?'sponge':'shampoo';
  if(brecena.phase!==1||brecena.items.includes(item)){brecenaSay('Aquí ya no necesitas recoger nada.');return}
  brecenaChoicesFor('Aquí está lo que buscabas.','COGER '+brecenaToiletries[item].toUpperCase(),()=>brecenaTake(item));return;
 }
 if(id==='shower'){
  if(brecena.phase!==1){brecenaSay('La ducha vuelve a estar libre.');return}
  if(!brecena.showerStarted||!brecenaShowerReady()){
   brecenaSay('Para ducharte necesitas gel, champú, esponja y gorro.');return;
  }
  brecenaChoicesFor('Ya tienes todo lo que necesitas. ¿Qué quieres hacer?','ENCENDER DUCHA',brecenaShower,'MIRAR EL GRIFO');
  return;
 }
 if(id==='tree'){
  if(brecena.phase===2&&brecena.cat===2){
   brecenaChoicesFor('Coca está en una rama alta.','TREPAR',()=>{
    brecena.climbed=true;brecenaSelected='coca';brecena.x=126;brecena.y=116;
    brecenaSay('Pilo sube a la rama de Coca.');
   });return;
  }
  brecenaSay('Las ramas dan buena sombra.');return;
 }
 if(id==='coca'){brecenaCat();return}
 if(id==='black'){brecenaSay('El gato negro se deja acariciar y ronronea.');return}
 if(id==='crow'){brecenaTalk(id,name);return}
 if(id==='poolSign'){
  if(!brecena.following){brecenaSay('Hace falta compañía para meterse aquí.');return}
  brecenaChoicesFor('Mariño quiere grabar unas tomas en el agua.','BAÑARSE',brecenaBathOffer);return;
 }
 brecenaSay(id.startsWith('bunk')?'La litera está preparada para pasar la noche.':'Puedes examinarlo de cerca.');
}
function brecenaTalk(id,name){
 if(id==='laura'){
  if(brecena.phase===0){
   if(brecena.compliments>0&&!brecena.spokeToFriend){
    brecenaSay('Laura: Tus amigos están en la terraza, a la derecha. Habla con uno antes de volver.');return;
   }
   const lines=['Laura, con esa sonrisa hasta las cuestas parecen bajadas.','Tú sí que alumbras Breceña sin encender las farolas.','Si el Camín pasara dos veces por aquí, yo no protestaba. ¿Y décimos de Navidad, tienes?'];
   brecena.spokeToFriend=false;
   const line=lines[brecena.compliments++];
   if(brecena.compliments===3){
    specialScene('Pilo',line,t=>brecenaClose(4,t),[['HABLAR',()=>{
     specialScene('Laura','De lotería, nada. Y gracias por el piropo, pero yo por ti no me sofoco. ¿Queréis tomar unas sidrinas?',drawLauraClose,[['SÍ, VAMOS',()=>brecenaLauraAnswer(true)],['NO, GRACIAS',()=>brecenaLauraAnswer(false)]]);
    }]]);
   }else{
    const reply=brecena.compliments===1?'Ay, Pilo, eso se lo dices a todas.':'Con esa labia te van a poner de pregonero.';
    dialogueTurns(brecenaSay,['Pilo: '+line,'Laura: '+reply]);
   }
   return;
  }
  if(brecena.phase===1&&brecena.showerStarted&&!brecena.items.includes('cap')){
   brecenaSay('Laura: Toma un gorro de baño. Y deja algo de agua caliente para los demás.',[['COGER GORRO',()=>brecenaTake('cap')]]);return;
  }
  if(brecena.phase===2&&!brecena.catAsked){
   brecenaSay('Laura: Estoy disgustada, Pilo. No encuentro a mi gato.',[['RESPONDER',()=>{
    brecenaSay('Pilo: ¿Blanco o negro? Yo los vi por aquí.',[['CONTINUAR',()=>{
     brecena.catAsked=true;
     brecenaSay('Laura: El blanco. Se llama Coca.');
    }]]);
   }]]);return;
  }
  brecenaSay(brecena.phase>=3?'Laura: Coca y yo estamos muy a gusto aquí.':'Laura: Si quieres algo, estoy junto a la puerta.');return;
 }
 if(id.startsWith('friend')||id.startsWith('window')){
  if(brecena.phase===0&&brecena.compliments>0)brecena.spokeToFriend=true;
  if(id==='friend0'&&brecena.phase===3){
   if(brecena.following){brecenaSay('Mariño: Tira tú delante. La poza está cuesta abajo.');return}
   dialogueTurns(brecenaSay,[
    'Mariño: Oí hablar de una poza. ¿Vamos?',
    'Pilo: ¡Pero si ya me duché!',
    'Mariño: Te doy 200 € si vienes conmigo.'
   ],
    [['VENGA, VAMOS',()=>{brecena.following=true;brecenaSay('Pilo: Por 200 €, empieza a parecerme buena idea.');}]]);return;
  }
  if(id==='friend0'&&brecena.phase===4&&brecena.intro){brecenaAskJoke();return}
  brecenaFriendReply(name);return;
 }
 if(id==='jano'){brecena.saluted=true;dialogueTurns(brecenaSay,['Pilo: ¡Jano! Bienvenido a Breceña.','Jano: ¡Ya era hora! Venga, arrima una silla.']);return}
 if(id==='crow'){
  playEffect('crow');
  dialogueTurns(brecenaSay,['Cuervo: ¡Cra! ¿Otro Huesitos?','Pilo: Anda, toma. Sabía que volverías a por otro.']);return;
 }
 if(id==='black'){brecenaSay('El gato negro se deja acariciar.');return}
 if(id==='coca'){brecenaCat();return}
 const replies={priest:'El fresco de la iglesia espabila a cualquiera.',farmer1:'Hoy la tierra está tan seca que hasta pide sidra.',farmer2:'Yo venía por un culín y ya llevo aquí media tarde.',client1:'Mire, señor, el piropo se lo guarda.',client2:'Vete a echarte una siesta, anda.'};
 brecenaSay(name+': '+(replies[id]??'Buenas tardes.'));
}
function brecenaFriendReply(name){
 const replies={
  'Mariño':['Déjame recuperar el aliento, que ni encuadro recto.','Como hagas otro chiste, saco la cámara.','Dame un minuto, que estoy guardando las tomas.'],
  'Miguel':['Ahora mismo solo me interesa esta silla.','¿Ya se puede descansar oficialmente?','Hasta que me vuelva la circulación, no me muevo.'],
  'Vítor':['Pilo, si vienes a meter prisa, vuelve luego.','Estoy componiendo una oda a no moverme.','A esgaya hay que descansar también, ho.'],
  'Jose':['Estoy contando los pasos que me habría ahorrado en la furgo.','Espera a que termine esta botella de agua.','No me pidas que me levante, que acabo de hacerlo.']
 };
 const lines=replies[name]??['Voy a descansar un poco.','Ahora te alcanzo.'];
 const counts=brecena.friendTalks??={};
 const count=counts[name]??0;
 counts[name]=count+1;
 brecenaSay(name+': '+lines[count%lines.length]);
}
function brecenaLauraAnswer(yes){
 brecena.phase=1;brecena.hints=0;
 if(yes){
  specialScene('Pilo','Creo que será mejor esperar a Jano, que me divierto mucho con él.',
   t=>brecenaClose(4,t,7),[['ESPERAR A JANO',()=>showBrecenaShowerDecision('Creo que será mejor que vaya a darme una ducha antes de que venga Jano.')]]);
  addBrecenaClock(brecenaTimes[1]);
 }else{
  showBrecenaShowerDecision('No, gracias, creo que será mejor que vaya a darme una ducha antes de que estos acaben el agua caliente.');
 }
}
function showBrecenaShowerDecision(copy){globalThis.musicCue?.('brecena');
 specialScene('Pilo',copy,t=>brecenaClose(4,t,7),[['A LA DUCHA',mountBrecena]]);
 addBrecenaClock(brecenaTimes[1]);
}
function brecenaShowerReady(){
 return Object.keys(brecenaToiletries).every(item=>brecena.items.includes(item));
}
function brecenaTake(item){
 if(brecena.phase!==1||!brecena.showerStarted)return;
 if(!brecena.items.includes(item))brecena.items.push(item);
 if(brecenaShowerReady()){playEffect('success');brecenaSay('Ya tienes los cuatro objetos. Acércate a la ducha y elige Actuar.');return}
 playEffect('tap');brecenaSay('Has recogido '+brecenaToiletries[item]+' · '+brecena.items.length+' de 4.');
}
function showBrecenaTimed(label,copy,draw,button,action,duration){
 specialScene(label,copy,draw,[[button,action]]);
 const controls=app.querySelector('.story-buttons');controls.hidden=true;
 sceneCue={delay:duration,action:()=>{controls.hidden=false}};
}
function brecenaShower(){globalThis.musicCue?.('pool');
 showBrecenaTimed('Pilo','Agua de Breceña, llévate el polvo del camín…',drawBrecenaShower,
  'TERMINAR LA DUCHA',()=>brecenaAdvance(2,9),8000);
}
function brecenaCat(){
 if(brecena.phase<2){
  brecena.whiteFled=gameNow();brecenaSelected=null;
  brecenaSay('El gato blanco se escapa entre las sillas.');return;
 }
 if(brecena.phase!==2||!brecena.catAsked){brecenaSay('Coca se acurruca y cierra los ojos.');return}
 if(brecena.catWalk)return;
 if(brecena.cat<2){
  const from=brecena.cat===0?1510:917,to=brecena.cat===0?917:526;
  brecena.catWalk={from,to,x:from,climb:0};
  brecenaSelected=null;brecenaSay('');return;
 }
 if(!brecena.climbed){brecenaSay('Coca está demasiado arriba. Tendrás que trepar.');return}
 specialScene('Pilo','Lo encontré, Laura, tuve que subirme a un árbol para rescatarlo.',t=>drawLauraAndPilo(t,false),[['GRACIAS',()=>{
  specialScene('Laura','Gracias, Pilo, eres mi héroe.',t=>drawLauraAndPilo(t,true),[['DE NADA',()=>{
   specialScene('Pilo','No hay de qué, ha sido un placer ayudar a una moza de tan buen ver como tú.',t=>brecenaClose(4,t,6,'blush'),[['CONTINUAR',()=>brecenaAdvance(3)]]);
  }]],true,'brecena-full-shot');
 }]],true,'brecena-full-shot');
}
function tickBrecenaCat(dt){
 const walk=brecena.catWalk;
 if(!walk)return;
 walk.x=Math.max(walk.to,walk.x-dt*.072);
 if(walk.x>walk.to)return;
 if(brecena.cat===1){
  walk.climb+=dt;
  if(walk.climb<650)return;
 }
 brecena.cat++;brecena.catWalk=null;
}
function brecenaBathOffer(){
 dialogueTurns(brecenaSay,[
  'Pilo: ¿Bañarme? ¡Si acabo de ducharme!',
  'Mariño: Quiero grabar unas tomas para el documental. Te doy otros 200 € si te bañas conmigo.',
  'Pilo: ¿Otros 200 €? Venga, acepto.'
 ],[['VENGA, AL AGUA',showBrecenaBathEntry]]);
}
function showBrecenaBathEntry(){globalThis.musicCue?.('pool');
 specialScene('La poza','',drawBrecenaBathEntry,[],false,'brecena-pool-entry',180);
 sceneCue={delay:7100,action:()=>{
  showBrecenaTimed('Mariño','Gracias, Pilo, por bañarte conmigo, van a quedar unas tomas preciosas para el documental.',drawBrecenaBath,
   'VOLVER AL ALBERGUE',()=>{brecena.phase=4;brecena.following=false;brecena.zone=6;brecena.x=108;brecena.hints=0;showJanoArrival()},8000);
 }};
}
function showJanoArrival(){globalThis.musicCue?.('jano');
 specialScene('Llega Jano','',drawJanoArrival,[],false,'brecena-pool-entry',Math.max(180,Math.round(200*window.innerHeight/app.getBoundingClientRect().width)));
 sceneCue={delay:5000,action:()=>{
  specialScene('Jano','',drawJanoExit,[['JANO',showJanoCard]],false,'jano-arrival',Math.max(180,Math.round(200*window.innerHeight/app.getBoundingClientRect().width)));
  const controls=app.querySelector('.story-buttons');controls.hidden=true;
  sceneCue={delay:5000,action:()=>{controls.hidden=false}};

 }};
}
function showJanoCard(){globalThis.musicCue?.('jano');
 specialScene('Jano el Vividor','',t=>{
  drawBrecenaBackground(6,0);
  const walk=Math.min(1,t/5000);
  drawJano(75+walk*30,136-walk*13,1.82-walk*.3,t*.55,false,true);
 },[['CONTINUAR',()=>{
  brecena.intro=true;mountBrecena();
 }]]);
 const heading=app.querySelector('.story-copy h2');heading.textContent='Jano el Vividor';heading.hidden=false;
 const card=document.createElement('div');card.className='brecena-card';
 const stats=[['Resistencia',10,'#db7863'],['Fuerza',30,'#d5a760'],['Inteligencia',70,'#7eb8d9'],['Sociabilidad',90,'#82b886'],['Suerte',70,'#c99dda']];
 card.innerHTML=stats.map(([name,n,color])=>'<div class="stat"><span>'+name+'</span><div class="track"><div class="fill" style="width:'+n+'%;background:'+color+'"></div></div><span>'+n+'</span></div>').join('');
 app.querySelector('.story-buttons').before(card);
 const controls=app.querySelector('.story-buttons');controls.hidden=true;
 sceneCue={delay:5000,action:()=>{controls.hidden=false}};
}
const brecenaJokes=[
 ['Doctor, doctor. Es que mis pedos no huelen, tal.','Pues vamos a ver, hay que hacer una radiografía.','Hay que operar. Operar, ¿de qué? ¿Del culo? No, del olfato, tal…'],
 ['Buenas, doctor, ¿ya tiene los resultados?','Sí, sí. Y por fin… ¿qué es, qué es? ¿Usted sabe decir «dos más» en inglés?','Sí, sí: Two more. ¡Precisamente!']
];
function brecenaAskJoke(){
 if(!brecena.saluted){brecenaSay('Mariño: Primero dale la bienvenida a Jano.');return}
 const index=brecena.jokes;
 const answers=index===0?['El del caminante','El de los pedos','El de la bicicleta']:['Dos más','El de la vaca','El del autobús'];
 brecenaSay('Mariño: Quiero grabar '+(index?'otro chiste con Jano.':'un par de chistes. ¿Cuál grabamos primero?'),
  answers.map((answer,i)=>[answer,()=>i===(index===0?1:0)?brecenaTellJoke(index,0):brecenaSay('Mariño: Ese lo dejamos para otro día. Pregúntame otra vez.')]));
}
function brecenaTellJoke(which,index){
 specialScene(which?'Jano':'Pilo',brecenaJokes[which][index],t=>brecenaClose(which?5:4,t,-1,'cider'),[['JA, JA, JA',()=>{
  if(index<2){brecenaTellJoke(which,index+1);return}
  brecena.jokes=which+1;
  if(which){brecena.phase=5;brecena.hints=0;showBrecenaToast()}
  else{
   Object.assign(brecena,{zone:7,x:42,y:151,dir:1});
   mountBrecena();
  }
 }]]);
}
function resumeBrecenaToast(save){brecena={...save};showBrecenaToast()}
function showBrecenaToast(){globalThis.musicCue?.('jano');
 specialScene('Pilo y Jano','',drawBrecenaToast,[['GUARDAR',saveBrecena],['MÁS SIDRINA',showBrecenaDinner]],true,'brecena-full-shot');
 addBrecenaClock('18:50');
}
function showBrecenaDinner(){globalThis.musicCue?.('jano');
 specialScene('Jano','¿Qué hacemos ahora?',t=>brecenaClose(5,t,-1,'empty'),[
  ['CENAMOS',()=>specialScene('Laura','Lo siento, chicos, pero hasta las 8 no se cena.',t=>drawLauraClose(t,true),[['MÁS SIDRAS',showMoreCider]])],
  ['TOMAMOS MÁS SIDRAS',showMoreCider]
 ]);
}
function showMoreCider(){globalThis.musicCue?.('cider');
 showCiderIntro();
}
