const packObjects=[
 {id:'sock',name:'Un calcetín',weight:50},{id:'candy',name:'Un caramelo',weight:20},
 {id:'briefs',name:'Calzoncillos usados',weight:70},{id:'button',name:'Un botón',weight:10},
 {id:'leaf',name:'Una hoja seca',weight:7},{id:'toothpick',name:'Un palillo',weight:3},
 {id:'pin',name:'Un alfiler',weight:1},{id:'ticket',name:'Un papelito',weight:4},
 {id:'clip',name:'Un clip',weight:2},{id:'match',name:'Una cerilla',weight:6},
 {id:'band',name:'Una goma elástica',weight:5},{id:'feather',name:'Una pluma',weight:8}
];
let backpack;
for(const [id,title,resume] of [
 ['packVictory','La mochila de Pilo (minijuego superado)',showPackReward],
 ['janoDrive','El viaje de Jano',showJanoDriveIntro],
 ['janoDelivered','Llames · La Posada de la Venta',()=>showJanoDelivery()],
 ['toSietes','Camino a Sietes',()=>showSietesTransition()]
]){
 scenarios[id]={title,time:id==='janoDelivered'?'11:00':'10:10',gameDate:'2026-07-11',resume,validate:s=>Number.isFinite(s.savedAt)&&s.keyPieces===4};
}
function saveJanoChapter(scenario){
 try{
  localStorage.setItem(saveKey,JSON.stringify([{scenario,time:scenarios[scenario].time,gameDate:'2026-07-11',keyPieces:4,savedAt:Date.now()},...readSavedGames()]));
  app.querySelector('.save-feedback').textContent='Partida guardada.';
 }catch(error){app.querySelector('.save-feedback').textContent=saveFailureMessage(error)}
}
function showPackIntro(step=0){globalThis.musicCue?.('pack');
 const lines=[
  'Buenos días, chavales. Yo me tengo que ir ya, que tengo corderada pa desayunar en Mieres y luego parrillada en Candás.',
  'Si queréis que os lleve algo pa Llames, me decís, que me pilla de paso.'
 ];
 statueScene('Jano',lines[step],t=>brecenaClose(5,t,6),[[step?'ACEPTAR':'HABLAR',()=>step?choosePackFriend():showPackIntro(1)]],true);
}
function choosePackFriend(){globalThis.musicCue?.('pack');
 specialScene('La propuesta de Jano','¿Quién acepta la propuesta de Jano?',t=>brecenaClose(5,t,6),
  [0,3,2,1,4].map(id=>[brecenaNames[id],()=>packFriendAnswer(id)]),false);
 const buttons=app.querySelector('.story-buttons');buttons.classList.add('pack-faces');
 const previous=ctx;
 for(const [i,id] of [0,3,2,1,4].entries()){
  const button=buttons.children[i];button.className='icon-button pack-face';
  button.setAttribute('aria-label',brecenaNames[id]);button.title=brecenaNames[id];button.innerHTML=canvas(40,40,brecenaNames[id])+'<span>'+brecenaNames[id]+'</span>';
  ctx=button.querySelector('canvas').getContext('2d');ctx.setTransform(density,0,0,density,0,0);
  rect(0,0,40,40,'#29404b');ctx.save();ctx.translate(20,8);ctx.scale(2,2);drawFace(id,0,people[id].skin,true);ctx.restore();
 }
 ctx=previous;
}
function packFriendAnswer(id){
 const replies={
  0:'No voy a hacer a Jano llevarme nada a Llames, no tengo tan poca vergüenza.',
  3:'Todo lo que llevo en la mochila lo necesitaré pol camín.',
  2:'Yo solo podría llevar las cinco mochilas. Es del todo innecesaria su ayuda.',
  1:'¿Qué es lo que dijo? No me enteré. Taba pensando en cómo resolver la conjetura de Goldbach.',
  4:'Por supuesto, Jano, acepto tu ayuda. Espera un momentín que vacío mi mochila y te lo doy para que me lo lleves a Llames.'
 };
 statueScene(brecenaNames[id],replies[id],t=>brecenaClose(id,t,6),
  [[id===4?'PREPARAR MOCHILA':'ELIGE A OTRO',()=>id===4?showPackInstructions():choosePackFriend()]],true);
}
function showPackInstructions(step=0){globalThis.musicCue?.('pack');
 statueScene('Pilo',step?'Ayúdame a elegir los cuatro objetos más pesados de mi mochila para dárselos a Jano.':'Tengo que elegir qué quitar de la mochila pa dárselo a Jano y que lo lleve a Llames.',time=>{
  drawBrecenaInterior(9,0,0);
  ctx.save();ctx.translate(100,24);ctx.scale(2.7,2.7);drawBrecenaPortraitLegs(4);drawPortraitBody(4,time,null);drawFace(4,0,people[4].skin,true,false,false,[.4,1.1,.7][Math.floor(time/110)%3]);ctx.restore();
 },[['REHACER MOCHILA',()=>step?startBackpack():showPackInstructions(1)]],true);
}
function packIcon(index){
 const icon=document.createElement('span');icon.className='pack-object-art';icon.setAttribute('aria-hidden','true');
 icon.style.backgroundPosition=(index%4*100/3)+'% '+(Math.floor(index/4)*50)+'%';
 return icon;
}
function startBackpack(){
 backpack={selected:[],attempts:0,resetAt:0,complete:false};
 screen='backpack';app.dataset.screen=screen;
 app.innerHTML='<section class="backpack-game">'+exitButton()+'<h2>La mochila de Pilo</h2><section class="pack-scale" aria-label="Báscula"><div class="pack-total" aria-live="polite">0 g</div><div class="pack-tray"></div><div class="pack-scale-base"></div></section><p class="pack-instruction">Elige cuatro objetos para quitar 150 g.</p><div class="pack-grid"></div><p class="pack-message" role="status"></p><p class="pack-hint"></p><button class="gold pack-win" hidden>¡CONSEGUIDO!</button></section>';
 app.querySelector('.leave').onclick=confirmExit;
 const order=Array.from({length:12},(_,i)=>i);
 for(let i=11;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
 for(const index of order){
  const button=document.createElement('button');button.type='button';button.className='pack-object';button.setAttribute('aria-pressed','false');button.setAttribute('aria-label',packObjects[index].name);button.dataset.index=index;
  button.append(packIcon(index));

  button.onclick=()=>selectPackObject(index);app.querySelector('.pack-grid').append(button);
 }
 app.querySelector('.pack-win').onclick=showPackReward;
 renderBackpack();window.scrollTo(0,0);
}
function selectPackObject(index){
 if(screen!=='backpack'||backpack.resetAt||backpack.complete||backpack.selected.includes(index))return;
 backpack.selected.push(index);playEffect('tap');
 if(backpack.selected.length===4){
  const total=backpack.selected.reduce((n,i)=>n+packObjects[i].weight,0);
  backpack.complete=total===150;
  if(backpack.complete){playEffect('success')}
  else{
   backpack.attempts++;backpack.resetAt=gameNow()+1600;playEffect('slap');
  }
 }
 renderBackpack();
}
function renderBackpack(){
 const total=backpack.selected.reduce((n,i)=>n+packObjects[i].weight,0);
 const scale=app.querySelector('.pack-scale');
 scale.classList.toggle('pack-correct',backpack.complete);scale.classList.toggle('pack-wrong',!!backpack.resetAt);
 app.querySelector('.pack-total').textContent=total+' g';
 const tray=app.querySelector('.pack-tray');tray.replaceChildren();
 for(let slot=0;slot<4;slot++){
  const item=document.createElement('div');item.className='pack-slot';
  const index=backpack.selected[slot];
  if(index!==undefined){
   item.append(packIcon(index));
   const weight=document.createElement('strong');weight.textContent=packObjects[index].weight+' g';item.append(weight);
  }else item.innerHTML='<span class="pack-empty"></span><strong>—</strong>';
  tray.append(item);
 }
 for(const button of app.querySelectorAll('.pack-object')){
  const selected=backpack.selected.includes(Number(button.dataset.index));
  button.setAttribute('aria-pressed',String(selected));button.disabled=!!backpack.resetAt||backpack.complete||selected;
 }
 app.querySelector('.pack-message').textContent=backpack.complete?'':backpack.resetAt?'Necesito objetos más pesados.':'';
 const hints=['Prueba con el calcetín: pesa 50 g.','Los calzoncillos usados pesan 70 g.','El caramelo pesa 20 g.','Completa los 150 g con el botón de 10 g.'];
 app.querySelector('.pack-hint').textContent=hints.slice(0,Math.min(4,Math.floor(backpack.attempts/5))).join(' ');
 app.querySelector('.pack-win').hidden=!backpack.complete;
}
function tickBackpack(now){
 if(backpack.resetAt&&now>=backpack.resetAt){backpack.selected=[];backpack.resetAt=0;renderBackpack();app.querySelector('.pack-message').textContent='Necesito objetos más pesados. Prueba otra vez.'}
}
function setJanoChapterTime(time){
 brecena??={phase:5};
 Object.assign(brecena,{morning:true,night:false,chapterTime:time,gameDate:'2026-07-11'});
}
function showPackReward(){globalThis.musicCue?.('pack');
 if(typeof completeMinigame==='function'&&completeMinigame('pack'))return;
 setJanoChapterTime('10:10');
 playEffect('success');
 statueScene('Pilo','¡Genial! He conseguido quitar 150 gramos de peso muerto. ¡Gracias, Jano!',time=>{
  drawBrecenaInterior(9,0,0);
  const bounce=Math.abs(Math.sin(time/170))*9,turn=Math.cos(time/650);
  ctx.save();ctx.translate(100,149-bounce);ctx.scale(turn,1);
  figure(4,0,0,1.7,1,false,Math.sin(time/150)*2,{plain:true,noPack:true,brecenaClothes:true});ctx.restore();
  for(let i=0;i<54;i++)rect(seed(i+853)*200,(time*.035+i*13)%180,2,1.4,['#f6d581','#85c6a4','#d992a6','#98b8e4'][i%4]);
 },[['DÁRSELO A JANO',()=>showTinyBagExchange(0)],['GUARDAR',()=>saveJanoChapter('packVictory')]],true);
}
function drawTinyBag(x,y,scale=1){
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
 poly([[-4,0],[-3,-8],[3,-8],[5,0]],'#bfa46b');line([[-2,-8],[-2,-11],[2,-11],[3,-8]],'#7b6644',.8);
 line([[-2,-6],[-1,-1]],'#e1c797',.7);ctx.restore();
}
function drawTinyBagExchange(time,step){
 const extra=Math.max(0,ctx.canvas.height/density-180);
 drawBrecenaBackground(6,time,extra*.45,extra*.55);
 const pose={side:1,hand:[13,23],grip:true};
 ctx.save();ctx.translate(61,40);ctx.scale(2,2);drawBrecenaPortraitLegs(4);drawPortraitBody(4,time,pose);drawFace(4,0,people[4].skin,true);if(!step)drawTinyBag(14,24,.8);drawHand(13,23,people[4].skin,-1,true);ctx.restore();
 drawJano(140,134,2.1,time,false,false,{side:-1,hand:[-16,22],grip:true});
 if(step)drawTinyBag(105,99,1.1);drawHand(140-16*2.1,134+(22-38)*2.1,'#c89173',1,true,2.1);
}
function showTinyBagExchange(step){globalThis.musicCue?.('pack');
 statueScene(step?'Jano':'Pilo',step?'De nada, Pilo, pa eso estamos.':'Ahí lo llevas, Jano, muchas gracias por tu ofrecimiento.',t=>drawTinyBagExchange(t,step),[[step?'A LLAMES':'HABLAR',()=>step?showJanoDriveIntro():showTinyBagExchange(1)]],true);
}
function showJanoDriveIntro(){globalThis.musicCue?.('drive');
 setJanoChapterTime('10:10');
 statueScene('Jano','Y pa esta 💩 tengo que ir yo ahora a Llames. Eso me pasa por ofreceme… ¡Si es que no aprendo!',time=>{
  rect(0,0,200,180,'#6e8c8d');mountains(200,100,true);
  poly([[0,0],[19,0],[29,103],[0,120]],'#434a4e');poly([[179,0],[200,0],[200,120],[170,101]],'#434a4e');
  rect(0,139,200,41,'#384147');line([[0,142],[200,142]],'#8e989a',3);
  drawJano(100,160,2.8,time,false,false,{hands:{[-1]:[-9,27],1:[9,27]}});
  ctx.beginPath();ctx.ellipse(100,145,30,15,0,0,Math.PI*2);ctx.strokeStyle='#262e32';ctx.lineWidth=5;ctx.stroke();
  drawTinyBag(164,147,1.5);
 },[['CONDUCIR',showJanoDriveInstructions],['GUARDAR',()=>saveJanoChapter('janoDrive')]],true);
}
