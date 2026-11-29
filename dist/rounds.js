'use strict';
// A set is an explicit confirmation, never an inferred number of +1/+5 clicks.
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
function pendingSetLogs(s,i){
 if(!s||s.roundTrackingVersion!==1)return [];
 const used=new Set([...(s.roundIgnoredLogIds||[]),...(s.completedSets||[]).flatMap(e=>e.logIds)]),m=s.circuit?.[i]?.main;
 return (s.repLog||[]).filter(e=>e.slot===i&&e.name===m?.name&&e.unit===unitFor(m)&&e.amount>0&&!used.has(e.id));
}
function completeExerciseSet(i){
 const s=activeSession();if(!s||s.finished||s.day!==day||!Number.isInteger(i)||i<0||i>4)return false;
 beginRoundTracking(s);const logs=pendingSetLogs(s,i);if(!logs.length)return false;
 if(s.running&&remaining(s)<=0)enterOvertime(s);
 s.completedSets.push({id:crypto.randomUUID(),slot:i,name:s.circuit[i].main.name,logIds:logs.map(e=>e.id),at:workoutElapsed(s)});
 s.activeSlot=(i+1)%5;openAlts.clear();persist();render();const progress=roundProgress(s);toast(progress.nextSlots===0&&progress.completed>0?completedRoundsText(progress.completed):message('{count} of 5 exercises in the next round',{count:progress.nextSlots}));
 const next=document.querySelector(`[data-action="active-move"][data-i="${s.activeSlot}"]`)||document.querySelector(`[data-action="add-reps"][data-i="${s.activeSlot}"][data-amount="1"]`);next?.focus?.();
 return true;
}
function undoExerciseSet(i){
 const s=activeSession();if(!s||s.finished||s.day!==day)return;
 const index=s.completedSets?.findLastIndex(e=>e.slot===i)??-1;if(index<0)return;
 s.completedSets.splice(index,1);persist();render();
}
function roundCounter(s){
 const r=roundProgress(s);if(!s||s.finished)return '';
 return `<section class="round-counter" aria-label="Circuit rounds"><div aria-live="polite"><strong>${r.completed}</strong><span>Completed rounds</span><small aria-label="${esc(message('{count} of 5 exercises in the next round',{count:r.nextSlots}))}">${r.nextSlots} / 5</small></div><details class="round-help"><summary>How rounds are counted</summary><p class="small muted">Log your reps or seconds, then tap Set complete. One confirmed set of each of the five exercises completes one round.</p></details>${r.partial?'<p class="small muted">Rounds are counted from this update onward. Earlier sets in this session are not inferred.</p>':''}</section>`;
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
 return `<section class="section round-overview"><h2>Rounds overview</h2><strong class="round-total">${total}</strong><span>Recorded rounds</span><p class="small muted">One round is one confirmed set of each of the five exercises. Earlier sessions without set confirmations show Rounds not recorded.</p><p>${localizedText(message(tracked.length===1?'{count} session with round tracking':'{count} sessions with round tracking',{count:tracked.length}))}</p></section>`;
}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-action]');if(!b||b.disabled)return;if(b.dataset.action==='complete-set')completeExerciseSet(Number(b.dataset.i));if(b.dataset.action==='undo-set')undoExerciseSet(Number(b.dataset.i));});

function lastConfirmedSet(m,s=activeSession()){
 const sessions=[s,...profile().history.slice().reverse()].filter(Boolean);
 for(const session of sessions)for(const set of (session.completedSets||[]).slice().reverse()){
  if(set.name!==m.name)continue;const logs=set.logIds.map(id=>(session.repLog||[]).find(e=>e.id===id));
  if(logs.some(e=>!e)||logs.some(e=>e.unit!==unitFor(m)))continue;
  const amount=logs.reduce((n,e)=>n+e.amount,0),weight=logs[0].weightKg??null;
  if(amount>0&&amount<=1000&&logs.every(e=>(e.weightKg??null)===weight))return {name:m.name,unit:unitFor(m),amount,weightKg:weight};
 }
 return null;
}

function trainingInputDock(s,i){
 const m=reviewedMovement(s.circuit[i].main),progress=roundProgress(s),count=repEntries(s).filter(e=>e.name===m.name&&e.unit===unitFor(m)).reduce((n,e)=>n+e.count,0);
 return `<section class="training-input-dock" aria-label="Training controls"><div class="logging-context"><div class="dock-move"><span>${i+1}. ${esc(m.name)}</span><small>${count} ${unitFor(m)}</small></div><strong>${localizedText(completedRoundsText(progress.completed))}</strong></div>${repetitionControls(m,i,s)}${exerciseSetControls(s,i)}</section>`;
}
let trainingDockObserver=null;
function syncTrainingDock(){
 if(typeof ResizeObserver==='undefined')return;
 trainingDockObserver?.disconnect();const dock=document.querySelector('.training-input-dock');
 const update=()=>document.documentElement.style.setProperty('--training-dock-space',dock?Math.ceil(dock.getBoundingClientRect().height+20)+'px':'0px');update();
 if(dock){trainingDockObserver=new ResizeObserver(update);trainingDockObserver.observe(dock);}
}
function refreshTrainingFieldFocus(){if(!document.body?.classList)return;const editing=!!document.activeElement?.matches?.('.training-screen input,.training-screen select,.training-screen textarea');document.body.classList.toggle('editing-training-field',editing);}
document.addEventListener('focusin',refreshTrainingFieldFocus);document.addEventListener('focusout',()=>setTimeout(refreshTrainingFieldFocus,0));
function openSetSlots(s=activeSession()){return s&&!s.finished?[0,1,2,3,4].filter(i=>pendingSetLogs(s,i).length):[];}
function requestWorkoutSave(early){
 const s=activeSession();if(!s||s.finished)return;const pending=openSetSlots(s);
 if(!early&&!pending.length){finish(s);return;}
 modal(`<h2>${early?'Save a shorter workout?':'Finish & save'}</h2><p>Your recorded reps, seconds and training time will be saved. Only confirmed sets count toward rounds.</p>${s.running?'<p class="small muted">The timer keeps running until you confirm or pause.</p>':''}${pending.length?`<section class="unconfirmed-sets" role="alert"><h3>Some sets are not confirmed</h3><p>Check the open entries before saving. You can also save with the current round count.</p><p>${localizedText(message('Exercises with open entries: {count}',{count:pending.length}))}</p><div class="open-set-list">${pending.map(i=>`<button data-action="review-open-set" data-i="${i}">${i+1}. ${esc(s.circuit[i].main.name)} →</button>`).join('')}</div></section>`:''}<div class="builder-actions"><button data-action="close">Keep training</button><button class="primary" data-action="${early?'save-short-workout':'save-overtime-workout'}">${pending.length?'Save with current rounds':'Save workout'}</button></div>`);
}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-action="review-open-set"]');if(!b||!hasActive())return;const i=Number(b.dataset.i);if(!openSetSlots().includes(i))return;activeSession().activeSlot=i;focusMode=true;document.querySelector('#modal').close();persist();render();document.querySelector('.training-screen .exercise')?.scrollIntoView?.({block:'start'});document.querySelector(`[data-action="complete-set"][data-i="${i}"]`)?.focus?.({preventScroll:true});});

function sessionTotalCaption(s){const reps=countTotal(repEntries(s)),seconds=countTotal(repEntries(s),'sec');return seconds?message(reps?'{reps} reps · {seconds} sec':'{seconds} sec',{reps,seconds}):message('{reps} reps',{reps});}
