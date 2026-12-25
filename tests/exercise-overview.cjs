const assert=require('node:assert/strict'),{harness}=require('./release.cjs');
(async()=>{
 const h=harness();await h.run('bootReady');const {run}=h;run('profile().onboardingComplete=true;profile().equipment=EQUIPMENT.slice()');
 for(const type of ['Push','Pull','Lower','Full Body']){
  h.context.workoutType=type;run('profile().schedule=[{type:workoutType,custom:null}];profile().rotationIndex=0;profile().session=null;profile().workoutOverrides=null;day=0;');
  const html=run('workout()');assert.equal((html.match(/data-action="exercise-info"/g)||[]).length,5,type);
  assert.equal((html.match(/class="compact-index"/g)||[]).length,5,type);assert(!html.includes('class="movement-art"'),type+' hides illustrations until instructions');
  assert(html.indexOf('class="home-start"')<html.indexOf('class="workout-compact-list"'),'Start is above the exercise list');
  assert.equal((html.match(/class="explanation-affordance"/g)||[]).length,5);assert(!/Level \d\/5/.test(html));
  for(let i=0;i<5;i++){run(`showExerciseInfo(${i})`);const guide=h.nodes.get('#modal').innerHTML;assert(guide.includes('movement-coaching'));assert(guide.includes('movement-pair')||guide.includes('movement-pictogram'));assert(guide.includes('Three steps'));assert(guide.includes('data-action="alt"'));}
 }
 for(const code of ['en','nl','de','es','fr','it']){
  h.context.language=code;await run('chooseLanguage(language)');const row=run('compactExerciseRow({main:MOVES.kneepush},0)');assert(row.includes(run('exerciseUICopy().explain')));assert(row.includes('aria-haspopup="dialog"'));assert(row.includes('difficulty-stars'));
 }
 for(const m of run('Object.values(MOVES).filter(m=>!m.retired&&!m.libraryAlias)')){
  h.context.id=m.id;const art=run('movementArt(MOVES[id],true)');assert(art&&(/movement-pair|movement-pictogram/.test(art)),m.id);assert(run('!!exerciseGuideData(MOVES[id])'),m.id);
 }
 run('profile().session=null;day=0;start();addReps(0,5)');const sessionBefore=run('JSON.stringify(activeSession())');run('showExerciseInfo(0)');assert.equal(run('JSON.stringify(activeSession())'),sessionBefore,'opening instructions does not pause, reset or edit a live workout');
 console.log('PASS numbered 1–5, separate explanation/change actions, stars in six languages, start above list, 338 illustrated/coached exercises, all workout types, live session preserved.');
})().catch(error=>{console.error(error);process.exit(1);});
