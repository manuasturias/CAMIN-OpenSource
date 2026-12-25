const staffHikers=[2,1,3,0,4];
const staffWalkSpeed=.035;
const staffHikerSpacing=45;
const staffFallX=103;
const staffFallTime=(staffFallX+18+4*staffHikerSpacing)/staffWalkSpeed;
const staffFallDuration=650;
const staffHelpTime=staffFallTime+staffFallDuration+2000;
const staffWalkEnd=10000;
function trailHill(x){
 return 101+Math.sin((x-98)/29)*13;
}
function drawStaffTrail(time,hasStaff){
 const falling=!hasStaff&&time>=staffFallTime;
 const fall=falling?Math.min(1,(time-staffFallTime)/staffFallDuration):0;
 const zoom=1+.65*fall;
 const focusX=staffFallX+22,focusY=trailHill(staffFallX)+4;
 ctx.save();
 ctx.translate(fall*(100-focusX)+focusX*(1-zoom),fall*(69-focusY)+focusY*(1-zoom));
 ctx.scale(zoom,zoom);
 mountains(200,138,true);
 for(const [x,y] of [[15,93],[48,76],[74,79],[145,98],[181,79]])tree(x,y,true);
 const ridge=[];
 for(let x=0;x<=200;x+=4)ridge.push([x,trailHill(x)]);
 poly([...ridge,[200,138],[0,138]],'#55744e');
 line(ridge,'#ac946b',4);
 for(const [i,id] of staffHikers.entries()){
  const x=-18+time*staffWalkSpeed-i*staffHikerSpacing;
  if(id===4&&falling){
   ctx.save();ctx.translate(staffFallX+fall*8,trailHill(staffFallX)+fall*4);
   ctx.rotate(fall*1.48);figure(4,0,0,.78);ctx.restore();
  }else if(x>-16&&x<218){
   const stride=Math.sin(time/170+i*1.3)*1.5;
   figure(id,x,trailHill(x)-Math.abs(stride)*.35,.78,1,false,stride,id===4&&hasStaff?{staff:true,time:time/1500}:null);
  }
 }
 ctx.restore();
}
function showStaffTrail(hasStaff){globalThis.musicCue?.('trail');
 const end=hasStaff?staffWalkEnd:staffHelpTime;
 specialScene('Los cinco amigos por el Camín','',time=>{
  const frame=still.matches?(hasStaff?5600:end):Math.min(time,end);
  drawStaffTrail(frame,hasStaff);
 },hasStaff?[]:[['AYUDA A PILO',offerPiloStaff]],false,'staff-trail');
 const controls=app.querySelector('.story-buttons');
 controls.hidden=true;
 sceneCue={delay:end,action:hasStaff?showAltoDeLaCruz:()=>{controls.hidden=false}};
}
function offerPiloStaff(){globalThis.musicCue?.('trail');
 specialScene('Jose','Pilo, creo que te vendría bien un bastón para el Camín ¿te preparo uno?',closePortrait.bind(null,2),[
  ['SÍ',()=>showStaffCraft(false)],['NO',()=>showStaffTrail(false)]
 ]);
}
const staffTools={
 axe:['Hacha','<path fill="#d9a363" d="M3 21 14 6l3 2L6 23z"/><path fill="#deebed" d="M11 4 19 1l4 7-6 5-3-4-3-1z"/><path fill="#94aab1" d="m17 13 6-5-2-3-6 6z"/>'],
 chainsaw:['Motosierra','<path d="M3 10V6h6v4" stroke="#cedde0" stroke-width="2"/><path fill="#deebed" d="M10 10h10a3 3 0 0 1 0 6H10z"/><path stroke="#647d86" stroke-dasharray="1 2" d="M12 13h9"/><rect x="1" y="9" width="11" height="9" rx="2" fill="#f0a256"/><path d="M4 13h5m-5 2h4" stroke="#573d33"/>'],
 scissors:['Tijeras','<path fill="#deebed" d="M9 15 18 2c2 4 0 6-5 12l3 3-2 2-4-4-2 3-2-2z"/><path fill="#9cb7bf" d="M13 13 7 2C4 6 6 9 10 14z"/><circle cx="6" cy="18" r="3.2" stroke="#f2a17d" stroke-width="2.2"/><circle cx="17" cy="19" r="3.2" stroke="#f2a17d" stroke-width="2.2"/><circle cx="11" cy="13" r="1" fill="#536873"/>'],
 knife:['Navaja de Taramundi','<path fill="#deebed" d="M11 12 20 3l3-1-2 6-7 7z"/><path fill="#9cb7bf" d="m13 13 7-7 3-4-2 6-7 7z"/><path fill="#bb7e4c" d="M2 18q3-5 10-7l4 4q-5 5-11 7-3 0-3-4z"/><path fill="#edc583" d="m10 12 2-1 4 4-2 2z"/><path d="m5 18 5-3m-4 5 5-3" stroke="#69452f"/><circle cx="13" cy="14" r=".7" fill="#69452f"/>'],
 spoon:['Cuchara','<path d="m4 21 9-10" stroke="#d4e3e8" stroke-width="3" stroke-linecap="round"/><ellipse cx="16" cy="7" rx="4.7" ry="6.1" transform="rotate(40 16 7)" fill="#d4e3e8"/><path d="M14 10c-2-2 1-6 4-7" stroke="#78929e" stroke-width="1.4" stroke-linecap="round"/>'],
 saw:['Serrucho','<path fill="#deebed" d="m8 9 14-6 1 5-2 2-2-1v2l-2-1v2l-2-1v2l-2-1v2l-2-1-1 2z"/><path fill="#d8a06a" fill-rule="evenodd" d="M1 14 7 9l6 6-6 7-5-2zm3 1 1 3 2 1 3-4-3-3z"/>'],
 pen:['Bolígrafo','<path fill="#83b9f1" d="m4 16 11-12 4 4L8 20z"/><path fill="#dce6e9" d="m4 16 4 4-6 2z"/><path fill="#376ca9" d="m15 4 2-2 4 4-2 2z"/><path d="m19 7 2 2-5 5" stroke="#dce6e9" stroke-width="1.4"/>'],
 torch:['Soplete','<rect x="3" y="11" width="9" height="11" rx="2" fill="#7db6cc"/><path d="M7 11V8h9" stroke="#d7e5e7" stroke-width="2.5"/><path fill="#ffc36b" d="M16 8c2-4 5-1 7-4 1 7-4 10-7 4z"/><path fill="#fff2bf" d="M16 8c2-1 3 0 5-1-1 3-3 3-5 1z"/>'],
 bomb:['Bomba explosiva','<circle cx="10" cy="15" r="7" fill="#879daa"/><path d="M5 14q1-3 3-3" stroke="#e0ebed" stroke-width="1.6" stroke-linecap="round"/><path d="M12 9q1-6 6-5" stroke="#e0be80" stroke-width="2"/><path fill="#ffce75" d="m20 0 1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/>'],
 gouge:['Gubia','<path fill="#d7e5e8" d="m10 11 8-10 5 4-10 9z"/><path d="M14 10 21 3" stroke="#738d99" stroke-width="1.5"/><path fill="#ce9461" d="m3 17 7-7 5 4-7 8q-3 2-5 0-2-2 0-5z"/><path d="m9 11 5 4" stroke="#f0c689" stroke-width="1.6"/>'],
 jigsaw:['Sierra de calar','<path fill="#f0a256" fill-rule="evenodd" d="M4 7q0-4 4-4h9q3 0 3 4v8H3V9zm5 0v3h7V7z"/><path fill="#c4d6da" d="M2 15h21v2H2zm14 2h3v5h-3z"/><path d="m19 18 2 1-2 1 2 1-2 1" stroke="#c4d6da"/><path d="M3 11H1V5" stroke="#93aeb6" stroke-width="1.5"/>']
};
const staffStages=[
 {title:'Cortar una rama',instruction:'Elige una herramienta para cortar una rama.',choices:[
  ['axe','Ups, creo que me he pasado y he cortado todo el árbol. Lo mejor será irse de aquí.'],
  ['chainsaw','Soy bruto pero no tanto como para traer una motosierra al Camín.'],
  ['scissors','Vaya, estas tijeras son de manicura, imposible cortar la rama con ellas.'],
  ['knife','¡Misión cumplida! No hay nada mejor que una navaja de Taramundi para estos menesteres.'],
  ['spoon','Evidentemente, la cuchara se ha roto, con esto es imposible.'],
  ['saw','Ups, creo que me he pasado y he cortado todo el árbol. Lo mejor será irse de aquí.']
 ]},
 {title:'Tallar el bastón',instruction:'Elige una herramienta para tallar la rama.',choices:[
  ['pen','¿Pero tú yes babayu? Con un boli ni lo intento.'],
  ['torch','Creo que se me fue de las manos. Lo mejor será irse de aquí.'],
  ['bomb','Tú eres de los míos, no hay nada que se resista al poder de una buena explosión.'],
  ['knife','Ya lo vas entendiendo, la única herramienta que se necesita en esta vida es una navaja de Taramundi.'],
  ['gouge','Sería maravilloso disponer de una gubia, pero no la encuentro en mi mochila.'],
  ['jigsaw','Por mucho que he buscado, me parece que en medio del bosque no voy a encontrar un enchufe para esto.']
 ]}
];
function drawStaffTree(x,y,angle=0,branch=true){
 ctx.save();ctx.translate(x,y);ctx.rotate(angle);
 line([[0,0],[4,-42],[2,-77]],'#775038',11);
 line([[4,-42],[-22,-59],[-38,-60]],'#775038',5);
 line([[4,-55],[32,-75],[48,-79]],'#775038',6);
 if(branch)line([[4,-31],[39,-47],[62,-46]],'#a77b50',5);
 for(const [a,b] of [[-35,-70],[-12,-78],[4,-84],[30,-81],[49,-84]]){
  poly([[a-17,b],[a-5,b-10],[a+12,b-7],[a+19,b+4],[a+1,b+10]],'#587951');
 }
 ctx.restore();
}
function drawCarvedStaff(x,y,angle=0,carved=true){
 ctx.save();ctx.translate(x,y);ctx.rotate(angle);
 line([[-1,35],[0,-33]],'#422d27',7);
 line([[-1,35],[0,-33]],'#a77b50',4);
 if(carved){
  line([[-7,-24],[7,-24]],'#4e3226',2.5);
  line([[0,-31],[0,-17]],'#4e3226',2.5);
  line([[-6,-24],[6,-24]],'#ecd0a0',.9);
  line([[0,-30],[0,-18]],'#ecd0a0',.9);
 }
 ctx.restore();
}
function drawStaffWorkshop(){
 mountains(200,138,true);
 tree(18,106,true);tree(182,107,true);
 rect(0,109,200,29,'#465e49');
}
function showStaffCraft(carving){globalThis.musicCue?.('staff');
 const stage=staffStages[Number(carving)];
 const buttons=stage.choices.map(([id,reply])=>[staffTools[id][0],()=>showStaffOutcome(carving,id,reply)]);
 specialScene(stage.title,stage.instruction,()=>{
  drawStaffWorkshop();
  if(carving)drawCarvedStaff(100,70,.64,false);
  else drawStaffTree(91,110);
 },buttons,true,'staff-craft');
 const controls=app.querySelector('.story-buttons');
 controls.classList.add('staff-tools');
 Array.from(controls.children).forEach((button,i)=>{
  const [id]=stage.choices[i], [label,drawing]=staffTools[id];
  button.className='icon-button staff-tool';
  button.setAttribute('aria-label',label);button.title=label;
  button.innerHTML='<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'+drawing+'</svg>';
 });
}
function givePiloStaff(){
 if(typeof completeMinigame==='function'&&completeMinigame('staff'))return;
 specialScene('Jose','Aquí tienes, Pilo. Este bastón te sostendrá durante el Camín y ya no te volverás a caer nunca más.',()=>{
  mountains(200,138,true);rect(0,110,200,28,'#55744e');
  figure(2,65,122,1.55,1,false,0,{plain:true,hands:{1:[(106-65)/1.55,(85-122)/1.55]},gripSides:[1]});figure(4,132,122,1.55,-1,false,0,{plain:true,hands:{1:[(132-105)/1.55,(97-122)/1.55]},gripSides:[1]});
  drawCarvedStaff(106,87,.12);
  drawHand(106,85,people[2].skin,-1,true,1.55);drawHand(105,97,people[4].skin,1,true,1.55);
 },[['GUARDAR',()=>saveTrailCheckpoint('staffVictory')],['CONTINUAR',()=>showStaffTrail(true)]]);
}
function showAltoDeLaCruz(){globalThis.musicCue?.('ascent');
 specialScene('Alto la Cruz','',()=>{
  mountains(200,138,true);
  poly([[28,117],[108,20],[126,31],[196,116]],'#4a6660');
  poly([[108,20],[126,31],[196,116],[139,99]],'#3d5656');
  rect(0,110,200,28,'#53724c');
  line([[147,137],[148,112],[126,91],[135,71],[112,55]],'#a9936e',3);
  rect(34,75,4,44,'#71503b');rect(91,75,4,44,'#71503b');
  rect(22,69,84,20,'#2d4b42');avLabel('ALTO LA CRUZ, 2 KM',64,81,'#fff2cf',6);
  for(const [i,id] of staffHikers.entries())figure(id,24+i*29,132,.7,1,false,0,id===4?{staff:true,time:0}:null);
 },[['GUARDAR',()=>saveTrailCheckpoint('alto')],['COMENZAR LA ASCENSIÓN',chooseAscentHiker]],false);
}
function showStaffOutcome(carving,id,reply){globalThis.musicCue?.('staff');
 const success=id==='knife';
 const label=success?(carving?'¡BASTÓN CONSEGUIDO!':'VAMOS A TALLAR'):'PRUEBA OTRA VEZ';
 const next=success?(carving?givePiloStaff:()=>showStaffCraft(true)):()=>showStaffCraft(carving);
 specialScene('Jose',reply,time=>drawStaffOutcome(still.matches&&id!=='bomb'?2200:time,carving,id),[[label,next]]);
 if(id==='bomb'){
  const controls=app.querySelector('.story-buttons');
  controls.hidden=true;
  sceneCue={delay:5000,action:()=>{
   drawStaffOutcome(5100,true,'bomb');playEffect('slap');
   sceneCue={delay:5600,action:()=>{controls.hidden=false}};
  }};
 }
}
function drawStaffOutcome(time,carving,id){
 drawStaffWorkshop();
 const explosion=id==='bomb'&&time>=5000;
 const fallen=!carving&&(id==='axe'||id==='saw');
 const cut=id==='knife';
 const progress=Math.min(1,Math.max(0,(time-450)/1100));
 const swing=Math.sin(time/125)*3;
 if(carving){
  rect(100,100,88,6,'#81634b');rect(108,106,4,24,'#694a38');rect(173,106,4,24,'#694a38');
  if(!explosion)drawCarvedStaff(146,89,1.43,cut&&progress===1);
 }else{
  if(fallen&&progress>.35)rect(105,104,11,7,'#775038');
  drawStaffTree(110,110,fallen?progress*1.39:0,!(cut&&progress===1));
  if(cut&&progress===1)drawCarvedStaff(160,107,1.25,false);
 }
 const talking=['chainsaw','gouge','pen','jigsaw'].includes(id);
 const hand=id==='gouge'?[9,16]:talking?[10,19]:[9+swing*.3,21+swing*.35];
 const x=id==='jigsaw'?56+Math.sin(time/500)*8:58;
 ctx.save();ctx.translate(x,29);ctx.scale(3,3);
 drawPortraitBody(2,time,{side:1,hand});
 drawFace(2,0,people[2].skin,true,false,false,[0,1,.5][Math.floor(time/135)%3]);
 if(explosion){
  for(const [sx,sy,w] of [[-4,4,3],[-2,7,2],[2,3,2.6],[2.6,7,2.4],[-3.8,9,2]])rect(sx,sy,w,1.5,'#323037');
 }
 ctx.restore();
 const toolX=x+hand[0]*3,toolY=29+hand[1]*3;
 if(id==='axe'){line([[toolX-8,toolY+9],[toolX+12,toolY-5]],'#916344',3);poly([[toolX+9,toolY-7],[toolX+21,toolY-10],[toolX+22,toolY],[toolX+13,toolY+1]],'#b5c2c2')}
 if(id==='saw'){rect(toolX-3,toolY-4,8,8,'#a5734b');poly([[toolX+3,toolY-3],[toolX+38,toolY-9],[toolX+38,toolY-4],[toolX+5,toolY+5]],'#b5c2c2');for(let i=0;i<7;i++)rect(toolX+7+i*4,toolY+3-i,2,2,'#d5d8cb')}
 if(id==='scissors'){line([[toolX,toolY+3],[toolX+10,toolY-1],[toolX+21,toolY-4+swing*.4]],'#d7ddd5',2);line([[toolX,toolY-4],[toolX+10,toolY-1],[toolX+21,toolY-1-swing*.4]],'#a3b1b3',2)}
 if(id==='knife'){line([[toolX-4,toolY+2],[toolX+4,toolY]],'#955e42',3);poly([[toolX+3,toolY-2],[toolX+17,toolY-6],[toolX+11,toolY+1],[toolX+3,toolY+2]],'#e0e3d9')}
 if(id==='spoon'){
  line([[toolX,toolY],[toolX+10,toolY-5]],'#c2cbca',2);
  const drop=progress===1?Math.min(23,(time-1550)*.05):0;
  ctx.beginPath();ctx.ellipse(toolX+14,toolY-7+drop,4,2.5,-.5,0,Math.PI*2);ctx.fillStyle='#d8ded6';ctx.fill();
 }
 if(id==='pen')line([[toolX-4,toolY+5],[toolX+7,toolY-10]],'#597ed0',3);
 if(id==='torch'){
  rect(toolX-4,toolY-3,8,13,'#53889a');line([[toolX,toolY-3],[toolX+8,toolY-10],[toolX+15,toolY-10]],'#aeb9b6',2);
  poly([[toolX+15,toolY-11],[toolX+34+swing,toolY-16],[toolX+31,toolY-6]],'#f4a34f');
  if(progress>.65)rect(115,84,21,6,'#392e2e');
 }
 if(id==='jigsaw'){
  rect(toolX-5,toolY-5,19,10,'#c27c4e');line([[toolX+6,toolY+5],[toolX+6,toolY+13]],'#d7dcd5',1.7);
  line([[toolX-4,toolY],[toolX-14,toolY+12],[toolX-8,toolY+19]],'#252d37',1);
 }
 if(id==='bomb'&&!explosion){
  ctx.beginPath();ctx.arc(139,85,7,0,Math.PI*2);ctx.fillStyle='#232630';ctx.fill();
  line([[142,79],[148,74],[151,75]],'#b48b61',1.6);
  rect(150,74,2,2,Math.floor(time/150)%2?'#f5a05b':'#f9dc8a');
 }
 if(explosion&&time<5500){
  const size=18+(time-5000)*.08;
  poly([[139-size,85],[123,71],[137,85-size],[150,67],[139+size,84],[152,99],[137,85+size],[120,99]],'#ec9454');
  poly([[111,84],[136,64],[157,85],[138,105]],'#ffe1a1');
 }
}
