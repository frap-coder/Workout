'use strict';
const assert=require('node:assert/strict'),fs=require('fs'),{harness}=require('./release.cjs');
(async()=>{
 const h=harness();await h.run('bootReady');const active=h.run('Object.values(MOVES).filter(m=>!m.retired&&!m.libraryAlias)');
 for(const m of active){h.context.id=m.id;const art=h.run('movementArt(MOVES[id],true)');assert(/movement-demo|movement-pair/.test(art),m.name+' needs a movement example');assert(!art.includes('data-art-kind="equipment"'),m.name+' must not substitute a material icon');const recipe=h.run('movementDemoRecipe(MOVES[id])');assert(recipe&&recipe.poses.length,m.name);for(const pose of recipe.poses)for(const point of Object.values(pose))assert(point.length===2&&point.every(Number.isFinite),m.name+' has invalid geometry');}
 h.run('profile().onboardingComplete=true;profile().equipment=EQUIPMENT.slice();profile().experience="advanced"');
 for(const type of ['Push','Pull','Lower','Full Body','Upper','Conditioning']){h.context.type=type;h.run('profile().schedule=[{type,custom:null}];profile().session=null;profile().workoutOverrides=null;day=0');assert.equal(h.run('currentCircuit().length'),5);for(let i=0;i<5;i++){h.run(`showExerciseInfo(${i})`);assert(/movement-demo|movement-pair/.test(h.nodes.get('#modal').innerHTML),type+' '+i);}}
 const thrust=h.run('movementDemoRecipe(MOVES["lib-sandbag-hip-thrust"])'),bridge=h.run('movementDemoRecipe(MOVES.sandbridge)');assert.equal(thrust.props,'thrust-bench');assert.equal(bridge.props,'floor');assert(thrust.poses[1].p[1]<thrust.poses[0].p[1],'hips must rise during hip thrust');assert.deepEqual(Array.from(thrust.poses[0].s),Array.from(thrust.poses[1].s),'upper back stays supported');
 for(const [lang,label]of [['en','Movement example'],['nl','Bewegingsvoorbeeld'],['es','Ejemplo de movimiento']]){h.context.lang=lang;await h.run('chooseLanguage(lang)');const art=h.run('movementArt(MOVES["lib-sandbag-hip-thrust"],true)');assert(art.includes(label));assert(art.includes('data-recipe="hipthrust"'));assert.equal((art.match(/<svg /g)||[]).length,2);}
 assert.equal(h.run('movementArt({name:"My own movement",equipment:["Sandbag"]},true)'),'', 'custom names must not receive an invented exercise demonstration');
 assert(fs.readFileSync('dist/sw.js','utf8').includes('./movement-art.js?v='));
 console.log('PASS '+active.length+' movement examples, all six routine types, supported hip thrust vs floor bridge, finite geometry, translated captions and custom-movement safety.');
})().catch(error=>{console.error(error);process.exit(1);});
