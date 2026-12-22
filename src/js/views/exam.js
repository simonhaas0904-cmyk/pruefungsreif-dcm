'use strict';
/* ================= PRÜFUNGSSIMULATION ================= */
/* Anzahl abgefragter Begriffe einer gespeicherten Simulation (ohne Nachfragen) */
/* Unter so vielen Begriffen gibt es keine Einschätzung (eine Antwort ist keine Prognose). Angezeigt wird nur „gewusst“ in Prozent,
   bewusst kein Reife-Index (Ideen-Team 2, #12). */
const EXAM_MIN_VERDICT = 5;
/* Praxisbezug „Und bei Ihnen im Betrieb?“ höchstens so oft je Simulation, nur bei Kernthemen (#11) */
const EXAM_BIZ_MAX = 2, EXAM_BIZ_P = .3;
/* Sprechdauer je Begriff: Hinweis „knapp“ unter 20 s (bei Gewusst), „lang“ über 3 Min. (#12) */
const EXAM_PACE = [20, 180];
/* Gebietsauswahl als Wort (Zusammenfassung und Kurzfassung der Einrichtung) */
const EXAM_FOCUS_LBL = {real:'Alle Gebiete', classics:'Nur Kernthemen', weak:'Meine Schwachstellen'};
function examPaceNote(sec, ok){ return sec>EXAM_PACE[1] ? 'lang' : ok && sec<EXAM_PACE[0] ? 'knapp' : ''; }
/* Kleiner Verlauf „gewusst“ der letzten Simulationen als Inline-SVG (letzter Punkt als Akzent) */
function examTrendHTML(list){
  const xs=(list||[]).filter(e=>e && Number.isFinite(e.score) && examTermCount(e)>0).slice(-10);
  if(xs.length<2) return '';
  const W=Math.min(240, (xs.length-1)*48), H=40, pts=xs.map((e,i)=>[Math.round(i*W/(xs.length-1)), Math.round(4+(1-e.score)*(H-8))]);
  const lbl=xs.map(e=>Math.round(e.score*100)+' %').join(', ');
  /* Werte als Zeile unter der Linie (letzter Wert hervorgehoben), damit „besser geworden?“ ablesbar ist */
  const vals=xs.map((e,i)=>`<span${i===xs.length-1?' class="last"':''}>${Math.round(e.score*100)} %</span>`).join('<span class="ex-trend-sep" aria-hidden="true">→</span>');
  return `<figure class="ex-trend"><figcaption class="ex-trend-lbl">Gewusst · letzte ${xs.length} Simulationen</figcaption>
    <svg viewBox="-5 0 ${W+10} ${H}" role="img" aria-label="Gewusst in den letzten ${xs.length} Simulationen: ${lbl}">
      <polyline points="${pts.map(p=>p.join(',')).join(' ')}"/>
      ${pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="${i===pts.length-1?4:2.5}"${i===pts.length-1?' class="last"':''}><title>${new Date(xs[i].ts).toLocaleDateString('de-DE')}: ${Math.round(xs[i].score*100)} % gewusst</title></circle>`).join('')}
    </svg><p class="ex-trend-vals" aria-hidden="true">${vals}</p></figure>`;
}
function examTermCount(e){ return Array.isArray(e.items) && e.items.length ? e.items.filter(x=>!(x && x[2])).length : (+e.n||0); }
/* Dauer lesbar: „19 s“, „12 Min.“, „9 Min. 59 s“ (statt „0:19 Min.“) */
function durLabel(sec){ sec=Math.max(0,Math.round(sec)); const m=Math.floor(sec/60), s=sec%60; return !m ? `${s} s` : `${m} Min.${s?` ${s} s`:''}`; }
/* Ergebnis je Begriff im Protokoll: Begriff nicht gewusst · Begriff gewusst, aber eine Nachfrage nicht · alles gewusst */
const EXAM_GRADES = [[1,'Nicht gewusst','r1'],[2,'Nachfrage offen','r2'],[3,'Gewusst','r3']];
/* Prüfungsfassung einer Karte: Feld p {a: Kurzantwort, n: [[Frage, Antwort, [[Vertiefung, Antwort]]?], …]}.
   Fehlt p, dienen Kernaussage und die normalen Nachfragen (ohne Vertiefung) als Ersatz. */
function examQA(t){ return t.p || {a:kernOf(t).k, n:(t.n||[]).map(([q,a])=>[q,a])}; }
/* Kachel per Pfad: [] = Begriff, [i] = Nachfrage i, [i,0] = deren Vertiefung */
function examTile(t, p){
  const e=examQA(t); if(!p.length) return {q:null, a:e.a};
  const f=e.n[p[0]]; if(!f) return null; if(p.length===1) return {q:f[0], a:f[1]};
  const s=f[2] && f[2][p[1]]; return s ? {q:s[0], a:s[1]} : null;
}
/* Nächste Kachel nach „Gewusst“: Begriff → zufällige Nachfrage → ggf. deren Vertiefung → Ende */
function examNextPath(t, p){
  const e=examQA(t);
  if(!p.length) return e.n.length ? [Math.floor(Math.random()*e.n.length)] : null;
  const f=e.n[p[0]];
  return p.length===1 && f && f[2] && f[2].length ? [p[0],0] : null;
}
/* Modus „Prüfung“: wie das echte Gespräch – endet nach EXAM_CAP Begriffen oder nach EXAM_MIN Minuten, was zuerst eintritt.
   Modus „Auf Zeit“: Fragen, bis die gewählte Zeit (10/20/30 Min.) um ist. */
const EXAM_CAP = 25, EXAM_MIN = 30;
/* Gesprächsfluss: Anteil der Anschlussfragen zu einem verwandten Begriff (Didaktik-Bewertung: ca. 35 %) */
const FLOW_P = .35;
const fmt = s => { s=Math.max(0,Math.round(s)); return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`; };

const Exam = {
  cfg:{mode:'exam', min:20, focus:'real', intro:true, flow:true, examiner:false, scaffold:true},
  run:null, tick:null, wake:null,
  render(){
    if(this.run && !this.run.done){ if(!this.run.pausedAt && !this.tick) this.startTick(); this.drawStep(); }
    /* Nach einem Sprung aus dem Protokoll (Verweis im Sheet → Lernen) zeigt der nächste Besuch einmalig wieder das Protokoll */
    else if(this.run && this.run.back){ this.run.back=false; this.drawResult(); }
    else this.drawSetup();
  },
  /* Bereich verlassen: Simulation automatisch pausieren, Timer stoppen, Bildschirmsperre freigeben */
  leave(){
    const r=this.run; if(!r || r.done) return;
    if(!r.pausedAt) r.pausedAt=Date.now();
    clearInterval(this.tick); this.tick=null; this.lock(false); saveSession();
  },
  active(){ return !!(this.run && !this.run.done); },
  drawSetup(){
    setSession(false);
    const v=this.view.el, last=S.exams[S.exams.length-1];
    v.innerHTML = `
      <div class="view-head"><div><p class="ex-room"><span class="eyebrow">Prüfungsraum</span>${helpTip('Prüfungsraum')}</p><h1 class="view-title" id="title-pruefung">Prüfung simulieren</h1>
      <p class="view-lead">Wie im echten Gespräch: Begriff laut erklären, dann ehrlich einschätzen. Wusstest du ihn, hakt der Prüfer nach – bis zu zwei Ebenen tief.</p></div></div>
      <div class="wgrid ex-setup">
        <div class="c-8 ex-opts">
          <section class="wcard setting"><span class="label step-label" id="exModeLbl"><span class="step-n" aria-hidden="true">1</span>Wie willst du prüfen?</span>
            <div class="mode-tiles" role="radiogroup" aria-labelledby="exModeLbl" data-group="mode">
              ${this.tile('exam','exam','Prüfung',`Generalprobe: ${EXAM_CAP} Begriffe oder ${EXAM_MIN} Min. – was zuerst kommt`, this.cfg.mode)}
              ${this.tile('time','hourglass','Auf Zeit','So viele Begriffe wie möglich, bis die Zeit um ist', this.cfg.mode)}
            </div>
            <div class="setting ex-dur" id="exDur" ${this.cfg.mode==='time'?'':'hidden'}><span class="label" id="exDurLbl">Dauer</span>
              <div class="seg" role="group" aria-labelledby="exDurLbl">${[10,20,30].map(m=>`<button type="button" data-min="${m}" aria-pressed="${this.cfg.min===m}">${m} Min.</button>`).join('')}</div></div></section>
          <section class="wcard setting"><span class="label step-label" id="exFocLbl"><span class="step-n" aria-hidden="true">2</span>Welche Begriffe?</span>
            <div class="option-list" role="radiogroup" aria-labelledby="exFocLbl" data-group="focus">
              ${this.opt('real','Alle Gebiete','Quer durch alle Gebiete, Kernthemen häufiger', this.cfg.focus)}
              ${this.opt('classics','Nur Kernthemen',`Die besonders prüfungsrelevanten Begriffe, ${KERN_QUELLE}`, this.cfg.focus)}
              ${this.opt('weak','Meine Schwachstellen','Was du beim Üben oft nicht wusstest, ergänzt um Kernthemen', this.cfg.focus)}
            </div></section>
          <section class="wcard setting" aria-labelledby="exFlowLbl"><span class="label step-label" id="exFlowLbl"><span class="step-n" aria-hidden="true">3</span>Wie soll das Gespräch laufen?</span>
            <div class="ex-toggles">
              <label class="toggle"><input type="checkbox" id="exIntro" ${this.cfg.intro?'checked':''}><span><b>Mit Einstieg</b><br><span class="muted">Unternehmen, Praxisphase und Bachelorarbeit vorstellen – wie in fast jeder echten Prüfung.</span></span></label>
              <label class="toggle"><input type="checkbox" id="exFlow" ${this.cfg.flow?'checked':''}><span><b>Gesprächsfluss</b>${helpTip('Gesprächsfluss')}<br><span class="muted">Wie echte Prüfer: Nach einem gewussten Begriff geht es manchmal mit einem verwandten Begriff weiter.</span></span></label>
              <label class="toggle"><input type="checkbox" id="exExaminer" ${this.cfg.examiner?'checked':''}><span><b>Jemand prüft mich</b><br><span class="muted">Gib das iPad oder den Laptop einer Lernpartnerin oder einem Lernpartner: Dein Lernpartner sieht Musterantwort und Kernpunkte, wählt die Nachfragen und bewertet dich.</span></span></label>
              <label class="toggle"><input type="checkbox" id="exScaffold" ${this.cfg.scaffold?'checked':''}><span><b>Antwortgerüst zeigen</b><br><span class="muted">Ein stilles Gerüst unter der Frage als Anker zum Entlangsprechen. Für die Generalprobe kurz vor der Prüfung besser aus.</span></span></label>
            </div></section>
        </div>
        <aside class="c-4 ex-aside" aria-labelledby="exSumLbl">
          <div class="wcard ex-sum">
            <div class="wcard-head"><h2 id="exSumLbl">Deine Simulation</h2></div>
            <p class="ex-short" id="exSumShort">${esc(this.sumShort())}</p>
            <dl class="ex-facts" id="exSum">${this.sumHTML()}</dl>
            <button class="btn primary cta block" type="button" id="exStart">${ico('exam')}Simulation starten</button>
            <p class="muted kbd-hint">Tastatur: <kbd>1</kbd> nicht gewusst · <kbd>2</kbd> gewusst · <kbd>Enter</kbd> nächster Begriff · <kbd>P</kbd> Pause</p>
          </div>
          <div class="wcard grp-actions"><button class="link" type="button" id="exGroup">${ico('share')}Mit Lerngruppe teilen</button>
            <button class="link" type="button" id="exGroupOpen">Runde einer Lerngruppe öffnen</button></div>
          <button class="wcard ex-guide" type="button" id="exGuide"><span class="ex-guide-ico" aria-hidden="true">${ico('bulb')}</span><span>So läuft die Prüfung ab – und was du sagst, wenn du etwas nicht weißt</span></button>
          ${last?`<div class="wcard ex-last"><span class="eyebrow">Letzte Simulation</span>
            <div class="ex-last-row">${examTermCount(last)>=EXAM_MIN_VERDICT?`<span class="ex-last-n"><span>${Math.round(last.score*100)}<small>%</small></span><em>gewusst</em></span>`:''}
            <p class="fine">${new Date(last.ts).toLocaleDateString('de-DE')} · ${last.m==='time'?'Auf Zeit':last.m==='exam'?'Prüfung':'Simulation'} · ${examTermCount(last)} ${examTermCount(last)===1?'Begriff':'Begriffe'}${examTermCount(last)>=EXAM_MIN_VERDICT?'':' · zu kurz für eine Einschätzung'}</p></div>
            ${examTrendHTML(S.exams)}</div>`:''}
        </aside>
      </div>`;
    const sum=()=>{ const el=$('#exSum',v); if(el) el.innerHTML=this.sumHTML(); const sh=$('#exSumShort',v); if(sh) sh.textContent=this.sumShort(); };
    v.querySelectorAll('[data-min]').forEach(b=>b.addEventListener('click',()=>{ this.cfg.min=+b.dataset.min; v.querySelectorAll('[data-min]').forEach(x=>x.setAttribute('aria-pressed',x===b)); sum(); }));
    v.querySelectorAll('[role="radio"]').forEach(b=>b.addEventListener('click',()=>{
      const g=b.closest('[data-group]'), key=g.dataset.group;
      this.cfg[key]=b.dataset.src; g.querySelectorAll('[role="radio"]').forEach(x=>x.setAttribute('aria-checked',x===b));
      if(key==='mode') $('#exDur',v).hidden = this.cfg.mode!=='time';
      sum();
    }));
    $('#exIntro',v).addEventListener('change',e=>{ this.cfg.intro=e.target.checked; sum(); });
    $('#exFlow',v).addEventListener('change',e=>{ this.cfg.flow=e.target.checked; sum(); });
    $('#exExaminer',v).addEventListener('change',e=>{ this.cfg.examiner=e.target.checked; sum(); });
    $('#exScaffold',v).addEventListener('change',e=>{ this.cfg.scaffold=e.target.checked; sum(); });
    $('#exStart',v).addEventListener('click',()=>this.start());
    /* U4: feste Begriffsfolge für die Lerngruppe (ohne Gesprächsfluss, damit alle dieselbe Reihenfolge haben) */
    $('#exGroup',v).addEventListener('click',()=>{
      const c=this.cfg, ids=this.groupIds();
      openGroupShare({m:'p', opt:c.mode==='time'?'t'+c.min:'e', ids,
        note: c.focus==='weak' ? 'Schwachstellen sind persönlich – geteilt wird deshalb eine Runde quer durch alle Gebiete, Kernthemen häufiger.' : 'Der Gesprächsfluss ist in Gruppenrunden aus, damit alle dieselbe Reihenfolge bekommen.',
        onStart:()=>this.startGroup(ids, {mode:c.mode, min:c.min, examiner:c.examiner})});
    });
    $('#exGroupOpen',v).addEventListener('click',openGroupPaste);
    $('#exGuide',v).addEventListener('click',()=>openExamGuide());
  },
  /* Zusammenfassung „Deine Simulation“ (rechte Spalte der Einrichtung) */
  sumHTML(){
    const c=this.cfg, timed=c.mode==='time';
    const row=(k,val)=>`<div><dt>${k}</dt><dd>${val}</dd></div>`;
    return row('Modus', timed?'Auf Zeit':'Prüfung')
      + row('Dauer', timed?`${c.min} Min.`:`bis ${EXAM_MIN} Min.`)
      + row('Umfang', timed?'So viele wie möglich':`bis ${EXAM_CAP} Begriffe`)
      + row('Begriffe', EXAM_FOCUS_LBL[c.focus])
      + row('Einstieg', c.intro?'Ja':'Nein')
      + row('Gesprächsfluss'+helpTip('Gesprächsfluss'), c.flow?'An':'Aus')
      + row('Bewertung', c.examiner?'Lernpartner':'Selbst')
      + row('Hilfen'+helpTip('Hilfen'), [c.scaffold&&'Antwortgerüst'].filter(Boolean).join(' · ')||'Keine')
      + (c.intro && profileBait().length ? row('Einstieg-Begriffe', String(profileBait().length)) : '');
  },
  /* Kurzfassung für die Leiste unten (iPad hochkant): „Prüfung · bis 30 Min. · Alle Gebiete“ bzw. „Auf Zeit · 20 Min. · Nur Kernthemen“ */
  sumShort(){
    const c=this.cfg, timed=c.mode==='time';
    return `${timed?'Auf Zeit':'Prüfung'} · ${timed?`${c.min} Min.`:`bis ${EXAM_MIN} Min.`} · ${EXAM_FOCUS_LBL[c.focus]}`;
  },
  /* Modus als zwei Kacheln (andere Form und Akzentfarbe als die Begriffsauswahl darunter: zwei getrennte Entscheidungen) */
  tile(src,icon,title,desc,sel){ return `<button type="button" class="tile" role="radio" aria-checked="${sel===src}" data-src="${src}"><span class="tile-ico" aria-hidden="true">${ico(icon)}</span><b>${title}</b><span class="tile-desc">${esc(desc)}</span><span class="tile-check" aria-hidden="true">${ico('check')}</span></button>`; },
  opt(src,title,desc,sel){ return `<button type="button" class="option" role="radio" aria-checked="${sel===src}" data-src="${src}"><span class="radio" aria-hidden="true"></span><span><b>${title}</b><span>${esc(desc)}</span></span></button>`; },

  /* Gewichtete Ziehung: Kernthemen nach Häufigkeit, sonstige Begriffe seltener, Aktuelles regelmäßig */
  pool(){
    const w=[];
    if(this.cfg.focus==='weak'){
      const weak=new Set(weakIds());
      TERMS.forEach(t=>{ if(weak.has(t.id)) w.push([t.id,6]); else if(t.f) w.push([t.id,1+t.f]); });
      if(w.length<6) TERMS.forEach(t=>{ if(!t.f) w.push([t.id,.3]); });
    } else if(this.cfg.focus==='classics'){ CLASSICS.forEach(t=>w.push([t.id,1+t.f])); }
    else TERMS.forEach(t=>w.push([t.id, t.f ? 2+2*t.f : (t.c==='aktuell' ? 2 : .35)]));
    return w;
  },
  /* Liefert [id, via]: via = Begriff, an den angeknüpft wird (Gesprächsfluss), sonst null.
     Nur nach einem gewussten Begriff, mit FLOW_P Wahrscheinlichkeit, nur innerhalb der gewählten Auswahl. */
  draw(){
    const r=this.run, used=r.used;
    if(Array.isArray(r.fixed)) return [r.fixed.find(id=>!used.has(id))||null, null];
    let pool=r.pool.filter(([id])=>!used.has(id));
    const prev=r.items[r.items.length-1];
    if(r.flow!==false && prev && prev.g===3 && REL[prev.id] && Math.random()<FLOW_P){
      const near=pool.filter(([id])=>REL[prev.id].has(id));
      if(near.length) return [near[Math.floor(Math.random()*near.length)][0], prev.id];
    }
    /* Nicht zweimal hintereinander dasselbe Gebiet */
    const lastCat = r.items.length ? BY_ID[r.items[r.items.length-1].id].c : null;
    const alt = pool.filter(([id])=>BY_ID[id].c!==lastCat); if(alt.length) pool=alt;
    if(!pool.length) return [null,null];
    let sum=pool.reduce((a,[,x])=>a+x,0), x=Math.random()*sum;
    for(const [id,wt] of pool){ x-=wt; if(x<=0) return [id,null]; }
    return [pool[pool.length-1][0],null];
  },
  /* Begriffsfolge für eine Lerngruppen-Runde: gewichtete Ziehung wie in draw(), ohne Wiederholung und ohne zweimal dasselbe Gebiet hintereinander.
     Länge: Prüfung = EXAM_CAP, Auf Zeit großzügig (ca. 40 s je Begriff + Reserve) */
  groupIds(){
    const c=this.cfg, n = c.mode==='time' ? Math.ceil(c.min*60/40)+5 : EXAM_CAP;
    const keep=c.focus; if(keep==='weak') c.focus='real'; let pool=this.pool(); c.focus=keep;
    const out=[]; let lastCat=null;
    while(out.length<n && pool.length){
      const alt=pool.filter(([id])=>BY_ID[id].c!==lastCat), from=alt.length?alt:pool;
      let x=Math.random()*from.reduce((a,[,w])=>a+w,0), pick=from[from.length-1][0];
      for(const [id,w] of from){ x-=w; if(x<=0){ pick=id; break; } }
      out.push(pick); lastCat=BY_ID[pick].c; pool=pool.filter(([id])=>id!==pick);
    }
    return out;
  },
  startGroup(ids, o){ this.start({fixed:ids, mode:o.mode, min:o.min, examiner:o.examiner}); },
  /* Im Lauf nicht gewusste Nachfragen eines Protokoll-Eintrags (Frage und Antwort), für das Sheet zum Begriff */
  openFuHTML(t, x){
    const open=(x.tiles||[]).slice(1).filter(([,ok])=>!ok).map(([p])=>examTile(t,p)).filter(Boolean);
    if(!open.length) return '';
    return `<section class="ex-open-fu"><span class="eyebrow">Offene Nachfrage</span>${open.map(qa=>`<div class="ex-open-q"><p class="ex-open-ask"><b>${esc(qa.q)}</b></p><p>${escAbbr(qa.a,new Set())}</p></div>`).join('')}</section>`;
  },
  /* o.fixed: feste Begriffsfolge (Lerngruppe, U4) – ohne Gesprächsfluss und ohne Köder aus dem eigenen Einstieg */
  start(o={}){
    const fixed=Array.isArray(o.fixed) && o.fixed.length ? o.fixed.filter(id=>BY_ID[id]) : null;
    const timed=(o.mode||this.cfg.mode)==='time', min=o.min||this.cfg.min;
    this.run = { mode:timed?'time':'exam', cap:timed?null:(fixed?Math.min(EXAM_CAP,fixed.length):EXAM_CAP), start:Date.now(), limit:(timed?min:EXAM_MIN)*60, paused:0, pausedAt:null, pool:fixed?fixed.map(id=>[id,1]):this.pool(), used:new Set(), items:[], step:null, done:false, warned:{}, flow:fixed?false:this.cfg.flow, examiner:o.examiner!=null?!!o.examiner:this.cfg.examiner,
      scaffold:this.cfg.scaffold, bizN:0, bait:this.cfg.intro && !fixed ? profileBait() : [], ...(fixed?{fixed, group:true}:{}) };
    this.run.step = this.cfg.intro ? {kind:'intro', i:0, t0:Date.now()} : this.nextQuestion();
    this.startTick(); this.lock(true);
    this.drawStep(); window.scrollTo(0,0);
  },
  elapsed(){ const r=this.run; const now = r.pausedAt || Date.now(); return (now - r.start - r.paused)/1000; },
  remaining(){ return this.run.limit - this.elapsed(); },
  /* Köder im Einstieg (#10): Einer der eigenen Einstiegs-Begriffe kommt früh dran – als erster Begriff mit 80 %,
     sonst als zweiter. Angezeigt als „Anknüpfend an deinen Einstieg“ (via:'intro'). */
  baitPick(){
    const r=this.run; if(!r || r.baitDone || !Array.isArray(r.bait) || r.items.length>1) return null;
    const left=r.bait.filter(id=>BY_ID[id] && !r.used.has(id)); if(!left.length) return null;
    if(r.items.length===0 && Math.random()>=.8) return null;
    r.baitDone=true; return left[Math.floor(Math.random()*left.length)];
  },
  nextQuestion(){
    const bait=this.baitPick();
    const [id,via]=bait ? [bait,'intro'] : this.draw(); if(!id) return null;
    this.run.used.add(id);
    return {kind:'term', id, via, t0:Date.now(), tiles:[{p:[], r:null, t0:Date.now()}]};
  },
  startTick(){
    clearInterval(this.tick);
    this.tick=setInterval(()=>{
      if(!this.run || this.run.done || this.run.pausedAt) return;
      if(!current || current.id!=='pruefung'){ this.leave(); return; }
      const rem=this.remaining();
      const el=document.getElementById('exClock'); if(el) el.textContent=fmt(rem);
      const ring=document.getElementById('exRing'); if(ring) ring.style.strokeDashoffset=String(100-this.ringPct());
      const st=this.run.step; const qt=document.getElementById('exQTime');
      if(qt && st && st.t0){ const s=(Date.now()-st.t0)/1000; qt.textContent=fmt(s); qt.dataset.state = s>EXAM_PACE[1]?'over':s>90?'long':''; }
      [[300,'Noch 5 Minuten'],[60,'Noch 1 Minute']].forEach(([s,msg])=>{ if(rem<=s && !this.run.warned[s] && this.run.limit>s){ this.run.warned[s]=1; toast(msg); } });
      if(rem<=0 && !this.run.warned.end){ this.run.warned.end=1; toast('Zeit ist um – beantworte noch diese Frage'); const b=document.getElementById('exClockWrap'); if(b) b.dataset.state='over'; }
    },250);
  },
  /* Bildschirm wach halten, solange die Simulation läuft. Die Anfrage ist asynchron: Wurde inzwischen pausiert, beendet
     oder der Bereich verlassen, wird die Sperre gleich wieder freigegeben; parallele Anfragen (Start + Tab-Rückkehr)
     ergeben nur eine Sperre – sonst bliebe eine verwaiste Sperre aktiv und das iPad ginge nicht mehr aus. */
  async lock(on){
    this.wantWake=!!on;
    try{
      if(on && navigator.wakeLock && !this.wake && !this.wakeReq){
        this.wakeReq=true;
        let w=null; try{ w=await navigator.wakeLock.request('screen'); } finally { this.wakeReq=false; }
        if(!this.wantWake){ w.release().catch(()=>{}); return; }
        this.wake=w; w.addEventListener('release',()=>{ if(this.wake===w) this.wake=null; });
      }
      if(!on && this.wake){ const w=this.wake; this.wake=null; await w.release(); }
    }catch(e){ this.wake=null; }
  },
  pause(){
    const r=this.run; if(!r || r.done) return;
    if(r.pausedAt){ const d=Date.now()-r.pausedAt; r.paused += d; if(r.step && r.step.t0) r.step.t0 += d; if(r.step && r.step.tiles) r.step.tiles.forEach(x=>{ if(x.t0) x.t0+=d; }); r.pausedAt=null; if(!this.tick) this.startTick(); this.lock(true); }
    else { r.pausedAt=Date.now(); this.lock(false); }   /* pausiert: Bildschirm darf wieder ausgehen */
    this.drawStep();
  },
  /* Anteil der Restzeit in Prozent – für den Timer-Ring */
  ringPct(){ const r=this.run; return r && r.limit>0 ? Math.max(0, Math.min(100, this.remaining()/r.limit*100)) : 0; },
  head(){
    const r=this.run, rem=this.remaining(), nT=r.items.length, nF=r.items.reduce((a,x)=>a+(x.tiles?x.tiles.length-1:0),0);
    const cur = r.step && r.step.kind==='term' ? nT+1 : nT;
    const sub = r.cap ? (r.step && r.step.kind==='intro' ? `Einstieg · danach ${r.cap} Begriffe` : `Begriff ${Math.min(cur,r.cap)} von ${r.cap}${nF?` · ${nF} ${nF===1?'Nachfrage':'Nachfragen'}`:''}`)
      : r.step && r.step.kind==='intro' ? 'Einstieg' : `${nT} ${nT===1?'Begriff':'Begriffe'}${nF?` · ${nF} ${nF===1?'Nachfrage':'Nachfragen'}`:''} beantwortet`;
    const prog = r.cap ? Math.min(cur,r.cap)/r.cap*100 : 0;
    /* Seitenspalte der Sitzung: Timer-Ring, Fragenzähler, Pause/Beenden (iPad hochkant: kompakte Leiste oben) */
    return `<aside class="c-4 ex-side" aria-label="Prüfungsstand"><div class="wcard ex-clockcard">
    <p class="ex-room"><span class="eyebrow">Prüfungsraum</span>${helpTip('Prüfungsraum')}</p>
    <div class="exam-timer" id="exClockWrap" data-state="${rem<=0?'over':''}">
      <svg class="exam-ring" viewBox="0 0 84 84" aria-hidden="true"><circle class="er-track" cx="42" cy="42" r="36"/><circle class="er-fill" id="exRing" cx="42" cy="42" r="36" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${100-this.ringPct()}"/></svg>
      <div class="ex-clock-txt"><span class="eyebrow">Verbleibende Prüfungszeit</span><div class="exam-clock" role="timer"><span id="exClock">${fmt(rem)}</span></div></div>
    </div>
    <div class="ex-count"><p class="exam-sub">${r.pausedAt?'Pausiert · ':''}${sub}</p>${r.cap?`<div class="pbar" aria-hidden="true"><span style="width:${prog}%"></span></div>`:''}</div>
    <div class="exam-bar">
      <button class="btn text" type="button" id="exEnd" aria-live="polite">Beenden</button>
      <button class="btn" type="button" id="exPause" aria-pressed="${!!r.pausedAt}">${r.pausedAt?'Weiter':'Pause'}</button>
    </div></div>
    ${r.examiner?`<div class="wcard ex-note"><span class="eyebrow">Jemand prüft mich</span><p>Musterantwort und Kernpunkte stehen unter der Frage. Nach „Gewusst“ wählt der Prüfer die Nachfrage.</p></div>`:''}
    <p class="muted kbd-hint ex-kbd">Tastatur: <kbd>1</kbd> nicht gewusst · <kbd>2</kbd> gewusst · <kbd>Enter</kbd> nächster Begriff · <kbd>P</kbd> Pause</p>
    </aside>`;
  },
  /* Sitzungsraster: Seitenspalte (zuerst im DOM, wie bisher die Leiste oben) und Hauptspalte */
  frame(main){ return `<div class="wgrid ex-run">${this.head()}<div class="c-8 ex-main">${main}</div></div>`; },
  bindHead(v){
    /* Beenden zweistufig: erster Tipp fragt nach, zweiter beendet (4 s Zeitfenster) */
    const end=$('#exEnd',v); let tm=null;
    end.addEventListener('click',()=>{
      if(end.dataset.armed){ if(Date.now()-(+end.dataset.armed)<400) return; clearTimeout(tm); this.finish(); return; }
      end.dataset.armed=String(Date.now()); end.textContent='Wirklich beenden?'; end.classList.add('armed');
      tm=setTimeout(()=>{ if(document.contains(end)){ delete end.dataset.armed; end.textContent='Beenden'; end.classList.remove('armed'); } },4000);
    });
    $('#exPause',v).addEventListener('click',()=>this.pause());
  },
  drawStep(){
    const v=this.view.el, r=this.run, st=r.step; setSession(true); closeAbbrPop();
    if(!st){ this.finish(); return; }
    saveSession();
    if(r.pausedAt){
      v.innerHTML = this.frame(`<div class="wcard ex-paused"><span class="ex-paused-ico" aria-hidden="true"><i></i><i></i></span><b>Pausiert</b><p>Die Zeit steht. Weiter, wenn du bereit bist.</p>
        <button class="btn primary cta neon-once" type="button" id="exResume">Weiter</button></div>`);
      this.bindHead(v); $('#exResume',v).addEventListener('click',()=>this.pause()); $('#exPause',v).focus(); return;
    }
    if(st.kind==='intro'){
      const prompts=[
        ['Einstieg','Stell dich und dein Unternehmen vor: Branche, Geschäftsmodell, deine Abteilung und deine Aufgaben in der letzten Praxisphase.','Ca. 2 Minuten. Nenne ein konkretes Projekt mit Ergebnis – daraus leiten Prüfer oft die erste Fachfrage ab.'],
        ['Bachelorarbeit','Worum ging es in deiner Bachelorarbeit, wie bist du methodisch vorgegangen und was kam heraus?','Forschungsfrage, Methode, drei Kernergebnisse, eine Limitation, eine Empfehlung für die Praxis.']
      ][st.i];
      v.innerHTML = this.frame(`
        <article class="flash exam-card">
          <div class="flash-meta"><span class="cat-tag">${prompts[0]}</span><span class="qtime" id="exQTime" aria-hidden="true">0:00</span></div>
          <h1 class="flash-q" id="title-pruefung" tabindex="-1">${esc(prompts[1])}</h1>
          <p class="flash-hint">${esc(prompts[2])}</p>
          ${(()=>{ const txt=profileText(st.i===0?'firma':'ba'), extra=st.i===0?profileText('projekt'):'';
            return txt||extra ? `<details class="peek"><summary>${CHEV}<span>Erst sprechen, dann: deine Stichpunkte</span></summary><p class="pre">${esc([txt,extra].filter(Boolean).join('\n\n'))}</p></details>`
              : `<p class="fine">Noch keine Stichpunkte. <button class="link" type="button" id="exProfile">Mein Einstieg vorbereiten</button></p>`; })()}
        </article>
        <div class="flash-actions"><button class="btn primary cta neon-once block" type="button" id="exNext">Weiter</button></div>`);
      this.bindHead(v);
      const pf=$('#exProfile',v); if(pf) pf.addEventListener('click',()=>openProfile());
      $('#exNext',v).addEventListener('click',()=>{ r.step = st.i===0 ? {kind:'intro',i:1,t0:Date.now()} : this.remaining()>0 ? this.nextQuestion() : null; this.drawStep(); window.scrollTo(0,0); });
      $('#title-pruefung',v).focus({preventScroll:true});
      return;
    }
    v.innerHTML = this.frame(`<div class="exam-chain" id="exChain"></div><div class="flash-actions" id="exActions"></div>`);
    this.bindHead(v); this.drawTerm(); this.focusActive(false);
  },
  /* Fokus auf das, was gerade zu tun ist: aktive Nachfrage, „Nächster Begriff“ oder den Begriff */
  focusActive(scroll){
    const v=this.view.el, st=this.run.step, last=st.tiles[st.tiles.length-1];
    const el = st.biz===1 ? $('.ex-biz .tile-q',v) : last.r===0 ? $('#exNext',v) : last.p.length ? $('.exam-tile.active .tile-q',v) : $('#title-pruefung',v);
    if(!el) return;
    if(scroll) (last.r===0 && st.biz!==1 ? $('#exActions',v) : el.closest('article')).scrollIntoView({block:'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    el.focus({preventScroll:true});
  },
  /* Begriff als Kachel-Kette: beantwortete Kacheln bleiben stehen, die aktive hat „Nicht gewusst“ / „Gewusst“ */
  drawTerm(){
    const v=this.view.el, st=this.run.step, t=BY_ID[st.id], last=st.tiles[st.tiles.length-1], ex=!!this.run.examiner;
    const viaT = st.via && BY_ID[st.via], viaL = st.via==='intro' ? `<p class="via-line">Anknüpfend an deinen Einstieg:</p>` : viaT ? `<p class="via-line">Anknüpfend an ${termHTML(viaT)}:</p>` : '';
    /* Denkraum (#1): stilles Antwortgerüst aus practice.js (Team A), nur solange der Begriff offen ist */
    const scaf = !ex && this.run.scaffold!==false && typeof scaffoldHTML==='function' ? (()=>{ try{ return scaffoldHTML(t,{cls:'ex-scaffold'})||''; }catch(e){ return ''; } })() : '';
    const tile=x=>{
      const qa=examTile(t,x.p), active=x===last && x.r==null, lvl=x.p.length;
      const res = x.r==null ? '' : `<span class="res-chip ${x.r?'ok':'no'}">${x.r?ico('check'):''}${x.r?'Gewusst':'Nicht gewusst'}</span>`;
      const ans = x.r===0 ? `<div class="tile-ans" id="exShort"><span class="eyebrow">Kurzantwort</span><p>${escAbbr(qa.a,new Set())}</p></div>`
        : x.r===1 ? `<details class="peek" open><summary>${CHEV}<span>Kurzantwort ansehen</span></summary><p>${escAbbr(qa.a,new Set())}</p></details>` : '';
      const btns = active ? `<div class="yn" role="group" aria-label="Selbsteinschätzung"><button type="button" class="yn-btn no" data-r="0"><kbd aria-hidden="true">1</kbd>Nicht gewusst</button><button type="button" class="yn-btn ok" data-r="1"><kbd aria-hidden="true">2</kbd>Gewusst</button></div>` : '';
      /* Prüfer-Ansicht: Musterantwort (und beim Begriff die Kernpunkte) sofort sichtbar – als Erwartungshorizont */
      const kpL = !lvl && Array.isArray(t.kp) ? `<ul class="ex-kp">${t.kp.map(k=>`<li>${esc(k)}</li>`).join('')}</ul>` : '';
      if(ex && active) return (lvl ? `<article class="exam-tile lvl${lvl} active">
          <div class="flash-meta"><span class="fu-tag" aria-hidden="true">${lvl===1?'Nachfrage':'Vertiefung'}</span></div>
          <h2 class="tile-q" tabindex="-1"><span class="sr-only">${lvl===1?'Nachfrage':'Vertiefung'}: </span>${esc(qa.q)}</h2>` : `<article class="flash exam-card">
          <div class="flash-meta"><span class="cat-tag" style="--c:var(--c-${t.c})">${esc(CATS[t.c])}</span><span class="qtime" id="exQTime" aria-hidden="true">${fmt((Date.now()-st.t0)/1000)}</span></div>
          ${viaL}<h1 class="flash-q" id="title-pruefung" tabindex="-1">${questionHTML(t)}</h1>`)
        + `<div class="examiner-box"><span class="eyebrow">Für den Prüfer · Musterantwort</span><p>${escAbbr(qa.a,new Set())}</p>${kpL}</div>${btns}</article>`;
      if(!lvl) return `<article class="flash exam-card${x.r==null?'':' answered'}">
          <div class="flash-meta"><span class="cat-tag" style="--c:var(--c-${t.c})">${esc(CATS[t.c])}</span>${res}<span class="qtime" id="exQTime" title="Zeit für diesen Begriff" aria-hidden="true">${fmt((Date.now()-st.t0)/1000)}</span></div>
          ${viaL}<h1 class="flash-q" id="title-pruefung" tabindex="-1">${questionHTML(t)}</h1>
          ${active?'<p class="flash-hint">Antworte laut, dann schätze dich ehrlich ein.</p>':''}${active?scaf:''}${ans}${btns}</article>`;
      return `<article class="exam-tile lvl${lvl}${active?' active':''}">
          <div class="flash-meta"><span class="fu-tag" aria-hidden="true">${lvl===1?'Nachfrage':'Vertiefung'}</span>${res}</div>
          <h2 class="tile-q" tabindex="-1"><span class="sr-only">${lvl===1?'Nachfrage':'Vertiefung'}: </span>${esc(qa.q)}</h2>${ans}${btns}</article>`;
    };
    closeAbbrPop(); $('#exChain',v).innerHTML = st.tiles.map(tile).join('') + (st.biz ? this.bizHTML(t,ex) : '');
    $('#exActions',v).innerHTML = st.choose ? `<p class="rate-q" id="exChooseLbl">Welche Nachfrage stellst du?</p>
        <div class="choose-list" role="group" aria-labelledby="exChooseLbl">${examQA(t).n.map((f,i)=>`<button type="button" class="option choose" data-i="${i}"><span><b>${esc(f[0])}</b></span></button>`).join('')}</div>
        <button class="btn block" type="button" id="exNoFu">Keine Nachfrage – nächster Begriff</button>`
      : st.biz===1 ? `<button class="btn primary cta neon-once block" type="button" id="exBiz">Nächster Begriff</button>`
      : last.r===0 ? `<button class="btn primary cta neon-once block" type="button" id="exNext" aria-describedby="exShort">Nächster Begriff</button>` : '';
    const bb=$('#exBiz',v); if(bb) bb.addEventListener('click',()=>this.bizDone());
    v.querySelectorAll('.choose').forEach(b=>b.addEventListener('click',()=>{ st.choose=false; st.tiles.push({p:[+b.dataset.i], r:null, t0:Date.now()}); saveSession(); this.drawTerm(); this.focusActive(true); }));
    const nf=$('#exNoFu',v); if(nf) nf.addEventListener('click',()=>{ st.choose=false; this.endTerm(); });
    v.querySelectorAll('.yn-btn').forEach(b=>b.addEventListener('click',()=>this.answer(b.dataset.r==='1')));
    const nx=$('#exNext',v); if(nx) nx.addEventListener('click',()=>this.endTerm());
  },
  /* Selbsteinschätzung der aktiven Kachel: nicht gewusst → Kurzantwort; gewusst → Nachfrage oder direkt nächster Begriff */
  answer(ok){
    const r=this.run, st=r && r.step; if(!st || st.kind!=='term' || r.pausedAt) return;
    const x=st.tiles[st.tiles.length-1]; if(x.r!=null) return;
    x.r = ok?1:0; x.s = Math.round((Date.now()-(x.t0||st.t0))/1000); haptic(6);
    /* Prüfermodus: nach dem gewussten Begriff wählt der Prüfer die Nachfrage selbst */
    if(ok && r.examiner && !x.p.length && examQA(BY_ID[st.id]).n.length){ st.choose=true; saveSession(); this.drawTerm(); const c=$('.choose',this.view.el); if(c) c.focus(); return; }
    const next = ok ? examNextPath(BY_ID[st.id], x.p) : null;
    if(ok && !next){ this.endTerm(); return; }
    if(next) st.tiles.push({p:next, r:null, t0:Date.now()});
    saveSession(); this.drawTerm(); this.focusActive(true);
  },
  /* „Und bei Ihnen im Betrieb?“ (#11): Praxisbezug ohne Musterantwort und ohne Bewertung, höchstens EXAM_BIZ_MAX mal je Simulation */
  bizDue(st){
    const r=this.run, t=BY_ID[st.id];
    return !!(t && t.f) && (r.bizN||0)<EXAM_BIZ_MAX && r.items.length>=1 && st.tiles.every(x=>x.r===1) && this.remaining()>0 && Math.random()<EXAM_BIZ_P;
  },
  bizHTML(t, ex){
    const firm=profileFirmName(), notes=[profileText('firma'), profileText('projekt')].filter(Boolean).join('\n\n');
    /* Titel ohne Klammerzusatz („Handelskalkulation (Bezugs- …)“ → „Handelskalkulation“), eine Frage statt doppeltem „Betrieb“ */
    const tt=t.t.replace(/\s*\([^)]*\)/g,'').trim() || t.t;
    const q = firm ? `Und wie ist das bei ${firm} – wo begegnet Ihnen „${tt}“ dort?` : `Und wie ist das in Ihrem Unternehmen – wo begegnet Ihnen „${tt}“ dort?`;
    return `<article class="exam-tile lvl1 ex-biz${this.run.step.biz===1?' active':''}">
      <div class="flash-meta"><span class="fu-tag" aria-hidden="true">Praxisbezug</span></div>
      <h2 class="tile-q" tabindex="-1"><span class="sr-only">Nachfrage zum Praxisbezug: </span>${esc(q)}</h2>
      <p class="flash-hint">${ex?'Für den Prüfer: Hier gibt es keine Musterantwort. Achte auf ein konkretes Beispiel aus der Praxisphase.':'Keine Musterantwort: Ein konkretes Beispiel aus deiner Praxisphase reicht – oder wie es dort laufen könnte.'} Zählt nicht in die Wertung.</p>
      ${notes?`<details class="peek"><summary>${CHEV}<span>Erst sprechen, dann: deine Stichpunkte</span></summary><p class="pre">${esc(notes)}</p></details>`:''}
    </article>`;
  },
  bizDone(){
    const st=this.run && this.run.step; if(!st || st.kind!=='term' || st.biz!==1 || this.run.pausedAt) return;
    st.biz=2; this.endTerm();
  },
  /* Begriff abschließen. Note: Begriff nicht gewusst = 1, eine Nachfrage nicht gewusst = 2, alles gewusst = 3 */
  endTerm(){
    const r=this.run, st=r && r.step; if(!st || st.kind!=='term') return;
    if(st.tiles.some(x=>x.r==null) || st.biz===1) return;
    if(!st.biz && this.bizDue(st)){ st.biz=1; r.bizN=(r.bizN||0)+1; saveSession(); this.drawTerm(); this.focusActive(true); return; }
    this.commitTerm();
    const full = r.cap && r.items.length>=r.cap;
    r.step = this.remaining()>0 && !full ? this.nextQuestion() : null;
    if(!r.step) this.finish(); else { this.drawStep(); window.scrollTo(0,0); }
  },
  /* Bewertete Kacheln des laufenden Begriffs übernehmen; eine noch offene Nachfrage zählt nicht mit */
  commitTerm(){
    const r=this.run, st=r.step; if(!st || st.kind!=='term') return;
    const done=st.tiles.filter(x=>x.r!=null); if(!done.length) return;
    const res=done.map(x=>x.r), g = res[0]===0 ? 1 : res.includes(0) ? 2 : 3;
    /* tiles: [Pfad, gewusst, Sprechdauer in s]; biz nur fürs Protokoll (nicht in S.exams, keine Wertung) */
    r.items.push(Object.assign({id:st.id, g, secs:Math.round((Date.now()-st.t0)/1000), tiles:done.map(x=>[x.p, x.r, x.s]), via:st.via||null},
      st.biz?{biz:1}:{}));
    rate(st.id, g); r.step=null;
  },
  finish(){
    const r=this.run; if(!r) return;
    if(!r.done){ if(r.pausedAt && r.step && r.step.t0) r.step.t0 += Date.now()-r.pausedAt; this.commitTerm(); }
    setSession(false);
    clearInterval(this.tick); this.tick=null; this.lock(false);
    /* Auswertung und Speichern nur hier; Dauer und Score werden am run festgehalten, damit das Protokoll später ohne neue Zeit gezeichnet werden kann */
    r.done=true; r.dur=Math.round(this.elapsed()); saveSession();
    const items=r.items, n=items.length;
    r.score = n ? items.reduce((a,x)=>a+(x.g-1),0)/(2*n) : 0;
    if(n){ S.exams.push(Object.assign({ts:Date.now(), n, score:r.score, dur:r.dur, m:r.mode==='time'?'time':'exam', items:items.map(x=>[x.id,x.g,0])}, r.examiner?{by:'partner'}:{})); if(S.exams.length>30) S.exams=S.exams.slice(-30); save(); }
    this.drawResult();
  },
  /* Protokoll zeichnen (reine Anzeige): schreibt weder in S.exams noch speichert es etwas; Dauer und Score kommen aus dem run */
  drawResult(){
    const r=this.run; if(!r) return;
    setSession(false);
    const items=r.items, n=items.length, nF=items.reduce((a,x)=>a+(x.tiles?x.tiles.length-1:0),0);
    const score=r.score, dur=r.dur;
    const short = n>0 && n<EXAM_MIN_VERDICT;
    const verdict = !n ? 'Nichts beantwortet' : short ? `Zu kurz für eine Einschätzung – ab ${EXAM_MIN_VERDICT} Begriffen gibt es ein Urteil` : score>=.8 ? 'Sehr gut vorbereitet' : score>=.6 ? 'Gut – schließe noch einzelne Lücken' : score>=.4 ? 'Solide Basis, aber noch Übungsbedarf' : 'Da geht noch was – übe gezielt die Lücken';
    const byCat={}; items.forEach(x=>{ const c=BY_ID[x.id].c; (byCat[c] ||= {s:0,n:0}); byCat[c].s+=x.g-1; byCat[c].n+=2; });
    const weakCats=short?[]:Object.entries(byCat).filter(([,o])=>o.s/o.n<.6).sort((a,b)=>a[1].s/a[1].n-b[1].s/b[1].n).map(([c])=>CATS[c]);
    const toPractice=[...new Set(items.filter(x=>x.g<3).map(x=>x.id))];
    const v=this.view.el;
    const actions = `${toPractice.length?`<button class="btn primary cta" type="button" id="exPractice">Lücken jetzt üben (${toPractice.length})</button>`:''}
        <button class="btn ${toPractice.length?'':'primary cta'}" type="button" id="exAgain">Neue Simulation</button>`;
    v.innerHTML = `
      <div class="view-head"><div><h1 class="view-title" id="title-pruefung" tabindex="-1">Prüfungsprotokoll</h1>
      <p class="view-lead">${r.mode==='time'?'Auf Zeit':'Prüfung'}${r.examiner?' · bewertet von deinem Lernpartner':''} · ${durLabel(dur)} · ${n} ${n===1?'Begriff':'Begriffe'}${nF?` · ${nF} ${nF===1?'Nachfrage':'Nachfragen'}`:''}</p></div></div>
      <div class="wgrid ex-result">
      ${n?`<aside class="c-4 ex-res-aside"><section class="wcard hero ex-res" aria-label="Ergebnis">
        <span class="eyebrow">Gewusst</span>
        <p class="hero-n${short?' dim':''}"><span class="today-n">${Math.round(score*100)}</span><span class="hero-unit">%</span></p>
        <p class="fine ex-res-note">Anteil der Begriffe, die du wusstest – „Nachfrage offen“ zählt halb.</p>
        <p class="verdict-t">${verdict}</p>
        ${weakCats.length?`<p class="fine">${weakCats.length>3?'Am schwächsten in: ':'Schwächer in: '}${weakCats.slice(0,3).map(esc).join(', ')}</p>`:''}
        <ul class="ex-grades">${EXAM_GRADES.slice().reverse().map(([g,l,c])=>{ const k=items.filter(x=>x.g===g).length; return `<li class="${c}"><span class="pg ${c}">${l}</span><span class="ex-gbar" aria-hidden="true"><span style="width:${k/n*100}%"></span></span><b>${k}</b></li>`; }).join('')}</ul>
        ${examTrendHTML(S.exams)}
        <div class="ex-res-actions">${actions}</div></section></aside>`:''}
      ${n?`<section class="c-8 wcard ex-log" aria-labelledby="exLogLbl"><div class="wcard-head"><h2 id="exLogLbl">Gesprächsverlauf</h2>${items.some(x=>x.via)?'<p class="fine">↳ = Anschlussfrage zum vorherigen Begriff oder an deinen Einstieg</p>':''}</div>
        <p class="fine ex-pace-note">Die Zeit je Zeile ist deine Antwort auf den Begriff, ohne Nachfragen. Gut sind etwa 30–90 Sekunden – danach darf der Prüfer nachfragen.</p>
        <p class="fine ex-tap-note">Tippe auf einen Begriff, um die Antwort zu lesen.</p>
        <ol class="protocol">${items.map((x,i)=>{ const t=BY_ID[x.id]; const g=EXAM_GRADES[x.g-1];
        const t0=x.tiles&&x.tiles[0], s0=t0 && Number.isFinite(t0[2]) ? t0[2] : x.secs, pace=examPaceNote(s0, !!(t0 ? t0[1] : x.g>1));
        const fu=(x.tiles||[]).slice(1).map(([p,ok,s])=>{ const qa=examTile(t,p); return qa?`<li class="${ok?'ok':'no'}"><span class="sr-only">${ok?'Gewusst':'Nicht gewusst'}: </span>${esc(qa.q)}${Number.isFinite(s)?` <span class="pfu-t">${fmt(s)}</span>`:''}</li>`:''; }).join('')
          + (x.biz?'<li class="ex-p-extra">Praxisbezug: „Und wie ist das in Ihrem Unternehmen?“ – ohne Wertung</li>':'');
        const via = x.via==='intro' ? `<span class="via-mark" aria-hidden="true">↳ </span><span class="sr-only">Anknüpfend an deinen Einstieg: </span>`
          : x.via&&BY_ID[x.via] ? `<span class="via-mark" aria-hidden="true">↳ </span><span class="sr-only">Anschlussfrage an ${esc(BY_ID[x.via].t)}: </span>` : '';
        const ptTitle = `Antwort auf den Begriff: ${durLabel(s0)}${x.secs>s0+1?` · mit Nachfragen: ${durLabel(x.secs)}`:''}`;
        /* Begriff als Knopf: öffnet die Karte als Sheet (Index i zeigt auf diesen Eintrag, damit gleiche Begriffe eigene Nachfragen haben) */
        const term=`<button type="button" class="link ex-card-btn" data-ex-card="${x.id}" data-ex-i="${i}">${termHTML(t)}</button>`;
        return `<li><span class="pg ${g[2]}">${g[1]}</span><span class="pq">${via}${term}${x.fu?`<span class="ex-pq-fu"><em>Nachfrage:</em> ${esc(x.fu)}</span>`:''}</span><span class="pt" title="${esc(ptTitle)}"><span class="sr-only">Sprechdauer </span>${fmt(s0)}${pace?`<span class="ex-pace" data-pace="${pace}">${pace}</span>`:''}</span>${fu?`<ul class="pfu">${fu}</ul>`:''}</li>`; }).join('')}</ol></section>`
        :`<div class="c-12 row">${actions}</div>`}
      ${r.group?`<div class="c-12">${groupTalkHTML([...new Set(items.filter(x=>x.g<3).sort((a,b)=>a.g-b.g).map(x=>x.id))])}</div>`:''}
      </div>`;
    v.querySelectorAll('.grp-talk .link[data-id]').forEach(b=>b.addEventListener('click',()=>go('lernen',{focusId:b.dataset.id, focus:false})));
    /* Protokoll-Begriff antippen: Karte als Sheet, zuerst die im Lauf offenen Nachfragen. Fokus bleibt am Knopf (closeSheet stellt ihn wieder her). */
    v.querySelectorAll('[data-ex-card]').forEach(b=>b.addEventListener('click',()=>{
      const x=items[+b.dataset.exI], t=BY_ID[b.dataset.exCard]; if(!t) return;
      b.focus({preventScroll:true});
      const body=h(`<div class="case-sheet">${this.openFuHTML(t,x)}${answerHTML(t)}</div>`);
      /* Verweis im Sheet (data-goto) springt ins Lernen: Protokoll merken; der Listener sitzt am Sheet-Inhalt und läuft vor dem document-Handler */
      body.addEventListener('click',e=>{ if(e.target.closest('[data-goto]') && this.run) this.run.back=true; });
      openSheet(t.t, body, {size:'m'});
    }));
    if(toPractice.length) $('#exPractice',v).addEventListener('click',()=>{ go('ueben'); Practice.start(shuffle(toPractice)); });
    $('#exAgain',v).addEventListener('click',()=>{ this.run=null; this.drawSetup(); });
    $('#title-pruefung',v).focus();
  }
};
Exam.view = {id:'pruefung', label:'Prüfung', icon:'exam', render:()=>Exam.render(), leave:()=>Exam.leave()};
document.addEventListener('keydown',e=>{
  if(!current || current.id!=='pruefung' || !Exam.run || Exam.run.done) return;
  if($('#overlayRoot .sheet-backdrop:not(.closing)')) return;
  if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName||'') || e.metaKey||e.ctrlKey||e.altKey) return;
  if(e.repeat){ if(/^[12 ]$|^Enter$/.test(e.key)) e.preventDefault(); return; }   /* gedrückt gehaltene Taste wertet nicht mehrfach */
  const st=Exam.run.step;
  if(e.key==='p' || e.key==='P'){ e.preventDefault(); Exam.pause(); return; }
  if(Exam.run.pausedAt || !st) return;
  if(st.kind==='intro'){ if((e.key===' '||e.key==='Enter') && !(e.target.closest && e.target.closest('button'))){ e.preventDefault(); $('#exNext') && $('#exNext').click(); } return; }
  const last=st.tiles[st.tiles.length-1];
  const onBtn = e.target.closest && e.target.closest('button:not(#exNext):not(#exBiz),summary');
  if(st.biz===1){ if((e.key==='Enter'||e.key===' ') && !onBtn){ e.preventDefault(); Exam.bizDone(); } return; }
  if(last.r==null && /^[12]$/.test(e.key)){ e.preventDefault(); Exam.answer(e.key==='2'); return; }
  if(last.r===0 && (e.key==='Enter'||e.key===' ') && !(e.target.closest && e.target.closest('button:not(#exNext),summary'))){ e.preventDefault(); Exam.endTerm(); }
});
