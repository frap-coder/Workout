const assert=require('node:assert/strict'),{harness}=require('./release.cjs');
(async()=>{
 const h=harness();await h.run('bootReady');const {run,nodes,context}=h;
 run('profile().onboardingComplete=true;profile().equipment=EQUIPMENT.slice();day=0;tab="Workout";start();saveDisplayLoad(0,"6,5");addReps(0,5);addReps(0,5)');
 assert.equal(run('previousSet(currentCircuit()[0].main)'),null);
 run('switchActiveExercise(1);switchActiveExercise(0);saveDisplayLoad(0,"8");addReps(0,5)');
 assert.equal(run('previousSet(currentCircuit()[0].main).amount'),10);
 assert.match(run('workout()'),/Current set<\/small><strong>5<\/strong>/);
 assert.match(run('workout()'),/15 reps total/);
 run('swapExercise(0,0);undoReps(0)');
 assert.equal(run('countTotal(repEntries(activeSession()))'),15);
 assert.equal(run('activeSession().completedSets.length'),2);
 const save=context.localStorage.setItem;
 context.localStorage.setItem=()=>{throw Error('quota')};
 run('addReps(0,1);switchActiveExercise(1)');
 assert.match(nodes.get('#app').innerHTML,/retry-storage/);
 assert(!nodes.get('#toast').textContent.includes('Exercise saved'));
 run('finish(activeSession(),{early:true})');
 assert.match(nodes.get('#modal').innerHTML,/Workout not saved/);
 assert.equal(run('profile().history.length'),0);assert(run('hasActive()'));assert.equal(run('nextWorkoutIndex()'),0);
 context.localStorage.setItem=save;run('finish(activeSession(),{early:true})');
 assert.equal(run('profile().history.length'),1);assert.equal(run('profile().history[0].totalReps'),16);
 assert(run('validateState(state)'));assert(!run('storageWarning'));
 run('start();finish(activeSession(),{early:true})');
 assert.equal(run('profile().history.length'),1);assert(run('hasActive()'));assert.match(nodes.get('#modal').innerHTML,/Count this workout/);
 run('finish(activeSession(),{early:true,allowEmpty:true})');
 assert.equal(run('profile().history.length'),2);
 assert.equal(run('profile().history[1].totalReps'),0);
 assert.match(run('previousPerformance(MOVES[Object.keys(MOVES).find(k=>MOVES[k].name===profile().history[0].completedSets[0].name)])'),/Best set at this weight/);
 const fs=require('node:fs');
 for(const id of run('Object.keys(techniqueDiagrams)')){
  context.id=id;
  const path='poses/technique/'+run('techniqueDiagrams[id]')+'.svg';
  assert(fs.existsSync('dist/'+path)&&fs.readFileSync('dist/sw.js','utf8').includes('./'+path));
  assert(run('movementGuide(MOVES[id])').includes(path));
  assert(run('classicArtwork(MOVES[id]).reference===MOVES[id].name'));
 }
 assert(run('!movementGuide(MOVES.bandpush).includes("Place hands on the floor")'));
 assert(run('exerciseGuideData(MOVES["lib-arnold-press"]).steps[0].includes("turning")'));
 assert(run('exerciseGuideData(MOVES["new-back-squat"]).start.includes("safety arms")'));
 assert(run('exerciseGuideData(MOVES["doublekb-frontsquat"]).start.includes("each shoulder")'));
 assert(run('Object.values(MOVES).every(m=>!countingHint(m).includes("8 + 8"))'));
 for(const lang of ['en','nl','es']){
  context.lang=lang;await run('chooseLanguage(lang)');
  assert(run('Object.values(MOVES).every(m=>translateText(m.name)===m.name)'));
  assert(!run('Object.values(MOVES).some(m=>/this variant/.test(movementGuide(m)))'));
  assert(run('examplesLink(MOVES.pushup)').includes(({en:'Instruction video',nl:'Instructievideo',es:'Vídeo de instrucciones'})[lang]));
  assert.equal(run('completedWorkoutsLabel(0)'),({en:'0 completed workouts',nl:'0 afgeronde trainingen',es:'0 entrenamientos completados'})[lang]);
  assert.equal(run('completedWorkoutsLabel(1)'),({en:'1 completed workout',nl:'1 afgeronde training',es:'1 entrenamiento completado'})[lang]);
 }
 console.log('PASS isolated undo, current set, repeat, empty session, quota failure and retry, comparable sets, technique diagrams and localized labels');
})().catch(e=>{console.error(e);process.exit(1)});
