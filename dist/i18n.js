'use strict';
// Translate presentation only: movement IDs, stored names, equipment values and logs remain canonical.
const APP_LANGUAGES={en:'English',nl:'Nederlands',es:'Español'};
const LANGUAGE_LOCALES={en:'en-GB',nl:'nl-NL',es:'es-ES'};
const BRAND_COPY={
 en:['About Done in 20','WELCOME TO DONE IN 20'],
 nl:['Over Done in 20','WELKOM BIJ DONE IN 20'],

 es:['Acerca de Done in 20','TE DAMOS LA BIENVENIDA A DONE IN 20'],


};
const LANGUAGE_KEY='daily-reps-language';
let rememberedLanguage='en';try{const saved=localStorage.getItem(LANGUAGE_KEY);if(Object.hasOwn(APP_LANGUAGES,saved))rememberedLanguage=saved;}catch{}
const fitnessFamilyLabels=new Set([...Object.values(MOVEMENT_FAMILIES).map(f=>f.label),...Object.values(MOVES).map(m=>m.name)]);
const translatedNodes=new WeakMap(),translatedAttributes=new WeakMap(),searchSources=new WeakMap(),phraseMatchers={};
function currentLanguage(){return Object.hasOwn(APP_LANGUAGES,state.language)?state.language:rememberedLanguage;}
function languageLocale(){return LANGUAGE_LOCALES[currentLanguage()];}
function languageChosen(){return Object.hasOwn(APP_LANGUAGES,state.language)||(()=>{try{return Object.hasOwn(APP_LANGUAGES,localStorage.getItem(LANGUAGE_KEY));}catch{return false;}})();}
function translationPack(){return (globalThis.DAILY_REPS_TRANSLATIONS||{})[currentLanguage()]||{};}
// Full-message keys preserve sentence meaning; variables are inserted after translation.
function message(source,values={}){const template=currentLanguage()==='en'?source:translationPack()[source]||source;return template.replace(/\{([a-zA-Z]+)\}/g,(token,key)=>Object.hasOwn(values,key)?String(values[key]):token);}
function localizedText(value){return `<span data-no-i18n>${esc(value)}</span>`;}
function targetCaption(m){return translateText(m?.reps||'');}
function translateText(value){
 const text=String(value??''),pack=translationPack();if(currentLanguage()==='en'||!text.trim())return text;
 const trimmed=text.trim();
 if(/done in 20/i.test(trimmed)){
  const [about,welcome]=BRAND_COPY[currentLanguage()];
  return text.replace('About Done in 20',about).replace('WELCOME TO DONE IN 20',welcome);
 }if(fitnessFamilyLabels.has(trimmed)||['en','nl','es','Done in 20'].includes(trimmed))return text;
 const perSide=trimmed.match(/^(\d+(?:[–—-]\d+)?)\s*(sec)?\s*\/\s*side$/i);if(perSide)return text.replace(trimmed,message(perSide[2]?'{count} sec per side':'{count} per side',{count:perSide[1]}));
 const lang=currentLanguage(),full=!!globalThis.DAILY_REPS_FULL_LOCALES?.[lang];
 let cache=phraseMatchers[lang];if(!cache||cache.pack!==pack||cache.full!==full)cache=phraseMatchers[lang]={pack,full,outputs:new Set(Object.values(pack)),matcher:null};
 if(cache.outputs.has(trimmed))return text;
 if(Object.prototype.hasOwnProperty.call(pack,trimmed))return text.replace(trimmed,pack[trimmed]);
 // Include translated phrases as protected matches. Repainting an already translated
 // status must never translate words inside that phrase a second time.
 if(!cache.matcher){
  // Prefix lookup avoids compiling a multi-megabyte expression on mobile.
  const root=cache.matcher=new Map();
  for(const key of new Set([...Object.keys(pack),...Object.values(pack),...fitnessFamilyLabels])){
   if(typeof key!=='string'||key.length<2||!/[A-Za-z]/.test(key)||['en','nl','es','Done in 20'].includes(key))continue;
   let branch=root;
   for(const letter of key){
    if(!branch.has(letter))branch.set(letter,new Map());
    branch=branch.get(letter);
   }
   branch.value=fitnessFamilyLabels.has(key)?key:pack[key]??key;
  }
 }
 const letters=Array.from(text),word=/[\p{L}\p{N}_]/u,bound=/[\p{L}\p{N}_-]/u;
 let output='';
 for(let i=0;i<letters.length;){
  let branch=cache.matcher,end=i+1,result=letters[i];
  if(!word.test(letters[i])||!bound.test(letters[i-1]||'')){
   for(let j=i;j<letters.length;j++){
    branch=branch.get(letters[j]);if(!branch)break;
    if(branch.value&&(!word.test(letters[j])||!bound.test(letters[j+1]||''))){
     end=j+1;result=branch.value;
    }
   }
  }
  output+=result;i=end;
 }
 return output;
}
function translateDOM(root=document.body){
 if(!root||!document.createTreeWalker)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
 while((n=walker.nextNode())){if(n.parentElement?.closest('script,style,textarea,[data-no-i18n]'))continue;const old=translatedNodes.get(n),source=old&&n.nodeValue===old.output?old.source:n.nodeValue,output=translateText(currentLanguage()!=='en'&&n.parentElement?.tagName==='BUTTON'&&source.trim()==='Back'?'Go back':source);translatedNodes.set(n,{source,output});if(n.nodeValue!==output)n.nodeValue=output;}
 for(const el of root.querySelectorAll('[aria-label],[placeholder],[title],[alt],option,[data-search]')){
  if(el.closest('[data-no-i18n]'))continue;
  // A translated option must never change the value submitted by a form.
  if(el.tagName==='OPTION'&&!el.hasAttribute('value')){const old=translatedNodes.get(el.firstChild);el.setAttribute('value',old?.source??el.textContent);}
  let saved=translatedAttributes.get(el);if(!saved){saved={};translatedAttributes.set(el,saved);}
  for(const attr of ['aria-label','placeholder','title','alt'])if(el.hasAttribute(attr)){const value=el.getAttribute(attr),old=saved[attr],source=old&&value===old.output?old.source:value,output=translateText(source);saved[attr]={source,output};if(value!==output)el.setAttribute(attr,output);}
  if(el.hasAttribute('data-search')){const value=el.getAttribute('data-search');let base=searchSources.get(el);if(!base){base=el.getAttribute('data-search-source')||value;searchSources.set(el,base);}const translated=translateText(base);el.setAttribute('data-search',norm(base+' '+translated));}
 }
 if(document.documentElement)document.documentElement.lang=currentLanguage();
 document.title='Done in 20';
 const description=document.querySelector('meta[name="description"]');if(description)description.setAttribute('content',translateText('20-minute circuits with equipment filters, rep tracking and rolling or fixed schedules.'));
}
function chooseLanguage(code){
 if(!Object.hasOwn(APP_LANGUAGES,code))return Promise.resolve();
 const previous=currentLanguage();
 const store=next=>{rememberedLanguage=next;state.language=next;try{localStorage.setItem(LANGUAGE_KEY,next);}catch{}persist();};
 // Persist the user's intent immediately: reloading while the local pack loads keeps the choice.
 store(code);
 if(typeof ensureLocale==='function'&&code!=='en'&&!globalThis.DAILY_REPS_FULL_LOCALES?.[code])return ensureLocale(code).then(()=>translateDOM()).catch(error=>{store(previous);translateDOM();throw error;});
 translateDOM();return Promise.resolve();
}
function languageSelector(){return `<section class="section language-settings"><h2>Language</h2><label for="app-language">App language</label><select id="app-language" data-language-selector data-no-i18n>${Object.entries(APP_LANGUAGES).map(([code,label])=>`<option value="${code}" ${currentLanguage()===code?'selected':''}>${label}</option>`).join('')}</select></section>`;}
function languageSetup(){return `<section class="onboarding language-setup"><div class="setup-heading"><span class="eyebrow">WELCOME TO DONE IN 20 · 1 / 6</span><h1>Choose your language</h1><p class="muted">You can change this later in Settings.</p></div><section class="section"><div class="language-choices" role="group" aria-label="App language">${Object.entries(APP_LANGUAGES).map(([code,label])=>`<button data-action="choose-language" data-code="${code}" data-no-i18n aria-pressed="${currentLanguage()===code}" class="${currentLanguage()===code?'selected':''}">${label}</button>`).join('')}</div><button class="primary" data-action="language-continue">Continue</button></section></section>`;}
document.addEventListener('change',async e=>{if(e.target.matches?.('[data-language-selector]')){e.target.disabled=true;try{await chooseLanguage(e.target.value);}catch{toast('Could not load this language. Please try again.');}render();}});
document.addEventListener('click',async e=>{
 const b=e.target.closest?.('[data-action]');if(!b||b.disabled)return;
 if(b.dataset.action==='choose-language'){
  const controls=[...document.querySelectorAll('[data-action=choose-language],[data-action=language-continue]')];controls.forEach(el=>el.disabled=true);
  try{await chooseLanguage(b.dataset.code);document.querySelectorAll('[data-action=choose-language]').forEach(el=>{const selected=el.dataset.code===currentLanguage();el.setAttribute('aria-pressed',selected);el.classList.toggle('selected',selected);});}catch{toast('Could not load this language. Please try again.');}finally{controls.forEach(el=>el.disabled=false);}
 }
 if(b.dataset.action==='language-continue'){await chooseLanguage(currentLanguage());render();}
});
if(typeof MutationObserver!=='undefined'&&document.body){
 const observer=new MutationObserver(()=>{observer.disconnect();translateDOM();observer.observe(document.body,{childList:true,subtree:true,characterData:true});});
 observer.observe(document.body,{childList:true,subtree:true,characterData:true});
}

function movementSearchText(m){const fields=[m.name,MUSCLE_GROUPS[m.group]||'',m.pattern||''];return fields.concat(Object.values(globalThis.DAILY_REPS_TRANSLATIONS||{}).flatMap(pack=>fields.map(text=>pack[text]||text))).join(' ');}

let exclusionIndex=null;
function canonicalExclusion(value){
 if(!exclusionIndex){exclusionIndex=new Map();const fields=[...new Set([...Object.values(MOVES).flatMap(m=>[m.name,m.pattern]),...Object.values(MUSCLE_GROUPS),...EXCLUSION_SUGGESTIONS].filter(Boolean))];for(const text of fields)exclusionIndex.set(norm(text),text);for(const pack of Object.values(globalThis.DAILY_REPS_TRANSLATIONS||{}))for(const text of fields){const key=norm(pack[text]||'');if(key&&!exclusionIndex.has(key))exclusionIndex.set(key,text);}}
 return exclusionIndex.get(norm(value))||value;
}
