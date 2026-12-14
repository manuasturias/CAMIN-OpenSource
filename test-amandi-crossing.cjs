const fs=require('fs'),vm=require('vm'),assert=require('assert');
const env={console,Math,scenarios:{},staffHikers:[2,1,3,0,4],density:4,still:{matches:false},lastFootstep:0,playEffect(){},figure(){},ctx:{canvas:{height:720,getBoundingClientRect:()=>({width:200,height:180}),setAttribute(){}},setTransform(){},save(){},restore(){},translate(){},scale(){},beginPath(){},rect(){},clip(){}},app:{querySelector:()=>({setAttribute(){}})}};
vm.createContext(env);vm.runInContext(fs.readFileSync('./amandi.js','utf8'),env);
vm.runInContext(`
 sayAmandi=refreshAmandi=drawAmandiZone=drawAmandiWorldBackdrop=drawAmandiHiker=()=>{};
 amandiJoseWalk=amandiDeparted=amandiTarget=amandiChoices=amandiCrossing=null;
 updateAmandiAction=()=>{};
 for(const [zone,x,dir] of [[3,184,1],[4,16,-1],[2,100,1]]){
  amandi={zone,x,y:162,phase:3,facing:dir};setAmandiFollowers();
  const lead=zone*200+x;
  if(amandiFollowers.some((f,i)=>Math.abs(lead-f.x)!==(i+1)*42))throw Error('party spacing');
  moveAmandiZone(dir);let previous=amandiCamera;
  for(let i=0;i<180;i++){
   tickAmandi(i*16,16);
   if(dir*(amandiCamera-previous)<-.001||Math.abs(amandiCamera-previous)>4)throw Error('camera discontinuity');
   previous=amandiCamera;
   if(i===18){
    const world=amandi.zone*200+amandi.x;
    amandiSetDestination(world,amandi.y);tickAmandi(320,16);
    const stop=amandi.zone*200+amandi.x;
    for(let j=0;j<20;j++)tickAmandi(340+j*16,16);
    if(Math.abs(amandi.zone*200+amandi.x-stop)>.01||amandiCrossing)throw Error('Cannot stop between zones');
    moveAmandiZone(dir);previous=amandiCamera;
   }
  }
  if(amandiCrossing!==null)throw Error('Scripted crossing survived');
 }
 // A stationary position precisely on the bar/bridge boundary is valid and saveable.
 amandi={zone:4,x:0,y:162,phase:3,facing:1};setAmandiFollowers();amandiTarget=null;
 tickAmandi(5000,16);if(amandi.zone!==4||amandi.x!==0)throw Error('Boundary forced movement');
 console.log('PASS: continuous camera, interruptible movement at boundaries and two-body party spacing.');
`,env);

vm.runInContext(`
 for(const a of [{x:96,y:158},{x:56,y:118},{x:143,y:120},{x:181,y:160}]){
  for(const b of [{x:56,y:132},{x:85,y:153},{x:143,y:139},{x:181,y:150},{x:101,y:112},{x:8,y:162},{x:192,y:162}]){
   const start=amandiSafePoint(a.x,a.y),route=amandiTerraceRoute(start,b);let previous=start;
   if(!route.length)throw Error('Missing terrace route');
   for(const next of route){if(!amandiClearSegment(previous,next))throw Error('Route crosses a table');previous=next;}
   const end=amandiSafePoint(b.x,b.y);if(Math.hypot(previous.x-end.x,previous.y-end.y)>.01)throw Error('Unreachable terrace interaction');
  }
 }
 console.log('PASS: terrace routes avoid both tables and reach every interaction and exit.');
`,env);
