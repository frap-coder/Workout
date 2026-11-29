'use strict';
// Meaningful regressions from the go-live language review. Run after static locale generation.
// This checks semantics and complete sentences, rather than only key presence.
const assert=require('node:assert/strict');
const {harness}=require('./release.cjs');
(async()=>{
 const h=harness();await h.run('bootReady');h.run('chooseLanguage("nl")');
 const actual=id=>{h.context.auditMove=id;return h.run('translateText(MOVES[auditMove].description)');};
 for(const id of ['pike','sitstand','clean','snatch','doublekb-thruster','wheel','barrdl','lib-dumbbell-pullover-on-floor','doublekb-row']){
  const text=actual(id);
  assert(!/back-up|schoonmaakbeurt|keer schoonmaken|een ruk die|kofferbak|achterste rondes|lichtbalk|lichtbel|voeten erop|Laat je zakken naar het rek|beide bellen|Laat je hoofd alleen zakken/i.test(text),id+': corrupted exercise instruction');
 }
 assert(/voeten plat op de grond/.test(actual('sitstand')),'feet on floor, not on seat');
 assert(/duw jezelf.*omhoog/i.test(actual('pike')),'pike return movement is understandable');
 assert(/kettlebells.*terugzakken.*schouders/i.test(actual('doublekb-thruster')),'lower weights to shoulders before next squat');
 assert(/romp|onderrug/.test(actual('wheel')),'trunk means torso');
 assert(/gewicht.*(achter.*hoofd|hoofd)/.test(actual('lib-dumbbell-pullover-on-floor')),'pullover moves weight, not head');
 assert.equal(h.run('translateText("About Daily Reps")'),'Over Daily Reps','brand name never translated');
 assert.equal(h.run('translateText("New or returning")'),'Beginner of herstarter');
 assert.equal(h.run('translateText("Overtime")'),'Extra tijd');
 assert.equal(h.run('translateText(translateText(MUSCLE_GROUPS.squat))'),h.run('translateText(MUSCLE_GROUPS.squat)'),'Dutch conjunction en must not become locale code nl');
 assert.equal(h.run('translateText("Start the timer. Do one set of exercise 1 using its suggested reps or hold time.")'),'Start de timer. Doe één set van oefening 1 met het aangegeven aantal herhalingen of de aangegeven houdtijd.');
 assert.equal(h.run('message("Set complete")'),'Set afronden');
 assert.equal(h.run('message("Undo completed set")'),'Set weer openen','undo completion does not imply deleting rep log');
 assert.equal(h.run('message("Rounds not recorded")'),'Rondes niet geregistreerd','unknown historical rounds never reported as zero');
 const descriptions=JSON.parse(h.run('JSON.stringify(Object.values(MOVES).filter(m=>!m.retired&&!m.libraryAlias).map(m=>({id:m.id,text:translateText(m.description)})))'));
 for(const {id,text}of descriptions){assert(!/\b(u|uw)\b/i.test(text),id+': inconsistent Dutch register');assert(!/kofferbak|lichtbalk|lichtbeltje|een schoonmaakbeurt|achterste rondes/i.test(text),id+': literal mistranslation');}
 // All curated guide strings use the same register, including errors/easier options.
 const guideTexts=JSON.parse(h.run('JSON.stringify(EXERCISE_GUIDES.flatMap(g=>g.slice(1).flat()).map(translateText))'));
 for(const text of guideTexts)assert(!/\b(u|uw)\b/i.test(text),'guide register: '+text);
 const name=h.run('translateText(MOVES.snatch.name)');assert.equal(name,'Single-Arm Dumbbell Snatch','intentional English fitness names retained');
 console.log('PASS: NL semantic regressions, all active descriptions and curated guides register, brand, full sentences, idempotence and round labels.');
})().catch(e=>{console.error(e);process.exit(1)});
