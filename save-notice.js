// A brief confirmation for successful saves throughout the game. Failures remain readable.
const saveNoticeTimers=new WeakMap();
function refreshSaveNotice(element){
 if(!element)return;const previous=saveNoticeTimers.get(element);if(previous)clearTimeout(previous);
 saveNoticeTimers.delete(element);const message=element.textContent.trim();
 if(!/^Partida guardada\b/.test(message)){element.classList.remove('save-toast');return}
 element.classList.add('save-toast');const timer=setTimeout(()=>{if(element.textContent.trim()===message)element.textContent='';element.classList.remove('save-toast');saveNoticeTimers.delete(element)},1300);saveNoticeTimers.set(element,timer)
}
if(typeof MutationObserver!=='undefined'){
 const saveNoticeObserver=new MutationObserver(records=>{const affected=new Set();for(const record of records){const target=record.target.nodeType===3?record.target.parentElement:record.target;const notice=target?.closest?.('.save-feedback,.poem-feedback');if(notice)affected.add(notice);for(const node of record.addedNodes??[]){if(node.nodeType!==1)continue;if(node.matches('.save-feedback,.poem-feedback'))affected.add(node);for(const el of node.querySelectorAll('.save-feedback,.poem-feedback'))affected.add(el)}}for(const el of affected)refreshSaveNotice(el)});
 saveNoticeObserver.observe(app,{subtree:true,childList:true,characterData:true});
}
