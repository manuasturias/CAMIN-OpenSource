// Escenario 6.3: second boar, blueberries, and the church-key departure gate.
function showAnayoDessertIntro(step){globalThis.musicCue?.('bar');
 specialScene('Jose',step?'Es un buen momento para comernos los arándanos.':'Bueno, creo que ahora ya estoy bien, pero me tomaría un postre.',
  time=>drawAnayoDessertPortrait(time),[[step?'A CAMINAR':'HABLAR',()=>step?finishAnayoSecondMeal():showAnayoDessertIntro(1)]],true,'anayo-portrait',180);
}
function drawAnayoDessertPortrait(time){
 rect(0,0,200,180,'#84bcdb');drawAnayoBar();rect(0,137,200,43,'#baae93');
 ctx.save();ctx.translate(100,24);ctx.scale(4.1,4.1);drawPortraitBody(2,time,{hands:{1:[7,26],'-1':[-7,26]}});drawFace(2,0,people[2].skin,false,false,false,[.4,1,.6,0][Math.floor(time/115)%4]);ctx.restore();
}
function finishAnayoSecondMeal(){
 Object.assign(anayo,{secondMealFinished:true,mealFinished:true,carryingBoar:false,phase:3,zone:4,x:104,y:163,dir:1,hintUsed:false});
 anayoTarget=anayoSelected=anayoChoices=null;anayoCamera=800;playEffect('success');mountAnayo();
}
function anayoSecondHuntConversation(id){
 if(anayo.secondMealFinished){
  const lines={oldBlue:'Vecino: Con este sol, el atrio es buen sitio para tomar el postre a la sombra.',oldOrange:'Vecina: Hoy el tiempo está para sentarse al fresco y compartir algo dulce.',oldYellow:'Ambrosia: ¿Ya estás lleno? ¡Menos mal! Ahora deja descansar al bosque.',cyclist1:'Ciclista: Las bicis de los noventa no necesitaban batería. Para nosotros, unos arándanos bastan.',cyclist2:'Ciclista: Después de un puerto con una bici de los noventa, el mejor premio era la merienda.',crow:'Cuervo: ¡Cra! ¿Ahora toca postre? · Jose: Los arándanos son para compartir con los amigos.'};
  return lines[id]??'Jose: Ahora toca compartir los arándanos.';
 }
 const lines={pilo:'Pilo: ¡Otro jabalí! ¿De verdad seguías con hambre? Llévalo al bar.',marino:'Mariño: Este es el segundo, Jose. A ver si con este quedas satisfecho.',miguel:'Miguel: Ya podrías haber venido con un bocadillo… Pepe te espera con los fogones.',vitor:'Vítor: Central recibe el segundo cargamento. Directo a La Bolera, agente.',oldBlue:'Vecino: ¿Otro? Con este calor y tú cargando jabalíes. ¡Vaya apetito!',oldOrange:'Vecina: Ya te vi pasar con uno. ¡Este es distinto! Llévalo a cocinar.',oldYellow:'Ambrosia: ¡Dos jabalíes! Espero que ahora me devuelvas la tranquilidad.',cyclist1:'Ciclista: Dos jabalíes pesan más que mi bici de acero de los noventa. ¡Menudas piernas!',cyclist2:'Ciclista: Para subir con ese cargamento te harían falta todos los piñones de mi bici del noventa y dos.',crow:'Cuervo: ¡Cra! ¡Segundo jabalí! · Jose: A ver si esta vez quedo lleno.'};
 return lines[id]??'Jose: Voy a llevar este segundo jabalí a La Bolera.';
}
const anayoFriendRoster=[{id:4,name:'pilo',label:'Pilo',x:827,y:145},{id:0,name:'marino',label:'Mariño',x:887,y:145},{id:1,name:'miguel',label:'Miguel',x:918,y:167},{id:3,name:'vitor',label:'Vítor',x:944,y:167}];
function inviteAnayoFriends(id){
 if(anayo.friendsFollowing){anayoSay(anayo.berriesEaten?(anayo.churchKeyCompleted?'Jose: Ya estamos listos para seguir a Miyares.':'Jose: Ya tomamos el postre. Nos queda resolver lo de la llave en la iglesia.'):'Jose: Vamos al atrio, que allí tomamos los arándanos.');return}
 const label=anayoFriendRoster.find(f=>f.name===id)?.label??'Pilo';
 anayoSay('Jose: ¿Nos tomamos los arándanos en la iglesia?',[['HABLAR',()=>{
  anayoSay(label+': ¡Sí! Vamos todos contigo. Los comemos en el atrio.',[['VAMOS',()=>{
   anayo.friendsFollowing=true;initAnayoFollowers();anayoSay('');
  }]]);
 }]]);
}
function initAnayoFollowers(){
 const saved=anayo.followers;
 anayo.followers=anayoFriendRoster.map(f=>{const s=Array.isArray(saved)?saved.find(v=>v.name===f.name):null;return {...f,x:s&&Number.isFinite(s.x)?s.x:f.x,y:s&&Number.isFinite(s.y)?s.y:f.y,dir:1,walk:0}});
 const x=anayo.zone*200+anayo.x,y=anayo.y;
 anayo.followTrail=[{x:x-120*(anayo.dir??1),y},{x,y}];
}
function anayoFollowPoint(distance){
 const trail=anayo.followTrail;
 for(let i=trail.length-1;i>0;i--){const a=trail[i],b=trail[i-1],d=Math.hypot(a.x-b.x,a.y-b.y);if(distance<=d)return {x:a.x+(b.x-a.x)*distance/(d||1),y:a.y+(b.y-a.y)*distance/(d||1)};distance-=d}
 return trail[0];
}
function tickAnayoFollowers(now,dt){
 if(!anayo.friendsFollowing)return;
 const trail=anayo.followTrail,point={x:anayo.zone*200+anayo.x,y:anayo.y},last=trail[trail.length-1];
 if(Math.hypot(point.x-last.x,point.y-last.y)>1){trail.push(point);if(trail.length>260)trail.shift()}
 // About two character widths between each walker, following Jose's actual path.
 for(const [i,f] of anayo.followers.entries()){
  const goal=anayoFollowPoint((i+1)*25),dx=goal.x-f.x,dy=goal.y-f.y,d=Math.hypot(dx,dy),step=Math.min(d,dt*.12);
  if(d>.5){f.x+=dx*step/d;f.y+=dy*step/d;if(Math.abs(dx)>.1)f.dir=Math.sign(dx);f.walk=still.matches?0:Math.sin(now/110)*1.5}else f.walk=0;
 }
 if(anayo.enterAtriumPending){
  if(anayo.zone!==6||anayo.churchInside||anayoTarget)anayo.enterAtriumPending=false;
  else if(!anayoChoices&&anayoFollowersReady()){anayo.enterAtriumPending=false;showAnayoBerries()}
 }
}
function anayoFollowersReady(){return anayo.followers?.every((f,i)=>{const goal=anayoFollowPoint((i+1)*25);return Math.hypot(f.x-goal.x,f.y-goal.y)<2})}
function requestAnayoAtrium(){
 if(!anayo.friendsFollowing){anayoSay('Jose: Primero voy a avisar a los amigos para compartir los arándanos.');return}
 if(anayo.berriesEaten){anayoSay(anayo.churchKeyCompleted?'Jose: Ya tomamos el postre y tenemos la quinta pieza. Podemos seguir a Miyares.':'Jose: Aquí tomamos los arándanos. Antes de irnos queda la misión de la llave dentro de la iglesia.');return}
 anayoSay('',[['ENTRAR',()=>{
  if(anayoFollowersReady())showAnayoBerries();else{anayo.enterAtriumPending=true;anayoSay('Jose: Entramos en cuanto lleguen todos.');}
 }],['VOLVER',()=>anayoSay('')]]);
}
function showAnayoBerries(){
 anayo.enterAtriumPending=false;
 if(anayo.zone!==6||anayo.churchInside)return;anayoChoices=null;anayoSelected=null;anayoTarget=null;
 anayo.berryStage='entering';anayo.berryStarted=gameNow();anayo.berriesInAtrium=false;
 anayo.berryWalkers=[{id:2,x:anayo.zone*200+anayo.x,y:anayo.y,route:0},...(anayo.followers??[]).map(f=>({id:f.id,x:f.x,y:f.y,route:0}))];
 anayoCamera=1200;mountAnayo();
}
function tickAnayoMapBerries(now,elapsed){
 if(anayo.berryStage==='entering'){
  let ready=true;
  for(const [i,f] of anayo.berryWalkers.entries()){
   const goal=f.route===0?{x:1367,y:146}:f.route===1?{x:1367,y:124}:{x:1244+i*25,y:137},dx=goal.x-f.x,dy=goal.y-f.y,d=Math.hypot(dx,dy),step=Math.min(d,Math.max(0,Math.min(100,elapsed))*.11);
   if(d>1){ready=false;f.x+=dx*step/d;f.y+=dy*step/d}else if(f.route<2){f.route++;ready=false}
  }
  if(ready){anayo.berryStage='eating';anayo.berryStarted=now;}
 }else if(now-anayo.berryStarted>=5000){anayo.berryStage=null;anayo.berriesEaten=true;anayo.berriesInAtrium=true;refreshAnayo()}
 drawAnayo(now);
}
function drawAnayoMapBerries(now){
 if(anayo.zone!==6)return;
 for(const [i,id] of [2,4,0,1,3].entries()){
  const walker=anayo.berryWalkers?.[i],entering=anayo.berryStage==='entering';
  const x=entering?walker.x:1244+i*25,y=entering?walker.y:137;
  if(entering){figure(id,x,y,.63,1,false,Math.sin(now/110)*1.5,{plain:true,noPack:true});continue}
  ctx.save();ctx.translate(x,y-26);ctx.scale(.7,.7);const bite=(Math.sin(now/260+i)+1)/2;
  drawPortraitBody(id,now,{hands:{1:[7-bite*4,24-bite*15],'-1':[-7,24]}});drawFace(id,0,people[id].skin,false,false,false,.6*bite);
  rect(-9,21,6,5,'#c7ae7b');for(let b=0;b<5;b++)rect(-8+b%3*1.6,21+Math.floor(b/3)*1.6,1.3,1.3,'#45436c');
  rect(6-bite*4,22-bite*15,1.6,1.6,'#45436c');ctx.restore();
 }
 // The existing low wall occludes their legs: all five are inside the same atrium.
 if(anayo.berryStage!=='entering'){rect(1200,132,151,12,'#c5ad70');anayoStone(1200,143,151,3)}
}
function leaveAnayoBerryPose(){
 if(!anayo.berriesInAtrium)return;anayo.berriesInAtrium=false;
 anayo.x=167;anayo.y=150;
 for(const [i,f] of (anayo.followers??[]).entries()){f.x=1342-i*25;f.y=144;f.walk=0}
 anayo.followTrail=[{x:1220,y:144},{x:1367,y:150}];
}
function returnAnayoAtrium(){
 Object.assign(anayo,{zone:6,x:167,y:150,dir:1});anayoTarget=anayoSelected=anayoChoices=null;anayoCamera=1200;mountAnayo();
}
function tryAnayoDeparture(){
 if(!anayo.berriesEaten||!anayo.secondMealFinished||anayo.phase!==3)return;
 if(!anayo.churchKeyCompleted||anayo.keyPieces!==5){if(screen!=='anayo')returnAnayoAtrium();anayoSay('Jose: Antes de seguir a Miyares, tenemos que completar la misión de la llave dentro de la iglesia.');return}
 showAnayoMiyaresTransition();
}
function showAnayoMiyaresTransition(){globalThis.musicCue?.('miyares');
 if(!anayo.churchKeyCompleted||anayo.keyPieces!==5||!anayo.berriesEaten||!anayo.secondMealFinished||anayo.phase!==3)return;
 startMiyaresWalk();
}
