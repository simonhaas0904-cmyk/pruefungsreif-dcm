'use strict';
/* ================= SPEICHER (immer gekapselt) ================= */
const Store = {
  ok: true,
  probe(){ try{ const k='__pr_probe'; localStorage.setItem(k,'1'); localStorage.removeItem(k); return true; }catch(e){ this.ok=false; return false; } },
  /* Nur ein fehlgeschlagener Zugriff zählt als „Speichern geht nicht“ – unlesbarer Inhalt ist kein Speicherproblem */
  get(key, fallback){ let v; try{ v = localStorage.getItem(key); }catch(e){ this.ok=false; return fallback; } if(v==null) return fallback; try{ return JSON.parse(v); }catch(e){ return fallback; } },
  /* Klappt Schreiben wieder (z. B. nach vollem Speicher), verschwindet der Hinweis */
  set(key, val){ try{ localStorage.setItem(key, JSON.stringify(val)); this.ok=true; return true; }catch(e){ this.ok=false; return false; } },
  raw(key){ try{ return localStorage.getItem(key); }catch(e){ return null; } }
};
const STORE_KEY = 'pruefungsreif_v1';

/* Lokales Datum als JJJJ-MM-TT (nicht UTC: sonst ist zwischen 0 und 2 Uhr noch „gestern“ wählbar) */
function localISO(d=new Date()){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function today(){ const d=new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset()*60000)/864e5); }
function defaultState(){ return { v:1, cards:{}, days:{}, exams:[], del:{}, resetAt:0, settings:{ theme:'system', onboarded:false, examDate:'', guideOpen:true } }; }
let S = defaultState();

function loadState(){
  Store.probe();
  const saved = Store.get(STORE_KEY, null);
  /* Unlesbarer Lernstand: Rohtext einmalig beiseitelegen, bevor der nächste Speichervorgang ihn überschreibt */
  if(saved===null){ const raw=Store.raw(STORE_KEY); if(raw && raw!=='null' && Store.raw(STORE_KEY+'_defekt')==null){ try{ localStorage.setItem(STORE_KEY+'_defekt', raw); }catch(e){} } }
  if(saved && typeof saved==='object' && !Array.isArray(saved)){
    S = Object.assign(defaultState(), saved);
    S.settings = Object.assign(defaultState().settings, saved.settings||{});
    S.cards = saved.cards || {}; S.days = saved.days || {}; S.exams = Array.isArray(saved.exams) ? saved.exams : [];
  } else {
    /* Migration aus der Vorversion (Karteikasten: gewusst / nochmal je Titel-Slug) */
    const old = Store.get('dcm_status', null);
    if(old && typeof old==='object'){
      const d = today();
      Object.entries(old).forEach(([id,st])=>{
        if(!BY_ID[id]) return;
        if(st==='known') S.cards[id] = {b:3, due:d+7, seen:1, ok:1, ng:0, last:d};
        if(st==='review') S.cards[id] = {b:1, due:d, seen:1, ok:0, ng:1, last:d};
      });
    }
  }
  /* Karten, die es nicht mehr gibt, ignorieren wir einfach (kein Löschen fremder Daten) */
  if(!S.del || typeof S.del!=='object') S.del={};
  S.resetAt = +S.resetAt || 0;
}
/* ---- Speichern mit Zusammenführen (mehrere Tabs/Fenster überschreiben sich nicht) ----
   Jede Karte trägt einen Zeitstempel u; beim Speichern gewinnt pro Karte der neuere Stand.
   Lerntage werden als Zuwachs (pendingDays) addiert, Simulationen nach Zeitstempel vereinigt.
   resetAt (Reset oder Import) und del[id] (einzelne Karte zurückgesetzt) wirken als Löschmarken. */
let pendingDays={};
function mergeState(base, mine, preferBaseSettings){
  if(!base || typeof base!=='object' || typeof base.cards!=='object') return mine;
  const out = Object.assign(defaultState(), base, mine);
  out.settings = preferBaseSettings ? Object.assign({}, mine.settings, base.settings||{}) : mine.settings;
  const bR=+base.resetAt||0, mR=+mine.resetAt||0;
  /* Eigener Reset bzw. Import ist jünger als der gespeicherte Stand: eigener Stand gilt vollständig */
  if(mR > bR) return out;
  /* Gespeicherter Reset/Import ist jünger: von uns zählen nur Änderungen danach */
  const after = bR > mR ? bR : 0;
  out.resetAt = bR;
  const del = Object.assign({}, base.del||{}); Object.entries(mine.del||{}).forEach(([k,v])=>{ if(v>after && !(del[k]>=v)) del[k]=v; }); out.del = del;
  const bc = base.cards||{}, mc = mine.cards||{}, cards = {};
  new Set([...Object.keys(bc), ...Object.keys(mc)]).forEach(id=>{
    let a=bc[id], b=mc[id];
    if(b && after && (+b.u||0) <= after) b=null;
    let r = !a ? b : !b ? a : ((+b.u||0) >= (+a.u||0) ? b : a);
    if(r && del[id] && (+r.u||0) <= del[id]) r=null;
    if(r) cards[id]=r;
  });
  out.cards = cards;
  /* Lerntage: gespeicherter Stand plus eigener, noch nicht geschriebener Zuwachs */
  const days = Object.assign({}, (base.days && typeof base.days==='object') ? base.days : {});
  Object.entries(pendingDays).forEach(([d,n])=>{ days[d]=(+days[d]||0)+n; });
  out.days = days;
  const ex = {};
  (Array.isArray(base.exams)?base.exams:[]).forEach(e=>{ if(e && typeof e.ts==='number') ex[e.ts]=e; });
  (mine.exams||[]).forEach(e=>{ if(e && typeof e.ts==='number' && e.ts>after) ex[e.ts]=e; });
  out.exams = Object.values(ex).sort((x,y)=>x.ts-y.ts).slice(-30);
  /* Eigene Einstiegs-Notizen (S.profile): der neuere Stand gewinnt (Zeitstempel u) */
  const bp=base.profile, mp=mine.profile;
  out.profile = !bp ? mp : !mp ? bp : ((+mp.u||0) >= (+bp.u||0) ? mp : bp);
  if(!out.profile) delete out.profile;
  return out;
}
let saveTimer=null;
function flush(){
  clearTimeout(saveTimer); saveTimer=null;
  const stored = Store.get(STORE_KEY, null);
  S = mergeState(stored, S, false);
  pendingDays = {};
  Store.set(STORE_KEY, S); updateStorageBanner();
}
function save(){ clearTimeout(saveTimer); saveTimer=setTimeout(flush,150); }
/* Sofort schreiben, wenn der Tab verlassen oder geschlossen wird */
window.addEventListener('pagehide', ()=>{ if(saveTimer) flush(); });
document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='hidden' && saveTimer) flush(); });
/* Ein anderer Tab hat gespeichert: Stand übernehmen und Anzeige auffrischen */
window.addEventListener('storage', e=>{
  if(e.key!==STORE_KEY || !e.newValue) return;
  let stored; try{ stored=JSON.parse(e.newValue); }catch(err){ return; }
  const replacedElsewhere = (+stored.resetAt||0) > (+S.resetAt||0);
  S = mergeState(stored, S, true);
  if(replacedElsewhere && typeof endSessionsAfterReset==='function') endSessionsAfterReset('Der Lernstand wurde in einem anderen Tab zurückgesetzt oder ersetzt');
  document.querySelectorAll('.seg button[data-t]').forEach(b=>b.setAttribute('aria-pressed', b.dataset.t===S.settings.theme));
  applyTheme();
  if(typeof onExternalChange==='function') onExternalChange();
});
function updateStorageBanner(){ const b=document.getElementById('storageBanner'); if(b) b.hidden = Store.ok; }
