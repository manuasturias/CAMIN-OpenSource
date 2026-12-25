// Cuadonga road and Vítor vs Monjas, a lane defence arcade game.
let santina20=null,nunAim=null,nunHeld=false,nunLastShot=-1000;
const nunWeapons={dagger:{label:'🗡 Puñal',damage:2,cooldown:260},pistol:{label:'🔫 Pistola',damage:5,cooldown:180,ammo:'pistol'},hammer:{label:'⚒ Mjölnir',damage:10,cooldown:600,ammo:'hammer',phase:2},spear:{label:'➶ Gungnir',damage:20,cooldown:600,ammo:'spear',phase:3},avenger:{label:'▥ Avenger',damage:50,cooldown:25,ammo:'avenger',phase:5}};
const nunHealth={D:10,C:15,B:25,A:50,S:200};
function defaultSantina20(){return {part:'walk',elapsed:0,selected:[],phase:1,weapon:'pistol',pistol:50,hammer:20,spear:10,avenger:1174,reloads:5,kills:0,sKills:0,spawned:0,spawnClock:0,enemies:[],shots:[],smoke:[],bossElapsed:0,bossHealth:120000,shotSerial:0,keyPieces:cangas?.keyPieces??7}}
const santina20Titles={walk:'Camino a Cuadonga',nunIntro:'Cuadonga · Las monjas',choose:'Cuadonga · Aliados',ally:'Cuadonga · Aliados',ready:'Vítor vs Monjas · Preparados',instructions:'Vítor vs Monjas · Instrucciones',game:'Vítor vs Monjas',gift:'Vítor vs Monjas · Ayuda divina',cardinalIntro:'Vítor vs Monjas · El cardenal',devilIntro:'Vítor vs Monjas · La transformación',celebration:'Vítor vs Monjas · Victoria',reward:'Vítor vs Monjas superado'};
scenarios.santina20={title:s=>santina20Titles[s.part]??'Cuadonga',time:()=> '14:50',gameDate:'2026-07-12',validate:s=>Number.isFinite(s.savedAt)&&Object.hasOwn(santina20Titles,s.part)&&Array.isArray(s.selected)&&s.selected.every(x=>['jose','marino','crow'].includes(x))&&Number.isInteger(s.phase)&&s.phase>=1&&s.phase<=6&&[6,7].includes(s.keyPieces)&&Array.isArray(s.enemies)&&s.enemies.length<300,resume:resumeSantina20};
function saveSantina20(){if(!santina20)return;const data={...santina20,scenario:'santina20',gameDate:'2026-07-12',time:'14:50',base:cangas,savedAt:Date.now()};try{localStorage.setItem(saveKey,JSON.stringify([data,...readSavedGames()]));const f=app.querySelector('.save-feedback');if(f)f.textContent='Partida guardada · 14:50'}catch(e){const f=app.querySelector('.save-feedback');if(f)f.textContent=saveFailureMessage(e)}}
function resumeSantina20(s){santina20={...defaultSantina20(),...s};if(s.base)cangas=s.base;nunHeld=false;({walk:()=>showCuadongaWalk(s.elapsed),nunIntro:showNunIntro,choose:showNunAllies,ally:showNunAllies,ready:showNunReady,instructions:showNunInstructions,game:()=>mountNunGame(true),gift:showNunGift,cardinalIntro:showCardinalIntro,devilIntro:showDevilIntro,celebration:showNunCelebration,reward:showNunReward}[s.part])()}
showCuadongaWalk=function(offset=0){if(typeof offset!=='number')offset=0;if(!santina20||santina20.part!=='walk')santina20=defaultSantina20();santina20.part='walk';specialScene('','Ya queda poco. ¡Como la Santina no tenga una silla, yo hago otra promesa: no volver a caminar hoy!',t=>{santina20.elapsed=Math.min(10000,t+offset);drawCuadongaRoad(t+offset)},[['VISITAR LA SANTINA',showNunIntro],['GUARDAR',saveSantina20]],false,'miyares-walk',235);const speech=app.querySelector('.story-copy .narration'),row=document.createElement('div'),speaker=document.createElement('strong');row.className='picnic-speech-row cuadonga-walk-dialogue';speaker.className='picnic-speaker';speaker.textContent='Pilo';speech.className='speech cuadonga-walk-speech';speech.before(row);row.append(speaker,speech);const b=app.querySelector('.story-buttons');b.hidden=offset<10000;if(speech)speech.hidden=offset>=10000;sceneCue={delay:Math.max(0,10000-offset),action:()=>{b.hidden=false;if(speech)speech.hidden=true;row.hidden=true}}}
function drawCuadongaBasilica(t=0,distant=false,withYew=true,storm=false){
 if(!distant){rect(0,-300,200,480,'#99bac9');if(storm&&typeof cnStormSky==='function')cnStormSky(t,180,0);else river18Circle(169,22,17,'#e8d1a2');poly([[0,94],[34,30],[63,66],[104,17],[149,58],[175,39],[200,72],[200,180],[0,180]],'#66896c');poly([[0,113],[28,71],[70,92],[118,64],[160,95],[200,74],[200,180],[0,180]],'#4e7457');
 for(let i=0;i<8;i++)tree(i*29-8,136+(i%3)*8,true,.6);
 }const stone=(x,y,w,h)=>{rect(x,y,w,h,'#b58e78');for(let row=0;row<h;row+=5)for(let col=0;col<w;col+=7)rect(x+col+(row%10?2:0),y+row,5,4,'#c29b83')};
 stone(76,80,74,60);poly([[94,80],[111,62],[130,80]],'#aa7d67');poly([[129,87],[161,99],[161,140],[129,140]],'#a88069');poly([[129,86],[141,77],[163,97],[161,101]],'#895d51');
 for(const x of [75,119]){stone(x,60,19,80);stone(x-2,52,23,11);poly([[x-1,52],[x+9,9],[x+20,52]],'#5c6561');line([[x+9,9],[x+9,3]],'#797666',.8);line([[x+6,5],[x+12,5]],'#797666',.8);for(let i=0;i<3;i++){rect(x+3+i*5,64,3,14,'#34493e');line([[x+3+i*5,64],[x+4.5+i*5,61],[x+6+i*5,64]],'#d0ad8e',.6)}}
 for(const x of [98,109,120]){ctx.beginPath();ctx.arc(x,124,4,Math.PI,0);ctx.lineTo(x+4,140);ctx.lineTo(x-4,140);ctx.fillStyle='#594d40';ctx.fill()}
 for(const x of [90,136]){river18Circle(x,96,5,'#786f5e');river18Circle(x,96,3.5,'#b69c81')}
 rect(69,140,99,3,'#9b9c84');rect(66,143,105,3,'#b5b39a');poly([[96,146],[134,146],[182,180],[27,180]],'#adb1a0');
 if(withYew)drawCuadongaYew();

}
function drawCuadongaYew(){
 // An old yew beside the basilica; Pelayo has his own dedicated plaza.
 poly([[27,155],[30,137],[29,118],[26,100],[31,88],[36,89],[39,110],[40,132],[44,155]],'#665b43');line([[33,151],[34,121],[31,103]],'#938068',1.8);line([[33,120],[20,101],[12,92]],'#665b43',4);line([[36,115],[48,93],[55,85]],'#665b43',3.4);
 for(const [x,y,r] of [[12,92,16],[22,76,19],[38,70,21],[53,82,18],[45,101,20],[23,105,19],[8,108,13],[61,99,13]]){river18Circle(x,y,r,'#294d3f');river18Circle(x-3,y-4,r*.78,'#365b43')}
 for(let i=0;i<70;i++){const x=4+(i*17)%65,y=58+(i*23)%58;if(Math.pow((x-34)/34,2)+Math.pow((y-88)/31,2)<1)line([[x,y],[x+2.5,y-1]],i%3?'#466c4c':'#224537',.7)}
 poly([[22,156],[28,150],[32,154],[38,151],[47,156]],'#665b43');
}

function drawCuadongaRoad(time){
 const t=Math.min(time,10000),p=t/10000,box=ctx.canvas.getBoundingClientRect(),height=Math.max(235,200*box.height/box.width),top=height-235;
 const speech=app.querySelector('.cuadonga-walk-speech')??app.querySelector('.story-copy .narration');if(speech){const name=t<3500?'Pilo':t<7000?'Miguel':'Mariño',row=app.querySelector('.cuadonga-walk-dialogue');speech.hidden=t>=10000;if(row){row.hidden=t>=10000;row.querySelector('.picnic-speaker').textContent=name}speech.textContent=t<3500?'Ya queda poco. ¡Como la Santina no tenga una silla, yo hago otra promesa: no volver a caminar hoy!':t<7000?'Según mis cálculos, ya falta menos que cuando empezamos.':'¡No aflojéis ahora, que la llegada tiene que quedar épica!'}

 if(ctx.canvas.height!==Math.round(height*density))ctx.canvas.height=Math.round(height*density);ctx.setTransform(density,0,0,density,0,0);rect(0,0,200,height,'#8eb9cc');river18Circle(165,top+28,12,'#f1d58b');for(let i=0;i<4;i++)anayoCloud(i*59-t*.003,top+24+i%2*20,42);
 poly([[0,top+139],[37,top+88],[89,top+112],[145,top+65],[200,top+107],[200,height],[0,height]],'#6f9270');
 const forest=Math.max(0,(p-.55)/.45),rise=forest*24,ground=x=>top+181-rise*Math.sin((x/200)*Math.PI*.6);
 for(let i=0;i<12;i++){const x=((i*31-t*.027)%290+290)%290-35;if(i%3===0||forest>.1)tree(x,ground(x)-16,true,.7+forest*.45)}
 poly([[0,top+151],[200,top+151-rise],[200,top+172-rise],[0,top+172]],'#677270');for(let x=0;x<200;x+=28)line([[x,top+162-x/200*rise],[x+12,top+162-(x+12)/200*rise]],'#e2ddbf',.7);
 const road=Array.from({length:42},(_,i)=>[i*5,ground(i*5)]);poly([...road,[210,height],[0,height]],'#829064');line(road,'#c9b991',11);
 if(p>.83){ctx.save();ctx.translate(124,top+93);ctx.scale(.35,.35);drawCuadongaBasilica(t,true);ctx.restore()}
 if(p>=1){drawTransitionTownSign('CUADONGA',62,top+55,90,30)}
 for(const [i,id] of [4,2,1,0,3].entries()){const x=28+i*31;drawRiver18Hiker(id,x,ground(x),.76,1,time>=10000?0:t,id===4&&p<1?[0,.4,.7][Math.floor(t/150)%3]:0)}
 if(p<.8){const x=220-(t%4300)/4300*270;drawNun(x,ground(x)+7,.72,'D',t,false);if(t>3500){const priestX=220-((t-3500)%5100)/5100*270;drawCleric(priestX,ground(priestX)+7,.6,false,t)}}

}
function drawNun(x,y,size,rank,t,hurt=false){
 ctx.save();ctx.translate(x,y);ctx.scale(size,size);const c={D:'#303c42',C:'#52616d',B:'#705a83',A:'#8a4c63',S:'#b4a57b'}[rank]??'#303c42';
 const step=Math.sin(t/160+x)*2;for(const dx of [-3,3])rect(dx-2+(dx>0?step:-step),-2,5,3,'#28312f');poly([[-5,-22],[-10,0],[10,0],[5,-22]],hurt?'#dcc9a1':c);poly([[-7,-23],[-7,-31],[0,-36],[7,-31],[8,-21],[4,-17],[-4,-17]],c);poly([[-5,-29],[5,-29],[5,-21],[0,-18],[-5,-21]],'#e7e2ca');rect(-3.5,-28,7,7,'#d7ad8a');rect(-2,-25,1,1,'#343c39');rect(1,-25,1,1,'#343c39');line([[-1,-22],[2,-22]],'#985f55',.5);line([[-6,-18],[-10,-12],[-7,-10]],'#d7ad8a',1.8);line([[6,-18],[9,-12],[5,-11]],'#d7ad8a',1.8);rect(5,-12,4,5,'#9dc6b9');line([[0,-16],[0,-10]],'#d2c68d',.7);line([[-2,-14],[2,-14]],'#d2c68d',.7);ctx.restore();
}
function drawCleric(x,y,size,devil=false,t=0){
 ctx.save();ctx.translate(x,y);ctx.scale(size,size);
 const stride=Math.sin(t/145)*3;
 for(const side of [-1,1]){const dx=side*5,step=side*stride;line([[dx,-15],[dx+step,-7],[dx+step,0]],devil?'#37272b':'#343530',3.8);rect(dx+step-2.5,-1,6,2.5,devil?'#171a1b':'#222c2a')}
 ctx.translate(0,-12);
 if(devil){
  // Charred, sinewy body, cloven feet and the broad swept horns of the reference.
  for(const side of [-1,1]){poly([[side*7,-31],[side*22,-40],[side*30,-34],[side*25,-20],[side*15,-8],[side*10,-22]],'#271c23');line([[side*9,-30],[side*22,-36],[side*25,-22]],'#6c3e37',1);poly([[side*4,-38],[side*11,-50],[side*23,-54],[side*32,-48],[side*35,-40],[side*28,-46],[side*20,-47],[side*12,-42]],'#211d20');line([[side*7,-41],[side*15,-48],[side*24,-50],[side*30,-47]],'#76625b',1.8);poly([[side*5,-34],[side*17,-39],[side*25,-35],[side*17,-34],[side*9,-29]],'#33272a')}
  poly([[-8,-29],[-14,-24],[-11,-14],[-7,-6],[-10,1],[-3,-2],[0,2],[4,-2],[11,1],[7,-9],[11,-17],[14,-24],[8,-29]],'#322127');
  for(const side of [-1,1]){line([[side*3,-27],[side*9,-23],[side*5,-19],[side*2,-10]],'#805044',1.2);line([[side*5,-17],[side*8,-13]],'#9c5d49',.7);line([[side*12,-25],[side*(17+stride*.3),-17],[side*16,-7]],'#483037',3);for(let j=0;j<3;j++)line([[side*16+j*.8,-8],[side*17+j*.8,-4]],'#b39b7b',.6)}
  poly([[-6,-42],[0,-46],[6,-42],[7,-35],[3,-29],[0,-25],[-3,-29],[-7,-35]],'#584039');poly([[-5,-38],[-1,-37],[-2,-34],[-6,-35]],'#17181a');poly([[1,-37],[5,-38],[6,-35],[2,-34]],'#17181a');rect(-5,-37,3,1.3,'#ffd57c');rect(2,-37,3,1.3,'#ffd57c');line([[-4,-31],[0,-33],[4,-31],[0,-29],[-4,-31]],'#171617',.8);for(let j=-2;j<=2;j++)line([[j,-32],[j,-30]],'#d6b898',.5);line([[0,-37],[-1,-34],[1,-34]],'#a4745c',.8);
  // A dark curved blade carried over one shoulder.
  line([[-16,-19],[-21,-42]],'#8f7260',1.5);poly([[-23,-43],[-4,-49],[17,-48],[28,-43],[13,-45],[-5,-45],[-23,-40]],'#181c20');line([[-21,-43],[-4,-47],[17,-46],[26,-43]],'#a28b77',.6);
  ctx.restore();return
 }
 poly([[-8,-29],[-17,-22],[-20,-4],[-13,0],[14,0],[20,-4],[17,-22],[8,-29]],'#9b2534');poly([[-8,-28],[-14,-21],[-16,-7],[0,-3],[0,-27]],'#c2443c');poly([[0,-27],[14,-22],[17,-7],[1,-3]],'#ad3037');rect(-12,-4,25,4,'#ddc9aa');for(let i=-11;i<13;i+=3)line([[i,-3],[i+1,0]],'#857663',.4);
 poly([[-6,-45],[-9,-39],[-8,-31],[-4,-26],[4,-26],[8,-31],[9,-39],[6,-45]],'#b79c84');poly([[-6,-42],[-3,-45],[3,-45],[6,-42],[5,-34],[2,-29],[-2,-29],[-5,-34]],'#d2b69a');
 poly([[-7,-39],[-2,-38],[-2,-35],[-6,-35]],'#74595b');poly([[2,-38],[7,-39],[6,-35],[2,-35]],'#74595b');line([[-7,-40],[-2,-39]],'#453d3b',1.3);line([[2,-39],[7,-40]],'#453d3b',1.3);rect(-5,-38,2,1,'#e0d9b8');rect(3,-38,2,1,'#e0d9b8');rect(-4,-38,.8,1,'#252e29');rect(3.2,-38,.8,1,'#252e29');line([[0,-38],[-1,-33],[2,-33]],'#917162',.7);line([[-4,-30],[3,-31]],'#573e3d',1);for(const side of [-1,1]){line([[side*4,-34],[side*6,-31]],'#8f7367',.5);line([[side*2,-43],[side*6,-42]],'#9b7a67',.5)}
 poly([[-9,-44],[-11,-53],[-4,-56],[1,-54],[7,-56],[11,-51],[9,-44],[0,-42]],'#b52c39');poly([[-9,-50],[-3,-53],[0,-50],[9,-52],[9,-45],[0,-43],[-8,-45]],'#d44b42');poly([[-1,-54],[1,-60],[3,-54],[1,-49]],'#ec6950');line([[0,-43],[0,-50]],'#79252f',.7);
 line([[-6,-27],[-3,-18],[0,-15],[4,-19],[7,-27]],'#d8b45b',.8);line([[0,-15],[0,-8]],'#e4c978',1.2);line([[-3,-12],[3,-12]],'#e4c978',1.1);rect(-1,-23,2,1,'#d59d70');rect(-1,-19,2,1,'#d59d70');
 ctx.restore();
}

function nunPortrait(t,who='nun'){
 drawCuadongaBasilica(t);if(who==='devil')drawNunInferno(t);if(who==='nun'){drawNun(100,190,4.4,'D',t)}else if(who==='cardinal'||who==='devil')drawCleric(100,190,3.3,who==='devil',t);else if(who==='crow'){rect(0,133,200,47,'#8b9677');line([[0,143],[200,143]],'#b2b399',1);ctx.save();ctx.translate(87,146);ctx.scale(4,4);drawAnayoWalkingRaven({x:0,y:0,dir:1},t);ctx.restore()}else{const id={vitor:3,pilo:4,miguel:1,jose:2,marino:0}[who];ctx.save();ctx.translate(100,28);ctx.scale(3.6,3.6);drawPortraitBody(id,t,{hands:{1:[8,24],'-1':[-8,24]}});drawFace(id,0,people[id].skin,true,false,false,[0,.4,.7][Math.floor(t/130)%3]);ctx.restore()}}
function drawNunIntroPistol(t){
 // The grip sits inside Vítor's right hand, with his fingers in front of it.
 drawNunWeapon('pistol',142,119,.85);
 rect(130,121,3.8,5.7,people[3].skin);line([[130,123],[133.8,123]],'#aa7759',.45);line([[130,125],[133.6,125]],'#aa7759',.45);
 rect(132,112.3,1.3,1.8,'#20292e');rect(156.4,110.5,1.5,2,'#20292e');
 for(let i=0;i<5;i++)line([[131+i*1.1,113],[131+i*1.1,115.5]],'#34444c',.55);
 rect(144,113.1,4,1.8,'#28383f');line([[136,117],[158,117]],'#b1bec0',.5);rect(159.1,114.6,1.2,2.7,'#10191e');
 if(t%500<70)poly([[161,114],[168,110],[165,116],[170,119],[161,118]],'#ffdd83');
}
function nunStory(part,text,who,buttons){globalThis.musicCue?.('nuns');santina20.part=part;specialScene('',text,t=>{nunPortrait(t,who);if(who==='pilo'){line([[135,110],[135,149]],'#ad9565',2);line([[125,121],[145,121]],'#ad9565',2)}if(who==='vitor'&&part==='ready'){drawNunIntroPistol(t)}},buttons,true,part==='choose'?'anayo-portrait nun-choose':'anayo-portrait',180);if(buttons.length>1)for(const b of app.querySelectorAll('.story-buttons button:not(.icon-save)')){b.classList.remove('gold','big');b.classList.add('dialogue-option')}}
function showNunIntro(){if(!santina20)santina20=defaultSantina20();nunStory('nunIntro','Aquí huele a apóstata que tira patrás. No puede ser otro que ese poeta en madreñas que va por ahí. ¡Debemos traerlo de nuevo al redil!','nun',[['CONTINUAR',showNunAllies]])}
const nunAllyInfo={pilo:['pilo','Lo siento, Vítor, mi religión me prohíbe ejercer la violencia contra las servidoras de Cristo.'],miguel:['miguel','He calculado las probabilidades y prefiero mantenerme a una distancia matemáticamente prudente. Elige a otro.'],marino:['marino','Cuenta conmigo, Vítor, tengo asuntos pendientes con la religión católica.'],jose:['jose','Cuenta conmigo, Vítor. Tú vigila el agua bendita, que yo cubro el camino.'],crow:['crow','Buena elección. Soy Muninn, uno de los dos cuervos de Odín. Cuenta conmigo para derrotar a esos apestosos kristnir.']};
function showNunAllies(){globalThis.musicCue?.('nuns');nunStory('choose','Son demasiadas monjas para mí solo, debo pedir ayuda. ¿A quién eliges?','vitor',Object.entries(nunAllyInfo).map(([id,[who]])=>[who==='crow'?'Cuervo':people[{pilo:4,miguel:1,marino:0,jose:2}[id]].name.split(' ')[0],()=>chooseNunAlly(id)]));app.querySelector('.story-scene').classList.add('nun-choose');const buttons=app.querySelectorAll('.story-buttons button');[...buttons].forEach((b,i)=>{const id=Object.keys(nunAllyInfo)[i],face=document.createElement('canvas');face.width=96;face.height=96;face.setAttribute('aria-hidden','true');const before=ctx;try{ctx=face.getContext('2d');if(id==='crow'){ctx.setTransform(3,0,0,3,0,0);drawAnayoWalkingRaven({x:12,y:26,dir:1},0)}else{ctx.setTransform(4,0,0,4,0,0);ctx.translate(12,5);drawFace({pilo:4,miguel:1,marino:0,jose:2}[id],0,people[{pilo:4,miguel:1,marino:0,jose:2}[id]].skin,true)}}finally{ctx=before}b.prepend(face);if(santina20.selected.includes(id)){b.disabled=true;b.classList.add('quiz-true')}})}
function chooseNunAlly(id){if(santina20.selected.includes(id))return;const good=['jose','marino','crow'].includes(id);if(good)santina20.selected.push(id);if(id==='crow')playEffect('crow');nunStory('ally',nunAllyInfo[id][1],nunAllyInfo[id][0],[[good?'CONTINUAR':'ELIGE A OTRO PERSONAJE',()=>santina20.selected.length===3?showNunReady():showNunAllies()]])}
function showNunReady(){nunStory('ready','Ahora vamos a acabar con esas monjas del demonio.','vitor',[['¡VAMOS!',()=>nunStory('ready','¡Al ataque, no dejemos que esas monjas se acerquen! Si nos tocan con su agua bendita se acabó mi vida de apóstata.','vitor',[['ACABA CON LAS MONJAS',showNunInstructions]])]])}
function showNunInstructions(){nunStory('instructions','Elige un arma y toca una monja para atacarla. Mantén pulsado para disparar repetidamente. Evita que alcancen la línea blanca. Cada fase recarga la pistola; los regalos de Muninn desbloquean armas nuevas.','vitor',[['EMPEZAR',()=>startNunPhase(1)]])}
function startNunPhase(phase){Object.assign(santina20,{part:'game',phase,elapsed:0,screenBlood:[],pistol:phase===2?400:50,hammer:phase===2?200:phase===4?200:phase===3?100:20,spear:phase===4?300:phase===3?60:10,weapon:phase>=5?'avenger':'pistol',kills:0,sKills:0,spawned:0,spawnClock:0,enemies:[],shots:[],smoke:[]});if(phase>=5){santina20.avenger=1174;santina20.reloads=5}if(phase===5){santina20.bossElapsed=0;santina20.bossLost=0;santina20.bossImpact=null;santina20.bossFall=null;santina20.bossWounds=[];santina20.bossHealth=120000}mountNunGame();if(phase<=4)spawnNunWave(true)}
const nunPhaseGoals=[15,30,45];
function nunTargetCount(){return santina20.phase<=3?nunPhaseGoals[santina20.phase-1]:santina20.kills<50?50:70}
function spawnNunWave(first=false){
 const s=santina20,p=s.phase;if(p>4)return;const remaining=nunTargetCount()-s.kills-s.enemies.length;if(remaining<=0)return;
 const ranks=p===1?['D','D','D','D','D']:p===2?['D','C','D','C','D','C']:p===3?['C','B','C','B','C','B','C']:s.kills>=50?Array(4).fill('S'):['B','A','B','A','B','A','B','A','B','A'];
 ranks.slice(0,remaining).forEach((rank,i)=>{const id=++s.spawned;s.enemies.push({id,rank,x:16+((id*37+i*13)%168),y:49-i%3*3,vx:(id%2?1:-1)*(.012+p*.002+(id%3)*.002),hp:nunHealth[rank],max:nunHealth[rank],hurt:0})});
}
function mountNunGame(restored=false){santina20.part='game';screen='nun20';app.dataset.screen=screen;nunHeld=false;nunAim=null;nunLastShot=-1000;app.innerHTML='<section class="nun-game"><header><b class="nun-title"><span>VÍTOR</span><em>VS.</em><span>MONJAS</span></b>'+exitButton()+'</header><div class="nun-hud" aria-live="polite"></div><div class="nun-field">'+canvas(200,190,'Defiende la línea blanca: toca las monjas para atacar')+'</div><div class="nun-weapons"></div></section>';prepareCanvas();const c=app.querySelector('canvas');c.style.touchAction='none';c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);nunHeld=true;setNunAim(e);fireNunWeapon()};c.onpointermove=e=>{if(nunHeld)setNunAim(e)};c.onpointerup=c.onpointercancel=c.onlostpointercapture=()=>{nunHeld=false};app.querySelector('.leave').onclick=()=>{nunHeld=false;confirmExit()};renderNunControls();drawNunGame(gameNow())}
function setNunAim(e){const b=e.currentTarget.getBoundingClientRect();nunAim={x:(e.clientX-b.left)/b.width*200,y:(e.clientY-b.top)/b.height*190}}
function nunRemainingCount(){const s=santina20;return Math.max(0,s.phase<=3?nunPhaseGoals[s.phase-1]-s.kills:s.kills>=50?20-s.sKills:50-s.kills)}
function renderNunControls(hudOnly=false){
 const s=santina20,hud=app.querySelector('.nun-hud');
 const status=s.phase<5?'FASE '+(s.phase===4&&s.kills>=50?5:s.phase):s.phase===5?'CARDENAL':'DIABLO';
 const count=s.phase<5?nunRemainingCount():Math.max(0,Math.ceil((s.phase===5?75:50)-s.bossElapsed/1000));
 const phaseNumber=s.phase===4&&s.kills>=50?5:s.phase;const phaseColor=['','#8ed8ee','#b4df80','#ffd477','#ffae79','#dc9df4','#ff7676'][phaseNumber];
 hud.innerHTML='<div class="nun-stat nun-kills" aria-label="'+(s.phase<5?'Monjas restantes: '+count:'Segundos restantes: '+count)+'"><svg viewBox="0 0 48 36" aria-hidden="true"><path d="M10 33L13 12Q24 -7 35 12L39 33Z" fill="#101b25" stroke="#98b1b8" stroke-width="2"/><path d="M16 13Q24 4 32 13L31 26L24 30L17 26Z" fill="#e8e4d3"/><path d="M19 15H29V24H19Z" fill="#c79572"/><path d="M20 18H22M26 18H28" stroke="#263136" stroke-width="2"/><path d="M33 26L37 30L45 20" fill="none" stroke="#b4e085" stroke-width="3"/></svg><strong>'+count+'</strong><small>'+(s.phase<5?'':'SEGUNDOS')+'</small></div>';
 for(const [id,w] of Object.entries(nunWeapons).filter(([id,w])=>w.ammo&&(s.phase<5?(w.phase??1)<=s.phase:id==='avenger'))){const card=document.createElement('div');card.className='nun-stat'+(s[w.ammo]===0?' empty':'');card.setAttribute('aria-label',w.label.replace(/^[^ ]+ /,'')+': '+s[w.ammo]);card.append(nunWeaponIcon(id));const number=document.createElement('strong');number.textContent=s[w.ammo];card.append(number);hud.append(card)}
 if(hudOnly)return;const box=app.querySelector('.nun-weapons');box.replaceChildren();
 for(const [id,w] of Object.entries(nunWeapons)){
  const locked=(w.phase??1)>s.phase||s.phase>=5&&id!=='avenger',spent=!!w.ammo&&s[w.ammo]<=0,b=document.createElement('button');
  b.className='weapon-tile '+(locked?'locked':spent?'spent':'ready')+(s.weapon===id?' selected':'');b.disabled=locked||spent;b.setAttribute('aria-pressed',String(s.weapon===id));b.setAttribute('aria-label',w.label.replace(/^[^ ]+ /,'')+(locked?' · sin desbloquear':spent?' · sin munición':w.ammo?' · '+s[w.ammo]+' usos':' · disponible'));b.title=w.label.replace(/^[^ ]+ /,'');b.append(nunWeaponIcon(id,locked));b.onclick=()=>{s.weapon=id;renderNunControls()};box.append(b);
 }
 const reload=document.createElement('button'),locked=s.phase<5,ready=!locked&&s.avenger===0&&s.reloads>0;reload.className='weapon-tile reload '+(ready?'ready reload-ready':'spent')+(locked?' locked':'');reload.disabled=!ready;reload.setAttribute('aria-label','Recargar · '+s.reloads+' recargas restantes');reload.title='Recargar';reload.append(nunWeaponIcon('reload',locked));reload.onclick=reloadNunAvenger;box.append(reload);
}
function nunWeaponIcon(id,pixelated=false){
 const image=document.createElement('canvas');image.width=96;image.height=64;image.setAttribute('aria-hidden','true');const before=ctx;
 try{ctx=image.getContext('2d');ctx.setTransform(2,0,0,2,0,0);ctx.translate(24,16);drawNunWeapon(id,0,0,.8);
  if(pixelated){const low=document.createElement('canvas');low.width=8;low.height=6;low.getContext('2d').drawImage(image,0,0,8,6);ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,96,64);ctx.imageSmoothingEnabled=false;ctx.drawImage(low,0,0,96,64)}
 }finally{ctx=before}return image;
}
function drawNunWeapon(id,x,y,scale=1,angle=0){
 ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(scale,scale);
 if(id==='dagger'){poly([[-21,-3],[-8,-3],[-6,0],[-8,4],[-21,4]],'#955d39');rect(-19,-2,2,5,'#c7a263');rect(-7,-6,3,13,'#b4bdb4');poly([[-4,-3],[17,-3],[26,0],[17,4],[-4,4]],'#d6e0dd');line([[-3,0],[23,0]],'#819ba6',.8)}
 if(id==='pistol'){poly([[-16,-8],[19,-8],[22,-5],[21,0],[-3,0],[-5,12],[-15,12],[-12,-1],[-16,-1]],'#17272d');rect(-14,-7,34,4,'#81949a');rect(-14,-3,20,3,'#485c63');rect(-13,2,7,9,'#784f39');line([[1,0],[1,6],[-5,6]],'#a4b4af',1.3);rect(17,-10,2,2,'#b9c9c4');rect(-11,3,1,6,'#a37b53')}
 if(id==='hammer'){rect(-24,-2,41,4,'#715037');for(let i=-21;i<8;i+=5)line([[i,-2],[i+3,2]],'#bb9a69',.8);poly([[9,-11],[25,-11],[28,-7],[28,8],[24,12],[9,12],[6,8],[6,-7]],'#a7c7cf');line([[10,-9],[24,-9],[26,-6]],'#eff0d7',1.3);line([[10,9],[24,9]],'#607f8e',1.4);poly([[13,-5],[18,-8],[20,-3],[17,0],[22,4],[15,7]],'#dce7d4')}
 if(id==='spear'){line([[-27,0],[16,0]],'#826443',3);line([[-25,-.6],[15,-.6]],'#d5b972',.7);poly([[12,0],[19,-6],[29,0],[19,6]],'#d7d3a4');poly([[17,0],[27,0],[19,4]],'#8da5a2');rect(9,-2,4,4,'#cbb565')}
 if(id==='avenger'){rect(-17,-8,17,15,'#364c50');rect(-20,-5,4,10,'#7a8a82');rect(-7,6,5,8,'#202e30');rect(-3,-8,23,4,'#849b9c');rect(-3,-2,25,4,'#5d787f');rect(-3,4,23,4,'#9bafaa');rect(18,-10,5,20,'#253b40');rect(22,-7,3,3,'#bfd0c3');rect(22,-1,3,3,'#a9bdbb');rect(22,5,3,3,'#bfd0c3');river18Circle(-10,0,5,'#172a30');river18Circle(-10,0,2.4,'#a3b5ab');for(let i=-18;i<0;i+=4)rect(i,-11,2,3,'#d0b779')}
 if(id==='reload'){poly([[-13,-11],[11,-11],[13,13],[-11,13]],'#263b43');for(let i=-9;i<10;i+=5){rect(i,-7,3,15,'#d2b369');poly([[i,-7],[i+1.5,-11],[i+3,-7]],'#ebd89b')}line([[-17,5],[-21,0],[-17,-5]],'#dce8d1',2);line([[17,-5],[21,0],[17,5]],'#dce8d1',2)}
 ctx.restore();
}
function drawArmedNunAlly(id,x,y,index,now){
 const s=santina20,latest=[...s.shots].reverse().find(shot=>shot.actor===index),firing=latest&&s.elapsed-latest.born<180,throwing=latest&&['hammer','spear'].includes(latest.weapon)&&s.elapsed-latest.born<520;
 figure(id,x,y,.65,1,false,0,{plain:true,noPack:true,hands:{1:[8,-18],'-1':[-3,-18]},gripSides:[-1,1]});
 if(!throwing){drawNunWeapon(s.weapon,x+5.2,y-11.7,.3,-Math.PI/2);if(firing&&['pistol','avenger'].includes(s.weapon))poly([[x+3,y-20],[x+5,y-26],[x+7,y-20],[x+10,y-23],[x+7,y-18]],'#ffdd83')}
}

function reloadNunAvenger(){if(santina20.phase<5||santina20.avenger||santina20.reloads<=0)return;santina20.avenger=1174;santina20.reloads--;santina20.weapon='avenger';playEffect('tap');renderNunControls()}
function nunBossSize(){const t=santina20.bossElapsed;return t<10000?1.4:(t-10000)%15000<10000?.8:1.4}
function nunBossPosition(){const s=santina20,progress=Math.min(1,s.bossElapsed/(s.phase===5?75000:50000));return {x:100+Math.sin(s.bossElapsed/1900)*48,y:101+progress*46}}
function drawNunInferno(t){
 rect(0,0,200,147,'#641515');
 for(let i=0;i<28;i++){const x=(i*43)%200,y=28+(i*29)%117,f=.5+.5*Math.sin(t/95+i*2.7),h=7+f*10;poly([[x-4,y],[x-3,y-h*.5],[x-1,y-h],[x+1,y-h*.48],[x+3,y-h*.75],[x+5,y],[x,y+2]],'#c33c1e');poly([[x-2,y],[x,y-h*.65],[x+2,y-h*.3],[x+3,y]],'#ed8a28');line([[x,y],[x,y-h*.25]],'#ffd477',1.3)}
 for(let i=0;i<18;i++){const x=(i*31+Math.sin(t/500+i)*3)%200,y=147-((t/35+i*13)%143);rect(x,y,1,2,'#eea149')}
}
function fireNunWeapon(){const s=santina20,w=nunWeapons[s.weapon];if((w.phase??1)>s.phase||!nunAim||s.elapsed-nunLastShot<w.cooldown||w.ammo&&s[w.ammo]<=0)return;const actor=s.shotSerial%3,origin=[28,75,122][actor]+5.2,oy=173.3,dx=nunAim.x-origin,dy=nunAim.y-oy;if(Math.hypot(dx,dy)<.01)return;
 const edge=Math.min(...[dx>0?(200-origin)/dx:dx<0?-origin/dx:Infinity,dy>0?(190-oy)/dy:dy<0?-oy/dy:Infinity].filter(v=>v>=0));
 const tx=origin+dx*edge,ty=oy+dy*edge;
 const distance=(e,size,boss=false)=>{let near=0,far=edge;for(const [o,d,lo,hi] of [[origin,dx,e.x-(boss?17:10)*size,e.x+(boss?17:10)*size],[oy,dy,e.y-(boss?72:36)*size,e.y+2*size]]){if(Math.abs(d)<.00001){if(o<lo||o>hi)return Infinity}else{const a=(lo-o)/d,b=(hi-o)/d;near=Math.max(near,Math.min(a,b));far=Math.min(far,Math.max(a,b));if(near>far)return Infinity}}return near};
 let target=null,nearest=Infinity;for(const e of s.phase>=5?[nunBossPosition()]:s.enemies){const d=distance(e,s.phase>=5?nunBossSize():{D:.72,C:.85,B:1,A:1.15,S:1.32}[e.rank],s.phase>=5);if(d<nearest){nearest=d;target=e}}
 nunLastShot=s.elapsed;if(w.ammo)s[w.ammo]--;s.shotSerial++;s.shots.push({actor,x:origin,y:oy,tx,ty,born:s.elapsed,weapon:s.weapon});
 if(target&&s.phase>=5){s.bossHealth=Math.max(s.phase===5?1:0,s.bossHealth-w.damage*2);const size=nunBossSize(),hitX=origin+dx*nearest,hitY=oy+dy*nearest;
 s.bossImpact={x:hitX,y:hitY,born:s.elapsed};s.bossWounds??=[];s.bossWounds.push({x:Math.max(-10,Math.min(10,(hitX-target.x)/size)),y:Math.max(-49,Math.min(-16,(hitY-target.y)/size)),seed:s.shotSerial,born:s.elapsed});if(s.bossWounds.length>70)s.bossWounds.shift();
 s.screenBlood??=[];if(s.shotSerial%3===0){s.screenBlood.push({x:(s.shotSerial*47)%200,y:(s.shotSerial*31)%190,r:2+s.shotSerial%6});if(s.screenBlood.length>65)s.screenBlood.shift()}
 }else if(target){target.hp-=w.damage;target.y=Math.max(15,target.y-1.6);target.hurt=180;if(target.hp<=0){s.enemies=s.enemies.filter(e=>e!==target);s.kills++;if(s.phase===4&&s.kills===50){s.pistol=50;s.hammer=200;s.spear=600;s.spawnClock=0;playEffect('success')}if(target.rank==='S')s.sKills++;s.smoke.push({x:target.x,y:target.y,born:s.elapsed})}}if(s.shotSerial%5===0||s.weapon!=='avenger')playEffect('laser');renderNunControls();checkNunVictory()}
function checkNunVictory(){const s=santina20;if(s.phase<=3&&s.kills>=nunPhaseGoals[s.phase-1]){nunHeld=false;if(s.phase===3)startNunPhase(4);else showNunGift()}else if(s.phase===4&&s.sKills>=20){nunHeld=false;showNunGift()}else if(s.phase===6&&s.bossHealth<=0){nunHeld=false;showNunCelebration()}}
function tickNun20(now,elapsed){if(screen!=='nun20')return;const s=santina20,dt=Math.min(100,Math.max(0,elapsed));s.elapsed+=dt;if(s.phase<5&&s.weapon==='avenger')s.weapon='pistol';if(nunHeld){const w=nunWeapons[s.weapon];if(s.elapsed-nunLastShot>200)nunLastShot=s.elapsed-w.cooldown;for(let i=0;i<8&&nunHeld&&screen==='nun20'&&s.elapsed-nunLastShot>=w.cooldown;i++){const previous=nunLastShot,phase=s.phase;fireNunWeapon();if(screen!=='nun20'||s.phase!==phase)return;nunLastShot=previous+w.cooldown}}if(screen!=='nun20')return;if(s.phase<5){s.spawnClock+=dt;const waveDelay=s.phase===4?(s.kills>=50?8000:5000):1200;if(s.spawnClock>=waveDelay){s.spawnClock-=waveDelay;spawnNunWave()}for(const e of s.enemies){e.y+=dt*(.0034+s.phase*.0013+(s.phase===4?Math.min(s.elapsed,30000):s.elapsed)/1000*.000024)*(e.rank==='S'?.9:1)*(s.phase===4?.75:1);if(!Number.isFinite(e.vx))e.vx=(e.id%2?1:-1)*(.012+s.phase*.002);e.x+=e.vx*dt*(e.rank==='S'?.7:1);if(e.x<13||e.x>187){e.x=Math.max(13,Math.min(187,e.x));e.vx=-e.vx}e.hurt=Math.max(0,e.hurt-dt)}if(s.enemies.some(e=>e.y>=147))return showNunOver()}else{s.bossElapsed+=dt;if(s.phase===5&&s.bossElapsed>=30000){nunHeld=false;return showDevilIntro()}if(s.bossElapsed>=(s.phase===5?75000:50000))return showNunOver();renderNunControls(true)}s.shots=s.shots.filter(x=>s.elapsed-x.born<650);s.smoke=s.smoke.filter(x=>s.elapsed-x.born<600);drawNunGame(now)}
function drawNunBoss(boss,now){
 const s=santina20,size=nunBossSize(),damage=1-s.bossHealth/(s.phase===5?120000:150000),lost=damage>=.75?3:damage>=.5?2:damage>=.25?1:0;
 ctx.save();ctx.translate(boss.x,boss.y);ctx.scale(size,size);
 // Clip away limbs as health thresholds are crossed, without gore.
 const mask=new Path2D();mask.rect(-60,-100,120,110);if(lost>=1)mask.rect(-24,-43,12,35);if(lost>=2)mask.rect(12,-43,12,35);if(lost>=3)mask.rect(-12,-14,12,20);ctx.clip(mask,'evenodd');drawCleric(0,0,1,s.phase===6,now);
 for(const wound of s.bossWounds??[]){river18Circle(wound.x,wound.y,1.8,'#722331');river18Circle(wound.x,wound.y,1,'#21191e');line([[wound.x,wound.y+1],[wound.x+.4,wound.y+4]],'#a52a38',.55)}ctx.restore();
 for(const wound of s.bossWounds??[]){const age=s.elapsed-wound.born;if(age<350){const p=age/350,x=boss.x+wound.x*size,y=boss.y+wound.y*size;ctx.save();ctx.globalAlpha=1-p;for(let i=0;i<9;i++){const a=i*2.4+wound.seed;river18Circle(x+Math.cos(a)*p*19,y+Math.sin(a)*p*16+p*p*8,1.8*(1-p)+.4,i%2?'#b82e3d':'#7e2331')}ctx.restore()}}

 if(lost>(s.bossLost??0)){s.bossLost=lost;s.bossFall={born:s.elapsed,side:lost===1?-1:1,leg:lost===3}}
 if(s.bossFall&&s.elapsed-s.bossFall.born<900){const f=(s.elapsed-s.bossFall.born)/900;ctx.save();ctx.translate(boss.x+s.bossFall.side*(22+f*20),boss.y-20+f*30);ctx.rotate(f*5);rect(-2,-6,4,12,s.phase===6?'#392329':'#ae3037');ctx.restore()}
 if(s.bossImpact&&s.elapsed-s.bossImpact.born<140){const hit=s.bossImpact;for(let i=0;i<6;i++){const a=i*Math.PI/3;line([[hit.x,hit.y],[hit.x+Math.cos(a)*5,hit.y+Math.sin(a)*5]],i%2?'#fff5b0':'#ff9648',1.2)}}
 const cycle=s.bossElapsed<10000?s.bossElapsed:(s.bossElapsed-10000)%15000;if(s.bossElapsed>=10000&&(cycle<500||Math.abs(cycle-10000)<500)){for(let i=0;i<9;i++)river18Circle(boss.x+Math.sin(i*3+now/150)*24,boss.y-30+Math.cos(i*2+now/180)*30,1.3,'#dc9cf5')}
}
function drawNunGame(now){const s=santina20;ctx.setTransform(density,0,0,density,0,0);rect(0,0,200,147,'#000000');if(s.phase===6)drawNunInferno(now);rect(0,147,200,43,'#617e48');for(const e of s.enemies){const size={D:.72,C:.85,B:1,A:1.15,S:1.32}[e.rank];drawNun(e.x,e.y,size,e.rank,now,e.hurt>0);rect(e.x-7,e.y-36*size,14*e.hp/e.max,1.3,'#bde29a');}if(s.phase>=5){const boss=nunBossPosition();drawNunBoss(boss,now);rect(25,7,150,5,'#56364c');rect(25,7,150*s.bossHealth/(s.phase===5?120000:150000),5,s.phase===5?'hsl('+Math.max(0,s.bossHealth/120000)*110+',55%,50%)':'hsl('+(280-60*s.bossHealth/150000)+',60%,55%)')}
 ctx.save();ctx.globalAlpha=.3;for(const stain of s.screenBlood??[]){river18Circle(stain.x,stain.y,stain.r,'#8e2332');for(let i=0;i<4;i++)river18Circle(stain.x+Math.sin(i*3)*stain.r*1.6,stain.y+Math.cos(i*2)*stain.r*1.4,.8,'#9b2938');line([[stain.x,stain.y],[stain.x+.5,stain.y+stain.r*2.4]],'#8e2332',1)}ctx.restore();line([[0,147],[200,147]],'#fff9e8',1.7);for(const [i,id] of [3,2,0].entries())drawArmedNunAlly(id,28+i*47,185,i,now);drawAnayoWalkingRaven({x:170,y:184,dir:-1},now);
 for(const shot of s.shots){const p=Math.min(1,(s.elapsed-shot.born)/260),back=['hammer','spear'].includes(shot.weapon)&&p>.5,f=back?(1-p)*2:['hammer','spear'].includes(shot.weapon)?p*2:p,x=shot.x+(shot.tx-shot.x)*f,y=shot.y+(shot.ty-shot.y)*f;if(shot.weapon==='hammer'){ctx.save();ctx.translate(x,y);ctx.rotate(p*12);rect(-1,-4,2,9,'#806d50');rect(-4,-6,8,4,'#c1d3d2');ctx.restore()}else if(shot.weapon==='spear')line([[x,y+7],[x,y-7]],'#d7bd75',1.5);else line([[x,y+2],[x,y-2]],shot.weapon==='dagger'?'#d8dfce':'#f4db8b',1)}for(const m of s.smoke){ctx.save();ctx.globalAlpha=1-(s.elapsed-m.born)/600;for(let i=0;i<5;i++)river18Circle(m.x+Math.sin(i*3)*6,m.y-6-i*2-(s.elapsed-m.born)/70,2+i*.4,'#d2d7c6');ctx.restore()}}
function showNunGift(){const p=santina20.phase,words=p===1?'Creo que necesitarás ayuda divina. Odín te hace entrega de Mjölnir, el martillo de Thor.':p===2?'Creo que aún necesitarás más ayuda divina. Odín te hace entrega de Gungnir, su lanza más preciada.':'Odín ya no te va a ayudar más, pero como sois amigos de Pilo, yo os ayudaré. Tomad esta GAU-8/A Avenger que me he encontrado por ahí.';nunStory('gift',words,'crow',[[p===1?'COGER MARTILLO':p===2?'COGER LANZA':'COGER METRALLETA',()=>p===4?showCardinalIntro():startNunPhase(p+1)]])}
function showCardinalIntro(){nunStory('cardinalIntro','Vítor, apóstata, acabaste con todas las monjas de Cuadonga, pero ahora conocerás la ira de Dios.','cardinal',[['¡VAMOS!',()=>startNunPhase(5)]])}
function showDevilIntro(){nunStory('devilIntro','Si la ira de Dios no acaba contigo, entonces conocerás la ira de Satanás.','devil',[['¡VAMOS!',()=>{santina20.phase=6;santina20.bossLost=0;santina20.bossImpact=null;santina20.bossFall=null;santina20.bossWounds=[];santina20.bossElapsed=0;santina20.bossHealth=150000;mountNunGame()}]])}
function showNunOver(){nunHeld=false;santina20.part='game';specialScene('GAME OVER','Las monjas han alcanzado la línea blanca.',t=>{drawNunGame(t);rect(0,0,200,190,'rgba(0,0,0,'+Math.min(1,t/1100)+')')},[['REINTENTAR',()=>startNunPhase(santina20.phase===6?5:santina20.phase)],['ME RINDO',cover]],false,'anayo-portrait',190)}
function showNunCelebration(){
 if(typeof completeMinigame==='function'&&completeMinigame('nuns'))return;santina20.part='celebration';specialScene('','',t=>{drawCuadongaBasilica(t);for(const [i,id] of [3,2,0].entries())figure(id,50+i*50,165-(t<5000?Math.abs(Math.sin(t/500*Math.PI))*11:0),1,1,false,0,{plain:true,noPack:true});drawAnayoWalkingRaven({x:100+Math.sin(t/400)*75,y:65+Math.cos(t/300)*30,dir:Math.cos(t/400)>0?1:-1},t);for(let i=0;i<8;i++){const p=Math.min(1,t/1500);ctx.save();ctx.globalAlpha=1-p;river18Circle(100+Math.sin(i)*p*45,75+Math.cos(i)*p*30,8,'#895899');ctx.restore()}},[],false,'anayo-portrait',180);sceneCue={delay:5000,action:showNunReward}}
function showNunReward(){globalThis.musicCue?.('nuns');santina20.part='reward';specialScene('','¡Hemos vencido! ¡Viva la apostasía!',t=>{drawCuadongaBasilica(t);ctx.save();ctx.translate(100,146-Math.abs(Math.sin(t/180))*12);ctx.scale(Math.cos(t/700),1);figure(3,0,0,1.8,1,false,Math.sin(t/100)*3,{plain:true,noPack:true});ctx.restore();llamesConfetti(t)},[['A CUADONGA',showPromiseIntro],['GUARDAR',saveSantina20]],false,'anayo-portrait nun-reward',180);playEffect('success')}
