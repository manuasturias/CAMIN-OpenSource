(()=>{
const installed=()=>window.matchMedia('(display-mode: standalone)').matches||window.matchMedia('(display-mode: fullscreen)').matches||navigator.standalone===true;
let installEvent=null;
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installEvent=event});
function help(){
 const d=document.createElement('dialog');d.className='mobile-app-help';
 d.innerHTML='<h2>CAMÍN en tu móvil</h2><p><strong>iPhone o iPad:</strong> abre este enlace en Safari, pulsa Compartir y elige Añadir a pantalla de inicio. Si aparece Abrir como app, actívalo.</p><p><strong>Android:</strong> abre el menú del navegador y elige Instalar aplicación o Añadir a pantalla de inicio.</p><p>Después, abre CAMÍN desde su icono para jugar sin la barra del navegador. Las partidas siguen vinculadas a los datos del juego en este dispositivo; conserva el mismo navegador y no borres sus datos.</p><button class="gold">ENTENDIDO</button>';
 document.body.append(d);d.querySelector('button').onclick=()=>d.close();d.addEventListener('close',()=>d.remove());d.showModal();
}
function mobileSetup(){
 screen='mobile-setup';app.dataset.screen=screen;
 app.innerHTML='<section class="mobile-setup"><div class="mobile-setup-art" aria-hidden="true"><div class="mobile-phone"><span>CAMÍN</span><svg viewBox="0 0 160 160"><circle cx="80" cy="70" r="47" fill="none" stroke="currentColor" stroke-width="2"/><path d="M80 31v77M47 58h66" stroke="currentColor" stroke-width="6"/><path d="m15 140 43-43 27 25 25-42 37 60" fill="#507569"/></svg></div><i></i><i></i><i></i></div><div class="mobile-setup-copy"><h2>Juega a lo grande</h2><p>Elige cómo quieres disfrutar del viaje.</p><div class="mobile-setup-options"><button class="mobile-full"><strong>⛶ PANTALLA COMPLETA</strong><span>Más espacio para vivir la aventura</span></button><button class="mobile-install"><strong>＋ AÑADIR AL INICIO</strong><span>Abre CAMÍN desde su propio icono</span></button></div><p class="mobile-setup-status" role="status"></p><button class="gold mobile-continue">CONTINUAR</button></div></section>';
 const status=app.querySelector('.mobile-setup-status'),full=app.querySelector('.mobile-full');
 const active=installed()||!!document.fullscreenElement;
 if(active){full.disabled=true;status.textContent='Ya estás jugando sin las barras del navegador.'}
 full.onclick=async()=>{if(document.fullscreenEnabled&&document.documentElement.requestFullscreen){try{await document.documentElement.requestFullscreen();full.disabled=true;status.textContent='Pantalla completa activada. ¡Todo listo!'}catch{status.textContent='Puedes abrir el juego desde la pantalla de inicio para aprovechar toda la pantalla.'}}else{status.textContent='En este navegador, añade CAMÍN a la pantalla de inicio y ábrelo desde su icono.'}};
 app.querySelector('.mobile-install').onclick=async()=>{if(installEvent){const event=installEvent;installEvent=null;await event.prompt()}else help()};
 app.querySelector('.mobile-continue').onclick=showSoundMenu;window.scrollTo(0,0);
}
const oldSoundMenu=showSoundMenu;showSoundMenu=function(){oldSoundMenu();const back=document.createElement('button');back.className='gold sound-back';back.textContent='VOLVER';back.onclick=mobileSetup;app.querySelector('.sound-menu').append(back)};
const oldCover=cover;cover=function(){oldCover();app.querySelector('.cover-play').onclick=mobileSetup};
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('/app-worker.js').catch(()=>{}));
})();
