'use strict';
/* ================= DATUMSAUSWAHL (eigener Kalender statt nativem Datumsfeld) =================
   Deutsch, Woche ab Montag, frühestens heute, Bedienung per Tippen oder Tastatur
   (Pfeile = Tag/Woche, Bild auf/ab = Monat, Pos1/Ende = Wochenanfang/-ende, Enter = wählen). */
const MONTHS = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
const WD = ['Mo','Di','Mi','Do','Fr','Sa','So'];
const WD_LONG = ['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'];
function isoOf(d){ return localISO(d); }
function parseISO(v){ if(!v) return null; const [y,m,d]=v.split('-').map(Number); return new Date(y,m-1,d); }
/* Kalender-Element: value (JJJJ-MM-TT oder ''), onPick(iso) */
function calendarEl({value, onPick}){
  const min=parseISO(localISO()); const sel=parseISO(value);
  let view=new Date((sel||min).getFullYear(), (sel||min).getMonth(), 1);
  let focusDay=sel && sel>=min ? sel : min;
  const el=h(`<div class="cal" role="group" aria-label="Kalender">
    <div class="cal-head"><button type="button" class="icon-btn cal-nav" data-d="-1" aria-label="Vorheriger Monat"><svg viewBox="0 0 9 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 1.5l-6 6 6 6"/></svg></button>
      <b class="cal-title" aria-live="polite"></b>
      <button type="button" class="icon-btn cal-nav" data-d="1" aria-label="Nächster Monat">${CHEV.replace('class="chev"','class=""')}</button></div>
    <div class="cal-grid" role="grid"></div></div>`);
  const grid=$('.cal-grid',el), title=$('.cal-title',el);
  const draw=(focus)=>{
    title.textContent=`${MONTHS[view.getMonth()]} ${view.getFullYear()}`;
    const first=new Date(view.getFullYear(), view.getMonth(), 1), lead=(first.getDay()+6)%7, days=new Date(view.getFullYear(), view.getMonth()+1, 0).getDate();
    if(focusDay.getMonth()!==view.getMonth() || focusDay.getFullYear()!==view.getFullYear()){ const f=new Date(view); focusDay = f<min ? min : f; }
    const todayISO=localISO(), selISO=sel?isoOf(sel):'', fISO=isoOf(focusDay);
    let html=`<div class="cal-row" role="row">${WD.map((w,i)=>`<span class="cal-wd" role="columnheader"><abbr title="${WD_LONG[i]}">${w}</abbr></span>`).join('')}</div><div class="cal-row" role="row">`;
    /* Immer 6 Wochenzeilen (42 Felder), damit der Kalender beim Blättern gleich hoch bleibt und die Pfeile nicht springen. */
    const pad=`<span role="gridcell"><span class="cal-day cal-pad" aria-hidden="true"></span></span>`;
    for(let i=0;i<lead;i++) html+=pad;
    for(let d=1; d<=days; d++){
      const dt=new Date(view.getFullYear(), view.getMonth(), d), iso=isoOf(dt), past=dt<min;
      if((lead+d-1)%7===0 && d>1) html+=`</div><div class="cal-row" role="row">`;
      html+=`<span role="gridcell"><button type="button" class="cal-day${iso===todayISO?' today':''}${iso===selISO?' sel':''}" data-iso="${iso}" ${past?'disabled':''} tabindex="${iso===fISO?0:-1}" aria-label="${WD_LONG[(dt.getDay()+6)%7]}, ${d}. ${MONTHS[dt.getMonth()]} ${dt.getFullYear()}${iso===todayISO?', heute':''}" ${iso===selISO?'aria-pressed="true"':''}>${d}</button></span>`;
    }
    for(let i=lead+days; i<42; i++){ if(i%7===0) html+=`</div><div class="cal-row" role="row">`; html+=pad; }
    html+=`</div>`; grid.innerHTML=html;
    const prev=$('.cal-nav[data-d="-1"]',el); prev.disabled = view.getFullYear()===min.getFullYear() && view.getMonth()===min.getMonth();
    if(focus){ const b=grid.querySelector(`[data-iso="${isoOf(focusDay)}"]`); if(b) b.focus(); }
  };
  el.querySelectorAll('.cal-nav').forEach(b=>b.addEventListener('click',()=>{ view=new Date(view.getFullYear(), view.getMonth()+(+b.dataset.d), 1); draw(false); }));
  grid.addEventListener('click',e=>{ const b=e.target.closest('button.cal-day'); if(b && !b.disabled && b.dataset.iso) onPick(b.dataset.iso); });
  grid.addEventListener('keydown',e=>{
    const b=e.target.closest('.cal-day'); if(!b) return;
    const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];
    let nd=null; const cur=parseISO(b.dataset.iso);
    if(step) nd=new Date(cur.getFullYear(), cur.getMonth(), cur.getDate()+step);
    else if(e.key==='PageUp' || e.key==='PageDown') nd=new Date(cur.getFullYear(), cur.getMonth()+(e.key==='PageUp'?-1:1), cur.getDate());
    else if(e.key==='Home') nd=new Date(cur.getFullYear(), cur.getMonth(), cur.getDate()-((cur.getDay()+6)%7));
    else if(e.key==='End') nd=new Date(cur.getFullYear(), cur.getMonth(), cur.getDate()+(6-(cur.getDay()+6)%7));
    else return;
    e.preventDefault(); if(nd<min) nd=min;
    focusDay=nd; view=new Date(nd.getFullYear(), nd.getMonth(), 1); draw(true);
  });
  draw(false);
  return el;
}
/* Als eigenes Sheet (Startseite) */
function openDatePicker({value, onPick, onClear}){
  const body=h(`<div class="stack"></div>`);
  body.appendChild(calendarEl({value, onPick:iso=>{ closeSheet(); onPick(iso); }}));
  let foot=null;
  if(value && onClear){ foot=h(`<button class="btn" type="button">Termin entfernen</button>`); foot.addEventListener('click',()=>{ closeSheet(); onClear(); }); }
  openSheet('Prüfungstermin wählen', body, {size:'s', foot, cls:'dlg-date'});
  setTimeout(()=>{ const f=body.querySelector('.cal-day[tabindex="0"]'); if(f) f.focus(); },40);
}
