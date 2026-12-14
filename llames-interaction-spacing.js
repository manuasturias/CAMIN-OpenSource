// Reversible Llames-only trial. Remove this script tag to restore original movement.
const llamesSpacingEnabled=true;
function llamesInteractionStandPoint(spot,spots,playerX){
 const human=spot.kind==='human',gap=human?14:0;
 const y=Math.max(140,Math.min(170,spot.y+(human?2:0)));
 const candidates=[-1,1].map(side=>({x:Math.max(12,Math.min(188,spot.x+side*gap)),y}));
 for(const p of candidates){
  p.score=Math.abs(p.x-playerX)*.12;
  if(Math.abs(p.x-spot.x)<gap-3)p.score+=100;
  for(const other of spots){if(other.id===spot.id)continue;
   const dx=Math.abs(p.x-other.x),dy=p.y-other.y;
   if(dx<17&&dy>-18&&dy<35)p.score+=(17-dx)*5;
  }
 }
 return candidates.sort((a,b)=>a.score-b.score)[0];
}
const llamesSpacingOriginalTap=llamesTap;
llamesTap=function(event){
 if(llamesChoices||llamesTarget?.crossing)return;
 llamesSpacingOriginalTap(event);
 if(!llamesSpacingEnabled||llames.hideMode||!llamesTarget||llamesTarget.crossing||!llamesSelected)return;
 const spots=llamesSpots(),spot=spots.find(s=>s.id===llamesSelected);if(!spot)return;
 const p=llamesInteractionStandPoint(spot,spots,llames.x);
 llamesTarget.x=llamesMapZone()*200+p.x;llamesTarget.y=p.y;
 refreshLlames();
};
const llamesSpacingOriginalActions=updateLlamesActions;
updateLlamesActions=function(){
 if(!llamesSpacingEnabled||llames.hideMode)return llamesSpacingOriginalActions();
 const spot=!llamesTarget&&!llamesChoices?llamesSpots().find(s=>s.id===llamesSelected&&Math.hypot(s.x-llames.x,s.y-llames.y)<65):null;
 if(spot&&Math.abs(spot.x-llames.x)>1)llames.dir=Math.sign(spot.x-llames.x);
 actionPanel(spot,spot?.kind,interactLlames);
};
