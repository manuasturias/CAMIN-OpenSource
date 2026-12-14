const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const calls=[],faces=[],queue=[];
const noop=()=>{};
const env=vm.createContext({
 scenarios:{},people:Array.from({length:5},()=>({})),ctx:new Proxy({},{get:()=>noop}),
 mountains:noop,tree:noop,poly:noop,rect:noop,seed:()=>0,line:noop,avLabel:noop,
 drawPortraitBody:noop,drawFace:id=>faces.push(id),drawJanoHead:noop,gameNow:()=>1000,
 document:{createElement:()=>({})},app:{querySelector:()=>({append:noop})},
 specialScene(title,text,draw,buttons){draw(0);calls.push(buttons[0][1])}
});
for(const name of ['brecena-art','brecena'])vm.runInContext(fs.readFileSync('./'+name+'.js','utf8'),env,{filename:name+'.js'});
vm.runInContext('mountBrecena=()=>{};showBrecenaWelcome()',env);
calls.shift()();calls.shift()();calls.shift()();
assert.deepEqual(faces,[4,4,3]);
assert.equal(vm.runInContext('brecena.zone',env),6);
// A rendering exception must propagate for diagnosis without killing movement.
const html=fs.readFileSync('./index.html','utf8');
const start=html.indexOf('function loop(frameTime)');
vm.runInContext(html.slice(start,html.indexOf('</script>',start)),env);
Object.assign(env,{screen:'special',sceneStart:0,last:0,lastArt:0,still:{matches:false},
 sceneCue:null,sceneDraw(){throw Error('failed portrait')},updateGameAmbience:noop,
 requestAnimationFrame:cb=>queue.push(cb),lastFootstep:0,playEffect:noop});
assert.throws(()=>env.loop(1000),/failed portrait/);
assert.equal(queue.length,1);
vm.runInContext('screen="brecena";brecenaSay=()=>{};drawBrecena=()=>{};brecenaCamera=1200;brecenaGo(1)',env);
env.gameNow=t=>t;
for(let t=1050;t<2700;t+=50){
 queue.shift()(t);
 assert.equal(queue.length,1);
}
assert.equal(vm.runInContext('brecena.zone===7&&!brecenaTarget',env),true);
console.log('PASS: fresh Breceña portraits, frame recovery and walk to terrace');
