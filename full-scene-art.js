// Extend scenery into the canvas's real aspect ratio. Foreground coordinates,
// timing and hit tests keep their original, uniformly scaled coordinate system.
let fullSceneFrame=null;
function fullSceneEligible(layout,height){
 return (height===180&&/nun-choose|miguel19-reward/.test(layout)||[138,200].includes(height))&&!/(?:cf-|road-journey|miyares-walk|llames-wide|brecena-pool|jano-arrival|volvo-photo|llames-photo)/.test(layout);
}
function fullPortraitFrame(){
 if(!fullSceneFrame)return null;
 const {height,offset,scale}=fullSceneFrame;
 const size=Math.min(6.1,(height/scale-14)/54);
 return {y:7+4*size-offset,scale:size};
}
function fullSceneArt(draw,time,sourceHeight=138){
 if(fullSceneFrame||!ctx?.canvas?.getBoundingClientRect||!ctx.getTransform)return draw(time);
 const field=ctx.canvas,box=field.getBoundingClientRect();
 if(!box.width||!box.height)return draw(time);
 const height=Math.max(1,200*box.height/box.width),scale=Math.min(1,height/sourceHeight);
 const extra=Math.max(0,height-sourceHeight),offset=extra*.32;
 const pixels=Math.max(1,Math.round(height*density));
 if(field.height!==pixels)field.height=pixels;
 ctx.setTransform(density,0,0,density,0,0);ctx.imageSmoothingEnabled=false;
 const originalRect=rect,originalPoly=poly;
 const grasses=new Set(['#263f39','#202e39','#55744e','#465e49','#54724e','#688253','#567a4e','#55734d','#536947','#617055','#687363','#577850','#5f794d']);
 function groundDetail(color,shift){
  if(!extra||!grasses.has(color))return;
  const end=height-offset;
  for(let i=0;i<Math.ceil((end-sourceHeight)*1.1);i++){
   const x=seed(i+1641)*200,y=sourceHeight+seed(i+1733)*(end-sourceHeight);
   originalRect(x,y-shift,1.2+seed(i+204)*3,.45,i%3?'#a1a57755':'#162f3655');
   if(i%7===0){line([[x,y-shift+1],[x-.6,y-shift-1.6],[x+.6,y-shift-.8],[x+1.1,y-shift-2.7]],'#486849',.5)}
   if(i%19===0){originalRect(x,y-shift,1.1,1.1,'#e5ce8888');originalRect(x+.8,y-shift+.7,.7,.7,'#e1d9bc88')}
  }
 }
 originalRect(0,0,200,height,'#283e42');
 ctx.save();ctx.translate(scale<1?(200-200*scale)/2:0,offset);ctx.scale(scale,scale);
 const previous=fullSceneFrame;fullSceneFrame={height,offset,scale};
 // Only broad, unrotated background planes can extend. People, props, lettering
 // and local transforms never acquire a different vertical scale.
 const plane=()=>{const m=ctx.getTransform();return Math.abs(m.a-density)<.001&&Math.abs(m.d-density)<.001&&Math.abs(m.b)<.001&&Math.abs(m.c)<.001&&Math.abs(m.e)<.001?m.f/density-offset:null};
 rect=function(x,y,w,h,color){
  const shift=plane();
  if(extra&&shift!==null&&x<=0&&w+x>=200&&h>2){
   const top=y+shift,bottom=top+h;
   if(top<=.1){y-=offset;h+=offset}
   if(bottom>=sourceHeight-.1)h+=extra-offset;
  }
  originalRect(x,y,w,h,color);
  if(shift!==null&&w>=200&&y+shift+h>=height-offset-.1)groundDetail(color,shift);
 };
 poly=function(points,color){
  const shift=plane();
  if(extra&&shift!==null&&points.some(p=>p[0]<=0)&&points.some(p=>p[0]>=200)&&points.some(p=>p[1]+shift<sourceHeight-8)){
   points=points.map(([x,y])=>[x,y+shift>=sourceHeight-.1?y+extra-offset:y]);
  }
  originalPoly(points,color);
  if(shift!==null&&points.some(p=>p[0]<=0)&&points.some(p=>p[0]>=200)&&points.some(p=>p[1]+shift>=height-offset-.1))groundDetail(color,shift);
 };
 try{draw(time)}finally{rect=originalRect;poly=originalPoly;fullSceneFrame=previous;ctx.restore()}
}
function drawXixonCoffee(x,y,time){
 rect(x-4,y+2,9,1,'#d7cdb5');rect(x-2.5,y-3,5,5,'#fff0d3');rect(x-2,y-3,4,1,'#6e4631');
 line([[x+2.5,y-2],[x+4,y-2],[x+4,y],[x+2.5,y]],'#f5e4c5',.8);
 for(let i=0;i<2;i++){
  const drift=(time/1300+i*.5)%1,yy=y-5-drift*10;
  ctx.save();ctx.globalAlpha=(1-drift)*.65;
  line([[x-1+i*2,yy+3],[x+Math.sin(time/500+i)*1.5,yy],[x+i,yy-2]],'#f4ece0',.7);ctx.restore();
 }
}

// Add a second carriageway below the original road rather than stretching cars.
function drawCaminExtraRoad(time){
 if(!fullSceneFrame)return;
 const bottom=fullSceneFrame.height-fullSceneFrame.offset;
 if(bottom<166)return;
 rect(0,138,200,12,'#617c53');rect(0,138,200,1,'#c4c6b5');
 for(let i=0;i<16;i++){const x=((i*19-time*.025)%230+230)%230-15;rect(x,142,10,4,'#3f654a');rect(x+3,141,5,2,'#83a166')}
 rect(0,150,200,bottom-150,'#49575d');rect(0,150,200,1,'#c4c6b5');
 const lane=150+(bottom-150)*.52;
 for(let i=-1;i<8;i++)rect(i*36+time*.055%36,lane,17,1.4,'#dacba5');
 for(let i=0;i<4;i++){
  const x=((time*(.036+i*.006)+i*73)%290)-40,y=i%2?Math.min(bottom-12,lane+17):161;
  ctx.save();ctx.translate(x,y);ctx.scale(.7,.7);
  poly([[-21,2],[-17,-3],[-9,-10],[7,-10],[15,-3],[22,0],[22,10],[-21,10]],['#a33844','#dbd6bc','#3c7c97','#405d4c'][i]);
  poly([[-8,-8],[6,-8],[12,-2],[-14,-2]],'#263e4d');line([[0,-8],[1,-2]],'#a7c3ca',.7);
  for(const wheel of [-13,14]){river18Circle(wheel,9,4,'#202b34');river18Circle(wheel,9,1.8,'#a3afb0')}
  rect(18,1,3,2,'#fff0bd');rect(-20,2,2,2,'#e56f62');ctx.restore();
 }
}

function fullSceneParticleY(random,time,speed){
 const height=fullSceneFrame?.height??142,top=-(fullSceneFrame?.offset??0);
 return top+(random*height+time*speed)%height;
}
