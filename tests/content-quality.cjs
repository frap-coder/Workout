const assert=require('node:assert/strict'),{harness}=require('./release.cjs');
(async()=>{
 const h=harness();await h.run('bootReady');const {run,context}=h;
 // Exhausting a novice's suitable pool must create an explained empty slot,
 // never silently promote technical lifts into an automatic recommendation.
 run(`profile().experience='beginner';profile().equipment=['Bodyweight','Dumbbells'];profile().dumbbellCount=2;profile().schedule=[{type:'Conditioning',custom:null}];profile().bans=Object.values(MOVES).filter(m=>m.group==='full'&&techniqueLevel(m)<=2).map(m=>'move:'+m.id)`);
 const scarce=JSON.parse(run('JSON.stringify(plannedCircuit(0,profile()))'));
 assert.equal(scarce[0].main,null);assert.equal(scarce[1].main,null);
 assert(run('plannedCircuit(0,profile()).every(r=>!r.main||techniqueLevel(r.main)<=2)'));
 run("profile().experience='intermediate'");
 assert(run('plannedCircuit(0,profile()).every(r=>!r.main||techniqueLevel(r.main)<=3)'));
 run("profile().experience='advanced'");assert(run("plannedCircuit(0,profile()).some(r=>r.main?.id==='snatch')"));
 // Explicit saved choices retain priority; the limit applies to automatic choices.
 run("profile().bans=[];profile().experience='beginner';profile().schedule=[{type:'Push',custom:null}]");
 assert.deepEqual(JSON.parse(run('JSON.stringify(exerciseGuideData(MOVES.triceps))')),JSON.parse(run('JSON.stringify(exerciseGuideData(MOVES.dbextension))')));
 assert(run('exerciseGuideData(MOVES.triceps).steps.some(t=>t.includes("behind your head"))'));
 // A seated forearm position must not be offered with only a dumbbell/band.
 run("profile().equipment=['Bodyweight','Dumbbells','Resistance Bands'];profile().dumbbellCount=1");
 const seats=['forearm-db-wrist-curl','forearm-db-wrist-extension','forearm-band-wrist-curl','forearm-band-wrist-extension','forearm-pronation','forearm-supination'];
 for(const id of seats){context.id=id;assert.equal(run('allowed(MOVES[id])'),false,id);}
 run("profile().equipment.push('Stable Bench / Support')");
 for(const id of seats){context.id=id;assert.equal(run('allowed(MOVES[id])'),true,id);}
 assert(!run('sameMovement(MOVES.plank,MOVES["lib-side-plank"])'));
 assert(!run('sameMovement(MOVES.plank,MOVES["lib-plank-shoulder-taps"])'));
 assert(!run('sameMovement(MOVES.hollow,MOVES["lib-hollow-body-rocks"])'));
 assert(run('sameMovement(MOVES["lib-side-plank"],MOVES["lib-kneeling-side-plank"])'));
 assert(run('sameMovement({name:MOVES["lib-side-plank"].name,group:"core"},MOVES["lib-kneeling-side-plank"])'));
 // Editorial coverage: every active catalog exercise has a usable instruction
 // structure; this does not certify a person's movement or clinical suitability.
 const active=JSON.parse(run('JSON.stringify(Object.values(MOVES).filter(m=>!m.retired&&!m.libraryAlias).map(m=>({id:m.id,guide:exerciseGuideData(m)})))'));
 assert(active.length>=338);
 for(const {id,guide} of active){
  assert(guide?.start?.length>25,id+' start');assert.equal(guide.steps.length,3,id+' phases');
  assert(guide.steps.every(t=>typeof t==='string'&&t.length>20),id+' steps');
  assert.equal(guide.mistakes.length,2,id+' cautions');assert(guide.easier?.length>10,id+' regression');
 }
 // Distinct setup and action semantics catch unsafe family-template mixing.
 const guide=id=>JSON.parse(run(`JSON.stringify(exerciseGuideData(MOVES[${JSON.stringify(id)}]))`));
 assert(/Sit/.test(guide('seated').start));assert(!/Stand with feet/.test(guide('seated').start));
 assert(/floor/.test(guide('lib-dumbbell-z-press').start));
 assert(/chest-down/.test(guide('new-chest-supported-row').start));
 assert(/low bar/.test(guide('new-inverted-row').start));
 assert(/top knee/.test(guide('new-copenhagen').start));
 assert(/palms facing down/.test(guide('lib-band-reverse-curl').start));
 assert(/opposite shoulder/.test(guide('lib-dumbbell-cross-body-triceps-extension').steps[0]));
 assert(/gently backward/.test(guide('lib-barbell-drag-curl').steps[0]));
 assert(/Lower/.test(guide('new-hanging-knee').steps[2]));
 assert(/seated/.test(guide('lib-seated-band-hamstring-curl').recipe));
 assert(/planted foot/.test(guide('lib-single-leg-hip-thrust').steps[0]));
 assert(/without weight/.test(guide('new-turkish').start));
 const custom=JSON.parse(run('JSON.stringify(MOVES.barrow)'));custom.description='My own coach-edited row instructions.';context.custom=custom;
 assert.equal(run('exerciseGuideData(custom)'),null);assert(run('movementGuide(custom).includes(custom.description)'));
 // Old stored canonical content gets upgraded; user-edited cues remain untouched.
 const previous=JSON.parse(run('JSON.stringify(MOVES.barrow)'));previous.description=run('CONTENT_REVIEW_PREVIOUS.barrow.description');context.previous=previous;
 assert.equal(run('reviewedMovement(previous).description'),run('MOVES.barrow.description'));
 assert.equal(run('reviewedMovement(custom).description'),custom.description);
 console.log(`PASS: hard expertise caps, canonical guide aliases, six seated-equipment filters, movement-specific comparisons, ${active.length} structured guides, variant semantics and preserved custom coaching.`);
})().catch(error=>{console.error(error);process.exit(1)});
