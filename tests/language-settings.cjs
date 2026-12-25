'use strict';
const assert=require('node:assert/strict'),fs=require('fs'),{harness}=require('./release.cjs');
(async()=>{
 const h=harness();await h.run('bootReady');
 assert.deepEqual(Array.from(h.run('Object.keys(APP_LANGUAGES)')),['en','nl','es']);
 assert.deepEqual(Array.from(h.run('Object.keys(PRIVACY_COPY)')),['en','nl','es']);
 for(const [lang,heading,offline,bodyweight,exportLabel] of [
  ['en','Backups & recovery','Offline copy ready','Bodyweight','Last export:'],
  ['nl','Back-ups en herstel','Offlineversie gereed','Lichaamsgewicht','Laatste export:'],
  ['es','Copias de seguridad y recuperación','Versión sin conexión lista','Peso corporal','Última exportación:']
 ]){
  h.context.lang=lang;await h.run('chooseLanguage(lang)');
  h.run('offlineStatus="Offline copy ready";profile().lastExportAt=Date.UTC(2026,10,2)');
  assert.equal(h.run('translateText("Backups & recovery")'),heading);
  h.context.heading=heading;assert.equal(h.run('translateText(translateText(heading))'),heading);
  assert(h.run('runtimeStatus()').includes(offline));
  assert(!h.run('settings()').includes('always available'));
  const html=h.run('reliabilitySettings()');assert(html.includes(exportLabel));assert(!html.includes('Last export:')||lang==='en');
  h.run('openSetup()');const tile=h.run('equipmentTiles(["Bodyweight"],setupDraft)');
  assert(!/always available|altijd beschikbaar|siempre disponible/i.test(tile));
  h.context.tile=tile;assert(h.run('translateText(tile)').includes(bodyweight));
  // Repeated translated runtime updates, mixed with counters, must be idempotent.
  for(const source of ['Online · Offline copy ready','Saved locally · recovery copy ready','Backups & recovery','10 sessions this week · Rolling plan']){
   h.context.source=source;assert.equal(h.run('translateText(translateText(source))'),h.run('translateText(source)'));
  }
 }
 const saved=h.run('JSON.stringify(state)');
 for(const legacy of ['de','fr','it']){
  const value=JSON.parse(saved);value.language=legacy;const migrated=harness({'daily-reps-engine-v2':JSON.stringify(value),'daily-reps-language':legacy});await migrated.run('bootReady');
  assert.equal(migrated.run('currentLanguage()'),'en');
  assert.equal(migrated.run('JSON.stringify(state.profiles)'),JSON.stringify(value.profiles));
  assert(!fs.existsSync(`dist/locales/${legacy}.js`));
 }
 assert(!/locales\/(de|fr|it)\.js/.test(fs.readFileSync('dist/sw.js','utf8')));
 console.log('PASS: three language choices, legacy profile migration, localized runtime/backup dates, equipment labels and repeated translation.');
})().catch(error=>{console.error(error);process.exit(1);});
