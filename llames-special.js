// Misión especial de Llames: reciclar la lata de Pilo y conseguir la sexta pieza.
const llamesSpecialStages=['none','can','recycled','fetching','crowPiece','collected','assembled'];
const llamesSpecialStart=startLlames;
startLlames=function(save){
 const state={...save,specialStage:llamesSpecialStages.includes(save?.specialStage)?save.specialStage:'none',keyPieces:save?.keyPieces===6||save?.specialStage==='assembled'?6:5,friendsInside:save?.friendsInside===true,friendsEntry:null};
 if(state.walkStage==='returning'&&state.phase<3&&['reception','upstairs'].includes(state.room)&&state.specialStage!=='assembled')Object.assign(state,{room:'outside',zone:3,x:113,y:159,friendsInside:true});
 llamesSpecialStart(state);
 if(save?.specialKeyScreen)assembleLlamesSixth(true);
};
// Saved games must use the normalizing entry point, including older Llames saves.
scenarios.llames.resume=startLlames;
const llamesSpecialValidate=scenarios.llames.validate;
scenarios.llames.validate=s=>llamesSpecialValidate(s)&&(s.specialStage===undefined||llamesSpecialStages.includes(s.specialStage))&&(s.keyPieces!==6||s.specialStage==='assembled');
const llamesSpecialSpots=llamesSpots;
llamesSpots=function(zone=llames.zone,now=gameNow()){
 let out=llamesSpecialSpots(zone,now);if(llames.hideMode||llames.room!=='outside')return out;
 if(zone===2&&llames.specialStage==='none'){out=out.filter(s=>s.id!=='terraceTable');out.unshift({id:'trinaTin',name:'Lata amarilla de Trina',kind:'object',x:120,y:132,height:20})}
 if(zone===0){out=out.filter(s=>s.id!=='bins');for(const [id,name,x] of [['blueBin','Contenedor azul',27],['yellowBin','Contenedor amarillo',57],['greenBin','Contenedor verde',87]])out.push({id,name,kind:'object',x,y:143,height:38})}return out;
};

const llamesSpecialInteract=interactLlames;
interactLlames=function(spot,verb){
 if(llamesTarget||llamesChoices)return;
 if(!llames.hideMode&&llames.room==='outside'){
  if(spot.id==='trinaTin'){
   if(verb==='Examinar'){llamesSay('Miguel: Una lata amarilla de Trina, vacía, encima de la mesa de la terraza.');return}
   if(verb==='Actuar'&&llames.specialStage==='none'){llames.specialStage='can';llamesSelected=null;playEffect('tap');llamesSay('Miguel: Pilo lleva con esta lata dos días. Se la voy a llevar al contenedor, que él no puede con el alma.');return}
  }
  if(['blueBin','yellowBin','greenBin'].includes(spot.id)){
   if(verb==='Examinar'){llamesSay(spot.id==='yellowBin'?'Miguel: El amarillo es para latas y envases.':spot.id==='blueBin'?'Miguel: El azul es para papel y cartón.':'Miguel: El verde es para vidrio.');return}
   if(llames.specialStage==='can'){
    if(spot.id!=='yellowBin'){llamesSay('Miguel: Una lata va en el amarillo. Mejor la separo bien.');return}
    llames.specialStage='recycled';playEffect('coins');llamesSay('Miguel: La lata, al amarillo. Anda, hay algo brillante dentro… pero no llego a cogerlo.');return;
   }
   llamesSay(llames.specialStage==='none'?'Miguel: Cada cosa, a su contenedor.':llames.specialStage==='recycled'?'Miguel: Sigue brillando algo ahí dentro. Necesito ayuda para sacarlo.':'Miguel: Ya tiré la lata en el amarillo.');return;
  }
  if(spot.id==='crow'&&llames.specialStage!=='none'&&llames.specialStage!=='can'){
   if(verb==='Examinar'){llamesSay(llames.specialStage==='crowPiece'?'Miguel: El cuervo tiene el trozo brillante en el pico.':'Miguel: El cuervo me mira. Parece que vio cómo ayudé a Pilo.');return}
   if(llames.specialStage==='recycled'){
    llames.specialStage='fetching';llames.crowFetchStart=gameNow();llamesChoices=[];llamesSelected=null;llamesSay('El cuervo, que te vio ayudar a Pilo, grazna, se acerca al contenedor amarillo y se mete dentro.',[]);playEffect('crow');return;
   }
   if(llames.specialStage==='crowPiece'){llames.specialStage='collected';llamesSay('Miguel: ¡Gracias, compañero! Es otro trozo de la llave.');playEffect('success');return}
   llamesSay(llames.specialStage==='assembled'?'Miguel: Gracias otra vez por ayudarme.':'El cuervo deja escapar un graznido satisfecho.');return;
  }
 }
 llamesSpecialInteract(spot,verb);
};
const llamesSpecialRefresh=refreshLlames;
refreshLlames=function(){
 llamesSpecialRefresh();if(screen!=='llames')return;let b=app.querySelector('.assemble-sixth');if(!b){b=document.createElement('button');b.className='gold big assemble-sixth';b.textContent='ENSAMBLAR LLAVE';b.onclick=()=>assembleLlamesSixth();app.querySelector('.gamepanel').append(b)}
 let item=app.querySelector('.trina-inventory');if(!item){item=document.createElement('span');item.className='trina-inventory';item.setAttribute('aria-label','Lata amarilla de Trina');item.innerHTML='<svg viewBox="0 0 24 32" width="30" height="40" aria-hidden="true"><rect x="5" y="2" width="14" height="28" rx="3" fill="#e6c447"/><ellipse cx="12" cy="3" rx="7" ry="2" fill="#cdd3c0"/><path d="M9 3h6" stroke="#727c76"/><text x="12" y="19" text-anchor="middle" font-size="5" font-weight="bold" fill="#315f86">TRINA</text></svg>';app.querySelector('.controls').append(item)}item.hidden=llames.hideMode||llames.specialStage!=='can';
 b.hidden=llames.hideMode||llames.specialStage!=='collected'||!!llamesTarget||!!llamesChoices;
 if(typeof mountInteractionDock==='function')mountInteractionDock();
};
const llamesSpecialTick=tickLlames;
tickLlames=function(now,elapsed){
 if(llames?.friendsEntry&&now-llames.friendsEntry.start>=2200){llames.friendsEntry=null;llamesChoices=null;refreshLlames()}
 if(llames?.specialStage==='fetching'&&now-llames.crowFetchStart>=3200){llames.specialStage='crowPiece';llamesChoices=null;llamesSay('El cuervo sale del contenedor con el trozo brillante en el pico.');playEffect('crow')}
 llamesSpecialTick(now,elapsed);
};
const llamesSpecialCrow=llamesCrow;
llamesCrow=function(now){
 if(llames?.specialStage==='fetching'){
  const p=Math.max(0,Math.min(1,(now-llames.crowFetchStart)/3200)),enter=p<.35,exit=p>.68;
  const f=enter?p/.35:exit?(p-.68)/.32:1;
  return {x:enter?38+19*f:exit?57+22*f:57,y:enter?158-50*f:exit?108+50*f:108,dir:1,sixthMission:true,hidden:!enter&&!exit,hasPiece:exit};
 }
 if(llames?.specialStage==='crowPiece')return {x:79,y:158,dir:1,sixthMission:true,hasPiece:true};return llamesSpecialCrow(now);
};
const llamesSpecialDrawCrow=drawAnayoWalkingRaven;
drawAnayoWalkingRaven=function(bird,now){
 if(bird.sixthMission&&bird.hidden)return;llamesSpecialDrawCrow(bird,now);
 if(bird.hasPiece){const x=bird.x+14*bird.dir,y=bird.y-10;poly([[x-2,y-2],[x+2,y-3],[x+3,y],[x,y+2],[x-3,y]],'#edc66d');line([[x-1,y-1],[x+1,y]],'#fff4be',.7)}
};
const llamesSpecialHint=llamesHint;
llamesHint=function(){
 if(llames.walkStage==='returning'&&llames.specialStage!=='assembled')return llames.specialStage==='none'?'Recoge la lata amarilla de Trina que está en una mesa de la terraza, a la izquierda de la Posada.':llames.specialStage==='can'?'Lleva la lata al contenedor amarillo, a la izquierda de la plaza.':['recycled','crowPiece'].includes(llames.specialStage)?'Interactúa con el cuervo de los contenedores; puede ayudarte a recuperar lo que brilla.':'Pulsa ENSAMBLAR LLAVE para añadir la sexta pieza.';
 return llamesSpecialHint();
};
function assembleLlamesSixth(restored=false){
 if(!restored&&llames.specialStage!=='collected')return;
 llames.specialStage='assembled';llames.keyPieces=6;llames.specialKeyScreen=true;llamesTarget=llamesChoices=null;
 specialScene('Llave de la Cueva','¡Enhorabuena! Has encontrado la sexta pieza de la Llave de la Cueva. Solo faltan dos para completarla. Reúnelas: sin la llave completa no podrás entrar en la cueva ni culminar tu viaje.',t=>{rect(0,0,200,138,'#202d3c');ctx.save();ctx.translate(10,32);drawMagicKey(still.matches||t>=900?6:5);ctx.restore()},[['GUARDAR',saveLlames],['A DORMIR',()=>{llames.specialKeyScreen=false;Object.assign(llames,{room:'outside',zone:0,x:79,y:158,dir:1});llamesTarget=llamesSelected=llamesChoices=null;llamesCamera=0;llamesTrail=[];mountLlames()}]],true,'anayo-key');playEffect('success');
}

const llamesSpecialZone=drawLlamesZone;
drawLlamesZone=function(zone,now,top,bottom){
 llamesSpecialZone(zone,now,top,bottom);
 if(zone===2&&!llames.hideMode&&llames.specialStage==='none')drawLlamesTrina(120,129);
 if(zone===0&&!llames.hideMode&&['recycled','fetching'].includes(llames.specialStage)){const glow=.55+.45*Math.sin(now/180),x=58,y=110;ctx.save();ctx.globalAlpha=glow;line([[x-3,y],[x+3,y]],'#fff1aa',.9);line([[x,y-3],[x,y+3]],'#fff1aa',.9);river18Circle(x,y,1.3,'#e6bb58');ctx.restore()}
};
function drawLlamesTrina(x,y){
 ctx.save();ctx.translate(x,y);ctx.scale(.68,.68);x=0;y=0;
 const halo=ctx.createRadialGradient(0,-7,2,0,-7,12);halo.addColorStop(0,'rgba(255,255,90,.32)');halo.addColorStop(1,'rgba(255,255,90,0)');ctx.fillStyle=halo;ctx.fillRect(-12,-19,24,24);
 rect(x-4,y-15,8,15,'#ffff00');rect(x-3.1,y-13.5,1.3,12,'#ffffa0');
 ctx.beginPath();ctx.ellipse(x,y-15,4,1.2,0,0,Math.PI*2);ctx.fillStyle='#d5dcc6';ctx.fill();line([[x-1.6,y-15],[x+1.6,y-15]],'#737c72',.6);
 rect(x-3.6,y-10,7.2,5,'#ffff42');avLabel('TRINA',x,y-6.5,'#234a82',2.2);line([[x-3,y],[x+3,y]],'#d2d7bf',.7);
 line([[3,-13],[3,-9]],'#ffffe0',.7);line([[1,-11],[5,-11]],'#ffffe0',.7);ctx.restore();
}

const llamesSpecialGroup=llamesGroupPositions;
llamesGroupPositions=function(now){return llames.friendsInside?[]:llamesSpecialGroup(now)};
const llamesSpecialDrawGroup=drawLlamesWalkGroup;
drawLlamesWalkGroup=function(now){
 // The morning hide game has its own search animation, even if the group entered the inn the night before.
 if(llames.hideMode||!llames.friendsInside){llamesSpecialDrawGroup(now);return}
 if(llames.room!=='outside'||!llames.friendsEntry)return;
 const entry=llames.friendsEntry;
 for(const [i,f] of entry.from.entries()){const p=Math.max(0,Math.min(1,(now-entry.start-i*230)/1400));if(p===1)continue;const x=f.x+(713-f.x)*p,y=f.y+(134-f.y)*p;figure(f.id,x,y,.87,1,false,Math.sin(now/110+f.id)*1.5,{plain:true,noPack:true})}
};
const llamesSpecialReception=enterLlamesReception;
enterLlamesReception=function(){
 if(llames.walkStage==='returning'&&llames.specialStage!=='assembled'){
  if(!llames.friendsInside){const from=llamesSpecialGroup(gameNow());llames.friendsInside=true;llames.friendsEntry={start:gameNow(),from};llamesSelected=null;llamesSay('Miguel: Entrad vosotros. Yo tengo una cosa pendiente y ahora subo.',[])}
  else llamesSay(llames.specialStage==='none'?'Miguel: Antes de entrar, voy a recoger la lata de Pilo de la terraza.':llames.specialStage==='can'?'Miguel: Antes de entrar, tengo que llevar la lata al contenedor amarillo.':llames.specialStage==='collected'?'Miguel: Antes de entrar, tengo que ensamblar la pieza de la llave.':'Miguel: Antes de entrar, tengo que terminar lo del cuervo y la pieza brillante.');
  return;
 }
 llamesSpecialReception();
};
const llamesSpecialParty=beginLlamesReceptionParty;
beginLlamesReceptionParty=function(){if(llames.friendsInside){llamesReceptionParty=null;llamesChoices=null;return}llamesSpecialParty()};
const llamesSpecialPartyPositions=llamesReceptionPartyPositions;
llamesReceptionPartyPositions=function(now){return llames.friendsInside?[]:llamesSpecialPartyPositions(now)};
