let statuePuzzle;
scenarios.statue={
 title:'Breceña · La estatua rota',validate:s=>Number.isFinite(s.savedAt)&&['reward','advice','sleep','morning'].includes(s.checkpoint),
 resume:s=>{startBrecena({...s,phase:5,night:s.checkpoint!=='morning'});if(s.checkpoint==='morning')startBrecena({...s,morning:true,night:false});else if(s.checkpoint==='sleep')returnFromSaint();else if(s.checkpoint==='advice')showSaintAdvice();else showStatueReward()}
};
function saveStatue(checkpoint){
 try{
  localStorage.setItem(saveKey,JSON.stringify([{...brecena,scenario:'statue',checkpoint,gameDate:checkpoint==='morning'?'2026-07-11':undefined,keyPieces:4,time:checkpoint==='morning'?'8:30':'23:53',savedAt:Date.now()},...readSavedGames()]));
  app.querySelector('.save-feedback').textContent='Partida guardada.';
 }catch(error){app.querySelector('.save-feedback').textContent=saveFailureMessage(error)}
}
function drawChurchInterior(){
 rect(0,0,200,180,'#302b31');
 poly([[15,0],[185,0],[174,130],[26,130]],'#695747');
 for(const x of [22,163]){rect(x,10,14,123,'#89704e');rect(x-3,123,20,6,'#b09a72')}
 poly([[61,99],[61,38],[100,9],[139,38],[139,99]],'#4e3d37');
 line([[100,30],[100,72]],'#d7bc70',3);line([[86,43],[114,43]],'#d7bc70',3);
 rect(48,105,104,25,'#aa8b60');rect(45,102,110,6,'#e4d8b7');
 rect(0,132,200,48,'#746350');
 for(let y=134;y<180;y+=10)line([[0,y],[200,y]],'#a18b70',.7);
 for(const x of [56,144]){rect(x,84,3,18,'#e8d7a5');poly([[x-1,84],[x+1,77],[x+3,84]],'#f8cb66')}
 rect(0,0,200,180,'#080c19a8');
}
function drawSaint(x,y,w,h){
 ctx.save();ctx.translate(x,y);ctx.scale(w/80,h/200);
 // Robe, mantle and folded hands follow the reference statue.
 poly([[28,31],[15,43],[11,83],[15,126],[9,182],[26,191],[65,186],[60,138],[66,82],[57,43],[47,32]],'#302d28');
 poly([[20,47],[29,40],[43,49],[56,51],[59,100],[67,178],[55,186],[26,188],[17,175],[24,131]],'#b28b38');
 poly([[28,51],[34,71],[27,112],[24,166],[30,185],[19,174],[22,118]],'#edce76');
 poly([[40,69],[48,95],[43,126],[55,170],[61,181],[49,177],[35,135]],'#e4bc58');
 poly([[52,60],[56,98],[51,112],[59,153],[65,178],[56,170],[45,118]],'#79602e');
 for(const [xx,yy,len] of [[29,75,33],[35,99,42],[31,132,43],[45,120,49],[54,88,28]])line([[xx,yy],[xx-3,yy+len]],'#f8dfa0',1.3);
 poly([[25,35],[18,47],[15,83],[23,104],[43,112],[57,98],[58,62],[51,37],[43,47]],'#343a35');
 poly([[23,43],[19,71],[23,91],[37,101],[47,96],[30,89]],'#555b4b');
 line([[25,47],[22,72],[26,87],[44,99],[54,93]],'#879078',1.3);
 poly([[34,15],[30,22],[32,36],[41,44],[49,34],[50,19],[44,12]],'#ad8d70');
 poly([[32,24],[30,14],[38,7],[47,10],[52,20],[48,32],[46,19],[40,15],[35,19]],'#36352f');
 line([[36,22],[38,23],[40,22]],'#302a26',1.1);line([[44,23],[47,23]],'#302a26',1.1);
 line([[42,23],[41,29],[44,29]],'#74543f',.85);
 poly([[33,29],[37,32],[41,31],[47,29],[46,38],[41,43],[36,38]],'#4a4438');
 line([[39,34],[42,35],[44,33]],'#d0af89',.85);
 poly([[24,63],[29,59],[38,68],[43,79],[38,81],[29,71]],'#b99a77');
 for(let i=0;i<4;i++)line([[28+i*2,63],[34+i*2,73]],'#e0bf97',.8);
 poly([[55,76],[50,75],[43,82],[33,85],[30,81],[38,77],[46,69],[52,68]],'#bd9e79');
 rect(24,185,12,10,'#282b29');rect(48,184,12,10,'#282b29');
 line([[25,194],[36,194]],'#6c6652',1.3);line([[48,193],[61,193]],'#6c6652',1.3);
 ctx.restore();
}
function statueScene(title,copy,draw,buttons,showTitle=false,sky=false){
 specialScene(title,copy,time=>{
  const box=ctx.canvas.getBoundingClientRect(),height=Math.max(180,200*box.height/box.width);
  if(ctx.canvas.height!==Math.round(height*density))ctx.canvas.height=Math.round(height*density);
  ctx.setTransform(density,0,0,density,0,0);
  rect(0,0,200,height,sky||title==='El santo'?'#a9c4d3':'#141419');
  ctx.save();ctx.translate(0,(height-180)*.45);draw(time);ctx.restore();
 },buttons,showTitle,'statue-cinematic',180);


}
function drawChurchPilo(time){
 drawChurchInterior();
 ctx.save();ctx.translate(100+Math.sin(time/650)*2,23);ctx.scale(3.1,3.1);
 drawBrecenaPortraitLegs(4);drawPortraitBody(4,time,null);drawFace(4,0,people[4].skin,true,false,false,[.3,1.1,.6][Math.floor(time/140)%3]);ctx.restore();
 drawCiderBubbles(105,48,time);
}
function showStatueAccident(){globalThis.musicCue?.('chapel');
 let crashed=false;
 statueScene('La estatua rota','',time=>{
  drawChurchInterior();
  const walk=Math.min(1,time/2100),fall=Math.max(0,Math.min(1,(time-2100)/950));
  figure(4,18+walk*87,158,.95,1,false,Math.sin(time/120),{plain:true,noPack:true,brecenaClothes:true});
  drawCiderBubbles(18+walk*87,126,time);
  if(fall<1){
   ctx.save();ctx.translate(125,133);ctx.rotate(fall*1.6);drawSaint(-16,-83,32,83);ctx.restore();
  }else{
   if(!crashed){crashed=true;playEffect('statueCrash')}
   for(let i=0;i<8;i++){
    ctx.save();ctx.translate(94+i*9,148+(i%3)*5);ctx.rotate((i%2?1:-1)*.5);
    ctx.beginPath();ctx.rect(-6,-10,12,20);ctx.clip();drawSaint(-6-i%2*12,-10-Math.floor(i/2)*20,24,80);
    ctx.restore();
   }
  }
 },[['SALIR HUYENDO',()=>showStatueResolve(false)],['ARREGLARLO',()=>showStatueResolve(true)]],false);
 const buttons=app.querySelector('.story-buttons');buttons.hidden=true;
 sceneCue={delay:4400,action:()=>{buttons.hidden=false}};
}
function showStatueResolve(fix){globalThis.musicCue?.('chapel');
 statueScene('Pilo',fix?'Por supueeesto… Hip. Esto lo arreglo yo. No será tan difícil…':'Seré viejo y lo que quieraaas… Hip. Pero no soy ningún cobarde. Yo siempre me hago responsable de mis actos.',drawChurchPilo,[['ARREGLAR LA ESTATUA',startStatuePuzzle]]);
}
function statueCells(){
 const nodes=[[[0,0],[40,0],[80,0]],[[0,50],[35,44],[80,50]],[[0,100],[45,105],[80,100]],[[0,150],[37,145],[80,150]],[[0,200],[40,200],[80,200]]];
 return Array.from({length:8},(_,i)=>{
  const row=Math.floor(i/2),col=i%2,a=nodes[row][col],b=nodes[row][col+1],c=nodes[row+1][col+1],d=nodes[row+1][col];
  return [a,[(a[0]+b[0])/2,(a[1]+b[1])/2+(row?5:0)],b,[(b[0]+c[0])/2+(col===0?5:0),(b[1]+c[1])/2],c,[(c[0]+d[0])/2,(c[1]+d[1])/2+(row===3?0:5)],d,[(d[0]+a[0])/2+(col===1?5:0),(d[1]+a[1])/2]];
 });
}
function startStatuePuzzle(){
 const slots=Array.from({length:8},(_,i)=>i);
 for(let i=7;i>0;i--){const j=Math.floor(Math.random()*(i+1));[slots[i],slots[j]]=[slots[j],slots[i]]}
 if(slots.every((value,i)=>value===i))slots.reverse();
 statuePuzzle={pieces:statueCells().map((points,i)=>{
  const slot=slots[i],minX=Math.min(...points.map(p=>p[0])),minY=Math.min(...points.map(p=>p[1]));
  const maxX=Math.max(...points.map(p=>p[0])),maxY=Math.max(...points.map(p=>p[1]));
  return {points,minX,minY,maxX,maxY,x:(slot%2?227:18)-minX,y:20+Math.floor(slot/2)*68-minY,placed:false};
 }),drag:null};
 specialScene('La estatua rota','Arrastra los trozos de la estatua al lugar correcto. Cuando acabes, pégalo todo.',drawStatuePuzzle,[['PEGAR',showStatueReward]],false,'statue-puzzle',330);
 screen='statue-puzzle';app.dataset.screen=screen;
 const glue=app.querySelector('.story-buttons button');glue.disabled=true;
 const canvas=app.querySelector('canvas');
 canvas.style.touchAction='none';
 // The canvas is centered with object-fit:contain. Exclude the blank margins on either axis.
 function point(e){
  const r=canvas.getBoundingClientRect(),scale=Math.min(r.width/300,r.height/330);
  return {x:150+(e.clientX-r.left-r.width/2)/scale,y:165+(e.clientY-r.top-r.height/2)/scale};
 }
 function movePiece(drag,e){
  const p=point(e),piece=drag.piece;
  // Offsets are relative to the whole statue, not the fragment's top left.
  piece.x=Math.max(-piece.minX,Math.min(300-piece.maxX,p.x-drag.dx));
  piece.y=Math.max(-piece.minY,Math.min(330-piece.maxY,p.y-drag.dy));
 }
 canvas.onpointerdown=e=>{
  if(statuePuzzle.drag)return;
  const p=point(e);
  const piece=[...statuePuzzle.pieces].reverse().find(piece=>!piece.placed&&statuePointInside(p.x-piece.x,p.y-piece.y,piece.points));
  if(!piece)return;
  e.preventDefault();canvas.setPointerCapture(e.pointerId);
  statuePuzzle.drag={piece,startX:piece.x,startY:piece.y,dx:p.x-piece.x,dy:p.y-piece.y,id:e.pointerId};drawStatuePuzzle();
 };
 canvas.onpointermove=e=>{
  const drag=statuePuzzle.drag;if(!drag||drag.id!==e.pointerId)return;
  movePiece(drag,e);drawStatuePuzzle();
 };
 const finish=e=>{
  const drag=statuePuzzle.drag;if(!drag||drag.id!==e.pointerId)return;
  movePiece(drag,e);
  const piece=drag.piece;
  if(Math.hypot(piece.x-110,piece.y-53)<13){piece.x=110;piece.y=53;piece.placed=true;playEffect('success')}
  statuePuzzle.drag=null;
  const complete=statuePuzzle.pieces.every(piece=>piece.placed);glue.disabled=!complete;glue.classList.toggle('statue-ready',complete);drawStatuePuzzle();
 };
 canvas.onpointerup=finish;
 canvas.onpointercancel=e=>{
  const drag=statuePuzzle.drag;if(!drag||drag.id!==e.pointerId)return;
  drag.piece.x=drag.startX;drag.piece.y=drag.startY;
  statuePuzzle.drag=null;drawStatuePuzzle();
 };
 canvas.onlostpointercapture=canvas.onpointercancel;
 canvas.width=300*density;canvas.height=330*density;drawStatuePuzzle();
}
function statuePointInside(x,y,points){
 let inside=false;
 for(let i=0,j=points.length-1;i<points.length;j=i++){
  const [ax,ay]=points[i],[bx,by]=points[j];
  if((ay>y)!==(by>y)&&x<(bx-ax)*(y-ay)/(by-ay)+ax)inside=!inside;
 }
 return inside;
}
function drawStatuePuzzle(){
 if(!statuePuzzle)return;
 ctx.setTransform(density,0,0,density,0,0);rect(0,0,300,330,'#28333b');
 rect(106,49,88,208,'#101b24');rect(110,53,80,200,'#6c7069');
 const drawPiece=piece=>{
  ctx.save();ctx.translate(piece.x,piece.y);ctx.beginPath();
  piece.points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.clip();
  drawSaint(0,0,80,200);
  if(piece.placed){ctx.fillStyle='#f3df8330';ctx.fillRect(0,0,80,200)}
  ctx.restore();
  ctx.save();ctx.translate(piece.x,piece.y);line([...piece.points,piece.points[0]],piece.placed?'#c8ed9e':'#ddc89c',piece.placed?1.7:.9);ctx.restore();
 };
 for(const piece of statuePuzzle.pieces)if(piece!==statuePuzzle.drag?.piece)drawPiece(piece);
 if(statuePuzzle.drag)drawPiece(statuePuzzle.drag.piece);
 avLabel(statuePuzzle.pieces.filter(p=>p.placed).length+' / 8',150,295,'#f5e0ad',12);
}
function showStatueReward(){globalThis.musicCue?.('statue');
 if(screen==='statue-puzzle'&&!statuePuzzle.pieces.every(p=>p.placed))return;
 if(typeof completeMinigame==='function'&&completeMinigame('statue'))return;
 brecena.statueFixed=true;playEffect('success');
 statueScene('Pilo','¡Soy el mejor, soy el mejor, no hay nada que no pueda arreglar!',time=>{
  drawChurchInterior();const bounce=Math.abs(Math.sin(time/180))*5;
  ctx.save();ctx.translate(100+Math.sin(time/250)*5,37-bounce);ctx.scale(2.5,2.5);
  drawBrecenaPortraitLegs(4);drawPortraitBody(4,time,{side:1,hand:[11,8],grip:true});drawFace(4,0,people[4].skin,true);
  drawCiderBottle(12,10,.9);drawHand(11,8,people[4].skin,-1,true);ctx.restore();drawCiderBubbles(107,52,time);
  for(let i=0;i<48;i++)rect(seed(i+413)*200,(time*.034+i*13)%138,2,1.5,['#efd16d','#ea8d9a','#92d7b0','#9babe4'][i%4]);
 },[['IR A DORMIR LA MONA',showSaintGift],['GUARDAR',()=>saveStatue('reward')]]);
}
function drawSaintHeaven(time,key=false){
 rect(0,0,200,138,'#a9c4d3');
 for(let i=0;i<10;i++){ctx.beginPath();ctx.ellipse((i*37+time*.003)%240-20,40+i%3*32,34,11,0,0,Math.PI*2);ctx.fillStyle='#eef2e5';ctx.fill()}
 ctx.beginPath();ctx.arc(100,40,33,0,Math.PI*2);ctx.fillStyle='#f6dfa873';ctx.fill();
 drawSaint(77,10+Math.sin(time/700)*2,46,118);
 ctx.beginPath();ctx.ellipse(100,15,22,6,0,0,Math.PI*2);ctx.strokeStyle='#ffe994';ctx.lineWidth=2;ctx.stroke();
 if(key){
  ctx.save();ctx.translate(135,76);ctx.rotate(-.4);
  poly([[-5,-12],[2,-14],[6,-8],[3,-3],[7,2],[1,9],[-4,6],[-2,0],[-6,-4]],'#e9bd50');
  line([[-3,-10],[1,-11],[3,-8],[0,-4]],'#fff0a0',1.1);ctx.restore();
  avLabel('✦',146,66+Math.sin(time/180)*2,'#fff4c0',13);
 }
}
function showSaintGift(){globalThis.musicCue?.('chapel');
 statueScene('El santo','Has hecho una buena acción, Pilo. Por eso, te voy a dar este trozo de la llave que necesitarás para entrar en la Santa Cueva.',t=>drawSaintHeaven(t,true),[['ENSAMBLAR LLAVE',showFourthKey]]);
}
function showFourthKey(){globalThis.musicCue?.('chapel');
 brecena.keyPieces=4;
 specialScene('Llave de la Cueva','¡Enhorabuena! Has encontrado la cuarta pieza de la Llave de la Cueva. Ya tienes la mitad. Reúne las cuatro piezas restantes para abrir la entrada a la Santa Cueva y completar tu viaje.',time=>{
  rect(0,0,200,138,'#202d3c');ctx.save();ctx.translate(10,32);drawMagicKey(time<900?3:4);ctx.restore();
 },[['GRACIAS',showSaintAdviceChoice],['GUARDAR',()=>saveStatue('advice')]]);
}
function showSaintAdviceChoice(){globalThis.musicCue?.('chapel');
 statueScene('El santo','Además, te voy a dar un buen consejo…',drawSaintHeaven,[['ESCUCHAR CONSEJO',showSaintAdvice],['IR A DORMIR LA MONA',()=>{
  statueScene('Pilo','Sssshhhh… Ahora no puedo dormir sin saber el consejo que me quiere dar este santo.',drawChurchPilo,[['ESCUCHAR CONSEJO',showSaintAdvice]]);
 }]]);
}
function showSaintAdvice(){globalThis.musicCue?.('chapel');
 brecena.keyPieces=4;
 statueScene('El santo','Cuando llegues a Cuadonga y hables con la Santina, no le pidas… pss, pss, mmm… shhh… Tienes que pedirle… pss-pss… mmm… shhh…',drawSaintHeaven,[['CONTINUAR',showPiloThanksSaint]]);
}
function showPiloThanksSaint(){
 statueScene('Pilo','Graaasias, santito… Hip. Te debo una. ¡A tu salú! La próxima ronda la pago yo… Tú pon el milagro, que yo pongo la sidra.',drawChurchPilo,[['A DORMIR LA MONA',returnFromSaint],['GUARDAR',()=>saveStatue('sleep')]]);
}
function returnFromSaint(){
 brecena.keyPieces=4;brecena.saintAdvice=true;brecena.night=true;brecena.zone=4;brecena.x=100;brecena.y=139;mountBrecena();
}
function drawPiloBed(time){
 rect(0,0,200,180,'#645346');
 rect(28,9,144,166,'#553f34');rect(34,15,132,156,'#c6b6a1');
 poly([[48,24],[150,24],[157,66],[43,66]],'#eee3c8');
 ctx.save();ctx.translate(100,29);ctx.scale(3,3);
 drawFace(4,0,people[4].skin,false);
 const closing=Math.min(1,time/1600);
 for(const side of [-1,1]){
  rect(side*3-1.7,4.1,3.4,1.9*closing,people[4].skin);
  if(closing>.8)line([[side*3-1.3,5.7],[side*3+1.3,5.7]],'#624633',.7);
 }
 ctx.restore();
 poly([[36,66],[163,66],[167,171],[34,171]],'#53778d');
 line([[38,67],[160,67]],'#b2c5cb',3);
 avLabel('ZZZZZ',153,25+Math.sin(time/400)*2,'#e2e9cd',10);
}
function drawFriendsWaking(time,rising=false){
 rect(0,0,200,180,'#bca68b');rect(0,143,200,37,'#88735d');
 for(let y=147;y<180;y+=10)line([[0,y],[200,y]],'#a18c73',.7);
 const progress=rising?Math.max(0,Math.min(1,time/2000)):0;
 for(const [i,id] of [4,1].entries()){
  const x=10+i*94,bed=129;
  for(const yy of [79,bed]){
   rect(x,yy,83,6,'#674b39');rect(x+4,yy-5,75,5,'#e3d7bc');
   rect(x+5,yy-8,18,5,'#f0e4cb');
  }
  for(const xx of [x,x+80])rect(xx,45,3,101,'#5b4232');
  for(let yy=62;yy<144;yy+=10)rect(x+64,yy,18,1.7,'#9e7955');
  // The body pivots from the hip while the legs stay on the mattress.
  ctx.save();ctx.translate(x+43,bed-7);ctx.rotate(-Math.PI/2*(1-progress));ctx.scale(.8,.8);ctx.translate(0,-30);
  portraitLowerBodyReady=true;drawPortraitBody(id,time,{hands:{[-1]:[-8,25],1:[8,25]}});
  ctx.translate(0,-1);drawFace(id,0,people[id].skin,rising);
  if(!rising)for(const side of [-1,1])line([[side*3-1,5],[side*3+1,5]],'#604733',1);
  ctx.restore();
  poly([[x+43,bed-12],[x+72,bed-10],[x+76,bed-2],[x+40,bed-2]],'#638397');
  if(!rising)avLabel('ZZZ',x+33,bed-37+Math.sin(time/450+i)*2,'#edf0d3',9);
 }
}
function showFriendsRise(){globalThis.musicCue?.('chapel');
 statueScene('','',time=>drawFriendsWaking(time,true),[],false);
 sceneCue={delay:2000,action:startStageTwo};
}
function showPiloSleep(){globalThis.musicCue?.('chapel');
 const fadeStart=5000,clockStart=6500,alarmStart=11500,lightStart=13500,wakeStart=15500,end=19500;
 statueScene('Pilo','',time=>{
  if(time<wakeStart)drawPiloBed(Math.min(time,5000));
  else drawFriendsWaking(time-wakeStart,false);
  const dark=time<fadeStart?0:time<clockStart?(time-fadeStart)/1500:time<lightStart?1:Math.max(0,1-(time-lightStart)/2000);
  if(dark>0)rect(0,0,200,180,'rgba(0,0,0,'+dark+')');
  if(time>=clockStart&&time<wakeStart){
   const progress=Math.max(0,Math.min(1,(time-clockStart)/5000)),minutes=Math.floor(1433+progress*535)%1440;
   const label=String(Math.floor(minutes/60)).padStart(2,'0')+':'+String(minutes%60).padStart(2,'0');
   rect(54,76,92,28,'#0a1015');avLabel(label,100,97,'#bfe794',20);
  }
 },[['DESPERTAR',showFriendsRise]],false);
 const buttons=app.querySelector('.story-buttons');buttons.hidden=true;
 sceneCue={delay:alarmStart,action:()=>{
  playEffect('alarm');
  sceneCue={delay:end,action:()=>{buttons.hidden=false}};
 }};
}
function startStageTwo(){globalThis.musicCue?.('dawn');
 Object.assign(brecena,{night:false,morning:true,morningTask:'greet',chapterTime:'8:30',gameDate:'2026-07-11',sunrise:true,saintAdvice:true,keyPieces:4,phase:5,zone:6,x:73,y:138,following:false});
 statueScene('Amanece en Breceña','',time=>{
  if(time<7400){
   drawBrecenaBackground(6,time);
   if(time>=3000){
    for(const [i,id] of [0,1,2,3,4].entries()){
     const age=time-3000-i*650;
     if(age<0)continue;
     const t=Math.min(1,age/1800),targetX=25+i*35,targetY=149+i%2*8;
     figure(id,73+(targetX-73)*t,123+(targetY-123)*t,.85,targetX<73?-1:1,false,t<1?Math.sin(time/110)*1.4:0,{plain:true,noPack:true});
    }
   }
   if(time<3000){
    const dawn=1-Math.min(1,time/3000);
    rect(0,0,200,180,'rgba(13,23,48,'+(dawn*.78)+')');
   }else brecena.sunrise=false;
  }else{
   brecena.sunrise=false;
   const t=Math.min(1,(time-7400)/4500),world=1539+(1273-1539)*t;
   const camera=Math.max(1200,Math.min(1400,world-100));
   ctx.save();ctx.translate(-camera,0);
   for(const zone of [6,7]){
    ctx.save();ctx.translate(zone*200,0);ctx.beginPath();ctx.rect(0,0,200,180);ctx.clip();
    drawBrecenaBackground(zone,time);drawBrecenaResidents(zone,time);ctx.restore();
   }
   drawJano(world,138,.95,time,false,true);ctx.restore();
  }
 },[],false);
 sceneCue={delay:11900,action:()=>{brecena.sunrise=false;mountBrecena()}};
}
function talkStageTwo(){
 if(!brecena.morningTask||brecena.morningTask==='greet'){
  brecena.morningTask='toilet';
  brecenaSay('Jano: Voy a subir un momentín, que tengo que dejar un paquete urgente en el trono. Vosotros id calentando las botas.');return;
 }
 if(brecena.morningTask==='toilet'){brecenaSay('Jano: Primero voy a resolver ese asunto de peso que tengo pendiente.');return}
 if(brecena.morningTask==='wash'){brecenaSay('Jano: Un momento, que todavía tengo que lavarme las manos.');return}
 brecenaSay('Jano: ¡Buenos días, tropa! Ahora sí, ya voy con el equipaje aligerado.',[['BUENOS DÍAS',showMinigameTenEntrance]]);
}
function stageTwoToilet(){
 if(brecena.morningTask==='greet'){brecenaSay('Jano: Voy a avisar primero a mis compañeros.');return}
 if(brecena.morningTask!=='toilet'){brecenaSay('Jano: El trámite ya está despachado.');return}
 const wrong=()=>brecenaSay('Jano: Eso no va a solucionar lo que me está apretando.',[['VOLVER AL VÁTER',stageTwoToilet]]);
 brecenaSay('¿Qué hace Jano con el váter?',[
  ['DESPEDIR AL INQUILINO DEL BAJO VIENTRE',()=>{
   brecena.morningTask='wash';playEffect('water');
   brecenaSay('Jano: ¡Uf! Paquete entregado. Ahora, a lavarse las manos.');
  }],
  ['BUSCAR COBERTURA EN LA CISTERNA',wrong],['ENSAYAR UN DISCURSO DESDE EL TRONO',wrong]
 ]);
}
function stageTwoSink(){
 if(brecena.morningTask!=='wash'){brecenaSay('Jano: El lavabo está libre.');return}
 const wrong=()=>brecenaSay('Jano: Muy ocurrente, pero mis manos siguen esperando.',[['VOLVER AL LAVABO',stageTwoSink]]);
 brecenaSay('¿Qué hace Jano en el lavabo?',[
  ['PEINAR EL FLEQUILLO INVISIBLE',wrong],
  ['LAVAR LAS MANOS Y LAS PRUEBAS DEL DELITO',()=>{
   brecena.morningTask='ready';playEffect('water');brecenaSay('Jano: Manos limpias y conciencia tranquila. Voy a darles los buenos días.');
  }],
  ['PEDIRLE UN CAFÉ AL GRIFO',wrong]
 ]);
}
function showMinigameTenEntrance(){globalThis.musicCue?.('pack');
 showPackIntro();
}
