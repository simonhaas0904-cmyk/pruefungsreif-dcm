'use strict';
/* ================= ONBOARDING ================= */
const ONBOARD = [
  {t:'Willkommen bei Prüfungsreif', b:`<p class="ob-lead">Dein Trainer für die mündliche Prüfung in Digital Commerce Management.</p>
     <div class="ob-figs"><div><b>${TERMS.length}</b><span>Begriffe aus allen Fächern</span></div><div><b>${CAT_ORDER.length}</b><span>Themengebiete</span></div><div><b>${TERMS.reduce((a,t)=>a+(t.n?t.n.length:0),0)}</b><span>Nachfragen der Prüfer</span></div></div>
     <p class="fine ob-origin">${esc(HERKUNFT)} Mehr unter <b>Einstellungen › Über diese App</b>.</p>`},
  {t:'So lernst du am besten', b:`<ol class="ob-steps">
     <li><b>Üben</b><span>Die App fragt dich ab. Erst laut erklären, dann aufdecken und ehrlich bewerten. Wiederholungen plant sie automatisch.</span></li>
     <li><b>Prüfung</b><span>Simuliere das Gespräch mit Timer, Einstieg und Nachfragen. Das Protokoll zeigt deine Lücken.</span></li>
     <li><b>Lernen</b><span>Zum Nachschlagen und Stöbern, gefiltert nach Themengebiet.</span></li></ol>
     <p class="fine mt-3"><b>Kernthemen</b> sind besonders prüfungsrelevante Begriffe, ${KERN_QUELLE}. Die App fragt sie zuerst ab.</p>`},
  {t:'Wann ist deine Prüfung?', b:`<div class="ob-split"><div class="ob-split-text">
     <p>Mit Termin bekommst du jeden Tag ein machbares Ziel. Du kannst ihn später auf der Startseite ändern.</p>
     <p class="ob-date" id="obDateTxt" aria-live="polite"></p>
     <p class="fine mt-3">Dein Fortschritt bleibt nur in diesem Browser. Es gibt kein Konto und keinen Server.</p></div>
     <div id="obCal"></div></div>`},
  {t:'Dein Einstieg', profile:true, b:()=>`<p>Fast jede Prüfung beginnt mit dir: Unternehmen, Praxisprojekt, Bachelorarbeit. Hier gibt es keine Musterantwort – nur deine eigene.</p>
     <p class="fine mt-2">Ein paar Stichpunkte reichen. Die Simulation zeigt sie dir, nachdem du frei gesprochen hast. Ergänzen kannst du jederzeit unter <b>Start › Mein Einstieg</b>.</p>
     <div class="stack mt-3">${profileFieldsHTML(3)}</div>`}
];
function openOnboarding(step=0){
  const body=h(`<div class="ob ob-step-${step+1}"><div class="ob-body">${typeof ONBOARD[step].b==='function' ? ONBOARD[step].b() : ONBOARD[step].b}</div></div>`);
  const foot=h(`<div class="ob-actions"><div class="ob-dots" aria-hidden="true">${ONBOARD.map((_,i)=>`<span class="${i===step?'on':(i<step?'done':'')}"></span>`).join('')}</div>
    <div class="ob-btns"><button class="btn" type="button" id="obSkip">${step===0?'Überspringen':'Zurück'}</button>
    <button class="btn primary cta${step===ONBOARD.length-1?' ob-last':''}" type="button" id="obNext">${step===ONBOARD.length-1?'Los geht’s':'Weiter'}</button></div>
    <p class="sr-only" aria-live="polite">Schritt ${step+1} von ${ONBOARD.length}</p></div>`);
  let picked=S.settings.examDate||'';
  /* Auch beim Schließen per X/Esc im letzten Schritt den gewählten Termin behalten */
  const storeProfile = ONBOARD[step].profile ? bindProfileFields(body) : null;
  const finish=()=>{ S.settings.onboarded=true; if(picked && $('#obCal',body)) S.settings.examDate=picked; if(storeProfile) storeProfile(); save(); };
  openSheet(ONBOARD[step].t, body, {onClose:finish, size:'m', foot, cls:'dlg-ob'});
  /* Kalender direkt im Onboarding (kein zweites Sheet) */
  const host=$('#obCal',body);
  const show=()=>{ $('#obDateTxt',body).textContent = picked ? 'Prüfung am '+fmtDate(picked, true) : 'Noch kein Termin gewählt – geht auch später.'; };
  const mount=()=>{ host.innerHTML=''; host.appendChild(calendarEl({value:picked, onPick:iso=>{ picked=iso; mount(); show(); const b=host.querySelector('.cal-day.sel'); if(b) b.focus(); }})); };
  if(host){ mount(); show(); }
  $('#obSkip',foot).addEventListener('click',()=>{ if(storeProfile) storeProfile(); if(step===0) closeSheet(); else openOnboarding(step-1); });
  $('#obNext',foot).addEventListener('click',()=>{
    if(storeProfile) storeProfile();
    if(step<ONBOARD.length-1){ openOnboarding(step+1); return; }
    if(host && picked) S.settings.examDate=picked;
    closeSheet(); if(current && current.id==='start') current.render();
  });
  setTimeout(()=>$('#obNext',foot).focus(),30);
}

SETTINGS_EXT.push(()=>{
  const el=setRow({label:'Einführung', ctl:`<div><button class="btn" type="button">Einführung erneut ansehen</button></div>`});
  $('button',el).addEventListener('click',()=>openOnboarding(0));
  return el;
});
