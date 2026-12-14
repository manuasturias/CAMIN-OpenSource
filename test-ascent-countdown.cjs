const fs=require('fs'),vm=require('vm'),assert=require('assert');
const source=fs.readFileSync('./ascent.js','utf8');
const number={textContent:''},countdown={firstElementChild:number},buttons=[{},{}];
let now=0,ticks=0;
const env={ascent:{start:3500,ui:{buttons}},app:{querySelector:()=>countdown},screen:'ascent',gameNow:()=>now,tickAscent(){ticks++}};vm.createContext(env);
const prefix=source.slice(source.indexOf('function tickAscent(now){'),source.indexOf(' for(let i=0;i<2;i++){',source.indexOf('function tickAscent(now){')));
vm.runInContext(prefix+'return elapsed;}',env);
for(const [time,label] of [[0,'3'],[1000,'2'],[2000,'1'],[3000,'¡YA!']]){assert.equal(env.tickAscent(time),0);assert.equal(number.textContent,label);assert.equal(countdown.hidden,false);assert(buttons.every(b=>b.disabled))}
assert.equal(env.tickAscent(3500),0);assert.equal(countdown.hidden,true);assert(buttons.every(b=>!b.disabled));assert.equal(env.tickAscent(4500),1000);
vm.runInContext(source.slice(source.indexOf('function feedAscent('),source.indexOf('function loseAscentLife(')),env);
now=2000;env.feedAscent(0);assert.equal(ticks,0);
console.log('PASS: 3, 2, 1, YA; time frozen and input ignored until start; controls unlock afterward');
