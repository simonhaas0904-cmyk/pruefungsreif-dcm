'use strict';
/* ================= PRÜFUNGSTAG, KALENDER, SICHERUNG (Team-Review 2026-10, Welle 4: L, R, O) ================= */

/* ---- So läuft die Prüfung ab · Wenn du etwas nicht weißt (gegen Prüfungsangst: Ablauf kennen, Sätze parat haben) ---- */
const EXAM_GUIDE = [
  ['Einstieg', 'Meist stellst du dich, dein Unternehmen und deine Praxisphase vor, oft auch deine Bachelorarbeit. Das ist der Teil, den du am besten vorbereiten kannst – und er gibt den Ton für das Gespräch vor.'],
  ['Fachfragen', 'Danach fragen die Prüfer Begriffe quer durch die Gebiete ab, häufig mit Bezug zu deinem Unternehmen. Auf eine gute Antwort folgt meist eine Nachfrage, die tiefer geht – das ist ein gutes Zeichen, kein Angriff.'],
  ['Sprünge', 'Prüfer knüpfen gern an das an, was du gerade gesagt hast. Wer einen Begriff nennt, sollte ihn auch erklären können.'],
  ['Ende', 'Meist entscheidet die Kommission kurz ohne dich und teilt dir das Ergebnis danach mit.']
];
const GAP_PHRASES = [
  '„Da bin ich mir nicht sicher – darf ich laut überlegen?“ Dann vom Bekannten ausgehen.',
  '„Den genauen Wert habe ich nicht im Kopf, aber das Prinzip ist …“',
  '„Meinen Sie eher A oder B?“ – Nachfragen ist erlaubt und kauft Zeit.',
  '„Das kenne ich aus meiner Praxisphase so: …“ – ein Beispiel zeigt Verständnis.',
  '„Dazu weiß ich gerade nichts – darf ich etwas zu einem verwandten Thema sagen?“'
];
const EXAM_DAY_CHECK =['Ausweis und Unterlagen eingepackt', 'Weg und Uhrzeit geprüft, Puffer eingeplant', 'Etwas gegessen und getrunken', 'Einstieg einmal laut gesprochen'];
function openExamGuide(){
  const body=h(`<div class="stack">
    <p class="fine">Ein typischer Ablauf – Details legt deine Prüfungskommission fest.</p>
    <ol class="guide-steps">${EXAM_GUIDE.map(([t,x])=>`<li><b>${esc(t)}</b><span>${esc(x)}</span></li>`).join('')}</ol>
    <div class="panel"><span class="eyebrow">Wenn du etwas nicht weißt</span>
      <ul class="profile-q">${GAP_PHRASES.map(p=>`<li>${esc(p)}</li>`).join('')}</ul>
      <p class="fine mt-2">Eine Lücke ist normal. Bewertet wird das ganze Gespräch, nicht die eine Frage.</p></div>
    <div class="panel"><span class="eyebrow">Aufregung ist Energie</span>
      <p class="fine mt-2">Herzklopfen vor der Prüfung heißt: Dein Körper macht sich bereit. Sag dir „Ich bin aufgeregt“ statt „Ich muss ruhig sein“ – das hilft oft mehr als jeder Versuch, sich zu beruhigen.</p></div>
  </div>`);
  openSheet('So läuft die Prüfung ab', body);
}

/* ---- Start: Vorabend und Prüfungstag ---- */
function examDayHTML(left){
  if(left===1) return `<section class="panel exam-day ed-eve" aria-label="Vorabend">
      <div class="ed-main"><span class="eyebrow">Morgen ist es so weit</span>
      <p class="mt-2">Heute nichts Neues mehr. Sprich deinen Einstieg einmal laut, wiederhole ein paar Kernthemen – und dann schlafen. Schlaf festigt, was du gelernt hast.</p></div>
      <div class="row ed-actions"><button class="btn" type="button" id="edGuide">So läuft die Prüfung ab</button>${typeof openProfile==='function'?'<button class="btn" type="button" id="edProfile">Mein Einstieg</button>':''}</div></section>`;
  if(left!==0) return '';
  const done=examDayChecks();
  return `<section class="panel exam-day ed-day" aria-label="Prüfungstag">
      <div class="ed-main"><span class="eyebrow">Prüfungstag</span>
      <p class="mt-2">Du hast dich vorbereitet. Jetzt nur noch aufwärmen – keine neuen Begriffe, keine Schwachstellen-Liste.</p>
      <div class="row mt-3 ed-actions"><button class="btn primary" type="button" id="edWarm">Aufwärmen mit 5 Kernthemen, die du kannst</button><button class="btn" type="button" id="edGuide">So läuft die Prüfung ab</button></div>
      <p class="fine mt-2">Aufwärmen verändert deinen Lernstand nicht.</p></div>
      <ul class="check-list ed-checks">${EXAM_DAY_CHECK.map((c,i)=>`<li><label class="toggle"><input type="checkbox" data-ed="${i}" ${done[i]?'checked':''}><span>${esc(c)}</span></label></li>`).join('')}</ul></section>`;
}
/* Checkliste nur für heute (sessionStorage-frei, im Speicher je Tag) */
function examDayChecks(){ const s=S.settings.examDayCheck; return s && s.d===today() && Array.isArray(s.v) ? s.v : []; }
function bindExamDay(el){
  const g=$('#edGuide',el); if(g) g.addEventListener('click',()=>openExamGuide());
  const p=$('#edProfile',el); if(p) p.addEventListener('click',()=>openProfile());
  const w=$('#edWarm',el); if(w) w.addEventListener('click',()=>warmUp());
  el.querySelectorAll('[data-ed]').forEach(cb=>cb.addEventListener('change',()=>{
    const v=examDayChecks().slice(); v[+cb.dataset.ed]=cb.checked; S.settings.examDayCheck={d:today(), v}; save();
  }));
}
/* Aufwärmen: sichere Kernthemen ohne Bewertung (Erfolgserlebnis statt Lücken suchen) */
function warmUp(){
  let ids=shuffle(CLASSICS.filter(t=>level(t.id)==='sicher').map(t=>t.id));
  if(ids.length<5) ids=ids.concat(shuffle(CLASSICS.filter(t=>{ const r=rec(t.id); return r && r.b===2; }).map(t=>t.id)));
  ids=ids.slice(0,5); if(!ids.length){ toast('Noch keine gelernten Kernthemen zum Aufwärmen'); return; }
  go('ueben'); Practice.start(ids,{noRate:true});
}

/* ---- Lernplan als Kalenderdatei (.ics, ohne Server; Termin wird bei Terminänderung nicht nachgeführt) ---- */
function icsDate(dayNum){ const d=new Date(dayNum*864e5); return d.getUTCFullYear()+String(d.getUTCMonth()+1).padStart(2,'0')+String(d.getUTCDate()).padStart(2,'0'); }
function icsEsc(s){ return String(s).replace(/[\\;,]/g,m=>'\\'+m).replace(/\n/g,'\\n'); }
function buildStudyPlanICS(time){
  const left=daysUntilExam(); if(left===null || left<1) return null;
  const d=today(), ex=d+left, [hh,mm]=time.split(':').map(Number), hm=String(hh).padStart(2,'0')+String(mm).padStart(2,'0')+'00';
  const stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
  const url=/^https?:/.test(location.href) ? location.href.split('#')[0] : '';
  /* Stabile UIDs (je Gerät + Termintyp) mit steigender SEQUENCE: Neu laden nach Terminänderung ersetzt die Termine statt sie zu verdoppeln */
  if(!S.settings.planId){ S.settings.planId=Math.random().toString(36).slice(2,10); save(); }
  const seq=Math.floor(Date.now()/1000), pid=S.settings.planId;
  const ev=(uid,day,summary,desc,allDay,extra='',at)=>['BEGIN:VEVENT',`UID:${uid}-${pid}@pruefungsreif`,`SEQUENCE:${seq}`,`DTSTAMP:${stamp}`,
    allDay?`DTSTART;VALUE=DATE:${icsDate(day)}`:`DTSTART:${icsDate(day)}T${at||hm}`, allDay?`DTEND;VALUE=DATE:${icsDate(day+1)}`:'DURATION:PT20M',
    extra, `SUMMARY:${icsEsc(summary)}`, `DESCRIPTION:${icsEsc(desc+(url?'\n'+url:''))}`,
    allDay?'':['BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${icsEsc(summary)}`,'TRIGGER:-PT0M','END:VALARM'].join('\r\n'), 'END:VEVENT'].filter(Boolean).join('\r\n');
  const out=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Pruefungsreif DCM//Lernplan//DE','CALSCALE:GREGORIAN'];
  /* An Generalproben-Tagen ersetzt die Generalprobe die tägliche Übung (EXDATE) */
  const ex2=[7,3].filter(k=>left>k).map(k=>`${icsDate(ex-k)}T${hm}`);
  if(left>1) out.push(ev('lernen', d, 'Prüfungsreif: Tagesziel üben', 'Etwa 15–20 Minuten: Tagesziel in der App üben.', false, [`RRULE:FREQ=DAILY;UNTIL=${icsDate(ex-2)}T235959`].concat(ex2.length?[`EXDATE:${ex2.join(',')}`]:[]).join('\r\n')));
  [7,3].forEach(k=>{ if(left>k) out.push(ev('sim'+k, ex-k, 'Prüfungsreif: Generalprobe', 'Prüfungssimulation mit Einstieg, am besten laut oder mit Lernpartner.', false)); });
  out.push(ev('vorabend', ex-1, 'Prüfungsreif: Vorabend', 'Einstieg einmal laut sprechen, dann früh schlafen. Nichts Neues mehr.', false, '', hh>=20 ? '190000' : null));   /* Vorabend nicht spät abends */
  out.push(ev('pruefung', ex, 'Mündliche Prüfung', 'Viel Erfolg! In der App: Aufwärmen mit 5 sicheren Kernthemen.', true));
  out.push('END:VCALENDAR');
  /* RFC 5545: Zeilen über 75 Oktette falten, jede Zeile mit CRLF beenden */
  const enc=new TextEncoder(), fold=l=>{ if(enc.encode(l).length<=75) return l; const parts=[]; let cur=''; for(const ch of l){ if(enc.encode(cur+ch).length>(parts.length?74:75)){ parts.push(cur); cur=''; } cur+=ch; } parts.push(cur); return parts.join('\r\n '); };
  return out.join('\r\n').split('\r\n').map(fold).join('\r\n')+'\r\n';
}
/* Läuft die App als claude.ai-Artefakt? Dort gehen Dateien nur über die Plattform (downloads) und nur bestimmte Typen (.txt ja, .ics nein). */
const IN_ARTIFACT = ()=>!!(window.claude && typeof window.claude.use==='function');
/* Datei anbieten. Rückgabe (Promise): true = angeboten/gespeichert, false = hier nicht möglich, 'declined' = abgelehnt */
async function offerFile(name, text, type, onDone){
  if(IN_ARTIFACT()){
    try{ const dl=await window.claude.use('downloads'); if(!dl) return false;
      await dl.save({filename:name, data:text}); if(onDone) onDone(); return true;
    }catch(e){ return e && e.code==='declined' ? 'declined' : false; }
  }
  try{
    const blob=new Blob([text],{type}), file=typeof File==='function' ? new File([blob],name,{type}) : null;
    if(file && navigator.canShare && navigator.canShare({files:[file]}) && (/iPad|Android/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints>1))){ navigator.share({files:[file]}).then(()=>onDone&&onDone(),()=>{}); return true; }
    const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),4000); if(onDone) onDone(); return true;
  }catch(e){ return false; }
}
function openStudyPlan(){
  const [ph,pm]=(/^\d\d:(00|15|30|45)$/.test(S.settings.planTime||'') ? S.settings.planTime : '18:00').split(':');
  const body=h(`<div class="stack">
    <p class="fine">${(daysUntilExam()||0)>3 ? 'Eine Kalenderdatei mit täglicher Erinnerung bis zur Prüfung, Generalproben (7 und 3 Tage vorher), dem Vorabend und dem Prüfungstag.' : 'Eine Kalenderdatei mit den letzten Terminen bis zur Prüfung.'} Ändert sich dein Termin, erstelle die Datei neu – die alten Termine werden ersetzt.</p>
    <div class="setting"><span class="label" id="spLbl">Uhrzeit für die tägliche Erinnerung</span>
      <div class="time-pick" role="group" aria-labelledby="spLbl">
        <select id="spH" aria-label="Stunde">${[...Array(19)].map((_,i)=>{ const v=String(i+5).padStart(2,'0'); return `<option value="${v}" ${v===ph?'selected':''}>${v}</option>`; }).join('')}</select>
        <span aria-hidden="true">:</span>
        <select id="spM" aria-label="Minute">${['00','15','30','45'].map(v=>`<option value="${v}" ${v===pm?'selected':''}>${v}</option>`).join('')}</select>
        <span class="muted">Uhr</span></div></div>
    <button class="btn primary cta block" type="button" id="spGo">Kalenderdatei erstellen</button>
    <p class="hint" id="spStatus" role="status"></p></div>`);
  $('#spGo',body).addEventListener('click',async ()=>{
    const t=$('#spH',body).value+':'+$('#spM',body).value; S.settings.planTime=t; save();
    const ics=buildStudyPlanICS(t), st=$('#spStatus',body);
    if(!ics){ st.textContent='Wähle zuerst einen Prüfungstermin in der Zukunft.'; return; }
    const res=await offerFile('pruefungsreif-lernplan.ics', ics, 'text/calendar');
    st.textContent = res===true ? 'Datei erstellt – öffne sie, um die Termine in deinen Kalender zu übernehmen.' : res==='declined' ? 'Speichern abgebrochen.' : 'Hier lässt sich keine Datei speichern. Öffne die App direkt im Browser.';
  });
  openSheet('Lernplan in den Kalender', body);
}

/* ---- Sicherungs-Erinnerung: nach 7 Lerntagen, dann alle 14 Tage; nie in den letzten 3 Tagen vor der Prüfung ---- */
function backupDue(){
  const left=daysUntilExam(); if(left!==null && left>=0 && left<=3) return false;
  if(Object.keys(S.days).length<7) return false;
  const last=+S.settings.lastBackup||0; return Date.now()-last > 14*864e5;
}
function markBackup(){ S.settings.lastBackup=Date.now(); save(); if(current && current.id==='start') Start.render(); }
