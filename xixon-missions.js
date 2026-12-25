const xixonCafeFriends=[
 {id:'pilo',name:'Pilo',actor:4,x:258,y:128},
 {id:'miguel',name:'Miguel',actor:1,x:285,y:122},
 {id:'marino',name:'Mariño',actor:0,x:323,y:127},
 {id:'jose',name:'Jose',actor:2,x:354,y:122}
];
const xixonCafeSpots=[
 ...xixonCafeFriends,
 {id:'toilet',name:'Baño',x:66,y:116,kind:'object'},
 {id:'bar',name:'Camarera',x:214,y:109},
 {id:'whisky',name:'Parroquiano del whisky',x:435,y:123},
 {id:'beer',name:'Parroquiano de la cerveza',x:480,y:123},
 {id:'bag',name:'Mochila amarilla',x:545,y:114,kind:'object'}
];
const hungryReplies={
 pilo:'¡Vítor, me está entrando tan mala leche que ya solo me falta el café!',
 miguel:'¡Llevamos media mañana sin desayunar! Como sigamos así, me como hasta la correa de la guitarra.',
 marino:'¡Busca un sitio ya! Si me ruge otra vez la tripa, me estropea el audio del documental.',
 jose:'¡Café, Vítor! Luego ya discutimos si el hambre es una fuerza fundamental.'
};
const taxiSearchReplies={
 pilo:'Pregúntale al camarero del Miramar. A los taxistas los tiene a tiro de terraza.',
 miguel:'Vi al taxista hablando con alguien del Miramar. Igual se conocen de allí.',
 marino:'En mis planos de la parada sale el camarero del Miramar charlando con él.',
 jose:'Si el taxista pide referencias, yo empezaría por el café de al lado.',
 elder:'Al del primer taxi lo veo mucho en el Miramar. Pregunta allí, rapaz.',
 bar:'Los del primer taxi paran en el Miramar. Aquí solo vienen cuando se les acaba la paciencia.',
 drunk:'Yo lo conozco de vista. A quien saluda siempre ye al camarero del Miramar.',
 clerk:'A ese conductor lo he visto tomando café en el Miramar.',
 taxi2:'Mi compañero se fía del camarero del Miramar. Probad con él.'
};
function xixonInside(){
 return xixon.phase>=2&&xixon.phase<=4;
}
function xixonTime(){
 return ['8:30','8:15','8:50','8:50','9:10','9:10','9:20','9:20'][xixon.phase];
}
function activeXixonSpots(){
 if(xixonInside())return xixonCafeSpots;
 if(xixon.phase<5&&!xixonAtDoor)return xixonSpots;
 return xixonSpots.map((spot,i)=>{
  if(spot.actor===undefined)return spot;
  const destination=226+i*29;
  const x=xixonFriendArrival?Math.max(destination,xixonFriendArrival.from+i*22-xixonFriendArrival.distance):destination;
  return {...spot,x,y:126+(i%2)*6,walking:x>destination};
 });
}
function xixonMissionHint(detailed){
 if(!xixon.selfie)return detailed?'En el diálogo del selfie, insiste en hacer la foto aquí mismo antes de que llueva.':'Mariño lleva el móvil. Pídele que os haga un selfie junto al autobús.';
 if(xixon.phase===0)return detailed?'Habla con la anciana del banco para conseguir una recomendación.':'La anciana de la sala de espera conoce bien el barrio.';
 if(xixon.phase===1)return 'Habla con la camarera de El Último Vaso.'+(detailed?' Dile que vas de parte de Cristina Vegas.':'');
 if(xixon.phase===2)return detailed?'Pide cinco cafés con leche.':'Pídele a la camarera algo para los cinco.';
 if(xixon.phase===3)return detailed?'Usa Actuar y elige coger la mochila amarilla.':'La mochila amarilla está encima de una mesa, a la derecha.';
 if(xixon.phase===4)return detailed?'Habla con Jose y propón salir hacia la parada.':'Habla con Jose cuando acabéis el café.';
 if(xixon.phase===6&&!xixon.key)return detailed?'Hazle una foto a la rata del callejón para que suelte la pieza.':'Falta la pieza brillante que lleva la rata del callejón.';
 if(xixon.taxiSearch&&xixon.phase===5)return detailed?'El camarero del Miramar puede recomendarte a su novio, el primer taxista.':'Pregunta en el Café Miramar por el primer taxista.';
 return detailed?'Vuelve a hablar con el primer taxista y cuéntale qué necesitas.':'Habla con el primer taxista de la fila.';
}
function xixonDialogue(lines,done){
 const [line,...rest]=lines;
 const next=rest.length?()=>xixonDialogue(rest,done):done;
 sayXixon(line,next?[['Continuar',next]]:null);
}
function interactXixonMission(spot){
 const id=spot.id;
 if(xixon.phase<=1&&hungryReplies[id]){
  sayXixon(spot.name+': '+hungryReplies[id]);return true;
 }
 if(id==='elder'&&xixon.phase===0){
  xixonDialogue([
   'Anciana: Id a El Último Vaso. Allí trabaja mi nieta. Dile que vas de parte de Cristina Vegas.',
   'Vítor: ¿No será usted por un casual la madre de Nacho Vegas?',
   'Anciana: La misma que viste y calza.',
   'Vítor: Pues su hijo me sigue en Twitix. Soy toda una celebrity asturiana en redes.'
  ],()=>{xixon.phase=1;sayXixon('Vítor: Ahora sí. Vamos a El Último Vaso.')});return true;
 }
 if(id==='bar'&&xixon.phase<=1){
  if(xixon.phase===0){sayXixon('Camarera: Sin recomendación no pasa nadie, majo.');return true}
  xixonDialogue([
   'Camarera: Ya te dije que sin recomendación no pasa nadie.',
   'Vítor: Vengo de parte de Cristina Vegas.',
   'Camarera: Eso está mejor. Pasa, pasa. ¿Vienes solo?',
   'Vítor: Vengo con otros cuatro amigos.'
  ],()=>{
   xixonAtDoor=true;
   xixonFriendArrival={from:xixonCamera+viewWidth+14,distance:0};
   sayXixon('');
  });return true;
 }
 if(xixon.phase<5)return false;
 if(id==='taxi1'){
  if(xixon.phase===6){bookXixonTaxis();return true}
  if(xixon.taxiCalled){
   xixon.taxiSearch=true;
   sayXixon('Taxista: Para subir a mi taxi necesito una recomendación. ¿Quién os manda?');return true;
  }
  sayXixon('Taxista: Para reservar un taxi para cinco, llama al 666 333 669.',[['LLAMAR',callXixonTaxi]]);return true;
 }
 if(id==='luxury'&&xixon.taxiSearch&&xixon.phase===5){
  xixonDialogue([
   'Camarero: El del primer taxi es mi novio. Decidle que vais de parte de Xoel Quintana.',
   'Vítor: ¿No serás por un casual familiar de Mapi Quintana?',
   'Camarero: Soy su hermano.',
   'Vítor: ¡Mapi me sigue en Instagrón! Soy toda una celebrity asturiana en redes.'
  ],()=>{xixon.phase=6;sayXixon('Vítor: A ver si ahora nos lleva.')});return true;
 }
 if(xixon.taxiSearch&&taxiSearchReplies[id]){
  xixonDialogue(['Vítor: ¿Conoces al taxista que está primero en la fila?',spot.name+': '+taxiSearchReplies[id]]);return true;
 }
 const afterCafe={
  pilo:'Ahora que tomé café puedo quejarme con fundamento.',
  miguel:'Yo ya estoy listo. Que nos dejen subir con las mochilas.',
  marino:'Tengo el plano del café. Ahora me falta el del taxi saliendo.',
  jose:'Vamos a la parada. Yo me encargo de contar las mochilas.',
  bar:'Buen viaje, chavales. Y saludad a mi abuela si la volvéis a ver.',
  luxury:'Si volvéis por aquí, tengo una mesa libre en la terraza.',
  drunk:'¿Ya os vais? Pues yo voy a pedir lo de siempre.',
  elder:'¿Os atendió mi nieta? Ya os dije que con mi nombre se abrían las puertas.',
  clerk:'La parada de taxis queda a la izquierda de los andenes.',
  taxi2:'El primero de la fila os dirá cómo organizar el viaje.'
 };
 if(afterCafe[id]){sayXixon(spot.name+': '+afterCafe[id]);return true}
 return false;
}
let xixonAtDoor=false;
let xixonFriendArrival=null;
function tickXixonFriendArrival(elapsed){
 if(!xixonFriendArrival)return;
 xixonFriendArrival.distance+=elapsed*.15;
 if(activeXixonSpots().some(spot=>spot.walking))return;
 xixonFriendArrival=null;
 sayXixon('',[['ENTRAR',()=>{
  xixonAtDoor=false;xixon.phase=2;relocateXixon(249,135);
 }]]);
}
function relocateXixon(x,y){
 Object.assign(xixon,{x,y,text:''});
 xixonTarget=xixonChoices=xixonSelected=null;
 xixonCamera=Math.max(0,Math.min(xixonInside()?390:1020,x-100));
 mountXixon();
}
function interactXixonCafe(spot,verb){
 const id=spot.id;
 if(id==='bag'){
  if(verb!=='Actuar'||xixon.phase!==3){sayXixon('Una mochila amarilla enorme ocupa media mesa.');return}
  sayXixon('Vítor: Voy a poner la mochila a buen recaudo.',[
   ['Abrir la mochila',()=>sayXixon('Vítor: Me pidió que la vigilara. Abrirla sería pasarse.')],
   ['Coger la mochila',xixonBagThanks],
   ['Empujar la mochila con un palo',()=>sayXixon('Vítor: Casi mejor que no le tire la mochila al suelo.')]
  ]);return;
 }
 if(id==='toilet'){sayXixon('Vítor empuja la puerta del baño y la vuelve a cerrar al instante.');return}
 if(id==='bar'&&xixon.phase===2){
  sayXixon('Camarera: ¿Qué os pongo?',[
   ['Cinco cafés solos',()=>sayXixon('Vítor: Mejor con leche, que todavía no hemos comido nada.')],
   ['5 cafés con leche',()=>startXixonBagWalk(false)],
   ['Una ronda de sidra',()=>sayXixon('Vítor: Deja la sidra pa luego. Ahora toca café.')]
  ]);return;
 }
 if(id==='jose'&&xixon.phase===4){
  sayXixon('Jose: ¿Cogemos ya un taxi?',[
   ['Pidamos otra ronda de cafés.',()=>sayXixon('Jose: Si tomamos otro, llegamos a Deva corriendo.')],
   ['Salgamos de aquí y vamos a la parada.',()=>{xixon.phase=5;relocateXixon(289,138)}],
   ['Vamos andando hasta Deva.',()=>sayXixon('Jose: Guarda las piernas para el Camín, anda.')]
  ]);return;
 }
 const replies={
  bar:xixon.phase===3?'Ahora os llevo los cafés.':'Los cinco cafés, servidos.',
  whisky:'Ese taburete está libre. El que cojea también.',
  beer:'La tele lleva toda la mañana sin sonido. Mejor así.',
  pilo:xixon.phase===4?'Por fin un café que me devuelve el alma.':hungryReplies.pilo,
  miguel:xixon.phase===4?'Ahora ya puedo salir sin morder a nadie.':hungryReplies.miguel,
  marino:xixon.phase===4?'Grabo el último sorbo y nos vamos.':hungryReplies.marino,
  jose:'Cuando acabemos el café, hablamos del taxi.'
 };
 sayXixon(spot.name+': '+replies[id]);
}
let xixonBagWalk=null;
function startXixonBagWalk(leaving){
 const camera=Math.max(0,Math.min(390,xixon.x-100));
 xixonBagWalk={
  leaving,
  x:leaving?xixon.x-12:Math.min(camera,xixonCamera)-16,
  end:leaving?Math.min(camera,xixonCamera)-16:xixon.x-13
 };
 sayXixon('');
}
function tickXixonBagWalk(elapsed){
 if(!xixonBagWalk)return false;
 const walk=xixonBagWalk,direction=walk.leaving?-1:1;
 walk.x+=elapsed*.042*direction;
 if((walk.x-walk.end)*direction<0)return false;
 xixonBagWalk=null;
 if(walk.leaving){sayXixon('Vítor: Al fin los cinco con café.');return false}
 xixonBagRequest();
 return true;
}
function drawXixonPonytail(time){
 const sway=Math.sin(time/170)*.6;
 poly([[-4.4,2.1],[-7.2,2.5],[-8.6,5.7],[-8.1,9+sway],[-9.8,11+sway],[-6.8,10.6+sway],[-5.9,7],[-6,4]],'#3d3438');
 rect(-7.15,3,.85,1,'#966d62');
}
function drawXixonBagWalker(now){
 const {x,leaving}=xixonBagWalk;
 const gait=Math.sin(now/148),y=137-Math.abs(gait);
 ctx.save();ctx.translate(x,y);ctx.scale(leaving?-1:1,1);
 for(const side of [-1,1]){
  const stride=side*gait*2.3;
  line([[side*2,-13],[side*2+stride,-6],[side*2+stride,0]],'#2d3438',2.6);
  rect(side*2+stride-.9,-1,3,1.6,'#302b31');
 }
 ctx.rotate(.25);
 rect(-4,-25,8,13,'#5a6757');
 line([[1,-24],[5,-18],[5,-15+gait]],'#b78c70',2.2);
 ctx.save();ctx.translate(1,-34);ctx.scale(.67,.67);
 drawXixonPonytail(now);drawFace(-1,0,'#be926f',false);
 poly([[-5.6,3],[-5.2,0],[-1,-1.6],[3,-1],[5,2],[0,1.4]],'#3d3438');
 ctx.restore();
 if(leaving){
  rect(-9,-25,7,12,'#d2aa42');rect(-10,-23,3,9,'#b08030');rect(-8,-21,4,2,'#efd274');
  line([[-4,-24],[1,-22],[1,-17]],'#bda063',.8);
 }
 ctx.restore();
}
function xixonBagRequest(){
 specialScene('Parroquiano','Vigílame la mochila un momento, colega. Tengo que ir a plantar un pino.',time=>drawXixonBagOwner(time,false),[
  ['Por supuesto, no te preocupes, yo te la vigilo.',()=>{
   xixon.phase=3;xixonChoices=null;xixon.text='Vítor: La dejó en la zona de mesas.';mountXixon();
  }],
  ['Ni de coña.',()=>{
   playEffect('slap');
   gameOverScene('El hombre apuñala a Vítor.',time=>{
    drawXixonCafeRoom();
    poly([[55,111],[70,104],[99,109],[104,116],[76,119]],'#692c37');
    ctx.save();ctx.translate(94,92);ctx.rotate(-1.2);figure(3,0,0,1.45);ctx.restore();
    poly([[85,88],[90,84],[92,91],[87,94]],'#822f3d');
   },[['REINTENTAR',()=>{xixon.phase=2;relocateXixon(249,135)}],['SALIR',cover]]);
  }]
 ]);
}
function drawXixonBagOwner(time,flies){
 drawXixonCafeRoom();
 ctx.save();ctx.translate(100,30);ctx.scale(4.2,4.9);ctx.rotate(.09);
 drawXixonPonytail(time);
 ctx.save();ctx.scale(.73,1);
 drawPortraitBody(-1,time,null,'#5a6757','#be926f');
 ctx.restore();
 drawFace(-1,0,'#be926f',false,false,false,1.4);
 poly([[-5.6,4],[-5.3,.5],[-3.8,-1.3],[1,-1.8],[4.5,-.4],[5.3,2],[1.7,1.2],[-2,2.8],[-4.6,3.3]],'#3d3438');
 line([[-3.5,7],[-1.7,7.4]],'#986954',.5);line([[1.5,7.4],[3.5,7]],'#986954',.5);
 rect(-.7,9.4,.65,.58,'#fff0c4');rect(.85,9.45,.6,.53,'#fff0c4');
 ctx.restore();
 if(flies)for(let i=0;i<10;i++){
  const x=100+Math.cos(time/290+i*2.4)*(24+i*4),y=59+Math.sin(time/170+i)*27;
  rect(x,y,1.7,1.5,'#201b24');rect(x-1,y-1,1.2,.7,'#b5bab1');rect(x+1.5,y-1,1.2,.7,'#b5bab1');
 }
}
function xixonBagThanks(){
 specialScene('Parroquiano','Gracias, colega, te debo una.',time=>drawXixonBagOwner(time,true),[['CONTINUAR',()=>{
  xixon.phase=4;relocateXixon(306,137);startXixonBagWalk(true);
 }]]);
}
function drawTaxiDispatcher(time){
 rect(0,0,200,138,'#536879');
 rect(0,0,200,12,'#384957');
 rect(12,20,53,48,'#293b4a');rect(15,23,47,42,'#789aa1');
 for(const [x,y,w] of [[15,42,15],[29,33,16],[45,47,17]]){
  rect(x,y,w,65-y,'#506e7c');
  for(let yy=y+4;yy<62;yy+=7)rect(x+3,yy,w-6,2,'#bbaf8c');
 }
 rect(36,23,3,42,'#435b67');
 rect(145,23,43,29,'#c4bbaa');
 avLabel('CENTRAL TAXIS',166,32,'#344755',4.6);
 for(let y=37;y<49;y+=4)rect(151,y,29,1,'#7a8e91');
 rect(0,99,200,39,'#343b49');
 rect(74,51,59,67,'#283b4b');
 ctx.save();ctx.translate(103,29);ctx.scale(4.6,4.6);
 poly([[-6.4,1],[-3,-2.6],[3.9,-2.2],[6.7,1],[7.4,16],[3.7,18],[-5.8,16],[-7,10]],'#392b36');
 drawPortraitBody(-1,time,null,'#82546e','#d6a283');
 drawFace(-1,0,'#d6a283',true,false,false,[0.4,1.3,0.7][Math.floor(time/130)%3]);
 poly([[-5.7,5],[-5.7,1],[-3.7,-1.5],[2.7,-1.8],[5.2,.2],[5.6,2.8],[1.9,1.1],[-1.7,3],[-4.8,3.5]],'#493540');
 line([[-6,5.1],[-5.9,1.1],[-3.5,-2.3],[1.5,-2.9],[4.8,-1.5],[6.3,1.7],[6.5,4.6]],'#182938',1);
 rect(-7,4.2,2.3,4.1,'#26394d');rect(-6.6,4.7,.6,3.1,'#849ba8');
 rect(5.5,4.1,2,4,'#26394d');
 line([[-5.8,7.7],[-3.9,10.1],[-1.4,10.3]],'#26394d',.73);
 rect(-2,9.9,1.6,.8,'#182938');
 ctx.restore();
 rect(0,112,200,26,'#785e50');rect(0,112,200,3,'#a1846c');
 rect(12,76,53,39,'#1e3040');rect(15,79,47,29,'#305467');
 for(let y=84;y<105;y+=6){rect(20,y,20,1,'#82b4a6');rect(46,y,10,1,'#dcc48f')}
 rect(33,115,12,5,'#253743');rect(25,120,29,2,'#253743');
 rect(143,113,33,13,'#304758');rect(147,115,13,3,'#92b6a8');
 for(let x=148;x<172;x+=4)rect(x,121,2,2,'#728e98');
}
function callXixonTaxi(){
 playEffect('phone');
 specialScene('Telefonista','Lo siento, no hay taxis grandes disponibles. Debe ir a la parada de taxis.',drawTaxiDispatcher,[['CONTINUAR',()=>{
  xixon.taxiCalled=true;xixonChoices=null;mountXixon();
  sayXixon('Vítor: Tocará preguntar otra vez en la parada.');
 }]]);
}
function bookXixonTaxis(){
 xixonDialogue(['Vítor: Venimos de parte de Xoel Quintana. Necesitamos dos taxis.','Taxista: Si os manda Xoel, arreglado. ¿Adónde vais?'],()=>{
  sayXixon('Taxista: ¿Adónde vais?',[
   ['La playa de San Lorenzo',()=>sayXixon('Vítor: No, espera. Tenemos que llegar a Deva.')],
   ['El Güeyu de Deva',()=>{
    if(!xixon.key){sayXixon('Vítor: Antes de marchar, falta la segunda pieza de la llave. La rata del callejón llevaba algo brillante.');return}
    xixon.phase=7;showXixonTaxiBoarding();
   }],
   ['La estación de Avilés',()=>sayXixon('Vítor: De allí venimos, no vamos a volver ahora.')]
  ]);
 });
}
function drawXixonCafeRoom(){
 rect(0,0,200,138,'#362d32');rect(0,102,200,36,'#62554a');
 for(let x=0;x<200;x+=18)line([[x,102],[x-9,138]],'#443b38',.8);
 rect(18,68,164,34,'#553934');rect(14,65,172,7,'#8a5c43');
}
function drawXixonCafeInterior(now){
 rect(0,xixonTop,590,151-xixonTop,'#342f36');
 rect(0,Math.min(xixonTop,32),590,111-Math.min(xixonTop,32),'#65504a');
 for(let x=0;x<590;x+=44){rect(x,Math.min(xixonTop,32),2,79-Math.min(xixonTop,32),'#746057');rect(x+5,37,29,1,'#967360')} rect(0,111,590,40,'#63574f');
 for(let x=0;x<590;x+=18)for(let y=113;y<149;y+=9)rect(x+(y%2)*8,y,16,1,'#4e4642');
 rect(20,66,107,53,'#3a4345');rect(25,72,96,43,'#555c52');
 avLabel('BAÑO',73,64,'#ebd5a8',7);
 rect(31,86,26,23,'#424749');rect(62,98,19,6,'#c1bbaa');rect(68,104,7,8,'#959489');
 rect(98,87,14,20,'#c1bbaa');rect(99,87,12,3,'#69695e');
 for(const x of [36,63,87,112])rect(x,111,5,2,'#786447');
 avLabel('EL ÚLTIMO VASO',283,50,'#d6a77f',9);
 for(const y of [71,84]){
  rect(150,y,213,2,'#39292b');
  for(let x=155;x<358;x+=9){
   rect(x,y-8,5,8,['#62795d','#82634c','#ae854f'][Math.floor(seed(x+y)*3)]);
   rect(x+1,y-10,3,3,'#5b554f');rect(x,y-4,5,2,'#bfaa86');
  }
 }
 rect(368,62,28,19,'#231e29');rect(370,64,24,14,'#7e9191');
 rect(314,86,29,15,'#9ba0a0');rect(317,89,23,5,'#303840');rect(319,96,5,3,'#efdfc1');
 avPerson(214,109,'#aa6658','long',0,null,1.35);
 rect(146,99,250,22,'#5b3b35');rect(142,96,257,6,'#98674f');rect(148,113,246,2,'#493032');
 for(const x of [165,194,228,258,287,321,351,379]){
  rect(x-1,124,2,13,'#332a2f');rect(x-5,122,10,3,'#ab7851');
 }
 for(const [x,y,shirt] of [[435,123,'#7d6859'],[480,123,'#586c65']])avPerson(x,y,shirt,'short',0,null,.88,.83);
 for(const x of [455,545]){
  rect(x-19,109,38,5,'#815947');rect(x-15,114,3,14,'#493530');rect(x+12,114,3,14,'#493530');
 }
 rect(444,102,5,7,'#bc914f');rect(465,100,5,9,'#da9c4f');rect(465,100,5,2,'#e7cf96');
 if(xixon.phase<4){
  ctx.save();ctx.translate(545,108);ctx.scale(.5,.5);ctx.translate(-545,-108);
  poly([[531,108],[532,93],[538,88],[552,88],[558,95],[559,108]],'#cba43d');
  rect(535,94,21,7,'#e3bd53');rect(540,101,12,5,'#b08030');
  line([[541,89],[541,85],[549,85],[549,89]],'#4a3b36',1.4);
  ctx.restore();
 }
 for(const [x,y] of [[23,58],[139,57],[398,57],[583,57]]){
  line([[x,y],[x+13,y+1],[x+1,y+15],[x,y]],'#a1988a',.6);
  line([[x,y],[x+6,y+8],[x+1,y+15]],'#a1988a',.6);
 }
 // The saucers rest on the countertop; all visitors occlude the cups naturally.
 if(xixon.phase>=3)for(const x of [228,267,302,339,377])drawXixonCoffee(x,94,now);
 for(const s of [...xixonCafeFriends,{actor:3,x:xixon.x,y:xixon.y}].sort((a,b)=>a.y-b.y)){
  const player=s.actor===3;
  figure(s.actor,s.x,s.y,.78,player?xixon.facing:1,false,player&&xixonTarget?Math.sin(now/74)*1.7:0);
 }
 if(xixonBagWalk)drawXixonBagWalker(now);
}
function drawDevaLandscape(){
 mountains(200,138,true);
 for(const [x,y] of [[12,83],[39,74],[69,85],[153,77],[187,90]])tree(x,y,true);
 rect(0,91,200,47,'#577850');
 poly([[87,110],[126,110],[159,138],[58,138]],'#5f99a0');
 for(let y=112;y<138;y+=8)rect(87-(y-92)*.42,y,20+(y-92)*.7,1,'#a1bdb2');
 rect(0,95,200,15,'#6d675c');rect(0,91,200,4,'#a2977e');
 for(let x=0;x<200;x+=8)rect(x,90,1.5,7,'#4d554d');
 line([[0,90],[200,90]],'#c0b199',1.4);
 const frame=typeof fullSceneFrame==='undefined'?null:fullSceneFrame;
 const bottom=frame?frame.height-frame.offset:138;
 rect(0,110,200,7,'#c7bfa5');rect(0,117,200,Math.max(21,bottom-117),'#a9a58d');
 for(let y=119;y<bottom;y+=7){line([[0,y],[200,y]],'#c3bda5',.7);for(let x=0;x<200;x+=17)line([[x+(y%2)*8,y],[x+(y%2)*8,y+7]],'#8b8b79',.45)}
}
function drawTaxiPair(first,second,y,distance=0,laneOffset=11){
 ctx.save();
 for(const [i,x] of [first,second].entries()){
  ctx.save();ctx.translate(x,y+i*laneOffset);ctx.scale(.93,.93);taxi(0,0,distance);ctx.restore();
 }
 ctx.restore();
}
function showXixonTaxiBoarding(){globalThis.musicCue?.('xixon');
 specialScene('Dos taxis para Deva','',time=>{
  drawXixonCity(0,time);rect(0,58,200,80,'#687178');rect(0,86,200,2,'#e0c99c');
  const board=still.matches?1:Math.min(1,time/950);
  for(const [i,id] of [3,4,0,1,2].entries()){
   const start=23+i*35;
   if(board<1)figure(id,start+((i<3?45:143)-start)*board,124-24*board,.65);
  }
  drawTaxiPair(66,169,93);drawCaminExtraRoad(time);
  for(const [i,id] of [3,4,0,1,2].entries()){
   if(board<.86)break;
   const x=i<3?35+i*8:138+(i-3)*8;
   ctx.save();ctx.translate(x,i<3?84:95);ctx.scale(.48,.48);drawFace(id,0,people[id].skin,true);ctx.restore();
  }
 },[['GUARDAR',()=>saveXixon(app.querySelector('.save-feedback'))],['¡VAMOS!',showDevaDrive]],false);
 const buttons=app.querySelector('.story-buttons');
 buttons.hidden=true;sceneCue={delay:1000,action:()=>{buttons.hidden=false}};
}
function showDevaDrive(){globalThis.musicCue?.('deva');
 playEffect('engine');
 specialScene('Rumbo a Deva','',time=>{
  mountains(200,138,true);
  for(let i=0;i<8;i++)tree((i*36+time*.053)%270-35,91,true);
  rect(0,94,200,44,'#515759');
  for(let i=0;i<9;i++)rect((i*28+time*.06)%252-26,116,12,1,'#dfc793');
  const x=92-Math.min(135,time*.034);
  drawTaxiPair(x,x+103,99,time*.06);drawRaven(x+107,72,.65,time,-1);drawCaminExtraRoad(time);
 },[],false);
 sceneCue={delay:3300,action:showDevaArrival};
}
function showDevaArrival(){globalThis.musicCue?.('deva');
 playEffect('engine');
 specialScene('El Güeyu de Deva','',time=>{
  drawDevaLandscape();
  const remaining=still.matches?0:Math.max(0,1-time/1500);
  drawTaxiPair(87+remaining*150,163+remaining*150,95,time*.05,0);
 },[['PAGAR TAXIS',showDevaPay],['HACER UN SIMPA',showDevaSimpa]]);
 const buttons=app.querySelector('.story-buttons');
 buttons.hidden=true;sceneCue={delay:1500,action:()=>{buttons.hidden=false}};
}
function showDevaSimpa(){globalThis.musicCue?.('deva');
 specialScene('Mariño','Son dos taxistas y aquí no hay dónde escapar. Lo del simpa no es viable.',time=>closePortrait(0,time),[['PAGAR TAXIS',showDevaPay]]);
}
function showDevaPay(){globalThis.musicCue?.('deva');
 specialScene('El Güeyu de Deva','¿Quién paga los taxis?',()=>{
  drawDevaLandscape();drawTaxiPair(87,163,95,0,0);
 },['Mariño','Jose','Miguel'].map(name=>['Paga '+name,()=>showDevaPaid(name)]),false);
}
function showDevaPaid(name){globalThis.musicCue?.('deva');
 playEffect('coins');playEffect('engine');
 specialScene('El Güeyu de Deva',name+' paga los dos taxis.',time=>{
  drawDevaLandscape();
  const t=still.matches?2500:time;
  const spread=Math.min(1,t/700);
  for(const [i,id] of [4,1,3,0,2].entries()){
   const start=i<3?94:170;
   figure(id,start+(92+i*22-start)*spread,105+i%2*3,.74);
  }
  const distance=Math.max(0,t-700)*.14;
  drawTaxiPair(87-distance,163-distance,95,distance,0);
 },[['COMENZAR MISIÓN',joseQuizIntro]]);
 const buttons=app.querySelector('.story-buttons');
 buttons.hidden=true;sceneCue={delay:2200,action:()=>{buttons.hidden=false}};
}
function showDevaStart(){globalThis.musicCue?.('deva');
 specialScene('El Güeyu de Deva','Vítor: Llegamos al Güeyu de Deva. Aquí empieza el siguiente tramo del Camín.',time=>{
  drawDevaLandscape();
  for(const [i,id] of [4,1,3,0,2].entries())figure(id,92+i*22,105+i%2*3,.74);
 },[['COMENZAR MISIÓN',joseQuizIntro],['GUARDAR',()=>saveDeva(app.querySelector('.save-feedback'))],['VOLVER A LA PORTADA',cover]]);
}
scenarios.deva={
 title:'El Güeyu de Deva',time:'9:45',
 validate:save=>['9:20','9:45'].includes(save.time)&&Number.isFinite(save.savedAt),
 resume:showDevaStart
};
function saveDeva(status){
 try{
  const saves=readSavedGames();
  saves.unshift({scenario:'deva',time:scenarios.deva.time,savedAt:Date.now(),keyPieces:2});
  localStorage.setItem(saveKey,JSON.stringify(saves));status.textContent='Partida guardada · '+scenarios.deva.time;
 }catch(error){status.textContent=saveFailureMessage(error)}
}
