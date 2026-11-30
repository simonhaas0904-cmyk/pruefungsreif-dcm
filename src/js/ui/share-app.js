'use strict';
/* ================= APP WEITERGEBEN (U5) =================
   Adresse (APP_URL, G1) als QR-Code (offline erzeugt, ui/qr.js) und als Link zum Kopieren/Teilen,
   dazu ein druckbares A4-Plakat über window.print (nicht im Artefakt: dort ist Drucken gesperrt). */
function openShareApp(){
  const body=h(`<div class="share-app">
    <div class="share-qr">${qrSVG(APP_URL, {label:'QR-Code mit der Adresse der App'})}</div>
    <div class="share-txt">
      <p>Zeig den Code im Hörsaal oder schick den Link in den Kurs-Chat. Wer ihn scannt, öffnet die App im Browser – kostenlos, ohne Konto. Auf dem iPad über <b>Teilen › Zum Home-Bildschirm</b> installieren.</p>
      <label class="grp-link"><span class="label">Adresse</span><input type="text" readonly value="${esc(APP_URL)}" id="shareUrl"></label>
      <p class="fine" id="shareStatus" aria-live="polite"></p>
      <p class="fine">Jede Person hat ihren eigenen Lernstand auf dem eigenen Gerät. Weitergegeben wird nur die Adresse.</p>
    </div></div>`);
  const foot=h(`<div class="row grp-foot">
    ${navigator.share?`<button class="btn" type="button" id="shareGo">${ico('share')}Teilen</button>`:''}
    <button class="btn" type="button" id="shareCopy">Link kopieren</button>
    ${IN_ARTIFACT()?'':`<button class="btn primary cta" type="button" id="sharePrint">Plakat drucken</button>`}</div>`);
  const inp=$('#shareUrl',body), st=$('#shareStatus',body);
  inp.addEventListener('focus',()=>inp.select());
  $('#shareCopy',foot).addEventListener('click',()=>copyText(APP_URL, inp, st, 'Link kopiert.'));
  const sg=$('#shareGo',foot); if(sg) sg.addEventListener('click',()=>{ navigator.share({title:'Prüfungsreif DCM', text:'Lern-App für die mündliche DCM-Prüfung:', url:APP_URL}).catch(()=>{}); });
  const pr=$('#sharePrint',foot); if(pr) pr.addEventListener('click',printSharePoster);
  openSheet('App weitergeben', body, {size:'m', foot, cls:'dlg-share'});
}
/* A4-Plakat: eigenes Element nur für den Druck, danach wieder entfernt */
function printSharePoster(){
  const old=document.getElementById('printPoster'); if(old) old.remove();
  const el=h(`<div id="printPoster" class="print-poster">
    <p class="pp-eyebrow">Digital Commerce Management · mündliche Prüfung</p>
    <h1>Prüfungsreif DCM</h1>
    <p class="pp-lead">Begriffe üben, Prüfungsgespräch simulieren, Lücken finden – kostenlos, ohne Konto, läuft auch offline.</p>
    <div class="pp-qr">${qrSVG(APP_URL, {label:'QR-Code mit der Adresse der App'})}</div>
    <p class="pp-url">${esc(APP_URL.replace(/^https:\/\//,''))}</p>
    <ul class="pp-list"><li>${TERMS.length} Begriffe in ${CAT_ORDER.length} Themengebieten</li><li>Prüfungssimulation mit Nachfragen</li><li>Lernstand bleibt auf deinem Gerät</li><li>iPad: Teilen › Zum Home-Bildschirm</li></ul>
    <p class="pp-fine">${esc(HERKUNFT)}</p></div>`);
  document.body.appendChild(el);
  const done=()=>{ el.remove(); window.removeEventListener('afterprint',done); };
  window.addEventListener('afterprint',done);
  setTimeout(()=>{ try{ window.print(); }catch(e){ done(); } },60);
}
SETTINGS_EXT.push(()=>{
  const el=setRow({label:'App weitergeben', hint:'QR-Code und Link für den Hörsaal oder den Kurs-Chat, auch als Plakat zum Drucken.',
    ctl:`<div><button class="btn" type="button">${ico('share')}QR-Code zeigen</button></div>`});
  $('button',el).addEventListener('click',openShareApp);
  return el;
});
