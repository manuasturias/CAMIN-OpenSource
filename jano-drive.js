const janoDriveDuration=60000;
const janoDriveLength=2500;
let janoDrive;
function showJanoDriveInstructions(){globalThis.musicCue?.('drive');
 playEffect('engine');
 statueScene('Jano','¡A Llames y luego a por el cordero! Usa las flechas para conducir. Acelera, frena en las curvas y esquiva el tráfico. Tienes tres golpes y un minuto para llegar. Cada diez segundos cruza un animal: esquívalo o frena para dejarlo pasar.',t=>brecenaClose(5,t,6),[['¡GAS A FONDO!',startJanoDrive]],true);
}
function driveControlIcon(kind){
 const shapes={left:'<path d="m37 18-14 14 14 14h-9L14 32l14-14Z"/>',right:'<path d="m27 18 14 14-14 14h9l14-14-14-14Z"/>',gas:'<path d="m20 27 12-10 12 10v5L32 22 20 32Zm0 10 12-10 12 10v5L32 32 20 42Zm0 10 12-10 12 10v5L32 42 20 52Z"/>',brake:'<rect x="16" y="28" width="19" height="12" rx="3"/><path d="M20 32h11m-11 4h11m-5 8 6 4 6-4"/><path d="m42 21 6 1-3 21-7-1Z"/><path d="m44 25-2 14"/>'};
 return '<svg viewBox="0 0 64 64" aria-hidden="true"><circle class="drive-ring" cx="32" cy="32" r="29"/><circle class="drive-ring-inner" cx="32" cy="32" r="25"/><path class="drive-ring-ticks" d="M16 9a28 28 0 0 1 32 0M16 55a28 28 0 0 0 32 0"/><g class="drive-symbol">'+shapes[kind]+'</g></svg>';
}
function driveSpeedometer(){
 const ticks=Array.from({length:7},(_,i)=>{const a=Math.PI-i*Math.PI/6,x=40+Math.cos(a)*29,y=33-Math.sin(a)*29;return '<path d="M'+x+' '+y+'l'+(-Math.cos(a)*4)+' '+(Math.sin(a)*4)+'"/>'}).join('');
 return '<div class="drive-speed" role="img" aria-label="Velocímetro: 0 kilómetros por hora"><svg viewBox="0 0 80 38" aria-hidden="true"><path class="speed-arc" d="M10 33a30 30 0 0 1 60 0"/><g class="speed-ticks">'+ticks+'</g><g class="speed-needle"><path d="M40 33 18 32 18 34Z"/><circle cx="40" cy="33" r="3"/></g></svg><span><b class="drive-speed-value">0</b><small>km/h</small></span></div>';
}
function driveAccelerationPercent(speed){return Math.max(0,Math.min(100,speed/245*100))}
function startJanoDrive(){
 const traffic=Array.from({length:12},(_,i)=>({distance:180+i*190,lane:[-.68,0,.68][Math.floor(seed(i+752)*3)],color:['#be6158','#e2c77b','#668ba4','#e0e3d7'][i%4],passed:false}));
 janoDrive={last:gameNow(),elapsed:0,distance:0,speed:0,x:0,lives:3,steer:0,gas:false,brake:false,hitAt:-Infinity,traffic,animals:Array.from({length:5},(_,i)=>({at:(i+1)*10000,direction:i%2?-1:1,kind:['deer','boar','fox'][i%3],hit:false}))};
 screen='jano-drive';app.dataset.screen=screen;
 app.innerHTML='<section class="jano-drive-game">'+canvas(200,300,'La furgoneta de Jano corre hacia Llames')+exitButton()+
  '<div class="drive-hud"><span class="drive-lives" aria-label="Tres golpes disponibles">♥ ♥ ♥</span><div class="drive-instruments"><time class="drive-clock">1:00</time>'+driveSpeedometer()+'<span class="drive-distance" aria-label="Kilómetros restantes">2,5 km</span></div></div>'+
  '<div class="drive-controls"><div class="drive-acceleration" role="progressbar" aria-label="Nivel de velocidad al acelerar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span class="drive-meter-icon" aria-hidden="true">»</span><div class="drive-meter-track"><div class="drive-meter-fill"></div></div></div><div class="drive-steering"><button class="icon-button drive-left" aria-label="Girar a la izquierda">'+driveControlIcon('left')+'</button><button class="icon-button drive-right" aria-label="Girar a la derecha">'+driveControlIcon('right')+'</button></div><div class="drive-pedals"><button class="icon-button drive-brake" aria-label="Frenar">'+driveControlIcon('brake')+'</button><button class="icon-button drive-gas" aria-label="Acelerar">'+driveControlIcon('gas')+'</button></div></div><p class="drive-feedback" role="status">Llames nos espera. ¡Cuidado con el tráfico!</p></section>';

 prepareCanvas();app.querySelector('.leave').onclick=()=>{clearJanoDriveControls();confirmExit()};
 for(const [selector,key,value] of [['.drive-left','steer',-1],['.drive-right','steer',1],['.drive-gas','gas',true],['.drive-brake','brake',true]]){
  const button=app.querySelector(selector);
  button.onpointerdown=event=>{event.preventDefault();button.setPointerCapture(event.pointerId);janoDrive[key]=value;button.dataset.pressed='true'};
  const release=()=>{if(janoDrive[key]===value)janoDrive[key]=key==='steer'?0:false;button.dataset.pressed='false'};
  button.onpointerup=button.onpointercancel=button.onlostpointercapture=release;
 }
 tickJanoDrive(gameNow());window.scrollTo(0,0);
}
function clearJanoDriveControls(){if(janoDrive){janoDrive.steer=0;janoDrive.gas=janoDrive.brake=false}}
function tickJanoDrive(now){
 const run=janoDrive,elapsed=Math.max(0,now-run.last),dt=Math.min(.07,elapsed/1000);run.last=now;run.elapsed+=elapsed;
 const curve=Math.sin(run.distance/510)*.7+Math.sin(run.distance/970)*.35;
 const offroad=Math.abs(run.x)>1.06;
 const target=run.brake?72:offroad?95:run.gas?245:198;
 run.speed+=(target-run.speed)*Math.min(1,dt*(run.brake?2.8:.7));
 if(now-run.hitAt<750)run.speed=Math.min(run.speed,95);
 run.x=Math.max(-1.42,Math.min(1.42,run.x+run.steer*dt*1.13-curve*run.speed/232*dt*.12));
 const before=run.distance;run.distance+=run.speed/3.6*dt;
 for(const car of run.traffic){
  if(!car.passed&&car.distance<=run.distance){
   car.passed=true;
   if(before<=car.distance&&Math.abs(run.x-car.lane)<.32&&now-run.hitAt>1250){
    run.lives--;run.hitAt=now;run.speed=55;playEffect('slap');
    app.querySelector('.drive-feedback').textContent='¡Chapa abollada! Esquiva el siguiente coche.';
    if(!run.lives){showJanoDriveFailure();return}
   }
  }
 }
 for(const animal of run.animals){
  const age=run.elapsed-animal.at;
  if(age<4600||age>5000||animal.hit)continue;
  const lane=animal.direction*(-1.5+2*age/5000);
  if(Math.abs(run.x-lane)<.25&&run.speed>85&&now-run.hitAt>1250){
   animal.hit=true;run.lives--;run.hitAt=now;run.speed=50;playEffect('slap');
   app.querySelector('.drive-feedback').textContent='¡Animal cruzando! Frena para dejarlo pasar.';
   if(!run.lives){showJanoDriveFailure();return}
  }
 }
 if(run.elapsed>=janoDriveDuration){
  clearJanoDriveControls();
  if(run.distance>=janoDriveLength)showJanoDelivery();else showJanoDriveFailure();
  return;
 }
 const seconds=Math.max(0,Math.ceil((janoDriveDuration-run.elapsed)/1000));
 app.querySelector('.drive-clock').textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
 const lives=app.querySelector('.drive-lives');lives.textContent='♥ '.repeat(run.lives)+'♡ '.repeat(3-run.lives);lives.setAttribute('aria-label',run.lives+' golpes disponibles');
 app.querySelector('.drive-distance').textContent=((janoDriveLength*(1-Math.min(run.distance/janoDriveLength,run.elapsed/janoDriveDuration)))/1000).toFixed(1).replace('.',',')+' km';
 app.querySelector('.drive-speed-value').textContent=Math.round(run.speed);
 app.querySelector('.drive-speed').setAttribute('aria-label','Velocímetro: '+Math.round(run.speed)+' kilómetros por hora');
 app.querySelector('.speed-needle').setAttribute('transform','rotate('+(driveAccelerationPercent(run.speed)*1.8)+' 40 33)');
 const acceleration=driveAccelerationPercent(run.speed),meter=app.querySelector('.drive-acceleration');
 meter.setAttribute('aria-valuenow',String(Math.round(acceleration)));meter.setAttribute('aria-valuetext',Math.round(run.speed)+' kilómetros por hora');
 meter.querySelector('.drive-meter-fill').style.width=acceleration+'%';meter.classList.toggle('braking',run.brake);

 drawJanoDrive(now);
}
function driveRoadCenter(depth,curve){return 100+curve*(1-depth)*depth*95}
function drawDriveCar(x,y,size,color){
 ctx.save();ctx.translate(x,y);ctx.scale(size,size);
 rect(-11,-3,4,5,'#242832');rect(7,-3,4,5,'#242832');
 poly([[-10,0],[-10,-10],[-7,-18],[7,-18],[10,-10],[10,0]],color);
 rect(-6,-16,12,6,'#496a7a');rect(-8,-5,4,2,'#ef8b68');rect(4,-5,4,2,'#ef8b68');
 rect(-8,-1,16,1,'#b5b6a8');ctx.restore();
}
function drawJanoDrive(now){
 const run=janoDrive,curve=Math.sin(run.distance/510)*.7+Math.sin(run.distance/970)*.35;
 ctx.setTransform(density,0,0,density,0,0);
 const height=300,horizon=87;
 rect(0,0,200,height,'#80adb9');
 ctx.beginPath();ctx.arc(161,26,13,0,Math.PI*2);ctx.fillStyle='#f7d487';ctx.fill();
 for(const [x,y] of [[27,28],[84,15]])poly([[x-18,y],[x-11,y-5],[x+4,y-7],[x+19,y-2],[x+26,y+1]],'#e9e8d7');
 poly([[0,79],[22,45],[49,73],[77,39],[111,76],[141,44],[177,74],[200,56],[200,100],[0,100]],'#476f79');
 rect(0,horizon,200,height-horizon,'#54814e');
 for(let y=horizon;y<height;y+=2){
  const depth=Math.sqrt((y-horizon)/(height-horizon)),center=driveRoadCenter(depth,curve),half=3+depth*depth*91;
  const stripe=Math.floor(run.distance*.29+(1-depth)*48)%2;
  rect(center-half-8*depth,y,half*2+16*depth,2,stripe?'#ecd8b6':'#b9584c');
  rect(center-half,y,half*2,2,stripe?'#555c5f':'#50585b');
  if(stripe&&depth>.15)for(const lane of [-1/3,1/3])rect(center+half*lane-depth,y,.8+depth*1.1,2,'#e8e4c8');
 }
 for(let i=0;i<18;i++){
  const depth=((i/18+run.distance/290)%1),y=horizon+depth*depth*(height-horizon),half=3+depth*depth*91;
  const center=driveRoadCenter(depth,curve),side=i%2?-1:1;
  if(i%5===0){
   const x=center+side*(half+19*depth);rect(x,y-20*depth,2*depth,22*depth,'#74664b');rect(x-9*depth,y-22*depth,24*depth,8*depth,'#2e6c62');
  }else tree(center+side*(half+14*depth),y,true,.08+depth*.47);
 }
 for(const car of [...run.traffic].reverse()){
  const distance=car.distance-run.distance;if(distance<0||distance>800)continue;
  const depth=1-distance/800,y=horizon+depth*depth*(height-horizon-29);
  drawDriveCar(driveRoadCenter(depth,curve)+car.lane*(3+depth*depth*68),y,.12+depth*1.15,car.color);
 }
 const x=100+run.x*71,y=263,bob=Math.sin(now/60)*(run.speed>70?1:.2);
 // Rounded exhaust puffs: long bursts followed by a short clear pause.
 const puffInterval=260,puffLifetime=1400;
 for(let i=0;i<6;i++){
  const born=(Math.floor(now/puffInterval)-i)*puffInterval;
  if(born<0||born%6200>=4000)continue;
  const age=(now-born)/puffLifetime;if(age<0||age>=1)continue;
  const cx=x+13+age*17+Math.sin(born*.013)*age*3;
  const cy=y+4+age*28,r=2.8+age*8.2;
  ctx.save();ctx.globalAlpha=.88*Math.min(1,age*9)*(1-age);
  ctx.fillStyle='#15171a';ctx.beginPath();
  for(const [dx,dy,k] of [[-.65,.05,.7],[0,-.4,.85],[.65,0,.7],[.15,.42,.8]]){
   ctx.moveTo(cx+dx*r+r*k,cy+dy*r);ctx.arc(cx+dx*r,cy+dy*r,r*k,0,Math.PI*2);
  }
  ctx.fill();
  ctx.fillStyle='#303337';ctx.beginPath();ctx.ellipse(cx-r*.15,cy-r*.28,r*.55,r*.35,-.3,0,Math.PI*2);ctx.fill();ctx.restore();
 }
 if(run.speed>130)for(let i=0;i<20;i++){
  const phase=(now/300+i/20)%1,side=i%2?-1:1;
  const sx=100+side*(65+phase*65),sy=112+phase*165;
  line([[sx,sy],[sx+side*4,sy+8+phase*27]],'#dbe6cc66',.65);
 }
 for(const animal of run.animals){
  const age=run.elapsed-animal.at;
  if(age>=0&&age<=5000){
   const t=age/5000,depth=.28+.72*t,lane=animal.direction*(-1.5+2*t);
   const animalX=driveRoadCenter(depth,curve)+lane*(3+depth*depth*68);
   const animalY=horizon+depth*depth*(264-horizon);
   ctx.save();ctx.translate(animalX,animalY);ctx.scale(.22+.78*depth,.22+.78*depth);
   drawDriveAnimal(0,0,animal.direction,animal.kind,now);ctx.restore();
  }
 }
 ctx.save();ctx.translate(x,y+bob);ctx.rotate(-run.steer*.035);
 rect(-16,-1,5,6,'#262a30');rect(11,-1,5,6,'#262a30');
 poly([[-16,1],[-16,-32],[-12,-38],[12,-38],[16,-32],[16,1]],'#adb6ba');
 rect(-12,-34,24,3,'#e0e3df');rect(-11,-29,22,12,'#527788');
 line([[0,-29],[0,-17]],'#88999f',1);rect(-13,-14,26,12,'#9da8ac');line([[0,-15],[0,-1]],'#727d80',.6);
 rect(-14,-7,3,5,'#ca5a4c');rect(11,-7,3,5,'#ca5a4c');rect(-14,0,28,2,'#656d73');
 rect(12,2,3,4,'#303438');rect(12,5,4,1.5,'#111417');
 rect(-4,-3,8,3,'#e2d8bb');line([[-10,-10],[-4,-12]],'#85775d',1);ctx.restore();
 if(now-run.hitAt<400)rect(0,0,200,height,'#ce766d44');
}
function drawDriveAnimal(x,y,direction,kind,time){
 ctx.save();ctx.translate(x,y);ctx.scale(direction,1);
 const deer=kind==='deer',fox=kind==='fox',fur=deer?'#aa8150':fox?'#be643c':'#645142',stride=Math.sin(time/75)*3;
 for(const side of [-1,1]){
  line([[side*6,-5],[side*6+stride*side,1]],'#483c32',2.4);
  line([[side*3,-5],[side*3-stride*side,1]],fur,2);
 }
 ctx.beginPath();ctx.ellipse(0,-10,10,deer?5.5:6.5,0,0,Math.PI*2);ctx.fillStyle=fur;ctx.fill();
 if(fox)poly([[-8,-10],[-21,-12],[-16,-4],[-7,-6]],fur);
 if(fox)poly([[-21,-12],[-17,-11],[-16,-5],[-19,-7]],'#eee2ba');
 poly([[6,-12],[9,deer?-23:-17],[14,deer?-23:-17],[18,-13],[12,-9]],fur);
 poly([[10,deer?-23:-17],[9,deer?-29:-22],[13,deer?-24:-18]],fur);
 rect(14,deer?-20:-15,1,1,'#211f20');
 if(deer){
  line([[12,-24],[14,-31],[13,-36]],'#79674d',1);
  line([[14,-31],[18,-33]],'#79674d',1);
  line([[13,-29],[10,-32]],'#79674d',1);
 }else if(!fox)poly([[16,-12],[20,-12],[18,-10]],'#e9d8b0');
 ctx.restore();
}
function showJanoDriveFailure(){
 clearJanoDriveControls();
 gameOverScene('¡La corderada tendrá que esperar! Llega a Llames antes de que se agote el tiempo y evita los coches.',time=>{
  mountains(200,138,true);drawJano(100,135,2.2,time,false,true);
 },[['REINTENTAR',startJanoDrive],['ME RINDO',cover]]);
}
function drawEsther(x,y,size,time,hand=false){
 ctx.save();ctx.translate(x,y);ctx.scale(size,size);
 for(const side of [-1,1]){rect(side*5-2.7,-13,5.4,12,'#4b5363');rect(side*5-3,-2,7,3,'#493b36')}
 poly([[-7,-38],[-13,-32],[-11,-15],[12,-15],[14,-28],[8,-38]],'#6d8170');
 const skin='#dfb18b';
 poly([[-10,-48],[-8,-56],[0,-58],[9,-54],[12,-46],[11,-27],[7,-26],[7,-44],[-7,-44],[-7,-27],[-12,-29]],'#82432e');
 for(const side of [-1,1]){
  const palm=hand&&side<0?[-20,-23]:[side*12,-16];
  line([[side*10,-31],[side*15,-23],palm],'#443137',4.5);line([[side*10,-31],[side*15,-23],palm],skin,3.2);drawHand(palm[0],palm[1],skin,-side,false,.9);
 }
 ctx.beginPath();ctx.ellipse(0,-43,9,12,0,0,Math.PI*2);ctx.fillStyle=skin;ctx.fill();
 for(let i=0;i<9;i++){
  const a=Math.PI+i/8*Math.PI;
  ctx.beginPath();ctx.arc(Math.cos(a)*9,-48+Math.sin(a)*8,2.6,0,Math.PI*2);ctx.fillStyle=i%2?'#ab5b36':'#82432e';ctx.fill();
 }
 for(const side of [-1,1])for(let i=0;i<6;i++){
  ctx.beginPath();ctx.arc(side*(9+Math.sin(i)*.7),-46+i*3,2.4,0,Math.PI*2);ctx.fillStyle=i%2?'#b66d43':'#85482f';ctx.fill();
 }
 rect(-4,-44,1.4,1.4,'#49382d');rect(3,-44,1.4,1.4,'#49382d');
 line([[-3,-37],[0,-36],[4,-38]],'#955a53',.8);ctx.restore();
}
function drawPosada(time){
 const extra=Math.max(0,ctx.canvas.height/density-180);
 rect(0,-extra*.45,200,180+extra,'#80adb9');
 mountains(200,180,true);rect(0,125,200,55+extra*.55,'#9b9483');
 rect(49,40,143,89,'#d7c9a5');brecenaRoof(47,22,148,20);
 for(const x of [62,96,153,174])brecenaWindow(x,54,13,23,false);
 rect(123,88,25,41,'#67503c');rect(126,91,19,38,'#333c37');rect(140,107,1.5,1.5,'#e1c786');
 rect(56,82,128,12,'#4a5d4e');avLabel('LA POSADA DE LA VENTA',120,90,'#fff0ca',5.6);
 for(const x of [66,174]){rect(x,117,12,12,'#9c6b4d');tree(x+5,117,true,.13)}
 for(let i=0;i<22;i++)rect(seed(i+51)*200,133+seed(i+241)*42,5,.5,'#bfb29a');
}
function drawJanoDelivery(time,finished=false){
 drawPosada(time);
 const drive=Math.min(1,time/4000),vanX=-40+(1-Math.pow(1-drive,2))*94;
 drawJanoVan(vanX,150,time,false,time>=4000);
 const walk=Math.max(0,Math.min(1,(time-4000)/3000)),give=Math.max(0,Math.min(1,(time-7000)/2000));
 drawEsther(148,139,.76,time,give>0);
 if(time>=4000||finished){
  const x=finished?125:69+walk*56;
  drawJano(x,139,1.04,walk<1?time:0,false,give===0,{side:1,hand:give>0?[9+give*7,23]:[7,24],grip:give>0});
  if(!finished&&give<1)drawTinyBag(x+10+give*7,125-give*11,.8);
 }
 if(finished||give>=1)drawTinyBag(129,114,.8);
}
function showJanoDelivery(){globalThis.musicCue?.('drive');
 if(typeof completeMinigame==='function'&&completeMinigame('drive'))return;
 setJanoChapterTime('11:00');
 playEffect('success');
 statueScene('Llames','',t=>drawJanoDelivery(t),[],false);
 sceneCue={delay:9000,action:()=>showDeliveryDialogue(0)};
}
function showDeliveryDialogue(step){globalThis.musicCue?.('drive');
 setJanoChapterTime('11:00');
 const dialogue=[
  ['Jano','Aquí te dejo esta maravilla de parte de Pilo.'],
  ['Raquel','Anda, que te habrá merecido la pena…'],
  ['Jano','Ya te digo, en unas horas los tienes a todos aquí.'],
  ['Raquel','Todo está listo para recibirlos como se merecen.'],
  ['Jano','Bueno, marcho que tengo que ir a desayunar cordero a Mieres. Ta luego.'],
  ['Raquel','Ta lueguín, gasta cuidau po la carretera.']
 ];
 const [name,text]=dialogue[step];
 statueScene(name,text,time=>drawJanoDelivery(9000+time,true),
  [[step===5?'ADIÓS, JANO':'HABLAR',()=>step===5?showJanoFarewell():showDeliveryDialogue(step+1)],['GUARDAR',()=>saveJanoChapter('janoDelivered')]],true);
 const copy=app.querySelector('.story-copy'),heading=copy.querySelector('h2'),speech=copy.querySelector('p');
 heading.hidden=true;heading.textContent='';speech.className='speech';
 const row=document.createElement('div');row.className='picnic-speech-row';
 const speaker=document.createElement('strong');speaker.className='picnic-speaker';speaker.textContent=name;
 speech.before(row);row.append(speaker,speech);

}
function showJanoFarewell(){globalThis.musicCue?.('drive');
 const departureEnd=5000,roadEnd=9000,irisEnd=10500,finish=13500;
 let engineStarted=false;
 statueScene('','',time=>{
  if(time<departureEnd){
   drawPosada(time);drawEsther(148,139,.76,time);
   const boarding=Math.min(1,time/2000);
   const exit=Math.max(0,Math.min(1,(time-2000)/3000));
   const vanX=54+exit*210;
   drawJanoVan(vanX,150,time,time<2000,false);
   if(time<2000)drawJano(125+(78-125)*boarding,139+boarding*3,1.04,time,false,true);
   if(time>=2000&&!engineStarted){engineStarted=true;playEffect('engine')}
  }else{
   const t=Math.min(1,(time-departureEnd)/(roadEnd-departureEnd));
   drawJanoHorizon(t,time);
   if(time>=roadEnd){
    const radius=260*(1-Math.min(1,(time-roadEnd)/(irisEnd-roadEnd)));
    ctx.beginPath();ctx.rect(0,-1000,200,2200);ctx.moveTo(100+radius,80);
    ctx.arc(100,80,radius,0,Math.PI*2);ctx.fillStyle='#000';ctx.fill('evenodd');
   }
  }
  if(time>=irisEnd){
   rect(0,-1000,200,2200,'#000');
   app.querySelector('.leave').hidden=true;
  }
 },[],false);
 app.querySelector('.story-buttons').hidden=true;
 sceneCue={delay:finish,action:()=>showSietesTransition(true)};
}
function drawJanoHorizon(t,time){
 const extra=Math.max(0,ctx.canvas.height/density-180);
 rect(0,-extra*.45,200,180+extra,'#85adbc');
 const rainbowY=74-extra*.12;
 const rainbow=['#d58682','#dfad7f','#e4d18f','#a2c89b','#8db6ca','#a597ba'];
 for(let band=0;band<rainbow.length;band++){
  ctx.beginPath();ctx.arc(97,rainbowY,61-band*2.5,Math.PI,Math.PI*2);
  ctx.strokeStyle=rainbow[band];ctx.lineWidth=2.7;ctx.stroke();
 }
 for(const [i,cx,cy] of [[0,27,29-extra*.2],[1,123,12-extra*.2],[2,181,45-extra*.18]]){
  const drift=Math.sin(time/2400+i)*2;
  ctx.fillStyle='#edf0e0';
  ctx.beginPath();
  for(const [dx,dy,r] of [[-12,1,8],[-3,-4,11],[9,-1,9],[17,3,6]]){
   ctx.moveTo(cx+drift+dx+r,cy+dy);ctx.arc(cx+drift+dx,cy+dy,r,0,Math.PI*2);
  }
  ctx.fill();
 }
 ctx.beginPath();ctx.arc(155,-extra*.2+18,12,0,Math.PI*2);ctx.fillStyle='#f9d985';ctx.fill();
 poly([[0,88],[29,37],[63,78],[99,30],[132,74],[167,39],[200,82],[200,180+extra*.55],[0,180+extra*.55]],'#4c7479');
 poly([[0,112],[36,76],[69,104],[103,66],[151,110],[183,73],[200,94],[200,180+extra*.55],[0,180+extra*.55]],'#52734e');
 poly([[94,78],[106,78],[200,180+extra*.55],[0,180+extra*.55]],'#555d61');
 for(const side of [-1,1]){
  for(let i=0;i<6;i++){
   const depth=(i+1)/6,y=85+depth*depth*(85+extra*.4);
   const edge=6+depth*depth*92,x=100+side*(edge+9+depth*10);
   tree(x,y,true,.1+depth*.46);
   if(i%2===0){
    ctx.beginPath();ctx.ellipse(x-side*5,y+1,4+depth*7,1+depth*2,0,0,Math.PI*2);ctx.fillStyle='#304f3d55';ctx.fill();
   }
  }
 }
 for(let i=0;i<26;i++){
  const side=i%2?-1:1,depth=seed(i+405),y=100+depth*(72+extra*.4),x=100+side*(25+depth*85);
  rect(x,y,1.2,.8,['#e8d28d','#bd9cba','#e4e6c2'][i%3]);
 }
 for(let i=0;i<10;i++){
  const z=((i/10+time/7000)%1),yy=78+z*z*(102+extra*.55);
  rect(99-z,yy,1+z*2,1+z*7,'#e5ddbb');
 }
 const scale=1.15-t*.98,y=153-t*70;
 for(let i=0;i<12;i++){
  const age=(time/850+i/12)%1;
  ctx.beginPath();ctx.arc(100-14*scale-age*scale*20,y+age*scale*21,(2+age*8)*scale,0,Math.PI*2);ctx.fillStyle='rgba(26,29,30,'+(.65*(1-age))+')';ctx.fill();
 }
 ctx.save();ctx.translate(100,y);ctx.scale(scale,scale);
 rect(-15,-1,4,5,'#242930');rect(11,-1,4,5,'#242930');
 poly([[-15,0],[-15,-32],[-11,-38],[11,-38],[15,-32],[15,0]],'#aeb8bd');
 rect(-11,-29,22,12,'#507587');line([[0,-29],[0,-17]],'#8a9b9f',1);
 rect(-13,-12,26,11,'#929fa5');rect(-13,-7,3,5,'#be5c4c');rect(10,-7,3,5,'#be5c4c');
 rect(-14,0,28,2,'#656e73');rect(-4,-3,8,3,'#dfd6b5');ctx.restore();
}
function showSietesTransition(fadeIn=false){globalThis.musicCue?.('sietes');
 setJanoChapterTime('10:10');
 Object.assign(brecena,{morning:false,night:false,toSietes:true,chapterTime:'10:10',phase:5,intro:false,following:false,zone:6,x:98,y:166,dir:-1});
 brecenaBirdStart=gameNow();mountBrecena();
 if(fadeIn===true){brecenaFadeStart=gameNow();drawBrecena(gameNow())}
}
function showLauraFarewell(step=0){globalThis.musicCue?.('sietes');
 const lines=[
  ['Laura','Bueno chicos, espero que hayáis dormido bien. Los ronquidos se oían desde aquí abajo, je, je.'],
  ['Pilo','Muchas gracias por todo, Laura, el desayuno estaba buenísimo. Nos vemos el año que viene.'],
  ['Laura','Hasta el año que viene.']
 ];
 const [name,copy]=lines[step];
 statueScene(name,copy,time=>{
  if(name==='Laura'){
   drawLauraClose(time,true);
   rect(40,17,120,10,'#344c4e');avLabel('BAR CASA PILOÑA',100,24,'#fff0d0',7);
  }else{
   drawBrecenaInterior(11,0,0);rect(0,0,200,180,'#71634e');rect(24,23,151,48,'#4e4135');
   for(let i=0;i<13;i++)drawCiderBottle(31+i*11,64,.8);
   rect(0,139,200,41,'#855c42');avLabel('BAR CASA PILOÑA',100,18,'#fff0cd',9);
   ctx.save();ctx.translate(100,31);ctx.scale(3.1,3.1);drawBrecenaPortraitLegs(4);drawPortraitBody(4,time,null);drawFace(4,0,people[4].skin,true,false,false,[.4,1.1,.7][Math.floor(time/110)%3]);ctx.restore();
  }
 },[[step===2?'ADIÓS LAURA':'HABLAR',()=>step===2?showWalkToSietes():showLauraFarewell(step+1)]],true);
}
function sietesWalkCamera(time){
 const t=Math.max(0,Math.min(time,8000));
 return t<6000?600-547*t/6000:53*(1-(t-6000)/2000);
}
function showWalkToSietes(){globalThis.musicCue?.('sietes');
 const duration=8000,spacing=29;
 statueScene('','Los cinco amigos dejan atrás Breceña rumbo a Sietes.',time=>{
  const t=Math.min(time,duration),camera=sietesWalkCamera(t);
  const extra=Math.max(0,ctx.canvas.height/density-180);
  ctx.save();ctx.translate(-camera*.12,-extra*.45);mountains(800,180+extra*.45,true);ctx.restore();
  const ground=x=>145+Math.sin(x/57)*11+Math.sin(x/113)*5;
  ctx.save();ctx.translate(-camera,0);
  const hills=Array.from({length:81},(_,i)=>[i*10,112+Math.sin(i*10/73)*9]);
  poly([...hills,[800,180+extra*.55],[0,180+extra*.55]],'#54784d');
  for(let i=0;i<22;i++){
   const x=12+i*38;
   if(x<200)continue;
   tree(x,116+Math.sin(i)*7,true,.29+seed(i+159)*.09);
  }
  line(Array.from({length:161},(_,i)=>[i*5,ground(i*5)]),'#bda27a',9);
  // The destination is fixed in the leftmost of four adjacent 200-unit screens.
  const hx=99,hy=112;
  for(const dx of [6,59]){
   poly([[hx+dx,hy+24],[hx+dx+3,hy],[hx+dx+10,hy],[hx+dx+14,hy+24]],'#9c927d');
   rect(hx+dx-3,hy-3,20,4,'#c5b99b');
  }
  rect(hx,hy-39,80,36,'#69503a');
  for(let dx=4;dx<79;dx+=7)rect(hx+dx,hy-38,1,33,'#3e332b');
  rect(hx+34,hy-26,15,23,'#3c342d');rect(hx+36,hy-24,1,20,'#9b7954');
  brecenaRoof(hx-3,hy-58,86,21);
  line([[hx+36,hy+21],[hx+36,hy+7],[hx+43,hy+7],[hx+43,hy-3]],'#8f775b',4);
  drawTransitionTownSign('SIETES',5,60,65,35);
  for(const [i,id] of [2,1,3,4,0].entries()){
   const x=camera+58+i*spacing;
   drawAmandiHiker(id,x,ground(x),.76,-1,t<duration?t*.8:0);
  }
  ctx.restore();
 },[['PARAR EN SIETES',showMinigameTwelveEntrance],['GUARDAR',()=>saveJanoChapter('toSietes')]],false);
 app.querySelector('.story-scene').classList.add('sietes-walk');
 const buttons=app.querySelector('.story-buttons');buttons.hidden=true;
 sceneCue={delay:duration,action:()=>{
  const text=app.querySelector('.story-copy>p');text.textContent='';text.hidden=true;
  buttons.hidden=false;sceneDraw(duration);
 }};
}
function showMinigameTwelveEntrance(){globalThis.musicCue?.('vitor');
 showVitorQuizIntro();
}
