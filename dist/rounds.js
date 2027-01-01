'use strict';
// Leaving an exercise or completing the workout saves its pending set.
// Repeated navigation never consumes the same rep-log IDs twice.
// Each confirmation consumes unique rep-log IDs. One round contains one set of each slot.
function beginRoundTracking(s){
 if(!s||s.finished||s.roundTrackingVersion===1)return;
 for(const log of s.repLog||[])log.id??=crypto.randomUUID();
 s.roundTrackingVersion=1;s.completedSets=[];s.roundIgnoredLogIds=(s.repLog||[]).map(e=>e.id);s.roundsPartial=s.roundIgnoredLogIds.length>0;
}
function roundProgress(s){
 const tracked=s?.roundTrackingVersion===1;
 const counts=Array(5).fill(0);if(tracked)for(const set of s.completedSets||[])if(Number.isInteger(set.slot)&&set.slot>=0&&set.slot<5)counts[set.slot]++;
 const completed=Math.min(...counts),nextSlots=counts.filter(n=>n>completed).length;
 return {tracked,counts,completed,nextSlots,partial:!!s?.roundsPartial};
}
// Read the saved set for this round without returning it to the pending queue.
// A slot can be ahead by several sets, so select by round, not by recency.
function currentRoundLogs(s,i,progress=roundProgress(s)){
 if(progress.counts[i]<=progress.completed)return [];
 const set=s.completedSets.filter(set=>set.slot===i)[progress.completed];
 if(!set||set.name!==s.circuit[i]?.main?.name)return [];
 const ids=new Set(set.logIds);
 return (s.repLog||[]).filter(log=>ids.has(log.id)&&matchesExerciseLog(s,i,log));
}
function setAmount(logs){return logs.reduce((n,log)=>n+log.amount,0);}
function pendingSetLogs(s,i){
 if(!s||s.roundTrackingVersion!==1)return [];
 const used=new Set([...(s.roundIgnoredLogIds||[]),...(s.completedSets||[]).flatMap(e=>e.logIds)]),m=s.circuit?.[i]?.main;
 return (s.repLog||[]).filter(e=>e.slot===i&&e.name===m?.name&&e.unit===unitFor(m)&&e.amount>0&&!used.has(e.id));
}
function recordExerciseSet(i,s=activeSession()){
 if(!s||s.finished||s.day!==day||!Number.isInteger(i)||i<0||i>4)return false;
 beginRoundTracking(s);const logs=pendingSetLogs(s,i);if(!logs.length)return false;
 if(s.running&&remaining(s)<=0)enterOvertime(s);
 s.completedSets.push({id:crypto.randomUUID(),slot:i,name:s.circuit[i].main.name,logIds:logs.map(e=>e.id),at:workoutElapsed(s)});
 return true;
}
function completeExerciseSet(i){
 const s=activeSession();if(!recordExerciseSet(i,s))return false;
 s.activeSlot=(i+1)%5;openAlts.clear();const committed=persist();render();if(!committed)return false;const progress=roundProgress(s);toast(progress.nextSlots===0&&progress.completed>0?completedRoundsText(progress.completed):message('{count} of 5 exercises in the next round',{count:progress.nextSlots}));
 const next=document.querySelector(`[data-action="active-move"][data-i="${s.activeSlot}"]`)||document.querySelector(`[data-action="add-reps"][data-i="${s.activeSlot}"][data-amount="1"]`);next?.focus?.();
 return true;
}
function switchActiveExercise(i){
 const s=activeSession();if(!s||s.finished||s.day!==day||!Number.isInteger(i)||i<0||i>4||i===(s.activeSlot||0))return false;
 recordExerciseSet(s.activeSlot||0,s);s.activeSlot=i;openAlts.clear();persist();render();
 return true;
}
function undoExerciseSet(i){
 const s=activeSession();if(!s||s.finished||s.day!==day)return;
 const index=s.completedSets?.findLastIndex(e=>e.slot===i&&e.name===s.circuit[i]?.main?.name)??-1;if(index<0)return;
 s.completedSets.splice(index,1);persist();render();
}
function roundCounter(s,progress=roundProgress(s)){
 const current=message('Round {round} · {count}/5',{round:progress.completed+1,count:progress.nextSlots});
 return `<span class="round-counter" aria-live="polite" aria-atomic="true"><strong data-no-i18n>${esc(current)}</strong>${localizedText(completedRoundsText(progress.completed))}</span>`;
}
function exerciseSetControls(s,i){
 if(!s||s.finished)return '';
 const r=roundProgress(s),pending=pendingSetLogs(s,i).length>0;
 return `<div class="set-completion" role="group" aria-labelledby="exercise-title-${i}"><span>${localizedText(message('Completed sets: {count}',{count:r.counts[i]}))}</span><button class="primary" data-action="complete-set" data-i="${i}" ${pending?'':'disabled'}>Set complete</button><button class="text-button" data-action="undo-set" data-i="${i}" ${r.counts[i]?'':'disabled'}>Undo completed set</button></div>`;
}
function completedRoundsText(count){return message(count===1?'{count} completed round':'{count} completed rounds',{count});}
function savedRoundsCaption(h){return h.roundTrackingVersion===1&&Number.isInteger(h.completedRounds)?completedRoundsText(h.completedRounds):translateText('Rounds not recorded');}
function roundResult(s){const r=roundProgress(s);return r.tracked?`<p class="saved-rounds">${localizedText(completedRoundsText(r.completed))}${r.partial?'<small>Rounds counted from the update onward</small>':''}</p>`:'';}
function roundOverview(){
 const tracked=profile().history.filter(h=>h.roundTrackingVersion===1),total=tracked.reduce((n,h)=>n+(h.completedRounds||0),0);
 return `<section class="section round-overview"><h2>Rounds overview</h2><strong class="round-total">${total}</strong><span>Recorded rounds</span><p>${localizedText(message(tracked.length===1?'{count} session with round tracking':'{count} sessions with round tracking',{count:tracked.length}))}</p></section>`;
}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-action]');if(!b||b.disabled)return;if(b.dataset.action==='complete-set')completeExerciseSet(Number(b.dataset.i));if(b.dataset.action==='undo-set')undoExerciseSet(Number(b.dataset.i));});

function* confirmedSets(m,sessions){
 for(const session of sessions)for(const set of (session.completedSets||[]).slice().reverse()){
  if(set.name!==m.name)continue;const logs=set.logIds.map(id=>(session.repLog||[]).find(e=>e.id===id));
  if(logs.some(e=>!e)||logs.some(e=>e.unit!==unitFor(m)))continue;
  const amount=logs.reduce((n,e)=>n+e.amount,0),weight=logs[0].weightKg??null;
  if(amount>0&&amount<=1000&&logs.every(e=>(e.weightKg??null)===weight))yield {name:m.name,unit:unitFor(m),amount,weightKg:weight};
 }
}
function lastConfirmedSet(m,s=activeSession()){
 const sessions=[s,...profile().history.slice().reverse()].filter(Boolean);
 return confirmedSets(m,sessions).next().value||null;
}

function matchesExerciseLog(s,i,e){
 const m=s.circuit[i]?.main;
 return !!m&&e.slot===i&&e.name===m.name&&e.unit===unitFor(m);
}
function entryUnit(unit,n){return translateText(unit==='reps'&&n===1?'rep':unit);}
function trainingInputDock(s,i){
 const m=reviewedMovement(s.circuit[i].main),unit=unitFor(m);
 const pending=pendingSetLogs(s,i);
 const shown=pending.length?pending:currentRoundLogs(s,i);
 const reviewing=!pending.length&&shown.length>0;
 const count=setAmount(shown);
 const total=(s.repLog||[]).filter(e=>matchesExerciseLog(s,i,e)).reduce((n,e)=>n+e.amount,0);
 const sets=(s.completedSets||[]).filter(e=>e.slot===i&&e.name===m.name).length;
 const mixed=shown.some(e=>(e.weightKg??null)!==(m.weightKg??null));
 return `<section class="training-input-dock" aria-label="Training controls"><div class="entry-fields"><div>${loadField(m,i,s)}</div><div class="entry-total" aria-live="polite"><small>${reviewing?'This round':'Current set'}</small><strong>${count}</strong><span>${entryUnit(unit,count)}</span></div></div>${repetitionControls(m,i,s)}
 <div class="entry-summary">${localizedText(message(!sets?'{total} {unit} total':sets===1?'1 set saved · {total} {unit} total':'{sets} sets saved · {total} {unit} total',{sets,total,unit:entryUnit(unit,total)}))}</div>
 ${mixed?'<p class="small muted">Weight changed. Earlier entries keep their original weight.</p>':''}
 ${previousPerformance(m)}</section>`;
}
function requestWorkoutSave(early){
 const s=activeSession();if(!s||s.finished)return;
 if(!early){finish(s);return;}
 modal(`<h2>Save a shorter workout?</h2><p>Your recorded reps, seconds and training time will be saved. Any open sets will be saved automatically.</p>${s.running?'<p class="small muted">The timer keeps running until you confirm or pause.</p>':''}<div class="builder-actions"><button data-action="close">Keep training</button><button class="primary" data-action="save-short-workout">Save workout</button></div>`);
}
function sessionTotalCaption(s){const reps=countTotal(repEntries(s)),seconds=countTotal(repEntries(s),'sec');return seconds?message(reps?'{reps} reps · {seconds} sec':'{seconds} sec',{reps,seconds}):message('{reps} reps',{reps});}
