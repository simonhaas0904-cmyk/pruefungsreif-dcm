'use strict';
/* ================= OVERLAYS (Sheets, Dialoge) ================= */
let lastFocus=null;
const REDUCED = ()=>window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/* Dialog mittig im Fenster.
   size: 's' (≈ 420 px, z. B. Datumsauswahl) · 'm' (Standard, ≈ 680 px) · 'l' (≈ 860 px, Einstellungen, Glossar) · 'xl' (≈ 1000 px)
   foot: optionales Element für die Fußzeile (Aktionen), cls: zusätzliche Klasse am Dialog. */
const SHEET_SIZES = {s:1, m:1, l:1, xl:1};
function openSheet(title, bodyEl, {onClose, size, foot, cls}={}){
  const swap=!!$('#overlayRoot .sheet-backdrop:not(.closing)');   /* Dialog ersetzt Dialog (z. B. Schritte der Einführung): kein erneutes Einblenden */
  closeSheet(true);
  /* Während einer laufenden Prüfung soll die Uhr nicht hinter einem Dialog weiterlaufen */
  if(typeof Exam!=='undefined' && Exam.active() && !Exam.run.pausedAt && current && current.id==='pruefung') Exam.pause();
  lastFocus=document.activeElement;
  const sz=SHEET_SIZES[size] ? size : 'm';
  const back = h(`<div class="sheet-backdrop${swap?' swap':''}"><div class="sheet dlg-${sz}${cls?' '+esc(cls):''}" role="dialog" aria-modal="true" aria-labelledby="sheetTitle">
    <div class="grabber" aria-hidden="true"></div>
    <div class="sheet-head"><h2 id="sheetTitle">${esc(title)}</h2><button class="icon-btn" type="button" id="sheetClose" aria-label="Schließen">${ico('close')}</button></div>
    <div class="sheet-body"></div></div></div>`);
  $('.sheet-body',back).appendChild(bodyEl);
  if(foot){ const f=h(`<div class="sheet-foot"></div>`); f.appendChild(foot); $('.sheet',back).appendChild(f); }
  back.addEventListener('click',e=>{ if(e.target===back) closeSheet(); });
  $('#sheetClose',back).addEventListener('click',()=>closeSheet());
  back._onClose = onClose;
  $('#overlayRoot').appendChild(back);
  if(swap) back.classList.add('open'); else requestAnimationFrame(()=>back.classList.add('open'));
  document.body.style.overflow='hidden';
  const app=$('.app'); if(app){ app.inert=true; app.setAttribute('aria-hidden','true'); }
  /* Nach unten wischen schließt den Dialog (Kopfzeile, nur Touch) */
  const sheet=$('.sheet',back); let y0=null, dy=0;
  const start=e=>{ if(e.pointerType==='mouse' || e.target.closest('button')) return; y0=e.clientY; dy=0; sheet.style.transition='none'; try{ sheet.setPointerCapture(e.pointerId); }catch(err){} };
  const move=e=>{ if(y0===null) return; dy=Math.max(0,e.clientY-y0); sheet.style.transform=`translateY(${dy}px)`; };
  const end=()=>{ if(y0===null) return; y0=null; sheet.style.transition=''; sheet.style.transform=''; if(dy>90) closeSheet(); };
  [$('.grabber',back),$('.sheet-head',back)].forEach(el=>el.addEventListener('pointerdown',start));
  sheet.addEventListener('pointermove',move); sheet.addEventListener('pointerup',end); sheet.addEventListener('pointercancel',end);
  setTimeout(()=>$('#sheetClose',back).focus(),20);
}
function closeSheet(instant){
  const back=$('#overlayRoot .sheet-backdrop:not(.closing)'); if(!back) return;
  back.classList.add('closing'); back.classList.remove('open');
  if(instant || REDUCED()) back.remove(); else setTimeout(()=>back.remove(),220);
  document.body.style.overflow='';
  const app=$('.app'); if(app){ app.inert=false; app.removeAttribute('aria-hidden'); }
  const lastId = lastFocus && lastFocus.id;
  if(back._onClose) back._onClose();
  /* Wurde der Auslöser beim Schließen neu gezeichnet (z. B. Start nach „Mein Einstieg“), per ID wiederfinden */
  const target = lastFocus && document.contains(lastFocus) ? lastFocus : (lastId ? document.getElementById(lastId) : null);
  if(target && target.focus) target.focus();
  /* War der Dialog über Mitternacht offen, jetzt den neuen Tag zeichnen (main.js) */
  if(typeof refreshIfNewDay==='function') refreshIfNewDay();
}
document.addEventListener('keydown',e=>{
  const back=$('#overlayRoot .sheet-backdrop:not(.closing)'); if(!back) return;
  if(e.key==='Escape'){ e.preventDefault(); closeSheet(); return; }
  if(e.key==='Tab'){ /* Fokus im Dialog halten */
    const f=[...back.querySelectorAll('button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"]),summary')].filter(x=>!x.disabled && x.tabIndex>=0 && x.offsetParent!==null);
    if(!f.length) return; const first=f[0], last=f[f.length-1];
    /* Fokus ist verloren gegangen (z. B. Auslöser im Dialog wurde neu gezeichnet): zurück in den Dialog */
    if(!back.contains(document.activeElement)){ e.preventDefault(); (e.shiftKey?last:first).focus(); }
    else if(e.shiftKey && document.activeElement===first){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && document.activeElement===last){ e.preventDefault(); first.focus(); }
  }
});

/* Laufende Sitzungen beenden, sonst schreiben sie sofort wieder in den leeren bzw. ersetzten Lernstand
   (Reset hier, Reset oder Import in einem anderen Tab) */
function endSessionsAfterReset(msg){
  Practice.flushSwipe && (Practice.busy=false, clearTimeout(Practice.swipeT));
  Practice.pendingG=null;   /* verzögerte Bewertung darf nicht in den neuen Lernstand geschrieben werden */
  Practice.queue=[]; Practice.idx=0; Practice.results=[];
  if(Exam.run){ clearInterval(Exam.tick); Exam.tick=null; Exam.lock(false); Exam.run=null; }
  clearSession(); if(msg) toast(msg); go('start',{focus:false});
}
