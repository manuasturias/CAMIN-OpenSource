// Optional timing, mandatory clue: the Volvo outside Llames church.
const llamesVolvoPlate='M 1234 CA';
scenarios.llames.canLeave=save=>save.volvoPlatePhotographed===true;
function tryLeaveLlames(next){
 if(!scenarios.llames.canLeave(llames)){llamesSay('Miguel: Antes de seguir, tengo que acercarme al Volvo de la iglesia y fotografiar su matrícula.');return false}
 next();return true;
}
function interactLlamesVolvo(spot,verb){
 if(spot.id==='llamesChurch'){llamesSay(verb==='Examinar'?'Una iglesia blanca con dos campanas en la espadaña. Un Volvo verde está aparcado junto al muro.':'Miguel: Voy a echar un vistazo al coche del aparcamiento.');return}
 if(verb==='Examinar'){llamesSay('Un Volvo verde clásico. En su matrícula se lee: '+llamesVolvoPlate+'.');return}
 llamesSay('',[['FOTOGRAFIAR MATRÍCULA',photographLlamesVolvo],['VOLVER',()=>llamesSay('')]]);
}
// The drawn car spans approximately x=24..102, y=111..145.
function llamesVolvoHit(x,y){return x>=20&&x<=108&&y>=105&&y<=154}
function llamesVolvoInReach(){return llames.room==='outside'&&llames.zone===-1&&llames.x>=16&&llames.x<=110&&llames.y>=132&&llames.y<=170}
function photographLlamesVolvo(){
 if(llamesTarget||!llamesVolvoInReach())return;
 llames.volvoPlatePhotographed=true;llames.volvoPlate=llamesVolvoPlate;llamesChoices=null;playEffect('tap');showLlamesVolvoPhoto();
}
function showLlamesVolvoPhoto(){
 const next=llames.chapterDone?['A CAMINAR',showLlamesNextStage]:['VOLVER',mountLlames];
 specialScene('Miguel','Qué raro, juraría que en 2024 este coche tenía la matrícula PO-0000-X.',drawLlamesVolvoPhoto,[next,['GUARDAR',saveLlames]],true,'anayo-portrait volvo-photo',180);
 app.querySelector('canvas').setAttribute('aria-label','Foto del Volvo verde. Matrícula '+llamesVolvoPlate);app.querySelector('.speech')?.setAttribute('data-speaker','1');
}
function drawLlamesChurchParking(now){
 // White nave, terracotta roof and the paired bell openings of the reference.
 rect(0,125,200,25,'#9b9d91');for(let x=8;x<110;x+=23)line([[x,138],[x+10,146]],'#d0d0b8',1);
 rect(4,77,122,57,'#c7c9bc');brecenaRoof(1,63,128,16);
 for(const x of [18,55,92]){ctx.beginPath();ctx.ellipse(x,101,4,12,0,Math.PI,0);ctx.fillStyle='#80918a';ctx.fill();rect(x-4,101,8,17,'#80918a');rect(x-1,96,1,22,'#b7b9ac')}
 rect(118,62,81,73,'#b4bdb4');rect(126,46,62,89,'#d0d1c3');
 poly([[121,62],[130,42],[133,15],[181,15],[185,42],[196,62]],'#bac2b9');
 // The dome sits on top of the espadaña, with the cross above it.
 ctx.beginPath();ctx.ellipse(157,15,20,17,0,Math.PI,0);ctx.fillStyle='#8c9d99';ctx.fill();rect(155,-13,2.4,13,'#526764');line([[149,-9],[164,-9]],'#526764',2.2);
 for(const x of [143,171]){
  ctx.beginPath();ctx.ellipse(x,29,6,9,0,Math.PI,0);ctx.fillStyle='#80a8af';ctx.fill();rect(x-6,29,12,23,'#80a8af');
  line([[x-6,39],[x+6,39]],'#596761',1.2);poly([[x-3,40],[x+3,40],[x+4,48],[x+6,50],[x-6,50],[x-4,48]],'#3e4b48');rect(x-.5,50,1,2,'#303c39');
 }
 for(const x of [130,184]){ctx.beginPath();ctx.arc(x,13,2.2,0,Math.PI*2);ctx.fillStyle='#687d76';ctx.fill();rect(x-.7,15,1.4,3,'#687d76')}
 for(const x of [144,157,170]){ctx.beginPath();ctx.ellipse(x,84,3.8,7,0,Math.PI,0);ctx.fillStyle='#687c75';ctx.fill();rect(x-3.8,84,7.6,14,'#687c75')}
 ctx.beginPath();ctx.ellipse(157,115,13,15,0,Math.PI,0);ctx.fillStyle='#344540';ctx.fill();rect(144,115,26,20,'#344540');
 for(let i=0;i<36;i++){const x=8+seed(i+400)*186,y=80+seed(i+710)*49;if(x<119||x>182)rect(x,y,2,1.3,'#9baaa37a')}
 rect(0,142,200,5,'#8e977e');drawLlamesVolvoSide(62,140,.9);
}
function drawLlamesVolvoSide(x,y,scale=1){
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
 ctx.beginPath();ctx.ellipse(0,2,43,3,0,0,Math.PI*2);ctx.fillStyle='#66776a';ctx.fill();
 // The long bonnet, straight roof and trim of the green Volvo sedan.
 poly([[-40,-18],[-28,-20],[-22,-32],[8,-32],[21,-21],[39,-18],[43,-13],[42,-4],[-40,-4]],'#264f42');
 poly([[-39,-17],[-27,-19],[-21,-30],[7,-30],[20,-19],[38,-17],[41,-12],[40,-6],[-39,-6]],'#3c8060');
 poly([[-20,-28],[-5,-28],[-5,-20],[-25,-20]],'#274844');
 poly([[-3,-28],[6,-28],[17,-20],[-3,-20]],'#517c75');
 line([[-24,-20],[-20,-29],[6,-29],[18,-20]],'#b2c5ad',.85);
 line([[-39,-18],[20,-18],[40,-15]],'#9bb899',.7);line([[-39,-9],[40,-9]],'#1c3e36',1.2);
 line([[-4,-19],[-4,-7]],'#284f41',.6);line([[18,-18],[17,-7]],'#284f41',.6);
 rect(-10,-16,4,1,'#c7cbb2');rect(9,-16,4,1,'#c7cbb2');rect(15,-23,4,2,'#172e2c');
 rect(37,-16,5,4,'#d7dbc5');rect(39,-12,3,2,'#d49c47');rect(-40,-15,3,5,'#a74c37');
 rect(-42,-6,5,3,'#33413c');rect(39,-6,5,3,'#33413c');line([[-41,-5],[42,-5]],'#b3bbaa',.6);
 for(const xx of [-25,27]){ctx.beginPath();ctx.arc(xx,-2,7,0,Math.PI*2);ctx.fillStyle='#24342f';ctx.fill();ctx.beginPath();ctx.arc(xx,-2,4.7,0,Math.PI*2);ctx.fillStyle='#b8c2af';ctx.fill();ctx.beginPath();ctx.arc(xx,-2,3.3,0,Math.PI*2);ctx.fillStyle='#6b8176';ctx.fill();for(let i=0;i<8;i++){const a=i*Math.PI/4;line([[xx+Math.cos(a)*2,-2+Math.sin(a)*2],[xx+Math.cos(a)*4.3,-2+Math.sin(a)*4.3]],'#d5d8c2',.55)}}
 ctx.restore();
}
function drawLlamesVolvo(x,y,scale=1){
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
 const edge='#213e35',dark='#244c3e',green='#3e7d5d',bright='#629574',chrome='#b7c5ad';
 ctx.beginPath();ctx.ellipse(-1,10,53,6,0,0,Math.PI*2);ctx.fillStyle='#5e7062';ctx.fill();
 // Tyres are behind the body: only the lower portions and the near side show.
 for(const [xx,yy,rx,ry] of [[-29,6,5.4,8.5],[39,5,4.2,8]]){
  ctx.beginPath();ctx.ellipse(xx,yy,rx,ry,0,0,Math.PI*2);ctx.fillStyle='#202e2a';ctx.fill();
  ctx.beginPath();ctx.ellipse(xx-.5,yy,rx*.57,ry*.65,0,0,Math.PI*2);ctx.fillStyle='#9daa9a';ctx.fill();
  ctx.beginPath();ctx.ellipse(xx-.5,yy,rx*.36,ry*.44,0,0,Math.PI*2);ctx.fillStyle='#526c5c';ctx.fill();
  for(let i=0;i<8;i++){const angle=i*Math.PI/4;line([[xx-.5+Math.cos(angle)*rx*.27,yy+Math.sin(angle)*ry*.35],[xx-.5+Math.cos(angle)*rx*.5,yy+Math.sin(angle)*ry*.58]],'#c7cdbc',.35)}
 }
 // A long sedan flank recedes to the left, while the rear remains nearly square.
 poly([[-51,-17],[-47,-40],[-34,-50],[17,-54],[32,-45],[38,-27],[48,-14],[45,3],[-28,5],[-48,-3]],edge);
 poly([[-50,-17],[-46,-39],[-33,-49],[-23,-44],[-25,-25],[-31,-13],[-28,2],[-46,-4]],dark);
 poly([[-46,-39],[-33,-49],[17,-53],[29,-45],[-23,-44]],green);
 poly([[-33,-48],[17,-52],[27,-46],[-23,-45]],'#518868');
 line([[-32,-48],[16,-51],[27,-45]],'#85a586',.55);
 // Side glazing and thin chrome pillars, with a proper C-pillar beside the lunette.
 poly([[-45,-37],[-35,-46],[-28,-43],[-29,-26],[-48,-20]],'#8da99c');
 poly([[-43,-36],[-35,-43],[-30,-41],[-31,-28],[-46,-23]],'#2c5048');
 line([[-36,-43],[-38,-27]],'#182f2c',1.2);
 line([[-49,-17],[-31,-24]],chrome,.65);line([[-44,-18],[-44,-5]],'#1b3c31',.65);
 rect(-43,-14,3,1,'#b1bca6');
 // Rear glass is wide and shallow, framed by narrow chrome and black rubber.
 poly([[-24,-44],[29,-45],[39,-27],[-27,-25]],'#142e29');
 poly([[-23,-43],[28,-44],[37,-28],[-26,-26]],chrome);
 poly([[-21,-42],[27,-43],[34.5,-29],[-23.5,-28]],'#456d63');
 poly([[-20,-41],[4,-42],[17,-29],[-22,-28.8]],'#537b6f');
 line([[-18,-40],[-21,-30]],'#90afa0',.7);
 for(let i=0;i<4;i++)line([[-21-i*.4,-32-i*2.1],[31-i,-33-i*2.1]],'#709281',.24);
 // A distinct horizontal boot lid, separate from the vertical tail-light panel.
 poly([[-27,-25],[38,-27],[47,-15],[-31,-12]],green);
 poly([[-25,-24],[36,-25],[43,-17],[-29,-14]],'#558d69');
 line([[-25,-24],[36,-25],[44,-16]],'#91b18b',.7);
 line([[-29,-13],[45,-15]],'#234c3a',.9);
 poly([[-31,-12],[47,-15],[45,1],[-29,4]],'#316b4d');
 poly([[-29,-10],[45,-13],[43,-1],[-28,2]],'#3b7655');
 avLabel('VOLVO',-19,-16.3,'#cbd4bd',2.4);avLabel('244 DL',32,-18,'#cad6bb',2.1);
 ctx.beginPath();ctx.arc(7,-20,0.8,0,Math.PI*2);ctx.fillStyle='#c9d0b6';ctx.fill();
 // The original rectangular rear lamps, with amber, reverse and red lenses.
 for(const [xx,yy] of [[-29,-10],[30,-12.1]]){
  poly([[xx,yy],[xx+14,yy-.6],[xx+14,yy+6.6],[xx,yy+7.2]],'#542c26');
  rect(xx+.6,yy+.4,4.7,2.4,'#d59b44');rect(xx+5.6,yy+.2,4.2,2.4,'#cbd2b9');rect(xx+10.2,yy,3.2,2.4,'#a84435');
  rect(xx+.6,yy+3,12.8,3.4,'#a33d34');line([[xx+1,yy+5.4],[xx+13,yy+5]],'#c25543',.45);
 }
 // One plate only, with precisely typeset lettering on the real rear panel.
 rect(-12,-10.9,39,9.2,'#203c31');rect(-10.8,-10,36.6,7.3,'#f1eed9');rect(-10.8,-10,2.3,7.3,'#446b7b');
 ctx.save();ctx.fillStyle='#172c28';ctx.font='bold 5.3px monospace';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(llamesVolvoPlate,8.2,-6.2);ctx.restore();
 // Slim chrome trim and a black bumper following the perspective of the rear.
 poly([[-32,1],[46,-2],[48,1],[46,5],[-30,8],[-33,5]],'#1e2f2a');
 line([[-31,1.8],[45,-1.2]],chrome,.8);line([[-30,6],[45,3]],'#35483e',.6);
 line([[-46,-4],[-33,1],[-32,5]],'#263a31',2.4);line([[-46,-5],[-33,.2]],'#9fac97',.6);
 rect(13,6,1.5,4,'#798d77');ctx.beginPath();ctx.arc(13.7,6,1.6,0,Math.PI*2);ctx.fillStyle='#a8b7a0';ctx.fill();
 ctx.restore();
}
let llamesVolvoPhotoImage=null;
function drawLlamesVolvoPhoto(time){
 // Ilustración de ejemplo.
 if(!llamesVolvoPhotoImage){llamesVolvoPhotoImage=new Image();llamesVolvoPhotoImage.src='coche.svg'}
 rect(0,0,200,180,'#23332f');
 if(llamesVolvoPhotoImage.complete&&llamesVolvoPhotoImage.naturalWidth){
  const ratio=Math.min(200/llamesVolvoPhotoImage.naturalWidth,180/llamesVolvoPhotoImage.naturalHeight),w=llamesVolvoPhotoImage.naturalWidth*ratio,h=llamesVolvoPhotoImage.naturalHeight*ratio;
  ctx.save();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(llamesVolvoPhotoImage,(200-w)/2,(180-h)/2,w,h);ctx.restore();
 }
 if(time<300)rect(0,0,200,180,'rgba(255,255,255,'+(1-time/300)*.8+')');
}
