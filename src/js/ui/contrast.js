/* ui/contrast.js – Ideen-Team 2 (Version 2.0), Team B „Vernetzung“
   Übungsform „Abgrenzen: A vs. B“. Paare werden zur Laufzeit aus TERMS gebildet:
   1. Unterschied-Nachfragen (n bzw. p.n) einer Karte, deren Frage eine andere Karte nennt → Paar mit Musterantwort
   2. verwandte Begriffe (REL aus r) im selben Gebiet → Paar ohne Musterantwort (beide Kernaussagen + Kernpunkte),
      aber nur, wenn sich beide Karten wechselseitig verbinden (r oder Nennung im Text, je in beide Richtungen)
      und keine davon ein Sammelbegriff ist („Arten …“, „… im Überblick“) – sonst verwandt, aber nicht abgrenzbar
   3. redaktionelle Paare aus content/contrasts.js (Go-Live L1) mit eigener Unterschied-Antwort (cur) – werden bevorzugt
   Bewusst ohne Leitner-Wirkung: Abgrenzen prüft das Verhältnis zweier Begriffe, nicht einen Begriff allein.
   Wer „Noch unscharf“ wählt, kann am Ende beide Begriffe selbst auf „Nochmal üben“ setzen (wie im Lernen). */
'use strict';
const CX_ROUND = 5;
const CX_DIFF = /Unterschied|unterscheid|Abgrenz|abgrenz|\bvs\.|Gegensatz|verwechsel/;
/* Frage bezieht die eigene Karte ein („Unterschied zur Vollkostenrechnung?“, „Wie unterscheidet sich X von …?“) */
const CX_SELF = /Unterschied zu[rm]?\b|unterscheidet sich .+ von|unterscheiden sich .+ von|Abgrenzung zu[rm]?\b|abgrenzen von/;
/* allgemeine Titelwörter, die allein keinen Bezug belegen */
const CX_GENERIC = new Set(['analyse','modell','management','prinzip','rechnung','marketing','handel','faktoren','vertrag','recht','theorie','methode','system','arten','aktuell','effekt','strategie','planung','kosten','prozess','projekt','markt','daten','digitale','modelle','zyklus']);
function cxSame(a, b){
  const na=knNorm(a.t), nb=knNorm(b.t);
  return na.includes(nb) || nb.includes(na);
}
/* Nennt der Text die Karte b? (eindeutiger Titel-Schlüssel oder markantes Titelwort ≥ 6 Zeichen) */
function cxNames(text, b){
  if(Object.entries(KN_KEY).some(([k,id])=>id===b.id && text.includes(k))) return true;
  const nt=' '+knNorm(text)+' ';
  const words=knNorm(b.t.replace(/\(.*?\)/g,'')).split(' ').filter(w=>w.length>=6 && !CX_GENERIC.has(w));
  /* ganzes Wort (mit Beugungsendung): „inflation“ trifft nicht „nachfrageinflation“, „deckungsbeitrag“ nicht „deckungsbeitragsrechnung“ */
  return words.length>0 && words.every(w=>new RegExp(' '+KN_RX_ESC(w)+'(?:en|n|s|es|e)? ').test(nt));
}
/* „Unterschied zwischen Segment und Persona“ in der Karte „Marktsegmentierung …“: Wortstamm aus der Frage im eigenen Titel */
function cxStem(q, t){
  const m=q.match(/zwischen\s+(\S+)\s+und/); if(!m) return false;
  const w=knNorm(m[1]).slice(0,6); return w.length>=5 && knNorm(t.t).includes(w);
}
/* Sammelbegriffe liegen eine Ebene über ihren Nachbarn – als Abgrenzungs-Paar ohne Musterantwort ungeeignet */
const CX_UMBRELLA = /\b(?:Arten|Überblick|Instrumente|Bestandteile|Formen|Grundlagen)\b/;
/* a verweist per r auf b oder nennt b im Text */
function cxLinks(a, b){
  return (a.r||[]).some(x=>(BY_TITLE[x]||BY_ID[x]||{}).id===b.id) || !!(KN_MENT[b.id] && KN_MENT[b.id].has(a.id));
}
let CX_PAIRS = null;   /* erst beim ersten Gebrauch bauen */
function cxPairs(){
  if(CX_PAIRS) return CX_PAIRS;
  const map = new Map(), key=(a,b)=>a<b?a+'|'+b:b+'|'+a;
  const add = (a, b, fu) => {
    if(!a || !b || a.id===b.id || cxSame(a,b) || /\svs\.\s/.test(a.t+' '+b.t)) return;
    const k=key(a.id,b.id), cur=map.get(k);
    if(cur){ if(fu && !cur.q) Object.assign(cur, fu); return; }
    map.set(k, Object.assign({a:a.id, b:b.id}, fu||{}));
  };
  TERMS.forEach(t=>{
    const qs = (t.n||[]).map(([q,a])=>[q,a]).concat(((t.p||{}).n||[]).map(f=>[f[0],f[1]]));
    qs.forEach(([q,ans])=>{
      if(!CX_DIFF.test(q) || /(\S+) und (?:in|un|nicht-?)\1/i.test(q)) return;   /* „direkte und indirekte …“: Unterarten, kein Paar */
      const near = REL[t.id] ? [...REL[t.id]].map(id=>BY_ID[id]) : [];
      const named = new Set();
      let m; KN_RE_TEXT.lastIndex=0;
      while((m=KN_RE_TEXT.exec(q))){ const id=knKeyId(m[1],KN_KEY); if(id && id!==t.id) named.add(id); }
      near.forEach(o=>{ if(cxNames(q,o)) named.add(o.id); });
      const fu = {q, ans, src:t.id}, ids=[...named];
      /* Nennt die Frage zwei andere Karten, sind diese das Paar; sonst muss die Frage die eigene Karte einbeziehen */
      if(ids.length===2) add(BY_ID[ids[0]], BY_ID[ids[1]], fu);
      else if(ids.length===1 && (CX_SELF.test(q) || cxNames(q.replace(/\s(?:im|in der|beim|bei)\s.*$/,''),t) || cxStem(q,t))) add(t, BY_ID[ids[0]], fu);
    });
  });
  TERMS.forEach(t=>(REL[t.id]||[]).forEach(id=>{ const o=BY_ID[id];
    if(o && o.c===t.c && cxLinks(t,o) && cxLinks(o,t) && !CX_UMBRELLA.test(t.t) && !CX_UMBRELLA.test(o.t)) add(t,o,null); }));
  /* L1: redaktionelle Paare – Reihenfolge a/b wie in der Datei, vorhandene Paare bekommen die Unterschied-Antwort dazu */
  (typeof CONTRASTS!=='undefined' ? CONTRASTS : []).forEach(c=>{
    if(!BY_ID[c.a] || !BY_ID[c.b] || c.a===c.b) return;
    const k=key(c.a,c.b), cur=map.get(k);
    if(cur) Object.assign(cur, {a:c.a, b:c.b, cur:c}); else map.set(k, {a:c.a, b:c.b, cur:c});
  });
  CX_PAIRS = [...map.values()];
  return CX_PAIRS;
}
function cxPairsOf(id){ return cxPairs().filter(p=>p.a===id || p.b===id); }
/* Auswahl für eine Runde: bereits gelernte Begriffe bevorzugt, ein Begriff höchstens einmal.
   Paare mit Musterantwort leicht bevorzugt, aber höchstens CX_FU_MAX je Runde (es gibt nur wenige – sonst käme jedes Mal dasselbe Paar zuerst);
   die fertige Runde wird gemischt. */
const CX_FU_MAX = 2;
function cxPick(pool, n=CX_ROUND, skip=new Set()){
  const learned = id => { const r=rec(id); return r && r.b>0 ? 1 : 0; };
  /* L1: redaktionelle Paare (cur) klar vorn – sie haben die beste Antwort; die Begrenzung gilt nur für Paare mit bloßer Nachfrage */
  const scored = shuffle(pool.filter(p=>!skip.has(p.a+'|'+p.b))).map(p=>[p, (p.cur?3:p.q?1:0) + learned(p.a) + learned(p.b) + Math.random()*1.5]).sort((x,y)=>y[1]-x[1]).map(x=>x[0]);
  const used = new Set(), out=[]; let fu=0;
  scored.forEach(p=>{ const capped=p.q && !p.cur; if(out.length<n && !used.has(p.a) && !used.has(p.b) && !(capped && fu>=CX_FU_MAX)){ out.push(p); used.add(p.a); used.add(p.b); if(capped) fu++; } });
  scored.forEach(p=>{ if(out.length<n && !out.includes(p)) out.push(p); });
  return shuffle(out);
}

const Contrast = {
  queue:[], idx:0, shown:false, res:[], done:new Set(), focusId:null,
  el(){ return Practice.view.el; },
  active(){ return !!(current && current.id==='ueben' && document.querySelector('#view-ueben .cx-session')); },
  /* focusId: Runde zu genau einem Begriff (aus dem Lernen) */
  start(opts={}){
    if(opts.focusId!==undefined) this.focusId = opts.focusId || null;
    if(!opts.more) this.done = new Set();
    const pool = this.focusId ? cxPairsOf(this.focusId) : cxPairs();
    this.queue = cxPick(pool, CX_ROUND, this.done);
    this.idx=0; this.res=[]; this.shown=false;
    if(!this.queue.length){ toast(opts.more?'Alle Paare dieser Auswahl sind durch':'Keine passenden Paare gefunden'); return; }
    if(current && current.id!=='ueben') go('ueben',{focus:false});
    this.draw(); window.scrollTo(0,0);
  },
  quit(){ this.queue=[]; this.shown=false; Practice.render(); const t=$('#title-ueben'); if(t) t.focus({preventScroll:true}); },
  sideHTML(){
    const n=this.queue.length, i=this.idx, ok=this.res.filter(r=>r.ok).length, no=this.res.length-ok;
    return `<aside class="c-4 p-side" aria-label="Rundenfortschritt">
      <div class="wcard p-round">
        <div class="session-top"><span class="session-count" aria-live="polite">Paar ${Math.min(i+1,n)} von ${n}</span><button class="btn text" type="button" id="cxQuit">Beenden</button></div>
        <div class="pbar" role="progressbar" aria-label="Fortschritt der Runde" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${i}"><span style="width:${i/n*100}%"></span></div>
        <p class="fine p-left">Abgrenzen · ohne Einfluss auf deine Wiederholungen</p>
        <div class="p-tally-wrap"><span class="eyebrow" id="cxTallyLbl">Bisher</span>
          <ul class="p-tally" aria-labelledby="cxTallyLbl"><li class="t1"><i aria-hidden="true"></i><span>Noch unscharf</span><b>${no}</b></li><li class="t3"><i aria-hidden="true"></i><span>Sauber abgegrenzt</span><b>${ok}</b></li></ul></div>
      </div>
      <div class="wcard p-keys">
        <span class="eyebrow" id="cxKeysLbl">Tastenkürzel</span>
        <ul aria-labelledby="cxKeysLbl"><li data-step="ask"><span class="p-keys-k"><kbd>Leertaste</kbd></span><span>Aufdecken</span></li><li data-step="rate"><span class="p-keys-k"><kbd>1</kbd></span><span>Noch unscharf</span></li><li data-step="rate"><span class="p-keys-k"><kbd>2</kbd></span><span>Sauber abgegrenzt</span></li></ul>
      </div>
    </aside>`;
  },
  draw(){
    const v=this.el(), p=this.queue[this.idx], A=BY_ID[p.a], B=BY_ID[p.b];
    this.shown=false; setSession(true); if(typeof closeAbbrPop==='function') closeAbbrPop();
    const tag = t => `<span class="cat-tag" style="--c:var(--c-${t.c})">${esc(CATS[t.c])}</span>`;
    /* Enthält ein Titel selbst „und“/„&“, setzt die Frage beide Titel in Anführungszeichen – sonst liest sie sich wie drei Begriffe */
    const qt = /\s(?:und|&)\s/.test(A.t+' '+B.t), term = t => qt ? `„${termHTML(t)}“` : termHTML(t);
    v.innerHTML = `<div class="wgrid p-session cx-session" data-step="ask">
      ${this.sideHTML()}
      <div class="c-8 p-main">
        <article class="flash cx-card" aria-labelledby="title-ueben">
          <div class="flash-meta"><span class="fu-tag">Abgrenzen</span>${tag(A)}${B.c!==A.c?tag(B):''}</div>
          <h1 class="flash-q cx-q" id="title-ueben" tabindex="-1"><span class="cx-q-lead">Was ist der Unterschied zwischen</span> <span class="cx-term">${term(A)}</span> <span class="cx-and">und</span> <span class="cx-term">${term(B)}</span>?</h1>
          <p class="flash-hint">Nenne zuerst, was beide verbindet, dann zwei oder drei Kriterien, an denen sie sich unterscheiden – mit je einem Beispiel.</p>
          <div class="flash-answer" id="cxAnswer" hidden></div>
        </article>
        <div class="flash-actions dock" id="cxActions"><button class="btn primary cta block" type="button" id="cxReveal">Antwort aufdecken</button></div>
      </div></div>`;
    $('#cxQuit',v).addEventListener('click',()=>this.finish(true));
    $('#cxReveal',v).addEventListener('click',()=>this.reveal());
    $('.cx-card',v).addEventListener('click',e=>{ if(!this.shown && !e.target.closest('button,a,abbr,summary')) this.reveal(); });
    $('#title-ueben',v).focus({preventScroll:true});
  },
  /* L1: Unterschied-Antwort – Kern-Unterschied, Vergleich nach Merkmalen, typischer Denkfehler */
  curHTML(c, A, B){
    const seen=new Set();
    return `<div class="cx-model cx-cur"><span class="eyebrow">Musterantwort</span>
      <p class="cx-cur-k">${escAbbr(c.k,seen)}</p>
      <table class="cx-tab"><thead><tr><th scope="col"><span class="sr-only">Merkmal</span></th><th scope="col">${termHTML(A)}</th><th scope="col">${termHTML(B)}</th></tr></thead>
        <tbody>${c.m.map(([l,x,y])=>`<tr><th scope="row">${esc(l)}</th><td>${escAbbr(x,seen)}</td><td>${escAbbr(y,seen)}</td></tr>`).join('')}</tbody></table>
      <p class="cx-cur-f"><b>Typischer Denkfehler:</b> ${escAbbr(c.f,seen)}</p></div>`;
  },
  colHTML(t){
    const seen=new Set(), k=kernOf(t).k, kp=Array.isArray(t.kp)?t.kp:[];
    return `<section class="cx-col" aria-label="${esc(t.t)}">
      <h2 class="cx-col-t">${termHTML(t)}</h2>
      <p class="cx-col-k">${escAbbr(k,seen)}</p>
      ${kp.length?`<ul class="cx-kp">${kp.map(x=>`<li>${escAbbr(x,seen)}</li>`).join('')}</ul>`:''}
    </section>`;
  },
  reveal(){
    if(this.shown) return; this.shown=true;
    const v=this.el(), p=this.queue[this.idx], A=BY_ID[p.a], B=BY_ID[p.b], a=$('#cxAnswer',v);
    const model = p.cur ? this.curHTML(p.cur, A, B) : p.q ? `<div class="cx-model"><span class="eyebrow">Musterantwort</span><p class="cx-model-q">Prüferfrage zu ${termHTML(BY_ID[p.src])}: ${esc(p.q)}</p><p>${escAbbr(p.ans,new Set())}</p></div>` : '';
    const cols = `<div class="cx-cols">${this.colHTML(A)}${this.colHTML(B)}</div>`;
    a.innerHTML = p.cur ? `${model}<details class="cx-more"><summary>Beide Begriffe im Überblick</summary>${cols}</details>` : model+cols;
    a.hidden=false; a.classList.add('reveal'); $('.cx-card',v).classList.add('revealed');
    const ps=$('.cx-session',v); if(ps) ps.dataset.step='rate';
    $('#cxActions',v).innerHTML = `<p class="rate-q" id="cxRateLbl">Konntest du die beiden sauber abgrenzen?</p>
      <div class="yn" role="group" aria-labelledby="cxRateLbl"><button type="button" class="yn-btn no" data-ok="0"><kbd aria-hidden="true">1</kbd>Noch unscharf</button><button type="button" class="yn-btn ok" data-ok="1"><kbd aria-hidden="true">2</kbd>Sauber abgegrenzt</button></div>`;
    v.querySelectorAll('#cxActions .yn-btn').forEach(b=>b.addEventListener('click',()=>this.answer(b.dataset.ok==='1')));
    haptic(6); a.setAttribute('tabindex','-1'); a.focus({preventScroll:true});
  },
  answer(ok){
    if(!this.shown) return;
    const p=this.queue[this.idx]; this.res.push({p, ok}); this.done.add(p.a+'|'+p.b);
    haptic(ok?10:[6,40,6]); this.idx++;
    if(this.idx>=this.queue.length) this.finish(); else { this.draw(); window.scrollTo(0,0); }
  },
  finish(early){
    const v=this.el(), res=this.res, fuzzy=res.filter(r=>!r.ok);
    this.queue=[]; this.shown=false; setSession(false);
    if(!res.length){ Practice.render(); return; }
    const pool = this.focusId ? cxPairsOf(this.focusId) : cxPairs();
    const more = pool.some(p=>!this.done.has(p.a+'|'+p.b));
    const learnedIds = [...new Set(fuzzy.flatMap(r=>[r.p.a,r.p.b]))].filter(id=>{ const r=rec(id); return r && r.b>0; });
    const lnk = id => `<button type="button" class="link" data-goto-cx="${id}">${termHTML(BY_ID[id])}</button>`;
    v.innerHTML = `
      <div class="view-head p-head"><div><h1 class="view-title" id="title-ueben" tabindex="-1">${early?'Abgrenzen beendet':'Abgrenzen geschafft'}</h1>
      <p class="view-lead">${res.length} ${res.length===1?'Paar':'Paare'} geübt, ${res.length-fuzzy.length} davon sauber abgegrenzt. Die Runde selbst ändert deine Wiederholungen nicht.</p></div>
      <div class="page-actions">
        ${more?`<button class="btn primary cta" type="button" id="cxMore">Noch ${CX_ROUND} Paare</button>`:''}
        <button class="btn${more?'':' primary cta'}" type="button" id="cxBack">Zurück zu Üben</button>
      </div></div>
      <div class="wgrid p-result p-result-solo">
        <section class="c-12 wcard" aria-labelledby="cxListLbl"><div class="wcard-head"><h2 id="cxListLbl">${fuzzy.length?'Noch unscharf':'Geübte Paare'}</h2><span class="fine">${(fuzzy.length?fuzzy:res).length}</span></div>
          <ul class="cx-res">${(fuzzy.length?fuzzy:res).map(r=>`<li>${lnk(r.p.a)}<span class="cx-vs" aria-label="und">vs.</span>${lnk(r.p.b)}</li>`).join('')}</ul>
          ${learnedIds.length?`<div class="cx-res-act"><p class="fine">Möchtest du die bereits gelernten Begriffe daraus beim nächsten Üben wiederholen?</p><button class="btn" type="button" id="cxReview">${learnedIds.length} ${learnedIds.length===1?'Begriff':'Begriffe'} auf „Nochmal üben“ setzen</button></div>`:''}
        </section>
      </div>`;
    v.querySelectorAll('[data-goto-cx]').forEach(b=>b.addEventListener('click',()=>go('lernen',{focusId:b.dataset.gotoCx, focus:false})));
    const m=$('#cxMore',v); if(m) m.addEventListener('click',()=>this.start({more:true}));
    $('#cxBack',v).addEventListener('click',()=>{ this.focusId=null; Practice.render(); const t=$('#title-ueben'); if(t) t.focus({preventScroll:true}); });
    const rv=$('#cxReview',v); if(rv) rv.addEventListener('click',()=>{
      learnedIds.forEach(id=>rate(id,1,{count:false}));
      rv.disabled=true; rv.textContent='Erledigt · kommen beim nächsten Üben dran'; toast('Kommen beim nächsten Üben dran');
    });
    $('#title-ueben',v).focus({preventScroll:true}); window.scrollTo(0,0);
  }
};

/* Einstieg in Üben (Practice.drawSetup) */
function contrastSetupHTML(){
  const n = cxPairs().length; if(!n) return '';
  return `<section class="wcard p-opt cx-entry" aria-labelledby="cxEntryLbl"><div class="wcard-head"><h2 id="cxEntryLbl">Abgrenzen: A vs. B</h2></div>
    <p class="fine">„Was ist der Unterschied zwischen …?“ – zwei verwandte Begriffe auseinanderhalten, wie es Prüfer gern fragen. ${CX_ROUND} Paare, ohne Einfluss auf deine Wiederholungen.</p>
    <button class="btn" type="button" id="cxStart">Abgrenzen üben</button></section>`;
}
/* Einstieg an einer Karte im Lernen (placeHTML mit opts.links) */
function contrastCardHTML(t){
  const n = cxPairsOf(t.id).length; if(!n) return '';
  return `<div class="cx-card-entry"><button type="button" class="btn small" data-cx-for="${t.id}">Abgrenzen üben <span class="muted">${n} ${n===1?'Paar':'Paare'}</span></button></div>`;
}
document.addEventListener('click',e=>{
  if(!e.target.closest) return;
  if(e.target.closest('#cxStart')){ e.preventDefault(); Contrast.start({focusId:null}); return; }
  const b=e.target.closest('[data-cx-for]'); if(b){ e.preventDefault(); closeSheet(); Contrast.start({focusId:b.dataset.cxFor}); }
});
/* Tastatur: in der Capture-Phase, damit die Üben-Kürzel (practice.js) nicht zusätzlich greifen */
document.addEventListener('keydown',e=>{
  if(!Contrast.active() || !Contrast.queue.length) return;
  if(document.querySelector('#overlayRoot .sheet-backdrop:not(.closing)')) return;
  if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName||'') || e.metaKey || e.ctrlKey || e.altKey) return;
  if(!Contrast.shown && (e.key===' '||e.key==='Enter') && !(e.target.closest && e.target.closest('button:not(#cxReveal)'))){ e.preventDefault(); e.stopPropagation(); Contrast.reveal(); return; }
  if(Contrast.shown && /^[12]$/.test(e.key)){ e.preventDefault(); e.stopPropagation(); Contrast.answer(e.key==='2'); return; }
  if(/^[1-4 ]$/.test(e.key) || e.key==='Enter') e.stopPropagation();   /* nichts an Üben durchreichen */
},true);
