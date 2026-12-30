'use strict';
// Local copy shared by the app and the independently accessible store notice.
// No request, analytics or user-supplied values are involved.
const PRIVACY_COPY = {
 en: [
  'Privacy policy',
  'Done in 20 saves your plan, equipment, settings, reps, weights and workout history on this device to track your progress. No account, ads or analytics. We do not upload or sell your workouts.',
  'Delete local data in Settings. Any backup you exported stays where you saved it until you delete the file. Your storage provider’s privacy rules apply.',
  'If you look up a video, Google receives the exercise name, not your workout log.',
  'The web host may process technical requests. Google Play handles app installations.',
  'For privacy questions, use the developer email listed on Google Play.',
  'Close'
 ],
 nl: [
  'Privacyverklaring',
  'Done in 20 bewaart je schema, materiaal, instellingen, herhalingen, gewichten en trainingen op dit apparaat om je voortgang te tonen. Geen account, advertenties of gebruiksanalyses. We uploaden of verkopen je trainingen niet.',
  'Wis je lokale gegevens via Instellingen. Een geëxporteerde back-up blijft bestaan tot je het bestand zelf verwijdert. De privacyregels van je opslagdienst gelden.',
  'Zoek je een video, dan ontvangt Google de naam van de oefening, zonder je trainingslogboek.',
  'De webhost kan technische verzoeken verwerken. Google Play verwerkt app-installaties.',
  'Gebruik voor privacyvragen het e-mailadres van de ontwikkelaar op Google Play.',
  'Sluiten'
 ],

 es: [
  'Política de privacidad',
  'Done in 20 guarda tu plan, material, ajustes, repeticiones, pesos e historial en este dispositivo para mostrar tu progreso. Sin cuenta, anuncios ni análisis de uso. No subimos ni vendemos tus datos de entrenamiento.',
  'Borra tus datos locales en Ajustes. Las copias exportadas se conservan hasta que elimines los archivos. Se aplican las normas de privacidad de tu proveedor de almacenamiento.',
  'Si buscas un vídeo, Google recibe el nombre del ejercicio, sin tu historial.',
  'El servicio de alojamiento web puede procesar solicitudes técnicas. Google Play gestiona las instalaciones.',
  'Para consultas sobre privacidad, escribe al correo del desarrollador que figura en Google Play.',
  'Cerrar'
 ],


};
function privacyNotice(code){
 const lang=Object.hasOwn(PRIVACY_COPY,code)?code:'en';
 const [title,local,erase,video,services,contact,close]=PRIVACY_COPY[lang];
 const native=typeof isNativeApp==='function'&&isNativeApp();
 const paragraphs=native?[local,erase.split('. ')[0]+'.',video,services.split('. ').at(-1),contact]:[local,erase,video,services,contact];
 return {lang,title,close,html:`<div data-no-i18n lang="${lang}" class="privacy-notice"><h2>${title}</h2><p class="small muted">Done in 20 · frap-coder · 2026-12-17</p>${paragraphs.map(text=>`<p>${text}</p>`).join('')}</div>`};
}
function privacyButton(){
 const {title,lang}=privacyNotice(currentLanguage());
 return `<button type="button" class="text-button" data-no-i18n lang="${lang}" data-action="privacy">${title}</button>`;
}
function showPrivacy(){
 const {title,html,close,lang}=privacyNotice(currentLanguage());
 modal(html+`<button class="primary" data-no-i18n lang="${lang}" data-action="close">${close}</button>`);
 const box=document.querySelector('#modal');
 box.setAttribute('aria-label',title);
 box.scrollTop=0;
 box.querySelector?.('[data-action="close"]')?.focus({preventScroll:true});
}
document.addEventListener('click',e=>{
 if(e.target.closest?.('[data-action="privacy"]'))showPrivacy();
});
