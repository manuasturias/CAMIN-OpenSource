const busChatter=['Bla, bla, bla…','Una Orbea del 94…','Shimano Deore XT…','Cuadros de acero…','Veintiuna marchas…','Frenos cantilever…','La BH Top Line del 92…','Una Otero de cromoly…','Las Marzocchi del 95…','¡Aquellos cambios Grip Shift!','Las Kona de los noventa…','La Trek 930 de acero…','Cubiertas Panaracer Smoke…','Platos Biopace ovalados…','Una Scott con cuernos…','Una Stumpjumper del 93…','Potencias larguísimas…','Aquella Marin del 93…','El cambio Sachs del 91…','¡Qué tiempos los V-Brake!'];
let busChatterIndex=0,busChatterAt=-1;
function busBikeChatter(time){const turn=Math.floor(time/1900);if(turn!==busChatterAt){busChatterAt=turn;busChatterIndex=(busChatterIndex+1+Math.floor(Math.random()*(busChatter.length-1)))%busChatter.length}return busChatter[busChatterIndex]}
let busRun;
function drawSalsaRoad(time){
 const field=ctx.canvas,box=field.getBoundingClientRect(),h=Math.max(200,box.width?box.height/box.width*200:250);if(field.height!==Math.round(h*density))field.height=Math.round(h*density);ctx.setTransform(density,0,0,density,0,0);
 rect(0,0,200,h,'#527567');
 mountains(200,138,true);
 const distance=time*.04;
 for(let x=-46;x<246;x+=46){
  const post=x-(distance*.52)%46;
  rect(post,94,2,7,'#8c9c9e');
 }
 rect(0,99,200,39,'#535e65');
 rect(0,100,200,1.1,'#bac0b5');
 for(let x=0;x<237;x+=37)rect(x-distance%37,124,18,1.6,'#c9bd9f');
 const x=81+35*(1-Math.exp(-time/1900));
 ctx.save();ctx.translate(x,113);ctx.scale(1.22,1.22);ctx.translate(0,-84);
 drawBus(0,'Xixón',[3,1,0,2]);ctx.restore();
 drawRaven(x-61,69,.72,time);
 // A planted central reservation separates the coach from the opposite carriageway.
 rect(0,138,200,14,'#678363');for(let i=0;i<17;i++){const xx=(i*17-distance*.5)%230;rect(xx,141,11,5,'#476b54');rect(xx+3,140,6,2,'#75966b')}
 for(const yy of [138,151]){rect(0,yy,200,1.3,'#c6c7b5');for(let i=0;i<13;i++)rect((i*19-distance*.6)%225,yy+1,1,3,'#9baca5')}
 rect(0,154,200,h-154,'#45545e');const lane=154+(h-154)*.52;for(let i=-1;i<8;i++)rect(i*37+(distance*1.25)%37,lane,19,1.5,'#dfd1a9');rect(0,h-5,200,2,'#c4c6b5');
 const colors=['#aa3441','#407d9b','#d9c8a4','#64816d'];for(let i=0;i<5;i++){const xx=((time*(.025+i*.004)+i*63)%290)-45,yy=i%2?Math.min(h-15,lane+23):170;ctx.save();ctx.translate(xx,yy);ctx.scale(i%2?1.05:.78,i%2?1.05:.78);poly([[-19,0],[-13,-3],[-7,-10],[7,-10],[14,-3],[21,0],[22,9],[-20,9]],colors[i%4]);poly([[-6,-8],[6,-8],[11,-2],[-11,-2]],'#263e4d');line([[1,-8],[2,-2]],'#a4bdc4',.6);line([[-16,1],[18,1]],'#ffffff55',.7);for(const wheel of [-12,13]){river18Circle(wheel,9,4,'#202b34');river18Circle(wheel,9,1.8,'#a3afb0')}rect(18,2,3,2,'#fff0bd');rect(-19,2,2,2,'#ee6d62');ctx.restore()}

}
function showBusJourney(){globalThis.musicCue?.('bus');
 specialScene('Autobús en la autopista','',drawSalsaRoad,[
  ['GUARDAR',()=>avilesSave(app.querySelector('.save-feedback'))],
  ['CONTINUAR',showBusIntro]
 ],false,'road-journey');
}
function drawBusCabin(extra){
 rect(0,-extra,200,138+extra,'#3c4b59');
 poly([[0,-extra],[200,-extra],[200,25],[158,35],[42,35],[0,25]],'#56626b');
 poly([[29,-extra],[171,-extra],[145,30],[55,30]],'#69767e');
 for(const x of [24,176]){
  const inner=x<100?52:148;
  line([[x,-extra],[inner,30]],'#313e50',3);
  line([[x,-extra],[inner,30]],'#88949a',.9);
 }
 for(const y of [3,17]){
  rect(89,y,22,3,'#c6c6ab');rect(93,y+3,14,1,'#90968d');
 }
 for(const x of [5,162]){
  rect(x,30,33,26,'#253748');
  rect(x+2,32,29,20,'#71999e');
  poly([[x+2,49],[x+12,40],[x+21,47],[x+31,42],[x+31,52],[x+2,52]],'#53766d');
  rect(x,55,33,2,'#87919a');
 }
 rect(82,37,36,29,'#3a4e60');
 rect(87,40,26,17,'#657f89');
 for(const [x,y,shirt,hair] of [[76,57,'#6f6978','short'],[124,57,'#607964','grey'],
   [23,78,'#906960','long'],[88,76,'#786e55','grey'],[111,78,'#796580','short'],[178,79,'#676a87','bald']]){
  const size=y<60?.51:.66;
  poly([[x-10,y+6],[x-10,y-7],[x-7,y-11],[x+7,y-11],[x+10,y-7],[x+10,y+6]],'#314e63');
  avPerson(x,y,shirt,hair,0,null,size,size);
  rect(x-10,y-4,20,10,'#3d5c72');rect(x-7,y-2,14,1,'#607e90');
 }
 rect(0,83,200,55,'#303d50');
}
function drawBusPair(time,angle,burst=0,zone=0,extra=0){
 drawBusCabin(extra);
 for(const x of [55,143]){
  poly([[x-34,138],[x-34,72],[x-26,64],[x+24,64],[x+34,74],[x+34,138]],'#365a71');
  rect(x-28,75,56,3,'#6793a1');
 }
 for(const [id,x] of [[2,55],[1,143]]){
  const y=85,scale=id===2?3.15:3.05;
  ctx.save();ctx.translate(x,y-12*scale);ctx.scale(scale,scale);
  const gesture=id===2?{side:-1,hand:[-10,21+Math.sin(time/220)*2]}:null;
  drawPortraitBody(id,time,gesture);ctx.restore();
  ctx.save();ctx.translate(x,y);
  if(id===1)ctx.rotate(angle*Math.PI/180);
  if(id!==1||!burst){
   ctx.scale(scale,scale);drawFace(id,-12,people[id].skin,true,false,false,id===2?[.8,1.7,.45,1.2][Math.floor(time/100)%4]:0);
   if(id===1&&angle>24){line([[-3,-6],[-1,-5.75]],'#9f654f',.5);line([[1.6,-6],[3.7,-5.75]],'#9f654f',.5)}
  }
  ctx.restore();
 }
 drawBusComicBubble(busBikeChatter(time),extra);
 if(burst){
  for(let i=0;i<18;i++){
   const a=i*Math.PI/9,r=12+burst*34+seed(i+300)*12;
   const x=143+Math.cos(a)*r,y=62+Math.sin(a)*r;
   rect(x,y,2.5+seed(i)*4,2.5,['#ffc66f','#ff8e55','#fff0b9'][i%3]);
  }
  avLabel('¡PUM!',143,67,'#ffd693',13);
 }
 if(zone)drawSleepArc(angle,zone);
}
function busChatterLines(text,maxWidth=82){
 const words=text.split(/\s+/),lines=[];let current='';
 for(const word of words){const candidate=current?current+' '+word:word;if(current&&ctx.measureText(candidate).width>maxWidth){lines.push(current);current=word}else current=candidate}
 if(current)lines.push(current);return lines;
}
function drawBusComicBubble(text,extra=0){
 ctx.save();ctx.font='bold 6.4px ui-monospace,monospace';
 const lines=busChatterLines(text),x=7,w=96,lineHeight=8.5,h=lines.length*lineHeight+10;
 const y=Math.max(8-extra,Math.min(10,36-h)),bottom=y+h;
 ctx.beginPath();ctx.moveTo(x+7,y);ctx.lineTo(x+w-7,y);ctx.quadraticCurveTo(x+w,y,x+w,y+7);ctx.lineTo(x+w,bottom-7);ctx.quadraticCurveTo(x+w,bottom,x+w-7,bottom);
 ctx.lineTo(63,bottom);ctx.lineTo(56,44);ctx.lineTo(51,bottom);ctx.lineTo(x+7,bottom);ctx.quadraticCurveTo(x,bottom,x,bottom-7);ctx.lineTo(x,y+7);ctx.quadraticCurveTo(x,y,x+7,y);ctx.closePath();
 ctx.shadowColor='#17212b66';ctx.shadowBlur=3;ctx.shadowOffsetY=1.5;ctx.fillStyle='#fff9e9';ctx.fill();ctx.shadowBlur=0;ctx.shadowOffsetY=0;ctx.strokeStyle='#293341';ctx.lineWidth=1.2;ctx.stroke();
 ctx.fillStyle='#263343';ctx.textAlign='center';ctx.textBaseline='middle';
 lines.forEach((line,i)=>ctx.fillText(line,x+w/2,y+5+lineHeight*(i+.5)));
 ctx.restore();
}
function drawSleepArc(angle,zone){
 const radius=48,cx=143,cy=87;
 const arc=(start,end,color,width)=>{
  ctx.beginPath();ctx.arc(cx,cy,radius,(start-90)*Math.PI/180,(end-90)*Math.PI/180);
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
 };
 arc(0,45,'#263345',8);arc(0,45,'#8ed58d',4.5);
 arc(22.5-zone,22.5+zone,'#ff686b',5);
 const a=(angle-90)*Math.PI/180;
 const x=cx+Math.cos(a)*radius,y=cy+Math.sin(a)*radius;
 rect(x-2,y-2,4,4,'#fff2be');
}
function showBusIntro(){globalThis.musicCue?.('bus');
 specialScene('Dentro del autobús','Rumbo a Xixón, Miguel tuvo la mala fortuna de sentarse al lado de Jose. Debes ayudar a Miguel a mantenerse despierto mientras aguanta una chapa monumental. ¿Estás preparado?',time=>{
  drawBusPair(time,(1+Math.sin(time/510))*14);
 },[['VAMOS',showBusInstructions]],false);
 app.querySelector('canvas').classList.add('bus-art');
}
function showBusInstructions(){globalThis.musicCue?.('bus');
 specialScene('Despierta a Miguel','Pulsa DESPIERTA cuando el indicador entre en la zona roja. Si pulsas fuera de la zona o dejas que Miguel se duerma, pierdes una vida. Solo tienes 3 vidas. Aguanta un minuto.',()=>{
  drawBusPair(0,22.5,0,12);
 },[['ENTENDIDO',startBusGame]]);
 app.querySelector('canvas').classList.add('bus-art');
}
function startBusGame(){
 screen='bus-game';app.dataset.screen=screen;
 const now=gameNow();
 busRun={start:now,cycle:now,lives:3,hits:0,duration:3400,zone:12,angle:0,until:0,feedback:''};
 app.innerHTML='<section class="story-scene bus-game-scene">'+canvas(200,138,'Jose charla mientras Miguel cabecea. El arco muestra la zona roja del sueño.')+exitButton()+'<div class="panel bus-timing"><div class="bus-hud"><span class="bus-lives"></span><time class="bus-clock">1:00</time></div><button class="gold big wake">DESPIERTA</button><p class="bus-feedback" role="status"></p></div></section>';
 prepareCanvas();
 app.querySelector('.wake').onclick=wakeMiguel;app.querySelector('.leave').onclick=confirmExit;tickBusGame(now);
 window.scrollTo(0,0);
}
function nextBusNod(now,hit,feedback){
 if(hit){
  busRun.hits++;
  busRun.duration=Math.max(1800,3400-busRun.hits*155);
  busRun.zone=Math.max(6,12-busRun.hits*.53);
  playEffect('success');
 }else{
  busRun.lives--;playEffect('rattle');
  if(busRun.lives===0){showBusFailure();return}
 }
 busRun.until=now+450;busRun.cycle=busRun.until;busRun.angle=0;
 busRun.feedback=feedback;
}
function wakeMiguel(){
 const now=gameNow();
 if(now<busRun.until)return;
 if(now-busRun.start>=60000){showBusPrize();return}
 busRun.pressedUntil=now+220;
 const angle=Math.min(45,45*(now-busRun.cycle)/busRun.duration);
 const hit=Math.abs(angle-22.5)<=busRun.zone;
 nextBusNod(now,hit,hit?'¡Despierto!':'Fuera de la zona roja.');
 if(screen==='bus-game')tickBusGame(now);
}
function tickBusGame(now){
 const remaining=Math.max(0,Math.ceil((60000-(now-busRun.start))/1000));
 if(remaining===0){showBusPrize();return}
 if(now>=busRun.until){
  busRun.angle=45*(now-busRun.cycle)/busRun.duration;
  if(busRun.angle>=45){nextBusNod(now,false,'Miguel se ha dormido.');if(screen!=='bus-game')return}
 }
 const lives=app.querySelector('.bus-lives');
 const hearts='♥'.repeat(busRun.lives)+'♡'.repeat(3-busRun.lives);
 if(lives.textContent!==hearts){lives.textContent=hearts;lives.setAttribute('aria-label',busRun.lives+' vidas')}
 const clock=app.querySelector('.bus-clock'),time=remaining===60?'1:00':'0:'+String(remaining).padStart(2,'0');
 if(clock.textContent!==time)clock.textContent=time;
 const button=app.querySelector('.wake');button.disabled=now<busRun.until;
 button.dataset.pressed=String(now<busRun.pressedUntil);
 const status=app.querySelector('.bus-feedback');if(status.textContent!==busRun.feedback)status.textContent=busRun.feedback;
 const field=ctx.canvas,box=field.getBoundingClientRect();
 const height=box.width&&box.height?Math.round(box.height/box.width*200*density):138*density;
 if(field.height!==height)field.height=height;
 ctx.setTransform(density,0,0,density,0,0);
 const sceneHeight=height/density;
 const extra=Math.max(0,sceneHeight-138);
 ctx.save();ctx.translate(0,extra);ctx.scale(1,Math.min(1,sceneHeight/138));
 drawBusPair(now-busRun.start,busRun.angle,0,busRun.zone,extra);
 ctx.restore();
}
function showBusFailure(){
 playEffect('slap');
 gameOverScene('Miguel se ha dormido. La chapa de Jose le voló la cabeza. ¿Quieres intentarlo de nuevo?',t=>drawBusPair(t,40,Math.min(1,.15+t/550)),[
  ['SÍ',startBusGame],['NO',cover]
 ]);
 app.querySelector('canvas').classList.add('bus-art');
}
function showBusPrize(){globalThis.musicCue?.('bus');
 if(typeof completeMinigame==='function'&&completeMinigame('bus'))return;
 specialScene('Miguel celebra tocando su guitarra','¡Lo conseguí! ¡Sobreviví a la chapa de Jose!',time=>{
  rect(0,0,200,138,'#182739');
  mountains(200,138,false);
  const frame=typeof fullSceneFrame==='undefined'?null:fullSceneFrame;
  const bottom=frame?frame.height-frame.offset:138;
  const size=Math.min(4.5,((frame?.height??138)-32)/50);
  tree(18,115,false);tree(183,109,false);
  figure(1,100,bottom-12,size,1,false,0,{time:time/1000,second:time/1000%5.2>2.55});
  const palette=['#ffd076','#ff7d83','#83dabc','#94adff','#fff1ce'];
  for(let i=0;i<72;i++){
   const x=seed(i+333)*200+Math.sin(time/380+i)*4;
   const artHeight=frame?.height??146,top=-(frame?.offset??0);
   const y=top+(seed(i+712)*artHeight+time*(.035+seed(i+90)*.056))%artHeight;
   ctx.save();ctx.translate(x,y);ctx.rotate(i+time*.003*(i%2?1:-1));
   rect(-1,-1,2+seed(i+25)*3,1.6,palette[i%palette.length]);
   ctx.restore();
  }
 },[['GUARDAR',()=>saveTrailCheckpoint('busVictory')],['CONTINUAR',showXixonArrival]],false);
 app.querySelector('.story-scene').classList.add('bus-prize');
 playGuitarRiff();
}
