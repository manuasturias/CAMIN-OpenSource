// Dialogue above the strip; compact quest choices share the strip with permanent actions.
function mountInteractionDock(){
 if(!app.querySelectorAll)return;
 const panels=app.querySelectorAll('.gamepanel:has(.target-actions)');
 app.classList?.toggle('has-interaction-dock',panels.length>0);
 if(!panels.length)app.classList?.toggle('has-expanded-dialogue',false);
 for(const panel of panels){
  const controls=panel.querySelector('.controls');if(!controls)continue;
  let copy=panel.querySelector('.interaction-copy');if(!copy){copy=document.createElement('div');copy.className='interaction-copy';panel.insertBefore(copy,controls)}
  for(const node of [...panel.children])if(node!==copy&&node!==controls&&!node.matches('.save-feedback'))copy.append(node);
  let prompts=panel.querySelector('.interaction-prompts');if(!prompts){prompts=document.createElement('div');prompts.className='interaction-prompts';controls.insertBefore(prompts,controls.firstChild)}
  for(const node of [...copy.children])if(node!==prompts&&node.matches('.choices,.c9-next,.cangas-next,button'))prompts.append(node);
  const buttons=[...prompts.querySelectorAll('button:not([hidden])')],words=buttons.map(b=>b.textContent.trim());
  const dialogue=copy.querySelector('.dialogue'),longText=(dialogue?.textContent?.trim().length||0)>220;
  const brecenaDialogue=app.dataset?.screen==='brecena'&&controls.hidden&&buttons.length>0;
  // The sixth key is a dedicated quest action: reclaim the strip rather than wrapping the three icons below it.
  const llamesAssembly=app.dataset?.screen==='llames'&&buttons.some(b=>b.matches('.assemble-sixth'));
  const expanded=llamesAssembly||brecenaDialogue||buttons.length>1||words.some(s=>s.length>24)||longText;
  panel.classList.toggle('expanded-dialogue',expanded);app.classList.toggle('has-expanded-dialogue',expanded);
  const parent=expanded?copy:controls;if(prompts.parentElement!==parent)parent.insertBefore(prompts,expanded?null:parent.firstChild);

 }
}
if(typeof MutationObserver!=='undefined'){
 const dockObserver=new MutationObserver(()=>mountInteractionDock());dockObserver.observe(app,{childList:true,subtree:true});
}
