'use strict';
/* ================= ABKÜRZUNGEN (UX-006, IDEA-006) =================
   Beim ersten Vorkommen je Antwort als <abbr title> ausgezeichnet, vollständig im Glossar-Sheet. */
const ABBR = {
  'AEUV':'Vertrag über die Arbeitsweise der Europäischen Union','AfA':'Absetzung für Abnutzung (steuerliche Abschreibung)','AGB':'Allgemeine Geschäftsbedingungen',
  'AOV':'Average Order Value (durchschnittlicher Warenkorbwert)','B2B':'Business to Business (Geschäfte zwischen Unternehmen)','B2C':'Business to Consumer (Geschäfte mit Verbrauchern)',
  'BAFA':'Bundesamt für Wirtschaft und Ausfuhrkontrolle','BetrVG':'Betriebsverfassungsgesetz','BGB':'Bürgerliches Gesetzbuch','BIP':'Bruttoinlandsprodukt',
  'CAC':'Customer Acquisition Cost (Kosten je Neukunde)','CLV':'Customer Lifetime Value (Kundenwert über die gesamte Beziehung)','CPC':'Cost per Click (Kosten pro Klick)',
  'CRM':'Customer Relationship Management','CSDDD':'Corporate Sustainability Due Diligence Directive (EU-Lieferkettenrichtlinie)','CSR':'Corporate Social Responsibility',
  'CSRD':'Corporate Sustainability Reporting Directive (EU-Nachhaltigkeitsberichterstattung)','D2C':'Direct to Consumer (Hersteller verkauft direkt an Endkunden)',
  'DB':'Deckungsbeitrag','DCF':'Discounted Cashflow (abgezinste Zahlungsüberschüsse)','DDG':'Digitale-Dienste-Gesetz','DMA':'Digital Markets Act','DSA':'Digital Services Act',
  'DSGVO':'Datenschutz-Grundverordnung','EBIT':'Earnings Before Interest and Taxes (Ergebnis vor Zinsen und Steuern)',
  'EBITDA':'Earnings Before Interest, Taxes, Depreciation and Amortization (Ergebnis vor Zinsen, Steuern und Abschreibungen)','EK':'Eigenkapital','EStG':'Einkommensteuergesetz',
  'EWR':'Europäischer Wirtschaftsraum','EZB':'Europäische Zentralbank','FK':'Fremdkapital','GbR':'Gesellschaft bürgerlichen Rechts','GmbH':'Gesellschaft mit beschränkter Haftung',
  'GoB':'Grundsätze ordnungsmäßiger Buchführung','GPAI':'General Purpose AI (KI-Modelle mit allgemeinem Verwendungszweck)','GuV':'Gewinn- und Verlustrechnung',
  'GWB':'Gesetz gegen Wettbewerbsbeschränkungen','HGB':'Handelsgesetzbuch','IFRS':'International Financial Reporting Standards','InsO':'Insolvenzordnung','KI':'Künstliche Intelligenz',
  'KPI':'Key Performance Indicator (Leistungskennzahl)','KSchG':'Kündigungsschutzgesetz','KStG':'Körperschaftsteuergesetz','KVP':'Kontinuierlicher Verbesserungsprozess',
  'LkSG':'Lieferkettensorgfaltspflichtengesetz','OHG':'Offene Handelsgesellschaft','RAP':'Rechnungsabgrenzungsposten','ROAS':'Return on Ad Spend (Umsatz je Werbe-Euro)',
  'ROI':'Return on Investment (Kapitalrendite)','SEA':'Search Engine Advertising (Suchmaschinenwerbung)','SEO':'Search Engine Optimization (Suchmaschinenoptimierung)',
  'TzBfG':'Teilzeit- und Befristungsgesetz','UG':'Unternehmergesellschaft (haftungsbeschränkt)','UWG':'Gesetz gegen den unlauteren Wettbewerb','VG':'Vermögensgegenstand',
  'WACC':'Weighted Average Cost of Capital (gewichtete Kapitalkosten)','zvE':'zu versteuerndes Einkommen'
};
/* App-eigene Begriffe (Go-Live G6): kurze Erklärung im selben Popover wie die Abkürzungen, per ?-Knopf (helpTip) */
const APP_HELP = {
  'Kernthema':`Ein besonders prüfungsrelevanter Begriff, ${KERN_QUELLE}. Die App fragt Kernthemen zuerst ab und plant sie kurz vor der Prüfung noch einmal ein.`,
  'Feynman-Modus':'Du erklärst jeden Begriff so einfach, dass ihn ein Erstsemester versteht: ohne Fachjargon, mit einem Alltagsbeispiel. Benannt nach dem Physiker Richard Feynman. Bewertet wird wie sonst auch.',
  'Gesprächsfluss':'Wie in der echten Prüfung springt die Simulation nicht nur zufällig zwischen Themen: Nach einem gewussten Begriff geht es manchmal mit einem verwandten Begriff weiter („Anknüpfend an …“).',
  'Hilfen':'Hilfen erleichtern die Simulation. Das Antwortgerüst ist eine stille Gliederung unter der Frage, an der du beim Sprechen entlanggehen kannst. Für eine echte Generalprobe schaltest du es aus.',
  'Stufen':'Jeder Begriff ist neu, lernend oder sicher. Sicher ist er, wenn du ihn an zwei verschiedenen Tagen gewusst hast. Sichere Begriffe kommen nach 7, 14 und 30 Tagen wieder, damit sie bis zur Prüfung sitzen.',
  'Schwachstellen':'Begriffe, die beim Üben zuletzt nicht saßen, die du öfter nicht gewusst als gewusst hast oder bei denen du in einer Fallaufgabe unsicher warst. Sie verschwinden von selbst, sobald du sie wieder weißt.',
  'Prüfungsraum':'Der Prüfungsbereich ist bewusst dunkel gestaltet, damit er sich vom Lernen abhebt – wie ein eigener Raum. Mit dem Dunkelmodus hat das nichts zu tun.'
};
/* Kleiner ?-Knopf neben einem App-Begriff; öffnet die Erklärung aus APP_HELP */
function helpTip(key){ return `<button type="button" class="help-tip" data-abbr="${esc(key)}" aria-label="Was bedeutet „${esc(key)}“?">?</button>`; }
const ABBR_RE = new RegExp('(?<![\\wÄÖÜäöüß-])('+Object.keys(ABBR).sort((a,b)=>b.length-a.length).join('|')+')(?![\\wÄÖÜäöüß])','g');
/* esc() + erste Vorkommen je Antwort auszeichnen; seen verhindert Wiederholungen */
function escAbbr(text, seen){
  return esc(text).replace(ABBR_RE, m=>{ if(seen.has(m)) return m; seen.add(m); return `<abbr data-abbr="${m}" tabindex="0" role="button" aria-label="${m}: ${esc(ABBR[m])}">${m}</abbr>`; });
}
/* Langform per Tipp, Klick oder Enter (title-Tooltips erscheinen weder auf dem iPad noch per Tastatur).
   Bewusst kein Sheet: das würde eine laufende Simulation pausieren. */
function closeAbbrPop(){ const p=document.querySelector('.abbr-pop'); if(p){ p.remove(); return true; } return false; }
function showAbbrPop(el){
  const had=document.querySelector('.abbr-pop'), same=had && had.dataset.for===el.dataset.abbr; closeAbbrPop(); if(same) return;
  const k=el.dataset.abbr, p=h(`<div class="abbr-pop" role="note" data-for="${esc(k)}"><b>${esc(k)}</b>${esc(ABBR[k]||APP_HELP[k]||'')}</div>`);
  document.body.appendChild(p);
  /* Der ?-Knopf trägt nur die Frage als Namen: Erklärung für Screenreader ansagen (Abkürzungen haben sie schon im aria-label) */
  if(el.classList.contains('help-tip') && APP_HELP[k]){ const lr=document.getElementById('toastRegion'); if(lr) lr.textContent=k+': '+APP_HELP[k]; }
  const r=el.getBoundingClientRect(), w=p.offsetWidth, x=Math.max(16, Math.min(window.innerWidth-w-16, r.left+r.width/2-w/2));
  p.style.left=(x+window.scrollX)+'px'; p.style.top=(r.bottom+window.scrollY+6)+'px';
}
document.addEventListener('click',e=>{ const a=e.target.closest && e.target.closest('abbr[data-abbr],.help-tip'); if(a){ e.preventDefault(); e.stopPropagation(); showAbbrPop(a); } else closeAbbrPop(); },true);
document.addEventListener('keydown',e=>{
  const a=e.target.closest && e.target.closest('abbr[data-abbr]');
  if(a && (e.key==='Enter'||e.key===' ')){ e.preventDefault(); e.stopPropagation(); showAbbrPop(a); }
  else if(e.key==='Escape' && closeAbbrPop()) e.stopPropagation();
},true);
window.addEventListener('scroll',()=>closeAbbrPop(),{passive:true});
function openGlossary(){
  const keys=Object.keys(ABBR).sort((a,b)=>deCompare(a,b));
  const body=h(`<div class="gl">
    <div class="gl-tools"><p class="fine">Die wichtigsten Abkürzungen aus den Antworten. In den Antworten sind sie beim ersten Vorkommen gepunktet unterstrichen.</p>
      <div class="gl-search"><label class="sr-only" for="glQ">Abkürzungen durchsuchen</label>${ico('search')}<input type="search" id="glQ" placeholder="Abkürzung oder Begriff suchen" autocomplete="off" spellcheck="false"></div>
      <p class="fine gl-count" id="glCount" role="status" aria-live="polite"></p></div>
    <dl class="glossary">${keys.map(k=>`<div data-q="${esc((k+' '+ABBR[k]).toLowerCase())}"><dt>${k}</dt><dd>${esc(ABBR[k])}</dd></div>`).join('')}</dl>
    <p class="fine gl-empty" hidden>Keine Abkürzung gefunden.</p></div>`);
  const q=$('#glQ',body), rows=[...body.querySelectorAll('.glossary > div')], cnt=$('#glCount',body), empty=$('.gl-empty',body);
  const filter=()=>{ const v=q.value.trim().toLowerCase(); let n=0;
    rows.forEach(r=>{ const hit=!v || r.dataset.q.includes(v); r.hidden=!hit; if(hit) n++; });
    empty.hidden=n>0; cnt.textContent = v ? `${n} von ${rows.length} Abkürzungen` : `${rows.length} Abkürzungen`; };
  q.addEventListener('input',filter); filter();
  openSheet('Abkürzungen', body, {size:'l', cls:'dlg-glossary'});
}
/* Begriffstitel; englische Titel für Screenreader auszeichnen (A11Y-005) */
function termHTML(t){ return t.en ? `<span lang="en">${esc(t.t)}</span>` : esc(t.t); }
