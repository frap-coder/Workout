'use strict';
const assert=require('node:assert/strict'),fs=require('fs'),{harness}=require('./release.cjs');
(async()=>{const h=harness();await h.run('bootReady');const fixtures=JSON.parse(fs.readFileSync('scripts/language-quality-fixtures.json','utf8'));
for(const f of fixtures){h.context.f=f;h.run('chooseLanguage(f.language)');assert.equal(h.run('translateText(f.source)'),f.expected,f.language+': '+f.source);}
for(const language of ['nl','de','fr','es','it']){h.context.language=language;h.run('chooseLanguage(language)');assert(!h.run('completedRoundsText(1)').includes('{count}'));assert.equal(h.run('translateText("Push / Pull / Lower")'),'Push / Pull / Lower');assert.equal(h.run('translateText("Examples")'),'Examples');}
h.run('chooseLanguage("nl")');assert.equal(h.run('translateText(translateText(MUSCLE_GROUPS.squat))'),h.run('translateText(MUSCLE_GROUPS.squat)'));assert.equal(h.run('completedRoundsText(1)'),'1 afgeronde ronde');assert.equal(h.run('completedRoundsText(2)'),'2 afgeronde rondes');
console.log('PASS '+fixtures.length+' approved semantic regressions across five translated languages; singular/plural rounds, protected names and Dutch idempotence');
})().catch(e=>{console.error(e);process.exit(1)});
