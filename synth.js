// Sintetizador sin dependencias de Web Audio. También funciona en el hilo del juego si el navegador bloquea los workers.
function synthCamin(id,score){
 const {beat,scale,roots,melody,style}=score,bar=melody[0].length,rate=22050;
 const data=new Float32Array(Math.round(beat*bar*melody.length*rate));
 const soft=['mist','harp'].includes(style),fast=style==='race';
 const width=style==='clock'?.18:style==='funk'?.26:style==='folk'?.38:.5;
 const pulse=soft?.23:fast?.74:.56;
 const gain=soft?.093:style==='clock'?.081:.087;
 let seed=17;
 function tone(at,midi,len,volume,voice){
  const hz=440*2**((midi-69)/12),start=Math.round(at*beat*rate),duration=len*beat;
  let phase=0,smooth=0;
  for(let i=0;i<duration*rate;i++){
   const t=i/rate,p=t/duration;
   phase=(phase+hz/rate*(voice===0?1+.004*Math.sin(32*t):1))%1;
   let wave=1-4*Math.abs(phase-.5);
   if(voice===0&&style)wave=pulse*((phase<width?1:-1)+1-2*width)+(1-pulse)*wave;
   else if(voice===0)wave=.65*(phase<(id===2?.25:.5)?1:-1)+.35*wave;
   if(voice===2)wave*=Math.exp(-5*p);
   if(voice===3){seed=(1664525*seed+1013904223)>>>0;wave=(seed/2147483648-1)*Math.exp(-6*p)}
   smooth+=(wave-smooth)*(id===1||soft?.26:.48);
   data[(start+i)%data.length]+=volume*smooth*Math.min(1,t/.009,(duration-t)/.035)*(1-.37*p);
  }
 }
 melody.forEach((line,b)=>{
  const at=b*bar,r=Number(roots[b])-1,root=scale[r],third=scale[r+2],fifth=root+7;
  for(let j=0;j<bar;j++){
   const pitch=scale[Number(line[j])-1];
   if(style==='sendas'){
    const time=at+j,second=b>=16,full=b>=8;
    if(pitch){
     let n=1;while(line[j+n]==='-')n++;
     tone(time,pitch,n-.065,.099,0);
     tone(time+1.5,pitch-12,n*.85,.023,2);
     if(second&&n>=2)tone(time,scale[Number(line[j])+1]-12,n*.88,.04,1);
    }
    // Bordón y respuestas de arpegio, con más movimiento en la segunda vuelta.
    if(j===0)tone(time,root-24,full?3.6:7.7,.1,1);
    if(full&&j===4)tone(time,(b%2?root:fifth)-24,3.55,.085,1);
    if(j%2===0||second){
     const notes=[root,third,fifth,root+12,third,fifth,root+12,fifth];
     tone(time,notes[j]-12,second?1.55:2.9,j%2?.034:.051,2);
    }
    if(full&&j%2===0)tone(time,50,j===4?.72:.29,j===4?.075:.03,3);
    if(second&&j===0)tone(time,42,.78,.095,2);
    continue;
   }
   if(style){
    const time=at+j,accent=j===0||j===bar/2;
    if(pitch){
     let n=1;while(line[j+n]==='-')n++;
     const length=n*(soft?.99:style==='clock'||style==='funk'?.7:.89);
     tone(time,pitch,length,gain,0);
     tone(time+(soft?2.5:1.5),pitch,length,soft?.024:.013,0);
     if(b>=8&&n>=2)tone(time,scale[Number(line[j])+1]-12,length,.043,1);
    }
    const arp=[root,fifth,third,root+12,fifth,third,fifth,root+12];
    if(soft){
     if(style==='harp'||!(j%2))tone(time,arp[j]-12,3,.077,2);
     if(j===0)tone(time,root-24,bar,.087,1);
    }else{
     if(accent)tone(time,(j?fifth:root)-24,fast?1.35:bar*.34,.108,1);
     if((fast&&j%2===0&&!accent)||(style==='funk'&&[3,7].includes(j)))tone(time,root-24,.7,.085,1);
     if(style==='folk'&&j===0)tone(time,scale[0]-12,bar,.045,1);
     if(style==='march'&&j%2===0)tone(time,fifth-12,1.3,.063,1);
     if(style==='clock'||style==='pop'||j%2)tone(time,arp[j]-12,1.45,.065,2);
     if(style==='funk'&&j%2)tone(time,third,.61,.047,2);
     if(accent&&style!=='clock')tone(time,root-24,.46,.085,2);
     tone(time,50,accent?.63:.31,j===bar/2?.085:style==='clock'?.012:.031,3);
    }
    continue;
   }
   if(pitch){
    let n=1;while(line[j+n]==='-')n++;
    tone(at+j,pitch,id===2?n*.76:n*.95,.095,0);
    tone(at+j+1.5,pitch,n*.9,.019,0);
   }
   const arp=[root, fifth,third,fifth,root+12,fifth,third,fifth];
   if(id!==2||j%2)tone(at+j,arp[j]-(id===1?0:12),1.35,.061,2);
   if(id!==1)tone(at+j,50,.48,j===bar/2?.07:.026,3);
  }
  if(style)return;
  tone(at,root-24,bar*.41,.105,1);
  tone(at+bar/2,(id===0?scale[0]:fifth)-24,bar*.36,.08,1);
  if(id===2)for(const off of [1,3,5,7])tone(at+off,third,.65,.046,2);
 });
 return data;
}
if(typeof WorkerGlobalScope!=='undefined'&&self instanceof WorkerGlobalScope){
 self.onmessage=({data:{id,score}})=>{
  const samples=synthCamin(id,score);
  self.postMessage({id,samples},[samples.buffer]);
 };
}
