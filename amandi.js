const amandiZones=['Camino a Cuadonga','Fuente','Capilla','Bar Caso','Puente'];
const amandiOrders={
 miguel:['Miguel',1,'Una Coca-Cola, por favor.'],
 pilo:['Pilo',4,'Pa mí, una Trina de manzana.'],
 vitor:['Vítor',3,'Una copa de Marqués de Murrieta, que un día ye un día.'],
 jose:['Jose',2,'Agua, por favor.']
};
const amandiDrinkChoices={
 miguel:{labels:['Café solo','Coca-Cola','Zumo de naranja'],correct:1},
 pilo:{labels:['Trina de manzana','Tónica','Cerveza sin alcohol'],correct:0},
 vitor:{labels:['Una sidra','Un mosto','Una copa de Marqués de Murrieta'],correct:2},
 jose:{labels:['Una cerveza','Agua','Un café con leche'],correct:1}
};
const amandiConversations={
 miguel:['Esta Coca-Cola me devolvió a la cuarta dimensión.','Pensé que ya había pagado Jose.','Yo también quiero grabar a Pilo. Esto promete.'],
 pilo:['Esta Trina entra sola después de tanta cuesta.','Déjame, que estoy conquistando a estas dos bellezas.','Igual estaban enfadadas con el camarero. Yo qué sé.'],
 vitor:['El Murrieta pide un poema. El poema pide otra copa.','Tenía la cartera en la mochila. Y la mochila no sé dónde está.','Las madreñas ya tienen ganas de prao.'],
 jose:['Agua fresca. Justo lo que necesitaba.','Yo vine aquí a hidratarme. Lo de tesorería se me escapa.','Vamos juntos, que ya queda menos.'],
 rubia:['¡Cómo tarda el camarero!','Nosotras ya pedimos. ¿Vosotros venís andando desde Xixón?','Ese señor de la Trina lleva cinco minutos con el mismo piropo.','—'],
 amiga:['Como tarde más, pido merienda directamente.','La terraza ye buena, sobre todo si tienes silla.','¿Puede decirle a su amigo que nos deje tranquilas?','—'],
 pescador:['Desde aquí se ve bien dónde se esconden las truchas.','Si quieres grabar el río, desde este puente tienes buena vista.','¡Hala, buen camín! Si pescáis algo, que sea la sombra.','Con que no me espantéis las truchas, todo arreglado.'],
 cuervo:['Cuervo: ¡Cra! · Sigue bebiendo como si no te hubiera oído.','Cuervo: ¡Cra! · Se acomoda en el borde de la pila.','Cuervo: ¡Cra! · Da un saltito y vuelve a beber.','Cuervo: ¡Cra! · Parece decidido a quedarse un rato más.']
};
const amandiQuestions=[
 ['¿Le puedo grabar para un documental?','Claro, hombre. Pero sácame del lado bueno, que las truchas ya me conocen del otro.'],
 ['¿Lleva mucho tiempo viniendo a pescar aquí?','Desde guaje. Antes venía con mi padre; ahora vengo a ver si pesco algo y a acordarme de él.'],
 ['¿Qué se puede pescar en este río?','Truchas, si tienes paciencia. Y alguna rama, que esas pican sin mirar la hora.'],
 ['¿Cuál es el secreto para que piquen?','Estar callado y no moverse mucho. Con esta entrevista vamos camino de espantarlas hasta Villaviciosa.'],
 ['¿Ha sacado alguna vez una trucha de las que hacen historia?','Una bien grande, hace años. No traje cámara, así que cada vez que lo cuento crece un poco.'],
 ['¿Pasa mucha gente haciendo el Camín por aquí?','Cada vez más. Unos preguntan por la capilla, otros por el bar. Adivina cuáles llevan más prisa.'],
 ['Nosotros vamos hasta Cuadonga. ¿Algún consejo?','Que no os falten agua, buenos amigos y ganas de parar a mirar. Llegar está bien, pero el camino también cuenta.'],
 ['¿Y si hoy vuelve a casa sin pescar nada?','Pues habré pasado la mañana junto al río. Hay días en que eso ya ye bastante premio.'],
 ['¿Quiere mandar un saludo para el documental?','A los de casa. Y a mi mujer: si ves esto, no compré yo aquella caña nueva, me tocó en una rifa.']
];
const amandiStart={zone:3,x:96,y:158,phase:0,orders:[],chapel:0,key:false,crowGone:false,filled:false,facing:1};
const amandiPartySpacing=42;
let amandiCamera=0;
let amandiDepthQueue=null;
const amandiTables=[{left:16,right:96,top:119,bottom:159},{left:128,right:199,top:121,bottom:159}];
function amandiSafePoint(x,y){
 for(const r of amandiTables)if(x>r.left&&x<r.right&&y>r.top&&y<r.bottom)y=y<(r.top+r.bottom)/2?r.top-1:r.bottom+1;
 return {x,y};
}
function amandiClearSegment(a,b){
 return !amandiTables.some(r=>{
  let lo=0,hi=1;
  for(const [v,d,min,max] of [[a.x,b.x-a.x,r.left,r.right],[a.y,b.y-a.y,r.top,r.bottom]]){
   if(Math.abs(d)<.00001){if(v<=min||v>=max)return false;continue}
   const t1=(min-v)/d,t2=(max-v)/d;lo=Math.max(lo,Math.min(t1,t2));hi=Math.min(hi,Math.max(t1,t2));
   if(lo>=hi)return false;
  }
  return lo<hi;
 });
}
function amandiTerraceRoute(start,end){
 const a=amandiSafePoint(start.x,start.y),b=amandiSafePoint(end.x,end.y);
 const points=[a,b,...amandiTables.flatMap(r=>[[r.left-1,r.top-1],[r.right+1,r.top-1],[r.left-1,r.bottom+1],[r.right+1,r.bottom+1]].filter(([x])=>x>=8&&x<=192).map(([x,y])=>({x,y})))];
 const cost=points.map(()=>Infinity),prev=[],done=new Set();cost[0]=0;
 for(let k=0;k<points.length;k++){
  let u=-1;for(let i=0;i<points.length;i++)if(!done.has(i)&&(u<0||cost[i]<cost[u]))u=i;
  if(u<0||!Number.isFinite(cost[u])||u===1)break;done.add(u);
  for(let v=0;v<points.length;v++)if(v!==u&&amandiClearSegment(points[u],points[v])){
   const next=cost[u]+Math.hypot(points[u].x-points[v].x,points[u].y-points[v].y);
   if(next<cost[v]){cost[v]=next;prev[v]=u}
  }
 }
 if(!Number.isFinite(cost[1]))return [a];
 const route=[];for(let i=1;i!==0;i=prev[i])route.unshift(points[i]);return route;
}
function amandiLayer(depth,draw,terrace=false){
 if(amandiDepthQueue)amandiDepthQueue.push({depth,draw:()=>{ctx.save();if(terrace)ctx.translate(600,0);draw();ctx.restore()}});else draw();
}

let amandiInterview=false;
let amandi,amandiTarget,amandiChoices,amandiSelected,amandiFollowers,amandiJoseWalk,amandiDeparted,amandiCrossing;

scenarios.amandi={
 title:'Amandi',
 validate:save=>Number.isFinite(save.savedAt)&&[0,1,2,3,4].includes(save.phase)&&
  Number.isInteger(save.zone)&&save.zone>=0&&save.zone<amandiZones.length&&
  Number.isFinite(save.x)&&save.x>=0&&save.x<200&&
  (save.y===undefined||Number.isFinite(save.y)&&save.y>=92&&save.y<=165)&&Array.isArray(save.orders)&&
  save.orders.every(id=>Object.hasOwn(amandiOrders,id))&&
  (save.paymentAsked===undefined||Array.isArray(save.paymentAsked)&&save.paymentAsked.every(id=>Object.hasOwn(amandiOrders,id)))&&
  [0,1,2].includes(save.chapel),
 resume:startAmandi
};
function amandiTime(){
 return amandi.phase>=3?'14:45':amandi.phase>=1?'14:40':'14:30';
}
function drawAmandiHiker(id,x,y,scale,dir,time,mouth=0,faceTint){
 const swing=time===0?0:Math.sin(time/115+id);
 const colors=id===0||id===3?['#354e56','#a8c8cd']:['#503924','#b89059'];
 const pole=(side,cross)=>{
  const tip=x+side*scale*(9+swing*1.7),top=y-scale*(36+(id===2?5:0));
  line([[tip+side*3*scale,top],[tip, y-4*scale],[tip-side*scale,y]],colors[0],2.1*scale);
  line([[tip+side*3*scale,top],[tip-side*scale,y]],colors[1],1.15*scale);
  if(cross)line([[tip-3*scale,top+4*scale],[tip+6*scale,top+4*scale]],colors[1],1.8*scale);
  else line([[tip+side*2*scale,top],[tip+side*2*scale,top+4*scale]],colors[0],2.5*scale);
 };
 if(id===3)pole(-dir,false);
 figure(id,x,y,scale,dir,false,still.matches?0:swing*1.5,{plain:true,amandiPack:true,mouth,faceTint,smoothPosition:true});
 pole(dir,id===4||id===2);
}
function showWalkToAmandi(){globalThis.musicCue?.('amandi');
 const duration=10000;
 const lines=[
  [0,'Luego depende de las bandas, esas son las bandas de VHF,'],
  [2600,'que no tienen, o sea, que no tienen rebote ionosférico,'],
  [5400,'pero luego hay bandas, las bandas decamétricas…'],
  [8000,'bla, bla, bla, bla…']
 ];
 specialScene('Jose',lines[0][1],time=>{
  const t=still.matches?3800:Math.min(time,duration);
  drawPicnicForest();
  const hill=x=>104+Math.sin((x+t*.029)/29)*13;
  const path=Array.from({length:31},(_,i)=>[i*7,hill(i*7)]);
  poly([...path,[210,138],[0,138]],'#567a4e');
  line(path,'#c1a277',6);
  for(const [i,id] of staffHikers.entries()){
   const x=39+i*30+Math.sin(t/1800)*13;
   const mouth=id===2&&!still.matches&&time<duration?[.35,1.2,.7,0][Math.floor(t/115)%4]:0;
   drawAmandiHiker(id,x,hill(x),.72,1,t,mouth);
  }
 },[['PARAR EN AMANDI',showAmandiBriefing]],true,'staff-trail');
 const controls=app.querySelector('.story-buttons');
 const speech=app.querySelector('.speech');
 speech.dataset.speaker='2';
 speech.setAttribute('aria-live','polite');
 const clock=document.createElement('time');
 clock.className='place';clock.textContent=trailSavePoints.picnicEnd.time;
 app.querySelector('.story-scene').append(clock);
 controls.hidden=true;
 function queueLine(index){
  if(index===lines.length){
   sceneCue={delay:duration,action:()=>{
    clock.textContent='14:30';
    controls.hidden=false;
   }};
   return;
  }
  const [delay,copy]=lines[index];
  sceneCue={delay,action:()=>{
   speech.textContent=copy;
   queueLine(index+1);
  }};
 }
 queueLine(1);
}
function showAmandiBriefing(){globalThis.musicCue?.('amandi');
 specialScene('Mariño','Ya estamos en Amandi y voy a necesitar algo pa beber, que estoy reventao. Seguramente tendremos que recargar las botellas y alguna cosina más.',time=>{
  drawAmandiBackdrop(3,time);drawAmandiBar();
  ctx.save();ctx.translate(98,19);ctx.scale(4.1,4.1);
  drawPortraitBody(0,time,{side:1,hand:[9,11]});
  drawFace(0,0,people[0].skin,true,false,false,[.3,1.2,.6][Math.floor(time/125)%3]);
  ctx.restore();
 },[['CONTINUAR',()=>startAmandi()]]);
}
function startAmandi(save){
 amandi={...amandiStart,orders:[],paymentAsked:[],...save};
 amandiJoseWalk=null;amandiDeparted=null;
 setAmandiFollowers();mountAmandi();
}
function setAmandiFollowers(){
 amandiCamera=Math.max(0,Math.min(800,amandi.zone*200+amandi.x-100));
 amandiFollowers=staffHikers.filter(id=>id!==0).map((id,i)=>({id,x:amandi.zone*200+amandi.x-amandi.facing*(i+1)*amandiPartySpacing}));
}
function mountAmandi(){
 amandiInterview=false;
 amandiTarget=amandiSelected=amandiChoices=amandiCrossing=null;
 screen='amandi';app.dataset.screen=screen;
 app.innerHTML='<div class="map av-map amandi-map">'+canvas(200,180,amandiZones[amandi.zone])+'<div class="hud"></div><small class="place">AMANDI<br><time></time></small><div class="map-tools">'+saveButton('save-game')+'<button class="hint" aria-label="Pista">?</button>'+exitButton()+'</div><button class="edge west" aria-label="Caminar a la izquierda">‹</button><button class="edge east" aria-label="Caminar a la derecha">›</button></div><div class="gamepanel"><p class="dialogue" aria-live="polite"></p><div class="choices"></div><div class="controls"><div class="target-actions"></div></div><p class="save-feedback" role="status"></p></div>';
 prepareCanvas();
 app.querySelector('canvas').onclick=selectAmandiPlace;
 app.querySelector('.west').onclick=()=>moveAmandiZone(-1);
 app.querySelector('.east').onclick=()=>moveAmandiZone(1);
 app.querySelector('.leave').onclick=confirmExit;
 app.querySelector('.hint').onclick=()=>{if(!amandiCrossing&&amandi.hintPhase!==amandi.phase){amandi.hintPhase=amandi.phase;sayAmandi(amandiHint())}};
 app.querySelector('.save-game').onclick=saveAmandi;
 refreshAmandi();drawAmandi(gameNow());window.scrollTo(0,0);
}
function saveAmandi(){
 if(amandiCrossing)return;
 const status=app.querySelector('.save-feedback');
 try{
  localStorage.setItem(saveKey,JSON.stringify([{...amandi,scenario:'amandi',time:amandiTime(),keyPieces:amandi.key?3:2,savedAt:Date.now()},...readSavedGames()]));
  status.textContent='Partida guardada · '+amandiTime();
 }catch(error){status.textContent=saveFailureMessage(error)}
}
function amandiMissingPaymentReplies(){
 return Object.keys(amandiOrders).filter(id=>!amandi.paymentAsked.includes(id));
}
function amandiHint(){
 if(amandi.phase===0)return 'Pregunta qué quieren beber los cuatro amigos. Jose está en el puente.';
 if(amandi.phase===1)return 'Vuelve al puente y habla con el pescador.';
 if(amandi.phase===2)return amandiMissingPaymentReplies().length?'Pregunta a tus cuatro amigos si ya han pagado.':'Actúa en la puerta del Bar Caso para pagar.';
 if(!amandi.filled)return 'Espanta al cuervo y llena las botellas en la fuente.';
 if(!amandi.key)return 'Examina la capilla con atención. Un palo puede venirte bien.';
 return 'Actúa en el cartel del camino para seguir hacia Cuadonga.';
}
function amandiSpots(zone=amandi.zone){
 const spot=(id,name,kind,x,y)=>({id,name,kind,x,y});
 if(zone===0)return [spot('sign','Cartel a Cuadonga','object',115,115)];
 if(zone===1)return [spot('fountain','Fuente','object',91,116),...(!amandi.crowGone?[spot('cuervo','Cuervo','animal',119,103)]:[])];
 if(zone===2)return [spot('chapel','Capilla','object',100,112),spot('stick','Palo','object',148,118)];
 if(zone===4)return [spot('pescador','Pescador','human',130,99),...(!amandi.orders.includes('jose')?[spot('jose','Jose','human',83,104)]:[])];
 const spots=[spot('door','Puerta del Bar Caso','object',101,104)];
 if(amandi.phase<3){
  for(const [id,x,y] of [['pilo',amandi.phase===2?117:25,amandi.phase===2?137:149],['miguel',56,128],['vitor',85,149],['jose',20,105]]){
   if(id!=='jose'||(amandi.orders.includes('jose')&&!amandiJoseWalk))spots.push(spot(id,amandiOrders[id][0],'human',x,y));
  }
  spots.push(spot('rubia','Clienta de azul','human',143,135),spot('amiga','Clienta de malva','human',181,146));
 }
 return spots;
}
function amandiViewport(box){
 const scale=box.width/200;
 const height=box.height/scale;
 const yScale=Math.min(1,height/180);
 const extra=Math.max(0,height-180);
 return {scale,yScale,height,top:extra*.62,bottom:extra*.38};
}
function amandiWalkY(zone,x,y){
 const ramp=zone===4?Math.max(0,Math.min(1,(x-54)/24,(192-x)/16)):0;
 const ground=zone===4?105-ramp*6:zone===1?118:112;
 const result=Math.max(ground,Math.min(165-ramp*60,y));
 return zone===3?amandiSafePoint(x,result).y:result;
}
function amandiWorldRoute(start,end){
 const points=[start,end,...amandiTables.flatMap(r=>[[r.left-1,r.top-1],[r.right+1,r.top-1],[r.left-1,r.bottom+1],[r.right+1,r.bottom+1]].map(([x,y])=>({x:x+600,y})))];
 const clear=(a,b)=>amandiClearSegment({x:a.x-600,y:a.y},{x:b.x-600,y:b.y});
 const cost=points.map(()=>Infinity),prev=[],done=new Set();cost[0]=0;
 for(let k=0;k<points.length;k++){
  let u=-1;for(let i=0;i<points.length;i++)if(!done.has(i)&&(u<0||cost[i]<cost[u]))u=i;
  if(u<0||!Number.isFinite(cost[u])||u===1)break;done.add(u);
  for(let v=0;v<points.length;v++)if(v!==u&&clear(points[u],points[v])){
   const n=cost[u]+Math.hypot(points[u].x-points[v].x,points[u].y-points[v].y);
   if(n<cost[v]){cost[v]=n;prev[v]=u}
  }
 }
 if(!Number.isFinite(cost[1]))return [];
 const route=[];for(let i=1;i!==0;i=prev[i])route.unshift(points[i]);return route;
}
function amandiSetDestination(worldX,y){
 worldX=Math.max(8,Math.min(992,worldX));
 const zone=Math.floor(worldX/200),localX=worldX-zone*200;
 const safe=amandiSafePoint(amandi.x,amandi.y);if(amandi.zone===3)amandi.y=safe.y;
 const route=amandiWorldRoute({x:amandi.zone*200+amandi.x,y:amandi.y},{x:worldX,y:amandiWalkY(zone,localX,y)});
 amandiTarget=route.length?{...route.shift(),route}:null;
}
function selectAmandiPlace(event){
 if(amandiChoices)return;
 const box=event.currentTarget.getBoundingClientRect();
 const {scale,yScale,top}=amandiViewport(box);
 const x=(event.clientX-box.left)/scale+amandiCamera;
 const y=(event.clientY-box.top)/scale/yScale-top;
 const spots=[];
 for(let zone=0;zone<amandiZones.length;zone++)for(const p of amandiSpots(zone))spots.push({...p,x:p.x+zone*200});
 const spot=spots.filter(p=>Math.abs(x-p.x)<(p.kind==='object'?22:13)&&y>=p.y-(p.id==='chapel'?64:34)&&y<=p.y+10)
  .sort((a,b)=>Math.hypot(a.x-x,(a.y-y)*.6)-Math.hypot(b.x-x,(b.y-y)*.6))[0];
 if(!spot&&y<95)return;
 amandiSelected=spot?.id;
 const stand=spot?interactionStandPoint(spot,spots,amandi.zone*200+amandi.x,8,992,105,165):{x,y};amandiSetDestination(stand.x,stand.y);
 sayAmandi('');
}
function moveAmandiZone(dir){
 if(amandiChoices)return;
 amandiSelected=null;
 amandiSetDestination(amandi.zone*200+amandi.x+dir*140,amandi.y);
 sayAmandi('');
}
function sayAmandi(copy,choices=null){
 amandiChoices=choices;
 refreshAmandi(copy);
}
function refreshAmandi(copy=''){
 renderDialogue(copy);
 const speaker=Object.values(amandiOrders).find(([name])=>copy.startsWith(name+':'));
 if(speaker)app.querySelector('.dialogue .speech')?.setAttribute('data-speaker',speaker[1]);
 const marks=[amandi.phase>=1?2:0,amandi.phase>=2?2:0,amandi.phase>=4?2:amandi.phase===3?1:0];
 const hud=app.querySelector('.hud');
 hud.innerHTML=marks.map(mark=>mark===1?'<span class="half-cross">'+crossIcon(false)+'<span>'+crossIcon(true)+'</span></span>':crossIcon(mark===2)).join('');
 hud.setAttribute('aria-label',marks.filter(mark=>mark===2).length+' cruces completas'+(marks.includes(1)?' y media cruz':''));
 app.querySelector('.place time').textContent=amandiTime();
 app.querySelector('.west').hidden=amandi.zone===0;
 app.querySelector('.east').hidden=amandi.zone===4;
 app.querySelector('.controls').hidden=!!amandiChoices;
 app.querySelector('.save-game').disabled=!!amandiCrossing;
 if(typeof setHintBulbs==='function')setHintBulbs(app.querySelector('.hint'),1,amandi.hintPhase===amandi.phase?1:0);app.querySelector('.hint').disabled=!!amandiChoices||!!amandiCrossing||amandi.hintPhase===amandi.phase;
 const buttons=app.querySelector('.choices');
 buttons.replaceChildren();
 for(const [label,action] of amandiChoices??[]){
  const button=document.createElement('button');button.textContent=label;button.onclick=action;buttons.append(button);
 }
 updateAmandiAction();
}
function updateAmandiAction(){
 const spot=!amandiChoices&&!amandiTarget&&!amandiCrossing?(amandiSpots().find(p=>p.id===amandiSelected&&Math.hypot(p.x-amandi.x,p.y-amandi.y)<65)??nearbyMapSpot(amandiSpots(),amandi.x,amandi.y)):null;
 if(spot)amandi.dir=Math.sign(spot.x-amandi.x)||amandi.dir;actionPanel(spot,spot?.kind,interactAmandi);
}
function tickAmandi(now,elapsed){
 const dt=Math.min(65,Math.max(0,elapsed));
 amandi.y=amandiWalkY(amandi.zone,amandi.x,amandi.y);
 if(amandiJoseWalk!==null){
  amandiJoseWalk-=dt*.065;
  if(amandiJoseWalk<=620){amandiJoseWalk=null;updateAmandiAction()}
 }
 if(amandiTarget){
  const worldX=amandi.zone*200+amandi.x;
  const dx=amandiTarget.x-worldX,dy=amandiTarget.y-amandi.y,distance=Math.hypot(dx,dy);
  if(distance<.1){amandiTarget=amandiTarget.route?.length?{...amandiTarget.route[0],route:amandiTarget.route.slice(1)}:null;updateAmandiAction()}
  else{
   const step=Math.min(distance,dt*.11),nextX=worldX+step*dx/distance,oldZone=amandi.zone;
   amandi.zone=Math.max(0,Math.min(4,Math.floor(nextX/200)));amandi.x=nextX-amandi.zone*200;
   amandi.y=amandiWalkY(amandi.zone,amandi.x,amandi.y+step*dy/distance);
   if(Math.abs(dx)>.1)amandi.facing=Math.sign(dx);
   if(oldZone!==amandi.zone){app.querySelector('canvas').setAttribute('aria-label',amandiZones[amandi.zone]);refreshAmandi()}
  }
 }
 const cameraTarget=Math.max(0,Math.min(800,amandi.zone*200+amandi.x-100));
 amandiCamera+=(cameraTarget-amandiCamera)*(1-Math.exp(-dt/110));
 if(Math.abs(cameraTarget-amandiCamera)<.01)amandiCamera=cameraTarget;
 if((amandiTarget||amandiCrossing)&&now-lastFootstep>350){lastFootstep=now;playEffect('step')}
 if(amandi.phase>=3){
  const lead=amandiCrossing?.x??amandi.zone*200+amandi.x;
  for(const [i,follower] of amandiFollowers.entries()){
   const delta=lead-amandi.facing*(i+1)*amandiPartySpacing-follower.x;
   follower.x+=Math.sign(delta)*Math.min(Math.abs(delta),dt*.13);
  }
 }
 drawAmandi(now);
}
function interactAmandi(spot,action){
 const id=spot.id;
 if(action==='Examinar'){
  if(id==='chapel'){
   amandi.chapel=Math.min(2,amandi.chapel+1);
   sayAmandi(amandi.key||amandi.chapel===1?'La capilla tiene un pórtico de piedra y un pequeño campanario.':'Entre la reja y el suelo parece haber algo brillante.');
   return;
  }
  const descriptions={stick:'Un palo largo y fino, apoyado en el muro.',fountain:'Se oye el agua caer sobre la pila de piedra.',door:'La puerta está abierta. Dentro se oye la cafetera.',sign:'El trisquel señala el camino de la izquierda, hacia Cuadonga.',cuervo:'El cuervo bebe en la pila de la fuente.',pescador:'Tiene la caña apoyada en el pretil del puente.'};
  sayAmandi(descriptions[id]??spot.name+' está en la terraza del Bar Caso.');return;
 }
 if(action==='Hablar'){
  if(Object.hasOwn(amandiOrders,id)){
   if(amandi.phase===0){askAmandiDrink(id);return}
   if(amandi.phase===2){
    if(!amandi.paymentAsked.includes(id))amandi.paymentAsked.push(id);
    dialogueTurns(sayAmandi,['Mariño: ¿Ya pagaste?',spot.name+': '+amandiConversations[id][1]]);return;
   }
  }
  if(id==='pescador'&&amandi.phase===1){amandiFishingQuestion(0);return}
  if(id==='cuervo')playEffect('crow');
  const replies=amandiConversations[id];
  const reply=replies?.[Object.hasOwn(amandiOrders,id)?amandi.phase-1:Math.min(3,amandi.phase)];
  sayAmandi(id==='cuervo'?reply:spot.name+': '+(reply??'¡Buen camín!'));return;
 }
 if(id==='door'){
  if(amandi.phase===0){
   if(amandi.orders.length<4){sayAmandi('Primero pregunta a tus amigos qué van a tomar.');return}
    if(amandiJoseWalk!==null){sayAmandi('Jose ya viene hacia la mesa.');return}
   showAmandiWaiter(false);return;
  }
  if(amandi.phase===1){sayAmandi('Camarero: ¿Sabes por qué el peregrino lleva dos calcetines? ¡Porque uno solo se pierde seguro!');return}
  if(amandi.phase===2){
   const missing=amandiMissingPaymentReplies().map(id=>amandiOrders[id][0]);
   if(missing.length){
    sayAmandi('Antes de pagar, pregunta si ya han pagado a '+new Intl.ListFormat('es',{type:'conjunction'}).format(missing)+'.');
    return;
   }
   sayAmandi('¿Qué quieres hacer en la barra?',[['PAGAR',()=>showAmandiWaiter(true)],['PEDIR OTRA RONDA',()=>sayAmandi('Camarero: Con otra ronda os da la noche aquí.')],['VOLVER',()=>sayAmandi('')]]);
   return;
  }
  sayAmandi('Camarero: ¡Hasta la próxima, caminantes!');return;
 }
 if(id==='stick'){
  if(amandi.key){sayAmandi('El palo ya cumplió su misión.');return}
  if(amandi.chapel<2){sayAmandi('De momento puedes examinarlo.');return}
  sayAmandi('El palo cabe por debajo de la reja.',[['COGER PALO',showAmandiKeyRetrieval],['DEJARLO',()=>sayAmandi('')]]);
  return;
 }
 if(id==='cuervo'){
  if(amandi.phase<3){sayAmandi('Todavía queda un rato para llenar las botellas. Déjalo beber.');return}
  sayAmandi('El cuervo ocupa el borde de la fuente.',[['ESPANTAR AL CUERVO',()=>{
   amandi.crowGone=true;amandi.crowFlight=gameNow();amandiSelected=null;
   playEffect('crow');sayAmandi('El cuervo levanta el vuelo.');
  }],['DEJARLO BEBER',()=>sayAmandi('')]]);return;
 }
 if(id==='fountain'){
  if(amandi.filled){sayAmandi('Las botellas ya están llenas.');return}
  if(amandi.phase<3){sayAmandi('Volveremos con las botellas cuando salgamos del bar.');return}
  if(!amandi.crowGone){sayAmandi('El cuervo está bebiendo. Habrá que apartarlo primero.');return}
  sayAmandi('El caño de la fuente está libre.',[['RECARGAR BOTELLAS',()=>{
   amandi.filled=true;playEffect('success');sayAmandi('Botellas llenas. Ya podemos buscar el cartel hacia Cuadonga.');
  }],['AHORA NO',()=>sayAmandi('')]]);return;
 }
 if(id==='sign'){
  if(amandi.phase<3||!amandi.filled){sayAmandi(amandiHint());return}
  if(amandi.phase===3){amandi.phase=4;playEffect('success')}
  amandiDestinations();
 }
}
function askAmandiDrink(id){
 const [name,,reply]=amandiOrders[id];
 if(amandi.orders.includes(id)){sayAmandi(name+': '+reply);return}
 const {labels,correct}=amandiDrinkChoices[id];
 sayAmandi('Mariño: '+name+', ¿qué vas a tomar?',labels.map((label,index)=>[label,()=>{
  if(index!==correct){
   sayAmandi(name+': Eso no me apetece.',[['VOLVER A PREGUNTAR',()=>askAmandiDrink(id)]]);
   return;
  }
  amandi.orders.push(id);
  if(id==='jose'){
   sayAmandi(name+': '+reply,[['CONTINUAR',()=>{
    amandiJoseWalk=883;
    sayAmandi('Mariño: Ven con nosotros a la mesa.');
   }]]);
   return;
  }
  sayAmandi(name+': '+reply);
 }]));
}
function amandiDestinations(){
 sayAmandi('¿Hacia dónde seguimos?',[['A CUADONGA',()=>{
  if(!amandi.key){sayAmandi('Todavía falta la tercera pieza de la llave. Revisa la capilla.');return}
  showMiguelMinigameEntrance();
 }],['A CASA',()=>{
  sayAmandi('¿En serio? ¿Vas a abandonar tan pronto?',[['SEGUIR HACIA CUADONGA',amandiDestinations],['QUEDARME AQUÍ',()=>sayAmandi('')]]);
 }]]);
}
function amandiFishingQuestion(index){
 if(index===0){
  amandiInterview=true;amandiTarget=null;amandiSelected=null;
  amandi.zone=4;amandi.x=74;amandi.y=101;amandi.facing=1;
 }

 if(index>=amandiQuestions.length){
  sayAmandi('Mariño: Muchas gracias por la entrevista. ¡Buena pesca!',[['CONTINUAR',()=>{
   sayAmandi('Pescador: ¡Y buen camín, chavales!',[['CONTINUAR',()=>{
    amandiInterview=false;amandi.phase=2;playEffect('success');sayAmandi('');
   }]]);
  }]]);
  return;
 }
 const [question,answer]=amandiQuestions[index];
 sayAmandi('Mariño: '+question,[['CONTINUAR',()=>{
  sayAmandi('Pescador: '+answer,[[index+1<amandiQuestions.length?'SIGUIENTE':'DAR LAS GRACIAS',()=>amandiFishingQuestion(index+1)]]);
 }]]);
}

function showAmandiWaiter(paid){globalThis.musicCue?.('amandi');
 specialScene('Camarero',paid?'Muchas gracias, chavales, que tengáis un buen camín.':'Tomo nota, ahora os lo llevo.',time=>{
  rect(0,0,200,138,'#797958');
  for(const y of [27,52]){
   line([[0,y+2],[200,y+2]],'#493b34',4);
   for(let x=4;x<200;x+=11){
    rect(x,y-10,5,11,x%3?'#55724d':'#8b7044');rect(x+1,y-13,3,4,'#e8d6a1');
    rect(x+1,y-5,4,3,'#dcc98d');
   }
  }
  rect(139,71,48,25,'#adb8b3');rect(144,78,36,16,'#454c4d');rect(151,86,9,7,'#f0e1c2');
  rect(0,103,200,35,'#624735');rect(0,101,200,6,'#9f714e');
  const skin='#d6a17d';
  ctx.save();ctx.translate(94,31);ctx.scale(3.2,3.2);
  drawPortraitBody(-1,time,{side:1,hand:[11,24]},'#e2d3aa',skin);
  poly([[-6,2],[-4,-1],[4,-1],[6,2],[5,8],[2,11],[-2,11],[-5,8]],skin);
  line([[-6,2],[-4,0],[4,0],[6,2]],'#49362f',2);
  rect(-3.7,3.3,1.7,1.2,'#2d2927');rect(2,3.3,1.7,1.2,'#2d2927');
  poly([[-4,7],[-2,5.6],[0,6],[2,5.6],[4,7],[2,7.8],[0,7],[-2,7.8]],'#3a2924');
  line([[-1.6,8.5],[0,8.6+Math.sin(time/90)*.45],[1.6,8.5]],'#7d493c',.65);
  if(paid){rect(9.2,20.5,6.2,3.5,'#92ac78');rect(10.4,21.4,3.4,1.5,'#c7d7a4')}
  ctx.restore();
 },[[paid?'A CAMINAR':'MUCHAS GRACIAS',()=>{
  amandi.phase=paid?3:1;amandiJoseWalk=null;
  if(paid){setAmandiFollowers();amandiDeparted=gameNow()}
  playEffect(paid?'coins':'success');mountAmandi();
 }]]);
}
function showAmandiKeyRetrieval(){globalThis.musicCue?.('amandi');
 specialScene('Mariño','¡Aquí hay un trozo de la llave!',time=>{
  drawAmandiBackdrop(2,time);drawAmandiChapel();
  const progress=still.matches?1:Math.min(1,time/1100);
  const x=119+24*progress,y=120-13*progress;
  figure(0,150,133,1.12,-1,false,0,{plain:true,noPack:true});
  line([[144,108],[x,y]],'#9d6f48',2.2);
  poly([[x-4,y],[x+1,y-5],[x+4,y],[x,y+4]],'#f2c96b');
 },[['ENSAMBLAR LLAVE',assembleAmandiKey]]);
 const controls=app.querySelector('.story-buttons');
 controls.hidden=true;sceneCue={delay:1100,action:()=>{controls.hidden=false}};
}
function assembleAmandiKey(){globalThis.musicCue?.('amandi');
 amandi.key=true;
 playEffect('success');
 specialScene('Llave de la Cueva','¡Enhorabuena! Has encontrado la tercera pieza de la Llave de la Cueva. Aún quedan cinco. Reúnelas durante el Camín para poder entrar en la cueva.',time=>{
  rect(0,0,200,138,'#202d3c');ctx.save();ctx.translate(10,32);
  drawMagicKey(still.matches||time>=650?3:2);ctx.restore();
 },[['GUARDAR',saveAmandi],['CONTINUAR',mountAmandi]]);
}
function drawAmandiWorldBackdrop(time,top=0,bottom=0,camera=0){
 // One panorama and one ground surface span all five districts.
 ctx.save();ctx.translate(0,-top);mountains(1000,180+top,true);ctx.restore();
 for(let zone=0;zone<amandiZones.length;zone++){
  const offset=zone*200;
  for(const [x,y] of [[9,86],[31,74],[165,82],[193,88]])if(offset+x>camera-30&&offset+x<camera+230)tree(offset+x,y,true,Math.sin(time/1100)*1.35);
  if(zone>=2)for(const [x,y,w] of [[5,78,23],[30,84,26],[155,77,24],[178,82,30]]){
   if(offset+x+w<camera-4||offset+x>camera+204)continue;
   rect(offset+x,y-16,w,19,'#c1b78b');
   poly([[offset+x-3,y-15],[offset+x+w/2,y-28],[offset+x+w+3,y-15]],'#7b5746');
   rect(offset+x+5,y-10,4,6,'#58646a');
  }
 }
 const ridge=[],roadTop=[],roadBottom=[];
 for(let x=0;x<=1000;x+=10){
  ridge.push([x,91+Math.sin(x/73)*4+Math.sin(x/27)*2]);
  roadTop.push([x,108+Math.sin(x/95)*4]);
  roadBottom.push([x,148+Math.sin(x/82)*5]);
 }
 poly([...ridge,[1000,180+bottom],[0,180+bottom]],'#5f794d');
 poly([...roadTop,...roadBottom.reverse()],'#b39470');
 for(let i=0;i<325;i++){
  const x=seed(i+64)*1000,y=104+seed(i+41)*(75+bottom);
  if(x>=camera-4&&x<=camera+200)rect(x,y,1+seed(i+18)*3,.7,i%2?'#d7bb91':'#7e7b52');
 }
}
function drawAmandiBackdrop(zone,time,top=0,bottom=0){
 // Cinematic close-ups look at the same district of the continuous panorama.
 ctx.save();ctx.translate(-zone*200,0);drawAmandiWorldBackdrop(time,top,bottom,zone*200);ctx.restore();
}
function drawAmandiBar(){
 rect(39,37,117,73,'#d89131');
 rect(148,8,9,27,'#bb7129');rect(147,7,11,3,'#65483c');
 for(const x of [39,151])rect(x,36,5,73,'#ead4a6');
 poly([[31,38],[52,20],[106,17],[147,24],[164,39]],'#814c3d');
 for(let y=25;y<=37;y+=4)line([[46-(y-25)*.7,y],[145+(y-25)*1.1,y]],'#bf7754',1.2);
 rect(34,39,126,3,'#4b352c');
 for(const x of [62,115]){
  rect(x-3,45,20,27,'#f0dbaf');rect(x,48,14,22,'#703c33');
  rect(x+2,54,10,12,'#a6bdba');rect(x,48,14,6,'#a96344');
  line([[x,63],[x+14,63]],'#413738',1.2);
  for(let i=2;i<=12;i+=3)rect(x+i,63,.7,7,'#413738');
 }
 poly([[34,72],[151,72],[164,80],[34,80]],'#a45d46');
 for(let x=36;x<155;x+=5)line([[x,73],[x+4,79]],'#c48659',1.3);
 rect(34,80,130,3,'#593b31');
 rect(87,83,28,27,'#ebc38a');rect(92,84,19,26,'#44332f');rect(96,86,13,21,'#282b28');
 rect(126,85,17,16,'#e9c78f');rect(129,87,11,12,'#603f37');rect(131,88,7,8,'#758886');
 rect(51,87,31,11,'#514137');avLabel('BAR CASO',66.5,94.3,'#fff1c8',5.7);
 rect(39,108,117,3,'#ad916e');
 line([[158,100],[185,96]],'#735142',3);for(let x=159;x<186;x+=5)rect(x,94,2,11,'#886649');
}
function drawAmandiStone(x,y,w,h){
 rect(x,y,w,h,'#a6a391');
 for(let row=0;row<h/5;row++){
  const top=y+row*5;
  line([[x,top],[x+w,top]],'#757767',.6);
  for(let dx=row%2?4:11;dx<w;dx+=12)rect(x+dx,top,.65,4.6,'#757767');
 }
}
function drawAmandiChapel(){
 rect(54,61,95,48,'#e1dfcb');rect(57,65,88,17,'#b8b5a3');
 ctx.beginPath();ctx.moveTo(80,111);ctx.lineTo(80,88);ctx.arc(101,88,21,Math.PI,0);ctx.lineTo(122,111);ctx.fillStyle='#a38567';ctx.fill();
 ctx.beginPath();ctx.moveTo(85,111);ctx.lineTo(85,88);ctx.arc(101,88,16,Math.PI,0);ctx.lineTo(117,111);ctx.fillStyle='#36312d';ctx.fill();
 for(let x=88;x<=114;x+=4)rect(x,84,1,25,'#4f4942');
 for(const x of [51,145]){
  rect(x-1,66,7,40,'#a69e88');rect(x,69,2,34,'#c7bfa6');rect(x-3,104,11,7,'#8f8777');rect(x-2,65,9,4,'#d3c5a5');
 }
 poly([[43,62],[49,49],[145,48],[157,61]],'#875846');
 for(let x=48;x<149;x+=5)line([[x,50],[x+3,60]],'#ba805f',1.3);
 rect(43,61,114,4,'#513e34');
 rect(89,28,6,22,'#b3ac99');rect(107,28,6,22,'#b3ac99');
 poly([[86,30],[101,18],[116,30],[110,34],[101,25],[91,34]],'#a69b86');
 line([[101,10],[101,20]],'#5c5950',2);line([[97,14],[105,14]],'#5c5950',2);
 line([[101,29],[101,35]],'#594c3c',1.1);poly([[98,35],[104,35],[105,40],[107,42],[95,42],[97,40]],'#54463a');
 line([[62,101],[142,101]],'#594436',2);
 for(let x=62;x<=142;x+=5)rect(x,98,1.7,13,'#674f3c');
 line([[147,118],[152,93]],'#825c3b',2.3);
}
function drawAmandiFountain(time){
 rect(37,52,125,54,'#c3c0aa');
 ctx.beginPath();ctx.moveTo(42,106);ctx.lineTo(42,87);
 ctx.quadraticCurveTo(43,72,72,69);ctx.quadraticCurveTo(85,67,85,55);
 ctx.bezierCurveTo(86,39,113,39,114,55);ctx.quadraticCurveTo(114,66,130,69);
 ctx.quadraticCurveTo(156,71,157,87);ctx.lineTo(157,106);
 ctx.fillStyle='#e4dfca';ctx.fill();ctx.strokeStyle='#595747';ctx.lineWidth=2;ctx.stroke();
 rect(94,49,12,7,'#c7b89d');
 for(const x of [57,132]){rect(x,93,12,7,'#918b77');rect(x-1,91,14,3,'#b6ae96')}
 ctx.beginPath();ctx.moveTo(91,105);ctx.lineTo(91,78);ctx.arc(100,78,9,Math.PI,0);ctx.lineTo(109,105);
 ctx.fillStyle='#354342';ctx.fill();
 rect(98,78,9,2.5,'#bd9e62');
 poly([[74,100],[83,96],[117,96],[129,100],[126,110],[115,116],[85,116],[73,109]],'#858675');
 poly([[77,101],[87,98],[116,98],[125,102],[117,109],[86,109]],'#75b3b5');
 line([[106,83],[107,103]],'#a2dce0',1.1);
 rect(104+(time/140)%5,104,3,1,'#d2f2e7');
 if(!amandi.crowGone){
  const tilt=.2+Math.sin(time/350)*.12;
  ctx.save();ctx.translate(121,103);ctx.rotate(-tilt);
  poly([[-7,0],[-2,-6],[3,-5],[6,-2],[3,1],[-3,2]],'#222a36');
  poly([[-3,-5],[-7,-6],[-10,-2],[-13,-1],[-6,0]],'#202833');
  rect(-8,-4,1,1,'#cfb66b');ctx.restore();
 }else if(Number.isFinite(amandi.crowFlight)&&time-amandi.crowFlight<1500){
  const t=Math.max(0,time-amandi.crowFlight);
  drawRaven(121+t*.085,102-t*.062,.47,t);
 }
}
function drawAmandiBridge(time,bottom=0){
 poly([[105,76],[131,76],[158,112],[160,180+bottom],[106,180+bottom],[117,125]],'#4f929f');
 for(let i=0;i<12;i++){
  const y=81+(i*8+time*.020)%99,x=120+Math.sin(i)*11;
  line([[x,y],[x+15+i%4,y+1]],'#8dc5bf',1);
 }
 drawAmandiStone(9,87,178,45);
 ctx.save();ctx.beginPath();ctx.rect(9,86,178,47);ctx.moveTo(101,132);
 ctx.arc(132,132,31,Math.PI,0);ctx.lineTo(101,132);ctx.clip('evenodd');
 line([[6,85],[190,85]],'#c2baa4',5);
 ctx.restore();
 ctx.save();ctx.beginPath();ctx.moveTo(101,132);ctx.arc(132,132,31,Math.PI,0);
 ctx.closePath();ctx.clip();rect(99,101,65,32,'#4e8e99');
 line([[111,123],[153,125]],'#86b9b5',1.1);ctx.restore();
 line([[99,132],[102,120],[111,110],[121,103],[132,101],[144,104],[155,111],[162,121],[165,132]],'#dad0b5',2);
 drawStationPerson(130,99,'#465d72','bald',0,null,.85,.85);
 line([[135,90],[147,76],[158,68]],'#51392f',1.3);
 line([[158,68],[158+Math.sin(time/600)*2,143]],'#dacfc0',.45);
 rect(157,143,3,2,'#d87b5f');
}
function drawAmandiSign(){
 rect(112,80,5,36,'#755440');
 poly([[68,79],[83,68],[158,68],[158,90],[83,90]],'#b8b099');
 poly([[68,79],[83,73],[83,86]],'#c2786d');
 line([[84,69],[158,69]],'#ded0b3',1);
 rect(139,69,19,21,'#347fae');
 avLabel('A CUADONGA',111,81,'#3c3931',6.8);
 ctx.beginPath();ctx.arc(149,80,8.2,0,Math.PI*2);ctx.strokeStyle='#efcc7d';ctx.lineWidth=.9;ctx.stroke();
 for(let i=0;i<3;i++){
  ctx.save();ctx.translate(149,80);ctx.rotate(i*Math.PI*2/3);
  line([[0,0],[2,-1],[3,-3],[1,-4],[0,-3]],'#efcc7d',.75);ctx.restore();
 }
}
function drawAmandiClient(x,y,shirt,angry){
 const ink='#343038',skin='#e2b08b',shade='#bc846c',blonde=shirt==='#587c8b',hair=blonde?'#d7ad54':'#493331';
 ctx.save();ctx.translate(x,y-34);ctx.scale(.94,.94);
 // Hips rest on the chair seat; bent knees and shoes reach the ground.
 for(const side of [-1,1]){
  const hip=side*3.4,knee=side*6.4;
  line([[hip,24],[knee,29],[knee,34]],ink,4.6);
  line([[hip,24],[knee,29],[knee,34]],'#4d4b59',3.2);
  poly([[knee-2,33],[knee+2,33],[knee+3.4,35],[knee+3,36],[knee-2.5,36]],'#302d36');
 }
 poly([[-6,1],[-5,-2],[2,-3],[6,0],[7,13],[-7,13]],hair);
 poly([[-6,13],[-3,10],[3,10],[6,13],[6,25],[-6,25]],ink);
 poly([[-5.2,13],[-2.8,11],[2.8,11],[5.2,13],[4.8,24],[-4.8,24]],shirt);
 rect(-1.7,8,3.4,4,shade);rect(-1.4,8,2.8,3.3,skin);
 line([[-3,11],[-1.2,13],[1.2,13],[3,11]],'#ead9b4',.7);
 line([[-4.5,24],[4.5,24]],'#b2a183',.6);
 for(const side of [-1,1]){
  line([[side*5,13],[side*7.5,20],[side*2.7,23]],ink,3.8);
  line([[side*5,13],[side*6.5,16]],shirt,3);
  line([[side*6.5,16],[side*7,20],[side*2.7,23]],skin,2.3);
  drawHand(side*2.7,23,skin,-side,false,.85);
 }
 poly([[-5,1],[-3.7,-.9],[2.8,-1.2],[5,1],[4.7,7],[2.8,10],[0,11],[-3,9.5],[-4.9,6.5]],ink);
 poly([[-4.2,1.3],[-3.1,-.1],[2.5,-.4],[4.3,1.4],[4,6.7],[2.4,9.1],[0,10],[-2.6,8.7],[-4.2,6]],skin);
 line([[0,4],[-.5,6],[.6,6.2]],shade,.65);
 for(const side of [-1,1]){
  const xx=side*2.2;rect(xx-.9,3.3,1.8,1.15,'#fff0d9');rect(xx-.2,3.3,.7,1.15,blonde?'#52786e':'#62513f');
  line([[xx-1,angry?(side<0?1.5:2.1):2],[xx+1,angry?(side<0?2.1:1.5):1.9]],hair,.65);
  rect(side*4.6,6.6,.8,1.4,'#e6c46f');
 }
 line([[-1.6,8],[0,angry?7.5:8.6],[1.6,8]],'#a45662',.75);
 poly([[-5,4],[-5.7,.3],[-3.5,-2.5],[1,-3],[4.7,-1.5],[5.5,2],[4.7,5],[3.6,1.8],[.5,.4],[-2.8,1],[-4,4]],hair);
 line([[-3.5,-1],[0,-1.8],[3.5,-.4]],blonde?'#f2d082':'#795349',.8);
 ctx.restore();
}
function drawAmandiChair(x,y,facing){
 ctx.save();ctx.translate(x,y);ctx.scale(facing,1);
 rect(-10,-15,3,15,'#523a30');rect(7,-11,2.6,12,'#523a30');
 rect(-11,-29,3,20,'#604234');rect(-11,-29,10,3,'#bd946d');
 rect(-11,-24,10,2,'#9e7350');
 poly([[-11,-14],[2,-16],[11,-12],[1,-9],[-11,-11]],'#d5a575');
 line([[-10,-11],[1,-9],[11,-12]],'#643e30',1.5);
 ctx.restore();
}
function drawAmandiTable(x,y,width){
 const left=x-width/2,right=x+width/2;
 rect(left+8,y+2,3,17,'#50352c');rect(right-11,y+2,3,17,'#50352c');
 rect(left+5,y-2,width-10,9,'#78523b');
 poly([[left,y],[left+8,y-9],[right-7,y-9],[right,y],[right-6,y+3],[left+6,y+3]],'#c99867');
 line([[left+6,y+3],[right-6,y+3]],'#53392f',1.7);
 line([[left+7,y-4],[right-7,y-4]],'#a3714c',.9);
}
function drawAmandiSeatedFriend(id,x,y,now,cup,armPose=null){
 ctx.save();ctx.translate(x,y-30);ctx.scale(.84,.84);
 const p=people[id],skin=p.skin;
 for(const side of [-1,1]){
  const dx=side*4;
  line([[dx,25],[dx+side*4,34],[dx+side*4,38]],'#323034',6);
  line([[dx,25],[dx+side*4,34],[dx+side*4,38]],p.pants,4.3);
  rect(dx+side*4-2,37,6,3,id===3?'#ae7647':'#493c33');
 }
 const sip=cup&&!still.matches?Math.max(0,Math.sin(now/470+id)):0;
 const hand=[10-sip*4,21-sip*10];
 portraitLowerBodyReady=true;drawPortraitBody(id,now,armPose??(cup?{side:1,hand}:null));
 drawFace(id,0,skin,true);
 if(cup){rect(hand[0]-1,hand[1]-6,4,6,cup);rect(hand[0]-1,hand[1]-6,4,1,'#f1deb8')}
 ctx.restore();
}
function drawAmandiTerrace(now){
 const peopleAtBar=amandiSpots(3);
 for(const [x,y,facing] of [[25,151,1],[56,132,-1],[85,151,-1],[143,137,1],[181,147,-1]])drawAmandiChair(x,y,facing);
 if(amandi.phase<3){
  for(const x of [31,35,39,43]){
   line([[x+2,103],[x+7,84]],'#a97550',.9);
   rect(x,94,5,9,'#76654b');
   rect(x+.6,95,3.4,1.4,'#a7956c');
  }
 }
 if(amandi.phase<2){
  const drink=amandi.phase===1?'#a84f3f':null;
  amandiLayer(128,()=>drawAmandiSeatedFriend(1,56,128,now,drink),true);
 }
 amandiLayer(150,()=>drawAmandiTable(55,133,49),true);amandiLayer(152,()=>drawAmandiTable(162,135,47),true);
 if(amandi.phase<3){
  for(const person of peopleAtBar.filter(p=>p.id in amandiOrders)){
   const id=amandiOrders[person.id][1];
   if(amandi.phase<2&&person.id==='miguel')continue;
   if(amandi.phase<2&&person.id!=='jose'){
    const drink=amandi.phase===1?{pilo:'#eeb761',vitor:'#843d53'}[person.id]:null;
    amandiLayer(person.y,()=>drawAmandiSeatedFriend(id,person.x,person.y,now,drink),true);
   }else amandiLayer(person.y,()=>figure(id,person.x,person.y,.86,1,false,0,
    person.id==='jose'&&amandi.phase===1?{noPack:true,amandiDrink:'#9dcdd2',time:now/1000}:{plain:true,noPack:true},
    person.id==='pilo'&&amandi.phase===2),true);
  }
  amandiLayer(135,()=>drawAmandiClient(143,135,'#587c8b',amandi.phase===2),true);
  amandiLayer(146,()=>drawAmandiClient(181,146,'#926385',amandi.phase===2),true);
 }else if(amandiDeparted!==null){
  const leaving=(now-amandiDeparted)*.045;
  if(leaving<65)for(const [x,y,shirt] of [[143,135,'#587c8b'],[181,146,'#926385']]){
   amandiLayer(162,()=>drawStationPerson(x+leaving,162,shirt,shirt==='#587c8b'?'blonde':'long',Math.sin(now/115)*1.4,null,1.05,1.05),true);
  }
 }
}
function drawAmandiZone(zone,now,top,bottom){
 if(zone===0)drawAmandiSign();
 if(zone===1)drawAmandiFountain(now);
 if(zone===2)drawAmandiChapel();
 if(zone===3){drawAmandiBar();drawAmandiTerrace(now)}
 if(zone===4){
  drawAmandiBridge(now,bottom);
  if(!amandi.orders.includes('jose'))figure(2,83,104,.83,1,false,0,{plain:true,noPack:true});
 }
}
function drawAmandi(now){
 const field=ctx.canvas,box=field.getBoundingClientRect();
 if(!box.width||!box.height)return;
 const {height,yScale,top,bottom}=amandiViewport(box);
 const pixels=Math.max(1,Math.round(height*density));
 if(field.height!==pixels)field.height=pixels;
 ctx.setTransform(density,0,0,density,0,0);
 ctx.imageSmoothingEnabled=false;
 const camera=amandiCamera;
 const x=amandi.zone*200+amandi.x,y=amandi.y;
 const walking=amandiTarget!==null;
 ctx.save();ctx.scale(1,yScale);ctx.translate(-camera,top);
 amandiDepthQueue=[];
 drawAmandiWorldBackdrop(now,top,bottom,camera);
 for(let zone=Math.max(0,Math.floor(camera/200)-1);zone<amandiZones.length&&zone*200<camera+400;zone++){
  ctx.save();ctx.translate(zone*200,0);
  drawAmandiZone(zone,now,top,bottom);ctx.restore();
 }
 if(amandiJoseWalk!==null){
  const joseY=amandiJoseWalk>=800?104:104+Math.sin((800-amandiJoseWalk)/180*Math.PI)*18;
  figure(2,amandiJoseWalk,joseY,.82,-1,false,Math.sin(now/120)*1.3,{plain:true,noPack:true});
 }
 if(amandi.phase>=3){
  for(const [i,follower] of amandiFollowers.entries()){
   const moving=Math.abs(x-amandi.facing*(i+1)*amandiPartySpacing-follower.x)>2;
   const followerZone=Math.floor(follower.x/200);
   const followerY=amandiWalkY(followerZone,follower.x-followerZone*200,followerZone===3?162:y);
   if(follower.id===4&&amandi.zone===3&&amandiDeparted!==null&&now-amandiDeparted<1350){
    amandiLayer(followerY,()=>figure(4,follower.x,followerY,.79,1,false,0,{amandiShrug:true,time:(now-amandiDeparted)/1000}));
   }else amandiLayer(followerY,()=>drawAmandiHiker(follower.id,follower.x,followerY,.79,amandi.facing,moving?now:0));
  }
  amandiLayer(y,()=>drawAmandiHiker(0,x,y,.86,amandi.facing,walking?now:0));
 }else if(amandiInterview){
  amandiLayer(y,()=>drawAmandiInterview(x,y,now));
 }else amandiLayer(y,()=>figure(0,x,y,.86,amandi.facing,false,walking?Math.sin(now/105)*1.8:0,{plain:true,noPack:true}));
 const layers=amandiDepthQueue;amandiDepthQueue=null;
 for(const layer of layers.sort((a,b)=>a.depth-b.depth))layer.draw();
 ctx.restore();
}

function drawAmandiInterview(x,y,now){
 const scale=.86,head=-Math.round(people[0].height/4);
 const hands={[-1]:[14,head+15],1:[19,head+14]};
 figure(0,x,y,scale,1,false,0,{plain:true,noPack:true,hands,elbows:{[-1]:[0,head+24],1:[13,head+23]},gripSides:[-1,1]});
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
 // Landscape phone held steadily at eye level, camera aimed toward the fisherman.
 rect(12,head+7,11,7,'#18252e');rect(13,head+8,9,5,'#8dc6ce');
 rect(14,head+9,6,3,'#456c76');rect(21,head+8,1,1,'#ed5f54');
 line([[13,head+7],[22,head+7]],'#d6e0d8',.5);
 drawHand(14,head+15,people[0].skin,1,true,.8);drawHand(19,head+14,people[0].skin,-1,true,.8);
 ctx.restore();
}
