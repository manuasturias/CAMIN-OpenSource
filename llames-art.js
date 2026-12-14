// La Posada, terrace and tendejón redrawn from the supplied references.
function llamesStone(x,y,w,h){
 rect(x,y,w,h,'#b3ac98');
 const colors=['#b5aa91','#c6bdab','#a39f91','#bda08a','#d2c8b3','#9e9c92'];
 for(let row=0;row<h;row+=5)for(let col=-5;col<w;col+=9){const xx=Math.max(x,x+col+(row%10?4:0)),ww=Math.min(8.2,x+w-xx);if(ww>0)rect(xx,y+row,ww,Math.min(4.2,h-row),colors[Math.abs(Math.round(row*3+col))%colors.length])}
}
function llamesWindow(x,y,w=18,h=25){
 rect(x-2,y-2,w+4,h+4,'#b69c85');rect(x,y,w,h,'#4e4b40');rect(x+2,y+2,w-4,h-4,'#6d8584');rect(x+w/2-.5,y,1,h,'#624f3c');rect(x,y+h/2,w,1,'#624f3c');rect(x-1,y+h,w+2,2,'#aa8d70');
 rect(x+3,y+h-2,w-6,3,'#a66145');for(let i=0;i<3;i++){rect(x+4+i*4,y+h-4,2,2,['#a7453c','#af4d56','#d5d3b3'][i])}
}
function llamesPollard(x){
 rect(x-3,51,6,82,'#807f62');line([[x,64],[x-8,43]],'#77765c',3);line([[x+1,60],[x+10,45]],'#77765c',3);
 for(const [dx,dy,r] of [[-13,42,12],[0,31,16],[13,40,13],[0,49,15]]){ctx.beginPath();ctx.arc(x+dx,dy,r,0,Math.PI*2);ctx.fillStyle=dy%2?'#527a40':'#416f3c';ctx.fill()}
 for(let i=0;i<18;i++)rect(x-19+seed(i+x)*38,24+seed(i+x+7)*34,2,1.3,i%2?'#78944b':'#7e9f56');
}
function drawLlamesPosada(withTrees=true){
 rect(0,42,40,91,'#5d85b0');llamesStone(40,42,160,91);brecenaRoof(-4,20,208,24);
 for(const [x,y,w,h] of [[9,56,14,30],[48,59,17,28],[89,59,17,28],[149,59,17,28],[178,59,15,28],[49,110,19,17],[83,110,18,17],[146,110,18,17],[178,110,14,17]])llamesWindow(x,y,w,h);
 rect(107,88,30,46,'#b79f86');rect(112,92,20,42,'#302d29');rect(115,94,12,39,'#534131');line([[128,95],[128,132]],'#8f7955',.7);rect(126,115,1.4,1.7,'#e3c88a');
 poly([[66,88],[108,85],[160,87],[158,100],[109,98],[67,100]],'#866b4d');avLabel('POSADA DE LA VENTA',112,95,'#f3d9a1',5.7);
 for(const x of [104,140]){rect(x,103,2,8,'#3b3c35');rect(x-1,104,4,4,'#d7c58c')}
 rect(96,111,8,11,'#817153');avLabel('CA',100,116,'#e3dcc1',2.8);
 if(withTrees){llamesPollard(27);llamesPollard(173)}
}
function llamesRedChair(x,y,dir=1){
 rect(x-6,y-21,12,12,'#b7443c');rect(x-6,y-9,13,3,'#cc574b');line([[x-dir*5,y-20],[x-dir*5,y+5]],'#8d9690',1);for(const dx of [-5,5])line([[x+dx,y-6],[x+dx,y+6]],'#b2b8a9',.9);
}
function llamesTerraceTable(x,y,w=33){
 for(const dx of [-w*.35,w*.35])line([[x+dx,y],[x+dx*1.1,y+12]],'#9ba59c',1);rect(x-w/2,y-2,w,3,'#545d59');line([[x-w/2,y-2],[x+w/2,y-2]],'#c0c6b5',.8);
}
function drawLlamesSeated(id,x,seat,dir,time){
 llamesRedChair(x,seat+3,dir);ctx.save();ctx.translate(x,seat-30*.68);ctx.scale(.68*dir,.68);
 for(const [hip,knee] of [[-3,7],[3,12]]){line([[hip,29],[knee,31],[knee,43]],'#242b30',5);line([[hip,29],[knee,31],[knee,43]],people[id].pants,3.8);rect(knee-1,42,6,3,'#4e4035')}
 portraitLowerBodyReady=true;drawPortraitBody(id,time,{hands:{1:[8,24],'-1':[-6,25]}});drawFace(id,0,people[id].skin,true);ctx.restore();
}
function llamesNpcFace(hair,style='short'){
 drawFace(-1,0,'#deb08b',true,false,false,.25);
 poly([[-6,3],[-6,-1],[-3,-4],[3,-4],[6,-1],[6,2],[4,1],[2,-1],[-3,0],[-4,3]],hair);
 line([[-4,-2],[-1,-3],[3,-2]],style==='grey'?'#f2eadc':'#ffffff33',.7);
 if(style==='long')for(const side of [-1,1]){
  poly([[side*5,0],[side*7,4],[side*6,12],[side*4,11],[side*4,3]],hair);
  line([[side*5,3],[side*5.5,9]],'#ffffff26',.8);rect(side*5-.4,9,.8,1.3,'#e7c56e');
 }
 line([[-2,11],[0,11.5],[2,11]],'#a15d50',.6);
}
function drawLlamesTourist(x,y,shirt,hair,dir=1,child=false){
 const size=child?.58:.76;ctx.save();ctx.translate(x,y-36*size);ctx.scale(size,size);
 for(const [hip,knee] of [[-3,dir*8],[3,dir*12]]){
  line([[hip,25],[knee,28],[knee,46]],'#29343c',5);line([[hip,25],[knee,28],[knee,46]],child?'#55748a':'#687783',3.5);
  rect(knee-2,45,6,2.7,'#574535');line([[knee-2,47],[knee+4,47]],'#b49f7b',.6);
 }
 drawPortraitBody(-1,0,{noLegs:true,hands:{1:[8,25],'-1':[-7,25]}},shirt,'#deb08b');
 line([[-4,17],[-4,27]],'#ffffff33',.8);rect(-2,19,4,3,'#ffffff22');
 llamesNpcFace(hair,hair==='#79533b'?'long':'short');
 if(hair==='#bda06b'){
  poly([[-7,0],[-5,-4],[4,-4],[6,0]],'#dcc58b');line([[-8,1],[8,1]],'#9c8052',1.8);line([[-4,-2],[3,-2]],'#f7e4b7',.7);
  line([[-4,17],[5,26]],'#6b5b40',1.7);rect(4,24,5,5,'#394950');rect(5,25,3,2,'#90aeb3');
 }else if(!child){line([[0,15],[0,27]],'#e3bdb0',.6);rect(-.4,19,.8,.8,'#f4dfb1');rect(-.4,23,.8,.8,'#f4dfb1')}
 ctx.restore();
}
function drawLlamesEsther(x,y,size,now){
 ctx.save();ctx.translate(x,y-48*size);ctx.scale(size*1.04,size*1.04);
 for(const side of [-1,1]){line([[side*3,29],[side*4,45]],'#313d49',5);line([[side*3,29],[side*4,45]],'#556577',3.3);rect(side*4-2,44,6,3,'#493b36');line([[side*4-2,46.5],[side*4+4,46.5]],'#b69b76',.6)}
 drawPortraitBody(-1,now,{hands:{1:[8,25],'-1':[-8,25]}},'#6d8170','#deb08b');
 line([[-4,17],[-3,29]],'#a4b39b',.8);line([[3,17],[4,29]],'#44594d',.8);
 poly([[-3,14],[0,17],[3,14]],'#e8ddc1');line([[-2,15],[0,17],[2,15]],'#d5b66e',.6);
 llamesNpcFace('#85482f','long');
 for(const side of [-1,1])for(let i=0;i<5;i++){
  ctx.beginPath();ctx.arc(side*(5.6+Math.sin(i)*.4),i*2.7,1.5,0,Math.PI*2);ctx.fillStyle=i%2?'#b66d43':'#85482f';ctx.fill();
 }
 ctx.restore();
}
function drawLlamesTerrace(now){
 llamesStone(0,42,200,91);brecenaRoof(-4,20,208,24);
 for(const x of [16,76,151]){llamesWindow(x,59,23,28);llamesWindow(x,110,23,17)}
 for(const [x,y] of [[46,132],[107,132],[164,140]]){llamesRedChair(x-23,y,1);llamesRedChair(x+23,y,-1)}
 if(llames.phase<2){drawLlamesTourist(23,131,'#c7c394','#bda06b',1);drawLlamesTourist(69,131,'#be7a6c','#79533b',-1);drawLlamesTourist(46,121,'#78a4b9','#816044',1,true);}
 for(const [x,y] of [[46,132],[107,132],[164,140]])llamesTerraceTable(x,y,34);
 for(const x of [42,51]){rect(x,124,3,6,'#a8c9c4');rect(x+1,122,1,2,'#58778a')}
 if(llames.phase===0)figure(4,172,160,.76,-1,false,0,{plain:true,noPack:true,mouth:Math.sin(now/260)>0?.5:0});
 if(llames.phase===0){figure(0,136,157,.76,1,false,0,{plain:true,noPack:true,hands:{1:[11/.76,-20/.76]}});rect(145,133,7,5,'#2b3741');rect(151,134,2,3,'#809a9e');line([[147,135],[148,135]],'#d5e0d1',.5);}
}
function drawLlamesTendejon(now){
 llamesStone(0,42,200,96);brecenaRoof(-4,20,208,24);
 for(const x of [7,76,151])llamesWindow(x,59,20,28);
 poly([[0,77],[124,41],[203,70],[203,83],[124,55],[0,89]],'#65513b');line([[0,76],[124,39],[203,68]],'#b4825d',3);
 for(const x of [40,123,187]){rect(x,67,4,85,'#775a3c');line([[x+2,83],[x-12,69]],'#775a3c',3);line([[x+2,83],[x+16,69]],'#775a3c',3);rect(x-2,142,8,10,'#b4b2a1')}
 rect(44,88,140,51,'#8e8067');line([[46,88],[182,88]],'#5a4736',3);
 if(llames.phase===0)drawLlamesSeated(3,109,136,1,now);
 for(const x of [39,163])line([[x,133],[x-4,148]],'#5c4c36',2);
 rect(27,128,149,5,'#a08652');line([[28,128],[175,128]],'#d0b27a',1);
 llamesStone(0,151,200,14);
 for(const x of [22,73,155]){ctx.beginPath();ctx.arc(x,153,13,0,Math.PI*2);ctx.fillStyle='#b8ac92';ctx.fill();ctx.beginPath();ctx.arc(x,153,3,0,Math.PI*2);ctx.fillStyle='#4f493c';ctx.fill();for(let i=0;i<8;i++){const a=i*Math.PI/4;line([[x+Math.cos(a)*4,153+Math.sin(a)*4],[x+Math.cos(a+.2)*12,153+Math.sin(a+.2)*12]],'#908976',.6)}}
 ctx.beginPath();ctx.arc(168,98,13,0,Math.PI*2);ctx.strokeStyle='#4e4235';ctx.lineWidth=2;ctx.stroke();line([[155,98],[181,98]],'#4e4235',1);line([[168,85],[168,111]],'#4e4235',1);
}
function drawLlamesHouse(x,y,w,color){
 rect(x,y,w,133-y,color);brecenaRoof(x-2,y-13,w+4,15);for(let xx=x+9;xx<x+w-9;xx+=27)llamesWindow(xx,y+9,13,19);anayoDoor(x+w*.5-7,134,14,28);
}
function drawLlamesHorse(x,y,color,now,flip=1){
 ctx.save();ctx.translate(x,y);ctx.scale(flip,1);
 const grey=color==='#b6b5a6',coat=grey?'#b8bdb5':'#a9724f',light=grey?'#d8d9cb':'#c79467',shade=grey?'#878f89':'#815235',mane=grey?'#646e6a':'#493b32',ink='#45483d';
 ctx.beginPath();ctx.ellipse(-2,1,25,2.1,0,0,Math.PI*2);ctx.fillStyle='#73835b';ctx.fill();
 // Far legs, muscular haunches, joints and four separate hooves.
 for(const [hip,knee,ankle] of [[-13,-15,-13],[12,13,17]]){poly([[hip-2,-19],[hip+2,-19],[knee+1,-9],[ankle+1,-2],[ankle-2,-2],[knee-2,-9]],shade);rect(ankle-2,-2,5,2.4,ink)}
 const tail=Math.sin(now/850+x)*2;poly([[-21,-27],[-25,-25],[-28+tail,-18],[-29+tail,-7],[-26+tail,-9],[-24,-20],[-19,-24]],mane);
 poly([[-22,-25],[-19,-30],[-12,-32],[8,-31],[17,-27],[19,-22],[15,-14],[4,-12],[-14,-13],[-21,-18]],ink);
 poly([[-21,-25],[-18,-29],[-11,-31],[8,-30],[16,-26],[17,-21],[13,-15],[3,-13],[-13,-14],[-20,-19]],coat);
 poly([[-17,-28],[-9,-30],[8,-29],[14,-26],[8,-25],[-10,-26]],light);
 poly([[-18,-18],[-9,-16],[7,-16],[15,-21],[13,-15],[3,-13],[-12,-14]],shade);
 for(const [hip,knee,ankle] of [[-15,-12,-15],[9,9,7]]){
  poly([[hip-3,-20],[hip+2,-20],[knee+1,-10],[ankle+1,-3],[ankle-2,-3],[knee-2,-10]],coat);
  line([[hip-1,-18],[knee,-10],[ankle,-4]],light,.65);rect(ankle-2,-5,3.3,3,grey?'#deded0':'#dfcdb0');poly([[ankle-2,-2.5],[ankle+1,-2.5],[ankle+3,-.6],[ankle+3,1],[ankle-2,1]],ink);
 }
 // Head dips to the grass. Its ears, forehead blaze and soft muzzle remain readable.
 ctx.save();ctx.translate(11,-25);ctx.rotate(.61+Math.sin(now/1200+x)*.1);
 poly([[-3,7],[0,-9],[5,-15],[10,-15],[13,-9],[12,-1],[17,8],[15,11],[10,10],[4,2],[2,9]],coat);
 poly([[2,-8],[6,-13],[10,-12],[9,-3],[7,1],[4,-1]],light);
 poly([[-3,7],[-1,-10],[3,-16],[7,-17],[5,-12],[3,-6],[2,3]],mane);
 for(let i=0;i<5;i++)line([[0,-10+i*3],[3,-12+i*3]],grey?'#8b9690':'#685143',.6);
 poly([[5,-14],[4,-22],[7,-21],[9,-14]],coat);poly([[9,-14],[10,-21],[12,-20],[12,-13]],coat);line([[6,-20],[7,-16]],'#d6b49b',.65);
 poly([[9,-11],[11,-9],[9,-1],[10,3],[8,1],[8,-4]],'#e6dec4');
 rect(10,-8,1.3,1.2,'#262d29');rect(10.2,-8,.45,.4,'#faf1d4');
 poly([[11,4],[15,5],[18,8],[16,11],[12,10],[10,7]],grey?'#b0a79b':'#c59777');rect(15,7,1.2,.9,'#51453b');line([[13,10],[16,10]],'#806452',.5);ctx.restore();
 for(let i=0;i<4;i++){const gx=23+i*2;line([[gx,1],[gx-1,-2-(i%2)]],'#638650',.65)}ctx.restore();
}
function drawLlamesMother(now){
 const m=llames.mother,step=m.walk?Math.sin(now/170)*1.7:0;
 ctx.save();ctx.translate(m.x,m.y-37);ctx.scale(.8,.8);
 for(const side of [-1,1]){
  line([[side*3,29],[side*4+step*side,46]],'#41434b',4.2);rect(side*4-2+step*side,45,6,3,'#473c36');
 }
 drawPortraitBody(-1,now,{noLegs:true,hands:{1:[12,23],'-1':[-8,26]}},'#82746c','#deb08b');
 poly([[-4,14],[0,18],[4,14],[3,22],[-3,22]],'#c5b7a3');line([[0,18],[0,30]],'#504d49',.7);
 for(const y of [20,24,28])rect(1,y,1,1,'#e5d2ab');
 llamesNpcFace('#c4c0af','grey');
 for(const side of [-1,1]){line([[side*4,5],[side*1,5]],'#7e6a58',.45);line([[side*4,9],[side*3,10]],'#b5856d',.5)}
 rect(9,19,8,6,'#eee4c6');line([[10,20],[16,20]],'#bca983',.5);line([[11,22],[15,22]],'#70826c',.7);drawHand(12,24,'#deb08b',-1,true,.8);ctx.restore();
}
function llamesRoadY(world){return 155-Math.max(0,Math.min(1,(world-1400)/200))*17+Math.sin(world/83)*3}
function drawLlamesPanorama(now,top,bottom,camera=llamesCamera,dusk=0){
 for(let x=0;x<200;x+=2){const blend=llames?.hideMode||llames?.chapterDone?0:Math.max(0,Math.min(1,(x+camera-1350)/450)),a=[130,177,200],b=[215,144,122];rect(x,-top,2,180+top+bottom,'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*blend)).join(',')+')')}
 for(let i=-1;i<8;i++)anayoCloud(i*94+20-camera*.14,25+(i%3)*15-top*.2,36);
 const sun=1744-camera;if(!llames?.night&&sun>-20&&sun<220){ctx.save();ctx.globalAlpha*=1-dusk;ctx.beginPath();ctx.arc(sun,82+16*dusk,16,0,Math.PI*2);ctx.fillStyle='#ffd38b';ctx.fill();ctx.restore()}
 for(const [base,amp,color] of [[109,18,'#78978f'],[121,10,'#66816e']]){const p=Array.from({length:43},(_,i)=>{const x=i*5,w=x+camera*.3;return [x,base+Math.sin(w/49)*amp+Math.sin(w/83)*6]});poly([...p,[210,180+bottom],[0,180+bottom]],color)}
 rect(0,134,200,46+bottom,'#87916b');
 const road=llamesRoadY;
 line(Array.from({length:43},(_,i)=>[i*5,road(i*5+camera)]),'#c3b397',19);
 for(let i=Math.floor(camera/20);i<(camera+210)/20;i++)rect(i*20+seed(i+521)*10-camera,169+seed(i+103)*(10+bottom),2,.7,'#a8a17b');
}
function drawLlamesZone(zone,now,top,bottom){
 if(zone===-1){drawLlamesChurchParking(now);return}
 if(zone===0){
  llamesStone(112,67,78,67);brecenaRoof(109,52,84,17);rect(121,87,59,47,'#777e78');for(let y=91;y<134;y+=3)line([[123,y],[178,y]],'#a7aca1',.65);
  for(const [i,x] of [16,46,76].entries()){rect(x,112,23,29,['#49717b','#bfa65a','#5b8465'][i]);poly([[x-1,113],[x+3,106],[x+20,106],[x+24,113]],['#42616a','#ac934b','#4a7159'][i]);rect(x+6,117,11,3,'#d2d2b5');for(const dx of [3,17])rect(x+dx,141,3,3,'#333b37')}
 }else if(zone===1){
  for(const x of [4,162])drawLlamesHouse(x,84,36,'#c3b8a0');
  ctx.beginPath();ctx.ellipse(73,143,29,8,0,0,Math.PI*2);ctx.fillStyle='#aaa58f';ctx.fill();ctx.beginPath();ctx.ellipse(73,141,23,5,0,0,Math.PI*2);ctx.fillStyle='#719c9c';ctx.fill();rect(69,110,8,31,'#b9b49f');rect(64,110,18,5,'#d4cbb0');line([[77,119],[84,119],[84,132]],'#7e8475',1.5);line([[84,124],[84,134]],'#b1d6cf',1);
  rect(147,109,7,34,'#596f70');rect(143,106,16,5,'#90a4a0');rect(139,143,23,3,'#526668');for(const [i,x] of [141,151,160].entries()){line([[151,114],[x,121+i*3],[x,132]],'#3b494a',.6);rect(x-1,131,3,5,'#b7b9a2')}
  if(llames.phase===0){figure(2,132,161,.78,1,false,0,{plain:true,noPack:true,hands:{1:[(15+Math.sin(now/600)*2)/.78,-26/.78]}});rect(146,133,5,2,'#abb8ae');}
 }else if(zone===2)drawLlamesTerrace(now);
 else if(zone===3){drawLlamesPosada(false);if(llames.phase<2)drawLlamesEsther(156,151,.79,now)}
 else if(zone===4)drawLlamesTendejon(now);
 else if(zone===5){drawLlamesHouse(3,65,66,'#c1b19b');drawLlamesHouse(119,78,79,'#cbb991')}
 else if(zone===6){drawLlamesHouse(0,83,40,'#b8b39e');drawLlamesHorse(76,143,'#92704d',now,1);drawLlamesHorse(143,137,'#b6b5a6',now,-1);line([[44,143],[200,143]],'#a3936b',1.7);for(let x=46;x<200;x+=24)rect(x,136,2,15,'#806c4b')}
 else if(zone===7){rect(128,99,3,37,'#796044');poly([[91,96],[157,96],[168,104],[157,112],[91,112]],'#52694e');avLabel('LA PESA DE ARRIBA',127,106,'#fff0cf',5.3);line([[159,100],[164,104],[159,108]],'#fff0cf',.8)}
 else if(zone===8){line([[8,140],[190,140]],'#6d624e',3);line([[8,151],[190,151]],'#7f7156',1.8);for(let x=12;x<196;x+=23)rect(x,138,3,22,'#615943');rect(59,155,73,3,'#95805b');for(const x of [64,125])rect(x,157,2,9,'#65583e')}
}
function drawLlames(now){
 if(llames.room&&llames.room!=='outside'){drawLlamesInside(now);return}
 const box=ctx.canvas.getBoundingClientRect();if(!box.width||!box.height)return;const {height,yScale,top,bottom}=anayoViewport(box);if(ctx.canvas.height!==Math.round(height*density))ctx.canvas.height=Math.round(height*density);
 ctx.setTransform(density,0,0,density,0,0);ctx.imageSmoothingEnabled=false;ctx.save();ctx.scale(1,yScale);ctx.translate(0,top);drawLlamesPanorama(now,top,bottom);ctx.translate(-llamesCamera,0);
 for(let zone=Math.floor(llamesCamera/200);zone<=Math.min(llamesMaxZone(),Math.floor((llamesCamera+200)/200));zone++){ctx.save();ctx.translate(zone*200,0);ctx.beginPath();ctx.rect(0,-top,200,180+top+bottom);ctx.clip();drawLlamesZone(zone,now,top,bottom);ctx.restore()}
 // Trees share a world layer, so a screen boundary never clips their canopy.
 for(let zone=Math.max(-1,Math.floor(llamesCamera/200)-1);zone<=Math.min(llamesMaxZone(),Math.floor((llamesCamera+200)/200)+1);zone++){ctx.save();ctx.translate(zone*200,0);drawLlamesVegetation(zone);ctx.restore()}
 const bird=llamesCrow(now);drawAnayoWalkingRaven(bird,now);
 drawLlamesLampPosts();
 drawLlamesWalkGroup(now);
 if(!llames.hideMode||(!hide16?.hidden&&!hide16?.caveInside))figure(llames.hideMode?4:1,llames.zone*200+llames.x,llames.y,.87,llames.dir,false,(llamesTarget||(llames.hideMode&&hide16?.caveEntering))&&!still.matches?Math.sin(now/110)*1.5:0,{plain:true,noPack:true});ctx.restore();drawLlamesWeather(now,top,bottom);
}
function drawLlamesMiguelPortrait(time){
 drawLlamesPanorama(time,0,0,600);drawLlamesPosada();ctx.save();ctx.translate(100,25);ctx.scale(3.9,3.9);drawPortraitBody(1,time,{hands:{1:[7,25],'-1':[-7,25]}});drawFace(1,0,people[1].skin,true,false,false,[.4,1,.6,0][Math.floor(time/115)%4]);ctx.restore();
}
function drawLlamesCalculation(time){
 drawLlamesPanorama(time,0,0,600);drawLlamesPosada();
 ctx.save();ctx.translate(100,107);ctx.scale(1.38,1.38);drawPortraitBody(1,time,{hands:{1:[7,24],'-1':[-7,24]}});drawFace(1,0,people[1].skin,false);ctx.restore();
 rect(24,20,148,45,'#f0ead4');
 for(const [x,y,r] of [[24,37,18],[45,22,18],[77,21,20],[111,20,21],[145,23,21],[172,37,18],[155,60,21],[120,66,21],[83,64,22],[46,62,22],[24,54,18]]){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle='#f0ead4';ctx.fill()}
 for(const [x,y,r] of [[109,91,5],[104,101,2.7]]){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle='#f0ead4';ctx.fill()}
 const first=['C(5,2) = 5! / (2! × (5−2)!)','= (5 × 4) / (2 × 1)','= 10'],second=['5! = 5 × 4 × 3 × 2 × 1','= 120 maneras'];
 const phase=time<4400?0:time<4900?1:2,rows=phase===0?first:phase===2?second:[],chars=phase===0?Math.floor(time/50):Math.floor((time-4900)/55);
 ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#334a48';ctx.font='bold 6px monospace';let remain=Math.max(0,chars);for(const [i,row] of rows.entries()){ctx.fillText(row.slice(0,remain),100,29+i*16,167);remain=Math.max(0,remain-row.length)}ctx.restore();
}
function drawLlamesReception(time){
 rect(0,0,200,180,'#c5b99c');llamesStone(0,0,200,121);rect(0,121,200,59,'#99846a');rect(42,95,118,43,'#795a3f');rect(39,92,124,6,'#b39a69');
 rect(82,34,41,20,'#6e735c');avLabel('POSADA',102,43,'#f3dfaf',6);avLabel('DE LA VENTA',102,50,'#f3dfaf',4);
 const saved=llames.mother;llames.mother={x:104,y:115,walk:false};drawLlamesMother(time);llames.mother=saved;rect(42,119,118,19,'#795a3f');
 figure(1,100,170,.88,1,false,0,{plain:true,noPack:true});
}

function drawLlamesVegetation(zone){
 if(zone===3){llamesPollard(27);llamesPollard(173)}
 else if(zone===5)tree(93,132,true,.76);
 else if(zone===7)tree(33,132,true,.9);
}
