'use strict';
// Direct access for Google Play. The app itself uses showPrivacy(), even offline.
const languagePicker = document.querySelector('#language');
let selected;
try { selected = localStorage.getItem('daily-reps-language'); } catch {}
const browserLanguage = navigator.language.split('-')[0];
function displayNotice(code) {
 const notice = privacyNotice(code);
 document.documentElement.lang = notice.lang;
 document.title = notice.title + ' · Done in 20';
 document.querySelector('#notice').innerHTML = notice.html;
 languagePicker.value = notice.lang;
}
languagePicker.addEventListener('change',()=>displayNotice(languagePicker.value));
displayNotice(Object.hasOwn(PRIVACY_COPY,selected) ? selected : browserLanguage);
