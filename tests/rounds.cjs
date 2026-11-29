const assert=require('node:assert/strict'),{harness}=require('./release.cjs');
(async()=>{const h=harness();await h.run('bootReady');const {run}=h;
run('profile().onboardingComplete=true;tab="Workout";day=nextWorkoutIndex();start()');
assert.equal(run('roundProgress(activeSession()).completed'),0);run('activeSession().circuit[4].main=clone(MOVES.plank)');
run('addReps(0,5);addReps(0,5)');assert.equal(run('roundProgress(activeSession()).completed'),0);assert(run('completeExerciseSet(0)'));assert(!run('completeExerciseSet(0)'));assert.equal(run('previousSet(activeSession().circuit[0].main).amount'),10,'repeat uses confirmed whole set, not last +5 click');
for(let i=1;i<5;i++){run(`addReps(${i},10);completeExerciseSet(${i})`);}
assert.equal(run('roundProgress(activeSession()).completed'),1);
run('undoReps(4)');assert.equal(run('roundProgress(activeSession()).completed'),0);run('addReps(4,10);completeExerciseSet(4)');assert.equal(run('roundProgress(activeSession()).completed'),1);
run('undoExerciseSet(2)');assert.equal(run('roundProgress(activeSession()).completed'),0);assert(run('completeExerciseSet(2)'));assert.equal(run('roundProgress(activeSession()).completed'),1);
// Confirming a slot twice does not create a round until all other slots have a set.
for(let n=0;n<2;n++)run('addReps(0,7);completeExerciseSet(0)');assert.equal(run('roundProgress(activeSession()).completed'),1);
for(let n=0;n<2;n++)for(let i=1;i<5;i++)run(`addReps(${i},8);completeExerciseSet(${i})`);
assert.equal(run('roundProgress(activeSession()).completed'),3);assert(run('countTotal(repEntries(activeSession()),"sec")>0'));assert(run('validateState(state)'));const valid=run('JSON.stringify(state)');h.context.tampered=JSON.parse(valid);run('tampered.profiles[0].session.completedSets[1].logIds=clone(tampered.profiles[0].session.completedSets[0].logIds)');assert.throws(()=>run('validateState(tampered)'),'one log cannot complete two sets');
const restored=harness({'daily-reps-engine-v2':run('JSON.stringify(state)')});await restored.run('bootReady');assert.equal(restored.run('roundProgress(activeSession()).completed'),3);
run('finish(activeSession(),{early:true})');assert.equal(run('profile().history.at(-1).completedRounds'),3);assert(run('validateState(state)'));
assert(run('progress().includes("round-overview")'));assert(run('savedRoundsCaption({})').includes('not recorded'));
run('state.profiles[0].history.at(-1).completedRounds=-1');assert.throws(()=>run('validateState(state)'));
// Pre-update active sessions: preserve reps, do not invent historical rounds.
const old=harness();await old.run('bootReady');old.run('profile().onboardingComplete=true;day=nextWorkoutIndex();start();addReps(0,5);delete activeSession().roundTrackingVersion;delete activeSession().completedSets;delete activeSession().roundIgnoredLogIds;delete activeSession().roundsPartial');const oldReload=harness({'daily-reps-engine-v2':old.run('JSON.stringify(state)')});await oldReload.run('bootReady');assert.equal(oldReload.run('countTotal(repEntries(activeSession()))'),5);assert(oldReload.run('roundProgress(activeSession()).partial'));assert(!oldReload.run('completeExerciseSet(0)'));oldReload.run('undoReps(0)');assert(oldReload.run('validateState(state)'));oldReload.run('addReps(0,3)');assert(oldReload.run('completeExerciseSet(0)'));assert(oldReload.run('validateState(state)'));
console.log('PASS rounds: explicit sets, duplicate protection, undo reps/set, uneven slots, 3-round total, reload, finish/history, legacy unknown/partial and invalid backup rejection');})();
