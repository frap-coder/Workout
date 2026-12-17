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
 de: [
  'Datenschutzerklärung',
  'Done in 20 speichert Plan, Ausrüstung, Einstellungen, Wiederholungen, Gewichte und Trainingsverlauf auf diesem Gerät, um deinen Fortschritt zu zeigen. Kein Konto, keine Werbung oder Nutzungsanalyse. Wir laden deine Trainingsdaten weder hoch noch verkaufen wir sie.',
  'Lösche lokale Daten in den Einstellungen. Exportierte Sicherungen bleiben erhalten, bis du die Dateien löschst. Es gelten die Datenschutzregeln deines Speicheranbieters.',
  'Bei der Videosuche erhält Google den Übungsnamen, aber kein Trainingsprotokoll.',
  'Der Webhost kann technische Anfragen verarbeiten. Google Play verarbeitet App-Installationen.',
  'Bei Datenschutzfragen nutze die bei Google Play angegebene E-Mail-Adresse des Entwicklers.',
  'Schließen'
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
 fr: [
  'Politique de confidentialité',
  'Done in 20 enregistre ton programme, ton matériel, tes réglages, tes répétitions, tes charges et ton historique sur cet appareil pour suivre tes progrès. Aucun compte, aucune publicité ni analyse d’utilisation. Nous ne transférons ni ne vendons tes données d’entraînement.',
  'Efface tes données locales dans les paramètres. Les sauvegardes exportées restent disponibles jusqu’à leur suppression. Les règles de confidentialité de ton service de stockage s’appliquent.',
  'Si tu cherches une vidéo, Google reçoit le nom de l’exercice, sans ton historique.',
  'L’hébergeur web peut traiter des requêtes techniques. Google Play gère les installations.',
  'Pour toute question de confidentialité, utilise l’adresse e-mail du développeur indiquée sur Google Play.',
  'Fermer'
 ],
 it: [
  'Informativa sulla privacy',
  'Done in 20 salva su questo dispositivo il piano, gli attrezzi, le impostazioni, le ripetizioni, i pesi e la cronologia per mostrarti i progressi. Nessun account, pubblicità o analisi di utilizzo. Non carichiamo né vendiamo i dati dei tuoi allenamenti.',
  'Cancella i dati locali nelle impostazioni. Le copie esportate restano finché non elimini i file. Valgono le regole sulla privacy del servizio di archiviazione.',
  'Se cerchi un video, Google riceve il nome dell’esercizio, senza la cronologia degli allenamenti.',
  'Il servizio di hosting può elaborare richieste tecniche. Google Play gestisce le installazioni.',
  'Per domande sulla privacy usa l’indirizzo e-mail dello sviluppatore indicato su Google Play.',
  'Chiudi'
 ]
};
function privacyNotice(code){
 const lang=Object.hasOwn(PRIVACY_COPY,code)?code:'en';
 const [title,local,erase,video,services,contact,close]=PRIVACY_COPY[lang];
 return {lang,title,close,html:`<div data-no-i18n lang="${lang}" class="privacy-notice"><h2>${title}</h2><p class="small muted">Done in 20 · frap-coder · 2026-12-17</p>${[local,erase,video,services,contact].map(text=>`<p>${text}</p>`).join('')}</div>`};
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
