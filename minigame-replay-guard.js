// A replay has its own globals and memory-only storage. Adventure storage is never exposed.
(()=>{
 const query=new URLSearchParams(location.search),id=query.get('replay'),session=query.get('replaySession');
 if(window.parent===window||!id||!session)return;
 const values=new Map();
 const memory={get length(){return values.size},key:i=>[...values.keys()][i]??null,getItem:key=>values.get(String(key))??null,setItem:(key,value)=>values.set(String(key),String(value)),removeItem:key=>values.delete(String(key)),clear:()=>values.clear()};
 const context={id,session,isolated:false};window.caminReplayContext=context;
 try{Object.defineProperty(window,'localStorage',{value:memory,configurable:false});Object.defineProperty(window,'sessionStorage',{value:memory,configurable:false});context.isolated=window.localStorage===memory}catch{}
})();
