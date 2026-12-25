// Puente Vieyo · camera timing challenge and the riverside walk to Cangas.
let river18={part:'puenteWalk',step:0,answers:[],elapsed:0},river18Last=0;
const river18Names={puenteWalk:'Camino a Villanueva',intro:'Villanueva · El documental',instructions:'Vídeo en el río · Instrucciones',game:'Vídeo en el río',reward:'Vídeo en el río superado',cangasWalk:'Camino a Cangas de Onís',cangas:'Cangas de Onís · A comer'};
scenarios.river18={title:s=>river18Names[s.part],time:s=>s.part==='puenteWalk'?'10:00':['cangasWalk','cangas'].includes(s.part)?'12:30':'12:00',gameDate:'2026-07-12',validate:s=>Number.isFinite(s.savedAt)&&[5,6].includes(s.keyPieces)&&Object.hasOwn(river18Names,s.part)&&Array.isArray(s.answers)&&s.answers.length<=8&&s.answers.every(x=>typeof x==='boolean')&&Number.isFinite(s.elapsed)&&s.elapsed>=0&&Number.isInteger(s.step)&&s.step>=0&&s.step<=3,resume:resumeRiver18};
function saveRiver18(){
 const save={scenario:'river18',...river18,base:llames?{...llames,hideMode:false}:null,keyPieces:llames?.keyPieces??5,gameDate:'2026-07-12',savedAt:Date.now()};
 try{localStorage.setItem(saveKey,JSON.stringify([save,...readSavedGames()]));const f=app.querySelector('.save-feedback');if(f)f.textContent='Partida guardada.'}catch(e){const f=app.querySelector('.save-feedback');if(f)f.textContent=saveFailureMessage(e)}
}
function resumeRiver18(s){if(s.base)llames={...s.base};river18={part:s.part,step:s.step,answers:[...s.answers],elapsed:s.elapsed};({puenteWalk:()=>showRiverWalk(false,s.elapsed),intro:()=>showRiver18Intro(s.step),instructions:showRiver18Instructions,game:()=>mountRiver18(true),reward:showRiver18Reward,cangasWalk:()=>showRiverWalk(true,s.elapsed),cangas:showCangasArrival})[s.part]()}
function startPuenteWalk(){river18={part:'puenteWalk',step:0,answers:[],elapsed:0};showRiverWalk(false)}
function river18Buttons(){app.querySelector('.leave').onclick=confirmExit;const b=app.querySelector('.save-river');if(b)b.onclick=saveRiver18}
function showRiverWalk(cangas=false,offset=0){globalThis.musicCue?.(cangas?'cangas':'bridge');
 river18.part=cangas?'cangasWalk':'puenteWalk';river18.elapsed=offset;const duration=7000;
 const words=cangas?'Al final no cojo el bus. Con lo que cuesta el billete, prefiero invertir en un helado y seguir quejándome gratis.':'Caminantes del camino, vamos recorriendo sendas…';
 specialScene('',words,t=>{river18.elapsed=Math.min(duration,t+offset);drawRiverWalk(t+offset,cangas)},[[cangas?'A COMER':'A DESCANSAR',cangas?showCangasIntro:()=>showRiver18Intro(0)],['GUARDAR',saveRiver18]],false,'miyares-walk',235);
 const b=app.querySelector('.story-buttons');b.hidden=offset<duration;
 const copy=app.querySelector('.story-copy>p');copy.hidden=offset>=duration;
 const finish=()=>{copy.hidden=true;b.hidden=false;sceneDraw(duration-offset)};
 sceneCue={delay:Math.max(0,duration-offset),action:finish};
}
function drawRiver18Hiker(id,x,y,scale,dir,t,mouth){
 const swing=t?Math.sin(t/115+id):0;figure(id,x,y,scale,dir,false,swing*1.5,{plain:true,amandiPack:true,mouth});
 for(const side of id===3?[-1,1]:[dir]){const xx=x+side*8*scale,yy=y-32*scale,metal=id===0||id===3;line([[xx+side*swing,yy],[xx,y]],metal?'#9eb6bd':'#967747',1.8*scale);if(id===2)line([[xx-3*scale,yy+4*scale],[xx+3*scale,yy+4*scale]],'#b49b69',1.6*scale)}
}
function river18Circle(x,y,r,color){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()}
function drawRiverWalk(time,cangas,destination=null){
 if(!cangas){drawPuenteApproach(time);return}
 const duration=7000,t=Math.min(time,duration),box=ctx.canvas.getBoundingClientRect(),height=Math.max(235,200*box.height/box.width),top=height-235;
 if(ctx.canvas.height!==Math.round(height*density))ctx.canvas.height=Math.round(height*density);ctx.setTransform(density,0,0,density,0,0);ctx.imageSmoothingEnabled=false;
 rect(0,0,200,height,'#83bad4');river18Circle(166,28,12,'#ffdb81');for(const [x,y,w] of [[24,25,48],[104,59,40],[182,81,37]])anayoCloud(x+t*.0009,y,w);
 poly([[0,top+119],[36,top+61],[74,top+97],[121,top+42],[174,top+107],[200,top+79],[200,height],[0,height]],'#6c9891');
 poly([[0,top+140],[54,top+106],[111,top+132],[165,top+103],[200,top+128],[200,height],[0,height]],'#7f985e');
 const camera=t*.025,ground=x=>top+181+(cangas?0:Math.sin((x-camera)/39)*9+Math.sin((x-camera)/81)*8);
 if(cangas){poly([[0,top+130],[200,top+149],[200,height],[0,height]],'#559da9');for(let i=0;i<16;i++){const x=(i*19+t*.007)%230-15;line([[x,top+149+i%5*11],[x+14,top+150+i%5*11]],'#a1cbd0',.7)}poly([[0,top+159],[200,top+167],[200,top+193],[0,top+193]],'#8f9b68')}
 const ridge=Array.from({length:42},(_,i)=>[i*5,ground(i*5)]);if(!cangas)poly([...ridge,[210,height],[0,height]],'#6c8b50');line(ridge,'#c7b28a',12);
 for(let i=-2;i<12;i++){const x=(i*(cangas?62:29)+camera*.7)%280-35;tree(x,ground(x)-18,true,cangas?.75:1.05)}
 if(cangas){const bx=(t*.04)%330-80;rect(bx,top+174,56,5,'#9b8a69');for(let i=0;i<6;i++)line([[bx+i*11,top+174],[bx+i*11,top+159]],'#77684e',1);line([[bx,top+159],[bx+56,top+159]],'#77684e',2);line([[bx+8,top+179],[bx+8,top+207]],'#8e8b79',5);line([[bx+48,top+179],[bx+48,top+207]],'#8e8b79',5)}
 if(!cangas&&time>=duration)drawRiver18SideBridge(0,top+90,1);
 if(time>=duration){drawTransitionTownSign(cangas?'CANGAS DE ONÍS':'VILLANUEVA',45,top+62,110,30)}
 if(destination)drawTransitionTownSign(destination,46,top+45,108,30);
 for(const [i,id] of [4,2,1,0,3].entries()){const x=28+i*31;drawRiver18Hiker(id,x,ground(x),.76,-1,time>=duration?0:t,id===4&&time<duration?[.3,1,.6,0][Math.floor(t/110)%4]:0)}

}
// The road, deck and walkers share one continuous world-space height curve.
function puente18Ground(x){
 if(x<=200)return 181;
 const distance=x-200,blend=Math.min(1,distance/80);return 181+blend*(Math.sin(distance/39)*8+Math.sin(distance/83)*6);
}
function puente18WalkState(time){const t=Math.max(0,Math.min(7000,time)),leader=380-t*320/7000;return {t,leader,camera:Math.max(0,leader-60)}}
function drawPuente18Notes(t,x,y){
 for(let i=0;i<3;i++){const age=(t/950+i/3)%1,xx=x-11+i*10+Math.sin(t/320+i)*2,yy=y-39-age*16;ctx.save();ctx.globalAlpha=1-age*.65;river18Circle(xx,yy,1.3,'#f9e3a8');line([[xx+1,yy],[xx+1,yy-7],[xx+4,yy-5]],'#f9e3a8',.8);ctx.restore()}
}
function drawPuenteApproach(time){
 const {t,leader,camera}=puente18WalkState(time),box=ctx.canvas.getBoundingClientRect(),height=Math.max(235,200*box.height/box.width),top=height-235;
 if(ctx.canvas.height!==Math.round(height*density))ctx.canvas.height=Math.round(height*density);ctx.setTransform(density,0,0,density,0,0);ctx.imageSmoothingEnabled=false;
 rect(0,0,200,height,'#83bad4');river18Circle(166,28,12,'#ffdb81');for(const [x,y,w] of [[24,25,48],[104,59,40],[182,81,37]])anayoCloud(x+t*.0009,y,w);
 poly([[0,top+119],[36,top+61],[74,top+97],[121,top+42],[174,top+107],[200,top+79],[200,height],[0,height]],'#6c9891');
 poly([[0,top+140],[54,top+106],[111,top+132],[165,top+103],[200,top+128],[200,height],[0,height]],'#7f985e');
 ctx.save();ctx.translate(-camera,top);
 poly([[0,186],[200,186],[245,201],[620,208],[620,height],[0,height]],'#538b7d');
 const road=Array.from({length:86},(_,i)=>{const x=200+i*5;return [x,puente18Ground(x)]});poly([...road,[625,height],[200,height]],'#6c8b50');line(road,'#c7b28a',12);
 for(let i=0;i<20;i++){const x=221+i*25;tree(x,puente18Ground(x)-18,true,.85+(i%3)*.1)}
 drawRiver18SideBridge(0,150,1);
 if(time>=7000){ctx.save();ctx.translate(camera,-top);drawTransitionTownSign('VILLANUEVA',52,top+62,96,30);ctx.restore()}
 for(const [i,id] of [4,2,1,0,3].entries()){const x=leader+i*24,y=puente18Ground(x);drawRiver18Hiker(id,x,y,.72,-1,time>=7000?0:t,id===4&&t<7000?[.3,1,.6,0][Math.floor(t/110)%4]:0);if(id===4&&t<7000)drawPuente18Notes(t,x,y)}
 ctx.restore();

}
function drawRiver18SideBridge(x,y,scale){
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
 rect(0,49,200,48,'#578e7f');for(let i=0;i<8;i++)line([[40+i*12,75+i%3*5],[54+i*12,75+i%3*5]],'#8ab3a0',.7);
 rect(0,31,200,63,'#777b70');for(let row=0;row<9;row++)for(let col=0;col<25;col++){const xx=col*9+(row%2?4:0),yy=32+row*7;rect(xx,yy,8,6,['#8b8b7b','#747c71','#929381','#6b7369'][(row*7+col*3)%4])}
 for(const xx of [35,100,165]){ctx.beginPath();ctx.moveTo(xx-24,94);ctx.lineTo(xx-24,78);ctx.arc(xx,78,24,Math.PI,0);ctx.lineTo(xx+24,94);ctx.closePath();ctx.fillStyle='#578e7f';ctx.fill();ctx.strokeStyle='#9ca18d';ctx.lineWidth=2;ctx.stroke()}
 rect(0,29,200,3,'#a8a894');line([[0,17],[200,17]],'#87684c',1.5);for(let xx=0;xx<=200;xx+=25)line([[xx,17],[xx,30]],'#735d48',1);ctx.restore();
}
function drawRiver18Bridge(t){
 rect(0,0,200,180,'#91bed0');anayoCloud(32,18,53);anayoCloud(147,29,44);poly([[0,77],[36,44],[83,73],[139,39],[200,70],[200,180],[0,180]],'#75958b');
 // The green river banks and old village frame the raised stone deck.
 rect(0,85,200,95,'#50887e');for(let i=0;i<18;i++){const y=94+i*5,x=(i*37+t*.002)%200;line([[x,y],[x+10,y]],'#81aaa0',.7)}
 for(let i=0;i<7;i++){const x=8+i*29,y=67+(i%3)*5;rect(x,y,23,22,'#d0bea1');poly([[x-2,y],[x+11,y-8],[x+25,y]],'#8f604b');rect(x+8,y+7,5,11,'#4e6465')}
 for(const [x,y,scale] of [[8,113,.9],[190,114,1],[27,93,.7],[171,94,.7]])tree(x,y,true,scale);
 // Flat asphalt deck with low stone walls and rust-coloured metal handrails.
 poly([[25,180],[89,85],[111,85],[175,180]],'#777d79');
 poly([[0,180],[0,143],[84,81],[89,85],[25,180]],'#58645d');
 poly([[175,180],[111,85],[116,81],[200,143],[200,180]],'#515f58');
 for(const side of [-1,1]){
  const near=side<0?0:200,far=side<0?84:116;
  line([[near,143],[far,81]],'#92988a',2);
  line([[near,134],[far,77]],'#9d7857',1.2);
  for(let i=0;i<9;i++){const f=i/9,x=near+(far-near)*f,y=143+(81-143)*f;line([[x,y-9+f*5],[x,y]],'#80664d',.8);rect(x+side*2,y+5,2.1,1.3,i%2?'#b9ba9e':'#75816b')}
 }
 for(let i=0;i<28;i++){const y=96+(i*17)%83,half=(y-84)*.7,x=100+Math.sin(i*9)*half;rect(x,y,.9,.55,'#949a8d')}
 // River-side houses, white and ochre facades with a dark wooden balcony.
 rect(45,55,27,30,'#e1e1cc');poly([[42,55],[58,45],[75,55]],'#947b65');for(const xx of [49,61]){rect(xx,61,5,6,'#64534b');rect(xx,74,5,7,'#64534b')}
 rect(74,58,25,26,'#d7ad60');poly([[72,58],[87,49],[102,58]],'#a2795b');rect(77,65,21,10,'#4e4236');for(let i=0;i<6;i++)line([[78+i*3.4,66],[78+i*3.4,74]],'#d2c3a1',.6);

}
function drawRiver18Marino(t){drawRiver18Bridge(t);ctx.save();ctx.translate(100,27);ctx.scale(3.5,3.5);drawPortraitBody(0,t,{hands:{1:[9,24],'-1':[-7,25]}});drawFace(0,0,people[0].skin,true);rect(6,19,10,7,'#253843');river18Circle(12,22,2.7,'#718f97');ctx.restore()}
function showRiver18Intro(step=0){globalThis.musicCue?.('river');
 river18.part='intro';river18.step=step;river18.elapsed=0;
 const lines=['Vamos a grabar unas tomas épicas para el documental.','Tenéis que venir caminando hacia mí uno a uno.','Con actitud de haber salvado al mundo, con chulería…','¿Estáis preparados?'];
 specialScene('',lines[step],drawRiver18Marino,step===3?[['SÍ',showRiver18Instructions],['NO',showRiver18Over]]:[['HABLA',()=>showRiver18Intro(step+1)]],false,'anayo-portrait',180);
}
function showRiver18Instructions(){globalThis.musicCue?.('river');river18.part='instructions';river18.elapsed=0;specialScene('','Pulsa GRABAR justo cuando las dos mirillas coincidan y se vuelvan verdes. El amarillo avisa de que están cerca. Son ocho tomas: al tercer fallo se acaba el rodaje, así que necesitas seis buenas. ¡Que nadie me estropee el plano!',drawRiver18Marino,[['A PRIMERA',()=>{river18.answers=[];mountRiver18()}]],false,'anayo-portrait',180)}
function mountRiver18(resume=false){
 river18.part='game';if(!resume)river18.elapsed=0;river18Last=gameNow();screen='river18';app.dataset.screen=screen;
 app.innerHTML='<section class="river18-game"><header class="river18-score" aria-label="Resultado de las ocho tomas"></header>'+exitButton()+'<div class="river18-view">'+canvas(200,180,'Visor de cámara: espera a que las mirillas coincidan en verde')+'<span class="river18-focus" role="status" aria-live="polite"></span></div><div class="gamepanel"><p class="river18-feedback" role="status" aria-live="polite"></p><button class="gold big record18">● GRABAR</button><p class="save-feedback" role="status"></p></div></section>';
 prepareCanvas();river18Buttons();app.querySelector('.record18').onclick=recordRiver18;refreshRiver18Score();drawRiver18();window.scrollTo(0,0);
}
function river18Focus(t=river18.elapsed){
 const cycle=t%6800,phase=cycle<3300?cycle-3300:cycle<3500?0:cycle-3500;
 const dx=Math.sin(phase/5600*Math.PI*2)*28,dy=Math.sin(phase/5600*Math.PI)*12;
 return {dx,dy,distance:Math.hypot(dx,dy),focused:cycle>=3300&&cycle<3500};
}
function refreshRiver18Score(){app.querySelector('.river18-score').innerHTML=Array.from({length:8},(_,i)=>'<span class="river18-dot '+(i<river18.answers.length?(river18.answers[i]?'good':'bad'):'')+'" aria-label="Toma '+(i+1)+': '+(i>=river18.answers.length?'pendiente':river18.answers[i]?'buena':'fallida')+'"></span>').join('')}
function recordRiver18(){
 if(screen!=='river18')return;const good=river18Focus().focused;river18.answers.push(good);playEffect(good?'camera':'slap');
 if(river18.answers.filter(x=>!x).length>=3){showRiver18Over();return}
 if(river18.answers.length===8){showRiver18Reward();return}
 river18.elapsed=0;refreshRiver18Score();app.querySelector('.river18-feedback').textContent=good?'¡Toma buena!':'Toma desenfocada';drawRiver18();
}
function tickRiver18(now,dt){if(screen!=='river18')return;river18.elapsed+=Math.max(0,Math.min(250,dt));drawRiver18()}
function drawRiver18Reticle(x,y,color){
 ctx.save();ctx.translate(x,y);
 // Four square brackets, crosshair ticks and a small open central circle.
 for(const [sx,sy] of [[-1,-1],[1,-1],[-1,1],[1,1]])line([[sx*21,sy*8],[sx*21,sy*21],[sx*8,sy*21]],color,1.6);
 line([[-30,0],[-5,0]],color,.8);line([[5,0],[30,0]],color,.8);line([[0,-30],[0,-5]],color,.8);line([[0,5],[0,30]],color,.8);
 for(const offset of [-15,-10,10,15]){line([[offset,-1.7],[offset,1.7]],color,.6);line([[-1.7,offset],[1.7,offset]],color,.6)}
 ctx.beginPath();ctx.arc(0,0,3.8,0,Math.PI*2);ctx.strokeStyle=color;ctx.lineWidth=.85;ctx.stroke();ctx.restore();
}
function drawRiver18(){
 ctx.setTransform(density,0,0,density,0,0);drawRiver18Bridge(river18.elapsed);const ids=[2,4,1,3,'crow',2,1,4],id=ids[river18.answers.length],progress=Math.min(1,river18.elapsed/9000),s=.65+progress*.5;
 if(id==='crow'){ctx.save();ctx.translate(100,131+progress*27);ctx.scale(s,s);poly([[-8,0],[-3,-5],[4,-4],[8,1],[3,4],[-5,4]],'#202b32');river18Circle(6,-6,3,'#202b32');poly([[8,-7],[12,-5],[8,-4]],'#c4a86d');line([[-3,4],[-4,9]],'#263039',1);line([[3,4],[5,9]],'#263039',1);ctx.restore()}
 else figure(id,100,132+progress*34,s,1,false,Math.sin(river18.elapsed/370)*.5,{plain:true,noPack:true},true);
 const focus=river18Focus(),color=focus.focused?'#7fd785':focus.distance<11?'#f0cb59':'#ed6560';drawRiver18Reticle(100,101,color);drawRiver18Reticle(100+focus.dx,101+focus.dy,color);
 for(const [x,y,sx,sy] of [[9,10,1,1],[191,10,-1,1],[9,170,1,-1],[191,170,-1,-1]])line([[x+sx*14,y],[x,y],[x,y+sy*12]],'#e4edda',1);avLabel('REC',29,28,'#ef6c60',5);avLabel('TOMA '+(river18.answers.length+1),161,28,'#f3edcf',5);
 const state=focus.focused?'ENFOCADO':focus.distance<11?'CASI ENFOCADO':'ENFOCANDO';const el=app.querySelector('.river18-focus');if(el.textContent!==state){el.textContent=state;el.style.color=color}
}
function showRiver18Over(){specialScene('GAME OVER','',t=>{drawRiver18Marino(t);rect(0,0,200,180,'rgba(0,0,0,'+Math.min(1,t/1200)+')')},[['REINTENTAR',showRiver18Instructions],['SALIR',cover]],true,'anayo-portrait',180);const b=app.querySelector('.story-buttons');b.hidden=true;sceneCue={delay:1300,action:()=>b.hidden=false}}
function showRiver18Reward(){globalThis.musicCue?.('river');
 if(typeof completeMinigame==='function'&&completeMinigame('river'))return;river18.part='reward';specialScene('','¡Toma buena, toma buena! Va a quedar un documental increíble.',t=>{drawRiver18Marino(t);llamesConfetti(t);if(Math.floor(t/240)%3===0)rect(0,0,200,180,'rgba(255,255,240,.72)');const beat=Math.floor(t/300);if(river18.flashBeat!==beat){river18.flashBeat=beat;playEffect('camera')}},[['A CAMINAR',()=>showRiverWalk(true)],['GUARDAR',saveRiver18]],false,'anayo-portrait',180);playEffect('success')}
function showCangasArrival(){globalThis.musicCue?.('cangas');showCangasIntro()}
