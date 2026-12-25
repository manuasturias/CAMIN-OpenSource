function brecenaViewport(box){
 const scale=box.width/200,height=box.height/scale,extra=Math.max(0,height-180);
 return {height,scale,yScale:Math.min(1,height/180),top:extra*.56,bottom:extra*.44};
}
function drawBrecena(now){
 const field=ctx.canvas,box=field.getBoundingClientRect();
 if(!box.width||!box.height)return;
 const {height,yScale,top,bottom}=brecenaViewport(box);
 const pixels=Math.max(1,Math.round(height*density));
 if(field.height!==pixels)field.height=pixels;
 ctx.setTransform(density,0,0,density,0,0);ctx.imageSmoothingEnabled=false;
 ctx.save();ctx.scale(1,yScale);ctx.translate(-brecenaCamera,top);
 for(let zone=Math.floor(brecenaCamera/200);zone*200<brecenaCamera+200&&zone<12;zone++){
  ctx.save();ctx.translate(zone*200,0);
  ctx.beginPath();ctx.rect(0,-top,200,180+top+bottom);ctx.clip();
  drawBrecenaBackground(zone,now,top,bottom);drawBrecenaResidents(zone,now);
  if(brecena.night)drawBrecenaNight(zone,top,bottom);
  ctx.restore();
 }
 if(brecena.zone<8&&!brecena.night&&!brecena.morning){drawBrecenaRaven(brecenaRaven(now));drawWalkingCoca(now)}
 const x=brecena.zone*200+brecena.x,walk=brecenaTarget&&!still.matches?Math.sin(now/110)*1.5:0;
 if(brecena.following&&!brecena.night){
  const followerX=x-brecena.dir*37;
  const shoreWeight=1-Math.max(0,Math.min(1,(followerX-200)/22));
  const followerY=brecena.y+3+shoreWeight*Math.max(0,brecenaPoolBank-brecena.y-3);
  figure(0,followerX,followerY,.83,brecena.dir,false,walk,{plain:true,noPack:true});
 }
 const climbing=brecena.zone===2&&brecena.phase===2&&brecena.climbed;
 if(brecena.morning)drawJano(x,brecena.y,.95,walk?now:0,false,true);
 else figure(4,x,climbing?91:brecena.y,.88,brecena.dir,false,walk,{plain:true,noPack:true,brecenaClothes:brecena.phase>=2},true);
 if(brecena.night&&!brecena.morning){
  const headY=brecena.y+(-Math.round(people[4].height/4)+6)*.88;
  drawCiderBubbles(x,headY,now);
 }
 ctx.restore();
 if(brecenaFadeStart!==null){
  const opacity=Math.max(0,1-(now-brecenaFadeStart)/2000);
  if(opacity)rect(0,0,200,field.height/density,'rgba(0,0,0,'+opacity+')');
  else brecenaFadeStart=null;
 }
}
function brecenaRoof(x,y,w,h){
 poly([[x-5,y+h],[x+13,y],[x+w-11,y],[x+w+5,y+h]],'#75483b');
 for(let row=1;row<=5;row++){
  const yy=y+h*row/5;
  line([[x+10-row*3,yy],[x+w-7+row*2,yy]],row%2?'#9c634c':'#b57857',1.3);
  for(let xx=x+13;xx<x+w-6;xx+=7)rect(xx+row%2*2,yy-2,1.3,1.1,'#b67b5f');
 }
 rect(x-5,y+h,w+10,3,'#3a322b');
}
function brecenaWindow(x,y,w,h,shutter=true){
 rect(x-1,y-1,w+2,h+2,'#a8785e');rect(x+2,y+2,w-4,h-3,shutter?'#46382f':shutter===null?'#473c32':'#4b6371');
 if(shutter){for(let i=3;i<h-3;i+=2)rect(x+2,y+i,w-4,.55,'#78604e')}
 else if(shutter!==null){rect(x+w/2,y+1,1,h,'#332d2b');rect(x+2,y+h*.52,w-4,1,'#332d2b')}
 rect(x-1,y+h,w+2,1.3,'#b7ac94');
}
function drawBrecenaTrailLandscape(zone,top,bottom){
 // The pool, slopes, church and bar share one continuous landscape.
 const floor=180+bottom;
 ctx.save();ctx.translate((3-zone)*200,0);
 ctx.save();ctx.translate(-600,-top);mountains(1200,180+top,true);ctx.restore();
 poly([[-600,109],[-522,100],[-447,106],[-382,93],[-310,86],[-238,98],[-169,90],[-85,94],[0,99],[68,84],[134,74],[193,84],[249,96],[309,103],[400,108],[480,98],[550,103],[600,107],[600,floor],[-600,floor]],'#4e7856');
 poly([[-467,150],[-407,151],[-358,145],[-307,150],[-260,144],[-205,146],[-153,138],[-90,145],[-45,142],[0,146],[65,139],[128,125],[178,119],[217,117],[249,119],[280,126],[280,163],[219,149],[177,148],[125,153],[63,163],[0,171],[-45,168],[-90,170],[-153,164],[-205,170],[-260,168],[-307,174],[-358,163],[-407,169],[-467,174]],'#b69a72');
 for(const [x,y] of [[-579,107],[-546,94],[-425,105],[-378,110],[-346,103],[-297,112],[-249,103],[-189,115],[-157,100],[-73,110],[-28,105],[18,108],[51,98],[145,98],[185,108],[222,111],[389,101],[417,107],[582,103]])tree(x,y,true,.3);
 const plazaEdge=[[249,119],[600,119],[600,floor],[252,floor],[231,171],[220,155],[219,146],[226,136]];
 ctx.save();ctx.beginPath();
 plazaEdge.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
 ctx.closePath();ctx.clip();
 rect(212,119,388,61+bottom,'#999082');
 drawBrecenaCobbles(212,600,bottom);
 ctx.restore();
 line([[249,119],[239,126],[226,136],[219,146],[220,155],[231,171]],'#b2a58a',1.15);
 ctx.restore();
}
function drawBrecenaCobbles(left,right,bottom){
 for(let y=121,row=0;y<180+bottom;y+=6,row++){
  for(let x=left-5+row%2*5;x<right;x+=11){
   rect(x,y,10,5,['#a39a8a','#b0a795','#969080'][Math.floor(seed(x+y*23)*3)]);
   rect(x+1,y,8,.45,'#c0b8a5');
  }
 }
}
function drawBrecenaBackground(zone,time,top=0,bottom=0){
 if(zone>=8){drawBrecenaInterior(zone,top,bottom);return}
 if(zone<=5){
  drawBrecenaTrailLandscape(zone,top,bottom);
  if(zone<4){
   if(zone===0)drawBrecenaPoolDetails(time);
   if(zone===2)drawBrecenaCatTree();
   return;
  }
 }else{
  ctx.save();ctx.translate(0,-top);mountains(200,180+top,true);ctx.restore();
  for(const [x,y] of [[17,88],[183,88]])tree(x,y,true,.3);
  poly([[0,111],[59,99],[132,103],[200,107],[200,180+bottom],[0,180+bottom]],'#6d8055');
  rect(0,119,200,61+bottom,'#999082');
  drawBrecenaCobbles(0,200,bottom);
 }
 if(zone===6){
  if(brecena?.morning){
   const sunY=brecena.sunrise?45-Math.min(1,time/3000)*28:17;
   ctx.beginPath();ctx.arc(34,sunY,10,0,Math.PI*2);ctx.fillStyle='#f7d879';ctx.fill();
  }
  rect(0,46,200,76,'#9eb4c5');rect(0,113,200,9,'#9e8b75');brecenaRoof(0,29,200,17);
  for(const x of [23,69,95,148])brecenaWindow(x,58,22,32,brecena?.phase>=4&&brecena.intro&&x!==69?null:true);
  for(const x of [23,95,148])brecenaWindow(x,101,18,14,false);
  rect(61,94,24,27,'#a5785e');rect(64,97,18,24,'#544238');rect(73,109,1.3,1.3,'#d9be89');
  rect(102,94,30,8,'#344b51');avLabel('EL COLMADO',117,100,'#f6eacb',5);
 }else if(zone===5){
  rect(20,43,180,79,'#c9b68c');rect(20,43,5,79,'#a89a7e');brecenaRoof(21,26,179,17);
  for(const x of [53,117]){
   brecenaWindow(x,52,28,33,false);
   for(let dx=0;dx<28;dx+=4)rect(x+dx,71,1,14,'#302d2c');
   rect(x,72,29,1.2,'#3a302b');
  }
  brecenaWindow(53,100,25,17,false);rect(119,96,30,26,'#4b3a30');
  poly([[108,88],[163,88],[172,98],[104,98]],'#77764c');rect(104,98,68,4,'#575940');
  rect(82,91,26,8,'#6c5944');avLabel('CASA PILOÑA',94,97,'#f0dbc1',4);
 }else if(zone===4){
  rect(25,64,145,56,'#dddace');rect(104,66,5,54,'#b1a17d');rect(151,66,6,54,'#b1a17d');
  rect(68,36,56,22,'#bcb5a0');poly([[66,37],[74,31],[95,24],[117,31],[126,37]],'#929381');
  for(const x of [76,101]){
   ctx.beginPath();ctx.arc(x+7,42,7,Math.PI,0);ctx.lineTo(x+14,56);ctx.lineTo(x,56);
   ctx.fillStyle='#657778';ctx.fill();
   poly([[x+4,43],[x+10,43],[x+11,52],[x+13,54],[x+2,54],[x+4,51]],'#4a4841');
  }
  line([[94,23],[94,16]],'#535750',1.7);line([[91,19],[97,19]],'#535750',1.7);
  poly([[57,64],[68,54],[124,54],[134,64]],'#dedacf');brecenaRoof(22,57,151,12);
  ctx.beginPath();ctx.arc(89,98,12,Math.PI,0);ctx.lineTo(101,119);ctx.lineTo(77,119);
  ctx.fillStyle='#9b8b75';ctx.fill();
  ctx.beginPath();ctx.arc(89,100,8,Math.PI,0);ctx.lineTo(97,119);ctx.lineTo(81,119);
  ctx.fillStyle='#5b4838';ctx.fill();rect(89,94,.9,25,'#45372d');
 }else if(zone===7){
  rect(0,93,200,26,'#abb9bd');rect(0,115,200,4,'#9d8a74');
  if(brecena.night||brecena.morning){
   ctx.save();ctx.translate(139,118);ctx.scale(.76,.76);drawJanoVan(0,0,0,false,true);ctx.restore();
  }
  drawAmandiChair(65,151,1);
  drawAmandiChair(129,155,-1);
  drawAmandiTable(99,143,34);
  if(brecena?.intro)drawBrecenaCider(108,135,1);
 }
}
function drawBrecenaBarrel(x,y){
 poly([[x-11,y-1],[x+11,y-1],[x+10,y+17],[x+6,y+20],[x-6,y+20],[x-10,y+17]],'#8b684e');
 line([[x-10,y+4],[x+10,y+4]],'#4c4a43',2);line([[x-9,y+15],[x+9,y+15]],'#4c4a43',2);
 ctx.beginPath();ctx.ellipse(x,y-1,12,4,0,0,Math.PI*2);ctx.fillStyle='#ad8d64';ctx.fill();
}
function drawBrecenaPoolDetails(time){
  if(!brecena?.night){ctx.beginPath();ctx.arc(162,45,11,0,Math.PI*2);ctx.fillStyle='#f4d371';ctx.fill()}
  poly([[0,98],[77,66],[128,69],[152,93],[174,101],[191,115],[185,151],[144,162],[0,157]],'#6f7770');
  poly([[71,71],[97,68],[93,105],[100,125],[62,127],[72,108]],'#c4ddd6');
  for(let i=0;i<8;i++)line([[75+i*2,77],[70+i*2,113+(time/70+i)%13]],i%2?'#f3f5df':'#95c6c2',.85);
  poly([[5,130],[50,118],[112,118],[167,130],[185,151],[144,167],[39,161],[10,151]],'#519a9a');
  for(let i=0;i<19;i++){
   const x=21+seed(i+812)*138,y=129+seed(i+43)*26;
   rect(x+(time/350+i)%3,y,5+seed(i+541)*12,.64,'#a6d3bf');
  }
  const {x,y}=brecenaPoolSign;
  rect(x-1.5,y-28,3,28,'#73523d');
  rect(x-23,y-25,46,12,'#60563a');
  avLabel('LA POZA',x,y-17,'#fff0ce',6.3);
}
function drawBrecenaCatTree(){
   line([[111,139],[108,102],[112,65]],'#654733',8);
   for(const [x,y] of [[84,90],[137,84],[127,72]]){
    line([[111,99],[x,y]],'#654733',3);
    ctx.save();ctx.translate(x,y);ctx.scale(1.2,1.2);tree(0,8,true);ctx.restore();
   }
}
function drawBrecenaSleeper(person,x,y){
 const skin=people[person].skin;
 ctx.save();ctx.translate(x+9,y-5);ctx.rotate(-Math.PI/2);ctx.scale(.65,.65);
 drawFace(person,0,skin,false);
 for(const side of [-1,1])line([[side*2.9-1,4.8],[side*2.9+1,4.8]],'#65524a',.85);
 ctx.restore();
 poly([[x+17,y-8],[x+30,y-7],[x+44,y-4],[x+46,y+2],[x+17,y+2]],'#648194');
 line([[x+19,y-7],[x+19,y+1]],'#b3c5cb',.8);
}
function drawBrecenaInterior(zone,top,bottom){
 rect(0,-top,200,180+top+bottom,zone>=10?'#b0bebb':'#c6b093');rect(0,120,200,60+bottom,'#8b7763');
 for(let y=122;y<180+bottom;y+=9)line([[0,y],[200,y]],'#a18a71',.65);
 if(zone===8||zone===9){
  for(const [i,person] of (zone===9?[4,3,0]:[1,2]).entries()){
   const x=5+i*66;
   for(const y of [86,110]){
    rect(x,y,50,10,'#755a48');rect(x+2,y-2,46,6,'#f0e6cf');rect(x+5,y-3,13,5,'#d9c9aa');rect(x+20,y-1,27,6,'#648194');
   }
   for(const xx of [x,x+48])rect(xx,74,2.8,49,'#624b3d');
   for(let y=83;y<120;y+=6)rect(x+37,y,12,1.1,'#9d7651');
   if(brecena.night&&person!==4)drawBrecenaSleeper(person,x,110);
   if(person<5&&!brecena.toSietes){
    rect(x+25,116,21,13,['#557790','#825c5a','#678258','#a36456','#9d8c51'][person]);
    rect(x+28,126,15,2,'#424848');avLabel(brecenaNames[person],x+35.5,124,'#fff0d6',3.9);
   }
  }
  if(zone===8){
   rect(143,64,42,61,'#514137');
   rect(146,67,36,56,'#a87853');
   rect(150,71,28,51,'#73523d');
   for(const y of [75,99]){
    rect(153,y,22,18,'#8a6246');
    rect(154,y+1,20,1,'#ab8059');
    rect(153,y+17,22,1,'#5f4536');
   }
   rect(171,96,4,1.6,'#e0bd75');
   rect(172,98,1.2,2,'#c3a564');
   rect(147,81,2,3,'#4c3d34');rect(147,110,2,3,'#4c3d34');
   rect(141,123,46,3,'#aa9278');
   rect(150,55,28,7,'#4b6254');avLabel('SALIDA',164,60.5,'#fff0d4',4.7);
  }
 }else{
  for(let x=0;x<200;x+=18)line([[x,57],[x,120]],'#78918a',.65);
  for(let y=57;y<120;y+=12)line([[0,y],[200,y]],'#78918a',.65);
  if(zone===10){
   rect(76,60,74,68,'#8ba9a8');rect(82,63,62,60,'#a6c4c6');line([[114,68],[114,122]],'#e0efe7',1.5);
   line([[119,80],[119,72],[103,72]],'#5f6b68',2);rect(99,72,8,3,'#778983');rect(75,124,77,5,'#dee2cb');
  }else{
   rect(60,73,32,26,'#627a79');rect(63,75,26,21,'#b9d2cd');line([[65,91],[85,77]],'#e4ece1',1);
   // Ceramic pedestal basin, recessed bowl and chrome mixer tap.
   ctx.beginPath();ctx.ellipse(76,128,13,2.5,0,0,Math.PI*2);ctx.fillStyle='#605f5555';ctx.fill();
   poly([[70,113],[83,113],[81,126],[85,130],[67,130],[71,125]],'#c5cfcb');
   line([[72,116],[73,126],[78,127]],'#f3f2e5',1.7);
   ctx.beginPath();ctx.ellipse(76,110,23,7,0,0,Math.PI*2);ctx.fillStyle='#e8ede3';ctx.fill();
   ctx.beginPath();ctx.ellipse(76,109,17,4.5,0,0,Math.PI*2);ctx.fillStyle='#a2b8b7';ctx.fill();
   ctx.beginPath();ctx.ellipse(76,110,12,2.8,0,0,Math.PI*2);ctx.fillStyle='#d9e3de';ctx.fill();
   rect(75,110,2.5,1,'#5b6d70');
   line([[76,105],[76,99],[82,99],[82,103]],'#5c7178',2.8);
   line([[75.5,104],[75.5,98.5],[81.5,98.5]],'#e4eeea',1);
   rect(73,102,7,1.5,'#b5c4c2');rect(93,104,4,5,'#8babc5');
   // Cistern, flush button, oval seat and curved porcelain base.
   ctx.beginPath();ctx.ellipse(145,132,17,2.8,0,0,Math.PI*2);ctx.fillStyle='#605f5555';ctx.fill();
   rect(134,96,23,19,'#bcc9c6');rect(135,96,21,3,'#eef0e5');rect(136,100,18,13,'#dce3dc');
   rect(144,97,5,1.4,'#84969a');
   poly([[134,116],[155,116],[153,123],[150,127],[152,131],[139,131],[141,126],[135,122]],'#c4cfca');
   line([[139,122],[143,126],[142,129]],'#f0f0e4',1.8);
   ctx.beginPath();ctx.ellipse(145,116,16,7,0,0,Math.PI*2);ctx.fillStyle='#eef0e6';ctx.fill();
   ctx.beginPath();ctx.ellipse(145,115,11,4.7,0,0,Math.PI*2);ctx.fillStyle='#80999c';ctx.fill();
   ctx.beginPath();ctx.ellipse(145,116,7.5,2.5,0,0,Math.PI*2);ctx.fillStyle='#afcece';ctx.fill();
   line([[131,115],[134,111],[145,109],[155,111]],'#f8f6e9',1.1);
  }
 }
}
function drawBrecenaResidents(zone,now){
 const spots=brecenaSpots(zone);
 for(const p of spots){
  const {id,x,y}=p;
  if(id.startsWith('depart'))drawAmandiHiker(Number(id.slice(6)),x,y,.85,-1,0);
  else if(id.startsWith('morning'))figure(Number(id.slice(7)),x,y,.85,1,false,0,{plain:true,noPack:true});
  else if(id==='laura')drawLaura(x,y,.93,now,false);
  else if(id==='jano')drawJano(x,y,.86,0,true);
  else if(['priest','farmer1','farmer2','client1','client2'].includes(id))drawBrecenaNpc(id,x,y,now);
  else if(id.startsWith('friend')){
   const player=Number(id.at(-1));
   if(player===1||player===3)drawAmandiSeatedFriend(player,x,y,now,null);
   else if(player===2)figure(2,x,y,.85,1,false,0,{amandiDrink:'#98c8c9',time:now/1000,noPack:true});
   else if(brecena.intro){
    figure(0,x,y,.85,-1,false,0,{plain:true,noPack:true});
    line([[x-12,y],[x-22,y-22],[x-29,y]],'#34393b',1.4);
    rect(x-28,y-27,12,7,'#333940');rect(x-30,y-25,3,4,'#7b9caa');
   }else figure(0,x,y,.86,1,false,0,{amandiDrink:'#98c8c9',time:now/1000,noPack:true});
  }else if(id.startsWith('window')){
   const player=Number(id.at(-1));
   const sill=90;
   ctx.save();
   ctx.beginPath();ctx.rect(x-9,60,18,sill-60);ctx.clip();
   ctx.translate(x,sill-24);
   drawPortraitBody(player,now,null);
   drawFace(player,0,people[player].skin,true);
   ctx.restore();
  }else if(id==='black'||id==='coca'){
   const isWhite=id==='coca';
   const elapsed=now-brecena.whiteFled;
   const flee=isWhite&&brecena.phase<2&&brecena.whiteFled&&elapsed<1600?elapsed/15:0;
   if(!isWhite||!brecena.whiteFled||brecena.phase>=2||elapsed<1600)drawBrecenaCat(x+flee,zone===2?91:y,isWhite,brecena.phase>=3);
  }
 }
 if(zone===7){
  for(const [x,y] of [[150,125],[180,139]]){
   drawBrecenaBarrel(x,y);
   rect(x+5,y-11,2.8,9,'#88b8bc');
   rect(x+5.6,y-13,1.6,2.5,'#d7ece5');
  }
 }
 if(zone===2&&brecena.phase===2&&!brecena.catWalk&&brecena.cat===2&&!brecena.climbed)drawBrecenaCat(126,91,true,false);
}
function drawBrecenaRaven({x,y,dir,flying,age}){
 ctx.save();ctx.translate(x,y);ctx.scale(dir,1);
 const black='#121820',feather='#303c4b';
 if(flying){
  const flap=Math.sin(age/102)*10;
  poly([[-5,-6],[-15,-13-flap],[-20,-11-flap],[-13,-6-flap],[-17,-5-flap],[-8,-2],[-1,-3]],black);
  poly([[-9,-5],[-3,-13+flap],[1,-15+flap],[3,-11+flap],[-3,-4]],feather);
 }else{
  const stride=Math.sin(age/95)*1.5;
  line([[-3,-4],[-3+stride,-1],[-.6+stride,0]],'#35363b',.85);
  line([[1,-4],[1-stride,-1],[3.5-stride,0]],'#45484f',.85);
 }
 poly([[-13,-.5],[-8,-6],[-4,-9],[2,-9],[4,-7],[5,-11],[9,-12],[12,-9],[11,-6],[7,-5],[3,-2],[-2,-2],[-8,0]],black);
 poly([[-8,-4],[-4,-8],[2,-8],[4,-6],[1,-3],[-4,-3]],feather);
 line([[-6,-5],[-4,-4],[1,-4]],'#445365',.55);
 poly([[10,-9],[13,-9],[17,-7],[13,-6.5],[10,-6]],'#252b32');
 poly([[5,-9],[6,-11],[9,-11.4],[11,-9.6],[9.5,-8]],'#263541');
 rect(9.5,-9.7,1.15,1.05,'#e0bb63');rect(10,-9.6,.45,.65,'#111a22');rect(9.6,-9.7,.3,.3,'#fff4d2');
 line([[11,-7.8],[15,-7.2]],'#69717a',.4);
 for(let i=0;i<4;i++)line([[-7+i*2,-5.7],[-5+i*2,-3.6]],'#516073',.45);
 line([[-12,-.2],[-8,-1.5],[-5,-2.2]],'#465469',.6);
 if(!flying)for(const side of [-1,1]){const xx=side<0?-3+Math.sin(age/95)*1.5:1-Math.sin(age/95)*1.5;line([[xx,-1],[xx+2,0],[xx+3,.7]],'#727984',.45);line([[xx+1,0],[xx+.4,1]],'#727984',.4)}
 ctx.restore();
}
function drawWalkingCoca(now){
 const walk=brecena.catWalk;
 if(!walk)return;
 const t=(walk.from-walk.x)/(walk.from-walk.to);
 const ground=brecena.cat===0?167-16*t:151-17*t;
 const y=ground-Math.min(1,walk.climb/650)*(ground-91);
 ctx.save();ctx.translate(walk.x,y);ctx.scale(-1,1);
 const stride=still.matches?0:Math.sin(now/112)*2;
 drawBrecenaCat(0,0,true,false);
 for(const [x,dir] of [[-4,-1],[4,1]])line([[x,-1],[x+stride*dir,2]],'#eee9da',1.6);
 ctx.restore();
}
function drawBrecenaCat(x,y,white,sleeping){
 ctx.save();ctx.translate(x,y);
 const fur=white?'#f4eee0':'#202631',shade=white?'#c6c5bd':'#3b4658',light=white?'#fff9ec':'#596478',ink='#242a32';
 line([[-6,-2],[-11,-2],[-15,-6],[-14,-10]],ink,2.7);
 line([[-6,-2],[-11,-2],[-15,-6],[-14,-10]],shade,1.7);
 poly([[-8,-1],[-8,-5],[-5,-8],[1,-9],[6,-7],[8,-3],[6,1],[-5,1]],ink);
 poly([[-7,-1],[-7,-5],[-4,-7],[1,-8],[5,-6],[7,-3],[5,0],[-5,0]],fur);
 poly([[-6,-3],[-3,-5],[2,-5],[5,-2],[4,0],[-5,0]],shade);
 for(const xx of [-5,3]){rect(xx,-2,2.2,3.2,fur);line([[xx,.9],[xx+2,.9]],light,.65)}
 const hy=sleeping?-4:-7;
 ctx.translate(5,hy);
 poly([[-3,1],[-4,-5],[-1,-3],[2,-4],[5,-6],[6,0],[4,4],[0,4]],ink);
 poly([[-2.4,.4],[-3,-3.7],[-.8,-2.1],[2.5,-2.6],[4.5,-4.5],[5,0],[3.5,3.1],[0,3.2]],fur);
 poly([[-2.7,-3.6],[-1.3,-2.2],[-2.3,-1.7]],'#bc8d8a');poly([[4.3,-4.1],[3,-2.5],[4.6,-2]],'#bc8d8a');
 if(sleeping){line([[-1,.1],[.5,.4],[1.3,0]],shade,.65);line([[2.6,0],[3.5,.3],[4.1,-.1]],shade,.65)}
 else for(const xx of [-.5,3.2]){rect(xx-.6,-.3,1.5,1.2,'#b3c781');rect(xx,-.4,.45,1.3,'#222b31');rect(xx-.3,-.25,.25,.3,'#fff7db')}
 poly([[.9,1.1],[2.5,1.1],[1.7,1.9]],'#b77c7c');line([[1.7,1.9],[1.7,2.5],[.6,2.8]],shade,.4);line([[1.7,2.5],[2.7,2.7]],shade,.4);
 for(const side of [-1,1])for(const dy of [-.8,.7])line([[side<0?-.3:3,1.7],[side<0?-5:7,1.7+dy]],white?'#8f9999':'#b3bbc3',.35);
 ctx.restore();
}
function drawLaura(x,y,size,time,close,pose){
 ctx.save();ctx.translate(x,y);ctx.scale(size,size);
 const skin='#d8a27d';
 if(!close){
  rect(-7,-10,14,11,'#4c4d52');rect(-7,-1,6,2,'#373435');rect(1,-1,6,2,'#373435');
  ctx.translate(0,-32);
 }
 if(!close)portraitLowerBodyReady=true;drawPortraitBody(-1,time,pose??{hands:{[-1]:[-7,25],1:[8,25]}},'#7c5361',skin);
 poly([[-4.7,12],[4.8,12],[0,20]],skin);
 poly([[-6.6,8],[-6,-.1],[-3.8,-2.3],[3.7,-2.1],[6,0],[6.4,9],[4.8,11],[-5.3,11]],'#2b2226');
 poly([[-4.7,3],[-2,1.1],[4.3,2.1],[4.8,7.7],[2.1,11],[-2.1,11],[-4.8,8]],skin);
 for(const side of [-1,1]){
  const xx=side*2.7;line([[xx-1.1,3.6],[xx+.9,3.4]],'#513b3d',.5);
  rect(xx-1,4.8,1.9,1.1,'#fff3df');rect(xx-.1,4.8,.8,1.1,'#536c60');rect(xx+.1,4.8,.4,.9,'#292d32');
  rect(xx-1.4,7.2,1.6,.6,'#cf8e83');
 }
 line([[0,5.3],[-.5,7],[.5,7.2]],'#a76c56',.5);
 for(const side of [-1,1]){rect(side*5,7.8,.8,1.8,'#e5bd69')}
 line([[-2,11],[0,12.4],[2,11]],'#ead3a0',.55);
 line([[-1.7,8.7],[0,9.1+(close?Math.sin(time/91)*.55:0)],[1.6,8.5]],'#9a5860',.65);
 line([[-5.1,2.6],[-3.5,.3],[.7,.3]],'#58404a',.9);
 ctx.restore();
}
function drawLauraClose(time,bar=false){
 drawBrecenaBackground(bar?5:6,0);
 if(bar){
  rect(0,0,200,138,'#66513e');
  for(let y=26;y<=63;y+=18){
   rect(0,y,200,2,'#493b34');
   for(let x=5;x<200;x+=11){rect(x,y-8,3.6,8,x%3?'#78915b':'#ad8c59');rect(x+.6,y-10,2,2,'#bbb398')}
  }
 }
 drawLaura(101,34,3.35,time,true);
 if(bar){rect(0,112,200,26,'#805a42');rect(0,112,200,3,'#bf9065');drawBrecenaCat(151,108,true,true)}
 else{rect(48,19,104,11,'#364d54');avLabel('ALBERGUE EL COLMADO',100,27,'#fff0cf',6.4)}
}
function drawJano(x,y,size,time,seated=false,pockets=false,pose=null){
 const walk=still.matches||seated?0:Math.sin(time/240)*1.5;
 ctx.save();ctx.translate(x,y);ctx.scale(size,size);
 for(const i of [-1,1]){
  const dx=i*4,dy=walk*i;
  if(seated){
   const knee=dx+5;
   line([[dx,-13],[knee,-9]],'#a84748',5.6);
   line([[knee,-8],[knee,-1]],'#c69174',3.7);
   rect(knee-1.5,-2,5.4,2.5,'#604831');
   rect(knee-.5,-2,2,1,'#b6855b');
  }else{
   rect(dx-2.7,-14,5.4,8,'#a84748');rect(dx-1.8,-7,3.6,6+dy,'#c69174');
   rect(dx-2,-2+dy,5,2.5,'#604831');rect(dx-1,-2+dy,2,1,'#b6855b');
  }
 }
 ctx.translate(0,-38);
 portraitLowerBodyReady=true;drawPortraitBody(-1,time,pose??{hands:{[-1]:[-6.9,24],1:[6.8,24]}},'#293646','#c89173');
 if(pockets){
  for(const side of [-1,1]){
   poly([[side*4.5,24],[side*8,24],[side*7.5,28],[side*5,27]],'#a84748');
   line([[side*4.5,24],[side*7.2,25.5]],'#633838',.7);
  }
 }
 poly([[-7,23],[7,23],[7.5,30],[-7.5,30]],'#a84748');
 for(const dx of [-6.6,3.4])line([[dx,24],[dx+2.7,26]],'#633838',.85);
 drawJanoHead(time);
 avLabel('BATELA',0,17,'#f7eee0',3);
 line([[0,18.9],[0,23.3]],'#ece7d9',.68);
 line([[-1.7,20],[1.7,20]],'#ece7d9',.55);
 line([[-2.3,21.7],[-1.3,23],[0,23.4],[1.5,22.9],[2.3,21.7]],'#ece7d9',.65);
 ctx.restore();
}
function drawJanoHead(time,anger=0){
 rememberGameOverFace(0,6.5);
 const skin=anger>.7?'#d18a70':'#c89173';
 poly([[-6,4],[-5,-.8],[-2.6,-2.6],[2.9,-2.5],[5.1,-.4],[6,4],[5.3,8.8],[2.7,12],[-2.6,12],[-5.5,8.7]],skin);
 line([[-5,1],[-3.2,-1.3],[.6,-1.9],[3.9,-.7]],'#e1b08c',.64);
 poly([[-4.4,7.3],[-2.7,8.1],[2.8,8],[4.6,7],[4.1,9.8],[2.7,11.5],[-2.7,11.5],[-4.3,9.8]],'#7a6c63');
 rect(-3.8,4.2,3.5,2.2,'#a88e80');rect(.6,4.2,3.6,2.2,'#a88e80');
 line([[-4.8,4.1],[-3.8,4.5],[-.6,4.5],[.5,4.5],[4.3,4.5],[5.1,4]],'#49494a',.7);
 rect(-2.7,5,1.05,.72,'#353334');rect(2.2,5,1,.72,'#353334');
 if(anger===0)line([[-1.8,8.8],[.1,9.2+Math.sin(time/130)*.55],[1.8,8.7]],'#4f3536',.7);
 else{
  // Extra expressions only for the post-credits close-up.
  const furrow=.2+anger*1.35,open=(still.matches ? .25 : Math.abs(Math.sin(time/105)))*(.3+anger*.9);
  line([[-4.1,3.15-furrow*.45],[-1.05,3.35+furrow*.61]],'#57423d',.64+anger*.24);
  line([[1.05,3.35+furrow*.61],[4.15,3.15-furrow*.45]],'#57423d',.64+anger*.24);
  const width=1.6+anger*.85;
  poly([[-width,9.25],[0,8.65],[width,9.25],[width*.67,9.35+open],[0,9.45+open],[-width*.67,9.35+open]],'#503133');
  if(anger>.66&&open>.5)rect(-width*.65,9.12,width*1.3,.38,'#f3dac0');
  if(anger>.8){line([[-.7,1.8],[-.3,2.7]],'#895448',.42);line([[.75,1.8],[.35,2.7]],'#895448',.42)}
 }
}
function drawBrecenaHorreu(){
 mountains(200,138,true);
 rect(0,105,200,33,'#8e9672');
 for(const x of [43,139]){
  poly([[x,109],[x+5,91],[x+11,91],[x+16,109]],'#928674');rect(x,90,16,3,'#b5a486');
 }
 rect(36,58,125,34,'#5b4a3e');
 for(let x=40;x<161;x+=7)rect(x,59,.8,31,'#342e29');
 brecenaRoof(31,40,133,20);
 rect(149,51,1.6,64,'#5b5240');
 rect(151,55,28,17,'#526f9d');line([[157,57],[157,69]],'#edd389',1.6);line([[154,61],[161,61]],'#edd389',1.3);
 avLabel('BRECEÑA',167,67,'#f3e9cb',3.7);
}
function drawBrecenaCider(x,y,size,empty=false){
 ctx.save();ctx.translate(x,y);ctx.scale(size,size);
 poly([[-4,-8],[4,-8],[3,1],[-3,1]],'#e4e9df88');
 if(!empty){
  poly([[-3.6,-5],[3.6,-5],[2.7,.6],[-2.7,.6]],'#c9974a');
  line([[-3.4,-5],[3.4,-5]],'#f4d490',.65);
 }
 line([[-4,-8],[-3,1],[3,1],[4,-8]],'#f2ead4',.7);
 line([[-3,-7],[-2.6,-1]],'#fdf5e4',.6);
 ctx.restore();
}
function drawBrecenaPortraitLegs(id){
 portraitLowerBodyReady=true;
 const skin=id===5?'#c89173':people[id].skin;
 const pants=id===5?'#a84748':people[id].pants;
 for(const side of [-1,1]){
  const x=side<0?-7.5:.6;
  rect(x,28,6.9,9,pants);
  rect(x+.5,36,5.9,7,skin);
  line([[x,28],[x,37],[x+.5,37],[x+.5,43]],'#302b2e',.65);
  rect(x-.2,42,7.7,3.5,id===5?'#604831':'#4e4035');
  rect(x-.6,45,8.1,1.2,'#28272c');
  line([[x+1,42.8],[x+5.5,42.8]],'#aa9274',.6);
 }
 line([[-7.5,28],[7.5,28]],'#302b2e',.7);
}
function brecenaClose(id,time,zone=6,prop=''){
 if(zone<0)drawBrecenaHorreu();else drawBrecenaBackground(zone,time);
 const jano=id===5,skin=jano?'#c89173':people[id].skin;
 ctx.save();ctx.translate(100,27);ctx.scale(3.55,3.55);
 drawBrecenaPortraitLegs(id);
 drawPortraitBody(jano?-1:id,time,prop==='cider'||prop==='empty'?{side:1,hand:[10.2,13.9],grip:true}:null,jano?'#293646':id===4&&brecena?.phase>=2?'#75806b':people[id].shirt,skin);
 if(jano){drawJanoHead(time);avLabel('BATELA',0,17,'#f7eee0',3);line([[0,19],[0,23],[-1.6,22]],'#eae1cd',.65)}
 else drawFace(id,0,skin,true,false,false,[.4,1.1,.7,0][Math.floor(time/110)%4]);
 if(prop==='blush'){rect(-4,7,2,1,'#d88e80');rect(2.4,7,2,1,'#d88e80')}
 if(prop==='cider'||prop==='empty'){drawBrecenaCider(11,13,1.18,prop==='empty');drawHand(10,14,skin,-1,true)}
 ctx.restore();
}
function drawBrecenaShower(time){
 // Close-up only. Keep the walkable bathroom and its hotspots unchanged.
 rect(0,0,200,138,'#94adaa');
 rect(0,119,200,19,'#677f7c');
 rect(26,0,148,121,'#587779');
 for(let y=0;y<120;y+=15)for(let x=28;x<172;x+=18){
  rect(x,y,17.4,14.4,(x+y)%5===0?'#99bfbc':'#a7cac6');
  rect(x,y,17.4,.7,'#c7dfd8');
 }
 for(const x of [26,151]){
  rect(x,0,23,121,'#477a8399');
  for(const edge of [x,x+20]){
   rect(edge,0,3,121,'#466167');rect(edge+1,0,1,121,'#d6ece6');
  }
  for(const y of [27,34,91])line([[x+5,y],[x+17,y-15]],'#e0ffff77',1.6);
 }
 // Chrome riser, mixer and overhead rain shower.
 line([[139,76],[139,5],[100,5],[100,9]],'#496166',4);
 line([[138,76],[138,4],[99,4],[99,9]],'#f2faf3',1.4);
 rect(132,72,14,6,'#465e64');rect(133,73,12,3,'#cfdfdf');
 rect(134,74,2,2,'#b75546');rect(142,74,2,2,'#427ab0');
 poly([[80,11],[89,7],[111,7],[120,11]],'#648285');
 rect(80,10,40,4,'#40595e');rect(81,10,38,2,'#deeeea');
 for(let x=83;x<120;x+=4)rect(x,13,1,1,'#a9c7cd');
 rect(22,120,156,12,'#405c61');rect(23,120,154,10,'#b7d2ce');
 rect(28,120,144,6,'#82a6a6');rect(23,126,154,2,'#eef5ea');
 for(let i=0;i<60;i++){
  const u=(i%10-4.5)/4.5,f=(time/590+seed(i+970))%1;
  const x=100+u*(17+29*f),y=14+106*f;
  line([[x,y],[x+u*1.5,y+5]],'#edffffb0',.85);
 }
 const skin=people[4].skin;
 ctx.save();ctx.translate(100,24);ctx.scale(2.6,2.6);
 for(const side of [-1,1]){
  const hip=side*4;
  const leg=[[hip,28],[hip+side*.4,34],[hip,38]];
  line(leg,'#4c3835',5.9);
  line(leg,skin,4.6);
  rect(hip-2.1,37.5,4.8,1.9,skin);
 }
 drawBrecenaSwimmerTorso(4,skin,Math.sin(time/300)*.65);
 rect(-2.5,27,5,5,'#8a7266');
 drawFace(4,0,skin,true,false,false,[.4,1.4,.8][Math.floor(time/120)%3]);
 poly([[-6.5,3],[-6,-1],[-3,-3],[3.7,-2.7],[6.2,0],[6.2,3]],'#9abcb4');line([[-6,3],[6,3]],'#e0dfc7',.8);
 ctx.restore();
 for(let i=0;i<24;i++){
  const u=seed(530+i)*2-1,f=(time/530+seed(i+970))%1;
  const x=100+u*(17+25*f),y=14+106*f;
  if(y>21&&y<55&&Math.abs(x-100)<15)continue;
  line([[x,y],[x+u,y+3]],'#ebffff99',.8);
 }
 for(let i=0;i<8;i++){
  const y=119-(time*.025+i*18)%105;
  ctx.beginPath();ctx.ellipse(65+i*10,y,23,4,0,0,Math.PI*2);ctx.fillStyle='#f5f1e832';ctx.fill();
 }
 for(let i=0;i<4;i++)avLabel(i%2?'♫':'♪',37+i*42,68-Math.sin(time/380+i)*19,'#fff2bf',12);
}
function drawLauraAndPilo(time,kiss){
 drawBrecenaBackground(6,0);
 const piloX=kiss?85:65,lauraX=kiss?105:129,feet=128,scale=1.55;
 ctx.save();ctx.translate(piloX,feet);ctx.scale(scale,scale);
 for(const side of [-1,1]){
  const x=side*4;
  rect(x-3,-13,6,8,'#59657b');
  rect(x-2,-5,4,3,people[4].skin);
  rect(x-3,-3,7,3,'#493d33');
  rect(x-3,-1,7,1,'#27292a');
 }
 ctx.translate(0,-40);
 portraitLowerBodyReady=true;drawPortraitBody(4,time,{hands:{[-1]:[-8,25],1:kiss?[8,24]:[14,22]}},'#75806b');
 drawFace(4,0,people[4].skin,true,false,false,kiss?0:[.3,1.3,.65][Math.floor(time/115)%3]);
 if(kiss){rect(2,7.8,2.7,1,'#db8c78')}
 ctx.restore();
 drawLaura(lauraX,feet,scale,time,false,kiss?undefined:{hands:{[-1]:[-14,22],1:[8,25]}});
 if(kiss){
  poly([[93,79],[91,75],[94,73],[97,75],[100,73],[103,75],[102,79],[97,83]],'#d18a89');
  drawBrecenaCat(126,127,true,false);
 }else drawBrecenaCat(97,feet-22*scale+4,true,false);
}
function drawBrecenaSwimmerTorso(id,skin,step){
 const pilo=id===4,outline='#67483a',shadow='#a77458',light='#e0af8a';
 const shoulder=pilo?7.8:10.5;
 const torso=pilo
  ?[[-4,12],[-shoulder,14],[-7,21],[-9,26],[-7,30],[7,30],[9,26],[7,21],[shoulder,14],[4,12]]
  :[[-4,12],[-shoulder,14],[-10,18],[-6,24],[-5.5,30],[5.5,30],[6,24],[10,18],[shoulder,14],[4,12]];
 for(const side of [-1,1]){
  const elbow=[side*(shoulder+2.2),21+side*step],hand=[side*(shoulder+.6),27-side*step*2];
  const arm=[[side*(shoulder-1),16],elbow,hand];
  line(arm,outline,pilo?4.4:6.3);
  line(arm,skin,pilo?3.3:5.1);
  if(!pilo)line([[side*(shoulder+.2),17],elbow],light,1.25);
  drawHand(hand[0],hand[1],skin,-side,false,.9);
 }
 poly(torso,skin);line([...torso,torso[0]],outline,.8);
 if(pilo){
  line([[-6.8,26],[-3.4,28],[1,28.8],[6.1,27.5]],shadow,.95);
  line([[-5.5,24],[-2.5,22.7],[1.8,22.6],[4.2,23.8]],light,1.1);
 }else{
  line([[0,15.7],[0,25.5]],shadow,.75);
  for(const side of [-1,1]){
   line([[side*8.6,17.8],[side*6,19.8],[side*1.1,20]],shadow,1.05);
   line([[side*8.6,15.6],[side*5,15.6],[side*1.3,16.3]],light,.9);
   for(const y of [22,24,26])line([[side*.9,y],[side*3.7,y-.3]],shadow,.8);
  }
 }
}
function drawBrecenaBathEntry(time){
 drawBrecenaBackground(0,time);
 for(const [i,id] of [[0,4],[1,0]]){
  const startX=62+i*34,startY=170+i*4,age=Math.max(0,time-i*280);
  const undressed=age>=1050;
  const walk=Math.max(0,Math.min(1,(age-4050)/2600));
  const x=startX+walk*23;
  const depth=Math.max(0,Math.min(1,(walk-.28)/.72));
  const stride=walk>0&&walk<1?Math.sin(age/106-depth*5):0;
  const step=stride*(1-depth*.66);
  const feet=startY-walk*36+depth*12;
  const y=feet-Math.abs(step)*1.45;
  const waterline=depth>0?feet-depth*25:180;
  const skin=people[id].skin,shirt=people[id].shirt;
  if(undressed){
   poly([[startX-11,startY-1],[startX-8,startY-4],[startX+2,startY-3],[startX+5,startY]],shirt);
   rect(startX-9,startY-2,8,2,'#414550');
  }
  ctx.save();
  ctx.beginPath();ctx.rect(0,0,200,waterline);ctx.clip();
  ctx.translate(x,y-38);
  for(const side of [-1,1]){
   const hip=side*4,foot=[hip+step*side*2,38+step*side*1.6];
   line([[hip,28],[hip+side*.4,34],foot],'#4c3835',5.9);
   line([[hip,28],[hip+side*.4,34],foot],undressed?skin:'#495c67',4.6);
   rect(foot[0]-2.1,foot[1]-.5,4.8,1.9,undressed?skin:'#4e4034');
  }
  const reach=undressed?0:Math.sin(Math.max(0,age)/190)*4;
  if(undressed)drawBrecenaSwimmerTorso(id,skin,step);
  else {portraitLowerBodyReady=true;drawPortraitBody(id,age,{hands:{[-1]:[-8,25-reach],1:[8,25-reach]}},shirt,skin);}
  drawFace(id,0,skin,true);
  if(undressed){
   if(id===4)rect(-2.5,27,5,5,'#8a7266');
   else for(let tile=0;tile<8;tile++)rect(-3.5+tile%2*3.5,25.5+Math.floor(tile/2)*3.8,3.5,3.8,(tile+Math.floor(tile/2))%2?'#c29a82':'#8a7266');
  }
  ctx.restore();
  if(depth>0){
   const spread=Math.min(1,depth*7)*(8+depth*5),wave=Math.sin(age/180)*.7;
   line([[x-spread,waterline+1],[x-spread*.5,waterline-.5],[x,waterline+wave],[x+spread*.6,waterline-.4],[x+spread,waterline+1]],'#a3cdca',.85);
   line([[x-spread*.7,waterline+2.5],[x+spread*.3,waterline+3.3],[x+spread*.85,waterline+2.7]],'#72b0af',.65);
   if(Math.abs(stride)>.7&&depth<.8){
    const offset=stride>0?1:-1;
    rect(x+offset*6,waterline-2.6,1,.8,'#b5dbd4');
    rect(x+offset*9,waterline-1.35,.8,.65,'#a3cdca');
   }
  }
 }
}
function drawBrecenaBath(time){
 drawBrecenaBackground(0,time);
 for(const [i,id] of [[0,4],[1,0]]){
  const x=58+i*79,y=58+Math.sin(time/380+i)*1.65,skin=people[id].skin;
  ctx.save();
  ctx.beginPath();ctx.rect(0,0,200,122);ctx.clip();
  ctx.translate(x,y);ctx.scale(2.65,2.65);
  const filming=id===0;
  portraitLowerBodyReady=true;drawPortraitBody(id,time,filming?{side:1,hand:[10,9],grip:true}:null,skin,skin);
  if(filming){
   const shade='#a77458',highlight='#e0af8a';
   line([[0,15.8],[0,22.8]],shade,.7);
   for(const side of [-1,1]){
    line([[side*7,16],[side*4.5,15.7],[side*1.2,16.4]],highlight,.85);
    line([[side*7.5,18.4],[side*5.8,20],[side*1.1,20.2]],shade,1);
   }
   line([[-9.1,17.4],[-10.3,19.7],[-9.8,21.5]],highlight,1.15);
   line([[-8.5,19.1],[-9.1,21.2]],shade,.75);
   line([[10.8,19.2],[11.8,17.5],[11.8,15.5]],highlight,1.15);
   line([[9.8,17.8],[10.7,16.1]],shade,.8);
  }
  drawFace(id,0,skin,true,false,false,filming?[.25,1.4,.65][Math.floor(time/120)%3]:0);
  if(filming){
   rect(7,6,7,4.6,'#2d383d');rect(7.6,6.6,5.8,3.2,'#9cb8b5');
   rect(12,7,1,1,'#ce5956');drawHand(10,10,skin,-1,true);
  }
  ctx.restore();
 }
 poly([[0,122],[20,121],[44,123],[69,121],[94,122],[119,121],[145,123],[175,121],[200,122],[200,138],[0,138]],'#519a9a');
 for(const x of [58,137]){
  const ripple=Math.sin(time/340+x)*3;
  line([[x-23+ripple,125],[x-6+ripple,125],[x+10+ripple,126],[x+24+ripple,125]],'#a6d2cb',.85);
 }
}
function drawJanoVan(x,y,time,door=false,parked=false){
 const wobble=door||parked?0:Math.sin(time/95)*.65;
 ctx.save();ctx.translate(x,y+wobble);
 poly([[-36,0],[-36,-27],[-31,-33],[13,-33],[22,-26],[31,-18],[36,-15],[36,0]],'#a6abb1');
 rect(-33,-29,44,2,'#d1d4d1');
 poly([[14,-29],[20,-24],[27,-17],[14,-17]],'#5e7f8b');
 rect(-30,-28,17,13,'#6c8790');rect(-10,-28,18,13,'#5f7a85');
 line([[11,-30],[11,-3]],'#626769',.8);
 rect(13,-12,5,1.5,'#4e5150');rect(31,-13,5,4,'#f4dfa0');
 rect(-36,-10,3,5,'#9a5145');rect(-39,-3,7,2,'#4c4e4b');
 line([[-29,-8],[-20,-10],[-15,-8]],'#806f5b',1.1);
 line([[-5,-5],[1,-8],[5,-7]],'#786753',1);
 rect(-36,-1,73,3,'#5a5e60');rect(29,1,9,2,'#8a8d88');
 for(const wx of [-24,24]){
  ctx.beginPath();ctx.arc(wx,2,6.7,0,Math.PI*2);ctx.fillStyle='#303237';ctx.fill();
  ctx.beginPath();ctx.arc(wx,2,3.2,0,Math.PI*2);ctx.fillStyle='#878b8d';ctx.fill();
 }
 if(door){
  poly([[11,-29],[24,-25],[24,0],[11,-3]],'#c0c4c5');
  poly([[13,-26],[22,-23],[22,-16],[13,-18]],'#5b7a86');
  line([[22,-12],[24,-11]],'#555f61',1);
 }
 for(let i=0;i<(parked?0:18);i++){
  const age=(time/1500+i/18)%1;
  const sx=-37-age*40,sy=-1-age*20-Math.sin(i*3)*3;
  ctx.beginPath();ctx.arc(sx,sy,1.5+age*6,0,Math.PI*2);
  ctx.fillStyle='rgba(136,132,122,'+(.55*(1-age))+')';ctx.fill();
 }
 ctx.restore();
}
function drawJanoArrival(time){
 const extra=Math.max(0,ctx.canvas.height/density-180);
 ctx.save();ctx.translate(0,extra*.5);
 drawBrecenaBackground(6,time,extra*.5,extra*.5);
 const travel=Math.min(1,time/5000),ease=1-Math.pow(1-travel,2);
 drawJanoVan(42+ease*75,147,time);
 ctx.restore();
}
function drawJanoExit(time){
 const extra=Math.max(0,ctx.canvas.height/density-180);
 ctx.save();ctx.translate(0,extra*.5);
 drawBrecenaBackground(6,time,extra*.5,extra*.5);
 drawJanoVan(65,114,time,true);
 const descend=Math.min(1,time/1000),walk=Math.max(0,Math.min(1,(time-1000)/4000));
 drawJano(84+walk*41,115+descend*13+walk*7,1.1+walk*.95,time*.5,false,descend===1);
 ctx.restore();
}
function drawBrecenaToast(time){
 drawBrecenaHorreu();
 const tap=Math.sin(time/280)*1.6;
 for(const [id,x,dir] of [[4,58,1],[5,142,-1]]){
  const jano=id===5,skin=jano?'#c89173':people[4].skin;
  ctx.save();ctx.translate(x,58);ctx.scale(1.55,1.55);
  for(const side of [-1,1]){
   const legX=side*4;
   rect(legX-2.8,28,5.6,10,jano?'#a84748':'#59657b');
   rect(legX-2.1,38,4.2,6,skin);
   rect(legX-3,43,7,2.5,jano?'#69503a':'#423a34');
  }
  const hand=[dir*(14+tap),18];
  portraitLowerBodyReady=true;drawPortraitBody(jano?-1:4,time,{side:dir,hand,grip:true},jano?'#293646':'#75806b',skin);
  if(jano){drawJanoHead(time);avLabel('BATELA',0,17,'#f7eee0',3)}
  else drawFace(4,0,skin,true,false,false,[.55,1.2,.9][Math.floor(time/122)%3]);
  drawBrecenaCider(hand[0],hand[1]-2,1.08);
  drawHand(hand[0],hand[1],skin,-dir,true);
  ctx.restore();
 }
 for(let i=0;i<8;i++)avLabel('JA, JA, JA',20+seed(i+174)*154,35+(time*.025+i*19)%81,'#fff0b9',5.5);
}
function brecenaRoadSign(x,y){
 drawTransitionTownSign('BRECEÑA',122,8,74,27);
}

function drawBrecenaNight(zone,top,bottom){
 rect(0,-top,200,180+top+bottom,zone>=8?'#10172e88':'#09142cbb');
 if(zone>=8)return;
 for(let i=0;i<25;i++)rect(seed(i+37)*196,-top+seed(i+302)*40,seed(i+43)>.7?1.2:.6,.8,'#e1e9cf');
 if(zone===6){ctx.beginPath();ctx.arc(157,16-top,8,0,Math.PI*2);ctx.fillStyle='#e9e6b9';ctx.fill()}
 if(zone===6||zone===4){
  line([[179,154],[179,82],[171,79]],'#252d35',1.7);
  rect(166,78,9,7,'#f3d57f');
  poly([[167,85],[149,160],[196,160],[174,85]],'#efce6929');
 }
}

function drawBrecenaNpc(kind,x,y,time){
 const priest=kind==='priest',farmer=kind.startsWith('farmer'),woman=kind.startsWith('client');
 const shirt={priest:'#303945',farmer1:'#98765b',farmer2:'#708057',client1:'#ad7282',client2:'#6595a4'}[kind];
 const hair=kind==='farmer2'?'#493d32':kind==='client1'?'#d4ad61':kind==='client2'?'#503b35':'#b4b6ad';
 const skin=kind==='farmer1'?'#c99572':'#e0ad88',scale=farmer?1.03:woman?.88:.94,ink='#2a3038';
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
 rect(-7,0,15,1.5,'#18262b66');
 for(const side of [-1,1]){
  const xx=side*3.4;line([[xx,-15],[xx,-7],[xx+side*.5,-1]],ink,5.5);line([[xx,-15],[xx,-7],[xx+side*.5,-1]],priest?'#303844':woman?'#4b5364':'#57594e',3.9);
  rect(xx-2,-2,5.4,2.3,'#493f39');rect(xx-1.7,-2,4.7,.6,'#9b8b73');
 }
 ctx.translate(0,-38);
 portraitLowerBodyReady=true;drawPortraitBody(-1,time,{noLegs:true,hands:{[-1]:[-8,26],1:[8,25]}},shirt,skin);
 if(priest){rect(-2,12,4,2.2,'#eee9d9');line([[0,15],[0,25]],'#596571',.6);rect(2.5,18,2,1,'#d7c78c')}
 else if(farmer){
  for(const side of [-1,1]){line([[side*4,13],[side*4.8,28]],'#594b40',1.1);rect(side*4-1,19,3.3,4,'#b49772');line([[side*4-1,20],[side*4+2,20]],'#d6bd93',.4)}
  line([[0,14],[0,28]],'#5b574c',.6);for(let yy=16;yy<27;yy+=3)rect(.5,yy,.6,.7,'#dec499');
 }else{poly([[-4.5,12],[0,16],[4.5,12]],'#edc8a2');line([[-3,13],[0,16],[3,13]],'#f0d7a2',.7);line([[-6,23],[6,23]],'#375764',1)}
 poly([[-5.7,1],[-3.4,-1],[3.4,-1],[5.6,1.5],[5.8,7.4],[3.5,11.3],[0,12],[-3.8,10.8],[-5.6,7]],ink);
 poly([[-4.8,1.5],[-3,-.1],[3,-.1],[4.8,2],[4.8,7],[3,10],[0,10.9],[-3.1,9.7],[-4.8,6.6]],skin);
 poly([[-4.4,6],[-3,9],[0,10],[3.3,9],[4.6,6.3],[3.2,10.2],[0,11],[-3.4,10]],'#b97e60');
 for(const side of [-1,1]){const xx=side*2.6;line([[xx-1.2,2.9],[xx+1,2.6]],hair,.65);rect(xx-1,4.2,2,1.4,'#fff0d6');rect(xx-.1,4.4,.8,1.2,'#43594d');rect(xx,4.4,.4,1,'#232e35')}
 line([[0,4.8],[-.6,7],[.5,7.1]],'#9c674f',.55);line([[-1.8,8.5],[0,9.1],[1.8,8.4]],woman?'#a95f6e':'#754d40',.65);
 if(woman){poly([[-5.5,7],[-6.4,1],[-4.2,-2.5],[1,-3],[4.6,-1.6],[6,2],[5.3,8],[4.5,3],[1,.7],[-2.8,1.8],[-4.6,5]],hair);line([[-4,-.8],[0,-1.5],[3,-.5]],kind==='client1'?'#f0d491':'#826453',.65);for(const side of [-1,1])rect(side*5,7,.7,1.5,'#e5c27d')}
 else{poly([[-5.6,3],[-5.5,.3],[-3.4,-2],[3.3,-2],[5.3,.3],[5.5,3],[3.5,1.1],[-3.4,1]],hair);line([[-3.6,-.5],[2.6,-.6]],'#d1c9b0',.6)}
 if(farmer){poly([[-7,.2],[-5,-3.3],[4,-3.3],[6,.2]],'#777458');rect(-8,.1,16,1.5,'#b2a57a');line([[-4,-2.4],[3,-2.4]],'#bdb18a',.6)}
 ctx.restore();
}
