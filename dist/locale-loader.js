'use strict';
// Load one full local language pack. The small shared term index preserves cross-language search/exclusions.
const localeRequests=new Map();
function ensureLocale(code){
 if(code==='en'||globalThis.DAILY_REPS_FULL_LOCALES?.[code])return Promise.resolve();
 if(!['nl','de','es','fr','it'].includes(code))return Promise.reject(Error('Unsupported language'));
 if(localeRequests.has(code))return localeRequests.get(code);
 const request=new Promise((resolve,reject)=>{
  const script=document.createElement('script');script.src=`locales/${code}.js?v=20261129-quality-rounds1`;
  script.onload=()=>{if(globalThis.DAILY_REPS_FULL_LOCALES?.[code])resolve();else{localeRequests.delete(code);reject(Error('Invalid language pack'));}};
  script.onerror=()=>{localeRequests.delete(code);script.remove();reject(Error('Language pack unavailable'));};document.head.appendChild(script);
 });localeRequests.set(code,request);return request;
}
