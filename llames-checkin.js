// Misión 2: tres excusas, recepción y habitaciones de la Posada.
let llamesReceptionArrival=null;
function llamesMapZone(){return llames.room==='reception'?0:llames.room==='upstairs'?llames.insideZone:llames.zone}
function llamesHint(){
 if(llames.phase===0)return 'Pregunta por las habitaciones a Pilo y Mariño en la terraza, Jose en la plaza y Vítor bajo el tendejón. Escucha las cuatro intervenciones de cada conversación.';
 if(llames.phase===2)return llames.room==='upstairs'?'Pilo duerme y Mariño mira el móvil. El baño está a la izquierda y la cama de Miguel con su ventana a la derecha; la puerta central lleva a recepción.':'Ya puedes subir. Usa ACTUAR en el cartel HABITACIONES, a la derecha del mostrador.';
 if(llames.room!=='reception')return 'Entra en la Posada. Los demás ya han subido a las habitaciones.';
 if(llames.mustExit)return 'Has dicho que vas a buscar el carné. Sal por la puerta y vuelve a recepción.';
 return llames.motherVisible?'Habla con la recepcionista para continuar el check in.':'Toca el timbre del mostrador para llamar a la recepcionista.';
}
function enterLlamesReception(){
 llamesReceptionArrival=null;
 Object.assign(llames,{room:'reception',x:98,y:160,dir:1,motherVisible:llames.walkStage==='idle'&&(llames.phase>=2||llames.excuses===0||llames.mustExit)});resetLlamesInterior();
 if(llames.walkStage==='returning')beginLlamesReceptionParty();
}
function resetLlamesInterior(){llamesTarget=llamesSelected=llamesChoices=null;llamesCamera=llamesMapZone()*200;mountLlames()}
function leaveLlamesReception(){
 llamesReceptionArrival=null;llamesReceptionParty=null;
 const step=llames.mustExit?llames.excuses:0;
 Object.assign(llames,{room:'outside',zone:3,x:117,y:157,dir:1,mustExit:false,motherVisible:false});resetLlamesInterior();
 if(step===1||step===2)showLlamesExcuseThought(step,-1);
}
function showLlamesExcuseThought(round,step){
 const lines=round===1?['No pienso ceder mis datos personales a ningún desconocido.','Tengo que burlar a la vieja de alguna manera.']:['Esta vieja es dura de roer.','No sé cómo puedo escaquearme esta vez.'];
 specialScene('Miguel',step<0?'':lines[step],drawLlamesMiguelPortrait,[[step===1?'VOLVER':'HABLAR',()=>step===1?mountLlames():showLlamesExcuseThought(round,step+1)]],true,'anayo-portrait',180);app.querySelector('.speech')?.setAttribute('data-speaker','1');
}
function llamesInsideSpots(){
 const s=(id,name,kind,x,y=149,height=36)=>({id,name,kind,x,y,height});
 if(llames.room==='reception'){
  const out=[s('receptionExit','Puerta de salida','object',18,147,51),s('bell','Timbre de recepción','object',88,124,30),s('roomsSign','Cartel HABITACIONES','object',170,135,80)];
  if(llames.motherVisible)out.push(s('receptionMother','Recepcionista','human',113,129,42));return out;
 }
 if(llames.insideZone===2)return [s('miguelBed','Cama de Miguel','object',62,143,41),s('miguelSocket','Enchufe','object',16,127,24),s('miguelWindow','Ventana de Miguel','object',146,128,85)];
 return llames.insideZone===0?[s('sink','Lavabo','object',29,132,34),s('toilet','Inodoro','object',83,143,38),s('shower','Ducha','object',151,139,70)]:[s('sleepingPilo','Pilo','human',46,135,42),s('phoneMarino','Mariño','human',109,138,46),s('bedroomExit','Puerta a recepción','object',180,128,84),s('bedroomBed','Camas','object',75,148,34)];
}
function moveLlamesInside(dir){
 if(llames.room!=='upstairs'||llamesChoices||llamesTarget?.crossing||llames.insideZone+dir<0||llames.insideZone+dir>2)return;
 llames.dir=dir;llamesSelected=null;llamesTarget={x:(llames.insideZone+dir)*200+100,y:160,crossing:true};clearLlamesText();refreshLlames();
}
function tickLlamesInside(now,elapsed){
 if(tickLlamesReceptionParty(now))return;
 if(llamesReceptionArrival&&now-llamesReceptionArrival.start>=llamesReceptionArrival.duration){llamesReceptionArrival=null;llames.motherVisible=true;llamesChoices=null;finishLlamesBell()}
 const dt=Math.max(0,Math.min(100,elapsed));
 if(llamesTarget&&!llamesChoices){const dx=llamesTarget.x-(llamesMapZone()*200+llames.x),dy=llamesTarget.y-llames.y,d=Math.hypot(dx,dy),pace=Math.min(d,dt*.115);
  if(d<1){llamesTarget=null;refreshLlames()}else{const next=llamesMapZone()*200+llames.x+dx*pace/d,zone=Math.max(0,Math.min(2,Math.floor(next/200)));if(llames.room==='upstairs')llames.insideZone=zone;llames.x=next-llamesMapZone()*200;llames.y+=dy*pace/d;if(Math.abs(dx)>1)llames.dir=Math.sign(dx);if(now-lastFootstep>350){playEffect('step');lastFootstep=now}refreshLlames()}
 }
 const target=llames.room==='upstairs'?Math.max(0,Math.min(400,llamesMapZone()*200+llames.x-100)):0;llamesCamera+=(target-llamesCamera)*(1-Math.exp(-dt/145));updateLlamesActions();drawLlames(now);
}
function llamesConversation(lines,onEnd,index=0){llamesSay(lines[index],[[index===lines.length-1?'CONTINUAR':'HABLAR',()=>{if(index<lines.length-1)llamesConversation(lines,onEnd,index+1);else{llamesChoices=null;onEnd()}}]])}
function talkLlamesReception(){
 if(llames.phase>=2){llamesSay('Señora: Puedes subir, pero acuérdate de bajarme el carné.');return}
 if(llames.mustExit){llamesSay('Señora: Anda, ve a buscar el carné. Aquí te espero.');return}
 if(llames.excuses===0){llamesConversation(['Miguel: He calculado las combinaciones: C(5,2) son diez posibilidades. Y si ordenamos a los cinco, tenemos ciento veinte permutaciones…','Señora: Ya subieron y tan instalaos. Tengo los carnés de todos, pero me falta el tuyo.'],offerLlamesExcuse);return}
 llamesConversation(['Señora: ¿Trajiste el carné, Miguel?'],offerLlamesExcuse);
}
const llamesExcuseLines=['Voy buscar el carné que lo tengo en la mochila afuera.','Ay, qué tonto, es que me entretuve hablando con los turistas y se me olvidó.','No encuentro la mochila, me la debieron de subir los amigos. Ya se lo bajo ahora.'];
const llamesAbsurdExcuses=[
 [['El DNI se quedó atrapado en una ecuación de segundo grado.','Pues despeja la ecuación y tráeme el carné.'],['Lo tiene un trasgu que está renovando mi identidad.','Cuando termine el trasgu, me lo traes. Sin cuentos, Miguel.']],
 [['Un caballo se lo comió y ahora está empadronado a mi nombre.','Pues el caballo no es quien duerme aquí. Necesito tu carné.'],['Mi carné solo aparece cuando Mercurio está retrógrado.','Aquí hacemos el check in todos los días, esté Mercurio como esté.']],
 [['Mi DNI es cuántico: si lo miro, cambia de número.','Pues procura que se quede quieto mientras lo apunto.'],['Lo mandé por fax al Nuberu, que me lo está plastificando.','¡Lo que me faltaba! Déjate de nubes y dime dónde tienes el carné.']]
];
function offerLlamesExcuse(){
 const round=llames.excuses;if(round>=3)return;
 const options=llamesAbsurdExcuses[round].map(([label,reply])=>[label,()=>llamesSay('Señora: '+reply,[['VOLVER A INTENTAR',offerLlamesExcuse]])]);
 options.splice([1,2,0][round],0,[llamesExcuseLines[round],giveLlamesExcuse]);llamesSay('',options);
}
function giveLlamesExcuse(){
 const next=llames.excuses+1;if(next>3||llames.mustExit)return;
 llames.excuses=next;llamesChoices=null;
 if(next<3){llames.mustExit=true;llamesSay(next===1?'Señora: Pues ve a por él y me lo traes.':'Señora: ¡Ay, Miguel! A ver si esta vez no te entretienes.',[['SALIR',leaveLlamesReception]]);return}
 llamesConversation(['Señora: ¡Anda, sube de una vez! Pero bájame el carné en cuanto encuentres la mochila.'],()=>{llames.phase=2;llames.hintUsed=false;llames.mustExit=false;llamesSay('');playEffect('success')});
}
function interactLlamesInside(spot,verb){
 playEffect('tap');
 if(verb==='Examinar'){
  const descriptions={miguelSocket:'Un enchufe de pared junto a la cama de Miguel. Está libre.',miguelBed:'La cama de Miguel, con cabecero de hierro y una colcha clara.',miguelWindow:llames.windowOpen?'La ventana está abierta. Entra aire fresco y se ve el paisaje de Llames.':'Una ventana de madera cerrada. Puede abrirse para que entre aire fresco.',receptionExit:'La puerta de entrada y salida de la Posada.',bell:'Un timbre de sobremesa para llamar a recepción.',roomsSign:'HABITACIONES. Una flecha apunta hacia arriba, por las escaleras.',receptionMother:'La recepcionista es la madre de Esther. Espera detrás del mostrador. No se le olvida lo del DNI.',sleepingPilo:'Pilo está tumbado en la cama, profundamente dormido.',phoneMarino:'Mariño descansa en la cama mirando el móvil.',bedroomBed:'Camas con colchas claras y cabeceros de hierro, junto a la pared de piedra.',bedroomExit:'La puerta baja a la recepción. El baño queda a la izquierda.',sink:'Un lavabo blanco sobre un mueble de madera.',toilet:'El inodoro está junto a la ducha.',shower:'Una ducha con mampara y azulejos de tonos cálidos.'};llamesSay(descriptions[spot.id]);return;
 }
 if(llamesWalkInsideInteraction(spot,verb))return;
 if(verb==='Hablar'){
  if(spot.id==='receptionMother'){talkLlamesReception();return}
  llamesSay(spot.id==='sleepingPilo'?'Pilo: Zzz… · Miguel: Mejor lo dejo dormir.':'Mariño: Ya nos instalamos. Pilo cayó rendido en cuanto tocó la cama.');return;
 }
 if(spot.id==='receptionExit'){leaveLlamesReception();return}
 if(spot.id==='bell'){
  if(llames.walkStage!=='idle'){llamesSay('Miguel: Ya no está la recepcionista. Mejor seguimos con lo nuestro.');return}
  if(llames.motherVisible){finishLlamesBell();return}
  llamesReceptionArrival={start:gameNow(),duration:(196-113)/.065};llamesChoices=[];refreshLlames();drawLlames(gameNow());return;
 }
 if(spot.id==='roomsSign'){
  if(llames.phase<2){llamesSay('Miguel: Tengo que terminar el check in antes de subir.');return}
  if(llames.volvoPlatePhotographed!==true){llamesSay('Miguel: Creo haber visto algo raro cerca de la iglesia. Voy a echar un vistazo.');return}
  Object.assign(llames,{room:'upstairs',insideZone:1,x:156,y:160,dir:-1});resetLlamesInterior();if(llames.walkStage==='returning')finishLlamesWalk();return;
 }
 if(spot.id==='bedroomExit'){enterLlamesReception();return}
 if(spot.id==='miguelWindow'){llames.windowOpen=!llames.windowOpen;llamesSay(llames.windowOpen?'Miguel abre la ventana. Entra una brisa fresca.':'Miguel cierra la ventana.');drawLlames(gameNow());return}
 if(spot.id==='miguelSocket'){llamesSay('Miguel: Aquí podría enchufar un cargador.');return}
 if(spot.id==='miguelBed'){llamesSay('Miguel: Esta cama es la mía.');return}
 llamesSay({sink:'Miguel se lava las manos.',toilet:'Miguel: Ahora mismo no hace falta.',shower:'Miguel: Una ducha va a venir de maravilla después de tanto caminar.',bedroomBed:'Miguel: Pilo ya se adelantó a descansar.'}[spot.id]??'');
}
function finishLlamesBell(){
 if(llames.phase<2&&!llames.mustExit)talkLlamesReception();else llamesSay(llames.phase>=2?'Señora: Puedes subir. ¡Y no te olvides del carné!':'Señora: Ve a buscar el carné, Miguel.');
}
function drawLlamesInside(now){
 const box=ctx.canvas.getBoundingClientRect();if(!box.width||!box.height)return;const {height,yScale,top,bottom}=anayoViewport(box);if(ctx.canvas.height!==Math.round(height*density))ctx.canvas.height=Math.round(height*density);
 ctx.setTransform(density,0,0,density,0,0);ctx.imageSmoothingEnabled=false;ctx.save();ctx.scale(1,yScale);ctx.translate(0,top);
 rect(0,-top,200,180+top+bottom,'#c7aa7c');rect(0,134,200,46+bottom,'#927552');ctx.translate(-llamesCamera,0);
 if(llames.room==='reception')drawLlamesReceptionRoom(now,top,bottom);
 else for(let zone=Math.floor(llamesCamera/200);zone<=Math.min(2,Math.floor((llamesCamera+200)/200));zone++){ctx.save();ctx.translate(zone*200,0);ctx.beginPath();ctx.rect(0,-top,200,180+top+bottom);ctx.clip();zone===0?drawLlamesBathroom(now,top,bottom):zone===1?drawLlamesBedroom(now,top,bottom):drawLlamesMiguelRoom(now,top,bottom);ctx.restore()}
 drawLlamesReceptionParty(now);
 figure(1,llamesMapZone()*200+llames.x,llames.y,.87,llames.dir,false,(llamesTarget||llamesReceptionParty?.entering)&&!still.matches?Math.sin(now/110)*1.5:0,{plain:true,noPack:true});ctx.restore();
}
function llamesInteriorFloor(top,bottom){
 rect(0,-top,200,134+top,'#d9b986');rect(0,134,200,46+bottom,'#aa845d');
 for(let y=136;y<185+bottom;y+=8)line([[0,y],[200,y]],'#896847',.5);
 for(let row=0;row<8+bottom/8;row++)for(let x=(row%2)*18;x<200;x+=36)line([[x,134+row*8],[x,142+row*8]],'#896847',.5);
}
function drawLlamesReceptionRoom(now,top,bottom){
 llamesInteriorFloor(top,bottom);llamesStone(37,34,101,83);rect(0,-top,200,7,'#70513b');for(const x of [30,143])rect(x,-top,3,134+top,'#8e6745');
 // The entrance and stairs are distinct, large interaction areas.
 anayoDoor(7,147,23,51);avLabel('SALIDA',18,91,'#5a493b',4);
 for(let i=0;i<8;i++){const y=139-i*6,x=148+i*3;rect(x,y,52-i*3,6,'#a0825b');line([[x,y],[200,y]],'#624e38',.8)}
 line([[148,129],[177,81],[198,81]],'#6b4c32',2);for(let i=0;i<5;i++)line([[151+i*6,125-i*10],[151+i*6,138-i*6]],'#76583c',1);
 rect(148,58,50,21,'#576850');avLabel('HABITACIONES',173,72,'#fff0c8',4.2);line([[173,66],[173,59],[170,62],[173,59],[176,62]],'#fff0c8',1);
 if(llames.motherVisible||llamesReceptionArrival){const saved=llames.mother,t=llamesReceptionArrival?Math.min(1,(now-llamesReceptionArrival.start)/llamesReceptionArrival.duration):1;llames.mother={x:196+(113-196)*t,y:126,walk:t<1};drawLlamesMother(now);llames.mother=saved}
 rect(49,120,88,22,'#74523c');rect(45,115,96,7,'#aa865b');for(const x of [53,94])rect(x,125,34,12,'#805e44');
 // Half-size bell, anchored to the countertop; retain its comfortable touch target.
 ctx.save();ctx.translate(88,115);ctx.scale(.5,.5);ctx.translate(-88,-115);
 ctx.beginPath();ctx.ellipse(88,116,14,2.4,0,0,Math.PI*2);ctx.fillStyle='#513e32';ctx.fill();
 rect(76,112,24,3,'#233441');rect(78,111,20,1.3,'#e1bd6e');
 ctx.beginPath();ctx.ellipse(88,111,9,7.2,0,Math.PI,0);ctx.fillStyle='#273e49';ctx.fill();
 ctx.beginPath();ctx.ellipse(88,110.8,7.8,5.8,0,Math.PI,0);ctx.fillStyle='#cbdadd';ctx.fill();
 line([[82,109],[84,106],[88,105.5]],'#fff9d8',1.3);line([[91,107],[94,110]],'#7e9ba8',1.2);
 rect(87,100,2,4,'#a9b9ba');rect(84.5,99,7,2.5,'#f2cd72');rect(85,99,5,.7,'#fff0c1');
 ctx.restore();
 rect(76,123,24,7,'#293c45');avLabel('TIMBRE',88,128,'#f5df9e',3.7);
 rect(57,58,70,19,'#755c40');avLabel('RECEPCIÓN',92,70,'#f5dfb2',6);rect(64,91,16,19,'#e1d3ac');line([[67,96],[77,96]],'#a89774',.5);
}
function drawLlamesBed(x,y,w){
 // Iron headboard, mattress and stitched pale quilt.
 for(let xx=x;xx<=x+w;xx+=8)line([[xx,y-31],[xx,y]],'#3e3b32',.9);
 line([[x,y],[x,y-32],[x+w,y-32],[x+w,y]],'#37392f',1.5);
 poly([[x,y-2],[x+w,y-2],[x+w+9,y+33],[x-8,y+33]],'#b8bca7');poly([[x+2,y],[x+w-2,y],[x+w+5,y+29],[x-5,y+29]],'#d5d3b9');
 for(let i=0;i<9;i++)line([[x+2+i*w/10,y+3],[x-3+i*(w+8)/10,y+28]],'#b0bba6',.45);
 rect(x+3,y-3,w-6,9,'#e8e1c8');for(const xx of [x-5,x+w+3])rect(xx,y+32,2,5,'#62513b');
}
function drawLlamesRestingFriend(id,x,y,phone,now){
 ctx.save();ctx.translate(x,y);ctx.scale(.85,.85);
 // Full reclining figure, with bent legs under the blanket.
 poly([[-8,13],[8,13],[10,29],[-8,29]],people[id].shirt);rect(-6,29,5,13,people[id].pants);rect(2,29,5,13,people[id].pants);rect(-6,41,6,3,'#493f35');rect(2,41,6,3,'#493f35');
 drawFace(id,0,people[id].skin,false);for(const d of [-1,1])line([[d*8,16],[d*11,24],[d*4,26]],people[id].skin,3);
 if(phone){rect(4,21,6,10,'#29353b');rect(5,22,4,7,'#8bacb5')}else{rect(-4,5.3,4,2,people[id].skin);rect(1,5.3,4,2,people[id].skin);line([[-3.4,6],[-1,6]],'#564534',.5);line([[1.7,6],[4,6]],'#564534',.5);avLabel('Z',13+Math.sin(now/700),-6,'#675b50',5)}
 ctx.restore();
}
function drawLlamesBedroom(now,top,bottom){
 llamesInteriorFloor(top,bottom);llamesStone(0,39,144,75);for(const y of [-top,18,40]){rect(0,y,200,3,'#805535');line([[0,y+3],[200,y+3]],'#b58957',1)}
 for(const x of [151,192]){rect(x,43,4,78,'#805a39')}rect(155,45,36,74,'#b89862');rect(159,49,27,64,'#dac395');rect(159,51,2,60,'#6c4d34');
 drawLlamesBed(13,111,53);drawLlamesBed(77,114,52);
 rect(131,105,14,21,'#7d5539');rect(129,103,18,3,'#ad8858');rect(135,91,3,11,'#aa8c54');poly([[130,93],[134,84],[139,84],[143,93]],'#f5cf7a');
 drawLlamesBedroomFriends(now);
 // Left-hand opening leads naturally to the adjoining bathroom.
 rect(0,72,5,66,'#795738');rect(0,72,7,3,'#a78153');
 avLabel('RECEPCIÓN',177,74,'#5f4932',3.3);
}
function drawLlamesBathroom(now,top,bottom){
 llamesInteriorFloor(top,bottom);rect(0,70,200,64,'#bd946e');
 for(let y=70;y<135;y+=6)for(let x=0;x<200;x+=6){line([[x,y],[x+6,y],[x+6,y+6]],'#e0c3a0',.4)}
 rect(4,117,43,25,'#835a3d');ctx.beginPath();ctx.ellipse(26,116,24,7,0,0,Math.PI*2);ctx.fillStyle='#e2d9bf';ctx.fill();ctx.beginPath();ctx.ellipse(26,116,18,4,0,0,Math.PI*2);ctx.fillStyle='#b8b8a7';ctx.fill();line([[29,112],[29,105],[33,105]],'#777f75',1.2);
 rect(9,65,35,34,'#b9c9bd');rect(8,63,37,2,'#8d6b49');
 rect(62,108,27,20,'#e6dfc9');rect(66,125,20,19,'#ded8c4');ctx.beginPath();ctx.ellipse(76,127,17,7,0,0,Math.PI*2);ctx.fillStyle='#efead7';ctx.fill();ctx.beginPath();ctx.ellipse(76,127,12,4,0,0,Math.PI*2);ctx.fillStyle='#b7b9aa';ctx.fill();
 rect(111,67,65,73,'#c8af88');rect(115,72,55,64,'#9b8b74');for(let x=117;x<171;x+=4)for(let y=73;y<136;y+=4)rect(x,y,3,3,'#b39575');
 poly([[111,139],[177,139],[166,146],[105,146]],'#dfd6bd');rect(111,69,2,73,'#ddd6ba');rect(173,69,2,72,'#ddd6ba');rect(142,69,1,71,'#d0c8af');line([[114,70],[172,70]],'#d9d4c0',1);line([[158,76],[158,85],[153,85]],'#9ba39b',1.2);rect(139,109,3,2,'#6b6654');
 rect(190,55,5,83,'#805a39');rect(189,53,11,4,'#a98150');
}

function drawLlamesMiguelRoom(now,top,bottom){
 llamesInteriorFloor(top,bottom);llamesStone(0,39,200,75);
 for(const y of [-top,18,40]){rect(0,y,200,3,'#805535');line([[0,y+3],[200,y+3]],'#b58957',1)}
 // Ivory wall socket beside Miguel's bed, clear of the headboard.
 rect(11,107,11,14,'#897d67');rect(12,108,9,12,'#e7e2cd');
 ctx.beginPath();ctx.arc(16.5,114,3.3,0,Math.PI*2);ctx.fillStyle='#c8c8b7';ctx.fill();
 rect(14.5,113.5,1.1,1.6,'#46514d');rect(17.5,113.5,1.1,1.6,'#46514d');rect(16,110.5,1,1,'#858d7e');rect(16,116.5,1,1,'#858d7e');
 drawLlamesBed(29,109,66);rect(100,111,15,20,'#7d5539');rect(98,109,19,3,'#ad8858');rect(106,98,2,10,'#aa8c54');poly([[101,99],[104,91],[110,91],[114,99]],'#f5cf7a');
 const x=121,y=58,w=48,h=42;
 rect(x-3,y-3,w+6,h+7,'#8e6542');rect(x,y,w,h,'#89b7c1');
 poly([[x,y+27],[x+10,y+16],[x+23,y+29],[x+35,y+19],[x+w,y+26],[x+w,y+h],[x,y+h]],'#63867b');
 poly([[x,y+35],[x+16,y+26],[x+35,y+34],[x+w,y+28],[x+w,y+h],[x,y+h]],'#789459');
 if(llames.windowOpen){
  // Two glass casements open inward at the sides of the clear opening.
  for(const side of [-1,1]){const xx=side<0?x:x+w,dx=side*12;poly([[xx,y],[xx+dx,y+7],[xx+dx,y+h+7],[xx,y+h]],'#a5784c');poly([[xx+side*2,y+5],[xx+side*9,y+10],[xx+side*9,y+h+1],[xx+side*2,y+h-4]],'#a6c4be');line([[xx+side*2,y+21],[xx+side*9,y+26]],'#805936',1)}
  line([[175,114],[181,112],[187,114]],'#c5cfb0',.7);
 }else{
  rect(x+w/2-1,y,2,h,'#805936');rect(x,y+20,w,2,'#805936');line([[x+5,y+5],[x+10,y+5],[x+5,y+13]],'#d6e5d4',1);line([[x+31,y+8],[x+37,y+8],[x+31,y+17]],'#d6e5d4',1);rect(x+w/2+2,y+25,1.2,4,'#e0c58f');
 }
 rect(x-5,y+h+2,w+10,3,'#aa8252');
 rect(160,118,20,17,'#775b42');rect(158,116,24,3,'#ad8d60');rect(165,122,10,1,'#c7ae81');
}
