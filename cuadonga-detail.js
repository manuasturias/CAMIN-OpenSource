// Cuadonga: limestone cliffs, the dry waterfall, the spring and visiting families.
function c9Cliff(variant=0){
 const top=Math.min(0,180-c9ViewHeight),base=variant===2?'#74766a':'#85847a';rect(0,top,200,148-top,base);
 for(let row=Math.floor(top/23);row<7;row++)for(let col=-1;col<7;col++){
  const n=((row*17+col*31+variant*13)%97+97)%97,x=col*36+(row%2)*13+(n%13-6),y=row*23+(n%7-3);
  poly([[x,y],[x+22,y-7],[x+42,y+2],[x+34,y+19],[x+11,y+25],[x-3,y+12]],['#95968a','#777d73','#a0a094','#666f66','#898e7f'][n%5]);
  line([[x+2,y+5],[x+21,y-2],[x+34,y+3]],'#bbb9a5',.7);line([[x+5,y+21],[x+25,y+15],[x+33,y+5]],'#4e5b54',.65);
  for(let k=0;k<2+n%3;k++)line([[x+8+k*4,y+3],[x+3+k*5,y+15]],n%3?'#a6a99b':'#6a786a',.35);
 }
 for(let i=0;i<36;i++){const x=Math.max(4,Math.min(186,i*43%200)),y=top+((i*61)%(148-top));if(i%3!==1){poly([[x,y],[x+7,y-3],[x+13,y+4],[x+8,y+8]],'#536b4c');for(let j=0;j<3;j++)line([[x+j*3,y],[x+j*3+2,y+4]],'#788465',.7)}}
}
function c9Rock(t){c9Cliff(0)}
function c9Railing(x1,x2,y){line([[x1,y],[x2,y]],'#343e3b',1.8);line([[x1,y+13],[x2,y+13]],'#424b43',1);for(let x=x1;x<x2;x+=3)line([[x,y],[x,y+13]],'#3a463f',.75)}
function c9DryFalls(t){
 c9Cliff(1);const top=Math.min(0,180-c9ViewHeight),ledge=top+(130-top)*.43;
 // A deep, sheltered recess with the chapel on the upper left.
 poly([[12,ledge-4],[18,top+37],[48,top+12],[113,top+9],[160,top+31],[170,ledge-16],[152,ledge+10],[62,ledge+13]],'#424b45');
 poly([[25,ledge-4],[36,top+39],[82,top+24],[132,top+31],[153,ledge-17],[134,ledge+4]],'#343c38');
 for(let i=0;i<14;i++){const x=28+i*9;line([[x,top+34+i%3*9],[x+13,ledge-19],[x-2,ledge-2]],'#61695c',.8)}
 c9Stone(35,ledge-47,49,45,'#c7b18b');poly([[32,ledge-47],[42,ledge-54],[88,ledge-44],[84,ledge-41]],'#8f8d77');
 for(let x=36;x<85;x+=4)line([[x,ledge-48],[x+1,ledge-45]],'#d2c2a0',.6);
 for(const x of [47,66]){ctx.beginPath();ctx.arc(x,ledge-27,3,Math.PI,0);ctx.lineTo(x+3,ledge-15);ctx.lineTo(x-3,ledge-15);ctx.fillStyle='#484a3b';ctx.fill();line([[x-3,ledge-27],[x-3,ledge-15]],'#ead9b5',.7)}
 c9Stone(73,ledge-62,5,16,'#bfa984');rect(74,ledge-59,2,6,'#424b40');line([[76,ledge-64],[76,ledge-68]],'#bba77d',.8);line([[74,ledge-66],[78,ledge-66]],'#bba77d',.8);
 poly([[34,ledge+1],[90,ledge+3],[115,ledge+8],[164,ledge-3],[168,ledge+5],[111,ledge+16],[33,ledge+8]],'#b4a58c');c9Railing(83,111,ledge-12);c9Railing(111,165,ledge-8);
 // The waterfall channel is dry: pale worn limestone and a dark fissure, no stream or pool.
 poly([[92,ledge+14],[117,ledge+13],[128,ledge+48],[113,106],[132,143],[92,146],[100,99],[89,ledge+54]],'#9d9f8c');
 poly([[101,ledge+21],[108,ledge+26],[109,87],[104,114],[115,142],[104,139],[99,110]],'#737c69');
 for(let i=0;i<11;i++){const y=ledge+22+i*(120-ledge)/11;line([[96+i%3*3,y],[112+i%2*4,y-4],[119,y+5]],i%2?'#727e6a':'#c1bba4',.8)}
 poly([[20,137],[28,114],[42,97],[51,106],[48,132],[66,144]],'#303e38');
 const steps=32,dy=(139-ledge)/steps;for(let i=0;i<steps;i++){const yy=139-i*dy,xx=159-i*.35;poly([[xx,yy],[190,yy-3],[190,yy+dy*.8],[xx,yy+dy*.8]],i%2?'#afa58b':'#969982');line([[xx,yy],[190,yy-3]],'#d5c8ac',.7)}
 line([[191,142],[186,ledge-7]],'#37473d',1.2);for(let i=0;i<steps;i+=2){const yy=139-i*dy;line([[186,yy-3],[186,yy-13]],'#3b493d',.7)}
 for(let i=0;i<34;i++){const x=Math.max(8,Math.min(192,i%2?i*13%70:142+i*17%58)),y=70+i*11%77;poly([[x,y],[x-5,y+2],[x-8,y+8],[x+6,y+7],[x+7,y]],i%3?'#4c654b':'#64795a');line([[x,y],[x-2,y+7]],'#8c9970',.5)}
}
function c9Fountain(t){
 c9Cliff(2);
 // Roots and ivy hang down the right rock wall; there is no waterfall beside the source.
 const top=Math.min(0,180-c9ViewHeight);for(let i=0;i<12;i++){const x=151+i*4;line([[x,top],[x-3,36+i*4],[x+2,91+i%3*13]],i%2?'#555c45':'#a2a083',1.1);for(let k=0;k<7;k++){const y=top+20+k*27+i%3*9;poly([[x,y],[x-5,y+2],[x-3,y+6],[x+2,y+3]],k%2?'#63845a':'#78936c')}}
 poly([[147,25],[177,36],[187,86],[174,124],[145,116]],'#435645');
 for(let i=0;i<34;i++){const x=Math.min(192,140+i*13%59),y=39+i*23%100;poly([[x,y],[x-4,y+2],[x-1,y+5],[x+5,y+1]],i%3?'#65855c':'#82966a')}
 ctx.save();ctx.translate(0,148);ctx.scale(1,1.7);ctx.translate(0,-148);
 // A curved landing and broad steps on the left, as in the reference.
 ctx.beginPath();ctx.ellipse(102,131,64,19,0,0,Math.PI*2);ctx.fillStyle='#817e69';ctx.fill();
 for(let i=0;i<5;i++){const y=137+i*3;poly([[39-i*7,y],[105,y],[105,y+3],[31-i*7,y+3]],i%2?'#9b9680':'#b0a78e');line([[34-i*7,y+3],[104,y+3]],'#cec1a3',.65)}
 poly([[65,98],[110,98],[115,128],[63,128]],'#777b64');poly([[63,99],[88,91],[113,99],[88,106]],'#a59d7d');
 line([[89,73],[89,93]],'#b0a27a',1.8);line([[81,80],[97,80]],'#b0a27a',1.8);line([[89,75],[89,88]],'#ded0a0',.7);
 for(let i=0;i<7;i++){const x=73+i*5.5,y=108+Math.abs(i-3)*.65;river18Circle(x,y,2.1,'#a39661');river18Circle(x,y,1.3,'#454e3c');rect(x-.6,y,1.4,2,'#827b53');if(i===0){line([[x,y+1],[x-1.6,126]],'#b7d6c6',.8);river18Circle(x-1.6,126,.6+Math.sin(t/160)*.15,'#e1e4ce')}}
 for(let i=0;i<11;i++)line([[66+i*4,116],[68+i*4,125]],i%2?'#626e53':'#8c8d70',.4);
 // The front parapet curves around the right, leaving the drinking position accessible on the left.
 ctx.save();ctx.beginPath();ctx.moveTo(108,105);ctx.bezierCurveTo(190,105,193,142,108,151);ctx.lineTo(108,138);ctx.bezierCurveTo(169,135,174,116,108,117);ctx.closePath();ctx.fillStyle='#a5a58d';ctx.fill();ctx.clip();
 for(let row=0;row<8;row++)for(let col=0;col<8;col++){const x=104+col*11+(row%2)*5,y=108+row*6;rect(x,y,9,4,['#b7b59d','#969d84','#c2bea4'][((col*3+row)%3)]);line([[x,y+5],[x+10,y+5]],'#737e69',.55)}ctx.restore();
 ctx.beginPath();ctx.moveTo(108,105);ctx.bezierCurveTo(190,105,193,142,108,151);ctx.strokeStyle='#c9c4a8';ctx.lineWidth=2;ctx.stroke();ctx.restore();
}
function c9Bench(x,y){ctx.save();ctx.translate(x,y);for(const xx of [-18,18]){line([[xx,-15],[xx,-1]],'#3f4c46',2);line([[xx,-2],[xx+2,0]],'#3f4c46',1.7)}for(const yy of [-25,-21,-17]){rect(-25,yy,50,2.5,'#8a7254');line([[-25,yy], [25,yy]],'#b29a6e',.4)}poly([[-26,-14],[24,-14],[27,-11],[-25,-11]],'#a38a61');rect(-25,-11,52,2,'#695d48');for(const side of [-1,1])line([[side*22,-20],[side*25,-15],[side*25,-10]],'#46524a',1.5);ctx.restore()}
function c9SeatedVitor(x,y,t){
 ctx.save();ctx.translate(x,y);ctx.save();ctx.translate(0,-13);ctx.scale(1,.87);ctx.translate(0,13);ctx.beginPath();ctx.rect(-15,-50,30,37);ctx.clip();figure(3,0,-2,.8,1,false,0,{plain:true,noPack:true,smoothPosition:true,hands:{1:[6,-17],'-1':[-6,-17]},elbows:{1:[11,-23],'-1':[-11,-23]}},true);ctx.restore();
 // Thighs rest on the seat, knees bend forward and both madreñas meet the paving.
 for(const side of [-1,1]){const xx=side*5;line([[xx,-14],[side*10,-10],[side*10,-3]],'#293a32',5.5);line([[xx,-14],[side*10,-10],[side*10,-3]],'#68745b',4);line([[side*10,-9],[side*10,-3]],'#94a080',.55);rect(side*10-4,-3,9,3,'#ad7e46');rect(side*10-4,-3,7,1,'#e0ad68');rect(side*10-4,0,2,1.6,'#624f36');rect(side*10+2,0,2,1.6,'#624f36')}
 ctx.restore();
}
function c9YoungWoman(x,y,t,drinking=false){
 ctx.save();ctx.translate(x,y);const skin='#dfb08e',ink='#333c3e',hair='#6e4836',highlight='#ad784b';
 for(const side of [-1,1]){line([[side*2.7,-14],[side*3.1,-3]],'#435f70',3.3);line([[side*2.7,-12],[side*3.1,-4]],'#7993a1',.5);rect(side*3.1-1.6,-2,4.2,2,'#e0d7b8')}
 const hx=drinking?-6:0,hy=drinking?-31:-36;
 poly([[hx-4,hy-8],[hx+3,hy-8],[hx+6,hy-3],[hx+6,hy+15],[hx-6,hy+15],[hx-7,hy-2]],hair);
 poly([[-4,-27],[3,-27],[6,-15],[3,-12],[-4,-12],[-6,-16]],'#668f87');poly([[-4,-26],[-1,-23],[2,-26],[4,-23],[5,-16],[-4,-16]],'#8bb0a0');
 line([[hx,hy+7],[hx,hy+10]],skin,3);poly([[hx-4,hy-3],[hx+3,hy-3],[hx+4,hy+3],[hx+1,hy+7],[hx-2,hy+7],[hx-4,hy+3]],skin);
 poly([[hx-5,hy-3],[hx-3,hy-7],[hx+3,hy-6],[hx+5,hy-2],[hx+1,hy-4],[hx-3,hy-1]],hair);line([[hx-4,hy-5],[hx-1,hy-6],[hx+3,hy-4]],highlight,.8);
 for(const side of [-1,1]){const ex=hx+side*2;line([[ex-1.2,hy+.2],[ex+1,hy]],ink,.55);rect(ex-.65,hy+.2,1.4,1.1,'#eee8cd');rect(ex-.2,hy+.2,.65,.95,'#3b835b');line([[ex-1,hy-1.2],[ex+1,hy-1.3]],'#71513e',.45)}
 line([[hx,hy+1],[hx-.5,hy+3],[hx+.4,hy+3]],'#b88466',.45);line([[hx-1.2,hy+4.8],[hx+1.4,hy+4.6]],'#a66a69',.6);rect(hx-3.6,hy+3.1,1.3,.55,'#dd9b89');
 if(drinking){line([[-4,-25],[-10,-19],[-11,-27]],ink,2.5);line([[-4,-25],[-10,-19],[-11,-27]],skin,1.7);line([[4,-25],[9,-19],[4,-16]],ink,2.5);line([[4,-25],[9,-19],[4,-16]],skin,1.7);river18Circle(-10,-27,1.2,skin)}else{line([[-4,-25],[-7,-18],[-3,-15]],skin,2);line([[4,-25],[7,-18],[4,-14]],skin,2)}
 for(const side of [-1,1]){river18Circle(hx+side*4,hy+3,.6,'#d7bc79')}
 ctx.restore();
}
function c9TouristProfile(i){return {skin:['#ddb99a','#986a4e','#efd2a5','#624638','#c7946f','#bc8a61'][i%6],shirt:['#b27567','#6a92a4','#839a66','#d0b468','#8a78a2','#dfd7b6','#547e76','#9b6a7e'][i%8],pants:['#455c68','#6b7058','#7d685c','#777c84'][Math.floor(i/3)%4],hair:['#343b3c','#71523d','#c3a366','#c1bba4','#58463c'][Math.floor(i/2)%5],woman:i%3===1,child:i%4===3,scale:i%4===3?.58:[.88,1.04,.96,1.1][i%4],hat:i%7===0,glasses:i%5===0}}
function c9TouristSpots(){const out=[];for(const [zi,z] of [-1,2,6,7,8].entries())for(let j=0;j<8;j++){const i=zi*8+j,child=j%4===3;out.push({id:'tourist'+i,name:child?'Niño turista':j%4===0?'Turista con cámara':'Turista',kind:'human',x:z*200+[22,52,71,87,121,147,167,184][j],y:[154,150,151,154,164,159,160,163][j],visitor:i,height:43*c9TouristProfile(i).scale,pose:j%4===0?'photo':child?'wave':'pose',dir:j%4===0?1:-1})}return out}
function c9Tourist(x,y,i,t,pose='photo',dir=1){
 const p=c9TouristProfile(i),skin=p.skin;ctx.save();ctx.translate(x,y);ctx.scale(p.scale*dir,p.scale);
 const lean=p.woman?1:0;for(const side of [-1,1]){rect(side*2.5-1.5,-13,3,12,p.pants);rect(side*2.5-2,-1,4.5,1.8,'#3a4242')}
 poly([[-5,-28],[4,-28],[6,-14],[-6,-14]],p.shirt);line([[-4,-25],[-4,-16]],'#ffffff35',.7);
 if(p.woman)poly([[-5,-37],[-5,-28],[-7,-23],[6,-23],[5,-37]],p.hair);
 rect(-4,-38,8,10,skin);poly([[-4,-38],[-3,-41],[3,-41],[5,-37],[1,-38],[-2,-36]],p.hair);if(p.hat){rect(-5,-41,10,3,p.shirt);rect(-6,-38,13,1.5,'#d1c5a1')}
 for(const ex of [-2,2]){rect(ex-.3,-34.5,.9,1.2,'#293c3d');line([[ex-1,-36],[ex+1,-36]],p.hair,.45)}line([[-.5,-33],[-1,-31],[.6,-31]],'#916c52',.4);line([[-1,-29.5],[1.6,-29.5]],'#8a5e54',.5);
 if(p.glasses)for(const ex of [-2,2]){ctx.strokeStyle='#4b5553';ctx.lineWidth=.5;ctx.strokeRect(ex-1.5,-35,3,2.5)}
 if(pose==='photo'){line([[-5,-25],[-6,-29],[1,-32]],skin,2.2);line([[4,-25],[7,-28],[5,-32]],skin,2.2);rect(0,-35,8,5,'#35424a');river18Circle(4,-32.5,1.7,'#8cabb1');rect(1,-36,2,1,'#25323a');if((t+i*417)%4100<100)river18Circle(8,-34,1.8,'#f9edc9')}
 else if(pose==='wave'){line([[-5,-25],[-8,-31],[-6,-39+Math.sin(t/350+i)]],skin,2);line([[4,-25],[7,-19],[5,-16]],skin,2)}
 else{line([[-5,-25],[-8,-19],[-4,-16]],skin,2.2);line([[4,-25],[7,-20],[5,-16]],skin,2.2)}ctx.restore();
}
function c9Visitor(x,y,index,t,woman=false){if(woman)c9YoungWoman(x,y,t);else c9Tourist(x,y,index,t)}
const c9DetailedSpots=c9Spots;c9Spots=function(t){const out=c9DetailedSpots(t).filter(p=>!p.id.startsWith('tourist'));if(!cuadonga9.inside)out.push(...c9TouristSpots());return out};
// Sample the trail by distance, not by frame number, so spacing stays steady at every frame rate.
function c9TrailSample(distance){const s=cuadonga9,trail=[{x:c9PlayerX(),y:s.y},...s.history];let length=0;for(let i=1;i<trail.length;i++){const a=trail[i-1],b=trail[i],d=Math.hypot(b.x-a.x,b.y-a.y);if(d&&length+d>=distance){const f=(distance-length)/d;return{x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f,dir:Math.sign(a.x-b.x)||s.dir}}length+=d}const end=trail.at(-1);return{x:end.x-s.dir*(distance-length),y:end.y,dir:s.dir}}
// Static limestone is cached at canvas resolution; only people and props animate every frame.
let c9CliffCache=new Map(),c9CliffCacheHeight=0;
function c9DrawZoneCached(z,t){if(z<3||z>5)return c9Zone(z,t);const height=Math.ceil(c9ViewHeight*density)/density;if(height!==c9CliffCacheHeight){c9CliffCache.clear();c9CliffCacheHeight=height}let tile=c9CliffCache.get(z);if(!tile){tile=document.createElement('canvas');tile.width=200*density;tile.height=height*density;const before=ctx;try{ctx=tile.getContext('2d');ctx.setTransform(density,0,0,density,0,(height-180)*density);c9Zone(z,0)}finally{ctx=before}c9CliffCache.set(z,tile)}ctx.drawImage(tile,0,180-height,200,height)}
