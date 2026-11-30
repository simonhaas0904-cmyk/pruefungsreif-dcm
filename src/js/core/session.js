'use strict';
/* ================= SITZUNGEN ÜBER NEULADEN RETTEN (FUN-012) =================
   Laufende Übungsrunde und Prüfungssimulation werden im sessionStorage gesichert – also je Tab:
   Ein Neuladen oder ein vom Browser verworfener Tab bekommt seine Sitzung zurück, andere Tabs
   übernehmen sie nicht (sonst würde doppelt bewertet). Die Simulation wird beim Wiederherstellen
   immer pausiert, damit keine Zeit verloren geht. Ungültige Sitzungen werden verworfen. */
const TabStore = {
  get(k){ try{ const v=sessionStorage.getItem(k); return v==null?null:JSON.parse(v); }catch(e){ return null; } },
  set(k,v){ try{ sessionStorage.setItem(k, JSON.stringify(v)); return true; }catch(e){ return false; } },
  del(k){ try{ sessionStorage.removeItem(k); }catch(e){} }
};
const SESSION_KEY = 'pruefungsreif_session';
const SESSION_MAX_AGE = 3*864e5;   /* ältere Sitzungen werden verworfen */
function sessionSnapshot(){
  const out={};
  if(Practice.queue.length && Practice.idx < Practice.queue.length){
    out.practice={queue:Practice.queue, idx:Practice.idx, results:Practice.results, retried:[...Practice.retried], cfg:Practice.cfg, chunk:!!Practice.chunk, chunkSkip:Practice.chunkSkip||[], group:!!Practice.group, ts:Date.now()};
  }
  if(Exam.active()){
    const r=Exam.run;
    out.exam=Object.assign({}, r, {used:[...r.used], pausedAt: r.pausedAt || Date.now(), ts:Date.now()});
  }
  return out;
}
function saveSession(){ const snap=sessionSnapshot(); if(snap.practice || snap.exam) TabStore.set(SESSION_KEY, snap); else clearSession(); }
function clearSession(){ TabStore.del(SESSION_KEY); }
function validExamRun(e){
  const okId=id=>typeof id==='string' && !!BY_ID[id];
  if(!Array.isArray(e.pool) || !e.pool.length || !e.pool.every(x=>Array.isArray(x) && okId(x[0]) && Number.isFinite(x[1]))) return false;
  if(!Array.isArray(e.used) || !e.used.every(okId)) return false;
  if(!Array.isArray(e.items) || !e.items.every(x=>x && typeof x==='object' && okId(x.id) && [1,2,3].includes(x.g) && Number.isFinite(x.secs))) return false;
  if(![e.start,e.limit,e.paused].every(Number.isFinite) || e.limit<=0) return false;
  if(e.warned!=null && typeof e.warned!=='object') return false;
  if(e.mode!=null && e.mode!=='exam' && e.mode!=='time') return false;
  if(e.cap!=null && !(Number.isInteger(e.cap) && e.cap>0)) return false;
  const st=e.step;
  if(st==null) return true;
  if(typeof st!=='object' || !Number.isFinite(st.t0)) return false;
  if(st.kind==='intro') return st.i===0 || st.i===1;
  if(st.kind!=='term' || !okId(st.id) || !Array.isArray(st.tiles) || !st.tiles.length) return false;
  /* Kacheln: Pfad muss in der Prüfungsfassung existieren, nur die letzte darf offen sein */
  return st.tiles.every((x,i)=>x && Array.isArray(x.p) && x.p.length===Math.min(i,2) && x.p.every(Number.isInteger) && examTile(BY_ID[st.id],x.p)
    && (x.r===0 || (x.r===1 && (i<st.tiles.length-1 || (st.choose===true && i===0) || st.biz===1)) || (x.r==null && i===st.tiles.length-1)) && (x.r!==0 || i===st.tiles.length-1))
    && (st.choose==null || typeof st.choose==='boolean')   /* choose: Prüfer wählt gerade die Nachfrage (Prüfermodus) */
    /* Ideen-Team 2: biz = Praxisbezug-Nachfrage (1 offen, 2 erledigt, nur wenn alles beantwortet) */
    && (st.biz==null || ((st.biz===1 || st.biz===2) && st.tiles.every(x=>x.r!=null)));
}
function restoreSession(){
  try{
    const snap=TabStore.get(SESSION_KEY); if(!snap || typeof snap!=='object') return;
    const fresh=x=>x && typeof x==='object' && Number.isFinite(x.ts) && Date.now()-x.ts < SESSION_MAX_AGE;
    const p=snap.practice;
    if(fresh(p) && Array.isArray(p.queue) && p.queue.length && p.queue.every(id=>typeof id==='string' && BY_ID[id]) && Number.isInteger(p.idx) && p.idx>=0 && p.idx<p.queue.length){
      Practice.queue=p.queue; Practice.idx=p.idx; Practice.results=Array.isArray(p.results)?p.results.filter(r=>r && BY_ID[r.id] && [0,1,2,3,4].includes(r.g) && (r.miss==null || Array.isArray(r.miss))):[];
      Practice.retried=new Set(Array.isArray(p.retried)?p.retried.filter(id=>BY_ID[id]):[]);
      /* Mini-Runde (Ideen-Team 2): Status und schon geübte Begriffe für „Noch 5“ */
      Practice.chunk=p.chunk===true; Practice.group=p.group===true; Practice.chunkSkip=Array.isArray(p.chunkSkip)?p.chunkSkip.filter(id=>typeof id==='string' && BY_ID[id]):[];
      if(p.cfg && typeof p.cfg==='object'){ const c=p.cfg; if(['smart','classics','weak','cat'].includes(c.src)) Practice.cfg.src=c.src; if(c.len==='goal' || [MINI_ROUND,10,20,40].includes(c.len)) Practice.cfg.len=c.len; if(CATS[c.cat]) Practice.cfg.cat=c.cat; Practice.cfg.feynman=!!c.feynman; if(typeof c.deep==='boolean') Practice.cfg.deep=c.deep; Practice.cfg.noRate=!!c.noRate; }
    }
    const e=snap.exam;
    /* Sitzungen aus der Vorversion: Nachfragen waren eigene Einträge (schon bewertet) – sie entfallen, damit nichts
       doppelt zählt; ein offener Begriff („q“) wird zur Kachel-Kette, eine offene Nachfrage („fu“) durch den nächsten Begriff ersetzt */
    let drawNext=false;
    if(e && Array.isArray(e.items)) e.items=e.items.filter(x=>!(x && x.fu));
    if(e && e.step && e.step.kind==='q') e.step = {kind:'term', id:e.step.id, t0:e.step.t0, tiles:[{p:[], r:null, t0:e.step.t0}]};
    if(e && e.step && e.step.kind==='fu'){ e.step = {kind:'term', id:e.step.id, t0:e.step.t0, tiles:[{p:[], r:null, t0:e.step.t0}]}; drawNext=true; }
    if(fresh(e) && validExamRun(e)){
      /* Modus bestimmt Begrenzung: „Prüfung“ = EXAM_CAP Begriffe in EXAM_MIN Minuten; alles andere (auch Altsitzungen ohne mode) = „Auf Zeit“ */
      const mode = e.mode==='exam' ? 'exam' : 'time';
      Exam.run=Object.assign({}, e, {mode, cap: mode==='exam'?EXAM_CAP:null, limit: mode==='exam'?EXAM_MIN*60:e.limit, used:new Set(e.used), done:false, warned:e.warned||{}, pausedAt:Number.isFinite(e.pausedAt)?e.pausedAt:e.ts});
      delete Exam.run.ts;
      /* U4: feste Begriffsfolge einer Lerngruppen-Runde */
      if(Array.isArray(Exam.run.fixed)) Exam.run.fixed=Exam.run.fixed.filter(id=>typeof id==='string' && BY_ID[id]); else { delete Exam.run.fixed; delete Exam.run.group; }
      if(drawNext) Exam.run.step = Exam.nextQuestion();
    }
  }catch(err){ Practice.queue=[]; Practice.idx=0; Exam.run=null; }
  if(!Practice.queue.length && !Exam.run) clearSession();
}
/* Beim Verlassen der Seite den aktuellen Stand der Sitzungen sichern */
window.addEventListener('pagehide', ()=>{ try{ saveSession(); }catch(e){} });
document.addEventListener('visibilitychange', ()=>{
  if(document.visibilityState==='hidden'){ try{ saveSession(); }catch(e){} return; }
  /* Zurück im Tab: Bildschirmsperre für eine laufende Simulation erneut anfordern (PERF-003) */
  if(Exam.active() && !Exam.run.pausedAt && current && current.id==='pruefung') Exam.lock(true);
});
