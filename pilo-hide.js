// Minijuego 16 · Pilo explores the existing ten Llames screens and hides in five places.
let hide16=null;
const hide16Places=[
 ['Detrás del Volvo','Tras el muro de la iglesia'],
 ['Detrás de los contenedores','Junto al garaje'],
 ['Detrás de la fuente','Tras el banco de piedra'],
 ['Bajo la mesa de la terraza','Detrás de las sillas rojas'],
 ['Detrás del árbol','Junto al portal de la Posada'],
 ['Bajo la mesa del tendejón','Detrás de la piedra de molino'],
 ['Tras el muro de la casa','Detrás del montón de leña'],
 ['Tras el seto del prao','Detrás de la paca de hierba'],
 ['Detrás del árbol de la cuesta','Tras el cartel de La Pesa'],
 ['Debajo del banco del mirador','Tras la barandilla']
];
function validHide16(s){return s&&Array.isArray(s.visited)&&s.visited.length<=30&&s.visited.every(k=>/^(-1|[0-8]):[0-2]$/.test(k))&&Number.isInteger(s.zone)&&s.zone>=-1&&s.zone<=9&&(s.zone<9||new Set(s.visited).size>=5)&&Number.isFinite(s.x)&&s.x>=0&&s.x<=200&&Number.isFinite(s.y)&&s.y>=132&&s.y<=172}
function hide16Snapshot(){return {visited:[...hide16.visited],zone:llames.zone,x:llames.x,y:llames.y,dir:llames.dir,callCount:hide16.callCount,caveInside:hide16.caveInside===true}}
function showHide16Intro(step=0){globalThis.musicCue?.('hide');
 setLlamesChapter('hideIntro',step);llames.night=false;
 specialScene('Pilo',step?'Yo ya no puedo más, voy a buscar un sitio donde esconderme y poder ver el Tik Tak a gusto, que tengo un mono que flipas.':'Madre mía, acabo de despertar y ya está Mariño buscándome pa entrevistarme pal dichoso documental.',t=>{drawPiloBed(0);rect(0,0,200,180,'rgba(249,231,173,.14)')},[[step?'ESCÓNDETE DE MARIÑO':'ESTOY HARTO',()=>step?startHide16():showHide16Intro(1)]],true,'anayo-portrait',180);
}
function startHide16(save){
 const restored=validHide16(save)?save:null;hide16={visited:[...new Set(restored?.visited??[])],hidden:false,passing:null,called:false,caveInside:restored?.caveInside===true,caveEntering:null,callCount:restored?.callCount??restored?.visited?.length??0};
 setLlamesChapter('hideGame');startLlames({...llames,phase:3,room:'outside',hideMode:true,hideCount:hide16.visited.length,night:false,zone:restored?.zone??3,x:restored?.x??110,y:restored?.y??157,dir:restored?.dir??1});
}
const hide16Mount=mountLlames;
mountLlames=function(){
 hide16Mount();if(!llames.hideMode)return;app.querySelector('.map').classList.add('hide-game');const save=app.querySelector('.save-game');if(save)save.hidden=true;app.querySelector('canvas').setAttribute('aria-label','El escondite: Pilo explora Llames');
 const status=document.createElement('span');status.className='hide-counter';status.setAttribute('role','status');app.querySelector('.map').append(status);
 const button=document.createElement('button');button.className='gold big hide-cave';button.textContent='¡CONSEGUIDO!';button.onclick=showHide16Reward;app.querySelector('.gamepanel').append(button);refreshHide16();
};
function refreshHide16(){
 if(!llames.hideMode)return;const s=app.querySelector('.hide-counter');if(s)s.textContent='Escondites: '+hide16.visited.length+' / 5';const b=app.querySelector('.hide-cave');if(b)b.hidden=llames.zone!==9||!hide16.caveInside||!!llamesTarget||hide16.visited.length<5;
}
const hide16BaseSpots=llamesSpots;
llamesSpots=function(zone=llames.zone,now=gameNow()){
 if(!llames.hideMode)return hide16BaseSpots(zone,now);
 if(zone===9)return [{id:'batCave',name:'Cueva con murciélagos',kind:'object',x:105,y:145,height:70}];
 return hide16Places[zone+1].map((name,i)=>({id:'hide:'+zone+':'+i,name,kind:'object',x:[52,150][i],y:151,height:39}));
};
const hide16BaseInteract=interactLlames;
interactLlames=function(spot,verb){
 if(!llames.hideMode){hide16BaseInteract(spot,verb);return}
 if(llamesTarget||llamesChoices||hide16.hidden)return;
 if(spot.id==='batCave'){
  if(verb==='Examinar'){llamesSay('Pilo: Una cueva con murciélagos. Aquí Mariño no va a encontrarme.');return}
  if(hide16.caveInside)return;
  hide16.caveEntering={start:gameNow(),x:llames.x,y:llames.y,duration:Math.max(300,Math.hypot(llames.x-105,llames.y-136)/.115)};llamesChoices=[];llamesSelected=null;llamesSay('',[]);return;
 }
 const key=spot.id.slice(5);
 if(verb==='Examinar'){llamesSay('Pilo: '+spot.name+'. Ahí puedo esconderme mientras pasa Mariño.');return}
 // Anchor the search to the visible screen, not to the hiding place near an edge.
 const camera=Math.max(-200,Math.min(llamesMaxZone()*200,llames.zone*200+llames.x-100));
 hide16.hidden=true;hide16.called=false;hide16.passing={start:gameNow(),duration:4800,left:camera-24,right:camera+224,key,line:hide16DocumentaryLine(hide16.callCount++),x:llames.zone*200+spot.x,zone:llames.zone};llamesChoices=[];llamesSelected=null;llamesSay('',[]);
};
const hide16BaseTick=tickLlames;
tickLlames=function(now,elapsed){
 if(llames.hideMode&&hide16?.caveInside&&llamesTarget)hide16.caveInside=false;
 hide16BaseTick(now,elapsed);if(!llames.hideMode||screen!=='llames')return;
 if(hide16.caveEntering){const entry=hide16.caveEntering,t=Math.min(1,Math.max(0,(now-entry.start)/entry.duration));llames.x=entry.x+(105-entry.x)*t;llames.y=entry.y+(136-entry.y)*t;if(t===1){hide16.caveEntering=null;hide16.caveInside=true;llamesChoices=null;llamesSay('');playEffect('success');refreshLlames()}}
 if(hide16.passing){const age=now-hide16.passing.start;if(age>1300&&!hide16.called){hide16.called=true;renderDialogue('Mariño: '+hide16.passing.line)}
  if(age>=hide16.passing.duration){const key=hide16.passing.key;if(!hide16.visited.includes(key))hide16.visited.push(key);hide16.hidden=false;hide16.passing=null;llames.hideCount=hide16.visited.length;llamesChoices=null;llamesSay(hide16.visited.length>=5?'Pilo: Ya lo despisté cinco veces. Se ve una senda nueva a la derecha del mirador.':'Pilo: No me vio. Voy a buscar otro escondite.');refreshLlames()}
 }
 refreshHide16();
};
const hide16BaseSave=saveLlames;
saveLlames=function(){if(llames.hideMode){if(!hide16.hidden&&!llamesTarget)saveLlamesChapter();return}hide16BaseSave()};
function hide16SearchPosition(pass,now){
 const age=Math.max(0,Math.min(1,(now-pass.start)/pass.duration));
 // Enter from the left, leave at the right, then return from the right.
 const dir=age<.5?1:-1,t=age<.5?age*2:(1-age)*2;
 return {x:pass.left+(pass.right-pass.left)*t,dir};
}
const hide16BaseGroup=drawLlamesWalkGroup;
drawLlamesWalkGroup=function(now){
 if(!llames.hideMode){hide16BaseGroup(now);return}
 // Mariño walks across the entire visible scene in both directions.
 const pass=hide16.passing,search=pass?hide16SearchPosition(pass,now):{x:400+100+Math.sin(now/1900)*57,dir:Math.cos(now/1900)>0?1:-1};
 figure(0,search.x,158,.87,search.dir,false,Math.sin(now/110)*1.5,{plain:true,noPack:true});
 if(llames.zone===9&&hide16.caveInside){ctx.save();ctx.translate(1800,0);llamesConfetti(now);ctx.restore()}
};
const hide16BaseZone=drawLlamesZone;
drawLlamesZone=function(zone,now,top,bottom){
 if(zone===9){drawHide16Cave(now,top,bottom);return}
 hide16BaseZone(zone,now,top,bottom);
 if(!llames.hideMode)return;
 for(const x of [52,150]){
  const peek=hide16.hidden&&hide16.passing?.zone===zone&&Math.abs(hide16.passing.x-zone*200-x)<1;
  if(peek){const coverTop=zone===2||zone===4?134:(zone+[52,150].indexOf(x))%3===0?131:(zone+[52,150].indexOf(x))%3===1?132:126;ctx.save();ctx.translate(x,coverTop-8);ctx.scale(.95,.95);drawFace(4,0,people[4].skin,false,true);const look=Math.sin(now/520)*.75;for(const eye of [-2.35,2.65]){rect(eye-1,5.55,2.2,1.3,'#fff0d5');rect(eye+look-.3,5.55,.7,1.3,'#252933')}ctx.restore()}
  drawHide16Cover(zone,x,151);
 }
 if(zone===4){for(const [i,id] of [1,2,3].entries())drawLlamesSeated(id,68+i*32,136,1,now)}
};
function drawHide16Cover(zone,x,y){
 const index=[52,150].indexOf(x);
 if(zone===2||zone===4){rect(x-13,y-17,26,3,'#997950');for(const d of [-1,1])line([[x+d*9,y-14],[x+d*10,y+3]],'#68523b',1.5)}
 else if((zone+index)%3===0){llamesStone(x-14,y-20,28,21)}
 else if((zone+index)%3===1){rect(x-13,y-19,26,20,'#766044');for(let i=0;i<5;i++)line([[x-12+i*5,y-18],[x-12+i*5,y]],'#ad8858',.8)}
 else{for(const [dx,dy,r] of [[-8,-9,10],[4,-15,11],[11,-6,9]]){ctx.beginPath();ctx.arc(x+dx,y+dy,r,0,Math.PI*2);ctx.fillStyle='#496d45';ctx.fill()}}
}
function drawHide16Cave(now,top,bottom){
 poly([[7,142],[24,91],[59,63],[89,57],[130,63],[174,90],[196,144]],'#6b746c');poly([[39,144],[49,111],[64,84],[100,72],[138,91],[159,144]],'#24313b');poly([[56,144],[70,111],[103,91],[132,115],[143,144]],'#101b28');
 line([[0,llamesRoadY(1800)],[30,llamesRoadY(1830)],[65,143],[109,145]],'#c3b397',19);
 for(let i=0;i<11;i++){const x=76+Math.sin(now/600+i*3)*38,y=91+i%4*10+Math.cos(now/500+i)*6,w=3+Math.sin(now/85+i)*2;poly([[x-6,y+2],[x-w,y-3],[x,y],[x+w,y-3],[x+6,y+2],[x,y+1]],'#7c8085')}
}
function showHide16Reward(restored=false){globalThis.musicCue?.('hide');
 if(restored!==true&&(!llames.hideMode||llames.zone!==9||!hide16.caveInside||hide16.visited.length<5))return;
 if(typeof completeMinigame==='function'&&completeMinigame('hide'))return;
 llames.hideMode=false;setLlamesChapter('hideReward');
 specialScene('Pilo','Por ahora estoy a salvo del pesado de Mariño, pero no sé si aguantaré mucho más, ahora vamos a intentar desayunar.',t=>{drawHide16Cave(t,0,0);ctx.save();ctx.translate(100,25);ctx.scale(3.9,3.9);drawPortraitBody(4,t,{hands:{1:[7,25],'-1':[-7,25]}});drawFace(4,0,people[4].skin,true);ctx.restore();llamesConfetti(t)},[['A DESAYUNAR',()=>showLlamesBreakfast(1)],['GUARDAR',saveLlamesChapter]],true,'anayo-portrait',180);
}
const llamesBreakfastLines=[
 'Pilo: Vítor, te veo mal, lo mejor será que cojamos el bus en Cangas de Onís.',
 'Vítor: Toy perfectamente, Pilo, no me uses de excusa.',
 'Mariño: Aquí nadie va a coger ningún autobús, que me fastidiais el documental.'
];
function showLlamesBreakfast(step=1){
 step=Number.isInteger(step)&&step>=1&&step<=3?step:1;
 // Breakfast remains on the village screen. Only the lower dialogue changes.
 setLlamesChapter('breakfast',step);llames.hideMode=false;llames.night=false;llames.zone=4;
 screen='llames-breakfast';app.dataset.screen=screen;
 app.innerHTML='<div class="map av-map anayo-map llames-map">'+canvas(200,180,'Los cinco amigos desayunan bajo el tendejón')+'<div class="map-tools">'+saveButton('save-breakfast')+exitButton()+'</div>'+'</div><div class="gamepanel"><p class="dialogue" aria-live="polite"></p><div class="choices"></div><button class="gold big breakfast-next">'+(step<3?'HABLAR':'A CAMINAR')+'</button><p class="save-feedback" role="status"></p></div>';
 prepareCanvas();renderDialogue(step?llamesBreakfastLines[step-1]:'');
 app.querySelector('.breakfast-next').onclick=()=>step<3?showLlamesBreakfast(step+1):showPiloQuizIntro(0);
 app.querySelector('.save-breakfast').onclick=saveLlamesChapter;app.querySelector('.leave').onclick=confirmExit;drawLlamesBreakfast(gameNow());window.scrollTo(0,0);
}
function drawLlamesBreakfast(t){
 const box=ctx.canvas.getBoundingClientRect();if(!box.width||!box.height)return;const {height,yScale,top,bottom}=anayoViewport(box);if(ctx.canvas.height!==Math.round(height*density))ctx.canvas.height=Math.round(height*density);
 ctx.setTransform(density,0,0,density,0,0);ctx.save();ctx.scale(1,yScale);ctx.translate(0,top);
 drawLlamesPanorama(t,top,bottom,800);drawLlamesTendejon(t);for(const [i,id] of [4,1,0,2,3].entries())drawLlamesSeated(id,34+i*33,137,i<3?1:-1,t);
 rect(22,129,160,4,'#aa8c57');for(let i=0;i<5;i++){ctx.beginPath();ctx.ellipse(34+i*33,127,7,2,0,0,Math.PI*2);ctx.fillStyle='#ddd8bd';ctx.fill();rect(43+i*33,122,3,6,'#d7e0cf')}ctx.restore();
}
// Show the morning time on ordinary Llames saves without changing older chapters.
const llamesNightClock=llamesClock;
llamesClock=function(s){return s.hideMode||s.chapterDone?'7:47':llamesNightClock(s)};

const hide16BaseHint=llamesHint;
llamesHint=function(){if(llames.hideMode)return hide16.visited.length<5?'Examina y usa ACTUAR en los escondites. Hay dos por pantalla; ocúltate en cinco sitios distintos.':'Ya puedes seguir a la derecha del mirador, hasta la cueva con murciélagos.';return hide16BaseHint()};

const hide16DocumentaryCalls=[
 '¡Pilo! Me falta una toma de tu torso desnudo, que hay muy pocas…',
 '¡Sal un momentín! Necesito grabar tu lado bueno para el documental.',
 '¿Dónde estás? Nos falta repetir la escena en la que finges que no estás cansado.',
 '¡Pilo! La cámara pregunta por ti, y todavía no sabe lo que cuesta encontrarte.',
 'Ven, ho, que esta entrevista sólo dura tres cuartos de hora.',
 'Necesito un primer plano tuyo mirando al horizonte con cara de tener hambre.',
 '¡No te escondas! Nos falta la toma del caminante que no coge el autobús.',
 'Pilo, repite lo de Cangas mirando a cámara. La primera quedó desenfocada.',
 '¡Una declaración para el documental! Puedes hablar de costillas si quieres.',
 'Me falta un plano recurso de tus gemelos. De los de las piernas, Pilo.',
 '¡Pilo! Sal de donde estés, que con este silencio no puedo montar la película.',
 'Necesito que camines otra vez por aquí. Estaba grabando la tapa del objetivo.',
 '¡Vuelve al encuadre! El documental se me está quedando sin protagonista.',
 '¿Te escondiste? Pues eso nos viene de lujo para el tráiler.',
 'Pilo, necesito otra toma del bostezo. Esta vez con más sentimiento.',
 '¡La luz está perfecta! Sólo me falta que aparezcas tú.',
 'Ven a explicar tu poema mirando a cámara, que quiero subtitularlo en verde.',
 '¡Pilo! Me faltan los créditos, y tú todavía no firmaste como actor principal.',
 'Necesito que repitas el desayuno. La tostada te tapaba la cara.',
 '¡Pilo! El making of ya dura más que el documental.'
];
function hide16DocumentaryLine(index){return hide16DocumentaryCalls[index]??'¡Toma '+(index+1)+' del documental! Pilo, vuelve al encuadre, que seguimos rodando.'}
// Rocks straddle the screen boundary; the meadow and path continue into the cave.
const hide16BaseVegetation=drawLlamesVegetation;
drawLlamesVegetation=function(zone){hide16BaseVegetation(zone);if(llames.hideMode&&llames.hideCount>=5&&zone===8){for(const [x,y,w] of [[185,148,11],[201,151,9],[216,146,7]])poly([[x-w,y],[x-w*.6,y-8],[x+w*.5,y-10],[x+w,y-2]],'#7a8171')}};
