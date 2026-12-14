// Minijuego 15 · fixed bedside laser, aim on the semicircle and release to shoot.
let mosquito15=null;
function validMosquito15(s){return s&&[s.elapsed,s.spawn,s.angle,s.ammo,s.lives,s.kills].every(Number.isFinite)&&s.elapsed>=0&&s.elapsed<=120000&&s.ammo>=0&&s.ammo<=100&&s.lives>0&&s.lives<=3&&s.kills>=0&&s.kills<28&&Array.isArray(s.targets)&&s.targets.length<=70&&s.targets.every(m=>[m.x,m.y,m.base,m.age,m.phase].every(Number.isFinite))}
function mosquito15Snapshot(){return JSON.parse(JSON.stringify(mosquito15))}
function startMosquito15(save){
 setLlamesChapter('laserGame');mosquito15=validMosquito15(save)?JSON.parse(JSON.stringify(save)):{elapsed:0,spawn:0,angle:0,ammo:100,lives:3,kills:0,targets:[],beam:null,ended:false};mosquito15.ended=false;
 screen='mosquito15';app.dataset.screen=screen;
 app.innerHTML='<section class="mosquito-game"><header class="mosquito-toolbar"><span class="laser-lives" aria-label="Vidas"></span><span class="laser-time" aria-label="Tiempo restante"></span><span class="laser-ammo" aria-label="Disparos restantes"></span><span class="laser-left" aria-label="Mosquitos restantes"></span></header>'+exitButton()+'<div class="mosquito-stage">'+canvas(200,280,'Láser antimosquitos: arrastra el mando semicircular para apuntar y suelta para disparar')+'<p class="mosquito-feedback" role="status" aria-live="polite"></p></div><p class="save-feedback" role="status"></p></section>';
 prepareCanvas();const c=app.querySelector('canvas');c.tabIndex=0;let active=null;
 const point=e=>{const b=c.getBoundingClientRect(),scale=Math.min(b.width/200,b.height/280);return {x:(e.clientX-b.left-(b.width-200*scale)/2)/scale,y:(e.clientY-b.top-(b.height-280*scale)/2)/scale}};
 const aim=e=>{const p=point(e);mosquito15.angle=Math.max(-45,Math.min(45,(p.x-100)/49*45));refreshMosquito15Hud()};
 c.onpointerdown=e=>{const p=point(e);if(p.y<210||p.y>278||p.x<40||p.x>160||mosquito15.ended)return;active=e.pointerId;c.setPointerCapture(e.pointerId);c.focus();aim(e);e.preventDefault()};
 c.onpointermove=e=>{if(active===e.pointerId)aim(e)};c.onpointerup=e=>{if(active!==e.pointerId)return;aim(e);active=null;fireMosquito15()};c.onpointercancel=()=>{active=null};
 c.onkeydown=e=>{if(['ArrowLeft','ArrowRight',' ','Enter'].includes(e.key))e.preventDefault();if(e.key==='ArrowLeft')mosquito15.angle=Math.max(-45,mosquito15.angle-3);if(e.key==='ArrowRight')mosquito15.angle=Math.min(45,mosquito15.angle+3);if((e.key===' '||e.key==='Enter')&&!e.repeat)fireMosquito15();refreshMosquito15Hud()};
 app.querySelector('.leave').onclick=confirmExit;refreshMosquito15Hud();drawMosquito15();c.focus();window.scrollTo(0,0);
}
function refreshMosquito15Hud(){
 app.querySelector('.laser-lives').textContent='♥'.repeat(mosquito15.lives)+'♡'.repeat(3-mosquito15.lives);
 const seconds=Math.max(0,Math.ceil((120000-mosquito15.elapsed)/1000));app.querySelector('.laser-time').textContent='◷ '+Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');app.querySelector('.laser-ammo').textContent='ϟ '+mosquito15.ammo;app.querySelector('.laser-left').textContent='🦟 '+(28-mosquito15.kills);
}
function spawnMosquito15(){const base=53+Math.random()*94;mosquito15.targets.push({base,x:base,y:20,age:0,phase:Math.random()*Math.PI*2})}
function fireMosquito15(){
 if(!mosquito15||mosquito15.ended||mosquito15.ammo<=0)return;
 mosquito15.ammo--;const a=mosquito15.angle*Math.PI/180,dx=Math.sin(a),dy=-Math.cos(a),candidates=[];
 for(const m of mosquito15.targets){const vx=m.x-100,vy=m.y-190,along=vx*dx+vy*dy,across=Math.abs(vx*dy-vy*dx);if(along>0&&along<240&&across<7)candidates.push({m,d:along})}
 candidates.sort((a,b)=>a.d-b.d);const hit=candidates[0]?.m;
 if(hit){mosquito15.targets=mosquito15.targets.filter(m=>m!==hit);mosquito15.kills++;playEffect('success')}else playEffect('laser');
 mosquito15.beam={angle:mosquito15.angle,at:mosquito15.elapsed,hit:hit?{x:hit.x,y:hit.y}:null};refreshMosquito15Hud();
 if(mosquito15.kills>=28){finishMosquito15(true);return}if(mosquito15.ammo===0)finishMosquito15(false,'Te has quedado sin disparos.');
}
function tickMosquito15(now,elapsed){
 if(!mosquito15||mosquito15.ended)return;
 const dt=Math.max(0,Math.min(250,elapsed));mosquito15.elapsed+=dt;mosquito15.spawn+=dt;
 while(mosquito15.spawn>=1000){mosquito15.spawn-=1000;spawnMosquito15()}
 if(Math.floor(mosquito15.elapsed/550)!==mosquito15.buzzBeat){mosquito15.buzzBeat=Math.floor(mosquito15.elapsed/550);playEffect('mosquito')}
 let bites=0;
 for(const m of mosquito15.targets){m.age+=dt*4;m.y+=dt*.042;const convergence=Math.min(1,(m.y-20)/175);m.x=m.base+(100-m.base)*convergence+Math.sin(m.age/380+m.phase)*8*(1-convergence*.6);if(m.y>=184)bites++}
 if(bites){mosquito15.targets=mosquito15.targets.filter(m=>m.y<184);mosquito15.lives=Math.max(0,mosquito15.lives-bites);mosquito15.biteUntil=mosquito15.elapsed+900;mosquito15.bumpUntil=mosquito15.elapsed+2000;playEffect('slap');app.querySelector('.mosquito-feedback').textContent='¡Te han picado!'}
 refreshMosquito15Hud();if(mosquito15.lives<=0){finishMosquito15(false,'Te has quedado sin vidas.');return}if(mosquito15.elapsed>=120000){finishMosquito15(false,'Se ha terminado el tiempo.');return}drawMosquito15();
}
function drawNightMosquito(x,y,t,scale=1){
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);const wing=Math.sin(t/45)*3;
 ctx.beginPath();ctx.ellipse(-3,-2,4,1.3+Math.abs(wing)*.3,-.6,0,Math.PI*2);ctx.ellipse(3,-2,4,1.3+Math.abs(wing)*.3,.6,0,Math.PI*2);ctx.fillStyle='rgba(190,216,221,.65)';ctx.fill();
 line([[0,-3],[0,4]],'#25272c',2);line([[0,4],[0,8]],'#1b2028',.6);for(const d of [-1,1]){line([[0,0],[d*5,2],[d*7,5]],'#1c2730',.6);line([[0,2],[d*4,5],[d*5,8]],'#1c2730',.6)}ctx.restore();
}
function drawMosquito15(){
 const t=mosquito15.elapsed;ctx.setTransform(density,0,0,density,0,0);rect(0,0,200,280,'#132236');
 for(let y=8;y<185;y+=15)for(let x=0;x<200;x+=28)rect(x+(y%30?12:0),y,26,13,'#192a3c');
 rect(145,23,37,48,'#6b5948');rect(148,26,31,42,'#263b50');line([[163,26],[163,68]],'#87947d',1);poly([[145,23],[138,29],[138,73],[145,69]],'#6b5948');
 rect(0,198,200,82,'#1a2c39');for(let i=0;i<5;i++)line([[0,206+i*17],[200,206+i*17]],'#223747',.6);
 // The hand rests below a fixed laser; only the barrel rotates.
 poly([[74,220],[73,202],[77,190],[83,188],[86,197],[86,184],[90,181],[94,185],[95,198],[99,184],[104,183],[108,189],[107,201],[116,193],[121,195],[124,202],[115,216],[112,228]],t<(mosquito15.biteUntil??0)?'#d34d48':'#bb8c65');
 if(t<(mosquito15.bumpUntil??0)){ctx.beginPath();ctx.arc(79,207,4.2,0,Math.PI*2);ctx.fillStyle='#a8353c';ctx.fill();ctx.beginPath();ctx.arc(78.4,206.2,3.2,0,Math.PI*2);ctx.fillStyle='#ee7b70';ctx.fill();ctx.beginPath();ctx.arc(77.5,205.2,1.1,0,Math.PI*2);ctx.fillStyle='#ffd2aa';ctx.fill();}
 rect(85,199,31,10,'#273b48');ctx.beginPath();ctx.arc(100,196,14,0,Math.PI*2);ctx.fillStyle='#77918c';ctx.fill();
 ctx.save();ctx.translate(100,190);ctx.rotate(mosquito15.angle*Math.PI/180);rect(-5,-28,10,29,'#536c73');rect(-3,-31,6,9,'#a8c9bd');rect(-6,-19,12,4,'#a78d58');ctx.restore();
 for(const m of mosquito15.targets)drawNightMosquito(m.x,m.y,t+m.phase*100,1);
 if(mosquito15.beam&&t-mosquito15.beam.at<160){const b=mosquito15.beam,a=b.angle*Math.PI/180,end=b.hit??{x:100+Math.sin(a)*240,y:190-Math.cos(a)*240};line([[100,190],[end.x,end.y]],'#85e4df',3);line([[100,190],[end.x,end.y]],'#f6fff4',.9)}
 // A semicircular tactile control, separate from the firing zone.
 ctx.beginPath();ctx.arc(100,265,49,Math.PI,0);ctx.lineTo(149,265);ctx.closePath();ctx.fillStyle='#2e4854';ctx.fill();ctx.strokeStyle='#7fa4aa';ctx.lineWidth=1;ctx.stroke();
 for(const angle of [-45,-30,-15,0,15,30,45]){const xx=100+angle/45*44;line([[xx,259],[xx,angle%30?254:250]],'#bed3cb',.7)}
 const knob=100+mosquito15.angle/45*44;line([[100,265],[knob,230]],'#e5c071',1.8);ctx.beginPath();ctx.arc(knob,233,6,0,Math.PI*2);ctx.fillStyle='#e7c879';ctx.fill();avLabel('−45°',53,276,'#c7d7d0',4);avLabel('+45°',147,276,'#c7d7d0',4);avLabel(Math.round(mosquito15.angle)+'°',100,245,'#fff0c8',5);
}
function finishMosquito15(won,reason=''){
 if(mosquito15.ended)return;mosquito15.ended=true;if(won){showMosquito15Clear();return}
 specialScene('GAME OVER',reason,t=>{drawMiguelLaserBed(t,true);rect(0,0,200,180,'rgba(0,0,0,'+Math.min(1,t/1200)+')')},[['REINTENTAR',()=>startMosquito15()],['ME RINDO',cover]],true,'anayo-portrait',180);const b=app.querySelector('.story-buttons');b.hidden=true;sceneCue={delay:1300,action:()=>b.hidden=false};
}
soundProfiles.laser=[1300,180,.15,'sawtooth'];
