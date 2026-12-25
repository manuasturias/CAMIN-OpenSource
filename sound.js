// Cada dígito representa un grado de la escala. El guion prolonga la nota.
const caminScores=[
 // Recorriendo sendas · letra y música de Pilo. Introducción en Si bemol mayor.
 // Cada línea dura dos pulsos. El 4 corresponde a Si♭4, el 5 a Do5.
 {name:'Recorriendo sendas',style:'sendas',beat:15/86.1,
  scale:[65,67,69,70,72,74,75,77,79,81,82],roots:'4441111444411114'.repeat(2),
  melody:[
   '4--56---','654-----','4--567-6','5-------',
   '5--667-6','5-------','56766753','4-------',
   '8--56---','684-----','4844457-','565---35',
   '5--667--','765-----','5-6776-5','4-------',
   '4--56---','654-----','4--567-6','5-----35',
   '5--667-6','5----.35','56766753','4-----56',
   '8--56---','684---54','4844457-','565---35',
   '5--667--','765---35','5-6776-5','4----.34'
  ]},
 {name:'Piedras Blancas',beat:.337,scale:[59,61,62,64,66,67,69,71,73,74],roots:'1654145316346751',
 melody:['..3-5--.','8---.65-','2--.3-2-','1-----..','.35-..78','6---5-3-','2--.5--.','3-----..',
 '8--.9-8-','6---..56','7--.5-3-','4-----..','6-8-.9-8','7---.5-3','2--.3-2-','1-------']},
 {name:'Estación de Avilés',beat:.237,scale:[60,62,64,65,67,69,71,72,74,76],roots:'1645312516456251',
 melody:['3.5-.853','6-..3.1.','4.6-.864','5-.2--..','3.5-.753','8-.5.3..','2.4-6.8.','7---..52',
 '3.5-.89-','8-.6.5..','4.6-.864','5-.7--..','8.6-.531','2-4-.6..','5.2-3.2.','1---..1.']}
];
const caminMix={master:80,fx:85,music:50};
try{
 const saved=JSON.parse(localStorage.getItem('camin.mix.v1'));
 for(const k in caminMix)if(Number.isInteger(saved?.[k])&&saved[k]>=0&&saved[k]<=100)caminMix[k]=saved[k];
}catch{}
let lastRendered,caminBuses,caminPlaying;
function initCaminMix(){
 caminBuses={master:audio.createGain(),fx:audio.createGain(),music:audio.createGain()};
 for(const k in caminBuses){
  caminBuses[k].gain.value=caminMix[k]/100;
  caminBuses[k].connect(k==='master'?audio.destination:caminBuses.master);
 }
}
let scoreWorker,requestedScore;
function readyScore(id,samples){
 try{
 if(requestedScore!==id||caminPlaying?.id===id)return;
 const score=caminScores[id],buffer=audio.createBuffer(1,samples.length,22050);
 buffer.getChannelData(0).set(samples);
 // Conservar solo la pista actual y la anterior para limitar el uso de memoria.
 for(const other of caminScores)if(other!==lastRendered)delete other.buffer;
 lastRendered=score;
 score.buffer=buffer;
 if(currentScore()===id&&soundEnabled)startCaminLoop(id);
 }catch{}
}
function startCaminLoop(id){
 const source=audio.createBufferSource(),fade=audio.createGain();
 source.buffer=caminScores[id].buffer;source.loop=true;
 fade.gain.value=0;source.connect(fade).connect(caminBuses.music);
 fade.gain.setTargetAtTime(1,audio.currentTime,.07);source.start();
 caminPlaying={id,source,fade};
}
function workerFallback(){
 scoreWorker?.terminate();scoreWorker=null;
 const id=requestedScore;
 if(id!==undefined&&!caminScores[id].buffer)readyScore(id,synthCamin(id,caminScores[id]));
}
function syncCaminScore(){
 try{
 if(!caminBuses)return;
 const id=soundEnabled?currentScore():undefined;
 if(id===requestedScore)return;
 requestedScore=id;
 if(caminPlaying){
  caminPlaying.fade.gain.setTargetAtTime(0,audio.currentTime,.065);
  caminPlaying.source.stop(audio.currentTime+.36);caminPlaying=null;
 }
 if(id===undefined)return;
 if(caminScores[id].buffer)return startCaminLoop(id);
 try{
  if(scoreWorker===undefined){
   scoreWorker=new Worker('synth.js?v=sendas432');
   scoreWorker.onmessage=({data})=>readyScore(data.id,data.samples);
   scoreWorker.onerror=workerFallback;
  }
  if(scoreWorker)scoreWorker.postMessage({id,score:caminScores[id]});
  else workerFallback();
 }catch{workerFallback()}
 }catch{}
}
document.addEventListener('visibilitychange',()=>{
 if(!audio||!soundEnabled)return;
 if(document.hidden)audio.suspend().catch(()=>{});
 else audio.resume().catch(()=>{});
});
let soundEnabled=false,coverAudioStarted=false;
function beginCoverMusic(){
 if(!coverAudioStarted){
  coverAudioStarted=true;
  setGameSound(true);
 }
 syncCaminScore();
}
// Reintentar desde un gesto real cuando el navegador suspenda el audio inicial.
function unlockCoverMusic(event){
 if(screen!=='cover'||!soundEnabled||audio?.state==='running'||event.target.closest?.('.cover-music'))return;
 setGameSound(true);
}
for(const type of ['pointerdown','touchend','keydown'])document.addEventListener(type,unlockCoverMusic,{passive:true});
let audio, ambience, ambienceGain, crowBuffer, crowPending=false, lastFootstep=0;
const soundProfiles={
 puff:[105,42,.31,'sawtooth'],
 tap:[500,260,.09,'triangle'],step:[105,53,.09,'triangle'],coins:[1500,940,.28,'triangle'],
 success:[440,930,.32,'triangle'],door:[165,65,.22,'triangle'],
 statueCrash:[65,950,.9,'sawtooth'],alarm:[980,1450,2,'square'],
 dog:[210,90,.16,'square'],engine:[68,126,.75,'triangle'],paper:[220,760,.10,'triangle'],
 rattle:[95,42,.30,'square'],slap:[285,48,.13,'triangle'],photo:[830,82,.11,'square'],
 phone:[440,410,.32,'sine'],mosquito:[720,490,.72,'sawtooth']
};
function setGameSound(enabled){
 soundEnabled=enabled;
 if(!enabled){try{crowPending=false;syncCaminScore();if(ambienceGain){ambienceGain.lastVolume=null;ambienceGain.gain.value=0}if(caminBuses){caminBuses.master.gain.cancelScheduledValues(audio.currentTime);caminBuses.master.gain.value=0;}}catch{}return}
 try{
  if(!audio){
   const Audio=window.AudioContext||window.webkitAudioContext;
   if(!Audio)return;
   audio=new Audio();initCaminMix();
   audio.addEventListener('statechange',flushCrow);
   const buffer=audio.createBuffer(1,audio.sampleRate*2,audio.sampleRate);
   const samples=buffer.getChannelData(0);
   let drift=0;
   for(let i=0;i<samples.length;i++){drift=(drift+(Math.random()*2-1)*.033)*.96;samples[i]=drift}
   ambience=audio.createBufferSource();ambience.buffer=buffer;ambience.loop=true;
   ambienceGain=audio.createGain();ambienceGain.gain.value=0;
   ambience.connect(ambienceGain).connect(caminBuses.fx);ambience.start();
  }
  caminBuses.master.gain.value=caminMix.master/100;
  audio.resume().then(flushCrow).catch(()=>{});
 }catch{}
}
function createCrowBuffer(){
 const rate=audio.sampleRate,buffer=audio.createBuffer(1,Math.ceil(rate*.68),rate);
 const samples=buffer.getChannelData(0);
 let phase=0,noise=0,previous=0,seed=211;
 for(const [start,duration,pitch,volume] of [[0,.29,440,1],[.34,.31,400,.86]]){
  const first=Math.round(start*rate),length=Math.round(duration*rate);
  for(let i=0;i<length;i++){
   const t=i/rate,p=i/length;
   const envelope=Math.min(1,t/.022)*Math.pow(1-p,.75);
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   noise=.61*noise+.39*(seed/2147483648-1);
   phase+=2*Math.PI*(pitch-155*p+40*Math.sin(p*Math.PI)+80*noise)/rate;
   const voice=.48*Math.sin(phase)+.29*Math.sin(phase*2)+.23*Math.sin(phase*3)+.12*Math.sin(phase*5);
   const rattle=.62+.38*Math.sin(2*Math.PI*67*t);
   const rasp=noise-previous*.65;
   previous=noise;
   samples[first+i]=volume*envelope*(voice*rattle*.48+rasp*.65);
  }
 }
 return buffer;
}
function flushCrow(){
 if(!crowPending||!soundEnabled||audio?.state!=='running')return;
 crowPending=false;
 // A failed audio effect must never interrupt the interaction that triggered it.
 try{
  const source=audio.createBufferSource();
  source.buffer=crowBuffer??=createCrowBuffer();
  source.connect(caminBuses.fx);
  source.start();
 }catch{}
}
function playEffect(kind='tap'){
 try{
 if(!soundEnabled||!audio)return;
 if(kind==='crow'){
  crowPending=true;
  if(audio.state==='running')flushCrow();
  else audio.resume().then(flushCrow).catch(()=>{});
  return;
 }
 if(audio.state!=='running')return;
 const [high,low,duration,wave]=soundProfiles[kind]??soundProfiles.tap;
 const time=audio.currentTime,osc=audio.createOscillator(),gain=audio.createGain();
 osc.type=wave;osc.frequency.setValueAtTime(high,time);osc.frequency.exponentialRampToValueAtTime(low,time+duration);
 gain.gain.setValueAtTime(.001,time);
 gain.gain.exponentialRampToValueAtTime(kind==='mosquito'?.085:wave==='square'||wave==='sawtooth'?.028:.075,time+.025);
 gain.gain.exponentialRampToValueAtTime(.001,time+duration);
 if(kind==='mosquito'){const flutter=audio.createOscillator(),depth=audio.createGain();flutter.frequency.value=31;depth.gain.value=26;flutter.connect(depth).connect(osc.frequency);flutter.start(time);flutter.stop(time+duration+.02)}
 osc.connect(gain).connect(caminBuses.fx);osc.start(time);osc.stop(time+duration+.02);
 }catch{}
}
function updateGameAmbience(){
 try{
 if(!soundEnabled||!ambienceGain)return;
 syncCaminScore();
 const volumes={welcome:.17,game:.10,aviles:.17,chase:.4,inside:.28};
 const volume=volumes[screen]??0;
 if(ambienceGain.lastVolume!==volume){
  ambienceGain.lastVolume=volume;
  ambienceGain.gain.setTargetAtTime(volume,audio.currentTime,.24);
 }
 }catch{}
}
function playGuitarRiff(){
 try{
 if(!soundEnabled||audio?.state!=='running')return;
 const music=caminBuses.music.gain;
 music.cancelScheduledValues(audio.currentTime);
 music.setTargetAtTime(caminMix.music/500,audio.currentTime,.025);
 music.setTargetAtTime(caminMix.music/100,audio.currentTime+1.86,.08);
 const rate=audio.sampleRate,buffer=audio.createBuffer(1,Math.ceil(rate*1.95),rate);
 const samples=buffer.getChannelData(0);
 for(const [offset,fret,duration] of [[0,0,.13],[.16,0,.13],[.32,3,.22],[.58,5,.22],[.85,3,.16],[1.03,0,.17],[1.24,7,.67]]){
  const root=82.41*2**(fret/12);
  for(let i=0;i<Math.floor(rate*duration);i++){
   const t=i/rate,phase=2*Math.PI*root*t;
   const strings=Math.sin(phase)+.68*Math.sin(phase*1.498)+.36*Math.sin(phase*2)+.16*Math.sin(phase*5);
   const envelope=Math.min(t/.007,1,(duration-t)/.045)*Math.exp(-t*2.7);
   samples[Math.round(offset*rate)+i]=Math.tanh(strings*2.8)*envelope*.23;
  }
 }
 const riff=audio.createBufferSource(),cabinet=audio.createBiquadFilter();
 riff.buffer=buffer;cabinet.type='lowpass';cabinet.frequency.value=2700;
 const solo=audio.createGain();solo.gain.value=caminMix.music/100;
 riff.connect(cabinet).connect(solo).connect(caminBuses.master);riff.start();
 }catch{}
}
function showSoundMenu(){
 screen='sound';app.dataset.screen=screen;
 app.innerHTML='<section class="save-menu sound-menu mix-open"><div class="sound-art" aria-hidden="true"><span>♪</span><span>♫</span><span>♪</span><svg viewBox="0 0 100 100"><path d="M15 58v-9a35 35 0 0 1 70 0v9" fill="none" stroke="#f2c873" stroke-width="9"/><rect x="10" y="48" width="19" height="35" rx="5" fill="#f2c873"/><rect x="71" y="48" width="19" height="35" rx="5" fill="#f2c873"/></svg></div><h2>Mejor con sonido</h2><p class="narration">Ponte los auriculares para oír los pasos, los cuervos y todo lo que pasa por el Camín.</p><div class="mix-mode" role="group" aria-label="Sonido"><button class="big sound-on">CON SONIDO</button><button class="big sound-off">SIN SONIDO</button></div></section>';
 const panel=app.querySelector('.sound-menu'),on=panel.querySelector('.sound-on');
 const levels=Object.entries({master:'Juego',fx:'FX',music:'Música'}).map(([k,name])=>
  `<label>Volumen ${name}<output>${caminMix[k]} %</output><input aria-label="Volumen ${name}" type="range" min="0" max="100" value="${caminMix[k]}" data-channel="${k}"></label>`).join('');
 panel.insertAdjacentHTML('beforeend',`<div class="mix-controls">${levels}</div><button class="big gold mix-ok">OK</button>`);
 const controls=panel.querySelector('.mix-controls'),ok=panel.querySelector('.mix-ok'),off=panel.querySelector('.sound-off');
 function refreshMode(){
  on.setAttribute('aria-pressed',String(soundEnabled));
  off.setAttribute('aria-pressed',String(!soundEnabled));
 }
 on.onclick=()=>{setGameSound(true);syncCaminScore();refreshMode()};
 off.onclick=()=>{setGameSound(false);refreshMode()};
 refreshMode();
 controls.querySelectorAll('input').forEach(input=>{
  const k=input.dataset.channel;
  input.oninput=()=>{
   caminMix[k]=input.valueAsNumber;
   input.previousElementSibling.value=input.value+' %';
   if(caminBuses&&(soundEnabled||k!=='master'))caminBuses[k].gain.setTargetAtTime(caminMix[k]/100,audio.currentTime,.012);
  };
  input.onchange=()=>{if(k==='fx')playEffect('coins')};
 });
 ok.onclick=()=>{
  try{localStorage.setItem('camin.mix.v1',JSON.stringify(caminMix))}catch{}
  showGameMenu();
 };
 window.scrollTo(0,0);
}
document.addEventListener('click',event=>{
 if(soundEnabled&&audio&&audio.state!=='running')audio.resume().then(flushCrow).catch(()=>{});
 if(event.target.closest?.('button'))playEffect('tap');
});
