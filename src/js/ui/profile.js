'use strict';
/* ================= MEIN EINSTIEG (Team-Review 2026-10, Cluster C) =================
   Eigene Stichpunkte zu Unternehmen, Praxisprojekt und Bachelorarbeit – der Teil, der in fast jeder Prüfung vorkommt
   und für den es keine Musterantwort gibt. Nur lokal gespeichert (S.profile, mit Zeitstempel u für den Tab-Abgleich),
   im Fortschritts-Code enthalten. In der Simulation erscheinen die Stichpunkte erst nach dem freien Sprechen. */
const PROFILE_FIELDS = [
  ['firma','Unternehmen und Praxisphase','Branche, Geschäftsmodell, deine Abteilung, deine Aufgaben'],
  ['projekt','Ein Projekt mit Ergebnis','Was war das Ziel, was hast du beigetragen, was kam heraus (am besten mit Zahl)?'],
  ['ba','Bachelorarbeit','Forschungsfrage, Methode, drei Kernergebnisse, eine Grenze, eine Empfehlung']
];
const PROFILE_MAX = 1500;
/* Typische Anschlussfragen an den Einstieg (allgemein, keine Prüfungsprotokolle) */
const PROFILE_QUESTIONS = [
  'Welche Kennzahlen nutzt dein Unternehmen, um Erfolg zu messen?',
  'Wie verdient dein Unternehmen Geld – und wer sind die wichtigsten Wettbewerber?',
  'Was würdest du an deinem Projekt heute anders machen?',
  'Warum hast du für deine Bachelorarbeit genau diese Methode gewählt?',
  'Wie belastbar sind deine Ergebnisse – was sind die Grenzen?',
  'Welche Empfehlung leitest du für die Praxis ab?',
  'Welche Theorie oder welches Modell aus dem Studium steckt in deiner Arbeit?',
  'Wie würdest du dein Projekt in einem anderen Unternehmen übertragen?'
];
function profileText(key){ const p=S.profile; return p && typeof p[key]==='string' ? p[key].trim() : ''; }
function profileFilled(){ return PROFILE_FIELDS.filter(([k])=>profileText(k)).length; }
/* „Köder im Einstieg“ (Ideen-Team 2, #10): 2–3 Begriffe, die man im Einstieg bewusst nennt.
   Feld S.profile.koeder = [id, …] – gehört zum Profil, also gleiche Merge-Regel (neueres u gewinnt) und im Export enthalten. */
const PROFILE_BAIT_MAX = 3;
function cleanBait(a){ return Array.isArray(a) ? [...new Set(a.filter(id=>typeof id==='string' && BY_ID[id]))].slice(0,PROFILE_BAIT_MAX) : []; }
function profileBait(){ return cleanBait(S.profile && S.profile.koeder); }
/* Firmenname für die Nachfrage „Wie ist das bei …?“: erste Zeile der Stichpunkte, nur wenn sie kurz wie ein Name ist */
function profileFirmName(){
  const line=(profileText('firma').split('\n')[0]||'').replace(/^[\s•\-*–·]+/,'').split(/[,;:(–—]| - /)[0].trim();
  return line.length>=2 && line.length<=40 && line.split(/\s+/).length<=5 ? line : '';
}
/* Import: nur Text, gekürzt; Köder nur als vorhandene Begriffs-ids */
function cleanProfile(p){
  if(!p || typeof p!=='object' || Array.isArray(p)) return null;
  const out={}; PROFILE_FIELDS.forEach(([k])=>{ if(typeof p[k]==='string') out[k]=p[k].slice(0,PROFILE_MAX); });
  const bait=cleanBait(p.koeder); if(bait.length) out.koeder=bait;
  return Object.keys(out).length ? out : null;
}
/* Auswahl der Köder-Begriffe im Sheet „Mein Einstieg“ (baitNorm nur als Rückfall, falls ui/knowledge.js fehlt) */
function baitNorm(s){ return String(s||'').toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').normalize('NFD').replace(/[̀-ͯ]/g,''); }
function baitPickerHTML(){
  return `<section class="setting pf-bait" aria-labelledby="pfBaitLbl"><span class="label" id="pfBaitLbl">Begriffe für deinen Einstieg</span>
    <span class="hint">Welche 2–3 Fachbegriffe nennst du bewusst? Prüfer knüpfen gern daran an – so lenkst du die ersten Fragen mit. Nimm nur Begriffe, die du sicher erklären kannst. In der Simulation mit Einstieg kommt einer davon früh dran.</span>
    <ul class="bait-list" id="pfBaitList"></ul>
    <div class="bait-find" id="pfBaitFind"><input type="search" id="pfBaitIn" placeholder="Begriff suchen …" aria-label="Begriff für den Einstieg suchen" autocomplete="off">
      <ul class="bait-hits" id="pfBaitHits" aria-label="Treffer"></ul><p class="sr-only" id="pfBaitSr" role="status"></p></div></section>`;
}
function bindBaitPicker(root){
  const list=$('#pfBaitList',root), inp=$('#pfBaitIn',root), hits=$('#pfBaitHits',root), find=$('#pfBaitFind',root), sr=$('#pfBaitSr',root);
  const set=ids=>{ S.profile=Object.assign({}, S.profile||{}, {koeder:cleanBait(ids), u:Date.now()}); save(); draw(); };
  const draw=()=>{
    const ids=profileBait();
    list.innerHTML = ids.map(id=>{ const t=BY_ID[id], sure=level(id)==='sicher';
      return `<li><span class="bait-t">${termHTML(t)}</span>${sure?'':`<span class="bait-warn">noch nicht sicher – vorher üben</span>`}<button type="button" class="btn text bait-x" data-x="${id}" aria-label="${esc(t.t)} entfernen">Entfernen</button></li>`; }).join('')
      || '<li class="bait-empty">Noch keine Begriffe gewählt.</li>';
    list.querySelectorAll('[data-x]').forEach(b=>b.addEventListener('click',()=>{ set(profileBait().filter(x=>x!==b.dataset.x)); inp.focus(); }));
    find.hidden = ids.length>=PROFILE_BAIT_MAX; if(find.hidden){ inp.value=''; hits.innerHTML=''; }
  };
  inp.addEventListener('input',()=>{
    const q=baitNorm(inp.value.trim()), have=new Set(profileBait());
    if(q.length<2){ hits.innerHTML=''; sr.textContent=''; return; }
    let m;
    /* Gleiche Suche wie im Lernen (ui/knowledge.js: Umlaute tolerant, Kürzel wie „GuV“), aber nur Titeltreffer */
    const Q = typeof knQuery==='function' ? knQuery(inp.value.trim()) : null;
    if(Q){
      const hit={};
      m=TERMS.filter(t=>{ if(have.has(t.id)) return false; const x=knMatch(t,Q); if(x && x.rank<=1){ hit[t.id]=x; return true; } return false; });
      m.sort((a,b)=>knHitCmp(hit[a.id],hit[b.id]) || ((b.f?1:0)-(a.f?1:0)) || deCompare(a.t,b.t));
    } else {
      m=TERMS.filter(t=>!have.has(t.id) && baitNorm(t.t).includes(q));
      m.sort((a,b)=>(baitNorm(b.t).startsWith(q)-baitNorm(a.t).startsWith(q)) || ((b.f?1:0)-(a.f?1:0)) || deCompare(a.t,b.t));
    }
    hits.innerHTML = m.slice(0,6).map(t=>`<li><button type="button" class="bait-hit" data-add="${t.id}"><span>${termHTML(t)}</span><span class="muted">${esc(CATS[t.c])}${level(t.id)==='sicher'?' · sicher':''}</span></button></li>`).join('')
      || '<li class="bait-empty">Kein Begriff gefunden.</li>';
    const nHits=Math.min(m.length,6); sr.textContent = nHits ? `${nHits} Treffer` : 'Kein Begriff gefunden';
    /* Nach dem Hinzufügen verschwindet der Knopf: Fokus ins Suchfeld oder – wenn die Suche bei 3 Begriffen ausgeblendet ist – auf den letzten Entfernen-Knopf */
    hits.querySelectorAll('[data-add]').forEach(b=>b.addEventListener('click',()=>{ set(profileBait().concat(b.dataset.add)); inp.value=''; hits.innerHTML=''; sr.textContent='Hinzugefügt';
      if(!find.hidden) inp.focus(); else { const xs=list.querySelectorAll('[data-x]'); if(xs.length) xs[xs.length-1].focus(); } }));
  });
  draw();
}
/* Eingabefelder mit automatischem Speichern – genutzt im Sheet „Mein Einstieg“ und in der Einführung */
function profileFieldsHTML(rows){
  return PROFILE_FIELDS.map(([k,l,hint])=>`<label class="setting profile-field"><span class="label">${esc(l)}</span><span class="hint">${esc(hint)}</span>
      <textarea data-k="${k}" rows="${rows}" maxlength="${PROFILE_MAX}" placeholder="• …">${esc(profileText(k))}</textarea></label>`).join('');
}
/* Bindet die Felder; Rückgabe: Funktion, die sofort speichert (beim Schließen) */
let profilePending=null;   /* noch nicht gespeicherte Eingabe – wird beim Verlassen der Seite sofort geschrieben */
window.addEventListener('pagehide',()=>{ if(profilePending){ profilePending(); flush(); } });
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='hidden' && profilePending){ profilePending(); flush(); } });
function bindProfileFields(root){
  let t=null;
  const store=()=>{ clearTimeout(t); t=null; profilePending=null; const p=Object.assign({}, S.profile||{}); let changed=false;
    root.querySelectorAll('textarea[data-k]').forEach(x=>{ const v=x.value.slice(0,PROFILE_MAX); if((p[x.dataset.k]||'')!==v){ p[x.dataset.k]=v; changed=true; } });
    if(changed){ p.u=Date.now(); S.profile=p; save(); } };
  root.querySelectorAll('textarea[data-k]').forEach(ta=>ta.addEventListener('input',()=>{ clearTimeout(t); t=setTimeout(store,300); profilePending=store; }));
  return store;
}
function openProfile(){
  const body=h(`<div class="pf-grid">
    <div class="pf-main stack">
      <p class="fine">Nur Stichpunkte – auswendig gelernte Sätze klingen in der Prüfung abgelesen. In der Simulation siehst du sie erst, nachdem du frei gesprochen hast. Alles bleibt auf diesem Gerät – und steckt im Fortschritts-Code, wenn du ihn erzeugst.</p>
      ${profileFieldsHTML(5)}
      ${baitPickerHTML()}
    </div>
    <aside class="pf-side"><div class="panel"><span class="eyebrow">Darauf solltest du eine Antwort haben</span>
      <ul class="profile-q">${PROFILE_QUESTIONS.map(q=>`<li>${esc(q)}</li>`).join('')}</ul></div></aside>
  </div>`);
  const store=bindProfileFields(body); bindBaitPicker(body);
  openSheet('Mein Einstieg', body, {size:'xl', cls:'dlg-profile', onClose:()=>{ store(); if(current && current.id==='start') Start.render(); }});
}
