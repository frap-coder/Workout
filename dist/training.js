'use strict';
function reliabilitySettings(){const p=profile();return `<section class="section"><h2>During your workout</h2><div class="setting-row"><div><strong>Keep screen awake</strong><p class="small muted" id="wake-status">${esc(wakeStatus)}</p></div><button data-action="toggle-awake" aria-pressed="${p.preferences?.keepAwake!==false}">${p.preferences?.keepAwake===false?'Off':'On'}</button></div></section>${offlineUpdateSettings()}${isNativeApp()?nativeDataSettings():`<section class="section"><h2>Backups & recovery</h2><p class="small" id="storage-health">${esc(storageHealth)}</p><p class="small muted">Your workouts and history stay on this device. The safety copy is local too. A downloaded backup is the way to keep your data if this browser is cleared.</p><p class="small">${p.lastExportAt?localizedText(message('Last export: {date}',{date:new Date(p.lastExportAt).toLocaleDateString(languageLocale())})):'No backup exported yet.'}</p><div class="builder-actions"><button class="primary" data-action="export-backup">Export backup</button><label class="file-button">Import backup<input type="file" id="backup-file" accept="application/json,.json" ${hasActive()?'disabled':''}></label><button data-action="recover-copy" ${hasActive()?'disabled':''}>Restore safety copy</button><button data-action="persistent-storage">Protect local storage</button></div><button class="danger-button" data-action="delete-data" style="margin-top:20px">Delete all local data</button></section>`}`;}
function selectorName(name){
 const short=name.replace(/^Bodyweight /,'').replace(/^Dumbbell /,'DB ').replace(/^Kettlebell /,'KB ');
 return short||name;
}
function movementTab(row,n,active,progress,s){
 // Use the same slot totals as the round counter, even after a swap or undo.
 const checked=!storageWarning && progress.counts[n]>progress.completed;
 const count=checked?setAmount(currentRoundLogs(s,n,progress)):0;
 const unit=unitFor(row.main);
 const status=checked?' · '+message('Completed in round {round}',{round:progress.completed+1})+(count?' · '+count+' '+entryUnit(unit,count):''):'';
 const result=count?`<b class="round-amount">${count}${unit==='sec'?'s':'×'}</b>`:'';
 return `<button data-no-i18n data-action="active-move" data-i="${n}" aria-label="${n+1}. ${esc(row.main.name+status)}" aria-pressed="${n===active}" class="${n===active?'selected':''}"><span class="slot-status">${n+1}${checked?'<span class="logged-mark" aria-hidden="true">✓</span>':''}${result}</span><small>${esc(selectorName(row.main.name))}</small></button>`;
}
function trainingView(s,rows){
 const i=Math.max(0,Math.min(4,s.activeSlot||0)),progress=roundProgress(s);
 return `<section class="training-screen"><div class="training-top"><div><span class="eyebrow">${esc(s.type)} · ${i+1} / 5</span><h1>Training</h1></div></div>${roundCounter(s,progress)}<div class="training-clock"><div><span class="small muted" id="clock-label">${s.overtime?'Overtime':'Time remaining'}</span><strong id="timer" role="timer">20:00</strong></div><div class="timer-controls"><button class="primary" id="start-btn" data-action="start">${s.running?'Pause':'Resume'}</button><button data-action="reset">Reset</button>${!s.overtime?'<button data-action="stop-workout">Stop & save</button>':''}</div><span id="timer-status" class="small"></span><span class="session-rep-total">${localizedText(sessionTotalCaption(s))}</span><div class="timer-dial" hidden></div><div class="progress" role="progressbar" aria-label="Session progress" aria-valuemin="0" aria-valuemax="1200" aria-valuenow="0"><i id="timer-bar"></i></div></div><div class="move-selector" role="group" aria-label="Choose active movement">${rows.map((r,n)=>movementTab(r,n,i,progress,s)).join('')}</div>${overtimePanel(s)}${exercise(rows[i],i,s,{compact:true})}<div class="training-next"><p class="small muted">${i===4?'Next: start again at movement 1':`Next: ${esc(rows[i+1].main.name)}`}</p><button class="text-button" data-action="next-move">${localizedText(message(i===4?'View exercise 1':'View next exercise'))} →</button></div><button class="workout-guide-button" data-action="workout-guide">How this workout works →</button><details class="training-echo"><summary>Previous workout comparison</summary>${echoPanel(s,rows)}</details><div class="sound-state-row"><span class="small muted" id="sound-state"></span><button id="sound-enable" data-action="enable-audio">Enable 20-minute chime</button></div><p class="small muted" id="wake-status">${esc(wakeStatus)}</p></section>`;
}
function showDeleteConfirmation(all){modal(`<h2>${all?'Delete all local data?':'Delete this profile?'}</h2><p>${all?'All profiles, saved workouts, safety copies and training history on this device will be removed.':'This profile and its workouts and training history will be removed.'}${isNativeApp()?'':' Download an export first if you want to keep a copy.'}</p><div class="builder-actions"><button data-action="close">Cancel</button>${isNativeApp()?'':'<button data-action="export-backup">Export backup</button>'}<button class="danger-button" data-action="${all?'confirm-delete-data':'confirm-delete-profile'}">Delete permanently</button></div>`);}
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-action]');if(!b||b.disabled)return;const a=b.dataset.action,p=profile(),s=activeSession();
 if(a==='active-move'&&hasActive()){switchActiveExercise(Number(b.dataset.i));}
 if(a==='next-move'&&hasActive()){switchActiveExercise(((s.activeSlot||0)+1)%5);}
 if(a==='toggle-awake'||a==='toggle-compact'||a==='toggle-sound'){
  p.preferences??={};const key={'toggle-awake':'keepAwake','toggle-compact':'compact','toggle-sound':'sound'}[a];p.preferences[key]=p.preferences[key]===false;persist();render();syncSessionRuntime();
 }
 if(a==='enable-audio'){await setupAudio();syncFinishAudio();paintRuntimeStatus();}
 if(a==='export-backup')exportBackup();
 if(a==='confirm-import')restoreBackup();
 if(a==='recover-copy'){
  if(hasActive())return;const recovered=readStoredState(RECOVERY_KEY);if(!recovered){toast('No valid safety copy is available. Import a downloaded backup instead.');return;}
  pendingRestore=migrateState(recovered);pendingRestoreExportAt=Date.now();modal('<h2>Restore the local safety copy?</h2><p>This restores the previous saved state across all profiles. Export your current data first if you want to keep it.</p><div class="builder-actions"><button data-action="close">Cancel</button><button data-action="export-backup">Export current data</button><button class="primary" data-action="confirm-import">Restore safety copy</button></div>');
 }
 if(a==='delete-data')showDeleteConfirmation(true);
 if(a==='delete-profile')showDeleteConfirmation(false);
 if(a==='confirm-delete-data')deleteLocalData();
 if(a==='confirm-delete-profile'){
  cancelFinishAudio();state.profiles=state.profiles.filter(x=>x.id!==p.id);if(!state.profiles.length)state.profiles=[newProfile('My profile')];state.active=state.profiles[0].id;
  try{localStorage.removeItem(RECOVERY_KEY);}catch{}saveState(migrateState(state),{backup:false});day=hasActive()?activeSession().day:defaultWorkoutIndex();focusMode=false;document.querySelector('#modal').close();render();syncSessionRuntime();toast('Profile deleted.');
 }
 if(a==='update-app')updateOfflineApp();
 if(a==='persistent-storage'){
  const nav=browserNavigator();try{const protectedStorage=await nav.storage?.persist?.();toast(protectedStorage?'Browser storage protection enabled. Keep exporting backups too.':'Storage protection was not granted. Keep a downloaded backup.');}catch{toast('Storage protection is unavailable. Keep a downloaded backup.');}
 }
});
document.addEventListener('change',e=>{if(e.target.dataset.load!==undefined)saveDisplayLoad(Number(e.target.dataset.load),e.target.value);if(e.target.id==='backup-file')previewImport(e.target.files[0]);});
// Keep the load, count and buttons together, including after a keyboard resize.
function alignLoggingControls(){
 const dock=document.querySelector('.training-input-dock');
 const fields=dock?.querySelector?.('.entry-fields'),buttons=dock?.querySelector?.('.rep-controls');
 if(!fields||!buttons)return;
 const viewport=window.visualViewport,top=viewport?.offsetTop||0;
 const nav=document.querySelector('nav')?.getBoundingClientRect();
 const limit=top+(viewport?.height||window.innerHeight);
 const bottom=nav&&nav.width>window.innerWidth*.7&&nav.top>top?Math.min(limit,nav.top):limit;
 const first=fields.getBoundingClientRect().top,last=buttons.getBoundingClientRect().bottom;
 if(first>=top+4&&last<=bottom-4)return;
 const margin=Math.max(0,(bottom-top-(last-first))/2);
 window.scrollBy({top:first-top-margin,behavior:'instant'});
}
function revealTrainingEntry(){
 if(document.activeElement?.matches?.('.training-screen input[data-load]'))alignLoggingControls();
}
document.addEventListener('focusin',e=>{if(e.target.matches?.('.training-screen input[data-load]'))setTimeout(revealTrainingEntry,150);});
window.addEventListener('resize',()=>setTimeout(revealTrainingEntry,150));
window.visualViewport?.addEventListener('resize',()=>setTimeout(revealTrainingEntry,150));
document.addEventListener('click',e=>{
 const action=e.target.closest?.('[data-action]')?.dataset.action;
 if(['add-reps','undo-reps','repeat-set'].includes(action))alignLoggingControls();
});
