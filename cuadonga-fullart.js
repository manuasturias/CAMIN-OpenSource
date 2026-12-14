// Render special scenes at the actual viewport ratio, retaining the proportions of every figure.
let cfArtHeight=180,cfFullArtActive=false;
function cfPortraitPlacement(maxScale=7.5){const height=cfArtHeight,scale=Math.min(maxScale,(height-24)/49);return {scale,y:180-height+(height-49*scale)/2+3*scale}}
function cfFullArt(draw,t){
 if(cfFullArtActive)return draw(t);const box=ctx.canvas?.getBoundingClientRect?.();if(!box?.width||!box?.height)return draw(t);
 const height=Math.max(110,200*box.height/box.width),pixels=Math.round(height*density);if(ctx.canvas.height!==pixels)ctx.canvas.height=pixels;
 const previousHeight=c9ViewHeight,previousArt=cfArtHeight,originalRect=rect;cfArtHeight=height;c9ViewHeight=height;cfFullArtActive=true;
 ctx.setTransform(density,0,0,density,0,0);originalRect(0,0,200,height,'#343c32');ctx.save();ctx.translate(0,height-180);
 // Full-frame background rectangles expand with the viewport; foreground shapes retain equal X/Y scale.
 rect=function(x,y,w,h,color){if(x===0&&y===0&&w===200&&h>=180)originalRect(0,180-height,w,height,color);else originalRect(x,y,w,h,color)};
 try{draw(t)}finally{rect=originalRect;ctx.restore();cfArtHeight=previousArt;c9ViewHeight=previousHeight;cfFullArtActive=false}
}
function cnCarryCandles(){const s=cuadonga9;return !!s.candles&&s.mission<2&&!s.candlesPlaced&&!s.finalMode}
