// A single proportional frame serves phones, tablets and browser fullscreen.
function caminViewportFrame({width,height,left=0,top=0,insets={},fullscreen=false,coarse=false}){
 const safe={top:insets.top||0,right:insets.right||0,bottom:insets.bottom||0,left:insets.left||0};
 const availableWidth=Math.max(1,width-safe.left-safe.right);
 const availableHeight=Math.max(1,height-safe.top-safe.bottom-(fullscreen?32:0));
 // Keep the existing 8px phone fullscreen adjustment; it uses the bottom margin.
 const shift=fullscreen&&coarse?8:0;
 const scale=Math.min(1,availableHeight/600,availableWidth/320);
 const logicalHeight=availableHeight/scale;
 const logicalWidth=Math.min(availableWidth/scale,Math.max(320,logicalHeight*.85));
 return {width:logicalWidth,height:logicalHeight,scale,left:left+safe.left+(availableWidth-logicalWidth*scale)/2,top:top+safe.top+(fullscreen?14:0)+shift};
}
// Gallery replays live inside an iframe which already occupies the fitted
// parent game frame. Applying device safe areas or fullscreen offsets again
// would shrink both ends; a second scale would also distort pointer geometry.
function caminReplayViewportFrame({width,height}){
 return {width,height,scale:1,left:0,top:0};
}
(()=>{
 const root=document.documentElement,stage=document.querySelector('body>main');
 const viewport=window.visualViewport;
 const embeddedReplay=window.parent!==window&&!!window.caminReplayContext;
 const installed=window.matchMedia('(display-mode: standalone),(display-mode: fullscreen)');
 const touch=window.matchMedia('(pointer:coarse)');
 let pending=false,redrawPending=false;
 function setPixels(name,value){const pixels=(Math.round(value*1000)/1000)+'px';if(root.style.getPropertyValue(name)!==pixels)root.style.setProperty(name,pixels)}
 function redraw(){
  redrawPending=false;
  if(typeof ctx==='undefined'||!ctx)return;
  if(screen==='special'&&typeof sceneDraw==='function')sceneDraw(Math.max(0,gameNow()-sceneStart));
  else if(screen==='cover')coverArt(Math.max(0,gameNow()-sceneStart)/1000);
  else if(screen==='card')portrait(cardId,Math.max(0,gameNow()-sceneStart)/1000,true);
  else if(screen==='welcome')drawWelcomeForest(Math.max(0,gameNow()-sceneStart)/1000,!still.matches);
 }
 function fit(){
  pending=false;
  // Pinch zoom remains under browser control instead of rebuilding the frame.
  if(!embeddedReplay&&viewport&&Math.abs(viewport.scale-1)>.01)return;
  const fullscreen=!embeddedReplay&&(installed.matches||navigator.standalone===true||!!document.fullscreenElement||!!document.webkitFullscreenElement);
  const style=getComputedStyle(root),insets={};
  for(const side of ['top','right','bottom','left'])insets[side]=parseFloat(style.getPropertyValue('--viewport-safe-'+side))||0;
  const innerHeight=window.innerHeight,innerWidth=window.innerWidth;
  const height=embeddedReplay?innerHeight:Math.min(viewport?.height||innerHeight,innerHeight),width=embeddedReplay?innerWidth:Math.min(viewport?.width||innerWidth,innerWidth);
  if(!(height>0&&width>0))return;
  const frame=embeddedReplay?caminReplayViewportFrame({width,height}):caminViewportFrame({width,height,left:Math.max(0,viewport?.offsetLeft||0),top:Math.max(0,viewport?.offsetTop||0),insets,fullscreen,coarse:touch.matches||innerWidth<=600});
  setPixels('--visible-height',height);setPixels('--visible-width',width);
  setPixels('--visible-top',embeddedReplay?0:Math.max(0,viewport?.offsetTop||0));
  let changed=false;
  for(const [name,value] of Object.entries({'--adaptive-width':frame.width,'--game-height':frame.height,'--adaptive-top':frame.top,'--adaptive-left':frame.left})){
   const before=root.style.getPropertyValue(name);setPixels(name,value);changed ||=before!==root.style.getPropertyValue(name);
  }
  const scale=String(frame.scale);if(root.style.getPropertyValue('--adaptive-scale')!==scale){root.style.setProperty('--adaptive-scale',scale);changed=true}
  root.toggleAttribute('data-replay-viewport',embeddedReplay);root.toggleAttribute('data-fullscreen-viewport',fullscreen);root.setAttribute('data-visible-viewport','');root.setAttribute('data-adaptive-frame','');
  if(changed&&!redrawPending){redrawPending=true;requestAnimationFrame(redraw)}
 }
 function schedule(){if(!pending){pending=true;requestAnimationFrame(fit)}}
 fit();
 for(const event of ['resize','orientationchange','pageshow'])window.addEventListener(event,schedule);
 for(const event of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(event,schedule);
 viewport?.addEventListener('resize',schedule);viewport?.addEventListener('scroll',schedule);
 installed.addEventListener?.('change',schedule);touch.addEventListener?.('change',schedule);
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(schedule).observe(stage);
})();
