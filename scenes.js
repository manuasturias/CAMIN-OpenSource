const actionIcons={
 Hablar:'<path d="M3 4h18v12H10l-5 4v-4H3z"/><path d="M7 10h10"/>',
 Examinar:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',
 Actuar:'<path d="M8 13V5a2 2 0 0 1 4 0v6l2-2 5 2 1 5-4 5H9l-6-7a2 2 0 0 1 3-2z"/>'
};
const actionTones={Hablar:'talk',Examinar:'inspect',Actuar:'act'};
const diskIcon='<path d="M4 3h13l4 4v14H3V3z"/><path d="M7 3v7h10V3M7 21v-7h10v7M14 5v3"/>';
function iconMarkup(path){
 return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>';
}
function saveButton(className){
 return '<button type="button" class="icon-button icon-save '+className+'" aria-label="Guardar partida" title="Guardar partida">'+iconMarkup(diskIcon)+'</button>';
}
function actionPanel(spot,kind,handler){
 const panel=app.querySelector('.target-actions');if(!panel)return;
 if(typeof mountInteractionDock==='function')mountInteractionDock();
 const key=spot?kind+':'+(spot.key??spot.id)+':'+spot.name:'no-target';
 if(panel.dataset.target===key)return;panel.dataset.target=key;panel.replaceChildren();
 const name=document.createElement('strong');name.className='interaction-target';name.textContent=spot?.name??'';panel.append(name);
 const available=spot?(kind==='animal'?['Hablar','Examinar','Actuar']:kind==='human'?['Hablar','Examinar']:['Examinar','Actuar']):[];
 for(const verb of ['Hablar','Examinar','Actuar']){
  const button=document.createElement('button');button.type='button';button.className='icon-button interaction-standard icon-'+actionTones[verb];button.title=verb;button.disabled=!available.includes(verb);button.setAttribute('aria-label',verb+(spot?' · '+spot.name:''));
  button.innerHTML=iconMarkup(actionIcons[verb]);button.onclick=()=>{if(!button.disabled&&spot)handler(spot,verb)};panel.append(button)
 }
}
function dialogueTurns(say,lines,choices=null){
 function show(index){
  const next=index+1;
  say(lines[index],next<lines.length?[['CONTINUAR',()=>show(next)]]:choices);
 }
 show(0);
}
let sceneDraw=null,sceneCue=null;
const speakingScenes=new Set(['Taxista','Mariño','Pilo','Viajera','Jose','Taquillera','Vítor','Parroquiano','Telefonista','Granjero','Laura','Jano','Pilo','Pepe']);
const portraitSpeakerNames=new Set([...speakingScenes,'Miguel','Camarero','Cuervo','Esther','Recepcionista','Ambrosia','Jano el Vividor',...people.map(p=>p.name)]);
function specialScene(title,copy,draw,buttons,showTitle=true,layout='',artHeight=138){
 screen='special';earlyPortraitScene=layout.includes('early-full');portraitLowerBodyReady=false;app.dataset.screen=screen;sceneStart=gameNow();sceneDraw=(typeof fullSceneArt==='function'&&fullSceneEligible(layout,artHeight))?t=>fullSceneArt(draw,t,artHeight):draw;sceneCue=null;
 app.innerHTML='<section class="story-scene '+layout+((typeof fullSceneEligible==='function'&&fullSceneEligible(layout,artHeight))?' scene-expanded':'')+'">'+canvas(200,artHeight,title)+'<div class="scene-tools">'+exitButton()+'</div><div class="panel stack story-copy"><h2></h2><p></p><div class="story-buttons stack"></div><p class="save-feedback" role="status"></p></div></section>';
 app.querySelector('.leave').onclick=confirmExit;
 const heading=app.querySelector('h2');
 const showHeading=showTitle&&!portraitSpeakerNames.has(title);
 heading.textContent=showHeading?title:'';
 heading.hidden=!showHeading;
 app.querySelector('p').textContent=copy;
 app.querySelector('p').hidden=!copy;
 if(copy)app.querySelector('p').className=speakingScenes.has(title)?'speech':'narration';
 const controls=app.querySelector('.story-buttons');
 const tools=app.querySelector('.scene-tools');
 for(const [label,fn] of buttons){
  const b=document.createElement('button');if(label==='GUARDAR'){
   b.className='icon-button icon-save';b.title='Guardar partida';
   b.setAttribute('aria-label','Guardar partida');b.innerHTML=iconMarkup(diskIcon);
  }else{
   b.className=speakingScenes.has(title)&&buttons.length>1?'dialogue-option':'gold big';
   b.textContent=label;
  }
  b.onclick=fn;if(label==='GUARDAR')tools.insertBefore(b,tools.querySelector('.leave'));else controls.append(b);
 }
 prepareCanvas();sceneDraw(0);window.scrollTo(0,0);
}
// Keep the iris attached to the face after portrait framing, rotation and camera transforms.
let gameOverFace=null;
function rememberGameOverFace(x,y){
 const m=ctx.getTransform();
 gameOverFace={x:m.a*x+m.c*y+m.e,y:m.b*x+m.d*y+m.f,scale:Math.hypot(m.a,m.b)};
}
function drawGameOverIris(time,duration=1300){
 if(!gameOverFace)return;
 const {x,y,scale}=gameOverFace,w=ctx.canvas.width,h=ctx.canvas.height;
 const minimum=7.5*scale;
 const start=Math.max(Math.hypot(x,y),Math.hypot(w-x,y),Math.hypot(x,h-y),Math.hypot(w-x,h-y));
 const radius=still.matches?minimum:Math.max(minimum,start*(1-Math.max(0,time)/duration));
 ctx.save();ctx.setTransform(1,0,0,1,0,0);
 ctx.beginPath();ctx.rect(0,0,w,h);ctx.moveTo(x+radius,y);ctx.arc(x,y,radius,0,Math.PI*2);
 ctx.fillStyle='#000';ctx.fill('evenodd');ctx.restore();
}
function gameOverScene(copy,draw,buttons){
 specialScene('GAME OVER',copy,draw,buttons,false);
 const section=app.querySelector('.story-scene');
 section.classList.add('game-over-scene');
 const heading=app.querySelector('h2');
 heading.textContent='GAME OVER';heading.className='game-over-title';heading.hidden=false;
 app.querySelector('.story-copy').prepend(heading);
 const controls=app.querySelector('.story-buttons'),exit=app.querySelector('.leave');
 controls.hidden=exit.hidden=true;
 sceneCue={delay:5000,action:()=>{
  if(buttons.length)controls.hidden=exit.hidden=false;
  else cover();
 }};
}
// Shared standing portraits include connected legs; custom seated/occluded poses opt out.
let portraitLowerBodyReady=false;let earlyPortraitScene=false;
function drawPortraitLowerBody(id,skin,pose){
 const pants=pose?.legColor??people[id]?.pants??'#46505b',shorts=pose?.shorts??[0,3,4].includes(id),width=id===2?8.6:7.5;
 for(const side of [-1,1]){
  const x=side<0?-width:.6,w=width-.6;
  rect(x,28,w,shorts?9:15,pants);
  if(shorts)rect(x+.5,36,w-1,7,skin);
  line([[x,28],[x,37],[x+.5,43]],'#302b2e',.65);
  rect(x-.2,42,w+.8,3.5,'#4e4035');rect(x-.6,45,w+1.2,1.2,'#28272c');line([[x+1,42.8],[x+w-1,42.8]],'#aa9274',.6);
 }
}
function drawPortraitBody(id,time,pose,shirt=people[id].shirt,skin=people[id].skin){
 if(screen==='special'&&!portraitLowerBodyReady&&!pose?.noLegs)drawPortraitLowerBody(id,skin,pose);
 portraitLowerBodyReady=false;
 const jose=id===2,width=jose?9.3:id===1?7:8.4,ink='#24242d';
 const body=[[-4.6,12],[-width,13.5],[-width-1.2,17],[-width+.5,25],
  [-width+.2,30],[width-.2,30],[width-.5,25],[width+1.2,17],[width,13.5],[4.6,12]];
 poly(body,shirt);line([...body,body[0]],ink,.85);
 poly([[-4,10.8],[3.8,10.8],[3.5,12.5],[1.6,14.1],[-1.5,14.1],[-3.7,12.5]],skin);
 line([[-4.2,12],[-1.6,14.3],[1.6,14.3],[4.2,12]],ink,.65);
 if(jose){
  poly([[-7.9,14.2],[-4.8,13.6],[-3.5,16.9],[-5.7,19],[-8.9,17.5]],'#7d8057');
  poly([[1,15.1],[4.2,14.3],[7.6,15.2],[8.1,17.2],[5,18.9],[2,17.3]],'#343f36');
  poly([[-8.2,22],[-4.4,20],[-1.5,21.5],[-.7,25.3],[-3.7,27.5],[-8,26]],'#353e35');
  poly([[.5,23],[3.7,21],[7.8,22.2],[8,25.1],[4.5,25.8],[2,28],[.5,26.3]],'#92916c');
  line([[0,14.4],[0,30]],'#242e2a',.65);
  for(const x of [-6.7,2.6]){
   rect(x,19,4.1,4.4,'#414b3b');line([[x,19],[x+4.1,19],[x+3.6,20.4],[x+.5,20.4]],'#979477',.45);
  }
  line([[4.2,13],[7.4,25]],'#1f2528',1.5);
 }else if(id===1){
  ctx.save();ctx.textAlign='center';ctx.fillStyle='#fff2d8';ctx.font='bold 3px monospace';
  ctx.fillText('METALLICA',0,19.5,13);ctx.restore();
  line([[-6.5,18],[-7,21],[-4.7,19.6]],'#f5e6ca',.55);
  line([[6.5,18],[7,21],[4.7,19.6]],'#f5e6ca',.55);
  line([[-3.4,24],[0,21.4],[3.4,24],[0,26],[-3.4,24]],'#a96051',.55);
 }else if(id===4){
  line([[-6,23],[-3.5,23.5],[-2.5,22.8]],'#b5a084',.5);
  line([[4.1,26],[6.3,25.5]],'#b5a084',.55);
 }
 const motion=Math.sin(time/220)*.55;
 for(const side of [-1,1]){
  const x=side*width;
  const hand=pose?.hands?.[side]??(pose&&side===pose.side?pose.hand:[x*.62,26+side*motion]);
  const elbow=[x+side*(jose?2.9:2.4),23+side*motion];
  const cuff=[x+side*1.6,jose?21:18.5];
  line([[x*.83,15],cuff],ink,jose?6:4.8);
  line([[x*.83,15],cuff],shirt,jose?4.7:3.8);
  if(jose)line([[x*.85,15],[x+side*1.1,18.7]],'#7d8057',1.8);
  line([cuff,elbow,hand],ink,jose?4.4:3.7);
  line([cuff,elbow,hand],skin,jose?3.35:2.8);
  if(!(pose?.grip&&side===pose.side)&&!pose?.gripSides?.includes(side))drawHand(hand[0],hand[1],skin,-side,false,1.05);
 }
 if(jose){
  rect(4.3,14.9,3.7,6.7,'#111922');rect(6.9,12.5,.65,3.2,'#111922');
  rect(4.9,16,2.5,1.3,'#b4c892');rect(5.2,18.3,1.8,.45,'#717c80');
  rect(5.2,19.1,1.8,.45,'#717c80');
 }
}
function closePortrait(id,time,prop,pose){
 mountains(200,138,true);
 const framing=typeof fullPortraitFrame==='function'?fullPortraitFrame():null;
 ctx.save();ctx.translate(98,framing?framing.y:earlyPortraitScene?24:19);const scale=framing?framing.scale:earlyPortraitScene?3.35:4.1;ctx.scale(scale,scale);
 drawPortraitBody(id,time,prop?{side:1,hand:[9.3,10.5],grip:true}:pose);
 drawFace(id,0,people[id].skin,true,false,false,[0,.85,1.45,.55][Math.floor(time/100)%4]);
 if(prop){
  rect(8,3,4,7.5,'#243446');rect(8.7,3.8,2.6,4.5,'#a1d2cf');
  drawHand(9.3,10.5,people[id].skin,-1,true);
 }
 ctx.restore();
}
function drawCryingPilo(time=0){
 const box=ctx.canvas.getBoundingClientRect();if(!box.width||!box.height)return;
 const height=Math.max(110,200*box.height/box.width),pixels=Math.round(height*density);if(ctx.canvas.height!==pixels)ctx.canvas.height=pixels;
 ctx.setTransform(density,0,0,density,0,0);mountains(200,height,false);rect(0,0,200,height,'#15223965');
 const scale=Math.max(6.5,Math.min(11.5,(height+10)/28)),top=Math.max(8,height-28*scale);
 ctx.save();ctx.translate(100,top);ctx.scale(scale,scale);drawPortraitBody(4,0,{noLegs:true});drawFace(4,0,people[4].skin,false);
 for(const side of [-1,1]){
  const x=side*2.7;
  line([[x-side*1.3,4],[x,4.5],[x+side*1.1,5.2]],'#533942',.68);
  line([[x,6.45],[x+side*.25,8.5],[x+side*.72,10.8]],'#78bbef',.65);
  rect(x+side*.32,8,.22,1.4,'#d9f2ff');
  for(let i=0;i<3;i++){const age=((time/1150+i/3+(side===1?.37:0))%1+1)%1,dx=x+side*(.72+age*.35),dy=10.4+age*age*15,r=.35+age*.15;ctx.save();ctx.globalAlpha=1-age*.65;poly([[dx,dy-r*1.9],[dx+r,dy],[dx+r*.7,dy+r],[dx,dy+r*1.25],[dx-r*.7,dy+r],[dx-r,dy]],'#9cddff');line([[dx-r*.25,dy-r*.1],[dx-r*.25,dy+r*.5]],'#e4faff',.15);ctx.restore()}
 }
 line([[-1.8,10.1],[-.75,9.55],[.45,9.4],[1.8,10.1]],'#63363f',.75);ctx.restore()
}
function drawRaven(x,y,scale,time,direction=1){
 ctx.save();ctx.translate(x,y);ctx.scale(scale*direction,scale);
 const flap=Math.sin(time/100)*6;
 poly([[-18,6],[-9,0],[-1,-4],[5,-7],[11,-6],[14,-3],[19,-2],[13,0],[8,7],[1,10],[-7,8]],'#192333');
 poly([[-6,3],[-16,-4-flap],[-21,-10-flap],[-12,-8-flap],[-6,-5-flap],[2,2]],'#334459');
 rect(10,-4,1.5,1.5,'#e8c66f');ctx.restore();
}
function avRavenBranch(time){
 tree(140,99,true);
 line([[141,91],[141,55],[126,47],[117,47]],'#624c37',3.4);
 line([[141,70],[154,55],[161,54]],'#664e36',2.5);
 drawRaven(124,41,.54,0);
}
function returnToPiedras(next){
 start({stage,x:px,y:py,facing,used,message:'',tutorialSeen,hintText:''});
 next();
}
function earlySpecialScene(title,copy,draw,buttons,showTitle=true){const nativeHeight=['Taxista','Máquina de cambio','Taquillera','Viajera'].includes(title)?200:138;specialScene(title,copy,draw,buttons,showTitle,'early-full',nativeHeight)}
function drawAvilesOffice(){
 rect(0,0,200,200,'#b8c2b9');rect(0,154,200,46,'#626f70');for(let x=0;x<200;x+=24)line([[x,154],[x-8,200]],'#7c8984',.5);
 rect(12,21,54,82,'#596a70');rect(15,24,48,76,'#e4dfc5');avLabel('HORARIOS',39,35,'#31434c',5);for(let i=0;i<9;i++)line([[20,42+i*6],[58,42+i*6]],'#9aa8a0',1);
 rect(137,28,49,94,'#506571');for(let j=0;j<3;j++){rect(140,32+j*29,43,23,'#334951');for(let i=0;i<7;i++)rect(143+i*5,35+j*29,3.8,17,['#c99c68','#90a999','#d5cbab'][i%3])}
 rect(70,13,57,10,'#344e5b');avLabel('TAQUILLA',98,20,'#f1deb2',5);rect(145,122,28,18,'#273b48');rect(148,125,22,12,'#8eb6b0');rect(157,140,4,8,'#354850');rect(146,147,25,2,'#354850');
}
function taxiCallScene(){globalThis.musicCue?.('piedras');
 playEffect('phone');
 earlySpecialScene('Taxista','¿Piedras Blancas? Entendido. Voy para allá.',time=>{
  mountains(200,138,true);
  rect(0,128,200,72,'#697779');drawTeslaTaxi(128,151);
  ctx.save();ctx.translate(43,54);ctx.scale(2.65,2.65);
  drawPortraitBody(-1,time,{side:1,hand:[7.6,7],grip:true},'#46677a','#dda682');
  drawFace(1,0,'#dda682',true,false,false,[0,.8,1.4][Math.floor(time/110)%3]);
  line([[7.8,1.8],[7.6,7]],'#202836',2.1);
  drawHand(7.6,7,'#dda682',-1,true);ctx.restore();
 },[['CONTINUAR',()=>{stage=1;returnToPiedras(()=>{crowTime=gameNow();message='Un cuervo acaba de aterrizar junto a la parada y mira la mochila de Pilo.';if(!used)setPiedrasTutorial(1);else refresh()})}]]);
}
function crowSunScene(){globalThis.musicCue?.('piedras');
 earlySpecialScene('El cuervo al amanecer','',time=>{
  mountains(200,138,true);
  ctx.fillStyle='#ffd684';ctx.beginPath();ctx.arc(146,75-Math.min(22,time/85),15,0,Math.PI*2);ctx.fill();
  const x=89+Math.sin(time/640)*13,y=64+Math.sin(time/300)*3;
  drawRaven(x,y,2.8,time);
  rect(x+41,y-7,13,4,'#b47d42');rect(x+42,y-6,11,1.5,'#f6d49c');
 },[['CONTINUAR',()=>{stage=2;returnToPiedras(()=>setPiedrasTutorial(2))}]],false);
}
function selfieScene(){globalThis.musicCue?.('piedras');
 earlySpecialScene('Mariño','A ver, todos decimos PA-TA-TA.',time=>{
  closePortrait(0,time,true);
  if(time>=800&&time<1050)rect(0,0,200,138,'#fff7daba');
 },[['CONTINUAR',()=>{stage=3;returnToPiedras(()=>{locked=true;endStart=gameNow();showPhoto();refresh()})}]]);
 sceneCue={delay:800,action:()=>playEffect('photo')};
}
function avilesArrivalChoices(){
 const menu=app.querySelector('.choices');
 menu.replaceChildren();
 function set(buttons){
  menu.replaceChildren();
  for(const [label,fn] of buttons){
   const b=document.createElement('button');b.textContent=label;b.onclick=fn;menu.append(b);
  }
 }
 set([['PAGAR AL TAXISTA',()=>set(['Mariño','Vítor','Miguel'].map(name=>['Paga '+name,paidArrival]))],['HACER UN SIMPA',policeScene]]);
}
function paidArrival(){
 av.arrival=null;av.arrivalMenu=false;av.text='';
 av.exitTaxi=gameNow();playEffect('door');refreshAviles();
}
function boardVitorAndMiguel(after){
 avBoarding={
  time:gameNow(),people:[[3,av.vitorBesidePilo?230:215,130],[1,266,123]],
  done:()=>{av.vitorBoarded=true;sayAviles('');after?.()}
 };
 sayAviles('');
}
function avilesBriefing(){globalThis.musicCue?.('aviles');
 earlySpecialScene('Pilo','Ya estamos en Avilés, ahora tengo que buscar a Jose antes de subirnos al autobús, pero si encuentro alguna chavalina de buen ver a lo mejor le tiro los tejos, je, je, je.',t=>closePortrait(4,t),[
  ['BUSCA A JOSE',()=>{avAfter=null;avContinueLabel='Continuar';mountAviles()}]
 ]);
}
function policeScene(){globalThis.musicCue?.('aviles');
 playEffect('engine');
 gameOverScene('La policía detiene a los cuatro y se los lleva a comisaría.',time=>{
  mountains(200,138,true);rect(0,91,200,47,'#59636a');
  const carX=137+Math.max(0,1-time/750)*95;
  taxi(carX,93,232-carX);rect(carX-34,76,9,3,time%300<150?'#96dfff':'#315ca6');
  for(const [i,id] of [4,1,0,3].entries())figure(id,34+i*22,118,.64,1,false,Math.sin(time/90));
  avPerson(22,115,'#31466d','short');avPerson(123,115,'#31466d','short');
 },[['PAGAR LA FIANZA',()=>{av.arrival=null;av.arrivalMenu=false;avilesBriefing()}],['QUEDAR EN PRISIÓN',prisonScene]]);
}
function prisonScene(){globalThis.musicCue?.('aviles');
 gameOverScene('En prisión',time=>{
  const id=4;
  closePortrait(id,time);
  for(let x=15;x<200;x+=25)rect(x,0,5,138,'#323a46');
  const radius=180*Math.max(0,1-time/1700);
  ctx.beginPath();ctx.rect(0,0,200,138);ctx.arc(98,55,radius,0,Math.PI*2);
  ctx.fillStyle='#06090e';ctx.fill('evenodd');
 },[]);
}
function blondeScene(){globalThis.musicCue?.('aviles');
 earlySpecialScene('Viajera','Uf, eres superviejo, no te me acerques, que me das cringe.',time=>{
  mountains(200,200,true);
  drawAvilesTraveller(100,190,4.2,time);
 },[['CONTINUAR',()=>{
  av.step='jose';
  av.text='Pilo: Genial, soy super y estoy que crujo, un nuevo éxito para Pilo el conquistador.';
  avAfter=av.vitorBoarded?null:()=>boardVitorAndMiguel();
  mountAviles();playEffect('success');
 }]]);
}
function joseScene(){globalThis.musicCue?.('aviles');
 earlySpecialScene('Jose','Hombre, Pilo, ¿ya llegastéis? Ya salieron tres autobuses pa Xixón y me estaba meando.',time=>closePortrait(2,time),[
  ['CONTINUAR',()=>{
   av.step='request';
   av.x=806;av.y=122;av.facing=1;
   avFollow={x:785,y:121,facing:1};
   av.joseWalk={x:827,y:119};
   av.text='Jose: Voy ya pal autobús, no tardéis.';
   avContinueLabel='OK';
   avAfter=()=>{
    av.joseWalk.started=true;
    askForTicket();
   };
   mountAviles();playEffect('success');
  }]
 ]);
}
function changeScene(){globalThis.musicCue?.('aviles');
 playEffect('coins');
 earlySpecialScene('Máquina de cambio','',time=>{
  rect(0,0,200,200,'#667a80');rect(0,178,200,22,'#495d63');
  rect(34,12,132,174,'#283d4b');rect(38,15,124,165,'#a6b6ad');rect(42,19,116,157,'#718f89');line([[39,17],[160,17]],'#dbe2c8',1.5);
  rect(44,23,112,22,'#294c59');avLabel('CAMBIO',100,38,'#ffe2a1',13);rect(49,52,102,56,'#243b48');rect(54,57,92,42,'#a8c9a7');avLabel('50 €',100,77,'#2d534d',12);avLabel('CAMBIO EN MONEDAS',100,91,'#365b51',5);
  rect(52,119,60,10,'#263b45');rect(55,122,54,3,'#0e242e');rect(116,115,31,20,'#3b555e');avLabel('€',131,129,'#efd38c',10);rect(51,144,98,25,'#263e48');rect(56,148,88,16,'#142d37');line([[56,164],[144,164]],'#c5c6a9',1);
  for(let i=0;i<9;i++){const y=149+(time/70+i*5)%14;river18Circle(76+(i*17)%47,y,2.4,'#e9c36c');river18Circle(76+(i*17)%47,y,1.4,'#ba934d')}
 },[['CONTINUAR',()=>{av.step='ticket';av.text='Pilo recoge el cambio.';mountAviles();playEffect('success')}]],false);
}
function ticketScene(){globalThis.musicCue?.('aviles');
 playEffect('paper');
 earlySpecialScene('Taquillera','Aquí tienes.',time=>{
  drawAvilesOffice();
  ctx.save();ctx.translate(96,24);ctx.scale(3.35,3.35);
  poly([[-6,3],[-4.5,-1],[4,-1],[6,2],[6,19],[3.5,15],[-4,16],[-6,19]],'#24222d');
  drawPortraitBody(-1,time,{side:1,hand:[5,31.9],grip:true},'#9a4c5e','#d7a17c');
  drawFace(-1,0,'#d7a17c',true,false,false,[.5,1.1,1.6][Math.floor(time/125)%3]);
  poly([[-5.7,5],[-5.3,.3],[-2,-.8],[3,-.6],[5.4,1.8],[3.2,1.9],[-2.5,2.6],[-4.7,5.9]],'#24222d');
  ctx.restore();
  rect(0,132,200,42,'#906748');rect(0,130,200,4,'#c7a77b');line([[0,174],[200,174]],'#634f3f',2);
  rect(113,128,29,10,'#fff2c7');avLabel('XIXÓN',130,135,'#33444e',4.1);
  drawHand(96+5*3.35,24+31.9*3.35,'#d7a17c',-1,true,3.35);
 },[['CONTINUAR',()=>{av.step='handoff';av.text='Pilo recoge el billete para Xixón.';mountAviles();playEffect('success')}]]);
}
function bagScene(){globalThis.musicCue?.('aviles');
 playEffect('paper');
 earlySpecialScene('Pilo','Ahora sí que sí, ya me puedo subir al autobús.',time=>{
  closePortrait(4,time,false,{side:1,hand:[5.6,21.7],grip:true});
  poly([[116,80],[151,78],[154,115],[118,117]],'#e7aa55');
  rect(119,84,30,5,'#a34742');avLabel('PATATINAS',135,98,'#452b33',4.1);
  drawHand(121,108,people[4].skin,-1,true,4.1);
 },[['CONTINUAR',()=>{av.step='board';av.text='';mountAviles();playEffect('success')}]]);
}
function keyGiftScene(){globalThis.musicCue?.('aviles');
 earlySpecialScene('El regalo del cuervo','',time=>{
  mountains(200,138,true);drawRaven(70,68,2.45,time);
  figure(4,146,125,1.85,-1);
  const y=83+Math.sin(time/250)*3;
  poly([[105,y],[111,y-7],[121,y-5],[124,y+2],[113,y+6]],'#f5c35f');
  line([[110,y-3],[115,y+2],[123,y-4]],'#fff5b6',1.7);
  rect(113,y-12,1.4,5,'#fff5b6');rect(111,y-10,5,1.4,'#fff5b6');
 },[['CONTINUAR',()=>{av.key=true;showKeyPiece()}]],false);
}

function drawTeslaTaxi(x,y){
 ctx.save();ctx.translate(x,y);ctx.scale(.85,.85);
 poly([[-64,8],[-59,-6],[-37,-12],[-19,-29],[21,-29],[44,-11],[65,-4],[69,10],[61,18],[-57,18],[-66,13]],'#e5eceb');
 poly([[-32,-12],[-16,-25],[18,-25],[37,-11]],'#345564');line([[2,-25],[4,-11]],'#d6e2df',2);line([[-57,-3],[57,-1]],'#fff9e3',1.5);line([[5,-9],[6,14],[34,14]],'#a8b7b7',.8);rect(12,-5,9,1,'#667d82');rect(-19,-35,31,7,'#e1bd61');avLabel('TAXI',-3,-30,'#28363b',5);avLabel('TESLA',48,6,'#3b5055',3.3);
 for(const xx of [-42,44]){river18Circle(xx,17,11,'#222d34');river18Circle(xx,17,6.6,'#afc0c5');for(let i=0;i<5;i++){const a=i*Math.PI*.4;line([[xx,17],[xx+Math.cos(a)*5.5,17+Math.sin(a)*5.5]],'#e7eeea',.8)}}line([[52,-2],[64,0]],'#fff2b0',2);rect(-62,0,6,2,'#d26561');ctx.restore();
}
function drawAvilesTraveller(x,y,size=1,time=0){
 const skin='#e9bb98',hair='#dfb65f';ctx.save();ctx.translate(x,y);ctx.scale(size,size);
 // Adult traveller with a fitted jacket, soft golden hair and a clear, expressive face.
 for(const side of [-1,1]){line([[side*2.7,-13],[side*2.8,-2]],skin,2.3);poly([[side*2.8-1.6,-2],[side*2.8+2,-2],[side*2.8+3,0],[side*2.8-2,0]],'#3a3042')}
 poly([[-5,-29],[5,-29],[5.5,-22],[4,-15],[6,-12],[-6,-12],[-4,-22]],'#985d83');poly([[-2,-29],[2,-29],[0,-24]],'#f0d7b6');line([[-4,-16],[4,-16]],'#dfbe75',.6);
 for(const side of [-1,1])line([[side*5,-27],[side*6.4,-20],[side*4.5,-17]],skin,1.6);
 poly([[-5,-31],[-5.7,-35],[-4,-40],[0,-42],[4.5,-40],[6,-35],[5.3,-28],[4,-26],[4,-33],[-4,-33],[-4,-26],[-6,-28]],hair);
 cfEllipse(0,-34,4.5,5.9,skin);poly([[-4.5,-35],[-4,-39],[0,-41],[4,-39],[5,-36],[1,-38],[-2,-37]],hair);line([[-3,-39],[0,-40],[3,-39]],'#ffe0a0',.55);
 for(const side of [-1,1]){const xx=side*2;line([[xx-.9,-35.7],[xx+.8,-35.8]],'#906645',.4);rect(xx-.9,-35,1.9,1,'#fff6e8');rect(xx-.2,-35,.7,1,'#4e8c85');line([[xx-.9,-35.1],[xx+.9,-35.1]],'#60433c',.3);cfEllipse(side*3,-32.8,.9,.35,'#d9958e');river18Circle(side*4.3,-32.2,.55,'#eed18b')}
 line([[.2,-34.5],[-.2,-33],[.4,-32.9]],'#b98970',.3);line([[-1.4,-31.5],[0,-31],[1.5,-31.6]],'#ad546b',.5);ctx.restore();
}

// Village entrance boards used only by travel interludes.
function drawTransitionTownSign(name,x,y,width=88,postHeight=30){
 ctx.save();
 const h=21,post=x+width/2-1.35;
 rect(post,y+h-1,2.7,postHeight,'#7c898c');rect(post+.5,y+h,1,postHeight,'#c9d1d1');
 ctx.beginPath();ctx.roundRect(x,y,width,h,2.8);ctx.fillStyle='#f6f7ed';ctx.fill();
 ctx.beginPath();ctx.roundRect(x+1.5,y+1.5,width-3,h-3,2);ctx.strokeStyle='#c92239';ctx.lineWidth=1.8;ctx.stroke();
 let size=9;ctx.font='bold '+size+'px Arial,sans-serif';
 while(size>4&&ctx.measureText(name).width>width-11){size-=.25;ctx.font='bold '+size+'px Arial,sans-serif'}
 ctx.fillStyle='#131b20';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(name,x+width/2,y+h/2+.3);
 ctx.restore();
}
