'use strict';
/* ================= INSTALLATIONSHILFE (Go-Live G5) =================
   Safari löscht den Speicher von Websites, die 7 Tage nicht geöffnet wurden – nicht aber von Web-Apps auf dem Home-Bildschirm.
   Deshalb nach dem 2. Lerntag einmal eine Karte auf Start, die erklärt, wie man Prüfungsreif installiert.
   iPad (Safari): Teilen → Zum Home-Bildschirm. Mac-Safari: Ablage → Zum Dock hinzufügen. Chrome/Edge: eigener Knopf (beforeinstallprompt).
   Nicht in der installierten App, nicht im Artefakt, nicht per file://. Wegklickbar (settings.installHintDone), kommt nicht wieder. */
let installPrompt = null;
window.addEventListener('beforeinstallprompt', e=>{ e.preventDefault(); installPrompt=e; if(current && current.id==='start') Start.render(); });
window.addEventListener('appinstalled', ()=>{ installPrompt=null; S.settings.installHintDone=true; save(); });
function isInstalled(){
  try{ return navigator.standalone===true || window.matchMedia('(display-mode: standalone)').matches || window.matchMedia('(display-mode: minimal-ui)').matches; }catch(e){ return false; }
}
/* 'ipad' | 'mac' | 'prompt' | null */
function installKind(){
  if(isInstalled() || IN_ARTIFACT() || !/^https?:$/.test(location.protocol)) return null;
  const ua=navigator.userAgent||'', touchMac=/Macintosh/.test(ua) && navigator.maxTouchPoints>1;
  const safari=/Safari/.test(ua) && !/Chrome|CriOS|Chromium|Edg|FxiOS|Firefox|OPR/.test(ua);
  if(/iPad/.test(ua) || touchMac) return safari ? 'ipad' : null;   /* andere Browser auf dem iPad können nicht installieren */
  if(installPrompt) return 'prompt';
  if(/Macintosh/.test(ua) && safari) return 'mac';
  return null;
}
function installHintDue(){ return !S.settings.installHintDone && Object.keys(S.days).length>=2 && !!installKind(); }
function installStepsHTML(kind){
  if(kind==='ipad') return `<ol class="inst-steps"><li>Oben rechts auf <b>Teilen</b> tippen <span class="inst-ico" aria-hidden="true">${ico('share')}</span></li><li><b>Zum Home-Bildschirm</b> wählen</li><li>Mit <b>Hinzufügen</b> bestätigen</li></ol>`;
  if(kind==='mac') return `<ol class="inst-steps"><li>In der Menüleiste <b>Ablage</b> öffnen</li><li><b>Zum Dock hinzufügen</b> wählen</li><li>Mit <b>Hinzufügen</b> bestätigen</li></ol>`;
  return '';
}
function installCardHTML(){
  const kind=installKind(); if(!kind) return '';
  const where = kind==='ipad' ? 'auf deinen Home-Bildschirm' : kind==='mac' ? 'ins Dock' : 'als App';
  return `<section class="wcard inst-card" aria-labelledby="instH">
    <div class="inst-head"><h2 id="instH">Lege Prüfungsreif ${where} – dann bleibt dein Lernstand sicher</h2>
      <button class="inst-x" type="button" id="instClose" aria-label="Hinweis ausblenden">×</button></div>
    <p class="fine">Browser dürfen Daten von Websites löschen, die eine Weile nicht geöffnet wurden. Als App gilt das nicht – und sie startet auch ohne Internet.</p>
    ${kind==='prompt' ? `<div class="row mt-2"><button class="btn primary" type="button" id="instGo">Als App installieren</button></div>` : installStepsHTML(kind)}
  </section>`;
}
function bindInstallCard(el){
  const close=$('#instClose',el); if(close) close.addEventListener('click',()=>{ S.settings.installHintDone=true; save(); toast('Hinweis ausgeblendet'); Start.render(); });
  const goBtn=$('#instGo',el); if(goBtn) goBtn.addEventListener('click',async ()=>{
    if(!installPrompt) return; const p=installPrompt; installPrompt=null;
    try{ p.prompt(); const r=await p.userChoice; if(r && r.outcome==='accepted'){ S.settings.installHintDone=true; save(); } }catch(e){}
    Start.render();
  });
}
/* Einstellungen: dieselbe Anleitung jederzeit abrufbar (auch nachdem die Karte ausgeblendet wurde) */
SETTINGS_EXT.push(()=>{
  const kind=installKind(); if(!kind) return null;
  const el=setRow({label:'Als App installieren', hint:'Installiert bleibt dein Lernstand sicher vor dem automatischen Aufräumen des Browsers, und die App startet auch offline.',
    ctl: kind==='prompt' ? `<div><button class="btn" type="button" id="instSet">Als App installieren</button></div>` : installStepsHTML(kind)});
  const b=$('#instSet',el); if(b) b.addEventListener('click',async ()=>{ if(!installPrompt) return; const p=installPrompt; installPrompt=null; try{ p.prompt(); await p.userChoice; }catch(e){} b.disabled=true; });
  return el;
});
