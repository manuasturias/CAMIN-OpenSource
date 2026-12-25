// Shared close interaction destinations. Only user-selected map interactions use this.
function interactionStandPoint(spot,spots,playerX,minX,maxX,minY,maxY){
 const human=spot.kind==='human'||spot.kind==='animal',gap=human?14:0;
 const y=Math.max(minY,Math.min(maxY,spot.y+(human?2:0)));
 const points=[-1,1].map(side=>({x:Math.max(minX,Math.min(maxX,spot.x+side*gap)),y}));
 for(const p of points){p.score=Math.abs(p.x-playerX)*.12;
  if(Math.abs(p.x-spot.x)<gap-2)p.score+=100;
  for(const other of spots){if(other===spot||(other.id??other.key)===(spot.id??spot.key))continue;
   const dx=Math.abs(p.x-other.x),dy=p.y-other.y;
   if(dx<16&&dy>-18&&dy<32)p.score+=(16-dx)*5;
  }
 }
 return points.sort((a,b)=>a.score-b.score)[0];
}

// Allow close interactions even when a small sprite was missed by a touch.
function nearbyMapSpot(spots,x,y,reach=23){
 return spots.map(spot=>({spot,d:Math.hypot(spot.x-x,spot.y-y)}))
  .filter(item=>item.d<reach).sort((a,b)=>a.d-b.d)[0]?.spot??null;
}
