const fs=require('fs'),vm=require('vm'),path=require('path');
const c=vm.createContext({});for(const file of ['data.js','locales.js'])vm.runInContext(fs.readFileSync('dist/'+file,'utf8'),c);
const sources=vm.runInContext('[...new Set([...Object.values(MOVES).flatMap(m=>[m.name,m.pattern]),...Object.values(MUSCLE_GROUPS),...EQUIPMENT,...EXCLUSION_SUGGESTIONS].filter(Boolean))]',c);
const packs=c.DAILY_REPS_TRANSLATIONS,terms={};fs.mkdirSync('dist/locales',{recursive:true});
for(const [code,pack]of Object.entries(packs)){
 terms[code]=Object.fromEntries(sources.filter(s=>typeof pack[s]==='string').map(s=>[s,pack[s]]));
 fs.writeFileSync(path.join('dist/locales',code+'.js'),'globalThis.DAILY_REPS_TRANSLATIONS??={};Object.assign(globalThis.DAILY_REPS_TRANSLATIONS['+JSON.stringify(code)+']??={},'+JSON.stringify(pack)+');globalThis.DAILY_REPS_FULL_LOCALES??={};globalThis.DAILY_REPS_FULL_LOCALES['+JSON.stringify(code)+']=true;\n');
}
fs.writeFileSync('dist/locale-terms.js','// Canonical translated search/exclusion terms only; full copy loads per language.\nglobalThis.DAILY_REPS_TRANSLATIONS='+JSON.stringify(terms)+';\n');
console.log('Split local language packs; term index:',fs.statSync('dist/locale-terms.js').size,'bytes');
