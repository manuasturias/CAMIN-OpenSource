// Minijuego 14 · De sol a luna. Eight non-destructive image slices of the supplied page.
const poem14Image='versos.svg?v=la-uz-1',poem14Width=1355;
const poem14Cuts=[0,430,570,760,950,1168,1360,1515,2048];
const poem14Names=["Al alba salimos del puerto,", "la bruma dormía en el mar.", "Al mediodía, en el prado,", "partimos un trozo de pan.", "La tarde pintó los tejados,", "la luna encendió el hayal.", "De noche contamos los pasos", "que aún nos quedaban por dar."];

let poem14=null,poem14Drag=null,poem14Resize=null;
scenarios.poem14Intro={title:'Miyares · El poema, instrucciones',time:'16:00',gameDate:'2026-07-11',validate:s=>Number.isFinite(s.savedAt)&&s.keyPieces===5&&Number.isInteger(s.introStep)&&s.introStep>=0&&s.introStep<3,resume:s=>showPoemFourteenIntro(s.introStep)};
scenarios.poem14={title:'Miyares · El poema',time:'16:00',gameDate:'2026-07-11',validate:s=>Number.isFinite(s.savedAt)&&s.keyPieces===5&&Array.isArray(s.placed)&&s.placed.length===8&&s.placed.every(v=>typeof v==='boolean'),resume:startPoemFourteen};
scenarios.poem14Victory={title:'Miyares · Poema reconstruido',time:'16:20',gameDate:'2026-07-11',validate:s=>Number.isFinite(s.savedAt)&&s.keyPieces===5,resume:showPoemFourteenVictory};
function showPoemFourteenIntro(step=0){globalThis.musicCue?.('poem');
 miyaresProgress={...miyaresProgress,time:'16:00'};
 const text=['Debes arrastrar las frases hasta colocarlas en el orden correcto.','No te preocupes, tienes todo el tiempo del mundo, la poesía se aprecia sin prisas.','Fíjate en cómo cambia la luz a lo largo del día.'][step];
 specialScene('Vítor',text,time=>drawMiyaresPicnicPortrait(time,3),[['ARREGLAR LIBRO',()=>step<2?showPoemFourteenIntro(step+1):startPoemFourteen()]],true,'anayo-portrait',180);
 app.querySelector('.speech').dataset.speaker='3';
}
function startPoemFourteen(save){
 if(poem14Resize)poem14Resize.disconnect();
 const safePile=Array.isArray(save?.pile)&&save.pile.length===8&&new Set(save.pile.map(p=>p.id)).size===8&&save.pile.every(p=>Number.isInteger(p.id)&&p.id>=0&&p.id<8&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&Number.isFinite(p.angle))?save.pile.map(p=>({...p,y:save.pileNormalized?p.y:Math.max(0,Math.min(1,p.y/350))})):null;
 poem14={placed:save?.placed?.slice()??Array(8).fill(false),pile:safePile??[5,2,7,0,4,1,6,3].map((id,i)=>({id,x:.04+(i%3)*.035,y:.035+i*.115,angle:(i%2?1:-1)*(1+i%3)})),selected:null,z:20};poem14Drag=null;
 if(poem14.placed.every(Boolean)){showPoemFourteenVictory();return}
 screen='poem14';app.dataset.screen=screen;
 app.innerHTML='<section class="poem-game"><header class="poem-toolbar"><h2>De sol a luna</h2>'+exitButton()+'</header><div class="poem-stage"><div class="poem-work"><div class="poem-page" aria-label="Página del poema con ocho huecos"></div></div></div><p class="poem-feedback" aria-live="polite"></p></section>';
 const work=app.querySelector('.poem-work'),page=app.querySelector('.poem-page');
 for(let id=0;id<8;id++){
  const slot=document.createElement('div');slot.className='poem-slot';slot.dataset.slot=id;slot.tabIndex=0;slot.setAttribute('role','button');slot.setAttribute('aria-label','Hueco '+(id+1));slot.onclick=()=>{if(poem14.selected!==null)dropPoemFourteen(poem14.selected,id)};slot.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();slot.click()}};page.append(slot);
  const piece=document.createElement('div');piece.className='poem-strip';piece.dataset.piece=id;piece.tabIndex=0;piece.setAttribute('role','button');piece.setAttribute('aria-label','Tira: '+poem14Names[id]);
  const img=document.createElement('img');img.src=poem14Image;img.alt='';img.draggable=false;piece.append(img);work.append(piece);
  piece.onpointerdown=e=>beginPoemFourteenDrag(e,id);piece.onpointermove=movePoemFourteenDrag;piece.onpointerup=endPoemFourteenDrag;piece.onpointercancel=piece.onlostpointercapture=e=>{if(poem14Drag?.pointerId===e.pointerId)cancelPoemFourteenDrag()};
  piece.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectPoemFourteen(id)}if(e.key==='Escape'){poem14.selected=null;layoutPoemFourteen()}};
 }
 app.querySelector('.leave').onclick=()=>{cancelPoemFourteenDrag();confirmExit()};
 poem14Resize=new ResizeObserver(()=>{if(screen==='poem14'&&!poem14Drag)layoutPoemFourteen()});poem14Resize.observe(app.querySelector('.poem-stage'));layoutPoemFourteen();
}
function poemFourteenGeometry(){
 const stage=app.querySelector('.poem-stage'),width=stage.clientWidth,pw=Math.min(460,width*.9,Math.max(120,stage.clientHeight-36)*poem14Width/2048),left=(width-pw)/2,top=18,height=pw*2048/poem14Width;
 return {stage,pw,left,top,height,pileTop:top};
}
function layoutPoemFourteen(){
 if(screen!=='poem14')return;
 const g=poemFourteenGeometry(),page=app.querySelector('.poem-page');page.style.cssText='left:'+g.left+'px;top:'+g.top+'px;width:'+g.pw+'px;height:'+g.height+'px';
 app.querySelector('.poem-work').style.height=(g.top+g.height+12)+'px';
 for(let id=0;id<8;id++){
  const start=poem14Cuts[id],h=(poem14Cuts[id+1]-start)/poem14Width*g.pw,slot=app.querySelector('[data-slot="'+id+'"]'),piece=app.querySelector('[data-piece="'+id+'"]'),pile=poem14.pile.find(p=>p.id===id);
  slot.style.top=start/2048*100+'%';slot.style.height=(poem14Cuts[id+1]-start)/2048*100+'%';slot.setAttribute('aria-label','Hueco '+(id+1)+(poem14.placed[id]?', completado':''));
  piece.style.width=g.pw+'px';piece.style.height=h+'px';piece.firstElementChild.style.top=-start/poem14Width*g.pw+'px';
  piece.classList.toggle('placed',poem14.placed[id]);piece.classList.toggle('selected',poem14.selected===id);piece.setAttribute('aria-disabled',String(poem14.placed[id]));
  if(poem14Drag?.id===id)continue;
  piece.style.left=(poem14.placed[id]?g.left:Math.max(4,Math.min(g.stage.clientWidth-g.pw-4,g.left+pile.x*g.pw-18)))+'px';piece.style.top=(poem14.placed[id]?g.top+start/poem14Width*g.pw:g.pileTop+Math.max(0,Math.min(1,pile.y))*(g.height-h-12))+'px';piece.style.transform=poem14.placed[id]?'none':'rotate('+pile.angle+'deg)';piece.style.zIndex=poem14.placed[id]?'2':String(10+poem14.pile.indexOf(pile));
 }
}
function selectPoemFourteen(id){
 if(poem14.placed[id])return;poem14.selected=id;layoutPoemFourteen();app.querySelector('[data-piece="'+id+'"]').style.zIndex=++poem14.z;app.querySelector('.poem-stage').scrollTo({top:0,behavior:'smooth'});
}
function poemStagePoint(e){
 // Pointer coordinates are in viewport pixels, while the strips live in the scaled game frame.
 const stage=app.querySelector('.poem-stage'),r=stage.getBoundingClientRect();
 return {x:(e.clientX-r.left)*stage.clientWidth/r.width+stage.scrollLeft,
         y:(e.clientY-r.top)*stage.clientHeight/r.height+stage.scrollTop};
}
function beginPoemFourteenDrag(e,id){
 if(poem14.placed[id]||poem14Drag)return;
 e.preventDefault();app.querySelector('.poem-feedback').textContent='';
 const piece=e.currentTarget,p=poemStagePoint(e);
 // Use the unrotated layout origin, not the bounding box of the tilted paper.
 poem14.selected=id;poem14Drag={id,pointerId:e.pointerId,dx:p.x-parseFloat(piece.style.left),dy:p.y-parseFloat(piece.style.top),startX:p.x,startY:p.y,moved:false};
 piece.setPointerCapture(e.pointerId);piece.classList.add('dragging');piece.style.transform='none';piece.style.zIndex='1000';
}
function movePoemFourteenDrag(e){
 const drag=poem14Drag;if(!drag||e.pointerId!==drag.pointerId)return;
 const p=poemStagePoint(e),g=poemFourteenGeometry(),piece=app.querySelector('[data-piece="'+drag.id+'"]');
 if(Math.hypot(p.x-drag.startX,p.y-drag.startY)>5)drag.moved=true;
 // The entire page fits the stage. Keep the strip in reach without scrolling the board.
 piece.style.left=Math.max(0,Math.min(g.stage.clientWidth-g.pw,p.x-drag.dx))+'px';
 piece.style.top=Math.max(0,Math.min(g.stage.clientHeight-piece.offsetHeight,p.y-drag.dy))+'px';
}
function endPoemFourteenDrag(e){
 const drag=poem14Drag;if(!drag||drag.pointerId!==e.pointerId)return;
 if(Number.isFinite(e.clientX)&&Number.isFinite(e.clientY))movePoemFourteenDrag(e);
 const g=poemFourteenGeometry(),piece=app.querySelector('[data-piece="'+drag.id+'"]');piece.classList.remove('dragging');poem14Drag=null;
 const left=parseFloat(piece.style.left),top=parseFloat(piece.style.top),pos=poem14.pile.find(p=>p.id===drag.id);
 const targetTop=g.top+poem14Cuts[drag.id]/poem14Width*g.pw,tolerance=Math.min(20,Math.max(10,piece.offsetHeight*.35));
 if(Math.abs(top-targetTop)<=tolerance&&Math.abs(left-g.left)<=24){dropPoemFourteen(drag.id,drag.id);return}
 if(!drag.moved){selectPoemFourteen(drag.id);return}
 poem14.selected=null;
 pos.x=(left-g.left+18)/g.pw;pos.y=Math.max(0,Math.min(1,(top-g.pileTop)/(g.height-piece.offsetHeight-12)));pos.angle=0;
 // Keep a freely moved strip where it was released, above the other loose strips.
 poem14.pile=poem14.pile.filter(p=>p.id!==drag.id);poem14.pile.push(pos);
 layoutPoemFourteen();
}
function cancelPoemFourteenDrag(){
 if(!poem14Drag)return;const id=poem14Drag.id;poem14Drag=null;app.querySelector('[data-piece="'+id+'"]').classList.remove('dragging');layoutPoemFourteen();
}
function dropPoemFourteen(id,slot){
 if(poem14.placed[id])return false;
 if(id!==slot)return false;
 poem14.placed[id]=true;poem14.selected=null;playEffect('success');app.querySelector('.poem-feedback').textContent='';layoutPoemFourteen();
 if(poem14.placed.every(Boolean)){
  miyaresProgress={...miyaresProgress,time:'16:20'};
  const completedRun=poem14,page=app.querySelector('.poem-page');
  app.querySelector('.poem-game').classList.add('poem-complete');
  const whole=document.createElement('img');whole.src=poem14Image;whole.alt='De sol a luna, versos de ejemplo';whole.className='poem-complete-image';page.append(whole);
  app.querySelector('.poem-stage').scrollTop=0;
  setTimeout(()=>{if(screen==='poem14'&&poem14===completedRun&&poem14.placed.every(Boolean))showPoemFourteenVictory()},5000);
 }return true;
}
function savePoemFourteen(victory=false){
 victory=victory||poem14?.placed.every(Boolean);
 const save=victory?{scenario:'poem14Victory'}:{scenario:'poem14',placed:poem14.placed.slice(),pileNormalized:true,pile:poem14.pile.map(p=>({...p}))};
 try{localStorage.setItem(saveKey,JSON.stringify([{...save,time:victory?'16:20':'16:00',gameDate:'2026-07-11',keyPieces:5,savedAt:Date.now()},...readSavedGames()]));const feedback=app.querySelector('.save-feedback')??app.querySelector('.poem-feedback');feedback.textContent='Partida guardada.'}catch(error){(app.querySelector('.save-feedback')??app.querySelector('.poem-feedback')).textContent=saveFailureMessage(error)}
}
function drawPoemFourteenVictory(time){
 drawMiyaresPicnicBackground(time);ctx.save();ctx.translate(100,33-Math.abs(Math.sin(time/190))*5);ctx.rotate(Math.sin(time/270)*.045);ctx.scale(3.2,3.2);
 drawBrecenaPortraitLegs(3);drawPortraitBody(3,time,{hands:{1:[11,21],'-1':[-9,24]},gripSides:[1]});drawFace(3,0,people[3].skin,true,false,false,.6);
 rect(8,9,10,15,'#543748');line([[8,9],[8,24]],'#bc985e',.8);avLabel("L'IMPERIU",13,13,'#e7d29d',1.25);avLabel('DE LES',13,16,'#e7d29d',1.2);avLabel('LLOMBES',13,19,'#e7d29d',1.25);drawHand(11,21,people[3].skin,-1,true);ctx.restore();drawHuntConfetti(time);
}
function showPoemFourteenVictory(){globalThis.musicCue?.('poem');
 if(typeof completeMinigame==='function'&&completeMinigame('poem'))return;
 miyaresProgress={...miyaresProgress,time:'16:20'};
 if(poem14Resize){poem14Resize.disconnect();poem14Resize=null}poem14Drag=null;
 specialScene('Vítor','¡Genial! Ahora el libro quedó como nuevo.',drawPoemFourteenVictory,[['A CAMINAR',()=>startLlamesWalk()],['GUARDAR',()=>savePoemFourteen(true)]],true,'anayo-portrait',180);
}
scenarios.toLlames={title:'Camino a Llames de Parres',time:'16:40',gameDate:'2026-07-11',validate:s=>Number.isFinite(s.savedAt)&&s.keyPieces===5,resume:startLlamesWalk};
scenarios.llamesPosada={title:'Llames de Parres · La Posada de la Venta',time:'16:40',gameDate:'2026-07-11',validate:s=>Number.isFinite(s.savedAt)&&s.keyPieces===5,resume:showLlamesPosadaEntrance};
function startLlamesWalk(){globalThis.musicCue?.('llamesWalk');
 miyaresProgress={...miyaresProgress,time:'16:40'};
 specialScene('Pilo','Toy reventao, mañana cojo el bus en Cangas de Onís.',drawLlamesWalk,[['IR A LA POSADA',showLlamesPosadaEntrance],['GUARDAR',()=>saveLlamesCheckpoint('toLlames')]],true,'miyares-walk',235);
 app.querySelector('.speech').dataset.speaker='4';const controls=app.querySelector('.story-buttons');controls.hidden=true;
 sceneCue={delay:4000,action:()=>{
  app.querySelector('.story-copy>p').hidden=true;app.querySelector('.story-copy>h2').hidden=true;
  sceneCue={delay:10000,action:()=>{controls.hidden=false;sceneDraw(10000)}};
 }};
}
function drawLlamesWalk(time){
 const t=Math.min(8000,time),box=ctx.canvas.getBoundingClientRect(),height=Math.max(180,200*box.height/box.width),top=Math.max(0,height-225);
 if(ctx.canvas.height!==Math.round(height*density))ctx.canvas.height=Math.round(height*density);ctx.setTransform(density,0,0,density,0,0);ctx.imageSmoothingEnabled=false;
 rect(0,0,200,height,'#91c3d7');rect(0,0,200,height*.25,'#79b3d3');ctx.beginPath();ctx.arc(32,26,13,0,Math.PI*2);ctx.fillStyle='#ffdc87';ctx.fill();
 for(const [x,y,w] of [[85,19,45],[166,62,47],[18,87,39]])anayoCloud(x-t*.0006,y,w);
 poly([[0,top+95],[28,top+61],[69,top+105],[116,top+49],[163,top+100],[200,top+67],[200,height],[0,height]],'#6b9595');
 poly([[0,top+116],[54,top+89],[97,top+124],[151,top+81],[200,top+119],[200,height],[0,height]],'#849c62');
 const camera=t*.023,steep=Math.max(0,Math.min(1,(t-4500)/2500)),ground=x=>top+177+Math.sin((x+camera)/43)*8-steep*(x-70)*.55;
 const points=Array.from({length:44},(_,i)=>[i*5,ground(i*5)]);poly([...points,[215,height],[0,height]],'#66874e');line(points,'#c7af84',11);
 for(let i=-1;i<12;i++){const x=((i*23-camera*.7)%250+250)%250-25;tree(x,ground(x)-13,true,.85+seed(i+881)*.35);if(i%2===0)tree(x-9,ground(x)-31,true,.7)}
 if(time>=8000){const y=Math.min(...[34,63,92,121,150].map(ground))-79;drawTransitionTownSign('LLAMES DE PARRES',95,y,101,43)}
 for(const [i,id] of [2,1,3,4,0].entries()){const x=34+i*29;drawAmandiHiker(id,x,ground(x),.76,1,time>=8000?0:t,id===4&&time<4000?[.4,1,.6,0][Math.floor(t/110)%4]:0)}

}
function showLlamesPosadaEntrance(){globalThis.musicCue?.('llames');showLlamesIntro(0)}

function saveLlamesCheckpoint(scenario){
 try{localStorage.setItem(saveKey,JSON.stringify([{scenario,time:'16:40',gameDate:'2026-07-11',keyPieces:5,savedAt:Date.now()},...readSavedGames()]));app.querySelector('.save-feedback').textContent='Partida guardada.'}catch(error){app.querySelector('.save-feedback').textContent=saveFailureMessage(error)}
}
