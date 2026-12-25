// Three connected church screens, available throughout Anayo.
let anayoChurchTarget=null,anayoPickupStart=null;
function showAnayoChurchInterior(){
 if(anayo.berryStage)return;
 anayo.enterAtriumPending=false;
 anayo.churchInside=true;anayo.churchZone=1;anayo.churchX=100;anayo.churchY=158;anayoChurchTarget=null;
 anayoSelected=anayoChoices=null;mountAnayo();
}
function leaveAnayoChurch(){
 anayo.churchInside=false;anayo.zone=5;anayo.x=161;anayo.y=145;anayoSelected=anayoChoices=null;anayoChurchTarget=null;anayoCamera=1000;mountAnayo();
}
function anayoChurchSpots(){
 const z=anayo.churchZone;
 if(z===0)return [{id:'virgin',name:'Virgen',kind:'object',x:100,y:130,height:66},...(!anayo.keyCollected?[{id:'fifthKey',name:'Trozo brillante de la llave',kind:'object',x:88,y:142,height:13}]:[])];
 if(z===1)return [{id:'altar',name:'Altar',kind:'object',x:100,y:125,height:35},{id:'churchExit',name:'Puerta de salida',kind:'object',x:164,y:132,height:58}];
 return [{id:'saint',name:'Santo',kind:'object',x:100,y:130,height:65}];
}
function refreshAnayoChurch(){
 const hud=app.querySelector('.hud');hud.innerHTML=[0,1,2].map(i=>anayo.phase===2.5&&i===2?'<span class="half-cross">'+crossIcon(false)+'<span>'+crossIcon(true)+'</span></span>':crossIcon(i<Math.floor(anayo.phase))).join('');hud.setAttribute('aria-label',anayo.phase+' de 3 cruces iluminadas');
 app.querySelector('.place time').textContent=anayoTime();
 const busy=!!anayoChurchTarget||anayoPickupStart!==null;
 app.querySelector('.west').hidden=anayo.churchZone===0;app.querySelector('.east').hidden=anayo.churchZone===2;
 app.querySelector('.west').disabled=app.querySelector('.east').disabled=busy;
 app.querySelector('.controls').hidden=!!anayoChoices;app.querySelector('.save-game').disabled=busy;
 if(typeof setHintBulbs==='function')setHintBulbs(app.querySelector('.hint'),1,anayo.hintUsed?1:0);app.querySelector('.hint').disabled=busy||!!anayoChoices||anayo.hintUsed;
 const entry=app.querySelector('.hunt-entry');entry.textContent='ENSAMBLAR LLAVE';entry.hidden=!(anayo.keyCollected&&!anayo.churchKeyCompleted&&!busy);
 const choices=app.querySelector('.choices');choices.replaceChildren();
 for(const [label,action] of anayoChoices??[]){const b=document.createElement('button');b.textContent=label;b.onclick=action;choices.append(b)}
 updateAnayoChurchActions();
}
function updateAnayoChurchActions(){
 const spot=!anayoChurchTarget&&anayoPickupStart===null&&!anayoChoices?anayoChurchSpots().find(s=>s.id===anayoSelected&&Math.hypot(s.x-anayo.churchX,s.y-anayo.churchY)<65):null;
 if(spot)anayo.dir=Math.sign(spot.x-anayo.churchX)||anayo.dir;actionPanel(spot,spot?.kind,interactAnayoChurch);
}
function anayoChurchTap(event){
 if(anayoChurchTarget||anayoPickupStart!==null||anayoChoices)return;
 const box=event.currentTarget.getBoundingClientRect(),view=anayoViewport(box),x=(event.clientX-box.left)/view.scale,y=(event.clientY-box.top)/view.scale/view.yScale-view.top;
 const spot=anayoChurchSpots().filter(s=>Math.abs(s.x-x)<18&&y>=s.y-s.height&&y<s.y+9).sort((a,b)=>a.id==='fifthKey'?-1:b.id==='fifthKey'?1:0)[0];
 if(!spot&&x<20&&anayo.churchZone>0){moveAnayoChurch(-1);return}
 if(!spot&&x>180&&anayo.churchZone<2){moveAnayoChurch(1);return}
 if(!spot&&y<130)return;
 anayoSelected=spot?.id??null;anayoChurchTarget=spot?interactionStandPoint(spot,anayoChurchSpots(),anayo.churchX,8,192,143,172):{x:Math.max(8,Math.min(192,x)),y:Math.max(143,Math.min(172,y+6))};clearAnayoText();refreshAnayo();
}
function moveAnayoChurch(dir){
 if(anayoChurchTarget||anayoPickupStart!==null||anayoChoices)return;
 const next=anayo.churchZone+dir;if(next<0||next>2)return;
 anayoChurchTarget={x:dir>0?207:-7,y:158,next};anayo.dir=dir;anayoSelected=null;clearAnayoText();refreshAnayo();
}
function tickAnayoChurch(now,elapsed){
 const dt=Math.max(0,Math.min(100,elapsed));
 if(anayoChurchTarget){const t=anayoChurchTarget,dx=t.x-anayo.churchX,dy=t.y-anayo.churchY,d=Math.hypot(dx,dy),step=Math.min(d,dt*.105);if(d<1){if(t.next!==undefined){anayo.churchZone=t.next;anayo.churchX=anayo.dir>0?8:192;anayoChurchTarget={x:100,y:158}}else anayoChurchTarget=null;refreshAnayo()}else{anayo.churchX+=dx*step/d;anayo.churchY+=dy*step/d;if(Math.abs(dx)>1)anayo.dir=Math.sign(dx)}}
 if(anayoPickupStart!==null&&now-anayoPickupStart>=1200){anayoPickupStart=null;anayo.keyCollected=true;anayo.keyPieces=5;playEffect('success');refreshAnayo()}
 updateAnayoChurchActions();drawAnayoChurchMap(now);
}
function interactAnayoChurch(spot,verb){
 if(anayoChurchTarget||anayoPickupStart!==null)return;
 if(verb==='Examinar'){const copy={fifthKey:'Un trozo dorado de la llave brilla a los pies de la Virgen.',virgin:'La Virgen descansa sobre una peana de piedra.',saint:'Un santo sostiene un libro bajo el arco de su hornacina.',altar:'El altar ocupa el centro de la iglesia.',churchExit:'La puerta conduce de nuevo al pueblo.'};anayoSay(copy[spot.id]);return}
 if(spot.id==='fifthKey'&&!anayo.keyCollected){anayoChoices=null;clearAnayoText();anayoPickupStart=gameNow();refreshAnayo();return}
 if(spot.id==='churchExit'){leaveAnayoChurch();return}
 anayoSay(spot.id==='virgin'?'Jose: Voy a mirar a sus pies.':spot.id==='saint'?'Jose: Mejor no tocar al santo.':'Jose: Voy a dejar el altar como está.');
}
function drawAnayoChurchRoom(zone,now,top,bottom){
 rect(0,-top,200,180+top+bottom,'#c6bda5');
 poly([[0,-top],[100,18-top*.5],[200,-top],[183,128],[17,128]],'#ddd2b6');
 for(const x of [6,182]){rect(x,20-top*.4,12,114+top*.4,'#aaa38e');rect(x-2,126,16,5,'#8e8d7e')}
 rect(0,132,200,48+bottom,'#a39d8b');for(let y=140;y<180+bottom;y+=10)line([[0,y],[200,y]],'#888775',.6);
 for(let x=0;x<200;x+=28)line([[100+(x-100)*.65,132],[x,180+bottom]],'#888775',.6);
 for(const x of [26,155]){rect(x,38-top*.2,19,45,'#6a8b8b');rect(x+8,38-top*.2,2,45,'#c5ad70');rect(x,57-top*.2,19,2,'#c5ad70')}
 if(zone===1){
  rect(70,111,60,15,'#bfb79e');rect(66,106,68,6,'#eee1c1');line([[100,53],[100,91]],'#7d6442',3);line([[89,64],[111,64]],'#7d6442',3);
  for(const x of [75,123]){rect(x,98,2,8,'#ede2c5');poly([[x-.6,97],[x+1,92],[x+2.6,97]],'#edc66a')}
  for(const y of [145,166])for(const x of [13,125]){rect(x,y,59,4,'#7c6347');rect(x,y-12,59,4,'#92764f');rect(x+4,y,2,10,'#5e503c');rect(x+51,y,2,10,'#5e503c')}
  anayoDoor(148,132,32,58);
 }else{
  rect(70,67,60,65,'#afa183');ctx.beginPath();ctx.arc(100,67,30,Math.PI,0);ctx.fillStyle='#afa183';ctx.fill();
  rect(77,71,46,55,'#847e6c');rect(74,126,52,7,'#c7c1a8');rect(70,133,60,5,'#9b9887');
  ctx.beginPath();ctx.arc(100,72,11,0,Math.PI*2);ctx.strokeStyle='#dfbf6e';ctx.lineWidth=2;ctx.stroke();
  poly([[88,89],[112,89],[119,125],[81,125]],zone===0?'#678caa':'#887257');rect(94,71,12,17,'#d7ac85');
  if(zone===0){poly([[92,68],[107,68],[114,98],[106,92],[103,76],[96,76],[91,98],[86,96]],'#d5d9c9');line([[94,102],[101,108],[107,102]],'#d7ac85',2)}
  else{rect(92,70,15,4,'#ccc8b7');rect(105,101,12,16,'#b89b60');line([[110,102],[110,116]],'#e4d9b6',.6)}
  if(zone===0&&!anayo.keyCollected&&!(anayoPickupStart!==null&&now-anayoPickupStart>500)){
   const glow=.45+Math.sin(now/180)*.25;ctx.save();ctx.globalAlpha=glow;ctx.beginPath();ctx.arc(88,140,8,0,Math.PI*2);ctx.fillStyle='#f9d16e';ctx.fill();ctx.restore();
   poly([[83,139],[87,136],[92,138],[93,141],[89,144],[84,143]],'#f7d16e');line([[84,139],[88,138],[91,139]],'#fff4bd',.8);
   line([[98,136],[98,142]],'#ffebb0',.7);line([[95,139],[101,139]],'#ffebb0',.7);
  }
 }
}
function drawAnayoChurchMap(now){
 const box=ctx.canvas.getBoundingClientRect();if(!box.width||!box.height)return;
 const {height,yScale,top,bottom}=anayoViewport(box);if(ctx.canvas.height!==Math.round(height*density))ctx.canvas.height=Math.round(height*density);
 ctx.setTransform(density,0,0,density,0,0);ctx.imageSmoothingEnabled=false;ctx.save();ctx.scale(1,yScale);ctx.translate(0,top);
 drawAnayoChurchRoom(anayo.churchZone,now,top,bottom);
 const pickup=anayoPickupStart!==null?Math.min(1,(now-anayoPickupStart)/1200):0;
 if(pickup){ctx.save();ctx.translate(anayo.churchX,anayo.churchY);ctx.scale(1,1-Math.sin(pickup*Math.PI)*.17);drawAnayoJoseHiker(0,0,.85,anayo.dir,0,{[anayo.carryingBoar?1:-1]:[-6/(.85*anayo.dir),-3/.85]});ctx.restore()}
 else drawAnayoJoseHiker(anayo.churchX,anayo.churchY,.85,anayo.dir,anayoChurchTarget?Math.sin(now/110)*1.5:0);
 if(pickup>.42){const lift=Math.min(1,(pickup-.42)/.58),x=88+(anayo.churchX+7-88)*lift,y=142+(anayo.churchY-24-142)*lift;poly([[x-4,y-2],[x,y-4],[x+4,y-1],[x+3,y+3],[x-3,y+3]],'#f7d16e');line([[x-2,y-1],[x+1,y-2]],'#fff4bd',.8)}
 ctx.restore();
}
function assembleAnayoKey(){
 if(!anayo.keyCollected||anayo.churchKeyCompleted)return;
 anayo.churchKeyCompleted=true;anayo.keyPieces=5;
 specialScene('Llave de la Cueva','¡Enhorabuena! Has encontrado la quinta pieza de la Llave de la Cueva. Solo te faltan tres para completarla. Reúnelas todas: sin la llave completa no podrás entrar en la cueva y culminar tu viaje.',time=>{
  rect(0,0,200,138,'#202d3c');ctx.save();ctx.translate(10,32);drawMagicKey(still.matches||time>=900?5:4);ctx.restore();
 },[['GUARDAR',saveAnayo],['CONTINUAR',mountAnayo]],true,'anayo-key');
}
