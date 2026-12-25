// Minijuego 13 · El jabalí de Anayo. Unlimited arrows, no timer.
let hunt13=null;
function drawHuntForest(time){
 rect(0,0,200,180,'#83b1b8');
 poly([[0,84],[31,55],[72,79],[118,46],[161,78],[200,55],[200,180],[0,180]],'#557e72');
 rect(0,109,200,71,'#527349');
 for(let i=0;i<13;i++)tree(i*19-10,121+seed(i+908)*18,true,.85+seed(i+809)*.55);
 line([[0,164],[53,149],[97,158],[143,144],[200,157]],'#b49f73',12);
 for(let i=0;i<45;i++)rect(seed(i+903)*200,127+seed(i+230)*53,1.3,.7,'#90a56a');
}
function drawHuntBow(x,y,scale=1){
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
 const points=[[-7,-23],[-1,-17],[2,-8],[3,0],[2,8],[-1,17],[-7,23]];
 line(points,'#443329',3);line(points,'#ba8b53',1.8);line([[-7,-23],[-7,23]],'#efdfb9',.65);rect(1,-3,3,6,'#60422f');ctx.restore();
}
function drawHuntJosePortrait(time,{bar=false,terrace=false,boar=false,radio=false}={}){
 if(bar)drawAnayoBarInterior(time);else if(terrace){rect(0,0,200,180,'#84bcdb');drawAnayoBar();rect(0,138,200,42,'#baae93')}else drawHuntForest(time);
 if(boar){ctx.save();ctx.translate(104,72);ctx.scale(3.1,3.1);drawAnayoBoar(0,0,0,-1);ctx.restore()}
 ctx.save();ctx.translate(100,24);ctx.scale(4.1,4.1);
 drawPortraitBody(2,time,{hands:radio?{1:[8,10],'-1':[-7,25]}:{1:[10.5,25],'-1':[-8,25]},gripSides:boar?[]:[1]});
 drawFace(2,0,people[2].skin,false,false,false,[.4,1,.6,0][Math.floor(time/115)%4]);
 if(radio){rect(6,4,4,7,'#172329');rect(6.6,5,2.8,2,'#b3c58b');line([[8,4],[8,-1]],'#172329',.8);drawHand(8,10,people[2].skin,-1,true)}
 else if(!boar){drawHuntBow(10,25,.75);drawHand(10.5,25,people[2].skin,-1,true)}
 ctx.restore();
}
function showHuntThirteenIntro(step){globalThis.musicCue?.('hunt');
 specialScene('Jose',step?'No creo que tenga ningún problema, sólo hay que apuntar y disparar.':'Llevo cazando jabalíes desde los 3 años.',
  time=>drawHuntJosePortrait(time),[[step?'APUNTA Y DISPARA':'HABLAR',()=>step?startHuntThirteen():showHuntThirteenIntro(1)]],true,'anayo-portrait',180);
}
function huntFieldHeight(box){return Math.max(180,200*box.height/box.width)}
function huntAimPoint(box,e){
 const height=huntFieldHeight(box);
 const y=(e.clientY-box.top)*height/box.height-(height-180);
 return {x:Math.max(0,Math.min(200,(e.clientX-box.left)*200/box.width)),y:Math.max(22,Math.min(176,y))};
}
function startHuntThirteen(){
 screen='hunt-thirteen';app.dataset.screen=screen;
 hunt13={lives:3,hits:0,aim:{x:130,y:125},arrows:[],targets:[],clock:0,spawn:0,lastShot:-1000,ended:false,flash:0};
 app.innerHTML='<section class="hunt-game"><div class="hunt-field">'+canvas(200,180,'Caza con arco: apunta al jabalí y evita a los demás')+'<header class="hunt-hud"><div class="hunt-status"><strong>JABALÍ · <span class="hunt-count">0 / 8</span></strong><span class="hunt-lives" aria-label="3 vidas">♥ ♥ ♥</span></div><div class="hunt-health" role="progressbar" aria-label="Salud del jabalí" aria-valuemin="0" aria-valuemax="8" aria-valuenow="8"><span style="width:100%"></span></div></header></div>'+exitButton()+'<div class="hunt-controls"><p>Arrastra para apuntar y suelta para disparar. Solo al jabalí.</p><p class="hunt-feedback" role="status" aria-live="polite">8 impactos · 3 vidas · Flechas ilimitadas</p><button class="gold big hunt-fire">DISPARAR</button></div></section>';
 prepareCanvas();const field=app.querySelector('canvas');field.tabIndex=0;
 let dragging=false;
 const aim=e=>{hunt13.aim=huntAimPoint(field.getBoundingClientRect(),e)};
 field.onpointerdown=e=>{if(hunt13.ended)return;dragging=true;field.setPointerCapture(e.pointerId);aim(e);field.focus()};
 field.onpointermove=e=>{if(e.pointerType==='mouse'||dragging)aim(e)};
 field.onpointerup=e=>{if(!dragging)return;dragging=false;aim(e);fireHuntArrow()};field.onpointercancel=field.onlostpointercapture=()=>{dragging=false};
 field.onkeydown=e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' ','Enter'].includes(e.key))e.preventDefault();if(e.key==='ArrowLeft')hunt13.aim.x-=4;if(e.key==='ArrowRight')hunt13.aim.x+=4;if(e.key==='ArrowUp')hunt13.aim.y-=4;if(e.key==='ArrowDown')hunt13.aim.y+=4;hunt13.aim.x=Math.max(0,Math.min(200,hunt13.aim.x));hunt13.aim.y=Math.max(22,Math.min(176,hunt13.aim.y));if((e.key===' '||e.key==='Enter')&&!e.repeat)fireHuntArrow()};
 app.querySelector('.hunt-fire').onclick=fireHuntArrow;app.querySelector('.leave').onclick=confirmExit;
 spawnHuntTarget('boar');spawnHuntTarget('xana',true);drawHuntThirteen();window.scrollTo(0,0);
}
function spawnHuntTarget(type,initial=false){
 const lane=type==='boar'?2:Math.floor(Math.random()*3),dir=Math.random()<.5?1:-1;
 hunt13.targets.push({type,x:initial?165:dir===1?-20:220,y:lane===0?95:lane===1?122:151,dir,speed:type==='boar'?19+Math.random()*7:12+Math.random()*8,scale:lane===0?.68:lane===1?.83:1,hit:0});
}
function fireHuntArrow(){
 if(!hunt13||hunt13.ended||hunt13.clock-hunt13.lastShot<360||hunt13.arrows.length>3)return;
 const x=27,y=172,dx=hunt13.aim.x-x,dy=hunt13.aim.y-y,d=Math.hypot(dx,dy);if(d<8)return;
 hunt13.lastShot=hunt13.clock;hunt13.arrows.push({x,y,vx:dx/d*220,vy:dy/d*220,age:0});playEffect('tap');
}
function huntSegmentHits(a,b,t){
 const cx=t.x,cy=t.y-(t.type==='boar'?11:17)*t.scale,rx=(t.type==='boar'?20:10)*t.scale,ry=(t.type==='boar'?11:18)*t.scale;
 const ax=(a.x-cx)/rx,ay=(a.y-cy)/ry,dx=(b.x-a.x)/rx,dy=(b.y-a.y)/ry;
 const p=Math.max(0,Math.min(1,-(ax*dx+ay*dy)/(dx*dx+dy*dy||1)));return (ax+p*dx)**2+(ay+p*dy)**2<=1;
}
function tickHuntThirteen(now,elapsed){
 if(!hunt13||hunt13.ended)return;
 const dt=Math.max(0,Math.min(50,elapsed))/1000;hunt13.clock+=dt*1000;hunt13.spawn+=dt;
 for(const t of hunt13.targets){t.x+=t.dir*t.speed*dt;t.hit=Math.max(0,t.hit-dt);if(t.type==='boar'&&(t.x>218||t.x<-18)){t.dir*=-1;t.x=Math.max(-18,Math.min(218,t.x))}}
 hunt13.targets=hunt13.targets.filter(t=>t.type==='boar'||t.x>-35&&t.x<235);
 if(hunt13.spawn>2.7&&hunt13.targets.length<6){hunt13.spawn=0;const kinds=['deer','fox','rabbit','trasgu','xana','nuberu'];spawnHuntTarget(kinds[Math.floor(Math.random()*kinds.length)])}
 for(const a of hunt13.arrows){
  const prev={x:a.x,y:a.y};a.x+=a.vx*dt;a.y+=a.vy*dt;a.age+=dt;
  const candidates=hunt13.targets.filter(t=>huntSegmentHits(prev,a,t)).sort((u,v)=>Math.hypot(u.x-prev.x,u.y-12-prev.y)-Math.hypot(v.x-prev.x,v.y-12-prev.y));
  const target=candidates[0];if(!target)continue;a.age=9;target.hit=.65;
  if(target.type==='boar'){hunt13.hits++;playEffect('success');huntFeedback('¡Jabalí! '+hunt13.hits+' de 8 impactos.');}
  else{hunt13.lives--;hunt13.flash=hunt13.clock+230;playEffect('tap');huntFeedback('¡Eso no es un jabalí! Pierdes una vida.');}
  refreshHuntHud();if(hunt13.lives===0){endHuntThirteen(false);return}if(hunt13.hits===8){endHuntThirteen(true);return}
 }
 hunt13.arrows=hunt13.arrows.filter(a=>a.age<2&&a.x>-10&&a.x<210&&a.y>-10&&a.y<190);drawHuntThirteen();
}
function huntFeedback(text){app.querySelector('.hunt-feedback').textContent=text}
function refreshHuntHud(){
 app.querySelector('.hunt-count').textContent=hunt13.hits+' / 8';const lives=app.querySelector('.hunt-lives');lives.textContent='♥ '.repeat(hunt13.lives)+'♡ '.repeat(3-hunt13.lives);lives.setAttribute('aria-label',hunt13.lives+' vidas');
 const health=app.querySelector('.hunt-health');health.setAttribute('aria-valuenow',8-hunt13.hits);health.firstElementChild.style.width=(8-hunt13.hits)/8*100+'%';
}
function drawHuntCreature(t,time){
 ctx.save();ctx.translate(t.x,t.y);ctx.scale(t.scale*t.dir,t.scale);
 if(t.type==='boar')drawAnayoBoar(0,0,time,1);
 else if(['deer','fox','rabbit'].includes(t.type)){
  const rabbit=t.type==='rabbit',fox=t.type==='fox',color=rabbit?'#c5bca3':fox?'#bb6f3f':'#9d8053';
  poly([[-13,-7],[-12,-17],[4,-18],[11,-13],[10,-5],[-8,-5]],color);
  poly([[5,-16],[7,-24],[13,-24],[17,-17],[12,-12]],color);rect(13,-21,1.5,1.5,'#182729');
  for(const x of [-9,7])line([[x,-6],[x+Math.sin(time/140+x)*2,0]],'#584937',2);
  if(rabbit){line([[9,-23],[6,-34]],color,3);line([[12,-23],[13,-34]],color,3);rect(-16,-11,4,4,'#e1d8c0')}
  else if(fox){poly([[-11,-15],[-25,-19],[-21,-8],[-10,-5]],color);poly([[-25,-19],[-23,-12],[-20,-13]],'#eadbb7');poly([[7,-23],[8,-30],[12,-24]],'#7b4a32')}
  else{line([[9,-25],[7,-34],[3,-36]],'#534532',1.3);line([[8,-31],[12,-35]],'#534532',1.3)}
 }else if(t.type==='nuberu'){
  for(const [x,y,r] of [[-8,-10,9],[3,-13,12],[13,-8,8]]){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle='#758993';ctx.fill()}
  avPerson(0,-7,'#526278','grey',0,null,.7,1);poly([[-8,-31],[0,-44],[9,-31]],'#43505b');line([[-5,-2],[-9,7],[-2,5],[-7,14]],'#e5d28b',1.6);
 }else if(t.type==='xana'){
  poly([[-8,-1],[-5,-20],[5,-20],[10,-1]],'#cadfc7');rect(-4,-31,8,11,'#e5bd91');
  poly([[-5,-32],[4,-33],[7,-27],[7,-10],[3,-16],[2,-29],[-4,-27],[-7,-14],[-7,-28]],'#e7ca70');rect(1,-27,1,1,'#335456');
  line([[-6,-19],[-13,-13]],'#e5bd91',2);line([[6,-19],[13,-24]],'#e5bd91',2);rect(12,-29,2,7,'#dfc271');
 }else{
  avPerson(0,0,'#a94b3e','short',0,null,.75,1);poly([[-7,-28],[-1,-44],[7,-28]],'#c44736');rect(-7,-28,14,3,'#dc6550');
  line([[5,-16],[13,-11]],'#d6a177',2);ctx.beginPath();ctx.arc(13,-11,2,0,Math.PI*2);ctx.strokeStyle='#324b36';ctx.lineWidth=1;ctx.stroke();
 }
 if(t.hit){ctx.globalAlpha=t.hit;ctx.beginPath();ctx.arc(0,-12,24,0,Math.PI*2);ctx.strokeStyle=t.type==='boar'?'#ffde84':'#f18a72';ctx.lineWidth=2;ctx.stroke()}
 ctx.restore();
}
function drawHuntThirteen(){
 const box=ctx.canvas.getBoundingClientRect(),height=huntFieldHeight(box),top=height-180;
 if(ctx.canvas.height!==Math.round(height*density))ctx.canvas.height=Math.round(height*density);
 ctx.setTransform(density,0,0,density,0,0);ctx.imageSmoothingEnabled=false;rect(0,0,200,height,'#83b1b8');
 ctx.save();ctx.translate(0,top);drawHuntForest(hunt13.clock);
 if(top>15)for(let i=0;i<8;i++){const x=i*30-7;rect(x,-top,3,top+110,'#58634d');line([[x+1,-top+70],[x-11,-top+49]],'#58634d',2);tree(x+5,-top+65,true,1.35);tree(x-2,-top+22,true,1.5)}
 for(const t of [...hunt13.targets].sort((a,b)=>a.y-b.y))drawHuntCreature(t,hunt13.clock);
 // Archer at the edge of the clearing. Aim line and visible flying arrows.
 figure(2,22,179,.53,1,false,0,{plain:true,noPack:true});drawHuntBow(29,162,.55);
 const aim=hunt13.aim;ctx.save();ctx.setLineDash([1,4]);line([[27,172],[aim.x,aim.y]],'#eddfae99',.6);ctx.restore();
 ctx.beginPath();ctx.arc(aim.x,aim.y,4,0,Math.PI*2);ctx.strokeStyle='#fff0c1';ctx.lineWidth=.8;ctx.stroke();
 line([[aim.x-7,aim.y],[aim.x-2,aim.y]],'#fff0c1',.7);line([[aim.x+2,aim.y],[aim.x+7,aim.y]],'#fff0c1',.7);line([[aim.x,aim.y-7],[aim.x,aim.y+7]],'#fff0c1',.5);
 for(const a of hunt13.arrows){const angle=Math.atan2(a.vy,a.vx);ctx.save();ctx.translate(a.x,a.y);ctx.rotate(angle);line([[-10,0],[0,0]],'#eadcba',.9);poly([[1,0],[-2,-1.7],[-2,1.7]],'#c8d6d1');line([[-8,-1.5],[-6,0],[-8,1.5]],'#b46e4f',.8);ctx.restore()}
 if(hunt13.clock<hunt13.flash){rect(0,-top,200,height,'#b54b3933')}ctx.restore();
}
function endHuntThirteen(won){
 hunt13.ended=true;
 if(won){showHuntThirteenVictory();return}
 specialScene('GAME OVER','',time=>{drawHuntThirteen();rect(0,0,200,ctx.canvas.height/density,'rgba(0,0,0,'+Math.min(1,time/1100)+')')},[['REINTENTAR',startHuntThirteen],['SALIR',cover]],true,'anayo-portrait',180);
 const buttons=app.querySelector('.story-buttons');buttons.hidden=true;sceneCue={delay:1200,action:()=>{buttons.hidden=false;sceneDraw(1200)}};
}
function drawHuntConfetti(time){
 for(let i=0;i<85;i++){const x=(seed(i+454)*200+Math.sin(time/900+i)*10+200)%200,y=(seed(i+190)*180+time/25*(.5+seed(i+83)))%180;ctx.save();ctx.translate(x,y);ctx.rotate(time/450+i);rect(-.6,-1.5,1.5,3,['#e7c566','#e98f74','#91c7c7','#be9bce'][i%4]);ctx.restore()}
}
function showHuntThirteenVictory(){globalThis.musicCue?.('hunt');
 if(typeof completeMinigame==='function'&&completeMinigame('hunt'))return;
 specialScene('Jose','Central, confirmo código Éxtasis 10-99. Moral al máximo. Cambio y corto.',time=>{drawHuntJosePortrait(time,{radio:true});drawHuntConfetti(time)},[['A ZAMPAR',()=>{
  anayo.huntWins++;Object.assign(anayo,{carryingBoar:true,phase:anayo.secondMealFinished?3:anayo.mealFinished?2.5:2,zone:8,x:100,y:160,dir:-1,hintUsed:false});anayoTarget=anayoSelected=anayoChoices=null;anayoCamera=1600;mountAnayo();
 }]],true,'anayo-portrait',180);
}
function anayoHuntConversation(id){
 if(anayo.secondMealFinished||anayo.huntWins>=2)return anayoSecondHuntConversation(id);
 const carrying=anayo.carryingBoar;
 const lines=carrying?{
  pilo:'Pilo: ¡Menudo jabalí, Jose! Llévalo al bar antes de que se nos haga de noche.',marino:'Mariño: ¿Todo eso vas a comer? En La Bolera te lo preparan.',miguel:'Miguel: ¡Vaya pieza! Ahora solo te falta que Pepe encienda los fogones.',vitor:'Vítor: Recibido, Central. Procede al bar con el cargamento.',
  oldBlue:'Vecino: Con ese jabalí a la espalda vas a sudar más que con este calor.',oldOrange:'Vecina: ¡Mira qué jabalí! Vete al bar, que se te enfría la fame.',oldYellow:'Ambrosia: ¡Pues al final lo cazaste! Ahora llévalo a cocinar y déjame descansar.',cyclist1:'Ciclista: Las bicis de los noventa cargaban mucho, pero ese jabalí pide un remolque.',cyclist2:'Ciclista: Con un plato pequeño de los noventa subes el puerto; con ese jabalí comes una semana.',crow:'Cuervo: ¡Cra! ¿Me guardas un poco? · Jose: Primero tengo que llevarlo al bar.'
 }:{
  pilo:'Pilo: ¿Otra vez al bosque? ¡Pero si acabas de comer!',marino:'Mariño: Te esperamos aquí. No sé dónde metes tanto jabalí.',miguel:'Miguel: Nosotros seguimos hablando de bicis. Tú sabrás lo que haces con esa fame.',vitor:'Vítor: Central queda a la escucha. A ver qué código inventas para el segundo jabalí.',oldBlue:'Vecino: Sigue haciendo calor. No te me vayas a asar por el bosque.',oldOrange:'Vecina: A ver si cambia el tiempo y por fin llueve un poco.',oldYellow:'Ambrosia: ¿Todavía tienes hambre? El arco ya lo tienes. ¡No me des más la lata!',cyclist1:'Ciclista: En los noventa llevábamos bocadillo en vez de geles. Tú necesitas una alforja entera.',cyclist2:'Ciclista: Mi bici de siete coronas sigue rodando. Parece que tu estómago también.',crow:'Cuervo: ¡Cra! Ni Huesitos ni jabalí… · Jose: Voy a cazar otro, espera.'
 };
 return lines[id]??'Jose: '+(carrying?'Voy a llevar el jabalí al bar.':'Voy a por otro jabalí.');
}
function showAnayoCooking(){globalThis.musicCue?.('bar');
 specialScene('Jose',anayo.huntWins>=2?'Traigo otro jabalí ¿Me lo podéis preparar?':'¿Me podéis preparar este jabalí pa comer?',time=>drawHuntJosePortrait(time,{bar:true,boar:true}),[['HABLAR',showAnayoCookingDeal]],true,'anayo-portrait',180);
}
function showAnayoCookingDeal(){
 specialScene('Pepe',anayo.huntWins>=2?'Por supuesto, pero ya sabes que el precio es medio jabalí.':'Por supuesto, pero el precio por prepararlo es que nos entregues medio jabalí.',drawAnayoPepe,[
  [anayo.huntWins>=2?'Claro, me parece justo.':'Me parece justo, yo creo que con medio jabalí tendré suficiente.',showAnayoMeal],
  ['¿Y si os pago con un walkie-talkie?',()=>showAnayoCookingRefusal('El walkie no se come. El trato es medio jabalí.')],
  ['¿No me lo podéis preparar gratis?',()=>showAnayoCookingRefusal('Los fogones no se encienden solos, ho. Medio jabalí y te lo preparo.')]
 ],true,'anayo-portrait',180);
 app.querySelector('.story-copy>p').className='speech';
}
function showAnayoCookingRefusal(text){specialScene('Pepe',text,drawAnayoPepe,[['HABLAR',showAnayoCookingDeal]],true,'anayo-portrait',180)}
function drawAnayoEating(time){
 rect(0,0,200,180,'#84bcdb');rect(0,22,200,107,'#b7bfc0');brecenaRoof(-2,3,204,21);anayoWindow(20,40,27,30);anayoWindow(145,40,27,30);rect(56,35,87,14,'#41494b');avLabel('BAR LA BOLERA',100,45,'#f1e7d0',8);rect(0,126,200,54,'#b7ac94');
 for(let y=132;y<180;y+=12)line([[0,y],[200,y]],'#9e947d',.6);
 anayoChair(100,153);ctx.save();ctx.translate(100,76);ctx.scale(2,2);
 const bite=(Math.sin(time/210)+1)/2;
 line([[-4,29],[-9,31],[-9,41]],'#354137',5);line([[4,29],[9,31],[9,41]],'#354137',5);
 portraitLowerBodyReady=true;drawPortraitBody(2,time,{hands:{1:[9-bite*5,25-bite*15],'-1':[-9,24]}});drawFace(2,0,people[2].skin,false,false,false,[.5,1,.7,0][Math.floor(time/110)%4]);
 poly([[7-bite*5,22-bite*15],[12-bite*5,22-bite*15],[11-bite*5,25-bite*15],[7-bite*5,25-bite*15]],'#88553a');ctx.restore();
 anayoTable(100,139,92);ctx.beginPath();ctx.ellipse(100,136,35,6,0,0,Math.PI*2);ctx.fillStyle='#e1ddc6';ctx.fill();poly([[74,135],[80,124],[94,119],[112,122],[125,132],[119,137],[79,138]],'#925936');line([[85,124],[98,128],[115,126]],'#b98550',1.5);
 for(let i=0;i<3;i++){const x=90+i*10;line([[x,116-time/300%6],[x-2,110-time/300%6],[x,105-time/300%6]],'#e5d9bb',.7)}
}
function showAnayoMeal(){globalThis.musicCue?.('bar');
 anayo.carryingBoar=false;
 specialScene('Jose',anayo.huntWins>=2?'Ñam, ñam, este está todavía mejor que el otro, ñam, ñam…':'Ñam, ñam, qué bueno está, ñam, ñam…',drawAnayoEating,[['A CAMINAR',()=>anayo.huntWins>=2?showAnayoDessertIntro(0):showAnayoStillHungry()]],true,'anayo-portrait',180);
 const buttons=app.querySelector('.story-buttons');buttons.hidden=true;sceneCue={delay:6000,action:()=>{buttons.hidden=false}};
}
function showAnayoStillHungry(){
 specialScene('Jose','Pues quedé con hambre, voy a tener que ir a cazar otro jabalí.',time=>drawHuntJosePortrait(time,{terrace:true}),[['A CAZAR',()=>{
  Object.assign(anayo,{mealFinished:true,carryingBoar:false,phase:2.5,zone:4,x:104,y:163,dir:1,hintUsed:false});anayoTarget=anayoSelected=anayoChoices=null;anayoCamera=800;mountAnayo();
 }]],true,'anayo-portrait',180);
}
