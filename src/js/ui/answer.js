'use strict';
/* ================= ANTWORT-DARSTELLUNG (wird von Lernen, Üben und Prüfung genutzt) ================= */
/* Satztrennung, die deutsche Abkürzungen (z. B., u. a., §-Aufzählungen, "1. Grades") nicht zerschneidet */
const ABBR_END = /(?:\b(?:z|u|d|v|i|o|s|p)\.\s?[a-zA-Z]{1,2}|\b(?:bzw|ggf|ca|vgl|inkl|Nr|Abs|Art|Mio|Mrd|max|mind|evtl|usw|etc|bspw|sog|zzgl|ggü|vs|Std|St|Dr|Prof|ff))\.$|\b[a-zA-Z]\.$|\d\.$/;
function splitSentences(s){
  const parts = s.split(/(?<=[.!?])\s+(?=[A-ZÄÖÜ0-9„"(§])/);
  const out=[];
  parts.forEach(p=>{ if(out.length && ABBR_END.test(out[out.length-1])) out[out.length-1]+=' '+p; else out.push(p); });
  return out;
}
function kernOf(t){ if(t.k) return {k:t.k, rest:t.d, restList:splitSentences(t.d)}; const s=splitSentences(t.d); return {k:s[0], rest:s.slice(1).join(' '), restList:s.slice(1)}; }

/* opts.compact (Üben mit Kernpunkten): Kernaussage sichtbar, alles Weitere eingeklappt – erst abgleichen, dann vertiefen
   opts.links (nur Lernen): erste Nennung anderer Kartentitel klickbar, „Abgrenzen üben“ an der Karte (ui/knowledge.js, ui/contrast.js).
   In Üben bewusst aus: ein Klick würde die Runde verlassen; die Simulation nutzt answerHTML nicht. */
function answerHTML(t, opts={}){
  const {k, rest, restList} = kernOf(t);
  const seen = new Set();   /* Abkürzungen nur beim ersten Vorkommen auszeichnen */
  const lctx = opts.links && typeof knLinkify==='function' ? {self:t.id, seen:new Set()} : null;
  const ea = x => lctx ? knLinkify(escAbbr(x,seen), lctx) : escAbbr(x,seen);
  let html = `<div class="ans">
    <div class="ans-k${k.length>170?' long':''}"><span class="eyebrow">Kernaussage</span><p>${ea(k)}</p></div>`;
  if(opts.compact) html += `<details class="ans-more"${opts.open?' open':''}><summary>${CHEV}<span>Ausführliche Antwort, Beispiel und Nachfragen</span></summary><div class="ans">`;
  if(rest) html += `<div class="ans-sec ans-expl"><span class="eyebrow">Erklärung</span>${restList.map(x=>`<p>${ea(x)}</p>`).join('')}</div>`;
  if(t.x) html += `<div class="example">${ico('bulb')}<div><b>Beispiel</b><p>${ea(t.x)}</p></div></div>`;
  if(t.tip) html += `<div class="ans-sec ans-tip"><span class="eyebrow">Prüfungstipp</span><p>${ea(t.tip)}</p></div>`;
  html += followupHTML(t, seen, lctx);
  html += placeHTML(t, opts);
  if(t.w) html += `<div class="warnbox" role="note"><span aria-hidden="true">⚠</span><p><b>Bitte prüfen:</b> ${esc(t.w)}</p></div>`;
  if(t.chk) html += chkHTML(t);
  if(opts.compact) html += `</div></details>`;
  return html + `</div>`;
}
/* Go-Live G3: Datum der letzten fachlichen Prüfung (Feld chk = 'JJJJ-MM'), bewusst unauffällig unter der Karte */
function chkHTML(t){ const m=/^(\d{4})-(\d{2})$/.exec(t.chk||''); return m ? `<p class="fine ans-chk">Fachlich geprüft ${m[2]}/${m[1]}</p>` : ''; }
/* Nachfragen der Prüfer (Inhalte ab Sprint 5) */
function followupHTML(t, seen=new Set(), lctx=null){
  if(!t.n || !t.n.length) return '';
  return `<div class="ans-sec"><span class="eyebrow">Mögliche Nachfragen</span><div class="fu-list">${t.n.map(([q,a])=>
    `<details class="fu"><summary>${CHEV}<span>${esc(q)}</span></summary><p>${lctx?knLinkify(escAbbr(a,seen),lctx):escAbbr(a,seen)}</p></details>`).join('')}</div></div>`;
}
/* Einordnung: Gebiet, Prüfungsrelevanz, verwandte Begriffe, Rückverweise („Wird erwähnt bei“, ui/knowledge.js) */
function placeHTML(t, opts={}){
  const rel = (t.r||[]).map(x=>BY_TITLE[x]||BY_ID[x]).filter(Boolean);
  /* opts.links = Lernen, dort folgt die Begriffsnachbarschaft (ui/atlas.js): deren Knoten nicht noch einmal als Rückverweis */
  const back = typeof knBacklinksHTML==='function' ? knBacklinksHTML(t, {net: !!opts.links && typeof nbMapHTML==='function'}) : '';
  const cx = opts.links && typeof contrastCardHTML==='function' ? contrastCardHTML(t) : '';
  return `<div class="ans-place"><span class="eyebrow">Einordnung</span><div class="place-row">
    <span class="cat-tag" style="--c:var(--c-${t.c})">${esc(CATS[t.c])}</span>
    ${rel.map(r=>`<button type="button" class="rel" data-goto="${r.id}">→ ${termHTML(r)}</button>`).join('')}
  </div>${back}${cx}</div>`;
}
document.addEventListener('click',e=>{
  const b=e.target.closest('.rel[data-goto]'); if(!b) return;
  e.preventDefault(); closeSheet(); go('lernen',{focusId:b.dataset.goto, focus:false});
});
