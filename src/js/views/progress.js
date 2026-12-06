'use strict';
/* ================= FORTSCHRITT ================= */
function counts(list){ const c={neu:0,lernend:0,sicher:0}; list.forEach(t=>c[level(t.id)]++); return c; }
function streak(){
  let d=today(), n=0;
  if(!S.days[d]) d--;            /* heute noch nicht gelernt: Serie von gestern zählt weiter */
  while(S.days[d]){ n++; d--; }
  return n;
}
function daysUntilExam(){
  const iso=S.settings.examDate; if(!iso || typeof iso!=='string') return null;
  const [y,m,dd]=iso.split('-').map(Number); if(!y || !m || !dd) return null;
  const ex=new Date(y,m-1,dd); const d=new Date(); d.setHours(0,0,0,0);
  const n=Math.round((ex-d)/864e5);
  return Number.isFinite(n) ? n : null;   /* unlesbarer Termin (z. B. alter/kaputter Speicherstand) = kein Termin, nie „Noch NaN Tage“ */
}
/* Tagesziel: fällige Karten + gleichmäßig verteilte, noch nicht sichere Kernthemen (3 Puffertage vor der Prüfung) */
/* Tagesziel nach Abstand zur Prüfung (80/20: Kernthemen und aktuelle Lage zuerst).
   Gerechnet wird vom Stand am Tagesbeginn: heute erstmals gelernte Begriffe zählen zum Ziel, statt es neu aufzublähen.
   ohne Termin / Termin vorbei: 15 neue pro Tag · unter 7 Tagen: nur Kernthemen/Aktuelles, verteilt auf die Tage vor der Prüfung (max. 60)
   7–30 Tage: Kernthemen in der ersten Hälfte, übrige Begriffe bis eine Woche vorher (max. 30) · über 30 Tage: max. 20
   Gesamtlast (neu + fällig) höchstens DAY_LOAD – gekürzt werden nur Nicht-Kernthemen
   am Prüfungstag: nichts Neues, nur fällige Kernthemen zum Auffrischen */
const isFocusTerm = t => !!t.f || t.c==='aktuell';
const DAY_LOAD = 60;
/* Comeback-Plan (Ideen-Team 2, #3): Nach einer Pause höchstens DUE_CAP fällige Wiederholungen pro Tag –
   Kernthemen/Aktuelles zuerst, dann niedrige Stufe, dann am längsten fällig. Der Rest bleibt im Lernstand fällig
   und rückt an den Folgetagen still nach (Leitner-Daten unverändert, nur Tagesauswahl).
   Gerechnet wird vom Stand am Tagesbeginn: heute schon wiederholte Karten verbrauchen das Kontingent, damit nach
   40 erledigten nicht die nächsten 40 nachrücken. Heute schon angefasste, noch fällige Karten bleiben immer drin.
   In der letzten Woche vor der Prüfung werden Kernthemen nie verschoben (nur übrige Begriffe). */
const DUE_CAP = 40;
function capDueList(full, left, d){
  const touched=id=>rec(id).last===d;
  const doneRev=TERMS.filter(t=>{ const r=rec(t.id); return r && r.last===d && r.first!==d && effDue(t.id)>d; }).length;
  const used=doneRev+full.filter(id=>touched(id) && rec(id).first!==d).length;
  const open=full.filter(id=>!touched(id));
  if(open.length+used<=DUE_CAP) return {list:full, backlog:0, revDone:doneRev};
  const prio=id=>isFocusTerm(BY_ID[id])?0:1;
  const sorted=open.slice().sort((a,b)=>prio(a)-prio(b) || rec(a).b-rec(b).b || effDue(a)-effDue(b));
  const keepCore = left!==null && left>=0 && left<7;
  const room=Math.max(0, DUE_CAP-used);
  const keep=sorted.filter((id,i)=>i<room || (keepCore && prio(id)===0));
  return {list:keep.concat(full.filter(touched)), backlog:open.length-keep.length, revDone:doneRev};
}
/* Tage seit dem letzten Lerntag vor heute (null = noch nie gelernt) – nur für einen freundlichen Hinweis */
function daysSinceLearned(d){ const k=Object.keys(S.days).map(Number).filter(x=>x<d && S.days[x]); return k.length ? d-Math.max(...k) : null; }
function dailyPlan(){
  const left=daysUntilExam(), d=today();
  let dueList=dueIds(); if(left===0) dueList=dueList.filter(id=>isFocusTerm(BY_ID[id]));
  const capped=capDueList(dueList, left, d); dueList=capped.list;
  const backlog=capped.backlog, catchUpDays=backlog ? Math.ceil(backlog/DUE_CAP) : 0;
  const due=dueList.length;
  const open=f=>TERMS.filter(t=>isFocusTerm(t)===f && level(t.id)==='neu').length;
  const learnedToday=f=>TERMS.filter(t=>{ const r=rec(t.id); return isFocusTerm(t)===f && r && r.first===d; }).length;
  const coreT=learnedToday(true), restT=learnedToday(false), core=open(true)+coreT, rest=open(false)+restT;
  /* Fällige am Tagesbeginn: heute schon wiederholte ältere Karten zählen mit, sonst wüchse das Ziel beim Abarbeiten */
  const dueStart=due+TERMS.filter(t=>{ const r=rec(t.id); return r && r.last===d && r.first!==d && effDue(t.id)>d; }).length;
  let quota, done=coreT+restT, focus=false;
  if(left===null || left<0) quota=Math.min(15, core+rest);
  else if(left<=1){ quota=0; focus=left===1; }   /* Vorabend und Prüfungstag: nichts Neues mehr */
  else if(left<7){ focus=true; quota=Math.min(60, Math.ceil(core/(left-1))); done=coreT; }
  else {
    const restDays=left-6, coreQ=Math.ceil(core/Math.ceil(restDays/2));
    const restQ=Math.min(Math.ceil(rest/restDays), Math.max(0, DAY_LOAD-dueStart-coreQ));
    quota=Math.min(left<=30?30:20, coreQ+restQ);
  }
  /* Heute zweimal nicht gewusst: bleibt fällig, zählt aber nicht gegen „Tagesziel erreicht“ */
  const retry=dueList.filter(id=>rec(id).last===d).length;
  const newCards=Math.max(0, quota-done);
  /* Erreicht: heute geübt, nichts Neues offen, nur noch heute zweimal nicht Gewusstes fällig (freiwillig) */
  const reached=!!S.days[d] && newCards===0 && due<=retry;
  /* comeback: Rückstand verteilt und letzte Lernpause mindestens 3 Tage – Start zeigt dann einen ruhigen Satz */
  const gap=daysSinceLearned(d), comeback=backlog>0 && gap!==null && gap>=3;
  /* revDone: heute schon erledigte Wiederholungen (verbrauchen das Kontingent, Start erklärt damit die Zahl) */
  return {due, dueList, retry, newCards, left, focus, reached, backlog, catchUpDays, comeback, revDone:capped.revDone, total: reached ? 0 : due+newCards};
}
/* Kennzahl „Kernthemen sicher“ – bewegt sich früher als „Themen sicher“ und passt zur Planung (80/20) */
function coreSafe(){ return CLASSICS.filter(t=>level(t.id)==='sicher').length; }
/* Lerntage in den letzten 14 Tagen (statt Serie: ein verpasster Tag ist kein Rückschlag) */
function learnDays14(){ const d=today(); let n=0; for(let k=d-13;k<=d;k++) if(S.days[k]) n++; return n; }
/* Vorsichtige Prognose (Didaktik: erst ab 5 Lerntagen, nicht in den letzten 5 Tagen, immer mit nächstem Schritt, neutral) */
function coreForecast(){
  const left=daysUntilExam(); if(left===null || left<=5 || Object.keys(S.days).length<5) return null;
  const d=today(), open=CLASSICS.filter(t=>level(t.id)==='neu').length;
  if(!open) return 'Alle Kernthemen hast du schon gesehen – jetzt geht es ums Festigen.';
  const pace=CLASSICS.filter(t=>{ const r=rec(t.id); return r && r.first!=null && r.first>d-7; }).length/7;
  const target=left-7, need=target>0 ? Math.ceil(open/target) : Infinity;
  /* Zu knapp für eine Rechnung oder mehr als ein Tag verkraftet: keine Zahl, sondern der Plan */
  if(need>30) return `Noch ${open} Kernthemen offen. Die App plant bis zur Prüfung täglich so viele ein, wie machbar sind – Kernthemen zuerst.`;
  if(pace<=0) return `Noch ${open} Kernthemen offen. Mit etwa ${need} neuen pro Tag hast du alle eine Woche vor der Prüfung gesehen.`;
  const days=Math.ceil(open/pace), at=new Date((d+days)*864e5).toLocaleDateString('de-DE',{day:'numeric',month:'long',timeZone:'UTC'});
  return days<=target ? `Bei deinem Tempo hast du alle Kernthemen etwa bis ${at} gesehen – gut im Plan.`
    : `Bei deinem Tempo wird es knapp. Mit etwa ${need} neuen Kernthemen pro Tag hast du alle eine Woche vor der Prüfung gesehen.`;
}
/* Ein Themengebiet gilt als sicher, wenn mindestens 80 % seiner Begriffe sicher sind */
const THEME_SAFE = .8;
function themesSafe(){ return CAT_ORDER.filter(c=>{ const l=TERMS.filter(t=>t.c===c); return l.filter(t=>level(t.id)==='sicher').length/l.length>=THEME_SAFE; }).length; }
/* Balken: sicher (violett) und – nur wo eine Legende es erklärt – lernend (hell). Neben einer „x/n sicher“-Zahl
   zeigt der Balken nur „sicher“, sonst wirkt ein gefüllter Balken bei „0/34“ wie ein Fehler. */
function stackBar(c, total, sureOnly){
  const p=k=>total? (c[k]/total*100):0;
  return `<div class="sbar" role="img" aria-label="${c.sicher} sicher, ${c.lernend} lernend, ${c.neu} neu"><span class="s-sicher" style="width:${p('sicher')}%"></span>${sureOnly?'':`<span class="s-lernend" style="width:${p('lernend')}%"></span>`}</div>`;
}

const Progress = {
  render(){
    const v=this.view.el, all=counts(TERMS), st=streak();
    const pctAll=Math.round(all.sicher/TERMS.length*100);
    const gainedToday=TERMS.filter(t=>{ const r=rec(t.id); return r && r.sureAt===today() && r.b>=3; }).length;
    const d=today(); const days=[...Array(14)].map((_,i)=>{ const k=d-13+i; return {k, n:S.days[k]||0}; }); const maxN=Math.max(5,...days.map(x=>x.n));
    const fut=[...Array(7)].map((_,i)=>TERMS.filter(t=>{ const r=rec(t.id); if(!r || !r.b) return false; const e=effDue(t.id); return i===0 ? e<=d : e===d+i; }).length);
    /* „heute“ wie Start und Üben: gedeckelte Tagesauswahl (Comeback-Plan); der Rest steht als Nebenzahl daneben */
    const dPlan=dailyPlan(), dueAll=fut[0]; fut[0]=dPlan.due; const dueLater=Math.max(0, dueAll-dPlan.due);
    const weak=weakIds().slice(0,8);
    const exams=S.exams.slice(-8);
    const wd=['So','Mo','Di','Mi','Do','Fr','Sa'];
    const dayLbl=k=>wd[new Date(k*864e5).getUTCDay()];
    const futLbl=i=>i===0?'heute':dayLbl(d+i);
    const sum14=days.reduce((a,x)=>a+x.n,0), sum7=fut.reduce((a,n)=>a+n,0), maxF=Math.max(5,...fut);
    /* Balkendiagramm: Wert über dem Balken (nur sichtbar, das Diagramm selbst trägt das aria-label) */
    const barCol=(n,mx,lbl,cls,title)=>`<span class="bar-col${cls.includes('now')?' is-now':''}"><span class="bar-track"><span class="bar-v">${n||''}</span><span class="bar ${cls}${n?'':' zero'}" style="height:${n/mx*100}%" title="${title}"></span></span><small>${lbl}</small></span>`;
    const examPct=e=>examTermCount(e)>=EXAM_MIN_VERDICT?Math.round(e.score*100):null;
    const scored=exams.map(examPct).filter(x=>x!==null);
    v.innerHTML = `
      <div class="view-head"><div><h1 class="view-title" id="title-fortschritt">Fortschritt</h1>
      <p class="view-lead">Dein Lernstand auf einen Blick. Im Themen-Atlas ist jedes Feld ein Begriff – so siehst du, wo die Lücken liegen.</p></div></div>
      <div class="pr-kpis">
      <section class="wcard pr-hero" aria-label="Lernstand">
        <div class="pr-hero-top">
          <div><span class="eyebrow">Begriffe sicher</span>
          <p class="hero-n"><span class="today-n">${pctAll}</span><span class="hero-unit">%</span></p></div>
          <p class="delta ${gainedToday?'up':''}">${gainedToday?`+${gainedToday} heute sicher`:'Heute noch kein Begriff sicher'} <span class="muted">· ${all.sicher} von ${TERMS.length} · Kernthemen ${coreSafe()} von ${CLASSICS.length}</span></p>
        </div>
        ${stackBar(all, TERMS.length)}
        <p class="legend"><i class="lg s-sicher"></i>sicher ${all.sicher} <i class="lg s-lernend"></i>lernend ${all.lernend} <i class="lg s-neu"></i>neu ${all.neu} ${helpTip('Stufen')}<span class="pr-seen">schon gesehen ${all.sicher+all.lernend} von ${TERMS.length}</span></p>
      </section>
      <div class="wcard pr-kpi"><span class="pr-kpi-ico">${ico('practice')}</span><b>${all.lernend}</b><span>in Arbeit (lernend)</span></div>
      <div class="wcard pr-kpi"><span class="pr-kpi-ico">${ico('calendar')}</span><b>${learnDays14()}</b><span>Lerntage (14 Tage)</span></div>
      <div class="wcard pr-kpi"><span class="pr-kpi-ico">${ico('redo')}</span><b>${fut[0]}</b><span>heute dran${dueLater?`<small class="pr-kpi-sub">insgesamt ${dueAll} fällig · ${dueLater} später</small>`:''}</span></div>
      </div>
      <p class="pr-info">${ico('bulb')}<span><b>So zählt die App:</b> Sicher = an zwei verschiedenen Tagen „Gewusst“ (oder bei einem bekannten Begriff „Sofort sicher“). Sichere Begriffe kommen nach 7, 14 und 30 Tagen zur Wiederholung.</span></p>
      <div class="wgrid stretch pr-grid">
      ${atlasHTML()}
      <div class="c-12 pr-charts">
        <section class="wcard pr-chart" aria-labelledby="prActH"><div class="wcard-head"><h2 id="prActH">Aktivität (14 Tage)</h2><p class="fine">${sum14} geübt</p></div>
          ${sum14?'':'<p class="pr-chart-empty">Noch keine Aktivität – geübte Begriffe erscheinen hier pro Tag.</p>'}<div class="bars" role="img" aria-label="Geübte Begriffe pro Tag, letzte 14 Tage: ${days.map(x=>`${dayLbl(x.k)} ${x.n}`).join(', ')}">${days.map((x,i)=>barCol(x.n,maxN,dayLbl(x.k),i===13?'now':'',`${x.n} ${x.n===1?'Begriff':'Begriffe'}`)).join('')}</div></section>
        <section class="wcard pr-chart" aria-labelledby="prDueH"><div class="wcard-head"><h2 id="prDueH">Wiederholungen (7 Tage)</h2><p class="fine">${sum7} geplant${dueLater?` · ${dueLater} verschoben`:''}</p></div>
          ${sum7?'':'<p class="pr-chart-empty">Keine Wiederholungen geplant – sie entstehen, sobald du Begriffe übst.</p>'}<div class="bars" role="img" aria-label="Fällige Wiederholungen, nächste 7 Tage: ${fut.map((n,i)=>`${futLbl(i)} ${n}`).join(', ')}">${fut.map((n,i)=>barCol(n,maxF,futLbl(i),i===0?'alt now':'alt',i===0&&dueLater?`${n} heute dran, ${dueLater} später`:`${n} fällig`)).join('')}</div></section>
      </div>
      <section class="wcard c-6 pr-weak" aria-labelledby="prWeakH">
        <div class="wcard-head"><h2 id="prWeakH">Deine Schwachstellen${helpTip('Schwachstellen')}</h2>${weak.length?`<button class="btn primary" type="button" id="prWeak">Jetzt üben</button>`:''}</div>
        ${weak.length?`<ul class="mini-list">${weak.map(id=>{ const r=rec(id); return `<li><button type="button" class="link" data-id="${id}">${termHTML(BY_ID[id])}</button> <span class="fine">${r && r.ng ? `${r.ng}× nicht/unsicher` : 'im Fall unsicher'}</span></li>`; }).join('')}</ul>`
          : `<div class="pr-empty">${ico('star')}<p class="muted">Noch keine Schwachstellen. Sobald du beim Üben etwas nicht weißt, taucht es hier auf.</p></div>`}
      </section>
      <section class="wcard c-6 pr-exams" aria-labelledby="prExamH">
        <div class="wcard-head"><h2 id="prExamH">Prüfungssimulationen</h2>${exams.length?`<p class="fine">letzte ${exams.length}</p>`:''}</div>
        ${exams.length && scored.length?`<div class="pr-exam-sum"><div><b>${Math.round(scored.reduce((a,x)=>a+x,0)/scored.length)} %</b><span>Durchschnitt</span></div><div><b>${Math.max(...scored)} %</b><span>Bestwert</span></div><div><b>${scored[scored.length-1]} %</b><span>Zuletzt</span></div></div>`:''}
        ${exams.length?`<ul class="exam-hist">${exams.slice().reverse().map(e=>{ const pc=examPct(e); return `<li><span>${new Date(e.ts).toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit'})}</span><span class="eh-bar"><span style="width:${pc===null?0:pc}%"></span></span><b>${pc!==null?pc+' %':'–'}</b><span class="muted">${e.m==='time'?'Auf Zeit · ':e.m==='exam'?'Prüfung · ':''}${examTermCount(e)} ${examTermCount(e)===1?'Begriff':'Begriffe'}</span></li>`; }).join('')}</ul><button class="btn pr-exam-new" type="button" id="prExamNew">Neue Simulation starten</button>`
          : `<div class="pr-empty">${ico('exam')}<p class="muted">Noch keine Simulation. Probier eine aus, wenn du die ersten Begriffe geübt hast.</p><button class="btn" type="button" id="prExam">Zur Prüfungssimulation</button></div>`}
      </section>
      </div>`;
    atlasBind(v);   /* Themen-Atlas (ui/atlas.js): Feld → Lernen, Gebietsname → Übungsrunde */
    v.querySelectorAll('.link[data-id]').forEach(b=>b.addEventListener('click',()=>go('lernen',{focusId:b.dataset.id, focus:false})));
    const w=$('#prWeak',v); if(w) w.addEventListener('click',()=>{ Practice.cfg.src='weak'; go('ueben'); Practice.start(); });
    const e=$('#prExam',v); if(e) e.addEventListener('click',()=>go('pruefung'));
    const en=$('#prExamNew',v); if(en) en.addEventListener('click',()=>go('pruefung'));
  }
};
Progress.view = {id:'fortschritt', label:'Fortschritt', icon:'progress', render:()=>Progress.render()};
