const cfBedroomPhoto=typeof Image!=='undefined'?new Image():null;if(cfBedroomPhoto)cfBedroomPhoto.src='ruta.svg';
// A richer cinematic finish, rendered at the actual shape of the screen.
function cfCinema(draw,t){ctx.save();ctx.translate(0,180-cfArtHeight);draw(cfArtHeight,t);ctx.restore()}
function cfGradient(x,y,w,h,top,bottom){const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,top);g.addColorStop(1,bottom);ctx.fillStyle=g;ctx.fillRect(x,y,w,h)}
function cfEllipse(x,y,rx,ry,color){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()}
function cfGildedFrame(x,y,w,h){rect(x,y,w,h,'#4e342a');rect(x+1,y+1,w-2,h-2,'#b59254');rect(x+2.5,y+2.5,w-5,h-5,'#4a332d');line([[x+2,y+h-2],[x+2,y+2],[x+w-2,y+2]],'#f0d296',.65);for(const xx of [x+3,x+w-3])for(const yy of [y+3,y+h-3])river18Circle(xx,yy,1.5,'#e1ba6d')}
function cfSparkles(t,h,count=24){for(let i=0;i<count;i++){const x=(i*47.3)%200,y=((i*73+t*.009)%(h+20))-10,alpha=.2+.45*(.5+.5*Math.sin(t/750+i));ctx.save();ctx.globalAlpha=alpha;river18Circle(x,y,.35+i%3*.15,'#f8deb3');ctx.restore()}}
function cfLuxuryRoom(h,t){
 cfGradient(0,0,200,h,'#172a38','#6b5142');const floor=h-66;rect(0,18,200,floor-18,'#3e504d');
 for(let x=0;x<200;x+=25){rect(x+2,23,21,floor-36,'#455951');line([[x+3,24],[x+22,24],[x+22,floor-15],[x+3,floor-15],[x+3,24]],'#b49a65',.55);line([[x+5,29],[x+20,29]],'#697567',.7)}
 for(const y of [5,10,16,floor-9,floor-4]){rect(0,y,200,1.8,y===10?'#ddc18a':'#957b52');line([[0,y],[200,y]],'#ead3a1',.3)}
 // Tall windows, velvet curtains and a distant moonlit estate.
 const wh=Math.min(94,floor-45);for(const x of [9,151]){cfGildedFrame(x,28,40,wh);cfGradient(x+4,32,32,wh-8,'#243b56','#799ca1');if(x===151)river18Circle(x+23,44,8,'#f0dfb8');poly([[x+4,28+wh-10],[x+13,28+wh-26],[x+22,28+wh-15],[x+36,28+wh-28],[x+36,28+wh-4],[x+4,28+wh-4]],'#344f4c');line([[x+20,32],[x+20,28+wh-4]],'#bbac86',1.2);line([[x+4,52],[x+36,52]],'#bbac86',1);for(const side of [0,1]){const xx=x+(side?31:0);poly([[xx,25],[xx+9,25],[xx+8,58],[xx+5,28+wh],[xx-2,28+wh],[xx+1,60]],'#722f43');for(let i=0;i<3;i++)line([[xx+1+i*2,28],[xx+i,28+wh-3]],'#a24c58',.7);line([[xx,62],[xx+7,62]],'#cfac68',1)}}
 // Chandelier, with individual glass drops.
 line([[100,0],[100,17]],'#c5a366',.8);cfEllipse(100,20,20,4,'#ad8b51');for(let i=0;i<7;i++){const x=82+i*6,y=21+Math.abs(i-3)*1.3;line([[100,15],[x,y]],'#d3b77f',.7);river18Circle(x,y+3,1.4,'#fff0c4');poly([[x-1,y+7],[x,y+12],[x+1,y+7]],'#d1d7bc');ctx.save();ctx.globalAlpha=.07;cfEllipse(x,y+4,9,10,'#ffe9b0');ctx.restore()}
 // The five friends, framed tightly above the bed.
 cfGildedFrame(66,36,68,52);rect(70,40,60,44,'#293b39');if(cfBedroomPhoto?.complete&&cfBedroomPhoto.naturalWidth){const iw=cfBedroomPhoto.naturalWidth,ih=cfBedroomPhoto.naturalHeight;ctx.drawImage(cfBedroomPhoto,0,ih*.53,iw,ih*.42,70,40,60,44)}
 cfGradient(0,floor,200,h-floor,'#78614a','#3e352f');for(let i=-5;i<14;i++)line([[100+i*9,floor],[100+i*28,h]],'#b38c5c',.4);for(let y=floor+5;y<h;y+=12)line([[0,y],[200,y]],'#3d332b',.5);
 cfEllipse(100,h-30,79,22,'#946355');cfEllipse(100,h-30,72,17,'#243e45');cfEllipse(100,h-30,68,14,'#ad8b62');cfEllipse(100,h-30,65,12,'#3c5a59');
 const bed=h-108;cfGildedFrame(40,bed-25,120,72);cfEllipse(100,bed-24,60,16,'#ba9b62');cfEllipse(100,bed-22,56,13,'#6f3b49');rect(45,bed-22,110,40,'#713e4b');for(let x=51;x<150;x+=14)for(let y=bed-18;y<bed+10;y+=12)river18Circle(x,y,.7,'#c9ac75');
 poly([[42,bed+8],[158,bed+8],[180,h-5],[20,h-5]],'#b39972');poly([[46,bed+9],[154,bed+9],[171,h-11],[29,h-11]],'#dfd6bf');for(const x of [53,108]){rect(x,bed+8,38,12,'#f1e7cf');line([[x+2,bed+10],[x+34,bed+10]],'#b8b09b',.7)}poly([[41,bed+27],[157,bed+27],[172,h-11],[27,h-11]],'#e3d3b7');for(let i=0;i<6;i++)line([[48+i*18,bed+30],[44+i*21,h-13]],'#c2ad8b',.5);rect(21,h-8,158,4,'#af8e53');
 for(const x of [14,172]){rect(x,bed+12,16,24,'#553e31');rect(x-2,bed+10,20,3,'#c4a771');line([[x+8,bed+10],[x+8,bed-9]],'#bfa36b',1.2);poly([[x,bed-10],[x+3,bed-22],[x+13,bed-22],[x+16,bed-10]],'#dfcda2');cfEllipse(x+8,bed-10,9,2,'#f4dfaa');river18Circle(x+8,bed+24,.8,'#dec18a')}
 // Valuables and a framed BKY chart give the room its own story.
 cfGildedFrame(64,Math.max(98,bed-54),32,24);rect(68,Math.max(102,bed-50),24,16,'#1a3339');line([[70,Math.max(114,bed-38)],[75,Math.max(111,bed-41)],[79,Math.max(113,bed-39)],[84,Math.max(105,bed-47)],[90,Math.max(103,bed-49)]],'#b5cb87',.8);avLabel('BKY',80,Math.max(103,bed-49),'#dec285',3);
 for(let i=0;i<4;i++){const x=109+i*7,y=Math.max(112,bed-36);poly([[x,y],[x+4,y-2],[x+8,y],[x+7,y+5],[x,y+5]],'#d1a950');line([[x+1,y],[x+6,y]],'#ffe0a0',.7)}cfSparkles(t,h,10)
}
function cfLongHair(){
 ctx.beginPath();ctx.moveTo(-6,4);ctx.bezierCurveTo(-10,-5,2,-7,7,-1);ctx.bezierCurveTo(10,4,7,9,8,15);ctx.bezierCurveTo(6,19,3,14,2,13);ctx.lineTo(-5,15);ctx.bezierCurveTo(-9,12,-7,8,-6,4);ctx.fillStyle='#322b28';ctx.fill();
}
function cfRichPilo(t,x=100,y=20,size=3.1,walking=false,sleeping=false){
 ctx.save();ctx.translate(x,y);ctx.scale(size,size);cfLongHair();for(const xx of [-7,1]){const bob=walking?Math.sin(t/160+(xx<0?0:Math.PI))*1.6:0;rect(xx,27,6,17+bob,'#253c4a');rect(xx-1,44+bob,8,2,'#18242d');line([[xx+2,29],[xx+2,43+bob]],'#526471',.4)}drawPortraitBody(4,t,{noLegs:true},sleeping?'#bbbec0':'#243a49');drawFace(4,0,people[4].skin,true,false,false,0);
 // Replace both grey temples and the entire old hairline with soft brown waves.
 poly([[-6,3],[-5,0],[-2,-2],[2,-3],[6,-1],[7,2],[4,2],[2,.4],[-1,1],[-3,3]],'#3b2d26');poly([[-6,2],[-4.5,2.4],[-4.8,9],[-6.3,12],[-7,6]],'#3b2d26');poly([[4.6,2],[6.5,1.4],[6.7,7],[7.2,12],[5.3,14],[4.5,8]],'#3b2d26');for(const pts of [[[-5,1],[-2,-1],[1,-1.7],[4,-1]],[[-6,4],[-6,8],[-5.7,11]],[[5.7,3],[5.7,8],[6,11]]])line(pts,'#806044',.5);
 if(sleeping){for(const xx of [-2.4,2.7]){rect(xx-1.1,4.7,2.4,1.6,people[4].skin);line([[xx-1,5.4],[xx+1,5.4]],'#594031',.4)}}else{poly([[-1,14],[1,14],[1.5,25],[0,27],[-1.5,25]],'#bb8d58');poly([[-4,13],[-1,15],[-3,20],[-7,15]],'#526877');poly([[4,13],[1,15],[3,20],[7,15]],'#526877');rect(2,18,3,.6,'#ded1ad');ctx.beginPath();ctx.arc(6,7,1.15,0,Math.PI*2);ctx.strokeStyle='#e7c56e';ctx.lineWidth=.6;ctx.stroke();line([[13,15],[13,46]],'#c5a052',1.1);line([[13,15],[13,8]],'#e4c975',1);line([[10,11],[16,11]],'#e4c975',1);river18Circle(13,10,.8,'#fff0bd')}
 ctx.restore()
}
function cfGhostVitor(h,t){
 const y=Math.min(68,h*.2)+Math.sin(t/850)*2;ctx.save();ctx.globalAlpha=.2;cfEllipse(100,y+22,40,30,'#d7eff0');ctx.restore();for(let i=0;i<8;i++){const angle=i*Math.PI/4;line([[100+Math.cos(angle)*23,y+16+Math.sin(angle)*23],[100+Math.cos(angle)*31,y+16+Math.sin(angle)*31]],'#d7c78e',.7)}ctx.beginPath();ctx.ellipse(100,y-1,20,5,0,0,Math.PI*2);ctx.strokeStyle='#edda9c';ctx.lineWidth=1.5;ctx.stroke();
 for(let i=0;i<6;i++){ctx.save();ctx.globalAlpha=.34;cfEllipse(72+i*11,y+38+Math.sin(i)*3,14,6,'#c8dcdb');ctx.restore()}
 ctx.save();ctx.globalAlpha=.82;ctx.translate(100,y+5);ctx.scale(7,7);drawFace(3,0,people[3].skin,true,false,false,.35+.65*Math.abs(Math.sin(t/125)));ctx.restore()
}
function cfWoman(x,y,blonde,t,dir=1,kissing=false){
 ctx.save();ctx.translate(x,y);ctx.scale(dir,1);const hair=blonde?'#d8ae5d':'#372a29',skin=blonde?'#e7bb97':'#cc9b7c',dress=blonde?'#326e70':'#8c4059';
 ctx.beginPath();ctx.moveTo(-4,-30);ctx.bezierCurveTo(-9,-42,10,-44,7,-29);ctx.bezierCurveTo(9,-20,4,-18,-5,-20);ctx.fillStyle=hair;ctx.fill();
 for(const side of [-1,1]){const walk=Math.sin(t/180+side)*.9;line([[side*2,-10],[side*2+walk,-1]],skin,1.9);poly([[side*2+walk-1,-1],[side*2+walk+2.5,-1],[side*2+walk+3,.8],[side*2+walk-1,.8]],'#243139');line([[side*2+walk-1,-1],[side*2+walk-1,2]],'#243139',.8)}
 poly([[-3,-27],[3,-27],[5,-23],[3,-18],[5,-9],[-5,-9],[-3,-18],[-5,-23]],dress);line([[-3,-18],[3,-18]],'#d0ad73',.6);poly([[-3,-27],[3,-27],[0,-20.5]],skin);line([[-3,-27],[0,-20.5],[3,-27]],'#d0ad73',.45);line([[-2,-26],[0,-24],[2,-26]],'#f1d29a',.4);river18Circle(0,-24,.5,'#eed0a2');
 for(const side of [-1,1]){line([[side*4,-25],[side*7,-20],[side*5,-15]],skin,1.5);line([[side*5,-15],[side*4,-14]],skin,1.7)}
 cfEllipse(0,-32,4,5.4,skin);poly([[-4,-33],[-3,-38],[2,-39],[5,-35],[2,-36],[-1,-35]],hair);line([[-3,-37],[0,-38],[3,-37]],blonde?'#f1d184':'#795447',.7);line([[-4,-32],[-4.8,-27],[-5,-24]],hair,1.3);line([[4,-33],[5,-27],[5,-24]],hair,1.3);
 for(const xx of [-1.9,1.9]){line([[xx-.8,-33],[xx+.7,-33]],'#5a3b37',.4);rect(xx-.65,-32.3,1.4,.8,'#f9ead7');rect(xx,-32.3,.55,.75,blonde?'#416a70':'#456245');line([[xx-.4,-30],[xx+.5,-29.8]],'#d78982',.3)}line([[.3,-32],[.6,-30.8],[.1,-30.6]],'#a87361',.3);line([[-1,-28.9],[.1,-28.5],[1.3,-29]],'#a64b59',.5);river18Circle(4.1,-30, .65,'#efca7f');if(kissing){rect(-2.8,-33.5,5.4,5.4,skin);line([[-1.8,-32.2],[.4,-32]],'#5a3b37',.4);poly([[2,-32.7],[5.6,-31.2],[2.5,-30.6]],skin);line([[2.1,-29.4],[5.3,-29.1],[2.4,-28.7]],'#a64b59',.65)}ctx.restore()
}
function cfFloatingHearts(h,t){for(let i=0;i<14;i++){const p=(t/3400+i*.17)%1,x=100+Math.sin(i*2.7+p*3)*37,y=h-132-p*116;ctx.save();ctx.globalAlpha=(1-p)*.85;cfHeart(x,y,1.6+i%3*.65);ctx.restore()}}
function cfSunset(h,t){
 cfGradient(0,0,200,h,'#233c58','#e8b77e');const horizon=h*.62;river18Circle(105,horizon-54,24,'#f1d69c');for(let i=0;i<5;i++){ctx.save();ctx.globalAlpha=.05;poly([[105,horizon-22],[i*50-30,0],[i*50,0]],'#fff0c7');ctx.restore()}
 for(let layer=0;layer<3;layer++){const yy=horizon+layer*15;poly([[0,yy],[31,yy-44+layer*4],[64,yy-12],[109,yy-53+layer*8],[149,yy-19],[181,yy-42],[200,yy-16],[200,h],[0,h]],['#6d7f83','#536d6b','#2d504b'][layer])}
 poly([[106,horizon+19],[97,horizon+70],[117,h-50],[88,h],[127,h],[129,h-56],[110,horizon+65]],'#a8a899');for(let i=0;i<12;i++)line([[102-i%3*3,horizon+38+i*8],[112+i%2*4,horizon+38+i*8]],'#f0ce93',.6);
 for(let i=0;i<5;i++){ctx.save();ctx.globalAlpha=.07;cfEllipse(25+i*42,horizon-6+Math.sin(i)*10,32,3,'#e2d9be');ctx.restore()}for(const [x,y] of [[31,horizon-44],[109,horizon-53],[181,horizon-42]]){line([[x-12,y+16],[x,y],[x+10,y+16],[x+6,y+11]],'#a6b0a7',.65);line([[x,y+3],[x-3,y+22],[x+5,y+31]],'#82988f',.55)}
 for(let i=0;i<54;i++){const side=i%2?-1:1,depth=(i%27)/27,xx=100+side*(42+depth*54+Math.sin(i*12)*7),yy=horizon+30+depth*(h-horizon-39),size=1.5+depth*4;poly([[xx,yy-size*3],[xx-size,yy],[xx+size,yy]],i%3?'#21473f':'#3e6651');line([[xx,yy-size],[xx,yy+size]],'#64745a',.35)}
 poly([[99,horizon+32],[102,horizon+32],[168,h],[34,h]],'#b9a187');for(let i=0;i<6;i++)line([[98-i*8,h-12-i*13],[130+i*3,h-12-i*13]],'#746f5a',.6);for(let i=0;i<22;i++){const depth=(i%11)/11,yy=horizon+43+depth*(h-horizon-43),spread=3+depth*53,xx=100+(i%2?1:-1)*spread;line([[xx,yy],[xx+3+depth*8,yy+.8]],'#d4b68f',.45);river18Circle(xx,yy,.3+depth*.5,'#7c7d61')}cfSparkles(t,h,28)
}
function cfFlower(x,y,color,scale=1){ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);line([[0,0],[-1,7]],'#4d7257',.7);poly([[-1,4],[-5,2],[-3,5]],'#638464');for(let i=0;i<5;i++)river18Circle(Math.cos(i*1.257)*1.8,Math.sin(i*1.257)*1.8,1.5,color);river18Circle(0,0,.8,'#e7c684');ctx.restore()}
function cfTomb(x,y,name,year,abundant){
 cfEllipse(x,y+10,38,8,'#263f3d');cfEllipse(x,y-48,27,15,'#a4a99e');cfGradient(x-28,y-48,56,53,'#bcc2b5','#7f9188');line([[x-24,y-47],[x-24,y+1],[x+24,y+1],[x+24,y-47]],'#d5d4bd',.65);for(let i=0;i<9;i++)line([[x-24+i*6,y-49],[x-25+i*6,y-38],[x-19+i*6,y-32]],'#8f9c91',.22);line([[x,y-54],[x,y-39]],'#8a754f',1);line([[x-5,y-(name==='VÍTOR'?44:49)],[x+5,y-(name==='VÍTOR'?44:49)]],'#8a754f',1);avLabel(name,x,y-24,'#2f4743',6);avLabel('1974–'+year,x,y-12,'#3c5350',4.6);rect(x-32,y+4,64,5,'#a1a99a');line([[x-32,y+4],[x+32,y+4]],'#dfd5b9',.7);
 if(abundant){for(let i=0;i<48;i++)cfFlower(x-33+(i%24)*2.8,y+5+Math.floor(i/24)*9+Math.sin(i*1.9)*3,['#d38a8e','#e7d6b0','#b9bec5','#c1a8ca'][i%4],.9+i%2*.2);for(const side of [-1,1]){ctx.beginPath();ctx.ellipse(x+side*32,y-17,9,12,side*.4,0,Math.PI*2);ctx.strokeStyle='#668066';ctx.lineWidth=4;ctx.stroke();for(let j=0;j<7;j++)cfFlower(x+side*32+Math.cos(j)*8,y-17+Math.sin(j)*10,j%2?'#e3c3a9':'#b26f7b',.65);line([[x+side*32,y-7],[x+side*35,y+4]],'#d8b484',1.5)}for(const xx of [x-22,x+20]){cfEllipse(xx,y+16,3.8,4.5,'#b2916c');river18Circle(xx,y+10,3,'#c9a67c');for(const side of [-1,1])river18Circle(xx+side*2.3,y+7.5,1.3,'#b2916c');river18Circle(xx-1,y+9.7,.35,'#382f2a');river18Circle(xx+1,y+9.7,.35,'#382f2a');river18Circle(xx,y+11,.5,'#382f2a')}for(const side of [-1,1]){const wx=x+side*24,wy=y+28;ctx.beginPath();ctx.ellipse(wx,wy,11,7,side*.3,0,Math.PI*2);ctx.strokeStyle='#4d7054';ctx.lineWidth=4;ctx.stroke();for(let j=0;j<12;j++)cfFlower(wx+Math.cos(j*Math.PI/6)*10,wy+Math.sin(j*Math.PI/6)*6,['#f2dfbb','#cc7e95','#b7a3d0'][j%3],.65);line([[wx-6,wy+4],[wx+7,wy+4]],'#d2b178',1.8)}for(let i=0;i<5;i++){const bx=x-20+i*10;poly([[bx,y+17],[bx-4,y+29],[bx+4,y+29]],'#b9bca1');for(let j=0;j<4;j++)cfFlower(bx-4+j*2.5,y+17-Math.sin(j)*3,['#e7c1d6','#f3e6ba','#bba9d5'][(i+j)%3],.7)}avLabel('GRACIAS, MARIÑO',x,y+41,'#ead4aa',3)}else for(let i=0;i<3;i++)cfFlower(x-3+i*3,y+7+i%2*2,i===0?'#d3a9a7':'#dad8b9',.75)
}
function cfCemetery(h,t){
 cfGradient(0,0,200,h,'#354e60','#b7bda9');const horizon=h*.38;poly([[0,horizon],[43,horizon-29],[82,horizon-8],[132,horizon-35],[200,horizon],[200,h],[0,h]],'#627f75');rect(0,horizon+12,200,h,'#4e6a5a');
 for(const x of [8,22,179,194]){cfEllipse(x,horizon+12,5,33,'#2d4d43');line([[x,horizon+32],[x,horizon-18]],'#526858',.7)}
 for(let i=0;i<20;i++)line([[i*11,horizon+23],[i*11,horizon+42]],'#3b544b',.7);line([[0,horizon+24],[200,horizon+24]],'#9ba68a',.6);
 const upper=Math.max(102,h*.44),lower=Math.max(177,h*.73);cfTomb(53,upper,'MARIÑO',2028,true);cfTomb(147,upper,'JOSE',2064,false);cfTomb(53,lower,'VÍTOR',2064,false);cfTomb(147,lower,'MIGUEL',2088,false);
 poly([[0,h-14],[200,h-20],[200,h],[0,h]],'#989d85');const x=-100+Math.min(t/14000,1)*400;cfRichPilo(t,x,h-155,3.25,true);ctx.save();ctx.translate(x-65,h-8);ctx.scale(4,4);cfWoman(0,0,true,t);ctx.restore();ctx.save();ctx.translate(x+65,h-8);ctx.scale(4,4);cfWoman(0,0,false,t);ctx.restore();cfSparkles(t,h,8)
}
function cfEpilogue(step=0){
 const texts={2:'Cuando de estos cinco que estamos aquí solo quede uno vivo, ese uno tendrá que hacer la ruta en homenaje a todos los demás.',3:'Bueno, pues contra todo pronóstico, al final yo fui el más longevo de los cinco. A lo mejor no me reconoces con mi implante de pelo.',4:'Soy Pilo, y aunque ya tengo casi 116 años, toy hecho un chaval.',5:'Gracias al deseo que me concedió la Santina, las acciones de BKY subieron como la espuma, y con el dinero que gané pude hacerme un tratamiento de inmortalidad que costaba 100 millones de dólares.',6:'Así que ahora tendréis Pilo para rato, ja, ja, ja. ¿Quién es el viejo ahora, eh? Muah, ja, ja, ja.',7:'¡Vamos, chicas! Es hora de cumplir la promesa.'};
 const draw=t=>cfCinema((h)=>{
 if(step===0){cfFuture2088(h,t);return}
 if(step>=1&&step<=6){if(step<=2){cfLuxuryRoom(h,t);if(step===1){cfBedPilo(h,t,false);return}cfGhostVitor(h,t);cfBedPilo(h,t,false);return}cfMansionGarden(h,t);const scale=Math.min(1.65,(h-48)/65);cfRichPilo(0,118,h-18-46*scale,scale);return}
 if(step===9){cfCemetery(h,t);return}if(step===10){cfDreamWalk(h,t);return}cfSunset(h,t);
 if(step===8){cfNaturalKisses(h,t);return}
 if(step===7){cfRichPilo(0,100,h-142,2.3);const p=step===8?Math.min(t/2300,1):0;for(const [blonde,start,end,dir] of [[true,30,73,1],[false,170,127,-1]]){ctx.save();ctx.translate(start+(end-start)*p,h-36-(step===8?Math.sin(p*Math.PI/2)*14:0));ctx.rotate(step===8?dir*p*.10:0);ctx.scale(2.85,2.85);cfWoman(0,0,blonde,0,dir,step===8&&p>.88);ctx.restore()}if(step===8&&p>.6)cfFloatingHearts(h,t);return}
 if(step===10){cfDreamWalk(h,t)}
 },t);
 const automatic=[0,1,9].includes(step),buttons=automatic?[]:step===10?[['FIN',cfCredits]]:[['CUMPLE LA PROMESA',()=>step===2?cfWhite(3):cfEpilogue(step+1)]];cfScene('epilogue',texts[step]??'',draw,buttons,step,'cf-scene cf-cinematic'+(step===2?' cf-ghost-speech':''));if(automatic)sceneCue={delay:step===0?6000:step===1?4200:14500,action:()=>cfEpilogue(step+1)};
 if(step===10){const controls=app.querySelector('.story-buttons');controls.style.visibility='hidden';sceneCue={delay:9000,action:()=>{controls.style.visibility='visible';controls.hidden=false}}}

}
function cfMiguelCode(){cfScene('miguelCode','',t=>cfCinema(h=>{
 cfGradient(0,0,200,h,'#263c43','#66654f');c9Cliff(0);const size=Math.min(4.5,(h-70)/46),y=Math.max(10,h-260);ctx.save();ctx.translate(100,y);ctx.scale(size,size);drawPortraitBody(1,t,{hands:{1:[3,27],'-1':[-3,27]},gripSides:[-1,1]});drawFace(1,0,people[1].skin,true,false,false,0);for(const xx of [-1.2,3.95]){ctx.beginPath();ctx.ellipse(xx,5.2,1.55,1.25,0,0,Math.PI*2);ctx.strokeStyle='#11161b';ctx.lineWidth=.6;ctx.stroke()}line([[.3,5.2],[2.5,5.2]],'#11161b',.5);ctx.restore();
 const monitor=h-140;cfGradient(20,monitor-4,160,91,'#6f715b','#293d3d');rect(56,h-49,88,49,'#354849');line([[56,h-49],[144,h-49]],'#9c9b76',1);cfGildedFrame(23,monitor,154,54);rect(27,monitor+4,146,46,'#132b31');rect(31,monitor+8,138,38,'#1f3f40');avLabel('CÓDIGO DE ACCESO',100,monitor+17,'#9bbaa8',4);const count=typeof still!=='undefined'&&still.matches?7:Math.max(0,Math.min(7,Math.floor((t-600)/420))),code='M1234CA'.slice(0,count);avLabel(cfPlate(code),100,monitor+35,'#e8d89d',10);if(t<3600&&Math.floor(t/330)%2===0)rect(58+count*12,monitor+38,7,1,'#e8d89d');
 rect(28,h-78,144,17,'#263638');for(let row=0;row<3;row++)for(let col=0;col<13;col++){const xx=34+col*10,yy=h-75+row*4;rect(xx,yy,7,3,Math.floor(t/130)%39===row*13+col?'#cfba79':'#75877b')}line([[28,h-60],[172,h-60]],'#ac9a70',1);for(const side of [-1,1]){const xx=100+side*24,yy=h-70+Math.sin(t/130+side)*1.2;cfEllipse(xx,yy,5,2.5,people[1].skin);for(let i=0;i<4;i++)line([[xx-3+i*1.7,yy],[xx-3+i*1.7,yy+3+(i===Math.floor(t/110)%4?1:0)]],people[1].skin,1.15)}avLabel(count===7?'ACCESO CONCEDIDO':'MIGUEL ESTÁ ESCRIBIENDO…',100,h-43,count===7?'#d8d78e':'#c6c5a8',4)
 },t),[]);sceneCue={delay:5000,action:cfCaveOpening}}
function cfClosingPortrait(t){cfCinema(h=>{cfGradient(0,0,200,h,'#122333','#324a51');for(const x of [0,178]){rect(x,0,22,h,'#472e3e');for(let i=0;i<5;i++)line([[x+i*4,0],[x+i*4+2,h]],'#775065',1)}cfSparkles(t,h,35);const size=Math.min(5.8,(h-20)/49),y=(h-46*size)/2;ctx.save();ctx.translate(100,y);ctx.scale(size,size);drawPortraitBody(0,t,{side:1,hand:[10,13],grip:true});drawFace(0,0,people[0].skin,true,false,false,0);rect(7,8,7,5,'#283944');river18Circle(11,10.5,2,'#90b7be');drawHand(10,13,people[0].skin,-1,true);ctx.restore()},t)}
function cfCredits(){cfScene('credits','',t=>cfCinema(h=>{cfGradient(0,0,200,h,'#efdcb8','#f4e7d4');ctx.save();ctx.globalAlpha=Math.min(1,t/1700);ctx.fillStyle='#fff';ctx.fillRect(0,0,200,h);ctx.restore()},t),[],0,'cf-white');sceneCue={delay:2000,action:()=>cfScene('credits','Espero que os haya gustado. Muchas gracias por vuestra amistad y vuestro sentido del humor. Si queréis que este videojuego sea publicado, me podéis comprar un café.',cfClosingPortrait,[['BUY ME A COFFEE',cfCoffee],['FIN',cfFarewell]],1,'cf-scene cf-cinematic')}}
function cfCoffee(){cfScene('coffee','Gracias por recorrer el Camín. Esta edición de desarrollo no acepta donaciones.',cfClosingPortrait,[['FIN',cfFarewell]],0,'cf-scene cf-cinematic')}
function cfFarewell(){cfScene('farewell','¡NOS VEMOS EN EL CAMÍN!',()=>{},[['FIN',()=>cfEndNotes(0)]],0,'cf-scene cf-real-selfie');app.querySelector('.story-scene')?.insertAdjacentHTML?.('afterbegin','<div class="selfie-stage"><img class="selfie-glow" src="ruta.svg" alt="" aria-hidden="true"><img class="selfie-original" src="ruta.svg" alt="Los cinco amigos del Camín ante la cueva de Cuadonga, al estilo del juego"></div>');app.querySelector('.story-buttons').hidden=true;sceneCue={delay:4000,action:()=>{app.querySelector('.story-buttons').hidden=false}}}
function cfLight(step=0){cfScene('caveLit',step?'No os preocupéis, yo os guiaré, que soy un explorador de primera.':'Ahora a investigar, a ver qué encontramos.',t=>cfCinema(h=>{cfGradient(0,0,200,h,'#252f2c','#4f5c46');for(let i=0;i<60;i++){const x=i*31%200,y=i*47%h;poly([[x,y],[x+13,y-5],[x+27,y+9],[x+5,y+22]],i%2?'#535c4b':'#35443a')}rect(0,h-19,200,19,'#667155');const scale=Math.min(2.2,(h-20)/52);figure(2,100,h-21,scale,1,false,0,{plain:true,noPack:true,hands:{1:[10,-24]},gripSides:[1]});cfCandle(100+10*scale,h-21-24*scale,t);const g=ctx.createRadialGradient(100+10*scale,h-21-24*scale,9,100,h-70,130);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.92)');ctx.fillStyle=g;ctx.fillRect(0,0,200,h)},t),[[step?'¡VAMOS!':'INVESTIGAR',()=>step?cfCaveMount():cfLight(1)]],step,'cf-scene')}

function cfTimeClock(x,y,r,t){
 cfEllipse(x,y,r+2,r+2,'#b99a61');cfEllipse(x,y,r,r,'#e1d5b4');
 for(let i=0;i<12;i++){const a=i*Math.PI/6;line([[x+Math.sin(a)*r*.8,y-Math.cos(a)*r*.8],[x+Math.sin(a)*r*.91,y-Math.cos(a)*r*.91]],'#514739',1)}
 for(const [a,len,w] of [[t/180,r*.75,1],[t/2160,r*.5,1.6]])line([[x,y],[x+Math.sin(a)*len,y-Math.cos(a)*len]],'#514739',w);river18Circle(x,y,1.7,'#a67f49')
}
function cfBackWalker(x,t,woman=false,blonde=false){
 const skin=blonde?'#e7bb97':'#d6a784',ink='#303139',hair=woman?(blonde?'#dfb768':'#3e2d2e'):'#41302c',cloth=woman?(blonde?'#357d78':'#984b68'):'#243d50';
 const phase=t/240,sway=Math.sin(phase)*.8,bob=Math.cos(phase*2)*.25;
 ctx.save();ctx.translate(x+sway,bob);
 cfEllipse(0,.5,5.5,1.1,'#243d3744');
 for(const side of [-1,1]){
  const stride=Math.sin(phase+side*Math.PI/2),knee=side*2+stride*.9,foot=side*2+stride*2.1,raise=Math.max(0,-stride)*.8;
  line([[side*2,-12],[knee,-6],[foot,-.7-raise]],ink,woman?2.7:3.7);
  line([[side*2,-12],[knee,-6],[foot,-.7-raise]],woman?skin:cloth,woman?1.9:2.7);
  poly([[foot-1.3,-1.7-raise],[foot+1,-1.7-raise],[foot+1.6,-.2-raise],[foot+1.3,.4-raise],[foot-1.5,.4-raise]],'#292e36');
  if(woman)line([[foot-1.1,-.7-raise],[foot-1.1,1-raise]],'#252b31',.65);
 }
 ctx.save();ctx.rotate(Math.sin(phase)*.012);
 poly([[-4.7,-28],[-2.8,-30],[2.8,-30],[4.7,-28],[5.3,-23],[woman?3.5:4.7,-18],[woman?6:4.5,-11],[-(woman?6:4.5),-11],[-4.7,-23]],ink);
 poly([[-4,-27.5],[-2.5,-29],[2.5,-29],[4,-27.5],[4.5,-23],[woman?2.8:4,-18],[woman?5.3:3.8,-11.7],[-(woman?5.3:3.8),-11.7],[-4,-23]],cloth);
 line([[0,-27],[0,-14]],woman?'#7db0a14d':'#5b7182',.4);
 if(woman){line([[-3.4,-18],[3.4,-18]],'#dfc58e',.65);line([[2,-15],[3.6,-12]],'#e9d8b63b',.5)}
 else{poly([[-3,-29],[-1,-26],[0,-28],[1,-26],[3,-29]],'#617283');line([[-3.8,-23],[-3.3,-16]],'#152b39',.6);line([[3.8,-23],[3.3,-16]],'#152b39',.6);line([[-3,-12],[3,-12]],'#192f3e',.6)}
 rect(-1.6,-32,3.2,3.6,skin);cfEllipse(0,-35.5,4.2,5.4,skin);cfEllipse(0,-36,4.7,5.5,hair);
 if(woman){poly([[-4.4,-37],[4.4,-37],[5.3,-26],[3.8,-24.8],[2.7,-27],[-3.8,-25.5],[-5.1,-27]],hair);for(const xx of [-3,-1,1,3])line([[xx,-36],[xx+Math.sin(xx)*.4,-27]],blonde?'#f0d093':'#76504a',.4)}
 else{poly([[-4,-37],[4,-37],[4,-31],[-4,-31]],hair);line([[-3,-32],[3,-32]],'#76554a',.5);ctx.beginPath();ctx.ellipse(4.3,-33.5,.8,1.2,0,0,Math.PI*2);ctx.strokeStyle='#e7c566';ctx.lineWidth=.6;ctx.stroke()}
 // Arms continue from the shoulders; the linked hands are drawn by the group.
 for(const side of (woman?[blonde?-1:1]:[])){line([[side*4.4,-27],[side*6.2,-21],[side*6,-16]],ink,2.4);line([[side*4.4,-27],[side*6.2,-21],[side*6,-16]],woman?skin:cloth,1.6)}
 if(!woman){line([[8,-27],[8,0]],'#ad8540',1.2);line([[8,-27],[8,-1]],'#efd386',.55);line([[5.8,-26],[10.2,-26]],'#f6dd94',.9)}
 ctx.restore();ctx.restore();
}
function cfParadiseSky(h,t){
 const horizon=h*.62,sunX=105,sunY=horizon-48;
 cfGradient(0,0,200,h,'#677fba','#f6c2a3');
 const glow=ctx.createRadialGradient(sunX,sunY,5,sunX,sunY,91);glow.addColorStop(0,'#fff2bbbd');glow.addColorStop(1,'#ffe7ba00');ctx.fillStyle=glow;ctx.fillRect(0,0,200,h);
 for(let i=0;i<11;i++){ctx.save();ctx.globalAlpha=.12+(i%3)*.025;poly([[sunX-2,sunY],[sunX+2,sunY],[i*24+5,horizon+7],[i*24-12,horizon+7]],'#fff4cc');ctx.restore()}
 river18Circle(sunX,sunY,22,'#fff0bb');cfEllipse(sunX-5,sunY-7,13,9,'#fff5ce44');
 // The rainbow is painted before the ridges so its ends disappear behind them.
 ctx.save();ctx.globalAlpha=.37;
 for(const [i,c] of ['#e997ad','#eebc98','#f9e9a1','#b6d5aa','#9bcde1','#c4b1df'].entries()){ctx.beginPath();ctx.arc(103,horizon+22,85-i*3.1,Math.PI,Math.PI*2);ctx.strokeStyle=c;ctx.lineWidth=2.9;ctx.stroke()}ctx.restore();
 for(let layer=0;layer<3;layer++){
  const yy=horizon+layer*11;poly([[0,yy],[24,yy-27+layer*4],[45,yy-15],[72,yy-40+layer*6],[105,yy-13],[137,yy-44+layer*6],[170,yy-16],[200,yy-32],[200,h],[0,h]],['#8394a7','#647f83','#436c68'][layer]);
 }
 // Twin towers and rose window of the basilica on the mountain shoulder.
 ctx.save();ctx.translate(143,horizon-12);ctx.scale(.65,.65);
 poly([[-14,7],[-14,-9],[-8,-9],[-8,-1],[0,-8],[8,-1],[8,-9],[14,-9],[14,7]],'#b77e73');
 for(const side of [-1,1]){rect(side*11-3,-16,6,23,'#d19e89');poly([[side*11-4,-16],[side*11,-26],[side*11+4,-16]],'#75677b');line([[side*11,-28],[side*11,-23]],'#e4c09c',.6);for(const yy of [-12,-6])rect(side*11-1,yy,2,3,'#635467')}
 poly([[-8,-1],[0,-10],[8,-1]],'#e3b39a');rect(-7,0,14,7,'#c28a78');cfEllipse(0,-1,2.1,2.1,'#684e64');cfEllipse(0,-1,1.2,1.2,'#dcbf9c');rect(-1.8,3,3.6,4,'#604d59');line([[-14,7],[14,7]],'#e1b798',.7);ctx.restore();
 const faces=[[0,27,h*.17],[2,74,h*.11],[3,126,h*.12],[1,173,h*.19]];
 for(const [id,x,y0] of faces){const y=y0+Math.sin(t/1600+id)*1.1;ctx.save();ctx.globalAlpha=.87;
  for(const [dx,dy,r] of [[-9,11,8],[0,9,10],[9,12,8],[0,15,12]])cfEllipse(x+dx,y+dy,r,r*.48,'#fff4e8');
  ctx.beginPath();ctx.ellipse(x,y-4,9,10,0,0,Math.PI*2);ctx.shadowColor='#fff5c3';ctx.shadowBlur=10;ctx.strokeStyle='#fff0bb';ctx.lineWidth=.8;ctx.stroke();ctx.shadowBlur=0;
  ctx.translate(x,y-8);ctx.scale(1.05,1.05);drawFace(id,0,people[id].skin,true);ctx.restore();
 }
 return horizon;
}
function cfDreamWalk(h,t){
 const horizon=cfParadiseSky(h,t),roadTop=horizon+20;
 cfGradient(0,roadTop,200,h-roadTop,'#89a778','#3b6d53');
 // A perspective mosaic of individual cobblestones replaces the horizontal stripes.
 const roadX=(u,v)=>100+u*(2+v*65),roadY=v=>roadTop+v*(h-roadTop);
 poly([[98,roadTop],[102,roadTop],[167,h],[33,h]],'#b9afa5');
 for(let row=0;row<23;row++){
  const v0=Math.pow(row/23,1.75),v1=Math.pow((row+1)/23,1.75);
  for(let col=0;col<9;col++){
   const offset=row%2*.5,u0=-1+(col-offset)*.25,u1=Math.min(1,u0+.24);if(u0>=1||u1<=-1)continue;
   const left=Math.max(-1,u0),yy0=roadY(v0)+.15,yy1=roadY(v1)-.2;
   poly([[roadX(left,v0)+.12,yy0],[roadX(u1,v0)-.12,yy0+.12],[roadX(u1,v1)-.2,yy1],[roadX(left,v1)+.2,yy1-.1]],['#c8beb0','#dbccb5','#aaa99c','#c1b6a4','#d4c6b1'][(row*7+col*3)%5]);
  }
 }
 // Tall, layered trees form a cathedral-like avenue around the path.
 for(let i=0;i<24;i++){
  const d=(i%12)/11,side=i%2?1:-1,x=100+side*(20+d*91),y=roadTop+9+d*(h-roadTop-6),r=2+d*11,height=10+d*67;
  line([[x,y],[x,y-height]],'#655944',.8+d*2.7);line([[x,y-height*.3],[x-side*r*.8,y-height*.65]],'#716249',.5+d);
  cfEllipse(x,y-height,r*1.1,height*.38,i%3?'#3e7357':'#6a8c58');cfEllipse(x-side*r*.7,y-height*.84,r,height*.29,'#54855c');cfEllipse(x+side*r*.6,y-height*1.12,r*.7,height*.22,'#8eaa6a');
  for(let j=0;j<7;j++)cfEllipse(x+Math.sin(j*3+i)*r*.9,y-height+Math.cos(j*2.1)*height*.24,.4+d*.8,.3+d*.6,'#bad29b55');
 }
 for(let i=0;i<210;i++){const d=(i%105)/105,side=i%2?1:-1,x=100+side*(7+d*88),y=roadTop+10+d*(h-roadTop-13);cfFlower(x,y,['#f2b9cb','#efdfb1','#d4b8ef','#b3dcf0','#f4f0db'][i%5],.15+d*.8)}
 for(let i=0;i<22;i++){const x=20+(i*29+t*.006)%160,y=roadTop+(i*17)%Math.max(30,h-roadTop-12)+Math.sin(t/600+i)*5;ctx.save();ctx.translate(x,y);const wing=.5+Math.abs(Math.sin(t/150+i));cfEllipse(-1.3,0,1.8*wing,1.2,i%2?'#e7b5e0':'#f2d394');cfEllipse(1.3,0,1.8*wing,1.2,i%2?'#e7b5e0':'#f2d394');line([[0,-1],[0,2]],'#4f5350',.35);ctx.restore()}
 const p=Math.min(t/20000,1),y=h-8-p*(h-horizon-45),scale=1.5-p*1.02;
 ctx.save();ctx.translate(100,y);ctx.scale(scale,scale);
 const sway=Math.sin(t/240)*.8,pinch=t>=3000&&t<4200;
 for(const [side,blonde] of [[-1,true],[1,false]]){ctx.save();ctx.translate(side*15,0);cfBackWalker(0,t,true,blonde);ctx.restore()}
 ctx.save();ctx.scale(.94,.94);cfBackWalker(0,t);ctx.restore();
 for(const side of [-1,1]){const handX=side*(pinch?13:9)+sway*.5,handY=pinch?-13:-17;
  line([[side*4,-25],[side*7,-21],[handX,handY]],'#273b4a',2.4);line([[side*4,-25],[side*7,-21]],'#3a5365',1.7);line([[side*7,-21],[handX,handY]],'#d6ab86',1.6);
  if(pinch){line([[handX,handY],[handX+side*1.5,handY+1],[handX,handY+1.6]],'#a87d63',.6)}else{line([[side*11+sway,-26],[side*10+sway,-21],[handX,handY]],'#d6ab86',1.7);cfEllipse(handX,handY,1.3,1.1,'#e1b58d')}
 }
 ctx.restore();
 for(let i=0;i<9;i++){const age=(t/2500+i*.19)%1;ctx.save();ctx.globalAlpha=(1-age)*.8;cfHeart(100+Math.sin(i*2.1+age*2)*9*scale,y-43*scale-age*23,scale*(.9+i%3*.3));ctx.restore()}
 // Broad wings alternate slow beats with long glides across the sun.
 if(t>=1000&&t<=8500){const q=(t-1000)/7500;ctx.save();ctx.translate(-25+q*250,horizon-48+Math.sin(q*Math.PI)*2);const flap=Math.sin(t/430),wing=flap>0?flap*.6:.12;
  poly([[-3,0],[-8,-2],[-16,-3-wing*9],[-12,1],[-5,4],[0,2]],'#182739');poly([[-2,0],[-6,-3],[-10,-9-wing*8],[-4,-5],[2,0]],'#29394b');
  cfEllipse(1,1,5,2.5,'#182435');poly([[-3,2],[-10,5],[-7,1]],'#192735');cfEllipse(5,0,2.5,2.2,'#152132');poly([[7,-.5],[10,.6],[7,1]],'#4b4c42');river18Circle(5.8,-.4,.35,'#e7cb78');ctx.restore();
 }
 cfSparkles(t,h,15);
}
function cfBlackEnding(){cfScene('epilogue','',()=>{ctx.fillStyle='#000';ctx.fillRect(0,180-cfArtHeight,200,cfArtHeight)},[],10,'cf-scene cf-cinematic cf-black-ending');sceneCue=null;app.querySelector('.story-copy')?.setAttribute('hidden','');app.querySelector('.story-buttons')?.setAttribute('hidden','');app.querySelector('.leave')?.setAttribute('hidden','')}

// Keep progression independent of drawing preferences or another scene's cue.
let cfFinalReducedFrame=-1;
function cfFinalWalkTick(elapsed){
 if(screen!=='special'||!cuadonga9||cuadonga9.part!=='epilogue'||cuadonga9.storyStep!==10)return;
 if(elapsed>=9000){const controls=app.querySelector('.story-buttons');if(controls){controls.hidden=false;controls.style.visibility='visible'}}
 if(still.matches){const frame=Math.floor(elapsed/180);if(frame!==cfFinalReducedFrame){cfFinalReducedFrame=frame;sceneDraw(elapsed)}}
}
function cfNaturalKisses(h,t){
 const size=Math.min(3.2,(h-30)/50),feet=h-18,headY=feet-size*44;
 // A short approach, a gentle cheek kiss on each side, then a relaxed pose.
 cfRichPilo(0,100,headY,size*.94);
 for(const [side,blonde,delay] of [[-1,true,0],[1,false,1100]]){
  const local=t-delay,p=Math.max(0,Math.min(1,local/1100)),ease=p*p*(3-2*p),hold=local>1100&&local<2400,retreat=Math.max(0,Math.min(1,(local-2400)/1100)),lean=ease*(1-retreat*.7),x=100+side*(52-13*lean);
  ctx.save();ctx.translate(x,feet);ctx.scale(size*1.05,size*1.05);
  // Lean the upper body as one unit, keeping the neck attached to head and shoulders.
  for(const leg of [-1,1]){line([[leg*2,-10],[leg*2,-1]],'#d9ac8b',1.8);poly([[leg*2-1,-1],[leg*2+2.7,-1],[leg*2+3.4,.4],[leg*2-1,.4]],'#30313a');line([[leg*2-1,-1],[leg*2-1,2]],'#30313a',.8)}
  ctx.save();ctx.translate(0,-18);ctx.rotate(-side*lean*.055);ctx.translate(0,18);
  const dress=blonde?'#397d7b':'#984b65',skin=blonde?'#e7bb97':'#cc9b7c',hair=blonde?'#d8ae5d':'#372a29';poly([[-3,-33],[3,-33],[5,-29],[3,-18],[5,-9],[-5,-9],[-3,-18],[-5,-29]],dress);line([[-3,-18],[3,-18]],'#dfc48d',.5);poly([[-3,-33],[3,-33],[0,-26.5]],skin);line([[-3,-33],[0,-26.5],[3,-33]],'#dfc48d',.45);line([[-2,-32],[0,-30],[2,-32]],'#f6d69d',.4);
  // One arm rests lightly toward his shoulder, the other at her side.
  line([[-side*4,-31],[-side*6,-29],[-side*(8+lean*2),-29]],skin,1.5);line([[side*4,-31],[side*6,-20],[side*4,-15]],skin,1.5);
  poly([[-1.45,-35],[1.45,-35],[1.9,-31.5],[0,-30.7],[-1.9,-31.5]],skin);
  ctx.save();ctx.translate(0,-7);cfWomanFrontFace(blonde);ctx.restore();
  ctx.restore();ctx.restore();
  if(local>=1100)for(let i=0;i<6;i++){const age=(local-1100-i*230)/1800;if(age<0||age>1)continue;ctx.save();ctx.globalAlpha=Math.min(1,age*8)*(1-age*.8);cfCheekHeart(100+side*(size*.94*4.8+Math.sin(age*3+i)*age*8),headY+size*.94*7-age*44,4.2+i%3*.7);ctx.restore()}
 }
}

function cfFuture2088(h,t){
 cfGradient(0,0,200,h,'#070e26','#302147');
 // Stars, a ringed world, satellites and luminous aerial routes.
 for(let i=0;i<60;i++){const x=i*47%200,y=i*31%(h*.68);ctx.save();ctx.globalAlpha=.25+.4*(.5+.5*Math.sin(t/850+i));river18Circle(x,y,.2+i%3*.12,'#b4e8f4');ctx.restore()}
 cmGlow(164,h*.13,35,'#32487d');river18Circle(164,h*.13,12,'#567596');ctx.save();ctx.translate(164,h*.13);ctx.rotate(-.4);ctx.beginPath();ctx.ellipse(0,0,23,5,0,0,Math.PI*2);ctx.strokeStyle='#bba1dd';ctx.lineWidth=1.2;ctx.stroke();ctx.restore();
 for(let i=0;i<3;i++){const y=h*.18+i*16;ctx.save();ctx.globalAlpha=.12;line([[0,y],[200,y-22]],'#65e4ed',.5);ctx.restore()}
 const ground=h*.79;
 for(let layer=0;layer<2;layer++)for(let i=0;i<13;i++){const x=i*18-12+layer*7,bh=18+(i*29+layer*17)%65,w=12+i%3*3,base=ground+layer*12;cfGradient(x,base-bh,w,bh,layer?'#21364e':'#22283f','#10243b');line([[x,base],[x,base-bh],[x+w,base-bh]],layer?'#50b2bb':'#69517f',.45);for(let row=0;row<Math.floor(bh/6);row++)for(let col=0;col<2;col++)if((i+row+col)%3)rect(x+3+col*5,base-bh+5+row*6,1.3,2,i%2?'#5ad4e0':'#b68bd7');if(i%3===0){line([[x+w/2,base-bh],[x+w/2,base-bh-8]],'#7bd2dd',.6);river18Circle(x+w/2,base-bh-8,.8,'#e1b5ed')}}
 // A perspective light grid and futuristic garden towers.
 cfGradient(0,ground+12,200,h-ground-12,'#172a43','#0b1830');for(let i=-6;i<8;i++)line([[100+i*7,ground+12],[100+i*35,h]],'#368697',.35);for(let i=1;i<8;i++){const yy=ground+12+Math.pow(i/8,2)*(h-ground-12);line([[0,yy],[200,yy]],'#427d93',.4)}
 for(const x of [19,181]){line([[x,ground+5],[x,ground-35]],'#57bdc6',1.2);for(let j=0;j<3;j++){ctx.beginPath();ctx.ellipse(x,ground-10-j*12,8,2,0,0,Math.PI*2);ctx.strokeStyle='#8cdbb8';ctx.lineWidth=.8;ctx.stroke()}}
 const yearY=Math.max(50,h*.42);cmGlow(100,yearY+22,85,'#224c66');
 avLabel('62 AÑOS DESPUÉS…',100,yearY-18,'#d7eaf0',12);
 const segments={a:[[3,0],[21,0],[24,3],[21,6],[3,6],[0,3]],g:[[3,20],[21,20],[24,23],[21,26],[3,26],[0,23]],d:[[3,40],[21,40],[24,43],[21,46],[3,46],[0,43]],f:[[0,4],[3,7],[6,9],[6,18],[3,21],[0,18]],b:[[18,9],[21,7],[24,4],[24,18],[21,21],[18,18]],e:[[0,25],[3,28],[6,30],[6,37],[3,40],[0,37]],c:[[18,30],[21,28],[24,25],[24,37],[21,40],[18,37]]},digits={'2':'abged','0':'abcfed','8':'abcdefg'};
 for(const [i,digit] of [...'2088'].entries()){ctx.save();ctx.translate(32+i*36,yearY);ctx.transform(1,0,-.08,1,0,0);ctx.shadowColor='#65f0ee';ctx.shadowBlur=12;for(const key of digits[digit])poly(segments[key],'#a2fff1');ctx.shadowBlur=0;line([[4,2],[20,2]],'#f2fff8',.6);ctx.restore()}

 // Flying traffic stays above the year, with the time machine in the foreground.
 for(let i=0;i<3;i++){const x=((t*.022+i*71)%250)-25,y=h*.15+i*11;cfEllipse(x,y,5,1.4,'#84aebe');line([[x-12,y],[x-5,y]],'#72e0df',.6);river18Circle(x+4,y,.5,'#fff0c1')}
 cfTimeClock(100,h*.28,25,t);cfSparkles(t,h,12)
}

function cfCheekHeart(x,y,r){ctx.save();ctx.translate(x,y);ctx.scale(r,r);ctx.beginPath();ctx.moveTo(0,.9);ctx.bezierCurveTo(-.3,.5,-1.15,-.1,-1,-.65);ctx.bezierCurveTo(-.88,-1.2,-.25,-1.2,0,-.7);ctx.bezierCurveTo(.25,-1.2,.88,-1.2,1,-.65);ctx.bezierCurveTo(1.15,-.1,.3,.5,0,.9);ctx.fillStyle='#ed263c';ctx.fill();ctx.strokeStyle='#a8102c';ctx.lineWidth=.07;ctx.stroke();ctx.beginPath();ctx.moveTo(-.72,-.55);ctx.quadraticCurveTo(-.55,-.92,-.27,-.67);ctx.strokeStyle='#ffb6b9';ctx.lineWidth=.13;ctx.stroke();ctx.restore()}

function cfBedPilo(h,t,awake=false){
 const bed=h-108,x=72,y=bed+4,scale=1.55;
 // A resting head on the left pillow; the body remains under the duvet.
 cfEllipse(x,bed+17,19,8,'#f3ead4');line([[x-15,bed+19],[x-8,bed+23],[x+12,bed+22]],'#c5bca4',.5);
 poly([[x-8,bed+23],[x+8,bed+23],[x+18,bed+29],[x+19,bed+49],[x-18,bed+49],[x-18,bed+29]],'#b9c9c4');line([[x-8,bed+24],[x-4,bed+29],[x,bed+27],[x+4,bed+29],[x+8,bed+24]],'#617f7b',.8);line([[x,bed+28],[x,bed+46]],'#819f96',.6);for(const yy of [32,38,44])river18Circle(x+2,bed+yy,.55,'#f1e7ca');line([[x-14,bed+29],[x-12,bed+45]],'#8da9a0',.6);line([[x+14,bed+29],[x+12,bed+45]],'#8da9a0',.6);
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);cfLongHair();drawFace(4,0,people[4].skin,true,false,false,0);
 poly([[-6,3],[-5,0],[-2,-2],[2,-3],[6,-1],[7,2],[4,2],[2,.4],[-1,1],[-3,3]],'#3b2d26');poly([[-6,2],[-4.5,2.4],[-4.8,9],[-6.3,12],[-7,6]],'#3b2d26');poly([[4.6,2],[6.5,1.4],[6.7,7],[7.2,12],[5.3,14],[4.5,8]],'#3b2d26');line([[-5,1],[-2,-1],[1,-1.7],[4,-1]],'#806044',.5);
 if(!awake)for(const xx of [-2.4,2.7]){rect(xx-1.1,4.7,2.4,1.6,people[4].skin);line([[xx-1,5.4],[xx+1,5.4]],'#594031',.4)}ctx.restore();
 poly([[41,bed+46],[157,bed+46],[172,h-11],[27,h-11]],'#e3d3b7');line([[42,bed+46],[156,bed+46]],'#fff0d3',1.2);for(let i=0;i<6;i++)line([[48+i*18,bed+49],[44+i*21,h-13]],'#c2ad8b',.5);line([[58,bed+49],[64,bed+54],[64,h-15]],'#c5b08c',.7);rect(21,h-8,158,4,'#af8e53');
 if(!awake)for(let i=0;i<4;i++){const age=(t/3200+i*.25)%1;ctx.save();ctx.globalAlpha=(1-age)*.85;avLabel('Z',x+17+age*15+Math.sin(age*3)*2,bed+7-age*32,'#e6f4f3',3+age*3);ctx.restore()}
}

function cfWomanFrontFace(blonde){const hair=blonde?'#d8ae5d':'#372a29',skin=blonde?'#e7bb97':'#cc9b7c';
 ctx.beginPath();ctx.moveTo(-4,-30);ctx.bezierCurveTo(-9,-42,10,-44,7,-29);ctx.bezierCurveTo(8,-27,6,-24,5,-23);ctx.lineTo(4,-29);ctx.lineTo(-4,-29);ctx.lineTo(-5,-23);ctx.bezierCurveTo(-7,-25,-7,-28,-4,-30);ctx.fillStyle=hair;ctx.fill();
 cfEllipse(0,-32,4,5.4,skin);poly([[-4,-33],[-3,-38],[2,-39],[5,-35],[2,-36],[-1,-35]],hair);line([[-3,-37],[0,-38],[3,-37]],blonde?'#f1d184':'#795447',.7);line([[-4,-32],[-4.8,-27],[-5,-24]],hair,1.3);line([[4,-33],[5,-27],[5,-24]],hair,1.3);
 for(const xx of [-1.9,1.9]){line([[xx-.8,-33],[xx+.7,-33]],'#5a3b37',.4);rect(xx-.65,-32.3,1.4,.8,'#f9ead7');rect(xx,-32.3,.55,.75,blonde?'#416a70':'#456245');line([[xx-.4,-30],[xx+.5,-29.8]],'#d78982',.3)}line([[.3,-32],[.6,-30.8],[.1,-30.6]],'#a87361',.3);line([[-1,-28.9],[.1,-28.5],[1.3,-29]],'#a64b59',.5);river18Circle(4.1,-30, .65,'#efca7f');
}

function cfMansionGarden(h,t){
 cfGradient(0,0,200,h,'#76b6d2','#e8e4c4');const ground=h*.57,top=Math.max(26,ground-100),base=ground+4;
 river18Circle(169,28,12,'#fff0c1');for(let i=0;i<7;i++){const x=i*33-8;cfEllipse(x,ground-40,25,34,'#608568');cfEllipse(x+12,ground-30,20,25,'#4e745c')}
 // Symmetrical villa, limestone wings and a grand central portico.
 cfGradient(15,top+24,170,base-top-24,'#f0e2c6','#c7b89a');poly([[9,top+24],[29,top+10],[171,top+10],[191,top+24]],'#5a626b');line([[12,top+24],[188,top+24]],'#f6e8cd',2);
 rect(62,top+10,76,base-top-10,'#e4d3b1');poly([[57,top+12],[100,top-6],[143,top+12]],'#f2e5c7');poly([[69,top+8],[100,top-3],[131,top+8]],'#c4b38f');rect(61,top+12,78,4,'#f9edcf');
 for(const row of [0,1])for(const x of [24,45,75,111,145,166]){const y=top+30+row*28;cfGildedFrame(x,y,13,22);cfGradient(x+2,y+2,9,18,'#3b627b','#a5d5d0');line([[x+6.5,y+2],[x+6.5,y+20]],'#e4d6b8',.6);line([[x+2,y+11],[x+11,y+11]],'#e4d6b8',.6);rect(x-1,y+22,15,1.3,'#f5e6ca');if(row===0){line([[x-2,y+16],[x+15,y+16]],'#4b5051',.6);for(let j=0;j<6;j++)line([[x-2+j*3.4,y+16],[x-2+j*3.4,y+22]],'#4b5051',.4)}}
 cfGildedFrame(91,base-29,19,29);rect(94,base-26,13,26,'#344e53');line([[100.5,base-26],[100.5,base]],'#b69b67',.7);river18Circle(103,base-12,.6,'#edca76');
 for(const x of [66,85,113,132]){cfGradient(x,top+17,3.8,base-top-17,'#fbedd1','#c4b392');rect(x-1.5,top+17,7,2,'#f6e6c6');rect(x-1.5,base-3,7,3,'#a99673')}
 for(let i=0;i<3;i++)rect(59-i*3,base+i*2,83+i*6,2,'#d7c7a6');
 cfGradient(0,ground+10,200,h-ground-10,'#648d55','#355f47');poly([[131,ground+9],[200,ground+9],[200,h],[94,h]],'#d0c4ae');for(let i=0;i<8;i++)line([[130-i*4,ground+14+i*14],[200,ground+14+i*14]],'#b0a78f',.45);
 // The pool fills the foreground, framed by wide travertine coping.
 poly([[10,ground+29],[99,ground+29],[89,h-8],[-15,h-8]],'#ede3cb');poly([[14,ground+34],[94,ground+34],[83,h-14],[-9,h-14]],'#278fa8');cfGradient(15,ground+35,67,Math.max(1,h-ground-49),'#60c2ca','#207a9a');for(let i=0;i<24;i++){const y=ground+38+i*(h-ground-55)/24,x=3+(i*19)%63;line([[x,y],[x+8+Math.sin(t/700+i)*3,y]],i%2?'#9ae6dd':'#60c4cb',.65)}line([[18,ground+34],[14,ground+49]],'#ecf0dd',1.1);line([[25,ground+34],[21,ground+49]],'#ecf0dd',1.1);for(let i=0;i<3;i++)line([[16,ground+39+i*3],[23,ground+39+i*3]],'#ecf0dd',.7);
 // Low red coupe: sculpted bonnet, separate cabin, tyres and alloy wheels.
 const cy=ground+33;cfEllipse(165,cy+17,32,4,'#6f776b');poly([[131,cy+3],[138,cy-1],[149,cy-13],[169,cy-14],[182,cy-3],[193,cy+1],[196,cy+11],[191,cy+15],[134,cy+15],[129,cy+10]],'#ad2030');poly([[148,cy-11],[158,cy-12],[158,cy-2],[140,cy-2]],'#35576c');poly([[160,cy-12],[168,cy-12],[178,cy-3],[160,cy-2]],'#487082');line([[149,cy-9],[154,cy-10]],'#a1c9ce',.8);poly([[134,cy+2],[181,cy],[193,cy+4],[188,cy+8],[133,cy+8]],'#e84943');line([[137,cy+1],[180,cy-1],[191,cy+3]],'#ff9180',.7);line([[159,cy],[159,cy+11],[176,cy+11]],'#851c2b',.5);rect(163,cy+1,4,.65,'#efaa8a');poly([[181,cy+2],[191,cy+4],[190,cy+6],[182,cy+5]],'#fff0bf');rect(131,cy+5,3,2,'#e8c1a0');poly([[183,cy+10],[194,cy+9],[191,cy+12],[183,cy+12]],'#293a42');for(const x of [141,181]){cfEllipse(x,cy+13,5.8,6.1,'#20292e');cfEllipse(x,cy+13,3.5,3.8,'#aebfc2');for(let j=0;j<5;j++){const a=j*Math.PI*.4;line([[x,cy+13],[x+Math.cos(a)*3,cy+13+Math.sin(a)*3.3]],'#edf0df',.45)}river18Circle(x,cy+13,1,'#64757b')}
 // Poolside loungers, flowering borders and palms.
 for(const x of [19,57]){poly([[x,ground+16],[x+17,ground+16],[x+13,ground+23],[x-4,ground+23]],'#eee1c5');line([[x,ground+16],[x-1,ground+9],[x+11,ground+9],[x+17,ground+16]],'#d1bc98',1.2);line([[x-2,ground+23],[x-3,ground+26]],'#6c6653',.8)}
 for(const x of [5,194]){line([[x,ground+13],[x,ground-35]],'#826d4b',2);for(let j=0;j<7;j++){const a=j*Math.PI/3.5;line([[x,ground-33],[x+Math.cos(a)*18,ground-32+Math.sin(a)*10]],'#376848',2.4)}}
 for(let i=0;i<27;i++)cfFlower(132+i*2.6,h-9+(i%3)*2,['#edb6be','#f5e1b5','#d8bce6'][i%3],.65);cfSparkles(t,h,7)
}

function cfEndNotes(step=0){
 const texts=[
 'Entre el 10 y el 12 de julio de 2026, cinco amigos recorrieron el Camín a Cuadonga. Todos los personajes y lugares que aparecen en esta historia son reales, y los hechos de aquellos tres días sucedieron tal y como se cuentan.',
 'Los sucesos del año 2088 proceden de los archivos <strong>MA/CR-28, VI/TR-64, JO/PR-64, MI/ME-88 y PI/VI-88</strong> de la <em>Time Variance Authority</em>. Todos ellos quedaron registrados en la <strong>Sagrada Línea Temporal del Universo 616</strong>.'
 ];
 cfScene('endNotes',texts[step].replace(/<[^>]*>/g,''),()=>{},[['FIN',()=>step===0?cfEndNotes(1):cfRollingCredits()]],step,'cf-scene cf-end-notes');
 const paragraph=app.querySelector('.story-copy>p');if(paragraph)paragraph.innerHTML=texts[step];
}
function cfRollingCredits(){
 cfScene('rollingCredits','',()=>{},[],0,'cf-scene cf-rolling-credits');
 const roles=['Creación y dirección','Producción ejecutiva','Diseño del videojuego','Diseño de niveles','Diseño de misiones y puzles','Guion y narrativa','Diálogos','Diseño de personajes','Dirección artística','Arte de escenarios','Ilustración y pixel art','Animación de personajes','Cinemáticas','Programación del juego','Programación de físicas y controles','Diseño de interfaz','Experiencia de usuario y accesibilidad','Diseño de sonido','Dirección musical','Integración de audio','Efectos visuales e iluminación','Pruebas y control de calidad','Corrección de errores','Optimización y compatibilidad','Localización y revisión de textos','Publicación y distribución','Comunicación y promoción'];
 app.querySelector('.story-scene').insertAdjacentHTML('afterbegin','<div class="cf-credit-window" aria-label="Créditos del videojuego"><div class="cf-credit-roll"><h1>CAMÍN</h1>'+roles.map(role=>'<section><p>'+role+'</p><strong>Manuel J. Mariño</strong></section>').join('')+'<h2>GRACIAS POR JUGAR</h2><p>¡Nos vemos en el Camín!</p></div></div>');
 const roll=app.querySelector('.cf-credit-roll');
 const finish=()=>{
  if(screen==='special'&&cuadonga9.part==='rollingCredits'&&app.querySelector('.cf-credit-roll')===roll)cfJanoPostCredits();
 };
 roll.addEventListener('animationend',event=>{
  if(event.animationName==='cf-credits-rise'&&event.target===roll)finish();
 });
 // When reduced motion disables the animation, keep the full credit duration
 // and still enter Jano's scene automatically, with no skip control.
 sceneCue={delay:still.matches?115000:116000,action:finish};
}

// Jano breaks the fourth wall after the last credit. No new quest or save requirement.
const cfJanoPostLines=[
 '¡Que ya se acabó! ¿Qué esperas que salga ahora?',
 '¿Una monja con traje de cuero?',
 '¡Vete a emparejar calcetines!',
 '¿Qué pasa? ¿No tienes casa?',
 'Esto no es una película de Marvel. No hay escena poscréditos.',
 '¿Esperabas que saliera Samuel L. Jackson?',
 'Mira que tienes tiempo libre, rapaz.',
 '¿No tendrás una lavadora que poner?',
 'Podías haber hecho el Camín de verdad en todo este tiempo.',
 '¿Estás esperando que te dé otro trozo de la llave?',
 '¡Vete a tomar una sidra y déjame en paz!',
 '¡Que no hay final secreto, pesado!',
 '¿Quieres desbloquear un logro? Pues toma: «Pesado profesional».',
 '¡Hasta el cuervo tiene cosas más importantes que hacer!',
 '¡Vas a gastar el botón de CONTINUAR! ¿Quién lo va a pagar?',
 '¡Meca, si hasta Pilo se habría marchado ya!',
 '¿Quieres que te haga un mapa para encontrar la salida?',
 '¡Como sigas así, te cobro el alquiler de la pantalla!',
 'Como vuelvas a pulsar, te mando otra vez a Piedras Blancas.',
 'Bueno, tú lo has querido…'
];
function cfDrawJanoPostCredits(t,step){
 const anger=(step+1)/cfJanoPostLines.length,h=cfArtHeight;
 const top=180-h;
 cfGradient(0,top,200,h,anger>.68?'#40292e':'#192e3c',anger>.68?'#241e29':'#29434b');
 // Tighten the portrait and gestures as Jano runs out of patience.
 const scale=Math.min(5.2+anger*1.2,(h-20)/35,6.45);
 const y=top+(h-35*scale)/2+3.1*scale;
 const shake=still.matches||anger<.75?0:Math.sin(t/45)*anger*.55;
 const gesture=still.matches?0:Math.sin(t/180)*.8;
 ctx.save();ctx.translate(100+shake,y);ctx.scale(scale,scale);
 const hands=step<4?{[-1]:[-5.7,26],1:[9,17+gesture]}:step<10?{[-1]:[-5,24],1:[10,13+gesture]}:step<15?{[-1]:[-9,15-gesture],1:[9,15+gesture]}:{[-1]:[-7,21],1:[7,-.5+gesture]};
 drawPortraitBody(-1,t,{noLegs:true,hands},'#293646',anger>.7?'#d18a70':'#c89173');
 drawJanoHead(t,anger);
 avLabel('BATELA',0,17,'#f7eee0',3);
 line([[0,18.9],[0,23.3]],'#ece7d9',.68);
 line([[-1.7,20],[1.7,20]],'#ece7d9',.55);
 line([[-2.3,21.7],[-1.3,23],[0,23.4],[1.5,22.9],[2.3,21.7]],'#ece7d9',.65);
 ctx.restore();
}
function cfJanoPostCredits(step=0){
 step=Math.max(0,Math.min(cfJanoPostLines.length-1,Number.isInteger(step)?step:0));
 cfScene('janoPostCredits',cfJanoPostLines[step],t=>cfDrawJanoPostCredits(t,step),[['CONTINUAR',()=>step===cfJanoPostLines.length-1?cover():cfJanoPostCredits(step+1)]],step,'cf-scene cf-jano-post');
 const heading=app.querySelector('.story-copy h2');heading.textContent='Jano';heading.hidden=false;
 app.querySelector('.story-copy>p').className='speech';
}
