'use strict';
let calendarOpen=false,calendarOffset=0;
function ensureScheduleMode(){
 const p=profile();
 if(p.mode!=='rotation'&&p.mode!=='fixed'){
  const savedMode=p.session&&!p.session.finished?p.session.mode:p.setup?.mode;
  p.mode=savedMode==='fixed'||savedMode==='rotation'?savedMode:p.schedule.length===7?'fixed':'rotation';
  if(p.mode==='rotation')p.rotationIndex=(p.rotationIndex||0)%p.schedule.length;
  p.weeklyTarget??=p.mode==='fixed'?p.schedule.filter(d=>d.type!=='Rest').length:3;
  persist();
 }
 if(p.onboardingComplete===false&&!hasActive()&&tab!=='Setup'){setupDraft=draftForProfile();tab='Setup';}
}

function viewedMonth(){const now=new Date();return new Date(now.getFullYear(),now.getMonth()+calendarOffset,1,12);}
function monthData(){const date=viewedMonth(),year=date.getFullYear(),month=date.getMonth(),offset=(date.getDay()+6)%7,total=new Date(year,month+1,0).getDate();const sessions=profile().history.filter(h=>{const d=new Date(h.finishedAt);return d.getFullYear()===year&&d.getMonth()===month;});return {date,year,month,offset,total,sessions};}
function completedWorkoutsLabel(count){
 return message(count===1?'1 completed workout':'{count} completed workouts',{count});
}
function monthCalendar(){const {date,year,month,offset,total,sessions}=monthData(),title=date.toLocaleDateString(languageLocale(),{month:'long',year:'numeric'});return `<section class="calendar-panel"><button class="calendar-toggle" data-calendar="toggle" aria-expanded="${calendarOpen}" aria-controls="month-view"><span><strong>${uiIcon('calendar')}${title}</strong><small>${localizedText(completedWorkoutsLabel(sessions.length))}</small></span><span>${calendarOpen?'Hide month −':'View month +'}</span></button>${calendarOpen?`<div id="month-view"><div class="calendar-navigation"><button data-calendar="previous" aria-label="Previous month">Previous</button><button data-calendar="today">This month</button><button data-calendar="next" aria-label="Next month">Next</button></div><div class="month-grid">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>`<span class="month-weekday">${d}</span>`).join('')}${Array(offset).fill('<span aria-hidden="true"></span>').join('')}${Array.from({length:total},(_,i)=>{const value=localDate(new Date(year,month,i+1,12)),history=sessions.filter(h=>h.date===value),today=value===localDate();return `<button class="month-date ${history.length?'trained':''} ${today?'today':''}" data-calendar="date" data-date="${value}" ${history.length?'':'disabled'} ${today?'aria-current="date"':''} aria-label="${value}: ${esc(completedWorkoutsLabel(history.length))}"><span>${i+1}</span><small>${history.length?`${history.length} ✓`:''}</small></button>`;}).join('')}</div><p class="small muted calendar-help">Select a completed workout to view its reps. ${isRotation()?'Dates do not change the workout sequence.':'Your weekday assignments are shown above.'}</p></div>`:''}</section>`;}
function showCalendarDate(value){const sessions=profile().history.filter(h=>h.date===value);if(!sessions.length)return;const d=new Date(value+'T12:00:00');modal(`<h2>${d.toLocaleDateString(languageLocale(),{day:'numeric',month:'long',year:'numeric'})}</h2>${sessions.map(h=>`<section class="calendar-session"><h3>${esc(h.type)} · ${durationCaption(h)}</h3><p>${localizedText(savedRoundsCaption(h))}</p>${Array.isArray(h.repEntries)?`<p class="small">${countTotal(h.repEntries)} reps${countTotal(h.repEntries,'sec')?` · ${countTotal(h.repEntries,'sec')} sec of holds`:''}</p>${breakdown(h.repEntries)}`:'<p class="small muted">Rep counts were not recorded for this session.</p>'}</section>`).join('')}<button class="primary" data-action="close">Close</button>`);}
document.addEventListener('click',e=>{const button=e.target.closest('[data-calendar]');if(!button||button.disabled)return;const action=button.dataset.calendar;if(action==='date'){showCalendarDate(button.dataset.date);return;}if(action==='toggle')calendarOpen=!calendarOpen;if(action==='previous')calendarOffset--;if(action==='next')calendarOffset++;if(action==='today')calendarOffset=0;render();});
async function boot(){await recoverStorage();if(typeof ensureLocale==='function')await ensureLocale(currentLanguage()).catch(()=>{});if(hasActive())beginRoundTracking(activeSession());ensureScheduleMode();persist();day=hasActive()?activeSession().day:defaultWorkoutIndex();if(profile().onboardingComplete===false&&!hasActive()){setupDraft=draftForProfile();tab='Setup';}focusMode=hasActive()&&profile().preferences?.compact!==false;render();syncSessionRuntime();initOffline();setInterval(tick,250);if(storageRecovered)toast('Your local data was recovered from a safety copy. Export a backup in Settings.');}
const bootReady=boot();

const launch=document.getElementById('launch');
if(launch){
 const dismiss=()=>launch.remove();
 launch.addEventListener('animationend',event=>{
  if(event.target===launch) dismiss();
 });
 launch.addEventListener('click',dismiss);
 document.addEventListener('keydown',dismiss,{once:true});
 bootReady.then(()=>{
  if(hasActive() || document.hidden) dismiss();
  else launch.classList.add('ready');
 },dismiss);
}
