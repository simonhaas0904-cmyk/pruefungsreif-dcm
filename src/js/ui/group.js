'use strict';
/* ================= LERNGRUPPEN-RUNDE (U4) =================
   Ohne Server: Die Runde steckt komplett im Link – APP_URL#runde=1.<Modus>.<Optionen>.<Kartencodes>.
   Modus u = Üben (Optionen: f Feynman, d Prüfer-Nachfragen, 0 keine), p = Prüfung (e = Prüfung, t10/t20/t30 = Auf Zeit).
   Kartencode = 5 Zeichen aus einem Hash der Karten-ID (versionsunabhängig); Karten, die es in der eigenen
   Version nicht gibt, werden übersprungen. Kein Vergleich, keine Punkte: Jede Person übt mit dem eigenen Lernstand,
   am Ende steht nur der Gesprächsanstoß zu den eigenen unsicheren Begriffen. */
const GROUP_MAX = 60;
function cardCode(id){ let x=0x811c9dc5; for(let i=0;i<id.length;i++){ x^=id.charCodeAt(i); x=Math.imul(x,0x01000193); } return (x>>>0).toString(36).padStart(7,'0').slice(-5); }
let CODE_TO_ID=null;
function idByCode(c){ if(!CODE_TO_ID){ CODE_TO_ID={}; TERMS.forEach(t=>{ CODE_TO_ID[cardCode(t.id)]=t.id; }); } return CODE_TO_ID[c]||null; }
function groupLink({m, opt, ids}){ return APP_URL+'#runde='+['1', m, opt||'0', ids.slice(0,GROUP_MAX).map(cardCode).join('-')].join('.'); }
/* Liest einen Link oder Hash; null, wenn es keine gültige Runde ist */
function parseGroup(str){
  const s=String(str||''), i=s.indexOf('runde='); if(i<0) return null;
  let raw=s.slice(i+6); try{ raw=decodeURIComponent(raw); }catch(e){}
  const parts=raw.trim().split(/\s/)[0].split('.');
  if(parts.length!==4 || parts[0]!=='1' || !/^[up]$/.test(parts[1])) return null;
  const codes=parts[3].split('-').filter(c=>/^[0-9a-z]{5}$/.test(c)).slice(0,GROUP_MAX);
  const ids=[...new Set(codes.map(idByCode).filter(Boolean))];
  if(!ids.length) return null;
  const g={m:parts[1], ids, skipped:codes.length-ids.length};
  if(g.m==='u'){ g.feynman=parts[2].includes('f'); g.deep=parts[2].includes('d'); }
  else { const t=/^t(10|20|30)$/.exec(parts[2]); g.mode=t?'time':'exam'; g.min=t?+t[1]:20; }
  return g;
}
function groupKind(g){ return g.m==='u' ? 'Üben'+(g.feynman?' · Feynman-Modus':'') : g.mode==='time' ? `Prüfung auf Zeit · ${g.min} Min.` : `Prüfungssimulation · bis ${EXAM_CAP} Begriffe`; }

/* Teilen: Link zeigen, kopieren oder über das Teilen-Menü schicken; die Runde lässt sich gleich selbst starten */
function openGroupShare({m, opt, ids, note, onStart}){
  const link=groupLink({m, opt, ids}), n=Math.min(ids.length, GROUP_MAX);
  const body=h(`<div class="grp">
    <p>Schickt den Link in eure Lerngruppe. Alle, die ihn öffnen, bekommen dieselben <b>${n} Begriffe</b> in derselben Reihenfolge – ${m==='u'?'zum Üben':'als Prüfungssimulation'}. Es gibt keinen Vergleich und keine Punkte: Jede und jeder übt mit dem eigenen Lernstand.</p>
    ${note?`<p class="fine">${esc(note)}</p>`:''}
    <label class="grp-link"><span class="label">Link zur Runde</span><input type="text" readonly value="${esc(link)}" id="grpLink"></label>
    <p class="fine" id="grpStatus" aria-live="polite"></p>
    <p class="fine grp-ipad"><b>Tipp fürs iPad:</b> Wer die App auf dem Home-Bildschirm nutzt, kopiert den Link und fügt ihn dort unter <b>Üben › Runde einer Lerngruppe öffnen</b> ein. Ein Tipp auf den Link öffnet sonst Safari – mit einem eigenen Lernstand.</p>
  </div>`);
  const foot=h(`<div class="row grp-foot">
    ${navigator.share?`<button class="btn" type="button" id="grpShare">${ico('share')}Link teilen</button>`:''}
    <button class="btn" type="button" id="grpCopy">Link kopieren</button>
    <button class="btn primary cta" type="button" id="grpGo">Runde selbst starten</button></div>`);
  const inp=$('#grpLink',body), st=$('#grpStatus',body);
  inp.addEventListener('focus',()=>inp.select());
  $('#grpCopy',foot).addEventListener('click',()=>copyText(link, inp, st, 'Link kopiert – jetzt in den Gruppen-Chat einfügen.'));
  const sh=$('#grpShare',foot); if(sh) sh.addEventListener('click',()=>{ navigator.share({title:'Prüfungsreif – Runde für die Lerngruppe', text:`${n} Begriffe für unsere Lerngruppe:`, url:link}).catch(()=>{}); });
  $('#grpGo',foot).addEventListener('click',()=>{ closeSheet(true); onStart(); });
  openSheet('Mit Lerngruppe teilen', body, {size:'m', foot, cls:'dlg-group'});
}
/* Kopieren mit Rückfall (Artefakt, ältere Browser): Feld markieren und execCommand */
function copyText(text, inp, st, ok){
  const fallback=()=>{ try{ inp.focus(); inp.select(); const done=document.execCommand('copy'); st.textContent = done ? ok : 'Bitte den markierten Link selbst kopieren.'; }catch(e){ st.textContent='Bitte den markierten Link selbst kopieren.'; } };
  try{ navigator.clipboard.writeText(text).then(()=>{ st.textContent=ok; }, fallback); }catch(e){ fallback(); }
}

/* Empfangen: Runde erklären und auf Wunsch starten */
function openGroupRound(g){
  const busy = g.m==='u' ? (Practice.queue.length && Practice.idx<Practice.queue.length) : Exam.active();
  const body=h(`<div class="grp">
    <p class="grp-sum"><b>${g.ids.length} ${g.ids.length===1?'Begriff':'Begriffe'}</b> · ${esc(groupKind(g))}</p>
    <p>Alle in eurer Gruppe bekommen dieselben Begriffe in derselben Reihenfolge. Bewertet wird nur für dich – dein Lernstand wird wie immer fortgeschrieben, verglichen wird nichts.</p>
    ${g.skipped?`<p class="fine">${g.skipped} ${g.skipped===1?'Begriff aus dem Link gibt':'Begriffe aus dem Link gibt'} es in deiner Version nicht – ${g.skipped===1?'er wird':'sie werden'} übersprungen.</p>`:''}
    ${g.m==='p'?`<label class="toggle"><input type="checkbox" id="grpExaminer" ${Exam.cfg.examiner?'checked':''}><span><b>Jemand prüft mich</b><br><span class="muted">Eine Person aus der Gruppe hält das Gerät, sieht Musterantwort und Kernpunkte und bewertet dich.</span></span></label>`:''}
    ${busy?`<p class="fine">Deine laufende ${g.m==='u'?'Übungsrunde':'Simulation'} wird dabei beendet${g.m==='p'?' und ins Protokoll übernommen':''}.</p>`:''}
  </div>`);
  const foot=h(`<div class="row grp-foot"><button class="btn" type="button" id="grpLater">Nicht jetzt</button><button class="btn primary cta" type="button" id="grpStart">Runde starten</button></div>`);
  $('#grpLater',foot).addEventListener('click',()=>closeSheet());
  $('#grpStart',foot).addEventListener('click',()=>{
    const ex=$('#grpExaminer',body), examiner=ex?ex.checked:false;
    closeSheet(true);
    if(g.m==='u'){ Practice.cfg.feynman=g.feynman; Practice.cfg.deep=g.deep; go('ueben',{focus:false}); Practice.start(g.ids.slice(),{group:true}); }
    else { if(Exam.active()) Exam.finish(); go('pruefung',{focus:false}); Exam.startGroup(g.ids.slice(), {mode:g.mode, min:g.min, examiner}); }
  });
  openSheet('Runde deiner Lerngruppe', body, {size:'m', foot, cls:'dlg-group'});
}
/* Für die installierte App (eigener Speicher auf dem iPad): Link einfügen statt antippen */
function openGroupPaste(){
  const body=h(`<div class="grp">
    <p>Füge hier den Link ein, den deine Lerngruppe geteilt hat. Die Runde läuft dann mit deinem Lernstand in dieser App.</p>
    <label class="grp-link"><span class="label">Link zur Runde</span><input type="url" id="grpIn" placeholder="${esc(APP_URL)}#runde=…" autocomplete="off" autocapitalize="off" spellcheck="false"></label>
    <p class="fine" id="grpErr" aria-live="polite"></p></div>`);
  const foot=h(`<div class="row grp-foot"><button class="btn primary cta" type="button" id="grpOpen">Runde öffnen</button></div>`);
  const go2=()=>{ const g=parseGroup($('#grpIn',body).value); if(!g){ $('#grpErr',body).textContent='Das ist kein gültiger Lerngruppen-Link. Er enthält „#runde=“.'; return; } openGroupRound(g); };
  $('#grpOpen',foot).addEventListener('click',go2);
  $('#grpIn',body).addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); go2(); } });
  openSheet('Runde einer Lerngruppe öffnen', body, {size:'m', foot, cls:'dlg-group'});
  setTimeout(()=>$('#grpIn',body).focus(),40);
}
/* Gesprächsanstoß am Ende einer Gruppenrunde: die eigenen unsichersten Begriffe (höchstens 3) */
function groupTalkHTML(ids){
  ids=ids.slice(0,3);
  const lead = !ids.length ? 'Du warst dir überall sicher. Sprecht über den Begriff, den ihr am schwersten fandet, und erklärt ihn euch gegenseitig.'
    : ids.length===1 ? 'Sprecht über den Begriff, bei dem du unsicher warst:' : `Sprecht über die ${ids.length} Begriffe, bei denen du unsicher warst:`;
  return `<section class="wcard grp-talk" aria-labelledby="grpTalkLbl"><div class="wcard-head"><h2 id="grpTalkLbl">Für eure Lerngruppe</h2></div>
    <p>${lead}</p>
    ${ids.length?`<ul class="mini-list">${ids.map(id=>`<li><button type="button" class="link" data-id="${id}">${termHTML(BY_ID[id])}</button></li>`).join('')}</ul>`:''}
    <p class="fine">Kein Vergleich, keine Punkte – jede und jeder bringt die eigenen unsicheren Begriffe mit.</p></section>`;
}
/* Link beim Start oder beim Einfügen in die Adresszeile auswerten; danach verschwindet er aus der Adresse */
function takeGroupHash(){
  if(!location.hash.startsWith('#runde=')) return null;
  const g=parseGroup(location.hash);
  if(!g) setTimeout(()=>toast('Der Lerngruppen-Link ist unvollständig oder ungültig'),300);
  return g || false;
}
