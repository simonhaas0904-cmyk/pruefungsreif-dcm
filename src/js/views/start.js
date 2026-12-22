'use strict';
/* ================= START ================= */
function greeting(){ const h=new Date().getHours(); return h<5?'Gute Nacht':h<11?'Guten Morgen':h<18?'Hallo':'Guten Abend'; }
function fmtDate(iso, withYear){ try{ const [y,m,d]=iso.split('-').map(Number); return new Date(y,m-1,d).toLocaleDateString('de-DE',Object.assign({weekday:'short',day:'numeric',month:'long'}, withYear?{year:'numeric'}:{})); }catch(e){ return iso; } }
const Start = {
  /* Ideen-Team 2 (#5): ein nächster Schritt statt mehrerer Banner. Höchstens eine Leiste (Fortsetzen hat Vorrang),
     Vorabend/Prüfungstag bleiben als eigene Karte, alles Weitere steht leise in einer einzigen Zeile. */
  /* Fortsetzen-Leiste und deren Zustand: gemeinsam für noticesHTML (Leiste) und extrasHTML (Installation, Außerdem) */
  resumeState(){
    const resumeP = Practice.queue.length && Practice.idx<Practice.queue.length, resumeE = Exam.active();
    const bar = resumeP ? `<button class="list-row resume-row sd-bar" type="button" id="resumePractice"><span class="lr-ico">${ico('practice')}</span><span class="lr-main"><b>Übungsrunde fortsetzen</b><span>Begriff ${Practice.idx+1} von ${Practice.queue.length}</span></span><span class="sd-bar-go" aria-hidden="true">Fortsetzen</span></button>`
      : resumeE ? `<button class="list-row resume-row sd-bar" type="button" id="resumeExam"><span class="lr-ico">${ico('exam')}</span><span class="lr-main"><b>Prüfungssimulation pausiert</b><span>Noch ${durLabel(Exam.remaining())} · fortsetzen</span></span><span class="sd-bar-go" aria-hidden="true">Fortsetzen</span></button>` : '';
    return {resumeP, resumeE, bar};
  },
  /* Oben über der Tagesaufgabe: nur Fortsetzen-Leiste und Vorabend/Prüfungstag */
  noticesHTML(left){
    const {bar} = this.resumeState();
    return bar + examDayHTML(left);
  },
  /* Unter der Tagesaufgabe (Ideen-Team 2 #5, verschoben): Installationskarte und „Außerdem“-Zeile */
  extrasHTML(left){
    const {resumeP, resumeE, bar} = this.resumeState();
    const extra=[];
    if(resumeP && resumeE) extra.push(`<button class="link" type="button" id="resumeExam">Pausierte Simulation fortsetzen</button>`);
    if(!profileFilled() && left!==0) extra.push(`<button class="link" type="button" id="pcGo" aria-haspopup="dialog">Mein Einstieg vorbereiten</button><span class="sd-more-why">&nbsp;– so stellst du dich zu Beginn der Prüfung vor</span>`);
    if(backupDue()) extra.push(`<button class="link" type="button" id="backupRow">Lernstand als Datei sichern</button>`);
    /* Installationshilfe (G5): nicht am Vorabend/Prüfungstag und nicht neben einer Fortsetzen-Leiste */
    const inst = !bar && !(left!==null && left>=0 && left<=1) && typeof installHintDue==='function' && installHintDue() ? installCardHTML() : '';
    return inst + (extra.length ? `<p class="sd-more-line"><span class="sd-more-lbl">Außerdem</span>${extra.map(x=>`<span class="sd-more-item">${x}</span>`).join('')}</p>` : '');
  },
  render(){
    const v=this.view.el;
    v.innerHTML = `
      <div class="view-head"><div><h1 class="view-title" id="title-start">${greeting()}</h1>
      <p class="view-lead" id="startLead"></p></div></div>
      <div id="startDash" class="stack-lg"></div>
      <footer class="app-foot"><button class="link" type="button">Über diese App</button><br><span>Prüfungsreif ${APP_VERSION} · Inhalte Stand ${CONTENT_STAND} · inoffizielle Lernhilfe vom Jahrgang 2023 für den Jahrgang 2024</span></footer>`;
    v.querySelector('.app-foot .link').addEventListener('click',()=>openAbout());
    this.dash($('#startDash',v));
  },
  dash(el){
    const plan=dailyPlan(), all=counts(TERMS), ld=learnDays14(), left=plan.left, cs=coreSafe(), fc=coreForecast();
    const doneToday = S.days[today()]||0;
    const todayN = plan.total;
    const lead=$('#startLead');
    if(lead) lead.textContent = left===null ? `${TERMS.length} Begriffe in ${CAT_ORDER.length} Themengebieten.`
      : left<0 ? 'Dein Prüfungstermin liegt hinter dir.'
      : left===0 ? 'Heute ist deine Prüfung. Du schaffst das.'
      : left===1 ? 'Morgen ist deine Prüfung.'
      : `Noch ${left} Tage bis zur Prüfung.`;
    const dayN = left===0 ? 'Heute' : left===1 ? 'Morgen' : left>1 ? String(left) : '';
    /* Prüfungstermin-Karte: Countdown | kein Termin | Termin vorbei */
    const examCard = (left===null || left<0)
      ? `<section class="wcard sd-card sd-exam c-5 is-empty" aria-labelledby="sdExamLbl">
          <span class="eyebrow" id="sdExamLbl">Prüfungstermin</span>
          <div class="sd-exam-empty"><span class="sd-exam-ico">${ico('calendar')}</span>
            <p class="sd-exam-title">${left===null?'Noch kein Termin':'Termin liegt hinter dir'}</p>
            <p class="fine">${left===null?'Für dein Tagesziel bis zur Prüfung':'Liegt hinter dir · neuen Termin wählen'}</p></div>
          <div class="sd-actions"><button class="btn primary" type="button" id="examDatePick" aria-haspopup="dialog">${left===null?'Termin wählen':'Neuen Termin wählen'}</button></div>
        </section>`
      : `<section class="wcard sd-card sd-exam c-5${left<=3?' is-soon':''}" aria-labelledby="sdExamLbl">
          <span class="eyebrow" id="sdExamLbl">Prüfungstermin</span>
          <p class="sd-count${left<=1?' is-word':''}"><span class="sd-count-n">${dayN}</span>${left>1?'<span class="sd-count-u">Tage</span>':''}</p>
          <div class="sd-date-row"><p class="sd-date" id="sdExamDate">${esc(fmtDate(S.settings.examDate, true))}</p>
            <button class="btn sd-mini" type="button" id="examDatePick" aria-haspopup="dialog" aria-label="Prüfungstermin ändern" aria-describedby="sdExamDate">Ändern</button></div>
          ${left===0 ? `<p class="sd-exam-note">${ico('check')}<span>Viel Erfolg – du hast dich vorbereitet.</span></p>` : ''}
          ${left>0 && !IN_ARTIFACT() ? `<button class="sd-plan" type="button" id="goPlan" aria-haspopup="dialog"><span class="sd-plan-ico">${ico('calendar')}</span><span class="sd-plan-txt"><b>Lernplan in den Kalender</b><span>Tägliche Erinnerung und Generalproben bis zur Prüfung</span></span>${CHEV}</button>` : ''}
        </section>`;
    /* 14 Tage als Punkte (älteste links) */
    const d0=today(), dots=[...Array(14)].map((_,i)=>{ const k=d0-13+i; return `<span class="${S.days[k]?'on':''}${k===d0?' now':''}"></span>`; }).join('');
    const tile=(id,icon,title,desc,dialog)=>`<li class="c-3"><button class="sd-tile" type="button" id="${id}"${dialog?' aria-haspopup="dialog"':''}><span class="sd-tile-ico">${ico(icon)}</span><span class="sd-tile-txt"><b>${title}</b><span>${desc}</span></span>${CHEV}</button></li>`;
    el.innerHTML = `
      <div class="sd-notices">${this.noticesHTML(left)}</div>
      <div class="wgrid stretch sd-top">
      <section class="wcard sd-card hero sd-today c-7" aria-labelledby="heroLbl">
        <span class="eyebrow" id="heroLbl">Heute dran</span>
        ${!todayN && doneToday ? `<p class="hero-done">${ico('check')}<span>Tagesziel erledigt</span></p><p class="fine">Für heute reicht das.${plan.retry && left!==0 ? ` ${plan.retry} ${plan.retry===1?'schwierigen Begriff':'schwierige Begriffe'} kannst du freiwillig noch einmal üben.` : ''}</p>`
          : `<p class="hero-n"><span class="today-n">${todayN}</span><span class="hero-unit">${todayN===1?'Begriff':'Begriffe'}</span></p>`}
        ${todayN || !doneToday ? `<p class="fine sd-breakdown${todayN?' sr-only':''}">${todayN?`${plan.due} ${plan.due===1?'Wiederholung':'Wiederholungen'} · ${plan.newCards} neu`:'Nichts mehr offen'}${doneToday?` · heute ${doneToday} ${doneToday===1?'Antwort':'Antworten'}`:''}${ld && left===0?` · ${ld} ${ld===1?'Lerntag':'Lerntage'} in 14 Tagen`:''}</p>` : ''}
        ${todayN ? `<div class="sd-split" aria-hidden="true"><span class="sd-split-due" style="flex:${plan.due||0}"></span><span class="sd-split-new" style="flex:${plan.newCards||0}"></span></div>
        <ul class="sd-legend" aria-hidden="true">${plan.due?`<li><i class="is-due"></i><b>${plan.due}</b> ${plan.due===1?'Wiederholung':'Wiederholungen'}</li>`:''}${plan.newCards?`<li><i class="is-new"></i><b>${plan.newCards}</b> neu</li>`:''}${doneToday?`<li><i class="is-done"></i><b>${doneToday}</b> heute beantwortet</li>`:''}</ul>` : ''}
        ${plan.focus ? `<p class="fine mt-2">Weniger als eine Woche bis zur Prüfung: Die App plant nur noch <b>Kernthemen</b> und die aktuelle Wirtschaftslage ein – sie machen den Großteil der Prüfung aus.</p>` : ''}
        ${left===0 && todayN ? `<p class="fine mt-2">Prüfungstag: nichts Neues mehr, nur fällige Kernthemen zum kurzen Auffrischen – freiwillig.</p>` : ''}
        ${!todayN && !doneToday ? `<p class="fine mt-2">${left===0 ? 'Am Prüfungstag plant die App nichts Neues mehr ein. Wenn du magst, wiederhole kurz ein paar Kernthemen.'
            : plan.focus ? 'Alle Kernthemen hast du schon gelernt. Was du noch üben willst, wählst du selbst.'
            : 'Gerade ist nichts fällig. Was du üben willst, wählst du selbst.'}</p>` : ''}
        ${plan.backlog ? `<p class="fine mt-2 sd-comeback">${plan.comeback?'Schön, dass du wieder da bist. ':''}Damit es machbar bleibt, plant die App höchstens ${DUE_CAP} Wiederholungen pro Tag ein${plan.revDone?` – ${plan.revDone} davon hast du heute schon erledigt`:''}. Kernthemen kommen zuerst, der Rest verteilt sich ${plan.catchUpDays===1?'auf morgen':`auf die nächsten ${plan.catchUpDays} Tage`}.</p>` : ''}
        <div class="sd-actions"><button class="btn primary${todayN?'':' is-soft'}" type="button" id="goPractice">${!todayN?'Selbst auswählen und üben':todayN>MINI_ROUND?`${MINI_ROUND} Begriffe starten`:'Jetzt üben'}</button>${todayN>MINI_ROUND?`<span class="sd-mini-time">ca. 4 Min.</span><button class="link sd-goal-link" type="button" id="goGoal">Ganzes Tagesziel (${todayN})</button>`:''}</div>
      </section>
      ${examCard}
      </div>
      <div class="sd-notices sd-extras">${this.extrasHTML(left)}</div>
      <section class="wgrid stretch kpis sd-kpis" aria-label="Kennzahlen"${left===0?' hidden':''}>
        <div class="wcard kpi c-4"><span class="eyebrow">Begriffe sicher</span><p class="kpi-n">${all.sicher}<small> / ${TERMS.length}</small></p>${stackBar(all, TERMS.length, true)}<p class="fine">${Math.round(all.sicher/TERMS.length*100)} % aller Begriffe</p></div>
        <div class="wcard kpi c-4"><span class="eyebrow">Kernthemen sicher${helpTip('Kernthema')}</span><p class="kpi-n">${cs}<small> / ${CLASSICS.length}</small></p>${stackBar(counts(CLASSICS), CLASSICS.length, true)}${fc?`<p class="fine forecast">${esc(fc)}</p>`:`<p class="fine">${Math.round(cs/CLASSICS.length*100)} % der Kernthemen</p>`}</div>
        <div class="wcard kpi c-4"><span class="eyebrow">Lerntage</span><p class="kpi-n">${ld}<small> / 14</small></p><div class="sd-days" role="img" aria-label="${ld} ${ld===1?'Lerntag':'Lerntage'} in 14 Tagen">${dots}</div><p class="fine">${ld===1?'Lerntag':'Lerntage'} in 14 Tagen</p></div>
      </section>
      <nav class="sd-quick" aria-labelledby="sdQuickLbl">
        <h2 class="sd-h2" id="sdQuickLbl">Schnellzugriff</h2>
        <ul class="wgrid stretch" aria-label="Weitere Aktionen">
          ${tile('goExam','exam','Prüfung simulieren','Mit Timer, Einstieg und Nachfragen')}
          ${tile('goProfile','person','Mein Einstieg',profileFilled()?`${profileFilled()} von ${PROFILE_FIELDS.length} Teilen vorbereitet`:'Stichpunkte zu Unternehmen und Bachelorarbeit',true)}
          ${tile('goLearn','learn','Lernen',`Alle ${TERMS.length} Begriffe nachschlagen und durchsuchen`)}
          ${tile('goProgress','progress','Fortschritt','Stärken und Schwachstellen je Gebiet')}
        </ul>
      </nav>`;
    $('#goPractice',el).addEventListener('click',()=>{
      if(!todayN){ go('ueben'); return; }
      /* Ideen-Team 2 (#2): Standard-Einstieg ist die Mini-Runde – die ersten 5 des Tagesziels, danach „Noch 5?“ */
      Practice.cfg.src='smart'; Practice.cfg.len=MINI_ROUND;
      go('ueben'); Practice.start();
    });
    const gg=$('#goGoal',el); if(gg) gg.addEventListener('click',()=>{
      /* Genau das ganze Tagesziel üben; im Üben-Bereich bleibt „Tagesziel“ ausgewählt */
      Practice.cfg.src='smart'; Practice.cfg.len='goal';
      go('ueben'); Practice.start();
    });
    $('#goProfile',el).addEventListener('click',()=>openProfile());
    const pc=$('#pcGo',el); if(pc) pc.addEventListener('click',()=>openProfile());
    bindExamDay(el);
    const gp=$('#goPlan',el); if(gp) gp.addEventListener('click',()=>openStudyPlan());
    const br=$('#backupRow',el); if(br) br.addEventListener('click',async ()=>{ const ok=await backupToFile(); if(ok!==true) toast(ok==='declined'?'Speichern abgebrochen':'Hier geht keine Datei – sichere per Code in den Einstellungen'); else toast('Sicherungsdatei erstellt'); });
    if(typeof bindInstallCard==='function') bindInstallCard(el);
    const rx=$('#resumeExam',el); if(rx) rx.addEventListener('click',()=>go('pruefung'));
    const rp=$('#resumePractice',el); if(rp) rp.addEventListener('click',()=>go('ueben'));
    $('#goExam',el).addEventListener('click',()=>go('pruefung'));
    $('#goLearn',el).addEventListener('click',()=>go('lernen'));
    $('#goProgress',el).addEventListener('click',()=>go('fortschritt'));
    $('#examDatePick',el).addEventListener('click',()=>openDatePicker({value:S.settings.examDate,
      onPick:iso=>{ S.settings.examDate=iso; save(); this.dash(el); toast('Prüfungstermin gespeichert'); const b=$('#examDatePick',el); if(b) b.focus(); },
      onClear:()=>{ S.settings.examDate=''; save(); this.dash(el); toast('Prüfungstermin entfernt'); const b=$('#examDatePick',el); if(b) b.focus(); }}));
    /* Neon-Leitsystem (docs/design-team/02): genau eine nächste Aktion bekommt .cta – die erste, die zutrifft */
    const cta = $('#resumePractice .sd-bar-go',el) || $('#resumeExam .sd-bar-go',el) || $('#edWarm',el)
      || (todayN ? $('#goPractice',el) : null) || $('.sd-exam.is-empty #examDatePick',el);
    if(cta){ cta.classList.add('cta'); if(cta.classList.contains('sd-bar-go')) cta.classList.add('neon-once'); }
  }
};
Start.view = {id:'start', label:'Start', icon:'home', render:()=>Start.render()};
