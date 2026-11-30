'use strict';
/* ================= TASTATUR: Pfeiltasten in Auswahllisten ================= */
document.addEventListener('keydown',e=>{
  const r=e.target.closest && e.target.closest('[role="radio"]'); if(!r) return;
  if(!['ArrowDown','ArrowUp','ArrowRight','ArrowLeft'].includes(e.key)) return;
  const list=[...r.closest('[role="radiogroup"]').querySelectorAll('[role="radio"]')];
  const i=list.indexOf(r)+(e.key==='ArrowDown'||e.key==='ArrowRight'?1:-1);
  const n=list[(i+list.length)%list.length]; e.preventDefault(); n.click();
  const root=r.closest('.view')||document; const again=root.querySelector(`[role="radio"][data-src="${n.dataset.src}"]`); if(again) again.focus();
});

/* ================= FEHLERZUSTAND ================= */
window.addEventListener('error',()=>{
  if(document.getElementById('crashBanner')) return;
  const b=h(`<div id="crashBanner" class="banner" role="alert"><span aria-hidden="true">⚠</span><span>Da ist etwas schiefgelaufen.${Store.ok?' Dein Fortschritt ist gespeichert.':''} Lade die Seite bitte neu.</span></div>`);
  const m=document.getElementById('main'); if(m) m.prepend(b);
});

/* ================= ÄNDERUNGEN AUS ANDEREM TAB ================= */
function onExternalChange(){
  if(!current || document.body.classList.contains('in-session') || $('#overlayRoot .sheet-backdrop:not(.closing)')) return;
  if(current.id==='lernen') Learn.refreshAll();
  else if(current.id==='start' || current.id==='fortschritt') current.render({keepScroll:true, focus:false});
}
/* ================= START DER APP ================= */
(function init(){
  document.documentElement.lang='de';
  loadState();
  restoreSession();
  applyTheme();
  [Start.view, Learn.view, Practice.view, Exam.view, Progress.view].forEach(registerView);
  buildShell();
  /* Höhe der App-Leiste als Token, damit Kategorieüberschriften exakt andocken (keine Lücke, kein Durchscheinen) */
  const bar=$('.appbar'); const setBarH=()=>{ if(bar) document.documentElement.style.setProperty('--appbar-h', bar.offsetHeight+'px'); };
  setBarH(); window.addEventListener('resize', setBarH);
  updateStorageBanner();
  $('#brandBtn').addEventListener('click',()=>go('start'));
  $('#settingsBtn').addEventListener('click',openSettings);
  /* Lerngruppen-Link (U4): #runde=… – go() ersetzt den Hash danach durch den Bereich */
  const grp = takeGroupHash();
  const fromHash = grp===null ? location.hash.slice(1) : '';
  go(VIEWS.some(v=>v.id===fromHash) ? fromHash : 'start', {focus:false});
  window.addEventListener('hashchange',()=>{
    const g=takeGroupHash();
    if(g!==null){ try{ history.replaceState(null,'','#'+(current?current.id:'start')); }catch(e){} if(g) openGroupRound(g); return; }
    const id=location.hash.slice(1); if(current && id!==current.id && VIEWS.some(v=>v.id===id)) go(id);
  });
  if(grp) setTimeout(()=>openGroupRound(grp),250);
  else if(!S.settings.onboarded && !Object.keys(S.cards).length) setTimeout(()=>openOnboarding(0),250);
  registerOffline();
  requestPersistence();
})();

/* ================= OFFLINE & DAUERHAFTER SPEICHER ================= */
/* Service Worker nur in der ausgelieferten Website (dist/site), nicht in der Entwicklung und nicht per file:// */
function registerOffline(){
  if(!IS_BUILD || !('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
  window.addEventListener('load',()=>{
    navigator.serviceWorker.register('sw.js').then(reg=>{
      /* Installierte App bleibt auf dem iPad oft tagelang offen: beim Zurückholen nach einer neuen Fassung sehen */
      document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible') reg.update().catch(()=>{}); });
    }).catch(()=>{});
    /* Neuer Service Worker hat übernommen → prüfen, ob diese offene Seite älter ist als die neue Fassung */
    navigator.serviceWorker.addEventListener('controllerchange',()=>checkStaleBuild());
  });
}
/* Go-Live G4: stiller Update-Hinweis. Der Service Worker nennt seinen Cache nach dem Build-Hash (= BUILD_ID der Seite).
   Gibt es nach einem Wechsel nur noch einen Cache mit anderer Kennung, läuft hier eine ältere Fassung.
   Kein Zwangs-Neuladen: Sitzungen werden über core/session.js gerettet, der Nutzer entscheidet selbst. */
function checkStaleBuild(){
  if(!window.caches) return;
  caches.keys().then(keys=>{
    const ours=keys.filter(k=>k.startsWith('pruefungsreif-'));
    if(ours.length && !ours.includes('pruefungsreif-'+BUILD_ID)) showUpdateBar();
  }).catch(()=>{});
}
function showUpdateBar(){
  if(document.getElementById('updateBar')) return;
  const bar=h(`<div id="updateBar" class="update-bar" role="status"><span>Neue Version verfügbar</span><button class="btn primary update-go" type="button">Neu laden</button><button class="update-x" type="button" aria-label="Hinweis schließen">×</button></div>`);
  $(".update-go",bar).addEventListener('click',()=>{ try{ saveSession(); }catch(e){} location.reload(); });
  $('.update-x',bar).addEventListener('click',()=>bar.remove());
  document.body.appendChild(bar);
}
/* Browser bitten, den Lernstand nicht automatisch zu löschen (z. B. Safari nach 7 Tagen ohne Besuch).
   Erst wenn es Fortschritt gibt – Firefox fragt dafür nach, das soll nicht beim allerersten Öffnen passieren. */
function requestPersistence(){
  try{
    if(!Object.keys(S.cards).length || !navigator.storage || !navigator.storage.persist) return;
    navigator.storage.persisted().then(p=>{ if(!p) return navigator.storage.persist(); }).catch(()=>{});
  }catch(e){}
}
