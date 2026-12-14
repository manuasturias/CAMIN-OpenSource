const saveTransferFormat='camin-saved-games';
function compatibleTransferSave(save){
 try{return !!save&&typeof save==='object'&&!Array.isArray(save)&&typeof save.scenario==='string'&&Object.hasOwn(scenarios,save.scenario)&&scenarios[save.scenario].validate(save)===true}catch{return false}
}
function saveTransferFingerprint(value){
 if(Array.isArray(value))return '['+value.map(saveTransferFingerprint).join(',')+']';
 if(value&&typeof value==='object')return '{'+Object.keys(value).sort().map(key=>JSON.stringify(key)+':'+saveTransferFingerprint(value[key])).join(',')+'}';
 return JSON.stringify(value);
}
function parseTransferredSaves(text){
 let data;try{data=JSON.parse(text)}catch{throw Error('El archivo no contiene un JSON válido.')}
 if(data?.format!==saveTransferFormat||data.version!==1||!Array.isArray(data.saves)||data.saves.length>5000)throw Error('Este archivo no es una exportación de partidas de CAMÍN compatible.');
 const saves=data.saves.filter(compatibleTransferSave);
 const completedMinigames=typeof validMinigameIds==='function'?validMinigameIds(data.completedMinigames):[];
 if(!saves.length&&!completedMinigames.length)throw Error('El archivo no contiene partidas compatibles. Tus partidas actuales siguen intactas.');
 return {saves,completedMinigames,skipped:data.saves.length-saves.length};
}
function mergeTransferredSaves(current,incoming){
 const seen=new Set(current.map(saveTransferFingerprint));let added=0;
 const merged=[...current];
 for(const save of incoming){const key=saveTransferFingerprint(save);if(!seen.has(key)){seen.add(key);merged.push(save);added++}}
 return {saves:merged.sort((a,b)=>(b.savedAt??0)-(a.savedAt??0)),added};
}
function bindSavedGameTransfer(){
 const status=app.querySelector('.save-transfer-status'),file=app.querySelector('.save-import-file');
 app.querySelector('.save-help').onclick=showSaveTransferHelp;
 const feedback=message=>{status.textContent=message};
 app.querySelector('.save-export').onclick=()=>{
  try{
   const saves=readSavedGames().filter(compatibleTransferSave);
   const completedMinigames=typeof readCompletedMinigames==='function'?validMinigameIds([...readCompletedMinigames(),...inferCompletedMinigames(saves)]):[];
   if(!saves.length&&!completedMinigames.length){feedback('No hay partidas guardadas para exportar.');return}
   const data={format:saveTransferFormat,version:1,exportedAt:new Date().toISOString(),saves,completedMinigames};
   const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
   const link=document.createElement('a');link.href=url;link.download='CAMIN-partidas-'+new Date().toISOString().slice(0,10)+'.json';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
   feedback('Archivo preparado con '+saves.length+' partida'+(saves.length===1?'':'s')+'. Envíalo a tu otro dispositivo.');
  }catch{feedback('No se han podido exportar las partidas. Inténtalo de nuevo.')}
 };
 app.querySelector('.save-import').onclick=()=>{file.value='';file.click()};
 file.onchange=async()=>{
  const selected=file.files?.[0];if(!selected)return;
  if(selected.size>10*1024*1024){feedback('El archivo es demasiado grande. Elige un archivo de partidas de CAMÍN.');return}
  feedback('Leyendo partidas…');
  try{
   const {saves,completedMinigames,skipped}=parseTransferredSaves(await selected.text());
   const merged=mergeTransferredSaves(readSavedGames(),saves);
   // One write: a rejected file or a storage error cannot replace existing saves.
   if(merged.added)localStorage.setItem(saveKey,JSON.stringify(merged.saves));
   const unlocked=typeof mergeCompletedMinigames==='function'?mergeCompletedMinigames([...(completedMinigames??[]),...inferCompletedMinigames(saves)]):0;
   const message=(unlocked?'Desbloqueados '+unlocked+' minijuegos. ':'')+(merged.added?'Importada'+(merged.added===1?' ':'s ')+merged.added+' partida'+(merged.added===1?'':'s')+'. Ya puedes elegirla'+(merged.added===1?'':'s')+' en la lista.':'Estas partidas ya están guardadas. No se han creado duplicados.');
   if(screen==='saves'){showSavedGames();app.querySelector('.save-transfer-status').textContent=message+(skipped?' Se han omitido '+skipped+' entradas incompatibles.':'')}
  }catch(error){feedback(error instanceof SyntaxError?'El archivo no es válido.':error.message||'No se han podido importar las partidas.')}
 };
}

function saveTransferButtons(){
 const icon=path=>'<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+path+'</svg>';
 const tray='<path d="M8 16 4 25q0 3 3 3h18q3 0 3-3l-4-9M5 22h7l2 3h4l2-3h7" fill="currentColor" fill-opacity=".2"/>';
 const book='<path d="M3 8q6-3 13 1 7-4 13-1v19q-7-3-13 0-7-3-13 0Z" fill="#fff0bf" stroke="#9b611f"/><path d="M16 9v18" stroke="#d5aa60"/><path d="M12 12q0-5 5-4 6 1 2 6l-3 3v2" stroke="#aa5a15" stroke-width="3"/><circle cx="16" cy="23" r="1.5" fill="#aa5a15" stroke="none"/>';
 return '<div class="save-transfer-actions"><button class="save-export" aria-label="Exportar partidas">'+icon(tray+'<path d="M12 17q0-8 9-9h5m-6-5 6 5-6 5"/>')+'<span>EXPORTAR<br>PARTIDAS</span></button><button class="save-import" aria-label="Importar partidas">'+icon(tray+'<path d="M16 3v16m-6-6 6 6 6-6"/>')+'<span>IMPORTAR<br>PARTIDAS</span></button><button class="save-help" aria-label="Ayuda para exportar e importar partidas" title="Ayuda">'+icon(book)+'</button><button class="save-back transfer-back" aria-label="Volver" title="Volver">'+icon('<defs><linearGradient id="save-return-gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff5c3"/><stop offset=".5" stop-color="#e8cb7b"/><stop offset="1" stop-color="#b48335"/></linearGradient></defs><path d="M12 9V3L3 12l9 8v-6h5c6 0 9 4 9 8 0 3-2 5-5 7 9-1 12-7 9-13-2-5-7-7-13-7Z" fill="url(#save-return-gold)" stroke="#fae4a1" stroke-width="1"/>')+'</button></div>';
}
function showSaveTransferHelp(){
 const trigger=app.querySelector('.save-help'),dialog=document.createElement('dialog');
 dialog.className='save-transfer-dialog';dialog.setAttribute('aria-labelledby','save-transfer-help-title');
 dialog.innerHTML='<button class="save-help-close" aria-label="Cerrar ayuda">×</button><h2 id="save-transfer-help-title">LLEVA TU PARTIDA CONTIGO</h2><h3>1. EXPORTAR</h3><p>En el dispositivo donde tienes tus partidas, pulsa EXPORTAR PARTIDAS. Se descargará un archivo llamado CAMIN-partidas con extensión .json.</p><h3>2. ENVIAR EL ARCHIVO</h3><p>Envíalo al otro dispositivo por correo, WhatsApp, AirDrop o el medio que prefieras. En el móvil también puedes guardarlo en Archivos o Descargas.</p><h3>3. IMPORTAR Y CONTINUAR</h3><p>Abre CAMÍN en el otro dispositivo. En CARGAR PARTIDA, pulsa IMPORTAR PARTIDAS y selecciona el archivo. Después elige una partida de la lista para seguir jugando.</p><p>Funciona del ordenador al móvil y del móvil al ordenador, también entre navegadores. Las partidas existentes se conservan y no se crean duplicados.</p><p>La exportación también incluye los minijuegos que has desbloqueado, para repetirlos en el otro dispositivo.</p><p>La transferencia es manual: cuando avances y quieras volver a cambiar de dispositivo, exporta de nuevo.</p>';
 document.body.append(dialog);
 dialog.querySelector('.save-help-close').onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>{dialog.remove();trigger?.focus()},{once:true});
 dialog.showModal();dialog.querySelector('.save-help-close').focus();
}
