'use strict';
/* ================= ÜBEN (Active Recall + Spaced Repetition) ================= */
function dueIds(){ const d=today(); return TERMS.filter(t=>{ const r=rec(t.id); return r && r.b>0 && effDue(t.id)<=d; }).map(t=>t.id); }
/* Neue Begriffe: Kernthemen nach Gewicht, dann aktuelle Lage, dann der Rest (passt zum Tagesziel in dailyPlan) */
function newIds(){ const w=t=>(t.f||0)+(t.c==='aktuell'?.5:0); return TERMS.filter(t=>!rec(t.id) || !rec(t.id).b).sort((a,b)=>w(b)-w(a)).map(t=>t.id); }
function weakIds(){
  const cw = typeof caseWeakIds==='function' ? new Set(caseWeakIds()) : new Set();   /* L2: im Fall unsicher */
  return TERMS.filter(t=>{ const r=rec(t.id); return (r && (r.b<=1 || r.ng>r.ok)) || cw.has(t.id); })
    .sort((a,b)=>{ const ra=rec(a.id)||{b:0,ok:0,ng:0}, rb=rec(b.id)||{b:0,ok:0,ng:0}; return (rb.ng-rb.ok)-(ra.ng-ra.ok) || ra.b-rb.b; }).map(t=>t.id);
}
function nextIntervalLabel(id, grade){
  const r = rec(id) || {b:0};
  let b, days;
  if(grade===1){ return 'gleich nochmal'; }
  if(grade>=3 && r.upAt===today()){ const n=effDue(id)-today(); return n<=0?'heute':n===1?'morgen':`in ${n} Tagen`; }
  if(grade===2){ days=1; }
  else { b = grade===4 && !r.b ? 2 : Math.min(5, Math.max(1,r.b) + (grade===3?1:2)); days = INTERVALS[b]; }
  days = examCap(id, today()+days, today()) - today();   /* Kernthemen: spätestens kurz vor der Prüfung */
  return days<=0 ? 'heute' : days===1 ? 'morgen' : `in ${days} Tagen`;
}
function questionHTML(t){ return t.c==='aktuell' ? `Was weißt du zu „${termHTML(t)}“?` : `Erkläre: ${termHTML(t)}`; }

/* Denkraum (Ideen-Team 2, #1): stilles Antwortgerüst, solange die Antwort verdeckt ist – eine Gliederung zum
   Entlangsprechen statt leerer Fläche, dazu die Zahl der erwarteten Kernpunkte als Punkte. Ausgefüllt wird nichts.
   Wird auch in der Simulation genutzt (exam.js). opts.kp=false: ohne Kernpunkte · opts.cls: zusätzliche Klasse. */
function scaffoldHTML(t, opts={}){
  if(!t) return '';
  const steps = t.c==='aktuell' ? ['Was ist los?','Ursachen','Folgen für Unternehmen','Einordnung'] : ['Was ist es?','Wie funktioniert es?','Beispiel','Einordnung · Abgrenzung'];
  const n = opts.kp===false || !Array.isArray(t.kp) ? 0 : t.kp.length;
  return `<div class="scaffold${opts.cls?' '+esc(opts.cls):''}" role="note" aria-label="Antwortgerüst">
    <ol class="scaffold-steps">${steps.map((s,i)=>`<li><span class="scaffold-i" aria-hidden="true">${i+1}</span><span>${s}</span></li>`).join('')}</ol>
    ${n?`<p class="scaffold-kp"><span class="scaffold-dots" aria-hidden="true">${'<i></i>'.repeat(n)}</span><span>${n} ${n===1?'Kernpunkt':'Kernpunkte'}</span></p>`:''}
  </div>`;
}
/* L3 „Ich hänge“: Anstöße in Stufen vor dem Aufdecken – 1. erster Kernpunkt (sonst erste Hälfte der Kernaussage),
   2. das Praxisbeispiel. Wer Hilfe nutzt, kann höchstens „Unsicher“ bewerten. */
function hintSteps(t){
  let first = Array.isArray(t.kp) && t.kp.length ? t.kp[0] : '';
  if(!first){ const w=String(kernOf(t).k||'').split(' '); first = w.length>5 ? w.slice(0,Math.ceil(w.length/2)).join(' ')+' …' : ''; }
  return [first && {l:'Erster Anstoß', x:first}, t.x && {l:'Praxisbeispiel', x:t.x}].filter(Boolean);
}
/* L4 Hörmodus: was vorgelesen wird */
function listenQuestion(t){ return (t.c==='aktuell' ? 'Was weißt du zu: ' : 'Erkläre: ')+t.t; }
function listenAnswer(t){ return examQA(t).a || kernOf(t).k; }
/* Mini-Runde (Ideen-Team 2, #2): 5 Begriffe (ca. 4 Min.) als Standard-Einstieg, danach „Noch 5?“ */
const MINI_ROUND = 5;
/* Rundenende (#4): Prozentzahl erst ab so vielen Begriffen – darunter zählt, was getan wurde */
const PRACTICE_SCORE_MIN = 10;
/* Sanfter Anfang (#4): bis zu 2 fällige, fast sichere Karten (Stufe ≥ 3 oder Stufe 2 ohne Fehlversuch) nach vorn,
   nur bei mindestens 6 Karten in der Auswahl. Gibt [weich, rest] zurück; die Reihenfolge von rest bleibt. */
function practiceSoftStart(ids){
  if(ids.length<6) return [[], ids];
  const d=today(), ok=id=>{ const r=rec(id); return r && r.last!==d && effDue(id)<=d && (r.b>=3 || (r.b===2 && !r.ng)); };
  const soft=ids.filter(ok).sort((a,b)=>rec(b).b-rec(a).b || rec(a).ng-rec(b).ng).slice(0,2);
  return [soft, ids.filter(id=>!soft.includes(id))];
}

/* Interleaving (IDEA-003): Reihenfolge so umsortieren, dass möglichst nie zwei Begriffe
   aus demselben Gebiet direkt aufeinander folgen; die Priorität (fällig vor neu) bleibt grob erhalten. */
function interleave(ids){
  const rest=ids.slice(), out=[];
  while(rest.length){
    const last=out.length ? BY_ID[out[out.length-1]].c : null;
    let i=rest.findIndex(id=>BY_ID[id].c!==last); if(i<0) i=0;
    out.push(rest.splice(i,1)[0]);
  }
  return out;
}
const Practice = {
  cfg:{src:'smart', len:MINI_ROUND, cat:'', feynman:false, deep:true, listen:false},
  /* chunk: laufende Runde ist eine Mini-Runde · chunkSkip: in den Mini-Runden davor schon geübte Begriffe (für „Noch 5“) */
  queue:[], idx:0, revealed:false, busy:false, swipeT:null, results:[], retried:new Set(), kpOn:null, deep:null, chunk:false, chunkSkip:[], help:0, listenT:null,
  render(){
    if(this.queue.length && this.idx < this.queue.length){ this.drawCard(); return; }
    /* Letzte Karte wurde beim Verlassen noch bewertet (laufende Wisch-Animation): Rundenende zeigen statt es zu verschlucken */
    if(this.queue.length && this.results.length){ this.finish(); return; }
    this.drawSetup();
  },
  /* Sitzung bleibt erhalten, wenn man kurz wechselt; Vorlesen stoppt. Eine gerade fliegende Karte wird sofort
     bewertet – sonst feuert ihr Timer später im verborgenen Bereich (Karte zeichnen, Sitzungsmodus an). */
  leave(){ this.flushSwipe(); this.listenStop(); },
  drawSetup(){
    setSession(false); this.cfg.noRate=false; this.listenStop();
    if(this.cfg.listen && !speechOK()) this.cfg.listen=false;
    const v=this.view.el, plan=dailyPlan(), goal=plan.total, weak=weakIds().length;
    /* Ohne Tagesziel gibt es keine Option „Tagesziel“ */
    if(this.cfg.len==='goal' && (this.cfg.src!=='smart' || !goal)) this.cfg.len=MINI_ROUND;
    const lens = [MINI_ROUND].concat(this.cfg.src==='smart' && goal ? ['goal'] : [], [10,20,40]);
    v.innerHTML = `
      <div class="view-head p-head"><div><h1 class="view-title" id="title-ueben">Üben</h1>
      <p class="view-lead">Erst selbst erklären, dann aufdecken und ehrlich bewerten. Die App plant die Wiederholung für dich.</p></div>
      <section class="hero hero-compact p-today" aria-label="Übersicht">
        <span class="eyebrow">Heute dran</span>
        <p class="hero-n"><span class="today-n">${goal}</span><span class="hero-unit">${goal===1?'Begriff':'Begriffe'}</span></p>
        <p class="fine">${plan.due} ${plan.due===1?'Wiederholung':'Wiederholungen'} · ${plan.newCards} neu · ${weak} ${weak===1?'Schwachstelle':'Schwachstellen'}</p>
      </section></div>
      <div class="wgrid p-setup">
        <div class="c-8 p-opts">
          <section class="wcard p-opt" aria-labelledby="srcLbl"><div class="wcard-head"><h2 id="srcLbl">Was möchtest du üben?</h2></div>
            <div class="option-list" role="radiogroup" aria-labelledby="srcLbl">
              ${this.opt('smart','Empfohlen', goal ? `Dein Tagesziel: ${[plan.due?`${plan.due} ${plan.due===1?'Wiederholung':'Wiederholungen'}`:'', plan.newCards?`${plan.newCards} ${plan.newCards===1?'neuer Begriff':'neue Begriffe'}`:''].filter(Boolean).join(', dann ')}${plan.newCards?' (Kernthemen zuerst)':''}` : 'Fällige Wiederholungen zuerst, dann neue Begriffe (Kernthemen zuerst)')}
              ${this.opt('classics','Kernthemen',`Die ${CLASSICS.length} besonders prüfungsrelevanten Begriffe, ${KERN_QUELLE}`)}
              ${this.opt('weak','Schwachstellen',weak?`${weak} ${weak===1?'Begriff, der':'Begriffe, die'} zuletzt nicht ${weak===1?'saß':'saßen'}`:'Noch keine – erst ein paar Begriffe üben', !weak)}
              ${this.opt('cat','Ein Themengebiet','Gezielt ein Gebiet durcharbeiten')}
            </div>
            <select id="pCat" aria-label="Themengebiet wählen" ${this.cfg.src==='cat'?'':'hidden'}>
              ${CAT_ORDER.map(c=>`<option value="${c}" ${this.cfg.cat===c?'selected':''}>${esc(CATS[c])}</option>`).join('')}
            </select>
          </section>
          <section class="wcard p-opt" aria-labelledby="lenLbl"><div class="wcard-head"><h2 id="lenLbl">Wie viele Begriffe?</h2></div>
            <div class="seg" role="group" aria-labelledby="lenLbl">${lens.map(n=>`<button type="button" data-len="${n}" aria-pressed="${this.cfg.len===n}"${n===MINI_ROUND?' class="seg-mini"':''}>${n==='goal'?`Tagesziel (${goal})`:n===MINI_ROUND?`<b>${n}</b> · Mini-Runde`:n}</button>`).join('')}</div>
            <p class="fine p-mini-note">Empfohlen: Mini-Runden mit ${MINI_ROUND} Begriffen, ca. 4 Minuten. Danach entscheidest du, ob du noch ${MINI_ROUND} machst.</p>
          </section>
          <section class="wcard p-opt" aria-labelledby="modeLbl"><div class="wcard-head"><h2 id="modeLbl">Lernmodus</h2></div>
            <div class="p-toggles">
              <label class="toggle"><input type="checkbox" id="pFeyn" ${this.cfg.feynman?'checked':''}><span><b>Feynman-Modus</b>${helpTip('Feynman-Modus')}<br><span class="muted">Erklär jeden Begriff so, dass ein Erstsemester ihn versteht. Was du einfach erklären kannst, hast du verstanden.</span></span></label>
              <label class="toggle"><input type="checkbox" id="pDeep" ${this.cfg.deep?'checked':''}><span><b>Prüfer-Nachfragen</b><br><span class="muted">Weißt du ein Kernthema, das du schon kennst, hakt der Prüfer einmal nach – wie in der echten Prüfung.</span></span></label>
              ${speechOK()?`<label class="toggle"><input type="checkbox" id="pListen" ${this.cfg.listen?'checked':''}><span><b>Hörmodus</b><br><span class="muted">Für unterwegs: Die App liest den Begriff vor, lässt dir ${speechPrefs().pause} Sekunden Denkpause und liest dann die Antwort. Nichts wird aufgenommen.</span></span></label>`:''}
            </div>
          </section>
          ${typeof contrastSetupHTML==='function'?contrastSetupHTML():''}
          ${typeof casesSetupHTML==='function'?casesSetupHTML():''}
        </div>
        <aside class="c-4 p-aside" aria-labelledby="sumLbl">
          <div class="wcard p-sum">
            <div class="wcard-head"><h2 id="sumLbl">Deine Runde</h2></div>
            <div id="pSum" aria-live="polite">${this.summaryHTML()}</div>
            <button class="btn primary cta block" type="button" id="pStart">Los geht’s</button>
            <p class="muted kbd-hint">Tastatur: <kbd>Leertaste</kbd> aufdecken · <kbd>1</kbd>–<kbd>4</kbd> bewerten</p>
          </div>
          <div class="grp-actions"><button class="link" type="button" id="pGroup">${ico('share')}Mit Lerngruppe teilen</button>
            <button class="link" type="button" id="pGroupOpen">Runde einer Lerngruppe öffnen</button></div>
        </aside>
      </div>`;
    const upd=()=>{ const s=$('#pSum',v); if(s) s.innerHTML=this.summaryHTML(); };
    v.querySelectorAll('[role="radio"]').forEach(b=>b.addEventListener('click',()=>{ const src=b.dataset.src; this.cfg.src=src; this.drawSetup(); const again=$(`[role="radio"][data-src="${src}"]`,v); if(again) again.focus(); }));
    v.querySelectorAll('[data-len]').forEach(b=>b.addEventListener('click',()=>{ this.cfg.len=b.dataset.len==='goal'?'goal':+b.dataset.len; v.querySelectorAll('[data-len]').forEach(x=>x.setAttribute('aria-pressed',x===b)); upd(); }));
    const sel=$('#pCat',v); if(!this.cfg.cat) this.cfg.cat=CAT_ORDER[0]; sel.addEventListener('change',()=>{ this.cfg.cat=sel.value; upd(); });
    $('#pFeyn',v).addEventListener('change',e=>{ this.cfg.feynman=e.target.checked; upd(); });
    $('#pDeep',v).addEventListener('change',e=>{ this.cfg.deep=e.target.checked; upd(); });
    const pl=$('#pListen',v); if(pl) pl.addEventListener('change',e=>{ this.cfg.listen=e.target.checked; upd(); });
    $('#pStart',v).addEventListener('click',()=>this.start());
    /* U4: dieselbe Runde für die Lerngruppe – die Warteschlange wird hier festgelegt und geteilt */
    $('#pGroup',v).addEventListener('click',()=>{
      const ids=this.buildQueue(this.cfg.src, this.cfg.cat||CAT_ORDER[0], this.cfg.len).slice(0,GROUP_MAX);
      if(!ids.length){ toast('Für diese Auswahl gibt es gerade keine Begriffe'); return; }
      openGroupShare({m:'u', opt:(this.cfg.feynman?'f':'')+(this.cfg.deep?'d':'')||'0', ids, onStart:()=>this.start(ids.slice(),{group:true})});
    });
    $('#pGroupOpen',v).addEventListener('click',openGroupPaste);
  },
  /* Zusammenfassung „Deine Runde“: Anzahl (wie die echte Warteschlange), grobe Dauer (~45 s je Begriff), gewählte Optionen */
  summaryHTML(){
    const c=this.cfg, n=this.buildQueue(c.src, c.cat||CAT_ORDER[0], c.len).length, min=Math.max(1,Math.round(n*.75));
    const src={smart:'Empfohlen', classics:'Kernthemen', weak:'Schwachstellen', cat:'Themengebiet: '+(CATS[c.cat]||'')}[c.src];
    return `<p class="hero-n p-sum-n"><span class="today-n">${n}</span><span class="hero-unit">${n===1?'Begriff':'Begriffe'}</span></p>
      <p class="fine p-sum-time">${n?`ca. ${min} ${min===1?'Minute':'Minuten'}`:'Für diese Auswahl ist heute alles erledigt.'}</p>
      <ul class="p-sum-list">
        <li><span>Auswahl</span><b>${esc(src)}</b></li>
        <li><span>Feynman-Modus</span><b>${c.feynman?'an':'aus'}</b></li>
        <li><span>Prüfer-Nachfragen</span><b>${c.deep?'an':'aus'}</b></li>
        ${c.listen?`<li><span>Hörmodus</span><b>an · ${speechPrefs().pause} s Pause</b></li>`:''}
      </ul>`;
  },
  opt(src,title,desc,off){
    const on=this.cfg.src===src;
    return `<button type="button" class="option" role="radio" aria-checked="${on}" data-src="${src}"${off?' disabled aria-disabled="true"':''}><span class="radio" aria-hidden="true"></span><span><b>${title}</b><span>${esc(desc)}</span></span></button>`;
  },
  /* skip: Begriffe auslassen (bei „Noch 5“ die schon geübten). Mini-Runde „Empfohlen“ = die ersten 5 des Tagesziels. */
  buildQueue(src, cat, len, skip){
    let ids=[];
    if(len==='goal' && src!=='smart') len=20;
    const keep = skip && skip.length ? (id=>!skip.includes(id)) : ()=>true;
    if(len==='goal' || (len===MINI_ROUND && src==='smart' && dailyPlan().total)){
      const plan=dailyPlan();
      const [soft, due]=practiceSoftStart(shuffle(plan.dueList).filter(keep).sort((a,b)=>rec(a).b-rec(b).b));
      ids = soft.concat(interleave(due), interleave(newIds().slice(0,plan.newCards).filter(keep))).filter((x,i,a)=>a.indexOf(x)===i);
      return len==='goal' ? ids : ids.slice(0,len);
    }
    if(src==='smart'){ ids = shuffle(dueIds()).sort((a,b)=>rec(a).b-rec(b).b).concat(newIds()); }
    else if(src==='classics'){ const d=today(); ids = shuffle(CLASSICS.map(t=>t.id)).sort((a,b)=>{ const ra=rec(a), rb=rec(b); const pa=!ra?1:(effDue(a)<=d?0:2), pb=!rb?1:(effDue(b)<=d?0:2); return pa-pb; }); }
    else if(src==='weak'){ ids = weakIds(); }
    else { const d=today(); ids = shuffle(TERMS.filter(t=>t.c===cat).map(t=>t.id)).sort((a,b)=>{ const ra=rec(a), rb=rec(b); const pa=!ra?1:(effDue(a)<=d?0:2), pb=!rb?1:(effDue(b)<=d?0:2); return pa-pb; }); }
    ids=[...new Set(ids)].filter(keep);
    /* Sanfter Anfang: Schwachstellen bewusst ohne (dort ginge es sonst am Zweck vorbei) */
    const [soft, rest] = src==='weak' ? [[], ids] : practiceSoftStart(ids);
    ids=rest.slice(0, Math.max(0, len-soft.length));
    return soft.concat(src==='cat' ? ids : interleave(ids));
  },
  /* opts.noRate: Aufwärmen ohne Bewertung – gilt nur für genau diese Runde
     opts.more: „Noch 5“ – setzt die Mini-Runden-Folge fort (schon geübte Begriffe auslassen) */
  start(ids, opts={}){
    if(this.cfg.len==='goal' && this.cfg.src!=='smart') this.cfg.len=20;
    const replaced = this.queue.length && this.idx < this.queue.length && this.results.length;
    this.flushSwipe(); this.cfg.noRate=!!opts.noRate; this.group=!!opts.group;
    if(!opts.more) this.chunkSkip=[];
    this.chunk = !ids && !opts.noRate && this.cfg.len===MINI_ROUND;
    this.queue = ids || this.buildQueue(this.cfg.src, this.cfg.cat, this.cfg.len, this.chunkSkip);
    if(replaced && this.queue.length) toast('Neue Runde gestartet, die vorherige ist beendet');
    if(!this.queue.length){ this.drawEmpty(); return; }
    this.idx=0; this.results=[]; this.retried=new Set(); this.revealed=false;
    this.drawCard(); window.scrollTo(0,0);
  },
  drawEmpty(){
    setSession(false);
    const v=this.view.el;
    v.innerHTML = `<div class="view-head"><div><h1 class="view-title" id="title-ueben">Üben</h1></div></div>
      <div class="focus-col"><div class="panel empty">${ico('check')}<b>Hier ist gerade nichts zu tun</b>${this.cfg.src==='weak'?'Du hast noch keine Schwachstellen. Übe zuerst ein paar Begriffe.':'Für diese Auswahl ist heute alles erledigt.'}
      <div class="row row-center mt-4"><button class="btn primary cta" type="button" id="pClassics">Kernthemen üben</button><button class="btn" type="button" id="pBack">Zurück</button></div></div></div>`;
    $('#pClassics',v).addEventListener('click',()=>{ this.cfg.src='classics'; this.cfg.len=20; this.start(); });
    $('#pBack',v).addEventListener('click',()=>{ this.queue=[]; this.drawSetup(); });
    $('#title-ueben',v).focus();
  },
  drawCard(){
    const v=this.view.el, id=this.queue[this.idx], t=BY_ID[id], n=this.queue.length;
    clearTimeout(this.swipeT); this.busy=false; this.revealed=false; this.kpOn=null; this.deep=null; this.help=0; this.listenStop(); setSession(true); closeAbbrPop();
    const hints=this.cfg.noRate?[]:hintSteps(t), listen=this.listening();
    v.innerHTML = this.sessionHTML(`
      <article class="flash" aria-labelledby="title-ueben">
        <div class="flash-meta"><span class="cat-tag" style="--c:var(--c-${t.c})">${esc(CATS[t.c])}</span>${this.cfg.noRate?'<span class="fu-tag">Aufwärmen</span>':`<span class="lvl ${level(id)}">${LEVEL_LABEL[level(id)]}</span>`}</div>
        <h1 class="flash-q" id="title-ueben" tabindex="-1"><span class="sr-only">${t.c==='aktuell'?'Was weißt du zu':'Erkläre:'} </span>${termHTML(t)}</h1>
        <p class="flash-hint">${this.cfg.feynman ? '<b>Feynman:</b> Erklär es so, dass ein Erstsemester es versteht – ohne Fachjargon, mit einem Alltagsbeispiel.' : 'Sag die Antwort laut oder in Gedanken, bevor du aufdeckst.'}</p>
        ${listen?this.listenBoxHTML():''}
        ${scaffoldHTML(t, {cls:'p-scaffold'})}
        <div class="p-hint" id="pHint" hidden></div>
        <div class="flash-answer" id="pAnswer" hidden></div>
      </article>
      <div class="flash-actions dock" id="pActions">
        ${hints.length?`<button class="btn block p-help-btn" type="button" id="pHelp"><kbd aria-hidden="true">H</kbd>Ich hänge</button>`:''}
        <button class="btn primary cta block" type="button" id="pReveal">Antwort aufdecken</button>
      </div>`, {live:true, mode:this.cfg.noRate?'warm':listen?'listen':'card', hint:hints.length>0});
    $('#pQuit',v).addEventListener('click',()=>this.finish(true));
    $('#pReveal',v).addEventListener('click',()=>this.reveal());
    const hb=$('#pHelp',v); if(hb) hb.addEventListener('click',()=>this.helpStep());
    this.bindGestures($('.flash',v));
    $('#title-ueben',v).focus({preventScroll:true});
    saveSession();
    if(listen) this.listenRun(listenQuestion(t), ()=>this.reveal());
  },
  /* L3: nächste Hilfestufe zeigen; der Knopf verschwindet, wenn alle Anstöße gezeigt sind */
  helpStep(){
    if(this.revealed || this.cfg.noRate || this.deep) return;
    const v=this.view.el, t=BY_ID[this.queue[this.idx]], steps=hintSteps(t);
    if(this.help>=steps.length) return;
    this.help++; haptic(4);
    const box=$('#pHint',v);
    box.innerHTML = `<p class="p-hint-note">Mit Hilfe zählt die Antwort höchstens als „Unsicher“.</p>`
      + steps.slice(0,this.help).map(s=>`<div class="p-hint-step"><span class="eyebrow">${s.l}</span><p>${escAbbr(s.x,new Set())}</p></div>`).join('');
    box.hidden=false;
    const b=$('#pHelp',v);
    if(b){ if(this.help>=steps.length){ const r=$('#pReveal',v); b.remove(); if(r) r.focus({preventScroll:true}); } else b.innerHTML='<kbd aria-hidden="true">H</kbd>Noch ein Anstoß'; }
    if(this.listening()){ this.listenStop(); this.listenRun(steps[this.help-1].x, ()=>this.reveal()); }   /* Anstoß vorlesen, dann neue Denkpause */
  },
  /* L4: Hörmodus aktiv (nicht beim Aufwärmen) */
  listening(){ return !!this.cfg.listen && !this.cfg.noRate && speechOK(); },
  listenBoxHTML(){
    return `<div class="p-listen" id="pListen" aria-live="polite"><span class="pl-ico" aria-hidden="true">${ico('volume')}</span>
      <span class="pl-state" id="plState">Liest vor …</span>
      <span class="pl-bar" aria-hidden="true"><span id="plBar"></span></span>
      <button class="btn text pl-replay" type="button" id="plReplay">Nochmal vorlesen</button></div>`;
  },
  /* Vorlesen → Denkpause mit sichtbarem Balken → then() (aufdecken). Jeder neue Lauf bricht den alten ab. */
  listenRun(text, then){
    const v=this.view.el, run=++this.listenN, alive=()=>run===this.listenN;
    const st=$('#plState',v), bar=$('#plBar',v), rp=$('#plReplay',v);
    if(rp) rp.onclick=()=>{ this.listenStop(); this.listenRun(text, then); };
    if(st) st.textContent='Liest vor …'; if(bar){ bar.style.transition='none'; bar.style.width='0'; }
    speak(text).then(()=>{
      if(!alive()) return;
      const sec=speechPrefs().pause;
      if(st) st.textContent=`Denkpause · ${sec} s – antworte laut`;
      if(bar){ void bar.offsetWidth; bar.style.transition=`width ${sec}s linear`; bar.style.width='100%'; }
      this.listenT=setTimeout(()=>{ this.listenT=null; if(alive()) then(); }, sec*1000);
    });
  },
  /* Antwort vorlesen (nach dem Aufdecken) */
  listenSay(text){
    const v=this.view.el, run=++this.listenN, st=$('#plState',v), bar=$('#plBar',v), rp=$('#plReplay',v);
    clearTimeout(this.listenT); this.listenT=null;
    if(bar){ bar.style.transition='none'; bar.style.width='100%'; }
    if(st) st.textContent='Antwort …';
    if(rp) rp.onclick=()=>this.listenSay(text);
    speak(text).then(ok=>{ if(run===this.listenN && st) st.textContent='Wie war deine Antwort?'; });
  },
  listenStop(){ this.listenN=(this.listenN||0)+1; clearTimeout(this.listenT); this.listenT=null; if(typeof speechStop==='function') speechStop(); },
  /* Sitzungsrahmen (Web): Hauptspalte mit Karte und Bewertung, daneben klebende Seitenspalte mit
     Rundenfortschritt, Bewertungen bisher und Tastenkürzeln. Seitenspalte steht im DOM zuerst (Beenden bleibt
     erstes Bedienelement wie bisher), das Raster setzt sie rechts daneben. */
  sessionHTML(main, {live, mode, hint}){
    const n=this.queue.length, i=this.idx, pct=i/n*100;
    const cnt=[0,0,0,0,0]; this.results.forEach(r=>cnt[r.g]++);
    const tally = this.cfg.noRate ? '' : `<div class="p-tally-wrap"><span class="eyebrow" id="tallyLbl">Bisher bewertet</span>
      <ul class="p-tally" aria-labelledby="tallyLbl">${[[1,'Nicht gewusst'],[2,'Unsicher'],[3,'Gewusst'],[4,'Sofort sicher']].map(([g,l])=>`<li class="t${g}"><i aria-hidden="true"></i><span>${l}</span><b>${cnt[g]}</b></li>`).join('')}</ul></div>`;
    const k=(keys,label,step)=>`<li data-step="${step}"><span class="p-keys-k">${keys}</span><span>${label}</span></li>`;
    const keys = mode==='deep'
      ? k('<kbd>Leertaste</kbd>','Antwort aufdecken','ask')+k('<kbd>1</kbd>','Nicht gewusst','rate')+k('<kbd>2</kbd>','Gewusst','rate')
      : mode==='listen'
      ? (hint?k('<kbd>H</kbd>','Ich hänge – Anstoß','ask'):'')+k('<kbd>Leertaste</kbd>','Sofort aufdecken','ask')+k('<kbd>1</kbd>','Nicht gewusst','rate')+k('<kbd>2</kbd>','Unsicher','rate')+k('<kbd>3</kbd>','Gewusst','rate')
      : mode==='warm'
      ? k('<kbd>Leertaste</kbd>','Antwort aufdecken','ask')+k('<kbd>Leertaste</kbd>','Nächster Begriff','rate')
      : (hint?k('<kbd>H</kbd>','Ich hänge – Anstoß','ask'):'')+k('<kbd>Leertaste</kbd>','Antwort aufdecken','ask')+k('<kbd>1</kbd>','Nicht gewusst','rate')+k('<kbd>2</kbd>','Unsicher','rate')+k('<kbd>3</kbd>','Gewusst','rate')+k('<kbd>4</kbd>','Sofort sicher','rate');
    return `<div class="wgrid p-session" data-step="ask">
      <aside class="c-4 p-side" aria-label="Rundenfortschritt">
        <div class="wcard p-round">
          <div class="session-top">
            <span class="session-count"${live?' aria-live="polite"':''}>Begriff ${i+1} von ${n}</span>
            <button class="btn text" type="button" id="pQuit">Beenden</button>
          </div>
          <div class="pbar" ${live?`role="progressbar" aria-label="Fortschritt der Sitzung" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${i}"`:'aria-hidden="true"'}><span style="width:${pct}%"></span></div>
          <p class="fine p-left">${n-i===1?'Letzter Begriff':`noch ${n-i} Begriffe`} · ca. ${Math.max(1,Math.round((n-i)*.75))} Min.</p>
          ${tally}
        </div>
        <div class="wcard p-keys">
          <span class="eyebrow" id="keysLbl">Tastenkürzel</span>
          <ul aria-labelledby="keysLbl">${keys}</ul>
          <p class="fine">Auch <kbd>Enter</kbd> deckt auf.</p>
        </div>
      </aside>
      <div class="c-8 p-main">${main}</div>
    </div>`;
  },
  step(st){ const ps=$('.p-session',this.view.el); if(ps) ps.dataset.step=st; },
  reveal(){
    if(this.revealed) return; this.revealed=true;
    const v=this.view.el, id=this.queue[this.idx], t=BY_ID[id];
    const kp=Array.isArray(t.kp) && t.kp.length ? t.kp : null;
    this.kpOn = kp ? kp.map(()=>false) : null;
    const a=$('#pAnswer',v);
    a.innerHTML = (kp ? `<div class="kp-box"><p class="kp-q" id="kpLbl">Was davon hast du gesagt? <span class="muted">Abhaken</span></p>
        <div class="kp-list" role="group" aria-labelledby="kpLbl">${kp.map((x,i)=>`<button type="button" class="kp" data-i="${i}" aria-pressed="false"><span class="kp-box-ico" aria-hidden="true">${ico('check')}</span><span>${esc(x)}</span></button>`).join('')}</div></div>` : '')
      + answerHTML(t, {compact:!!kp});
    a.hidden=false; a.classList.add('reveal');
    const fl=$('.flash',v); fl.classList.add('revealed'); haptic(6); this.step('rate');
    const sc=$('.p-scaffold',fl); if(sc) sc.remove();   /* Denkraum verschwindet, sobald die Antwort da ist */
    if(this.listening()) this.listenSay(listenAnswer(t)); else this.listenStop();
    if(this.cfg.noRate){
      $('#pActions',v).innerHTML = `<button class="btn primary cta neon-once block" type="button" id="pWarmNext">${this.idx+1<this.queue.length?'Nächster Begriff':'Fertig'}</button>`;
      $('#pWarmNext',v).addEventListener('click',()=>this.commit(3));
      a.setAttribute('tabindex','-1'); a.focus({preventScroll:true}); return;
    }
    const helped=this.help>0, listen=this.listening();
    /* Hörmodus: drei große Knöpfe und „Weiter ohne Bewertung“ (keine Stufenänderung) */
    const grades = listen ? [[1,'Nicht gewusst','r1'],[2,'Unsicher','r2'],[3,'Gewusst','r3']] : [[1,'Nicht gewusst','r1'],[2,'Unsicher','r2'],[3,'Gewusst','r3'],[4,'Sofort sicher','r4']];
    $('#pActions',v).innerHTML = `
      <p class="rate-q" id="rateLbl" aria-live="polite">${helped?'Mit Hilfe geht höchstens „Unsicher“':kp?'Hake ab, was du gesagt hast – oder bewerte direkt':'Wie gut konntest du es erklären?'}</p>
      <div class="rate-grid${listen?' rate-grid-3':''}" role="group" aria-labelledby="rateLbl">
        ${grades.map(([g,l,c])=>{ const off=helped && g>=3;
          return `<button type="button" class="rate ${c}" data-g="${g}"${off?' disabled aria-disabled="true"':''}><kbd aria-hidden="true">${g}</kbd><b>${l}</b><span>${off?'nach Hilfe gesperrt':nextIntervalLabel(id,g)}</span></button>`; }).join('')}
      </div>
      ${listen?`<button class="btn block p-hold" type="button" id="pHold">Weiter ohne Bewertung</button>`:''}
      <p class="fine rubric">Gewusst: Kernaussage und Beispiel frei erklärt. Sofort sicher: dazu die Einordnung, ohne Zögern. Unsicher: nur Teile oder mit Hängern.</p>
      <p class="swipe-hint" aria-hidden="true">Oder wischen: ← nicht gewusst · gewusst →</p>`;
    v.querySelectorAll('.rate').forEach(b=>b.addEventListener('click',()=>this.grade(+b.dataset.g)));
    const ph=$('#pHold',v); if(ph) ph.addEventListener('click',()=>this.hold());
    a.querySelectorAll('.kp').forEach(b=>b.addEventListener('click',()=>{ const i=+b.dataset.i; this.kpOn[i]=!this.kpOn[i]; b.setAttribute('aria-pressed',this.kpOn[i]); haptic(4); this.suggest(); }));
    a.setAttribute('tabindex','-1'); a.focus({preventScroll:true});
  },
  /* Bewertungsvorschlag aus den abgehakten Kernpunkten (Rawson & Dunlosky: Abgleich mit Kernaussagen macht
     die Selbsteinschätzung genauer). Alle → Gewusst (bei bekanntem Begriff Sofort sicher), ab 60 % → Unsicher, sonst Nicht gewusst. Nur Vorschlag. */
  suggestedGrade(){
    if(!this.kpOn) return null;
    const n=this.kpOn.length, k=this.kpOn.filter(Boolean).length, r=rec(this.queue[this.idx]);
    const g = k===n ? (r && r.b>=2 ? 4 : 3) : k/n>=.6 ? 2 : 1;
    return this.help ? Math.min(g,2) : g;
  },
  suggest(){
    const v=this.view.el, g=this.suggestedGrade(), k=this.kpOn.filter(Boolean).length, n=this.kpOn.length;
    v.querySelectorAll('.rate').forEach(b=>b.classList.toggle('suggested', +b.dataset.g===g));
    const lbl=$('#rateLbl',v); if(lbl) lbl.innerHTML = `${k} von ${n} Kernpunkten · Vorschlag: <b>${['','Nicht gewusst','Unsicher','Gewusst','Sofort sicher'][g]}</b>`;
    /* Fehlt viel, gleich die ausführliche Antwort zeigen */
    if(g<=2 && k>0){ const m=$('.ans-more',v); if(m) m.open=true; }
  },
  /* Prüfer-Nachfrage (Tiefenmodus): bei bekannten Kernthemen nach „Gewusst“ eine Nachfrage aus der Prüfungsfassung */
  needsDeep(id, g){
    const t=BY_ID[id], r=rec(id);
    return this.cfg.deep && !this.cfg.noRate && g>=3 && t && t.f && r && r.b>=2 && examQA(t).n.length>0;
  },
  showDeep(g){
    const v=this.view.el, id=this.queue[this.idx], t=BY_ID[id], e=examQA(t);
    const qi=Math.floor(Math.random()*e.n.length), [q,ans]=e.n[qi];
    this.deep={g, qi, shown:false, miss:this.kpMiss()}; this.revealed=false; this.busy=false; closeAbbrPop();
    v.innerHTML = this.sessionHTML(`
      <article class="flash deep-card" aria-labelledby="title-ueben">
        <div class="flash-meta"><span class="fu-tag">Nachfrage des Prüfers</span><span class="muted fine">zu ${termHTML(t)}</span></div>
        <h1 class="flash-q deep-q" id="title-ueben" tabindex="-1">${esc(q)}</h1>
        <p class="flash-hint">Antworte laut, dann aufdecken. Weißt du es nicht, steigt der Begriff diesmal nicht auf – er wird aber auch nicht zurückgestuft.</p>
        <div class="flash-answer" id="pDeepAns" hidden><span class="eyebrow">Antwort</span><p>${escAbbr(ans,new Set())}</p></div>
      </article>
      <div class="flash-actions dock" id="pActions"><button class="btn primary cta block" type="button" id="pDeepReveal">Antwort aufdecken</button></div>`, {live:false, mode:'deep'});
    $('#pQuit',v).addEventListener('click',()=>this.finish(true));
    $('#pDeepReveal',v).addEventListener('click',()=>this.revealDeep());
    if(this.listening()){ const box=h(this.listenBoxHTML()); $('.deep-card .flash-hint',v).after(box); this.listenRun(q, ()=>this.revealDeep()); }
    $('.deep-card',v).addEventListener('click',e=>{ if(!this.deep.shown && !e.target.closest('button,a,abbr')) this.revealDeep(); });
    $('#title-ueben',v).focus({preventScroll:true}); window.scrollTo(0,0);
  },
  revealDeep(){
    if(!this.deep || this.deep.shown) return; this.deep.shown=true;
    const v=this.view.el; $('#pDeepAns',v).hidden=false;
    if(this.listening()) this.listenSay(examQA(BY_ID[this.queue[this.idx]]).n[this.deep.qi][1]); else this.listenStop(); $('#pDeepAns',v).classList.add('reveal'); haptic(6); this.step('rate');
    $('#pActions',v).innerHTML = `<p class="rate-q" id="deepLbl">Konntest du die Nachfrage beantworten?</p>
      <div class="yn" role="group" aria-labelledby="deepLbl"><button type="button" class="yn-btn no" data-r="0"><kbd aria-hidden="true">1</kbd>Nicht gewusst</button><button type="button" class="yn-btn ok" data-r="1"><kbd aria-hidden="true">2</kbd>Gewusst</button></div>`;
    v.querySelectorAll('.yn-btn').forEach(b=>b.addEventListener('click',()=>this.answerDeep(b.dataset.r==='1')));
  },
  answerDeep(ok){
    const dp=this.deep; if(!dp || !dp.shown) return;
    haptic(ok?10:[6,40,6]);
    this.commit(ok ? dp.g : 3, {deep: ok?1:0, miss: dp.miss, rateAs: ok ? null : 'hold'});   /* Begriff gewusst, Nachfrage offen: im Ergebnis „gewusst“, im Lernstand ohne Aufstieg */
  },
  /* Nicht abgehakte Kernpunkte (Indizes) für das Rundenende */
  /* Nur wenn abgehakt wurde: wer direkt bewertet, hat nichts „vergessen“ */
  kpMiss(){ return this.kpOn && this.kpOn.some(Boolean) ? this.kpOn.map((on,i)=>on?-1:i).filter(i=>i>=0) : null; },
  bindGestures(card){
    if(!card) return;
    /* Tippen auf die Karte deckt auf; nach dem Aufdecken: wischen rechts = gewusst, links = nicht gewusst */
    card.addEventListener('click',e=>{ if(!this.revealed && !e.target.closest('button,a,summary,details')) this.reveal(); });
    let x0=null, y0=0, dx=0, active=false;
    const stamp=h('<span class="stamp" aria-hidden="true"></span>'); card.appendChild(stamp);
    card.addEventListener('pointerdown',e=>{ if(!this.revealed || e.pointerType==='mouse' || e.target.closest('button,summary,abbr')) return; x0=e.clientX; y0=e.clientY; dx=0; active=false; });
    card.addEventListener('pointermove',e=>{
      if(x0===null) return; dx=e.clientX-x0; const dy=e.clientY-y0;
      if(!active){ if(Math.abs(dx)>12 && Math.abs(dx)>Math.abs(dy)*1.4){ active=true; card.style.transition='none'; } else if(Math.abs(dy)>12){ x0=null; return; } else return; }
      e.preventDefault();
      card.style.transform=`translateX(${dx}px) rotate(${dx/40}deg)`;
      const p=Math.min(1,Math.abs(dx)/110); stamp.style.opacity=p; stamp.textContent = dx>0?'Gewusst':'Nicht gewusst'; stamp.className='stamp '+(dx>0?'pos':'neg');
    },{passive:false});
    const end=()=>{ if(x0===null) return; x0=null; card.style.transition=''; 
      if(active && Math.abs(dx)>110 && !this.busy){ const g=dx>0?3:1, idx=this.idx; this.busy=true; card.style.transform=`translateX(${dx>0?120:-120}%) rotate(${dx/30}deg)`; card.style.opacity='0';
        /* Sperre: während der Wisch-Animation zählen weder Tasten noch Buttons; bewertet wird nur die gesehene Karte */
        clearTimeout(this.swipeT); this.pendingG=g; this.swipeT=setTimeout(()=>{ this.swipeT=null; this.busy=false; this.pendingG=null; if(this.idx===idx && this.revealed) this.grade(g,true); },160); }
      else { card.style.transform=''; stamp.style.opacity=0; } active=false; };
    card.addEventListener('pointerup',end); card.addEventListener('pointercancel',end);
  },
  /* viaSwipe: true = per Wischgeste, 'fly' = nach der Raus-Flieg-Animation beim Tippen */
  grade(g, viaSwipe){
    if(!this.revealed || (this.busy && !viaSwipe) || !this.queue[this.idx]) return;
    if(viaSwipe!=='fly') haptic(g>=3?10:[6,40,6]);
    /* Wie im Video: Karte fliegt nach der Bewertung raus (gewusst → rechts, sonst links), die nächste rückt nach */
    const card=!viaSwipe && !REDUCED() && $('.flash',this.view.el);
    if(card){
      const idx=this.idx, right=g>=3; this.busy=true;
      card.style.transition='transform 240ms cubic-bezier(.5,0,.75,0), opacity 240ms ease-in';
      card.style.transform=`translateX(${right?120:-120}%) rotate(${right?8:-8}deg)`; card.style.opacity='0';
      clearTimeout(this.swipeT); this.pendingG=g;
      this.swipeT=setTimeout(()=>{ this.swipeT=null; this.busy=false; this.pendingG=null; if(this.idx===idx && this.revealed) this.grade(g,'fly'); },240);
      return;
    }
    const id=this.queue[this.idx];
    g=this.adjustGrade(g);
    if(this.needsDeep(id,g)){ this.showDeep(g); return; }
    this.commit(g, {miss:this.kpMiss()});
  },
  /* Regeln für die Note (gelten für Tippen, Tasten, Wischen und das sofortige Abschließen in flushSwipe; mehrfach anwendbar):
     L3: nach „Ich hänge“ höchstens „Unsicher“ · „Sofort sicher“ trotz fehlender Kernpunkte zählt als „Gewusst“ */
  adjustGrade(g){
    if(this.help && g>=3){ g=2; toast('Mit Hilfe als „Unsicher“ gewertet'); }
    if(g===4 && this.kpOn && this.kpOn.some(Boolean) && !this.kpOn.every(Boolean)){ g=3; toast('Als „Gewusst“ gewertet – es fehlten Kernpunkte'); }
    return g;
  },
  /* Bewertung speichern und weiter (nach Karte oder nach Prüfer-Nachfrage). extra.noDraw: nur speichern und weiterzählen */
  commit(g, extra={}){
    const id=this.queue[this.idx]; if(!id) return;
    if(!this.cfg.noRate && g>=3 && extra.rateAs!=='hold' && typeof caseWeakClear==='function') caseWeakClear(id);   /* L2: in Üben gewusst → nicht mehr „im Fall unsicher“ */
    if(!this.cfg.noRate) rate(id, extra.rateAs || g);   /* Aufwärmen am Prüfungstag: ohne Bewertung */
    const res={id,g}; if(extra.miss && extra.miss.length) res.miss=extra.miss; if(extra.deep!=null) res.deep=extra.deep; if(this.help) res.help=1;
    this.results.push(res); this.deep=null;
    /* Nicht gewusst: Karte kommt am Ende der Sitzung einmal wieder */
    if(g===1 && !this.retried.has(id)){ this.retried.add(id); this.queue.push(id); }
    this.idx++;
    if(extra.noDraw) return;
    if(this.idx>=this.queue.length) this.finish(); else { this.drawCard(); window.scrollTo(0,0); }
  },
  /* L4: Weiter ohne Bewertung – keine Stufenänderung (wie eine offene Prüfer-Nachfrage), im Ergebnis g=0 */
  hold(){ if(!this.revealed || this.busy) return; this.commit(0, {rateAs:'hold'}); },
  /* Eine laufende Wisch-Animation sofort abschließen (z. B. wenn während der 160 ms „Beenden“ getippt wird) */
  flushSwipe(){
    if(!this.busy || !this.swipeT) return;
    clearTimeout(this.swipeT); this.swipeT=null; this.busy=false;
    const g=this.pendingG; this.pendingG=null;
    /* Wie eine normale Bewertung: Hilfe-Deckel, Kernpunkte, Fall-Schwachstelle, „Nicht gewusst“ kommt am Ende wieder.
       Die Prüfer-Nachfrage entfällt (die Runde wird ja gerade verlassen oder beendet). */
    if(g && this.queue[this.idx] && this.revealed){ this.commit(this.adjustGrade(g), {miss:this.kpMiss(), noDraw:true}); this.revealed=false; }
  },
  finish(early){
    this.flushSwipe(); this.revealed=false; this.listenStop();
    /* Beenden während der Prüfer-Nachfrage: zählt wie eine nicht beantwortete Nachfrage (kein Aufstieg, keine Abwertung) */
    if(this.deep){ const id=this.queue[this.idx]; if(id){ if(!this.cfg.noRate) rate(id,'hold'); this.results.push({id,g:3,deep:0}); this.idx++; } this.deep=null; }
    setSession(false);
    const v=this.view.el, res=this.results;
    const firstTry = {}; res.forEach(r=>{ if(!(r.id in firstTry)) firstTry[r.id]=r.g; });
    const ids=Object.keys(firstTry), cnt=[0,0,0,0,0]; ids.forEach(id=>cnt[firstTry[id]]++);
    const wrong = ids.filter(id=>firstTry[id]>=1 && firstTry[id]<=2);
    const helpN = ids.filter(id=>res.some(r=>r.id===id && r.help)).length;
    const gained = ids.filter(id=>{ const r=rec(id); return r && r.sureAt===today() && level(id)==='sicher'; }).length;
    this.queue=[]; this.idx=0; saveSession();
    if(!ids.length){ this.drawSetup(); return; }
    window.scrollTo(0,0);
    if(this.cfg.noRate){
      v.innerHTML = `<div class="focus-col p-warm"><section class="wcard p-warm-card">
        <span class="p-warm-ico" aria-hidden="true">${ico('check')}</span>
        <div class="view-head"><div><h1 class="view-title" id="title-ueben" tabindex="-1">Aufgewärmt</h1>
        <p class="view-lead">${ids.length} ${ids.length===1?'Begriff':'Begriffe'} wiederholt. Du bist bereit – viel Erfolg!</p></div></div>
        <div class="row mt-3"><button class="btn primary cta" type="button" id="pHome">Zur Startseite</button></div></section></div>`;
      $('#pHome',v).addEventListener('click',()=>{ this.cfg.noRate=false; go('start'); });
      $('#title-ueben',v).focus(); return;
    }
    const last={}; res.forEach(r=>{ if(r.miss && r.miss.length && BY_ID[r.id].kp) last[r.id]=r.miss; else delete last[r.id]; });
    const ent=Object.entries(last).slice(0,8), deepRes=res.filter(r=>r.deep!=null), side=ent.length || wrong.length;
    /* Mini-Runde: „Noch 5?“ – nur wenn es noch etwas gibt; schon Geübtes kommt in den nächsten 5 nicht wieder */
    const chunk=this.chunk; this.chunk=false;
    const group=this.group; this.group=false;
    if(chunk) this.chunkSkip=[...new Set(this.chunkSkip.concat(ids))];
    /* „Empfohlen“: „Noch 5“ nur innerhalb des Tagesziels – danach ist für heute Schluss (Tagesziel bleibt gleich) */
    const gPlan = chunk && this.cfg.src==='smart' ? dailyPlan() : null, goalLeft = gPlan ? gPlan.total : 0;
    /* Offen nennt nur, was heute noch nicht dran war; heute zweimal nicht Gewusstes steht extra (freiwillig), sonst wirkt die Zahl wie „nichts geschafft“ */
    const goalRetry = goalLeft ? Math.min(gPlan.retry, goalLeft) : 0, goalOpen = goalLeft - goalRetry;
    const goalTxt = goalOpen ? ` Im Tagesziel ${goalOpen===1?'ist':'sind'} noch ${goalOpen} offen${goalRetry?`, dazu ${goalRetry} zum zweiten Mal heute (freiwillig)`:''} – gern in kleinen Runden.`
      : goalRetry ? ` Neu ist heute nichts mehr offen. ${goalRetry} ${goalRetry===1?'schwierigen Begriff':'schwierige Begriffe'} kannst du freiwillig noch einmal üben.` : '';
    const more = !chunk || (this.cfg.src==='smart' && !goalLeft) ? 0 : this.buildQueue(this.cfg.src, this.cfg.cat, MINI_ROUND, this.chunkSkip).length;
    /* Rundenende ohne Schlag (#4): großes % nur bei vollständigen Runden ab PRACTICE_SCORE_MIN Begriffen,
       sonst steht vorn, was getan wurde und wann die Begriffe wiederkommen. Die Aufteilung bleibt sichtbar. */
    const n=ids.length, rated=n-cnt[0], pct=rated?Math.round((cnt[3]+cnt[4])/rated*100):0, showPct=rated>=PRACTICE_SCORE_MIN, bigPct=showPct && !early;
    const d=today(), nx=[0,0,0]; ids.forEach(id=>{ const k=effDue(id)-d; nx[k<=0?0:k===1?1:2]++; });
    const nextTxt=[nx[0]?`${nx[0]} heute noch einmal`:'', nx[1]?`${nx[1]} morgen`:'', nx[2]?`${nx[2]} in ein paar Tagen`:''].filter(Boolean).join(' · ');
    const title = early ? 'Runde beendet' : chunk ? 'Mini-Runde geschafft' : 'Geschafft';
    const lead = `${n} ${n===1?'Begriff':'Begriffe'} geübt.${gained?` ${gained} ${gained===1?'Begriff ist':'Begriffe sind'} dabei sicher geworden.`:''} ${early?'Lernstand gespeichert – der Rest kommt beim nächsten Üben dran.':'Die nächsten Wiederholungen sind eingeplant.'}${goalLeft?goalTxt:chunk && this.cfg.src==='smart' && dailyPlan().reached?' Damit ist dein Tagesziel für heute erledigt.':''}`;
    const primaryMore = chunk && more>0;
    v.innerHTML = `
      <div class="view-head p-head"><div><h1 class="view-title" id="title-ueben">${title}</h1>
      <p class="view-lead">${lead}</p></div>
      <div class="page-actions">
        ${primaryMore?`<button class="btn primary cta" type="button" id="pMore">Noch ${Math.min(MINI_ROUND,more)}?</button>`:''}
        ${wrong.length?`<button class="btn ${primaryMore?'':'primary cta'}" type="button" id="pRetry">Lücken direkt wiederholen (${wrong.length})</button>`:''}
        ${chunk?`<button class="btn ${primaryMore||wrong.length?'':'primary cta'}" type="button" id="pEnough">Für jetzt reicht’s</button>`
          :`<button class="btn ${wrong.length?'':'primary cta'}" type="button" id="pNew">Neue Runde</button>`}
      </div></div>
      <div class="wgrid p-result${side?'':' p-result-solo'}">
        <section class="${side?'c-5':'c-12'} wcard p-score" aria-label="Ergebnis">
          <div class="hero hero-compact">
            ${bigPct ? `<span class="eyebrow">Gewusst</span>
            <p class="hero-n"><span class="today-n">${pct}</span><span class="hero-unit">%</span></p>`
            : `<span class="eyebrow">Geübt</span>
            <p class="hero-n"><span class="today-n">${n}</span><span class="hero-unit">${n===1?'Begriff':'Begriffe'}</span></p>
            ${nextTxt?`<p class="fine p-next">Kommen wieder: ${nextTxt}</p>`:''}
            ${showPct?`<p class="fine p-pct-small">${pct} % gewusst</p>`:''}`}
            <div class="split" role="img" aria-label="${cnt[3]+cnt[4]} gewusst, ${cnt[2]} unsicher, ${cnt[1]} nicht gewusst">
              <span class="sp-pos" style="flex:${cnt[3]+cnt[4]}"></span><span class="sp-mid" style="flex:${cnt[2]}"></span><span class="sp-neg" style="flex:${cnt[1]}"></span></div>
          </div>
          <div class="stat-row">
            <div class="stat good"><b>${cnt[3]+cnt[4]}</b><span>gewusst</span></div>
            <div class="stat warn"><b>${cnt[2]}</b><span>unsicher</span></div>
            <div class="stat bad"><b>${cnt[1]}</b><span>nicht gewusst</span></div>
          </div>
          ${helpN||cnt[0]?`<p class="fine p-help-sum">${[helpN?`Mit Hilfe: ${helpN}`:'', cnt[0]?`Ohne Bewertung: ${cnt[0]}`:''].filter(Boolean).join(' · ')}</p>`:''}
          ${deepRes.length?`<p class="fine p-deep-sum">Prüfer-Nachfragen: ${deepRes.filter(r=>r.deep).length} von ${deepRes.length} beantwortet.</p>`:''}
        </section>
        ${side?`<div class="c-7 p-gaps">
          ${ent.length?`<section class="wcard" aria-labelledby="missLbl"><div class="wcard-head"><h2 id="missLbl">Diese Kernpunkte fehlten</h2></div><ul class="miss-list">${ent.map(([id,m])=>`<li><b>${termHTML(BY_ID[id])}</b><span>${m.map(i=>esc(BY_ID[id].kp[i]||'')).filter(Boolean).join(' · ')}</span></li>`).join('')}</ul></section>`:''}
          ${wrong.length?`<section class="wcard" aria-labelledby="wrongLbl"><div class="wcard-head"><h2 id="wrongLbl">Noch einmal anschauen</h2><span class="fine">${wrong.length} ${wrong.length===1?'Begriff':'Begriffe'}</span></div><ul class="mini-list">${wrong.map(id=>`<li><button type="button" class="link" data-id="${id}">${termHTML(BY_ID[id])}</button></li>`).join('')}</ul></section>`:''}
        </div>`:''}
        ${group?`<div class="c-12">${groupTalkHTML(ids.filter(id=>firstTry[id]>=1 && firstTry[id]<=2).sort((a,b)=>firstTry[a]-firstTry[b]))}</div>`:''}
      </div>`;
    v.querySelectorAll('.link[data-id]').forEach(b=>b.addEventListener('click',()=>go('lernen',{focusId:b.dataset.id, focus:false})));
    if(wrong.length) $('#pRetry',v).addEventListener('click',()=>this.start(shuffle(wrong)));
    const pn=$('#pNew',v); if(pn) pn.addEventListener('click',()=>this.drawSetup());
    const pm=$('#pMore',v); if(pm) pm.addEventListener('click',()=>{ this.cfg.len=MINI_ROUND; this.start(null,{more:true}); });
    const pe=$('#pEnough',v); if(pe) pe.addEventListener('click',()=>{ this.chunkSkip=[]; go('start'); });
    $('#title-ueben',v).focus();
  }
};
Practice.view = {id:'ueben', label:'Üben', icon:'practice', render:()=>Practice.render(), leave:()=>Practice.leave()};

/* Tastaturkürzel für Üben (nicht in Eingabefeldern, nicht bei offenem Dialog) */
document.addEventListener('keydown',e=>{
  if(!current || current.id!=='ueben' || !Practice.queue.length) return;
  if(!document.querySelector('#view-ueben .p-session:not(.cx-session):not(.case-session)')) return;   /* nur bei eigener Übungskarte (nicht Abgrenzen, nicht Einrichtung) */
  if($('#overlayRoot .sheet-backdrop:not(.closing)')) return;
  if(/INPUT|TEXTAREA|SELECT/.test((e.target.tagName||''))) return;
  if(e.metaKey||e.ctrlKey||e.altKey) return;
  /* Gedrückt gehaltene Taste wirkt nur einmal – sonst rauscht z. B. Enter beim Aufwärmen durch alle Karten
     oder „1“ bewertet die nächste Karte gleich mit */
  if(e.repeat){ if(/^[1-4hH ]$|^Enter$/.test(e.key)) e.preventDefault(); return; }
  if(Practice.deep){
    if(!Practice.deep.shown && (e.key===' ' || e.key==='Enter') && !(e.target.closest && e.target.closest('button:not(#pDeepReveal)'))){ e.preventDefault(); Practice.revealDeep(); }
    else if(Practice.deep.shown && /^[12]$/.test(e.key)){ e.preventDefault(); Practice.answerDeep(e.key==='2'); }
    return;
  }
  if(!Practice.revealed && (e.key==='h' || e.key==='H')){ e.preventDefault(); Practice.helpStep(); return; }
  if(!Practice.revealed && (e.key===' ' || e.key==='Enter') && !(e.target.closest && e.target.closest('button:not(#pReveal)'))){ e.preventDefault(); Practice.reveal(); return; }
  if(Practice.revealed && Practice.cfg.noRate && (e.key==='Enter'||e.key===' ')){ e.preventDefault(); Practice.commit(3); return; }
  if(Practice.revealed && !Practice.cfg.noRate && (Practice.listening()?/^[1-3]$/:/^[1-4]$/).test(e.key)){ e.preventDefault(); Practice.grade(+e.key); }
});
