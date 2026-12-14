// Keep the river, boat and key inside the map even when dialogue reduces its height.
function cangasViewport(box){
 const scale=box.width/200,height=box.height/scale,yScale=Math.min(1,height/240);
 const originalTop=Math.max(0,(height-240)*.56);
 const riverHeight=Math.max(0,height/yScale-originalTop-192);
 const top=originalTop+riverHeight/2,bottom=height/yScale-top-180;
 return {scale,height,yScale,top,bottom};
}
// Cangas: a continuous riverside promenade, terraces and the Roman bridge.
function cangasBuilding(x,y,w,h,color,windows=3){
 rect(x,y,w,h,color);brecenaRoof(x-2,y-13,w+4,15);rect(x,y+h-3,w,3,'#b7b4a1');
 const gap=w/(windows+1);for(let row=0;row<Math.max(1,Math.floor((h-18)/23));row++)for(let col=1;col<=windows;col++){const xx=x+gap*col-5,yy=y+8+row*23;rect(xx-1,yy-1,12,16,'#e7d9bb');rect(xx,yy,10,14,'#566b6a');line([[xx+5,yy],[xx+5,yy+14]],'#675944',.7);rect(xx-2,yy+13,14,2,'#9b7156')}
}
function cangasDoor(x,y,name,w=68){rect(x-9,y-36,18,36,'#55483b');rect(x-7,y-33,14,30,'#263f47');rect(x+4,y-15,1.3,2,'#e4c47f');rect(x-w/2,y-48,w,10,'#385a57');avLabel(name.toUpperCase(),x,y-41,'#f3e8c9',name.length>9?4.1:5.1)}
function cangasChair(x,y,back=true){
 if(back){rect(x-5,y-17,10,11,'#67736c');rect(x-4,y-16,8,7,'#a4aaa0')}rect(x-6,y-5,12,2.4,'#707a72');for(const dx of [-5,5])line([[x+dx,y-3],[x+dx*1.1,y+7]],'#a8b0a7',.8);
}
let cangasDepthQueue=null;
function cangasLocalFace(x,y,skin,hair,variant,scale=1){
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
 drawFace(-1,0,skin,true,false,false,.25);
 if(variant!==2){
  poly([[-6,3],[-6,-1],[-3,-4],[3,-4],[6,-1],[6,2],[4,1],[2,-1],[-3,0],[-4,3]],hair);
  line([[-4,-2],[-1,-3],[3,-2]],'#ffffff35',.7);
 }else for(const side of [-1,1])poly([[side*5,1],[side*6,2],[side*6,7],[side*4,7]],hair);
 if(variant===4||variant===3){for(const side of [-1,1]){
  poly([[side*5,1],[side*7,4],[side*6,12],[side*4,11],[side*4,3]],hair);
  line([[side*5,3],[side*5.5,9]],'#ffffff28',.65);
  rect(side*5-.4,9,.8,1.3,'#e4c477');
 }}
 if(variant===1){poly([[-4,9],[-2,8],[0,9],[2,8],[4,9],[3,12],[0,13],[-3,12]],'#6c5142');line([[-1.5,10],[1.5,10]],'#d6a987',.6)}
 if(variant===5){for(const side of [-1,1]){line([[side*4,5],[side*1,5]],'#7f6b57',.4);line([[side*4,9],[side*3,10]],'#ab795f',.4)}}
 ctx.restore();
}
function cangasTourist(x,y,i,standing=false,child=false){
 if(cangasDepthQueue&&standing){const transform=ctx.getTransform();cangasDepthQueue.push({y:y+(child?5:7),draw:()=>{ctx.save();ctx.setTransform(transform);cangasTourist(x,y,i,standing,child);ctx.restore()}});return;}
 ctx.save();ctx.translate(x,y);const variant=i%6,smoker=!child&&standing&&(i===7||i===11),skin=['#d6aa83','#bf8e68','#e1b99a','#aa7957'][i%4];ctx.scale(child?.65:[.8,.91,.74,.87,.77,.94][variant],child?.65:[.83,.77,.92,.86,.81,.88][variant]);
 const shirts=['#aa7765','#668c9a','#b8a769','#7b976f','#b38b9d','#475979','#956242','#697b86','#d3c7a6','#706382','#a7b3b0','#5b6860'];
 if(!standing){line([[-3,-7],[-8,-2],[-8,6]],'#334a58',4);line([[3,-7],[9,-1],[9,6]],'#334a58',4);rect(-10,6,6,2,'#554b3d');rect(7,6,6,2,'#554b3d')}
 else{for(const dx of [-3,3]){line([[dx,-8],[dx+(Math.sin(gameNow()/160+i)*1.5),6]],'#46565b',3);rect(dx-2,6,5,2,'#554b3d')}}
 poly([[-5,-25],[5,-25],[7,-21],[6,-7],[-6,-7],[-7,-21]],shirts[i%shirts.length]);line([[-5,-21],[-4,-9]],'#ffffff32',.8);line([[4,-21],[5,-9]],'#182d3b44',.8);line([[-5,-8],[5,-8]],'#263b3b66',.7);poly([[-3,-25],[0,-22],[3,-25]],'#e4c29f');rect(-3,-19,4,3,'#ffffff22');line([[-6,-22],[-9,-12],[-6,-8]],'#d6aa83',2.4);if(smoker){line([[6,-22],[11,-19],[7,-28]],skin,2.4);line([[6,-28],[11,-28]],'#eee5cb',.8);rect(10.5,-28.5,1,1,'#da8854');const puff=(gameNow()%2200)/2200;ctx.save();ctx.globalAlpha=(1-puff)*.5;line([[12,-30-puff*9],[14+Math.sin(puff*7)*2,-34-puff*9],[12+Math.sin(puff*8)*3,-38-puff*9]],'#d3d5ca',.8);ctx.restore()}else line([[6,-22],[9,-12],[6,-8]],skin,2.4);
 const hair=['#403c36','#89705a','#8e887d','#b4b1a3','#5a4438','#d0cdc1'][variant];
 cangasLocalFace(0,-35,skin,hair,variant,.82);
 if(!child&&variant===4){line([[-4,-31],[4,-31]],'#3c4748',.7);rect(-4,-32,3,2,'#3e5b64');rect(1,-32,3,2,'#3e5b64');line([[-3.5,-31.8],[-1.5,-31.8]],'#bacbd0',.4)}
 if(!child&&variant===5)for(let y=-20;y<-9;y+=4)rect(-5.5,y,11,.8,'#d0d5c055');
 if(child){line([[-4,-13],[4,-13]],'#f0ddaa',.7);rect(-1,-18,2,2,'#e1c47d')}
 if(i%3===0){rect(-7,-33,14,2,'#e0d1a7');poly([[-5,-34],[-4,-40],[4,-40],[5,-34]],'#d6c28a')}
 ctx.restore();
}
function cangasWaiter(kind,x,y,t){
 ctx.save();ctx.translate(x,y);const old=kind==='polesu',wide=kind==='aguila';ctx.scale(wide?.85:.78,wide?.72:.87);
 const skin=old?'#c39876':'#dcad89';for(const dx of [-3,3]){rect(dx-2,-15,4,16,'#3b4546');rect(dx-3,0,7,2,'#373934')}
 if(wide)poly([[-8,-35],[8,-35],[12,-16],[9,-12],[-9,-12],[-12,-18]],'#9a6859');else rect(-7,-36,14,23,old?'#d6cdaf':'#e5e3d4');
 poly([[-6,-27],[6,-27],[8,-12],[-8,-12]],'#344c4a');line([[-7,-33],[-10,-22],[-7,-16]],skin,2.6);line([[7,-33],[10,-25],[7,-19]],skin,2.6);
 rect(-4,-49,8,13,skin);if(old){rect(-5,-46,1.5,9,'#b5b3a5');rect(4,-46,1.5,9,'#b5b3a5');line([[-2,-40],[2,-40]],'#886855',.7);line([[8,-21],[13,-23]],'#e0d7b6',.7);river18Circle(13,-23,.65,'#d78752');for(let i=0;i<3;i++){const drift=(t/700+i/3)%1;ctx.beginPath();ctx.arc(13+Math.sin(drift*4)*2,-25-drift*13,1+drift*2,0,Math.PI*2);ctx.strokeStyle='rgba(200,204,194,'+(1-drift)*.35+')';ctx.lineWidth=.6;ctx.stroke()}}
 else{poly([[-5,-46],[-5,-51],[3,-52],[6,-48],[5,-37],[3,-38],[3,-46],[-3,-46],[-3,-36],[-6,-38]],wide?'#3e2d27':'#694632');line([[-2,-39],[1,-38],[3,-39]],'#a86158',.7)}
 cangasLocalFace(0,-48,skin,old?'#c3bfae':wide?'#3e2d27':'#694632',old?2:wide?1:4,.85);
 line([[-4,-34],[0,-30],[4,-34]],'#f1e7c7',.8);
 line([[-5,-26],[-4,-14]],'#7a9286',.7);rect(-3,-22,6,5,'#52695e');line([[-3,-22],[3,-22]],'#b2c0a3',.6);
 line([[0,-34],[0,-29]],'#554e42',.6);rect(-.5,-32,1,1,'#cab98b');
 ctx.restore();
}
function cangasTable(x,y,w=30){for(const dx of [-w*.32,w*.32])line([[x+dx,y],[x+dx,y+12]],'#a1a99e',1);rect(x-w/2,y-3,w,4,'#a4ada2');line([[x-w/2,y-3],[x+w/2,y-3]],'#d7daca',.7)}
function cangasOccupiedTable(x,y,i){for(const dx of [-20,20]){cangasChair(x+dx,y+2);cangasTourist(x+dx,y-3,i+(dx>0?1:0))}cangasTable(x,y);for(const dx of [-5,6]){rect(x+dx,y-10,2,7,'#e7dfc5');rect(x+dx-.5,y-4,3,1,'#bcb58c')}}
function drawCangasSeated(id,x,y,dir,t,eating){
 ctx.save();ctx.translate(x,y-30*.68);ctx.scale(.68*dir,.68);
 for(const [hip,knee] of [[-3,9],[3,15]]){line([[hip,29],[knee,31],[knee,43]],'#242b30',5);line([[hip,29],[knee,31],[knee,43]],people[id].pants,3.8);rect(knee-1,42,6,3,'#4e4035')}
 const lift=eating?(Math.sin(t/160+id)+1)*5:0,hands={1:[8-lift*.3,24-lift],'-1':[-6,25]};
 drawPortraitBody(id,t,{hands,noLegs:true});drawFace(id,0,people[id].skin,true,false,false,eating?(Math.sin(t/95+id)>0?.5:0):0);
 if(eating){const [hx,hy]=hands[1];if(id%2){rect(hx-1,hy-4,2.4,4,'#c9d6bd');line([[hx-.8,hy-4],[hx+1.4,hy-4]],'#ece2b5',.5)}else line([[hx,hy],[hx-2,hy-4]],'#d5d9c6',.7)}ctx.restore();
}
function drawCangasBigTable(t,eating=false){
 const seats=[{id:2,x:77,y:136,dir:1},{id:4,x:139,y:136,dir:-1},{id:1,x:89,y:120,dir:1},{id:3,x:108,y:120,dir:1},{id:0,x:127,y:120,dir:-1}];
 for(const seat of seats)cangasChair(seat.x,seat.y+3);
 if(cangas.phase===3){}
 else if(cangas.seated||cangas.phase>0){for(const seat of seats){if(cangas.phase>=1&&cangas.mealDone&&!cangas.seated&&seat.id===3)continue;drawCangasSeated(seat.id,seat.x,seat.y,seat.dir,t,eating)}}
 else if(!cangas.tableFree){for(const [i,seat] of seats.entries())cangasTourist(seat.x,seat.y-2,i)}
 if(cangas.vacating){const age=Math.min(1,(t-cangas.vacating.start)/5000);for(let i=0;i<3;i++)cangasTourist(108+age*130+i*12,154,i,true)}
 cangasTable(108,136,51);
 for(const dx of [-15,0,15]){ctx.beginPath();ctx.ellipse(108+dx,132,5,1.6,0,0,Math.PI*2);ctx.fillStyle='#eee4cc';ctx.fill();if(eating){ctx.beginPath();ctx.ellipse(108+dx,131.6,3.8,1.1,0,0,Math.PI*2);ctx.fillStyle=['#a45a39','#bca55c','#7a9259'][Math.abs(dx/15)];ctx.fill()}}
 for(const dx of [-8,8]){rect(108+dx,125,2.5,8,'#5d8052');rect(108+dx+.5,123,1.5,3,'#557249')}
}
function drawCangasRegenta(t,eating=false){
 // The photographed burgundy apartment block spans both terrace screens.
 rect(0,-260,400,341,'#8e535c');rect(0,79,400,32,'#dfddd0');
 for(let y=-245;y<77;y+=43)for(let x=14;x+23<=400;x+=38){
  rect(x-2,y-2,25,32,'#cbc6bc');rect(x,y,21,28,'#344448');
  if((Math.floor(x/38)+Math.floor(y/43))%3){rect(x,y,21,20,'#b8beb9');for(let i=0;i<8;i++)line([[x,y+i*2.4],[x+21,y+i*2.4]],'#a1aaa5',.4)}
  else line([[x+10,y],[x+10,y+28]],'#18282b',.7);
  line([[x,y+26],[x+21,y+26]],'#202e30',1);for(let xx=x+2;xx<x+21;xx+=4)line([[xx,y+23],[xx,y+27]],'#263438',.5);
 }
 for(const x of [70,242])for(let y=-242;y<76;y+=43){rect(x-4,y-4,38,34,'#c7c1b6');rect(x-1,y-2,32,31,'#333837');rect(x-2,y+19,35,11,'#272e2e');line([[x-2,y+19],[x+33,y+19]],'#5a625b',1.2);for(let xx=x;xx<x+32;xx+=4)line([[xx,y+20],[xx,y+29]],'#686d62',.75)}
 rect(25,84,20,29,'#3b3e39');rect(28,87,14,25,'#253c3c');rect(40,102,1,2,'#b0a27e');
 for(const x of [108,157,202,303,351]){rect(x,87,30,22,'#363e3b');line([[x+15,87],[x+15,109]],'#707970',.7)}
 rect(0,78,400,11,'#2c3333');rect(0,78,400,1,'#a4aaa0');
 avLabel('Cafetería LA REGENTA',101,85,'#eee9d5',5.3);avLabel('Desayunos · Platos combinados · Tapas',299,85,'#eee9d5',4.2);
 for(let x=0;x<400;x+=10)poly([[x,89],[x+10,89],[x+8,92],[x+2,92]],'#363c39');
 rect(0,111,400,49,'#c8c2ad');for(let x=0;x<400;x+=14)line([[x,111],[x+3,159]],'#b2b3a0',.4);
 for(let i=0;i<4;i++){const x=8+i*3;line([[x,110-i*2],[x,133]],'#6c716a',.9);line([[x,110-i*2],[x+5,110-i*2]],'#6c716a',.9)}
 for(const [x,y,i] of [[178,132,4],[237,126,6],[302,136,8],[366,128,10]])cangasOccupiedTable(x,y,i);
 drawCangasBigTable(t,eating);cangasWaiter('regenta',35,149,t);
}
function drawCangasCar(x,y,color,dir=1){ctx.save();ctx.translate(x,y);ctx.scale(dir,1);poly([[-23,-10],[-14,-12],[-8,-22],[9,-22],[18,-12],[25,-9],[25,0],[-23,0]],color);poly([[-11,-13],[-6,-20],[7,-20],[13,-13]],'#9ab6b6');rect(-25,-5,51,3,'#344345');for(const xx of [-15,15]){river18Circle(xx,0,4,'#283235');river18Circle(xx,0,2,'#a7aea2')}rect(23,-9,2,3,'#e1d7a7');ctx.restore()}
function drawCangasVerticalCar(x,y,color,dir){
 ctx.save();ctx.translate(x,y);ctx.scale(1,dir);rect(-9,-17,18,34,color);poly([[-8,-10],[-5,-16],[5,-16],[8,-10],[8,11],[-8,11]],color);rect(-6,-11,12,8,'#a1bcc0');rect(-6,7,12,5,'#779296');for(const xx of [-10,9]){rect(xx,-11,2,6,'#293537');rect(xx,8,2,6,'#293537')}for(const xx of [-6,5]){rect(xx,-17,2,2,'#ebe2bb');rect(xx,15,2,2,'#b75f53')}ctx.restore();
}
function drawCangasBackdrop(zone,top){
 if(zone===5||zone===3||zone===4)return;
 if(zone===9||zone===10){rect(0,-top-8,200,top+119,'#8bb8c6');ctx.save();ctx.translate(-(zone-9)*200,0);poly([[0,56],[45,39],[92,57],[152,18],[240,43],[308,22],[360,35],[400,31],[400,119],[0,119]],'#6b9165');for(let i=0;i<27;i++)tree(i*16-4,85+(i%3)*8,true,.65+(i%4)*.12);ctx.restore();if(zone===9){for(let i=0;i<2;i++){const x=i*52;rect(x,-top-8,53,top+119,['#c8c4ac','#b6c0b6'][i]);for(let y=-top;y<105;y+=25)for(let col=0;col<2;col++){const xx=x+9+col*24;rect(xx-1,y-1,13,18,'#dcd5c1');rect(xx,y,11,16,'#566664')}}for(const [x,y,k] of [[97,125,1.1],[121,132,.95],[148,122,.8]])tree(x,y,true,k)}return;}
 for(let i=0;i<4;i++){const x=i*52;rect(x,-top-8,53,top+119,['#c8c4ac','#b6c0b6','#c9ad8d','#bda191'][(i+zone)%4]);for(let y=-top;y<105;y+=25)for(let col=0;col<2;col++){const xx=x+9+col*24;rect(xx-1,y-1,13,18,'#dcd5c1');rect(xx,y,11,16,'#566664');line([[xx,y+12],[xx+11,y+12]],'#393f3c',1)}}
}
function drawCangasBridgeApproach(t,top,bottom){
 // The city promenade continues at the same height into the bridge screen.
 cangasBuilding(0,43,59,76,'#d7cdb5',2);cangasBuilding(62,49,37,70,'#bdad8e',1);
 rect(0,149,200,25,'#c1bba4');for(let x=0;x<200;x+=20)line([[x,149],[x+2,173]],'#adb09c',.4);
 llamesStone(115,127,85,22);line([[115,126],[200,126]],'#d2c8ab',2);
 for(const [x,y,k] of [[115,132,.75],[153,131,.8],[188,130,.85]])tree(x,y,true,k);
 for(const x of [142,184]){rect(x,105,1.3,9,'#66776a');line([[x,105],[Math.min(200,x+40),105]],'#74816f',.8)}
 cangasTourist(78,155,11,true);
}
function cangasRoadGeometry(y){const depth=Math.max(0,(y-24)/230);return {center:100-(y-155)*.035,half:18+depth*67,scale:.32+depth*.9}}
function drawCangasPerspectiveCar(x,y,color,away=false,scale=1){
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);ctx.beginPath();ctx.ellipse(0,2,15,3,0,0,Math.PI*2);ctx.fillStyle='rgba(25,36,39,.2)';ctx.fill();
 for(const xx of [-12,9])rect(xx,-5,4,8,'#283235');
 poly([[-13,-8],[-9,-23],[7,-23],[12,-9],[14,-5],[13,1],[-13,1]],color);
 poly([[-7,-21],[5,-21],[9,-11],[-10,-11]],'#a4bdbe');line([[-10,-10],[10,-10]],'#d0d5c6',.6);
 poly([[-13,-7],[12,-7],[13,0],[-13,0]],color);rect(-12,-1,24,2,'#344346');
 for(const xx of [-11,7])rect(xx,-6,4,3,away?'#b35c51':'#e5dfb9');if(!away){rect(-4,-6,8,2,'#3f5052');rect(-3,-.4,6,1.5,'#e1ddc2')}
 ctx.restore();
}
function drawCangasPaperBoat(t){
 const x=(640+(cangas.boatTime??0)*.012)%2160+20,y=207+Math.sin(t/500)*1.3;
 // The road bridges the river here: the boat passes underneath it.
 const road=cangasRoadGeometry(y);if(x>1000+road.center-road.half-12&&x<1000+road.center+road.half+12)return;
 poly([[x-9,y],[x+9,y],[x+5,y+5],[x-5,y+5]],'#ece5ca');poly([[x-6,y],[x,y-6],[x+6,y]],'#fff4dc');line([[x,y-6],[x,y+2]],'#bcb8a4',.5);
 if(['crowPiece','collected','assembled'].includes(cangas.specialStage)||cangas.specialStage==='fetching'&&t-cangas.crowFlightStart>2500)return;
 poly([[x-2,y-4],[x+2,y-5],[x+4,y-2],[x+1,y],[x-2,y-1]],'#e8bd54');const pulse=1+Math.sin(t/170);line([[x+2-2*pulse,y-6],[x+2+2*pulse,y-6]],'#fff0a1',.7);line([[x+2,y-6-2*pulse],[x+2,y-6+2*pulse]],'#fff0a1',.7);
}
function drawCangasPeckingRaven(now){
 const t=still.matches?1900:now,cycle=t%4200,leg=Math.floor(t/4200)%2,walking=cycle<1400,p=Math.min(1,cycle/1400),ease=p*p*(3-2*p),dir=leg?-1:1,x=leg?110-60*ease:50+60*ease;
 const peck=walking?0:Math.pow(Math.max(0,Math.sin((cycle-1400)/310*Math.PI)),6),step=walking?Math.sin(t/85)*1.5:0;
 ctx.save();ctx.translate(x,156);ctx.scale(dir,1);
 line([[-3,-4],[-3+step,0],[-.5+step,0]],'#3a352c',.8);line([[2,-4],[2-step,0],[4.5-step,0]],'#3a352c',.8);
 ctx.save();ctx.translate(0,-4);ctx.rotate(peck*.32);poly([[-12,-1],[-5,-7],[3,-7],[7,-3],[3,1],[-4,1]],'#202b38');poly([[-7,-4],[0,-6],[3,-3],[-4,-1]],'#3d4b58');ctx.restore();
 const hx=7+peck*3,hy=-12+peck*10;line([[3,-7],[hx,hy+2]],'#1b2633',4);poly([[hx-3,hy-2],[hx+1,hy-3],[hx+4,hy],[hx+8,hy+2],[hx+3,hy+3],[hx-2,hy+3]],'#1b2633');rect(hx+1,hy,1,1,'#e1c675');
 if(peck>.85){rect(hx+7,-1,.9,.7,'#e3c18a');rect(hx+10,-2,1,.6,'#ddc294')}ctx.restore();
}
function drawCangasStreet(zone,t,top=0,bottom=0){
 if(zone===0){for(const [x,w,c] of [[4,55,'#d9d6c2'],[68,57,'#c2af8c'],[133,61,'#c9b778']])cangasBuilding(x,49,w,69,c,2);cangasTourist(134,157,12,true);line([[142,136],[175,120],[193,183]],'#77684e',.7);line([[175,120],[193,183]],'#d6d3b3',.25)}
 else if(zone===1){cangasBuilding(0,36,200,75,'#dfd3b7',5);cangasDoor(35,116,'El Águila');rect(5,91,190,10,'#7e5142');for(const [x,y,i] of [[103,133,2],[169,130,5]])cangasOccupiedTable(x,y,i);cangasWaiter('aguila',35,149,t);for(let i=0;i<8;i++)rect(57+i*13,155+(i%2),.9,.7,'#ddc294');drawCangasPeckingRaven(t)}
 else if(zone===2){for(const [x,w,c] of [[0,60,'#d6bf86'],[63,70,'#e0dccc'],[137,63,'#ba9b7a']])cangasBuilding(x,48,w,65,c,2);const left=76+Math.sin(t/900)*2,right=145+Math.sin(t/950+1)*2,pass=(1-Math.cos(t/700))/2; cangasTourist(left,157,2,true,true);cangasTourist(right,157,1,true,true);const ballX=left+8+(right-left-16)*pass,ballY=158-Math.abs(Math.sin(t/700))*7;river18Circle(ballX,ballY,2.4,'#bd7956');line([[ballX-1,ballY-1],[ballX+1,ballY+1]],'#eee4c9',.7)}
 else if(zone===5){
  rect(0,104,200,76,'#b5b6a7');
  ctx.save();ctx.beginPath();ctx.rect(0,104,200,176);ctx.clip();
  const far=cangasRoadGeometry(24),near=cangasRoadGeometry(280);
  poly([[far.center-far.half,24],[far.center+far.half,24],[near.center+near.half,280],[near.center-near.half,280]],'#646e6d');
  for(const side of [-1,1])line([[far.center+side*far.half,24],[near.center+side*near.half,280]],'#a9b0a1',1.8);
  for(let y=35;y<275;y+=21){const a=cangasRoadGeometry(y),b=cangasRoadGeometry(y+10);line([[a.center,y],[b.center,y+10]],'#ceceba',.4+a.scale*.4)}
  const front=cangasRoadGeometry(166),back=cangasRoadGeometry(151);
  for(let i=0;i<7;i++){const u=-.88+i*.265;poly([[back.center+back.half*u,151],[back.center+back.half*(u+.15),151],[front.center+front.half*(u+.15),166],[front.center+front.half*u,166]],'#e6e2cb')}
  const waiting=cangas.zone===5||cangasTarget?.crossing&&Math.abs(cangasTarget.x-1100)<250;
  const down=waiting?122:24+Math.pow((t/11000)%1,1.45)*245,up=waiting?208:24+Math.pow(1-(t/13000)%1,1.45)*245;
  for(const [y,lane,color,away] of [[down,-1,'#75929b',false],[up,1,'#a47b65',true]]){const g=cangasRoadGeometry(y);drawCangasPerspectiveCar(g.center+lane*g.half*.51,y,color,away,g.scale)}
  for(const x of [33,168]){rect(x,120,1.5,26,'#6e7770');rect(x-3,118,8,8,'#416c83');poly([[x-1,124],[x+3,119],[x+5,124]],'#e6e9d8')}
  ctx.restore();
 }
 else if(zone===6){cangasBuilding(0,35,200,80,'#c9b59a',5);cangasDoor(41,117,'El Polesu',76);rect(0,90,200,9,'#5a6e48');cangasOccupiedTable(111,134,3);cangasOccupiedTable(165,132,7);cangasWaiter('polesu',41,149,t)}
 else if(zone===7||zone===8){for(const [x,w,c] of [[0,62,zone===7?'#d7c58d':'#d0dbd0'],[65,69,'#e2d8be'],[138,62,'#bb9276']])cangasBuilding(x,39,w,77,c,2);cangasTourist(145,155,zone,true);if(zone===8){rect(5,133,30,3,'#8e7754');for(const x of [8,31])rect(x,136,2,10,'#645a46')}}
 else if(zone===9){drawCangasBridgeApproach(t,top,bottom)}
 else if(zone===10){drawCangasRomanBridge(t,0,28,1,true);rect(0,149,200,25,'#c1bba4');for(let x=0;x<200;x+=20)line([[x,149],[x+2,173]],'#adb09c',.4)}
}
function drawCangas(now){
 const box=ctx.canvas.getBoundingClientRect();if(!box.width||!box.height)return;const {height,yScale,top,bottom}=cangasViewport(box);if(ctx.canvas.height!==Math.round(height*density))ctx.canvas.height=Math.round(height*density);
 ctx.setTransform(density,0,0,density,0,0);ctx.imageSmoothingEnabled=false;ctx.save();ctx.scale(1,yScale);ctx.translate(0,top);
 rect(0,-top,200,180+top+bottom,'#8cb9ce');river18Circle(161,23-top*.5,12,'#f2d88d');anayoCloud(30,18-top*.3,50);anayoCloud(137,39-top*.2,47);poly([[0,79],[31,55],[72,76],[117,42],[164,75],[200,60],[200,180],[0,180]],'#70978c');
 rect(0,114,200,66+bottom,'#568d8e');for(let i=0;i<28;i++){const x=(i*17+now*.002)%230-15,y=179+i*4;line([[x,y],[x+9,y]],i%2?'#80afac':'#659c98',.6)}
 rect(0,110,200,65,'#c5c0aa');ctx.translate(-cangasCamera,0);
 cangasDepthQueue=[];
 const first=Math.max(cangas.fountainUnlocked?-1:0,Math.floor(cangasCamera/200)-1),last=Math.min(10,Math.floor((cangasCamera+200)/200)+1);
 for(let z=first;z<=last;z++){if(z===3||z===4)continue;ctx.save();ctx.translate(z*200,0);ctx.beginPath();ctx.rect(0,-top-8,200,200+top+bottom);ctx.clip();drawCangasBackdrop(z,top);drawCangasStreet(z,now,top,bottom);ctx.restore()}
 if(first<=4&&last>=3){ctx.save();ctx.translate(600,0);drawCangasRegenta(now);ctx.restore()}
 // World railings are drawn before people, preserving their legs and feet.
 for(const [a,b] of [[cangas.fountainUnlocked?-200:0,1028],[1172,2200]]){llamesStone(a,185,b-a,7);line([[a,173],[b,173]],'#535f57',1.2);line([[a,185],[b,185]],'#535f57',1.1)}
 for(let x=cangas.fountainUnlocked?-216:0;x<2200;x+=24){if(x>1004&&x<1172)continue;line([[x,173],[x,185]],'#535f57',1);line([[x,173],[x+24,185],[x+24,173],[x,185]],'#59685c',.6);ctx.beginPath();ctx.arc(x+12,179,1.6,0,Math.PI*2);ctx.strokeStyle='#59685c';ctx.lineWidth=.6;ctx.stroke();for(let i=0;i<3;i++)rect(x+i*7,192+(i%2)*2,4,3,'#4c7154')}
 drawCangasPaperBoat(now);
 if((cangas.phase===0||cangas.phase===3)&&!cangas.seated){for(const [id,x] of [[4,13],[2,64],[1,149],[0,185]])figure(id,600+x,164,.8,1,false,0,{plain:true,noPack:true})}
 if(!cangas.seated)cangasDepthQueue.push({y:cangas.y,draw:()=>figure(3,cangas.zone*200+cangas.x,cangas.y,.84,cangas.dir,false,cangasTarget&&!still.matches?Math.sin(now/110)*1.5:0,{plain:true,noPack:true})});
 const actors=cangasDepthQueue;cangasDepthQueue=null;actors.sort((a,b)=>a.y-b.y);for(const actor of actors)actor.draw();ctx.restore();
}
function drawCangasPortrait(t,back){
 if(back==='regenta'){rect(0,0,200,180,'#90bdcc');ctx.save();ctx.translate(-82,24);drawCangasRegenta(t);ctx.restore()}
 else{rect(0,0,200,180,'#8dbacd');poly([[0,75],[39,44],[83,73],[139,38],[200,76],[200,180],[0,180]],'#77998a');rect(0,97,200,83,'#5b9294');for(let i=0;i<20;i++)line([[i*13%200,105+i*4],[i*13%200+13,105+i*4]],'#8cb4ad',.7);for(const [x,w,c] of [[0,41,'#d2bd8e'],[43,59,'#e0d7c4'],[109,54,'#bba27c']])cangasBuilding(x,53,w,42,c,2)}
 ctx.save();ctx.translate(100,26);ctx.scale(3.6,3.6);drawPortraitBody(3,t,{hands:{1:[8,25],'-1':[-8,25]}});drawFace(3,0,people[3].skin,true,false,false,[.3,.8,.5,0][Math.floor(t/115)%4]);ctx.restore();
}
function drawCangasDiningRailing(){
 llamesStone(0,167,200,7);line([[0,155],[200,155]],'#535f57',1.2);line([[0,167],[200,167]],'#535f57',1.1);
 for(let x=-8;x<200;x+=24){line([[x,155],[x,167]],'#535f57',1);line([[x,155],[x+24,167],[x+24,155],[x,167]],'#59685c',.6);ctx.beginPath();ctx.arc(x+12,161,1.6,0,Math.PI*2);ctx.strokeStyle='#59685c';ctx.lineWidth=.6;ctx.stroke()}
}
function drawCangasDining(t){
 drawLlamesWideScene(t,()=>{rect(0,0,200,180,'#87b8c8');rect(0,155,200,25,'#5b9595');ctx.save();ctx.translate(-8,0);drawCangasRegenta(t,true);ctx.restore();drawCangasDiningRailing();for(let i=0;i<5;i++){const x=75+i*14;if(t<8000&&Math.floor(t/350+i)%3===0){river18Circle(x,126,1.1,'#d6bd79');line([[x,126],[x+2,124]],'#e1cd9b',.5)}}},true);
}
function drawCangasRomanBridge(t,x=0,y=0,scale=1,urban=false){
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
 if(!urban){rect(0,0,200,128,'#8bb8c6');poly([[0,59],[35,33],[76,52],[118,22],[165,51],[200,34],[200,130],[0,130]],'#719386')}rect(0,77,200,51,'#4e8680');
 for(const [xx,yy,ss] of [[3,87,1],[22,76,.85],[46,83,.9],[70,77,.75],[94,86,.8],[120,78,.85],[145,81,.9],[172,77,1],[196,86,.95]])tree(xx,yy,true,ss);
 const shape=new Path2D();shape.moveTo(0,42);shape.lineTo(99,13);shape.lineTo(200,43);shape.lineTo(200,113);shape.lineTo(160,113);shape.quadraticCurveTo(152,64,100,41);shape.quadraticCurveTo(48,64,40,113);shape.lineTo(0,113);shape.closePath();ctx.fillStyle='#7d8072';ctx.fill(shape);ctx.save();ctx.clip(shape);for(let r=0;r<17;r++)for(let col=0;col<25;col++)rect(col*9+(r%2?4:0),r*7,8,6,['#8d8e7c','#6d786c','#9e9b86','#74786a'][(r*3+col)%4]);ctx.restore();line([[0,42],[99,13],[200,43]],'#5b665d',3);line([[40,113],[48,87],[67,61],[100,41],[134,62],[153,86],[160,113]],'#c5bea1',3);
 for(const xx of [19,181]){ctx.beginPath();ctx.ellipse(xx,60,8,12,0,Math.PI,0);ctx.lineTo(xx+8,73);ctx.lineTo(xx-8,73);ctx.closePath();ctx.fillStyle='#344f43';ctx.fill()}
 line([[100,42],[100,64]],'#6c6455',.7);line([[100,64],[100,87]],'#807563',1.6);line([[91,71],[109,71]],'#807563',1.6);for(const [xx,yy] of [[100,64],[91,71],[109,71]])river18Circle(xx,yy,1.3,'#9d8a68');
 for(let i=0;i<14;i++){const xx=(i*29+t*.002)%190,yy=111+i%4*4;line([[xx,yy],[xx+8,yy]],'#9cbcac',.6)}
 poly([[0,111],[32,106],[58,127],[0,128]],'#6c8965');poly([[37,125],[46,104],[54,100],[64,117],[76,128]],'#93998a');line([[46,104],[53,116],[64,117]],'#c0bfa9',1);poly([[154,123],[160,107],[168,105],[178,126]],'#8f9685');poly([[158,126],[183,109],[200,110],[200,128]],'#4e7355');ctx.restore();
}
function drawCangasRomanPhoto(t){rect(0,0,200,180,'#88b9cc');drawCangasRomanBridge(t,0,17,1);rect(0,145,200,35,'#477b75');for(let i=0;i<18;i++)line([[i*17%190,148+i%6*5],[i*17%190+12,148+i%6*5]],'#7ea69a',.6);for(const [x,y,s] of [[5,169,.8],[187,172,.75]])tree(x,y,true,s);rect(5,5,190,170,'rgba(239,223,174,.035)')}
