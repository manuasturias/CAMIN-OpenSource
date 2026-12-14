let soundEnabled=false;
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
 if(!enabled){crowPending=false;if(ambienceGain)ambienceGain.gain.value=0;return}
 try{
  if(!audio){
   const Audio=window.AudioContext||window.webkitAudioContext;
   if(!Audio)return;
   audio=new Audio();
   audio.addEventListener('statechange',flushCrow);
   const buffer=audio.createBuffer(1,audio.sampleRate*2,audio.sampleRate);
   const samples=buffer.getChannelData(0);
   let drift=0;
   for(let i=0;i<samples.length;i++){drift=(drift+(Math.random()*2-1)*.033)*.96;samples[i]=drift}
   ambience=audio.createBufferSource();ambience.buffer=buffer;ambience.loop=true;
   ambienceGain=audio.createGain();ambienceGain.gain.value=0;
   ambience.connect(ambienceGain).connect(audio.destination);ambience.start();
  }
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
 const source=audio.createBufferSource();
 source.buffer=crowBuffer??=createCrowBuffer();
 source.connect(audio.destination);
 source.start();
}
function playEffect(kind='tap'){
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
 osc.connect(gain).connect(audio.destination);osc.start(time);osc.stop(time+duration+.02);
}
function updateGameAmbience(){
 if(!soundEnabled||!ambienceGain)return;
 const volumes={welcome:.17,game:.10,aviles:.17,chase:.4,inside:.28};
 const volume=volumes[screen]??0;
 if(ambienceGain.lastVolume!==volume){
  ambienceGain.lastVolume=volume;
  ambienceGain.gain.setTargetAtTime(volume,audio.currentTime,.24);
 }
}
function playGuitarRiff(){
 if(!soundEnabled||audio?.state!=='running')return;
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
 riff.connect(cabinet).connect(audio.destination);riff.start();
}
function showSoundMenu(){
 screen='sound';app.dataset.screen=screen;
 app.innerHTML='<section class="save-menu sound-menu"><div class="sound-art" aria-hidden="true"><span>♪</span><span>♫</span><span>♪</span><svg viewBox="0 0 100 100"><path d="M15 58v-9a35 35 0 0 1 70 0v9" fill="none" stroke="#f2c873" stroke-width="9"/><rect x="10" y="48" width="19" height="35" rx="5" fill="#f2c873"/><rect x="71" y="48" width="19" height="35" rx="5" fill="#f2c873"/></svg></div><h2>Mejor con sonido</h2><p class="narration">Ponte los auriculares para oír los pasos, los cuervos y todo lo que pasa por el Camín.</p><button class="gold big sound-on">ACTIVAR SONIDO</button><button class="big sound-off">SIN SONIDO</button></section>';
 app.querySelector('.sound-on').onclick=()=>{setGameSound(true);playEffect('tap');showGameMenu()};
 app.querySelector('.sound-off').onclick=()=>{setGameSound(false);showGameMenu()};
 window.scrollTo(0,0);
}
document.addEventListener('click',event=>{
 if(soundEnabled&&audio&&audio.state!=='running')audio.resume().then(flushCrow).catch(()=>{});
 if(event.target.closest?.('button'))playEffect('tap');
});
