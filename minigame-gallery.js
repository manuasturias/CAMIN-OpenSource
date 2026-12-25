// Gallery achievements are separate from adventure save slots.
const minigameStorageKey='camin.minigames.v1';
const minigameCatalog=[
 {id:'bus',name:'Despertar a Miguel',entry:()=>showBusInstructions(),art:()=>drawBusPair(0,28)},
 {id:'jose',name:'JoseQuiz',entry:()=>{joseAnswers=[];joseQuizInstructions()},art:()=>drawJoseQuizPortrait(0)},
 {id:'staff',name:'El bastón de Pilo',entry:()=>showStaffCraft(false),art:()=>{drawStaffWorkshop();drawStaffTree(90,125);figure(2,155,132,1.3)}},
 {id:'ascent',cover:'ruta.svg',coverPosition:'50% 58%',name:'Alto la Cruz',entry:()=>chooseAscentHiker(),art:()=>{drawAscentTerrain(2);figure(3,98,112,1.6)}},
 {id:'descent',cover:'ruta.svg',coverPosition:'50% 60%',name:'Bajada a Niévares',entry:()=>showDescentInstructions(),person:0},
 {id:'farts',cover:'ruta.svg',coverPosition:'50% 57%',name:'Los pedos de Miguel',entry:()=>showMiguelInstructions(),person:1},
 {id:'berries',cover:'ruta.svg',coverPosition:'50% 95%',name:'Recoger arándanos',entry:()=>showBlueberryInstructions(),person:2},
 {id:'cider',name:'Más sidrina',entry:()=>showCiderIntro(),art:()=>{drawBrecenaHorreu();drawCiderBottle(52,127,2.8);drawCiderBottle(87,130,2.2);drawJano(145,133,1.5,0)}},
 {id:'statue',cover:'ruta.svg',coverPosition:'50% 18%',name:'La estatua rota',entry:()=>startStatuePuzzle(),person:4},
 {id:'pack',cover:'ruta.svg',coverPosition:'50% 95%',name:'La mochila de Pilo',entry:()=>showPackInstructions(),person:4},
 {id:'drive',cover:'ruta.svg',coverPosition:'50% 65%',name:'El viaje de Jano',entry:()=>showJanoDriveInstructions(),art:()=>{mountains(200,138,true);rect(0,100,200,38,'#58636b');drawJano(100,131,1.7,0)}},
 {id:'vitor',name:'VítorQuiz',entry:()=>{vitorAnswers=[];showVitorInstructions()},art:()=>drawVitorClose(0)},
 {id:'hunt',cover:'ruta.svg',coverPosition:'50% 75%',name:'Cazar el jabalí',entry:()=>showHuntThirteenIntro(0),art:()=>drawHuntJosePortrait(0)},
 {id:'poem',cover:'versos.svg',coverPosition:'50% 20%',name:'De sol a luna',entry:()=>showPoemFourteenIntro(0),person:3},
 {id:'marino',cover:'ruta.svg',coverPosition:'50% 50%',name:'MariñoQuiz',entry:()=>showMarinoQuizInstructions(),person:0},
 {id:'mosquito',name:'Láser antimosquitos',entry:()=>showLaserInstructions(),art:()=>{ctx.save();ctx.translate(24,0);ctx.scale(.76,.76);drawMiguelLaserBed(0,true);ctx.restore()}},
 {id:'hide',cover:'ruta.svg',coverPosition:'50% 62%',name:'El escondite de Pilo',entry:()=>showHide16Intro(0),person:4},
 {id:'pilo',cover:'ruta.svg',coverPosition:'50% 28%',name:'PiloQuiz',entry:()=>showPiloQuizInstructions(),person:4},
 {id:'river',cover:'ruta.svg',coverPosition:'50% 66%',name:'Rodaje en el río',entry:()=>showRiver18Instructions(),person:0},
 {id:'miguel',cover:'ruta.svg',coverPosition:'50% 25%',name:'MiguelQuiz',entry:()=>showMiguel19Instructions(),person:1},
 {id:'nuns',cover:'ruta.svg',coverPosition:'50% 60%',name:'Vítor contra las monjas',entry:()=>showNunAllies(),person:3},
 {id:'promise',cover:'ruta.svg',coverPosition:'50% 85%',name:'La promesa',entry:()=>showPromiseInstructions(),person:2}
];
function validMinigameIds(ids){return Array.isArray(ids)?[...new Set(ids.filter(id=>typeof id==='string'&&minigameCatalog.some(game=>game.id===id)))]:[]}
function readCompletedMinigames(){try{return validMinigameIds(JSON.parse(localStorage.getItem(minigameStorageKey))?.completed)}catch{return []}}
function mergeCompletedMinigames(ids){const current=readCompletedMinigames(),next=validMinigameIds([...current,...validMinigameIds(ids)]);if(next.length!==current.length)localStorage.setItem(minigameStorageKey,JSON.stringify({version:1,completed:next}));return next.length-current.length}
function inferCompletedMinigames(saves){
 const found=new Set();const direct={busVictory:'bus',joseQuizVictory:'jose',staffVictory:'staff',summit:'ascent',descentVictory:'descent',miguelVictory:'farts',blueberryVictory:'berries',packVictory:'pack',janoDelivered:'drive',vitorVictory:'vitor',poem14Victory:'poem'};
 for(const save of saves){
  if(!save||save.practiceLabel)continue;
  if(typeof compatibleTransferSave==='function'&&!compatibleTransferSave(save))continue;
  if(direct[save.scenario])found.add(direct[save.scenario]);
  if(save.scenario==='statue'&&['reward','advice','sleep','morning'].includes(save.checkpoint))found.add('statue');
  if(save.scenario==='anayo'&&save.huntWins>=1)found.add('hunt');
  if(save.scenario==='llamesNight'){
   const mapping={marinoReward:'marino',laserClear:'mosquito',laserReward:'mosquito',hideReward:'hide',piloReward:'pilo'};
   if(mapping[save.part])found.add(mapping[save.part]);
  }
  if(save.scenario==='river18'&&['reward','cangasWalk','cangas'].includes(save.part))found.add('river');
  if(save.scenario==='cangas'&&save.part==='miguelReward')found.add('miguel');
  if(save.scenario==='santina20'&&['celebration','reward'].includes(save.part))found.add('nuns');
  if(save.scenario==='promise21'&&['reward','arrival'].includes(save.part))found.add('promise');
 }
 return [...found];
}
function completeMinigame(id){
 if(window.caminReplayContext){endMinigameReplay('won');return true}
 try{mergeCompletedMinigames([id])}catch{/* Adventure remains playable if browser storage is full. */}
 return false;
}
function minigameThumbnail(field,game){
 const before=ctx,previousFrame=fullSceneFrame;
 try{ctx=field.getContext('2d');ctx.setTransform(3,0,0,3,0,0);ctx.imageSmoothingEnabled=false;fullSceneFrame=null;
  rect(0,0,200,138,'#253e46');if(game.art)game.art();else{mountains(200,138,true);figure(game.person,100,132,2.4,1,false,0,{plain:true,noPack:true})}
 }catch{ctx=field.getContext('2d');ctx.setTransform(3,0,0,3,0,0);mountains(200,138,true);figure(game.person??0,100,132,2,1,false,0,{plain:true,noPack:true})}
 finally{ctx=before;fullSceneFrame=previousFrame}
}
let galleryFrame=null,gallerySession=null,galleryPlaying=null,galleryScroll=0;
function showMinigameGallery(notice=''){
 if(galleryFrame){galleryFrame.remove();galleryFrame=null}gallerySession=null;galleryPlaying=null;
 sceneCue=null;screen='minigame-gallery';app.dataset.screen=screen;
 let completed=readCompletedMinigames();try{const inferred=inferCompletedMinigames(readSavedGames());mergeCompletedMinigames(inferred);completed=validMinigameIds([...completed,...inferred])}catch{}
 const unlocked=new Set(completed);
 app.innerHTML='<header class="gallery-head"><h1>MINIJUEGOS</h1><p>Repite tus pruebas superadas.<br>Tu aventura sigue donde la dejaste.</p><div class="gallery-count">'+completed.length+' de '+minigameCatalog.length+' desbloqueados</div></header><div class="gallery-body"><div class="gallery-scroll" id="gallery-list" tabindex="0" aria-label="Lista de minijuegos. Desplázate hacia abajo para ver más"><div class="gallery-grid"></div></div><div class="gallery-rail" role="scrollbar" tabindex="0" aria-label="Desplazar lista de minijuegos" aria-controls="gallery-list" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span class="gallery-thumb"></span></div></div><footer class="gallery-footer"><div class="gallery-navigation"><button class="gallery-back">VOLVER</button><button class="gallery-down" aria-label="Ver más minijuegos" title="Ver más minijuegos"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v16m-7-7 7 7 7-7"/></svg></button></div><small role="status" hidden></small></footer>';
 const grid=app.querySelector('.gallery-grid');
 minigameCatalog.forEach(game=>{
  const button=document.createElement('button');button.className='mini-card';
  if(unlocked.has(game.id)){
   button.setAttribute('aria-label',game.name);button.innerHTML='<div class="mini-art"><span class="done" aria-hidden="true">✓</span></div><div class="mini-label"></div>';button.querySelector('.mini-label').textContent=game.name;
   const art=button.querySelector('.mini-art');
   if(game.cover){
    const picture=document.createElement('img');picture.alt='';picture.setAttribute('aria-hidden','true');picture.loading='lazy';picture.decoding='async';picture.src=game.cover;picture.style.objectPosition=game.coverPosition||'50% 50%';
    picture.onerror=()=>{picture.remove();const field=document.createElement('canvas');field.width=600;field.height=414;field.setAttribute('aria-hidden','true');art.prepend(field);minigameThumbnail(field,game)};art.prepend(picture);
   }else{const field=document.createElement('canvas');field.width=600;field.height=414;field.setAttribute('aria-hidden','true');art.prepend(field);minigameThumbnail(field,game)}
   grid.append(button);
   button.onclick=()=>{galleryScroll=app.querySelector('.gallery-scroll').scrollTop;launchMinigameReplay(game.id)};
  }else{button.classList.add('locked');button.disabled=true;button.setAttribute('aria-label','Minijuego pendiente');button.innerHTML='<div class="mystery" aria-hidden="true">?</div><div class="mini-label">Por descubrir</div>';grid.append(button)}
 });
 const status=app.querySelector('.gallery-footer small');status.textContent=notice;status.hidden=!notice;
 app.querySelector('.gallery-back').onclick=showGameMenu;

 bindMinigameScroll();
}

function bindMinigameScroll(){
 const list=app.querySelector('.gallery-scroll'),rail=app.querySelector('.gallery-rail'),thumb=app.querySelector('.gallery-thumb'),down=app.querySelector('.gallery-down');
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const step=()=>Math.max(120,list.clientHeight*.75);
 const move=amount=>list.scrollBy({top:amount,behavior:reduced?'instant':'smooth'});
 const update=()=>{
  const max=Math.max(0,list.scrollHeight-list.clientHeight),height=rail.clientHeight;
  const thumbHeight=Math.min(height,Math.max(46,height*list.clientHeight/Math.max(1,list.scrollHeight)));
  thumb.style.height=thumbHeight+'px';thumb.style.transform='translateY('+(max?list.scrollTop/max*(height-thumbHeight):0)+'px)';
  rail.setAttribute('aria-valuenow',String(Math.round(max?list.scrollTop/max*100:0)));
  rail.setAttribute('aria-disabled',String(max===0));down.disabled=list.scrollTop>=max-2;
 };
 list.scrollTop=galleryScroll;list.addEventListener('scroll',update,{passive:true});down.onclick=()=>move(step());
 let drag=null;
 rail.onpointerdown=e=>{
  e.preventDefault();rail.setPointerCapture(e.pointerId);
  if(e.target===thumb)drag={y:e.clientY,scroll:list.scrollTop};
  else{const box=thumb.getBoundingClientRect();list.scrollBy({top:e.clientY<box.top?-step():step(),behavior:'instant'})}
 };
 rail.onpointermove=e=>{if(!drag)return;const travel=(rail.clientHeight-thumb.offsetHeight)*rail.getBoundingClientRect().height/rail.offsetHeight;if(travel>0)list.scrollTop=drag.scroll+(e.clientY-drag.y)/travel*(list.scrollHeight-list.clientHeight)};
 rail.onpointerup=rail.onpointercancel=rail.onlostpointercapture=()=>{drag=null};
 rail.onkeydown=e=>{const amount={ArrowDown:60,ArrowUp:-60,PageDown:step(),PageUp:-step(),Home:-list.scrollHeight,End:list.scrollHeight}[e.key];if(amount!==undefined){e.preventDefault();move(amount)}};
 if(typeof ResizeObserver==='function'){const observer=new ResizeObserver(()=>{if(!list.isConnected){observer.disconnect();return}update()});observer.observe(list);observer.observe(list.querySelector('.gallery-grid'))}
 requestAnimationFrame(update);
}

function launchMinigameReplay(id){
 const game=minigameCatalog.find(game=>game.id===id);if(!game||!readCompletedMinigames().includes(id))return;
 sceneCue=null;screen='minigame-replay';app.dataset.screen=screen;galleryPlaying=game;
 gallerySession=crypto.randomUUID?.()||String(Date.now())+Math.random();
 app.innerHTML='<p class="replay-loading" role="status">Preparando minijuego…</p>';
 const frame=document.createElement('iframe');frame.className='replay-frame';frame.title=game.name;frame.allow='fullscreen';
 const url=new URL(location.href);url.search='';url.hash='';url.searchParams.set('replay',id);url.searchParams.set('replaySession',gallerySession);if(soundEnabled){
  url.searchParams.set('replaySound','1');
  url.searchParams.set('levels',[caminMix.master,caminMix.fx,caminMix.music].join(','));
 }frame.src=url.href;
 galleryFrame=frame;frame.onload=()=>app.querySelector('.replay-loading')?.remove();app.append(frame);
}
function showMinigameResult(outcome){
 const game=galleryPlaying;if(!game)return;
 showMinigameGallery(outcome==='won'?'':'Puedes intentarlo de nuevo. '+game.name);
 const won=outcome==='won';
 const result=document.createElement('div');
 result.className=won?'gallery-last-result gallery-last-result-won':'gallery-last-result';
 const label=document.createElement('span');
 label.textContent=(won?'¡SUPERADO! ':'OTRO INTENTO · ')+game.name;
 result.append(label);
 if(!won){
  const retry=document.createElement('button');
  retry.textContent='REINTENTAR';
  retry.onclick=()=>launchMinigameReplay(game.id);
  result.append(retry);
 }
 app.querySelector('.gallery-head').append(result);
}
window.addEventListener('message',event=>{
 if(!galleryFrame||event.source!==galleryFrame.contentWindow||event.origin!==location.origin)return;
 const data=event.data;if(data?.type!=='camin-replay-end'||data.session!==gallerySession||data.id!==galleryPlaying?.id)return;
 if(data.outcome==='quit')showMinigameGallery();else if(['won','lost'].includes(data.outcome))showMinigameResult(data.outcome);
});
function endMinigameReplay(outcome){
 const replay=window.caminReplayContext;if(!replay||replay.finished)return;replay.finished=true;sceneCue=null;screen='replay-ended';app.dataset.screen=screen;
 app.innerHTML='<div class="replay-wait">Volviendo a los minijuegos…</div>';
 window.parent.postMessage({type:'camin-replay-end',id:replay.id,session:replay.session,outcome},location.origin);
}
function bootMinigameReplay(){
 const replay=window.caminReplayContext;if(!replay)return false;
 if(!replay.isolated){endMinigameReplay('quit');return true}
 const game=minigameCatalog.find(game=>game.id===replay.id);if(!game){endMinigameReplay('quit');return true}
 // Synthetic chapter context exists only inside this disposable frame.
 brecena={phase:5,zone:5,x:100,y:145,dir:1,items:[],keyPieces:4,night:true,morning:false,following:false,toSietes:false};
 llames={phase:3,zone:3,x:101,y:157,dir:1,room:'upstairs',insideZone:1,consulted:['pilo','marino','jose','vitor'],keyPieces:6,windowOpen:true,volvoPlatePhotographed:true,night:true,specialStage:'assembled',hideMode:false,excuses:0};
 cangas={...defaultCangas(),phase:2,visited:['regenta','aguila','polesu'],keyPieces:7,photos:3,poemStage:'source',poemAsked:[],fountainUnlocked:true,fountainPhotos:3,specialStage:'assembled',paid:true,quizAnswers:[]};
 anayo={phase:2,zone:2,x:100,y:150,keyPieces:5,huntWins:0,items:[]};miyaresProgress={time:'16:00',keyPieces:5};
 river18={part:'instructions',step:0,answers:[],elapsed:0};santina20=defaultSantina20();promise21={part:'instructions',done:[],lives:8,keyPieces:7,progress:0,holding:false};
 cover=()=>endMinigameReplay('quit');confirmExit=()=>endMinigameReplay('quit');
 const originalOver=gameOverScene;gameOverScene=function(...args){const result=originalOver(...args);queueMicrotask(()=>endMinigameReplay('lost'));return result};
 const originalSpecial=specialScene;
 specialScene=function(title,...args){const result=originalSpecial(title,...args);if(String(title).toUpperCase()==='GAME OVER')queueMicrotask(()=>endMinigameReplay('lost'));return result};
 const levels=new URLSearchParams(location.search).get('levels')?.split(',').map(Number);
 if(levels?.length===3&&levels.every(n=>Number.isInteger(n)&&n>=0&&n<=100))
  [caminMix.master,caminMix.fx,caminMix.music]=levels;
 if(new URLSearchParams(location.search).get('replaySound')==='1')window.addEventListener('pointerdown',()=>setGameSound(true),{once:true,capture:true});
 try{game.entry()}catch(error){console.error('No se pudo iniciar el minijuego',game.id,error);endMinigameReplay('quit')}
 return true;
}
