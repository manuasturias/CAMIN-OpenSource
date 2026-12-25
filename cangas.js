// Escenario 8 · Vítor busca mesa en Cangas y fotografía el puente romano.
let cangas=null,cangasTarget=null,cangasSelected=null,cangasChoices=null,cangasCamera=600,cangasLastStep=0;
const cangasLocals=['regenta','aguila','polesu'];
const cangasParts=['intro','walk','seated','eating','photoIntro','photoFail','photoReward'];
function cangasClock(s=cangas){return s.phase>=2?'14:15':s.phase>=1?'13:45':'13:00'}
scenarios.cangas={title:s=>s.part==='eating'?'Cangas · Comida en La Regenta':s.part==='photoFail'?'Cangas · Foto del puente':s.part==='photoReward'?'Cangas · Puente romano fotografiado':'Cangas de Onís',time:s=>cangasClock(s),gameDate:'2026-07-12',validate:s=>Number.isFinite(s.savedAt)&&[5,6].includes(s.keyPieces)&&cangasParts.includes(s.part)&&[0,1,2].includes(s.phase)&&Number.isInteger(s.zone)&&s.zone>=0&&s.zone<=10&&Number.isFinite(s.x)&&s.x>=8&&s.x<=192&&Number.isFinite(s.y)&&s.y>=135&&s.y<=172&&Array.isArray(s.visited)&&s.visited.every(x=>cangasLocals.includes(x))&&Number.isInteger(s.photos)&&s.photos>=0&&s.photos<=3&&(!s.phase||s.visited.length===3)&&(s.phase<2||s.photos===3),resume:resumeCangas};
function defaultCangas(){return {layoutVersion:2,boatTime:0,keyPieces:typeof llames!=='undefined'&&llames?.keyPieces===6?6:5,part:'intro',zone:3,x:101,y:159,dir:1,phase:0,visited:[],tableFree:false,seated:false,mealDone:false,photos:0,hintUsed:false,vacating:null}}
function showCangasIntro(){globalThis.musicCue?.('cangas');cangas=defaultCangas();cangasTarget=cangasSelected=cangasChoices=null;specialScene('Vítor','Va a estar chungo encontrar sitio pa comer, pero no os preocupéis, yo me encargo.',t=>drawCangasPortrait(t,'river'),[['A COMER',()=>startCangas()]],true,'anayo-portrait',180)}
function startCangas(save){cangas={...defaultCangas(),...save,part:'walk'};if(save?.scenario==='cangas'&&!save.layoutVersion&&save.zone>=9)cangas.zone=save.zone+1;cangas.layoutVersion=2;cangas.visited=[...new Set(save?.visited??[])];cangasTarget=cangasSelected=cangasChoices=null;cangasCamera=cangas.zone*200;mountCangas()}
function resumeCangas(save){startCangas(save);const routes={intro:showCangasIntro,seated:()=>{cangas.part='seated';mountCangas()},eating:()=>showCangasMeal(save.mealElapsed??0),photoIntro:showCangasPhotoIntro,photoFail:()=>showCangasPhotoFailure(save.photos),photoReward:showCangasPhotoReward};if(routes[save.part])routes[save.part]()}
function saveCangas(){
 if(cangasTarget||cangasChoices)return;
 const data={...cangas,vacating:null,scenario:'cangas',gameDate:'2026-07-12',time:cangasClock(),keyPieces:cangas.keyPieces??5,savedAt:Date.now()};
 try{localStorage.setItem(saveKey,JSON.stringify([data,...readSavedGames()]));const f=app.querySelector('.save-feedback');if(f)f.textContent='Partida guardada · '+cangasClock()}catch(e){const f=app.querySelector('.save-feedback');if(f)f.textContent=saveFailureMessage(e)}
}
function mountCangas(){
 screen='cangas';app.dataset.screen=screen;
 app.innerHTML='<div class="map av-map anayo-map cangas-map">'+canvas(200,180,'Cangas de Onís, Vítor explora el paseo del río')+'<header class="anayo-hud"><div class="hud"></div><small class="place">CANGAS<br><time>'+cangasClock()+'</time></small><div class="anayo-tools">'+saveButton('save-cangas')+'<button class="hint" aria-label="Pista">?</button>'+exitButton()+'</div></header><button class="edge west" aria-label="Caminar a la izquierda">‹</button><button class="edge east" aria-label="Caminar a la derecha">›</button></div><div class="gamepanel"><p class="dialogue" aria-live="polite"></p><div class="choices"></div><div class="controls"><div class="target-actions"></div></div><div class="cangas-next"></div><p class="save-feedback" role="status"></p></div>';
 prepareCanvas();app.querySelector('canvas').onclick=cangasTap;app.querySelector('.west').onclick=()=>moveCangas(-1);app.querySelector('.east').onclick=()=>moveCangas(1);app.querySelector('.leave').onclick=confirmExit;app.querySelector('.save-cangas').onclick=saveCangas;
 app.querySelector('.hint').onclick=()=>{if(cangas.hintUsed||cangasTarget||cangasChoices)return;cangas.hintUsed=true;cangasSay(cangas.phase===0?(cangas.visited.length<3?'Pregunta por una mesa en La Regenta, El Águila y El Polesu.':'Una mesa de La Regenta ha quedado libre. Vuelve a hablar con su camarera.'):cangas.phase===1?'Sigue a la derecha hasta el puente romano para sacar la foto.':'Ya tienes la foto del puente. Puedes seguir paseando por Cangas.');};
 refreshCangas();drawCangas(gameNow());window.scrollTo(0,0);
}
function cangasSay(text,choices=null){cangasChoices=choices;renderDialogue(text);refreshCangas()}
function cangasSpots(zone=cangas.zone,now=gameNow()){
 const s=(id,name,kind,x,y=149,height=36)=>({id,name,kind,x,y,height}),out=[];
 if(zone===0)out.push(s('fisher','Pescador','human',134,154),s('rod','Caña de pescar','object',163,149,25));
 if(zone===1)out.push(s('aguila','Camarera de El Águila','human',35),s('crow','Cuervo','animal',70+Math.sin(now/1600)*38,156,17),s('aguilaDoor','El Águila','object',34,119,42));
 if(zone===2)out.push(s('child','Niño jugando','human',92+Math.sin(now/1300)*22,157,24),s('riverside','Río Sella','object',150,175,15));
 if(zone===3)out.push(s('regenta','Camarera de La Regenta','human',35),s('regentaDoor','La Regenta','object',34,114,42),s('bigTable','Mesa grande','object',108,136,28));
 if(zone===4)out.push(s('tourists','Turistas de la terraza','human',109,139),s('child','Niña jugando','human',167+Math.sin(now/1100)*11,158,24));
 if(zone===5)out.push(s('crosswalk','Paso de peatones','object',101,151,35));
 if(zone===6)out.push(s('polesu','Camarero de El Polesu','human',41),s('polesuDoor','El Polesu','object',39,117,43));
 if(zone===7||zone===8)out.push(s('townHouse','Edificio de Cangas','object',73,115,55),s('walker','Turista paseando','human',145,155));
 if(zone===9)out.push(s('bridgeApproach','Paseo hacia el puente','object',104,157,24));
 if(zone===10)out.push(s('romanBridge','Puente romano','object',105,132,88));
 if(zone===3&&!cangas.seated&&cangas.phase===0)for(const [id,x] of [['pilo',13],['jose',64],['miguel',149],['marino',185]])out.push(s(id,{pilo:'Pilo',jose:'Jose',miguel:'Miguel',marino:'Mariño'}[id],'human',x,164));
 return out;
}
function cangasTap(e){
 if(cangasChoices||cangasTarget?.crossing||cangas.seated)return;
 const box=e.currentTarget.getBoundingClientRect(),v=cangasViewport(box),x=(e.clientX-box.left)/v.scale+cangasCamera-cangas.zone*200,y=(e.clientY-box.top)/v.scale/v.yScale-v.top;
 const spot=cangasSpots().filter(s=>Math.abs(s.x-x)<(s.kind==='object'?19:12)&&y>=s.y-s.height&&y<=s.y+9).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];
 if(!spot){if(x<18){moveCangas(-1);return}if(x>182){moveCangas(1);return}if(y<130)return}
 cangasSelected=spot?.id??null;const stand=spot?interactionStandPoint(spot,cangasSpots(),cangas.x,8,192,140,170):{x:Math.max(8,Math.min(192,x)),y:Math.max(140,Math.min(170,y+6))};cangasTarget={x:cangas.zone*200+stand.x,y:stand.y};cangasSay('');
}
function moveCangas(dir){if(cangasChoices||cangas.seated||cangasTarget?.crossing||cangas.zone+dir<0||cangas.zone+dir>10)return;cangas.dir=dir;cangasSelected=null;cangasTarget={x:(cangas.zone+dir)*200+100,y:159,crossing:true};cangasSay('')}
function refreshCangas(){
 app.querySelector('.hud').innerHTML=[0,1,2].map(i=>crossIcon(i<cangas.phase)).join('');app.querySelector('.hud').setAttribute('aria-label',cangas.phase+' de 3 cruces iluminadas');app.querySelector('.place time').textContent=cangasClock();
 app.querySelector('.west').hidden=cangas.zone===0||cangas.seated;app.querySelector('.east').hidden=cangas.zone===10||cangas.seated;app.querySelector('.west').disabled=app.querySelector('.east').disabled=!!cangasChoices;
 if(typeof setHintBulbs==='function')setHintBulbs(app.querySelector('.hint'),1,cangas.hintUsed?1:0);app.querySelector('.hint').disabled=!!cangasTarget||!!cangasChoices||cangas.hintUsed;app.querySelector('.save-cangas').disabled=!!cangasTarget;app.querySelector('.controls').hidden=!!cangasChoices;
 const choices=app.querySelector('.choices');choices.replaceChildren();for(const [label,action] of cangasChoices??[]){const b=document.createElement('button');b.className=cangasChoices.length>1?'dialogue-option':'gold big';b.textContent=label;b.onclick=action;choices.append(b)}
 const next=app.querySelector('.cangas-next');next.replaceChildren();if(!cangasChoices&&!cangasTarget){let item=null;if(cangas.seated&&!cangas.mealDone)item=['A COMER',()=>showCangasMeal()];else if(cangas.phase===1&&cangas.mealDone&&cangas.zone===10)item=['SACAR FOTO',takeCangasPhoto];if(item){const b=document.createElement('button');b.className='gold big';b.textContent=item[0];b.onclick=item[1];next.append(b)}}updateCangasActions();
}
function updateCangasActions(){const spot=!cangasTarget&&!cangasChoices&&!cangas.seated?(cangasSpots().find(s=>s.id===cangasSelected&&Math.hypot(s.x-cangas.x,s.y-cangas.y)<65)??nearbyMapSpot(cangasSpots(),cangas.x,cangas.y)):null;if(spot)cangas.dir=Math.sign(spot.x-cangas.x)||cangas.dir;actionPanel(spot,spot?.kind,interactCangas);const label=app.querySelector('.target-actions strong');if(label)label.hidden=true}
function tickCangas(now,elapsed){
 const dt=Math.max(0,Math.min(100,elapsed));cangas.boatTime=(cangas.boatTime??0)+dt;
 if(cangasTarget&&!cangasChoices){const dx=cangasTarget.x-(cangas.zone*200+cangas.x),dy=cangasTarget.y-cangas.y,d=Math.hypot(dx,dy),step=Math.min(d,dt*.115);if(d<1){cangasTarget=null;refreshCangas()}else{const next=cangas.zone*200+cangas.x+dx*step/d,old=cangas.zone;cangas.zone=Math.max(cangas.fountainUnlocked?-1:0,Math.min(10,Math.floor(next/200)));cangas.x=next-cangas.zone*200;cangas.y+=dy*step/d;if(Math.abs(dx)>1)cangas.dir=Math.sign(dx);if(old!==cangas.zone)refreshCangas();if(now-cangasLastStep>350){playEffect('step');cangasLastStep=now}}}
 if(cangas.vacating&&now-cangas.vacating.start>=5000)cangas.vacating=null;
 const target=Math.max(cangas.fountainUnlocked?-200:0,Math.min(2000,cangas.zone*200+cangas.x-100));cangasCamera+=(target-cangasCamera)*(1-Math.exp(-dt/145));updateCangasActions();drawCangas(now);
}
function interactCangas(spot,verb){
 if(cangasTarget||cangasChoices)return;playEffect(spot.id==='crow'?'crow':'tap');
 if(verb==='Examinar'){
 const desc={regenta:'La camarera de La Regenta atiende la terraza junto a la puerta. Pilo busca una excusa para acercarse.',aguila:'La camarera de El Águila, bajita, morena y de figura ancha, vigila todas las mesas.',polesu:'El camarero fuma junto a la puerta de El Polesu. Tiene unas cuantas temporadas de sidra a sus espaldas.',bigTable:cangas.tableFree?'Una mesa grande con cinco sillas. Falta que la camarera nos dé paso.':'Una mesa grande, ocupada por turistas. No queda ni una silla.',crow:'El cuervo camina por la terraza y picotea las migas.',fisher:'El pescador espera con la caña tendida sobre el río.',rod:'El sedal llega hasta el agua. Mejor no tocarlo.',child:'Juegan junto al paseo, lejos de la carretera.',tourists:'Los turistas conversan con sus bebidas. Todas las mesas están ocupadas.',crosswalk:'Un paso de peatones permite cruzar la carretera. Los coches se detienen cuando te acercas.',romanBridge:'El puente romano de Cangas, con su arco de piedra y la Cruz de la Victoria suspendida sobre el Sella.',riverside:'El río corre junto al paseo. El agua refleja las fachadas.',regentaDoor:'El letrero sobre la entrada dice La Regenta.',aguilaDoor:'El Águila tiene la terraza llena.',polesuDoor:'El letrero de la sidrería dice El Polesu.'};cangasSay(desc[spot.id]??'Vítor se fija en los detalles del paseo.');return;
 }
 if(verb==='Hablar'&&cangasLocals.includes(spot.id)){askCangasTable(spot.id);return}
 if(verb==='Actuar'){if(spot.id==='romanBridge'&&cangas.phase===1&&cangas.mealDone){takeCangasPhoto();return}if(spot.id==='crosswalk'){cangasSay('Vítor: Paso de peatones, coches parados… así da gusto.');return}if(spot.id==='bigTable'){cangasSay(cangas.tableFree?'Vítor: Voy a preguntarle a la camarera antes de sentarnos.':'Vítor: No voy a sentarme encima de nadie.');return}cangasSay(spot.id==='crow'?'El cuervo se aparta con una miga en el pico.':'Vítor: Mejor lo dejo como está.');return}
 const talk={pilo:'Pilo: Si no hay mesa, podemos invitar a la camarera a sentarse conmigo.',jose:'Jose: Con lo que llevo sin comer, voy a necesitar dos cartas.',miguel:'Miguel: Cinco personas y cero sillas. De momento el reparto ye fácil.',marino:'Mariño: Buscad mesa, que yo voy grabando el hambre.',fisher:'Pescador: Hoy pican poco. Pa comer, mejor busca una terraza.',child:'Niño: ¡Mira cómo bota!',tourists:'Turista: Aquí se está de maravilla al lado del río.',walker:'Turista: El puente romano está al final del paseo.',crow:'Cuervo: ¡Cra!'};cangasSay(talk[spot.id]??'Vítor: Buenas tardes.');
}
function askCangasTable(id){
 if(cangas.phase>0){cangasSay(id==='regenta'?'Camarera: ¿Otro café? Tomadlo con calma, que no os corre prisa.':'Camarero: ¡Buen provecho y buen camino!');return}
 if(id==='regenta'&&cangas.tableFree){seatCangasParty();return}
 const answer={regenta:'Camarera: Lo siento, ahora mismo está todo lleno. Si se libera una mesa, os aviso.',aguila:'Camarera: Cinco, ¿verdad? Ay, cariño, no me queda ni un taburete. Hoy estamos hasta arriba.',polesu:'Camarero: Nun hay sitio, rapaz. Como no comáis de pie… y ni así os prometo hueco.'};
 cangasSay(answer[id]);if(!cangas.visited.includes(id))cangas.visited.push(id);
 if(cangas.visited.length===3&&!cangas.tableFree){cangas.tableFree=true;cangas.vacating={start:gameNow()};playEffect('success')}
}
function seatCangasParty(){
 cangasChoices=[['SENTARNOS',()=>{cangas.phase=1;cangas.part='seated';cangas.seated=true;cangas.vacating=null;cangas.zone=3;cangas.x=108;cangas.y=159;cangas.hintUsed=false;cangasChoices=null;cangasSelected=null;cangasCamera=600;mountCangas();playEffect('success')}]];
 cangasSay('Camarera: Acaban de dejar esa mesa grande libre. Tenéis cinco sillas, podéis sentaros.',cangasChoices);
}
function showCangasMeal(offset=0){globalThis.musicCue?.('meal');
 cangas.part='eating';cangas.mealElapsed=offset;
 specialScene('','Ñam, ñam, ñam... qué rico... ñam, ñam, ñam...',t=>{cangas.mealElapsed=Math.min(8000,t+offset);drawCangasDining(t+offset)},[['A CAMINAR',showCangasPhotoIntro],['GUARDAR',saveCangas]],false,'anayo-portrait llames-wide-scene',180);
 const b=app.querySelector('.story-buttons');b.hidden=offset<8000;sceneCue={delay:Math.max(0,8000-offset),action:()=>{cangas.mealDone=true;b.hidden=false}};
}
function showCangasPhotoIntro(){globalThis.musicCue?.('cangas');cangas.mealDone=true;cangas.part='photoIntro';specialScene('Vítor','Antes de seguir el Camín, voy a sacar una foto al puente romano, que me hace ilusión.',t=>drawCangasPortrait(t,'regenta'),[['SACAR FOTO',()=>{cangas.seated=false;cangas.part='walk';cangas.zone=3;cangas.x=104;cangas.y=161;cangas.hintUsed=false;cangasCamera=600;mountCangas()}]],true,'anayo-portrait',180)}
function takeCangasPhoto(){if(cangas.phase!==1||!cangas.mealDone||cangas.zone!==10||cangasTarget||cangasChoices)return;cangas.photos++;playEffect('photo');if(cangas.photos<3)showCangasPhotoFailure(cangas.photos);else{cangas.phase=2;cangas.hintUsed=false;showCangasPhotoReward()}}
function showCangasPhotoFailure(attempt){globalThis.musicCue?.('cangas');
 cangas.part='photoFail';let blurred=null;
 specialScene('Vítor',attempt===1?'Salió toda borrosa. Debe ser que todavía me tiembla el pulso del hambre.':'Mecachis, le di al botón de la cámara delantera. Salí yo en vez del puente.',t=>{
  if(attempt===1){
   if(!blurred){blurred=document.createElement('canvas');blurred.width=400;blurred.height=360;const original=ctx;try{ctx=blurred.getContext('2d');ctx.setTransform(2,0,0,2,0,0);drawCangasRomanPhoto(0)}finally{ctx=original}}
   drawLlamesWideScene(t,()=>{ctx.save();ctx.filter='blur(4px)';ctx.drawImage(blurred,0,0,200,180);ctx.restore()},true);
  }else{drawCangasPortrait(t,'river');rect(0,0,200,180,'rgba(0,0,0,.12)')}
 },[['INTENTAR OTRA VEZ',()=>{cangas.part='walk';mountCangas()}],['GUARDAR',saveCangas]],true,attempt===1?'anayo-portrait llames-wide-scene':'anayo-portrait',180);
}
function showCangasPhotoReward(){globalThis.musicCue?.('cangas');cangas.part='photoReward';specialScene('','¡Ahora sí! Esta foto ye pa enmarcar.',t=>drawLlamesWideScene(t,()=>{drawCangasRomanPhoto(t);if(t<2200)llamesConfetti(t)},true),[['VOLVER AL PASEO',()=>{cangas.part='walk';mountCangas()}],['GUARDAR',saveCangas]],false,'anayo-portrait llames-wide-scene',180);playEffect('success')}
