'use strict';
/* ================= EINSTELLUNGEN =================
   Web-Dialog (breit): je Abschnitt eine Zeile – links Titel und Erklärung (.set-meta), rechts die Bedienelemente (.set-ctl).
   setRow() baut eine solche Zeile; weitere Abschnitte hängen sich über SETTINGS_EXT ein. */
const SETTINGS_EXT = [];   /* weitere Abschnitte hängen sich hier ein */
function setRow({label, labelId, hint, ctl, cls}){
  return h(`<div class="setting set-row${cls?' '+cls:''}"><div class="set-meta"><span class="label"${labelId?` id="${labelId}"`:''}>${label}</span>${hint?`<span class="hint">${hint}</span>`:''}</div>
    <div class="set-ctl">${ctl}</div></div>`);
}
function openSettings(){
  const body = h(`<div class="set-list"></div>`);
  const theme = setRow({label:'Darstellung', labelId:'themeLbl', ctl:`<div class="seg" role="group" aria-labelledby="themeLbl">
      <button type="button" data-t="system">System</button><button type="button" data-t="light">Hell</button><button type="button" data-t="dark">Dunkel</button>
    </div>`});
  const syncTheme=()=>theme.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed', b.dataset.t===S.settings.theme));
  theme.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{ S.settings.theme=b.dataset.t; applyTheme(); save(); syncTheme(); }));
  syncTheme(); body.appendChild(theme);
  SETTINGS_EXT.forEach(fn=>{ const el=fn(); if(el) body.appendChild(el); });

  const reset = setRow({label:'Lernstand zurücksetzen', cls:'set-danger',
    hint:'Löscht deinen gesamten Fortschritt in diesem Browser. Einstellungen bleiben erhalten.',
    ctl:`<div><button class="btn danger" type="button" id="resetAll">Fortschritt zurücksetzen</button></div>`});
  /* Zweistufige Bestätigung im Dialog statt confirm() (wird im Artefakt blockiert) */
  const rb=$('#resetAll',reset); const LABEL='Fortschritt zurücksetzen'; let armed=false, armedAt=0, tm=null, iv=null;
  const disarm=()=>{ armed=false; clearTimeout(tm); clearInterval(iv); rb.textContent=LABEL; rb.classList.remove('armed'); };
  rb.addEventListener('click',()=>{
    if(armed && Date.now()-armedAt<400) return;   /* Doppelklick ersetzt keine Bestätigung */
    if(!armed){ armed=true; armedAt=Date.now(); rb.classList.add('armed'); let s=4; rb.textContent=`Sicher? Nochmal tippen (${s} s)`;
      iv=setInterval(()=>{ s--; if(s>0) rb.textContent=`Sicher? Nochmal tippen (${s} s)`; },1000); tm=setTimeout(disarm,4000); return; }
    disarm(); resetAllProgress(); endSessionsAfterReset('Fortschritt zurückgesetzt');
  });
  body.appendChild(reset);
  const foot = h(`<p class="fine">Prüfungsreif ${APP_VERSION} · Inhalte Stand ${CONTENT_STAND}</p>`);
  openSheet('Einstellungen', body, {size:'l', foot, cls:'dlg-settings'});
}
