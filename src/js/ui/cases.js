'use strict';
/* ================= FALLAUFGABEN (Go-Live L2) =================
   Ein Fall aus content/cases.js = eine Runde mit 3–4 Fragen. Ablauf wie die Simulation: Frage lesen, laut antworten,
   aufdecken (Musterlösung + Karten zum Nachlesen), ehrlich bewerten. Ohne Leitner-Wirkung (wie Abgrenzen):
   „Unsicher“ merkt die verlinkten Karten als „im Fall unsicher“ vor (S.settings.caseWeak) – sie erscheinen
   unter „Schwachstellen“, bis sie in Üben gewusst werden oder CASE_WEAK_DAYS vergangen sind. */
const CASE_WEAK_DAYS = 21;
function caseWeakMap(){ const m=S.settings.caseWeak; return m && typeof m==='object' && !Array.isArray(m) ? m : {}; }
function caseWeakIds(){ const d=today(), m=caseWeakMap(); return Object.keys(m).filter(id=>BY_ID[id] && Number.isFinite(m[id]) && d-m[id]<=CASE_WEAK_DAYS); }
function caseWeakAdd(ids){ const m=Object.assign({}, caseWeakMap()), d=today(); ids.forEach(id=>{ if(BY_ID[id]) m[id]=d; }); S.settings.caseWeak=m; save(); }
function caseWeakClear(id){ const m=caseWeakMap(); if(id in m){ const n=Object.assign({}, m); delete n[id]; S.settings.caseWeak=n; } }
/* Nächster Fall: noch nie gelöste zuerst (zufällig), sonst der am längsten zurückliegende */
function casePick(skipId){
  const done=(S.settings.casesDone && typeof S.settings.casesDone==='object') ? S.settings.casesDone : {};
  const pool=CASES.filter(c=>c.id!==skipId && c.q.every(q=>q[2].some(id=>BY_ID[id])));
  const fresh=pool.filter(c=>!(c.id in done));
  if(fresh.length) return shuffle(fresh)[0];
  return pool.slice().sort((a,b)=>(done[a.id]||0)-(done[b.id]||0))[0] || null;
}

const Cases = {
  cs:null, idx:0, shown:false, res:[],
  el(){ return Practice.view.el; },
  active(){ return !!(current && current.id==='ueben' && document.querySelector('#view-ueben .case-session')); },
  start(id){
    const c = id ? CASES.find(x=>x.id===id) : casePick(this.cs && this.cs.id);
    if(!c){ toast('Keine Fälle gefunden'); return; }
    this.cs=c; this.idx=0; this.res=[]; this.shown=false;
    if(current && current.id!=='ueben') go('ueben',{focus:false});
    this.draw(); window.scrollTo(0,0);
  },
  sideHTML(){
    const n=this.cs.q.length, i=this.idx, ok=this.res.filter(r=>r.ok).length, no=this.res.length-ok;
    return `<aside class="c-4 p-side" aria-label="Fortschritt im Fall">
      <div class="wcard p-round">
        <div class="session-top"><span class="session-count" aria-live="polite">Frage ${Math.min(i+1,n)} von ${n}</span><button class="btn text" type="button" id="caseQuit">Beenden</button></div>
        <div class="pbar" role="progressbar" aria-label="Fortschritt im Fall" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${i}"><span style="width:${i/n*100}%"></span></div>
        <p class="fine p-left">Fallaufgabe · ohne Einfluss auf deine Wiederholungen</p>
        <div class="p-tally-wrap"><span class="eyebrow" id="caseTallyLbl">Bisher</span>
          <ul class="p-tally" aria-labelledby="caseTallyLbl"><li class="t1"><i aria-hidden="true"></i><span>Unsicher</span><b>${no}</b></li><li class="t3"><i aria-hidden="true"></i><span>Gut beantwortet</span><b>${ok}</b></li></ul></div>
      </div>
      <div class="wcard p-keys">
        <span class="eyebrow" id="caseKeysLbl">Tastenkürzel</span>
        <ul aria-labelledby="caseKeysLbl"><li data-step="ask"><span class="p-keys-k"><kbd>Leertaste</kbd></span><span>Aufdecken</span></li><li data-step="rate"><span class="p-keys-k"><kbd>1</kbd></span><span>Unsicher</span></li><li data-step="rate"><span class="p-keys-k"><kbd>2</kbd></span><span>Gut beantwortet</span></li></ul>
      </div>
    </aside>`;
  },
  draw(){
    const v=this.el(), c=this.cs, [q]=c.q[this.idx];
    this.shown=false; setSession(true); if(typeof closeAbbrPop==='function') closeAbbrPop();
    v.innerHTML = `<div class="wgrid p-session case-session" data-step="ask">
      ${this.sideHTML()}
      <div class="c-8 p-main">
        <article class="flash case-card" aria-labelledby="title-ueben">
          <div class="flash-meta"><span class="fu-tag">Fallaufgabe</span><span class="muted fine">${esc(c.t)}</span></div>
          <details class="case-sit"${this.idx===0?' open':''}><summary><span class="eyebrow">Ausgangslage</span></summary><p>${escAbbr(c.s,new Set())}</p></details>
          <h1 class="flash-q case-q" id="title-ueben" tabindex="-1">${esc(q)}</h1>
          <p class="flash-hint">Antworte laut und nutze die Fachbegriffe, die du kennst – dann aufdecken.</p>
          <div class="flash-answer" id="caseAnswer" hidden></div>
        </article>
        <div class="flash-actions dock" id="caseActions"><button class="btn primary cta block" type="button" id="caseReveal">Antwort aufdecken</button></div>
      </div></div>`;
    $('#caseQuit',v).addEventListener('click',()=>this.finish(true));
    $('#caseReveal',v).addEventListener('click',()=>this.reveal());
    $('#title-ueben',v).focus({preventScroll:true});
  },
  reveal(){
    if(this.shown) return; this.shown=true;
    const v=this.el(), [, ans, ids]=this.cs.q[this.idx], a=$('#caseAnswer',v);
    const cards=ids.filter(id=>BY_ID[id]);
    a.innerHTML = `<div class="cx-model case-model"><span class="eyebrow">Musterlösung</span><p>${escAbbr(ans,new Set())}</p></div>
      <div class="case-links"><span class="eyebrow">Zum Nachlesen</span><div class="case-chips">${cards.map(id=>`<button type="button" class="chip case-chip" data-case-card="${id}">${termHTML(BY_ID[id])}</button>`).join('')}</div></div>`;
    a.hidden=false; a.classList.add('reveal'); $('.case-card',v).classList.add('revealed');
    const ps=$('.case-session',v); if(ps) ps.dataset.step='rate';
    a.querySelectorAll('[data-case-card]').forEach(b=>b.addEventListener('click',()=>{ const t=BY_ID[b.dataset.caseCard]; openSheet(t.t, h(`<div class="case-sheet">${answerHTML(t)}</div>`), {size:'m'}); }));
    $('#caseActions',v).innerHTML = `<p class="rate-q" id="caseRateLbl">Wie gut war deine Antwort?</p>
      <div class="yn" role="group" aria-labelledby="caseRateLbl"><button type="button" class="yn-btn no" data-ok="0"><kbd aria-hidden="true">1</kbd>Unsicher</button><button type="button" class="yn-btn ok" data-ok="1"><kbd aria-hidden="true">2</kbd>Gut beantwortet</button></div>
      <p class="fine rubric">Gut beantwortet: die Kernaussage und mindestens einen Fachbegriff aus der Lösung genannt.</p>`;
    v.querySelectorAll('#caseActions .yn-btn').forEach(b=>b.addEventListener('click',()=>this.answer(b.dataset.ok==='1')));
    haptic(6); a.setAttribute('tabindex','-1'); a.focus({preventScroll:true});
  },
  answer(ok){
    if(!this.shown) return;
    const ids=this.cs.q[this.idx][2].filter(id=>BY_ID[id]);
    this.res.push({i:this.idx, ok, ids});
    if(!ok) caseWeakAdd(ids);
    haptic(ok?10:[6,40,6]); this.idx++;
    if(this.idx>=this.cs.q.length) this.finish(); else { this.draw(); window.scrollTo(0,0); }
  },
  finish(early){
    const v=this.el(), c=this.cs, res=this.res;
    this.shown=false; setSession(false);
    if(!c || !res.length){ this.cs=null; Practice.render(); return; }
    if(!early){ S.settings.casesDone=Object.assign({}, S.settings.casesDone||{}, {[c.id]:today()}); save(); }
    const unsure=[...new Set(res.filter(r=>!r.ok).flatMap(r=>r.ids))];
    const lnk=id=>`<button type="button" class="link" data-goto-case="${id}">${termHTML(BY_ID[id])}</button>`;
    v.innerHTML = `
      <div class="view-head p-head"><div><h1 class="view-title" id="title-ueben" tabindex="-1">${early?'Fall beendet':'Fall gelöst'}</h1>
      <p class="view-lead">„${esc(c.t)}“: ${res.length} von ${c.q.length} Fragen beantwortet, ${res.filter(r=>r.ok).length} davon gut. Der Fall selbst ändert deine Wiederholungen nicht.</p></div>
      <div class="page-actions">
        ${unsure.length?`<button class="btn primary cta" type="button" id="casePractice">Unsichere Begriffe üben (${unsure.length})</button>`:''}
        <button class="btn${unsure.length?'':' primary cta'}" type="button" id="caseNext">Nächster Fall</button>
        <button class="btn" type="button" id="caseBack">Zurück zu Üben</button>
      </div></div>
      <div class="wgrid p-result p-result-solo">
        <section class="c-12 wcard" aria-labelledby="caseListLbl"><div class="wcard-head"><h2 id="caseListLbl">${unsure.length?'Im Fall unsicher':'Begriffe aus dem Fall'}</h2><span class="fine">${(unsure.length?unsure:[...new Set(res.flatMap(r=>r.ids))]).length}</span></div>
          <ul class="mini-list">${(unsure.length?unsure:[...new Set(res.flatMap(r=>r.ids))]).map(id=>`<li>${lnk(id)}</li>`).join('')}</ul>
          ${unsure.length?`<p class="fine">Diese Begriffe stehen jetzt unter „Schwachstellen“, bis du sie in Üben gewusst hast.</p>`:''}
        </section>
      </div>`;
    v.querySelectorAll('[data-goto-case]').forEach(b=>b.addEventListener('click',()=>go('lernen',{focusId:b.dataset.gotoCase, focus:false})));
    const pr=$('#casePractice',v); if(pr) pr.addEventListener('click',()=>{ this.cs=null; Practice.start(shuffle(unsure)); });
    $('#caseNext',v).addEventListener('click',()=>this.start());
    $('#caseBack',v).addEventListener('click',()=>{ this.cs=null; Practice.render(); const t=$('#title-ueben'); if(t) t.focus({preventScroll:true}); });
    $('#title-ueben',v).focus({preventScroll:true}); window.scrollTo(0,0);
  }
};
/* Einstieg in Üben (Practice.drawSetup) */
function casesSetupHTML(){
  if(typeof CASES==='undefined' || !CASES.length) return '';
  const done=Object.keys(S.settings.casesDone||{}).filter(id=>CASES.some(c=>c.id===id)).length;
  return `<section class="wcard p-opt case-entry" aria-labelledby="caseEntryLbl"><div class="wcard-head"><h2 id="caseEntryLbl">Fall lösen</h2></div>
    <p class="fine">Ein kurzer Praxisfall mit 3–4 Fragen quer durch die Fächer – so verbindet die Prüfung die Gebiete. ${CASES.length} Fälle${done?`, ${done} schon gelöst`:''}, ohne Einfluss auf deine Wiederholungen.</p>
    <button class="btn" type="button" id="caseStart">Fall lösen</button></section>`;
}
document.addEventListener('click',e=>{ if(e.target.closest && e.target.closest('#caseStart')){ e.preventDefault(); Cases.start(); } });
/* Tastatur: Capture-Phase, damit die Üben-Kürzel nicht zusätzlich greifen */
document.addEventListener('keydown',e=>{
  if(!Cases.active() || !Cases.cs) return;
  if(document.querySelector('#overlayRoot .sheet-backdrop:not(.closing)')) return;
  if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName||'') || e.metaKey || e.ctrlKey || e.altKey) return;
  if(!Cases.shown && (e.key===' '||e.key==='Enter') && !(e.target.closest && e.target.closest('button:not(#caseReveal),summary'))){ e.preventDefault(); e.stopPropagation(); Cases.reveal(); return; }
  if(Cases.shown && /^[12]$/.test(e.key)){ e.preventDefault(); e.stopPropagation(); Cases.answer(e.key==='2'); return; }
  if(/^[1-4 ]$/.test(e.key) || e.key==='Enter') e.stopPropagation();
},true);
