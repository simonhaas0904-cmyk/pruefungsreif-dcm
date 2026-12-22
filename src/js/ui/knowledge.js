/* ui/knowledge.js – Ideen-Team 2 (Version 2.0), Team B „Vernetzung“
   Alles wird einmalig zur Laufzeit aus TERMS berechnet (neue Karten und r-Verknüpfungen wirken sofort):
   – KN_KEYS / KN_RE: eindeutige Titel-Schlüssel je Karte (Titel, Teile vor Klammer/Doppelpunkt, Alternativen mit „/“, Kürzel in Klammern)
   – KN_MENT[id]: Karten, deren Text diesen Begriff nennt („Wird erwähnt bei“)
   – knLinkify(): erste Nennung anderer Kartentitel im Antworttext klickbar (nur im Lernen, nicht in Üben/Simulation)
   – knSearch(): Register-Suche (Umlaute tolerant, Abkürzungen über ABBR, Rang, „Treffer in …“) */
'use strict';

/* Wörter, die zwar Teil eines Titels sind, im Fließtext aber zu allgemein wären */
const KN_STOP = new Set(['Kennzahl','Abgrenzung','Antwortgerüst','Überblick','Instrumente','Bestandteile','Kaufmannseigenschaft','Liquiditätsrechnung','Abteilungen','Marketing','Logistik']);
const KN_ACRO = /^(?=.*[A-Z].*[A-Z])[A-Za-z0-9]{3,6}$/;   /* Kürzel wie BAB, GoB, DSGVO, BetrVG */

/* Schlüssel aus einem Titel ableiten (ohne Eindeutigkeitsprüfung) */
function knKeysOf(t){
  const out = new Set([t.t]), title = t.t;
  const add = s => { s = (s||'').trim().replace(/[,;:]$/,''); if(!s || KN_STOP.has(s)) return; if(s.length>=6 || KN_ACRO.test(s)) out.add(s); };
  if(/\svs\.\s/.test(title)) return [...out];   /* „A vs. B“: Teile gehören zu eigenen Karten */
  const m = title.match(/^(.*?)\s*\(([^)]*)\)\s*(.*)$/);
  let base = m ? (m[1]+(m[3]?' '+m[3]:'')).trim() : title;
  if(m){ add(base); m[2].split(/\s*[,/]\s*/).forEach(p=>{ if(KN_ACRO.test(p) || (p.length>=8 && /^[A-ZÄÖÜ]/.test(p) && !/\s/.test(p))) add(p); }); }
  if(base.includes(':')) add(base.split(':')[0]);
  if(/ nach [A-ZÄÖÜ]/.test(base)) add(base.replace(/ nach .*$/,''));
  if(base.includes(' / ')) base.split(' / ').forEach(add);
  if(base.includes(' & ')){ const f=base.split(' & ')[0]; if(f.length>=8 && !/\s/.test(f)) add(f); }
  return [...out];
}
const KN_KEY = {};   /* Schlüssel → id (nur eindeutige) */
(function(){
  const owner = {}, clash = new Set();
  TERMS.forEach(t=>knKeysOf(t).forEach(k=>{ if(owner[k] && owner[k]!==t.id) clash.add(k); else owner[k]=t.id; }));
  Object.keys(owner).forEach(k=>{ if(!clash.has(k)) KN_KEY[k]=owner[k]; });
})();
const KN_RX_ESC = s => s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
/* Einzelwort-Schlüssel dürfen eine Beugungsendung tragen (Rückstellung → Rückstellungen), keine Wortteile */
function knPattern(keys){
  const alt = keys.sort((a,b)=>b.length-a.length).map(k=>KN_RX_ESC(k)+(/^[A-ZÄÖÜ][a-zäöüß]+$/.test(k)?'(?:en|n|s|es|e)?':''));
  return '(?<![\\wÄÖÜäöüß-])('+alt.join('|')+')(?![\\wÄÖÜäöüß-])';
}
const KN_RE_TEXT = new RegExp(knPattern(Object.keys(KN_KEY)),'g');                 /* auf Rohtext */
const KN_ESC_KEY = Object.fromEntries(Object.entries(KN_KEY).map(([k,id])=>[esc(k),id]));
const KN_RE_HTML = new RegExp('(„?)'+knPattern(Object.keys(KN_ESC_KEY)),'g');      /* auf esc()-Text; optionales öffnendes „ wird mit verlinkt */
function knKeyId(match, table){
  if(table[match]) return table[match];
  for(const suf of ['es','en','n','s','e']) if(match.endsWith(suf) && table[match.slice(0,-suf.length)]) return table[match.slice(0,-suf.length)];
  return null;
}
/* Alle Texte einer Karte (für Erwähnungen und Suche) */
function knTexts(t){
  const p=t.p||{}, pn=[]; (p.n||[]).forEach(f=>{ pn.push(f[0],f[1]); (f[2]||[]).forEach(s=>pn.push(s[0],s[1])); });
  return [t.k||'', t.d||'', t.x||'', t.tip||'', ...(t.n||[]).flat(), ...(t.kp||[]), p.a||'', ...pn].join(' \n ');
}
/* KN_MENT[id] = Set der Karten, die diesen Begriff im Text nennen */
const KN_MENT = {};
TERMS.forEach(t=>{
  const s = knTexts(t); let m; KN_RE_TEXT.lastIndex=0;
  while((m=KN_RE_TEXT.exec(s))){ const id=knKeyId(m[1],KN_KEY); if(id && id!==t.id) (KN_MENT[id] ||= new Set()).add(t.id); }
});
/* Begriffe, die die Begriffsnachbarschaft (ui/atlas.js nbMapHTML) als Knoten zeigt – gleiche Auswahl: REL, Kernthemen zuerst, alphabetisch, höchstens NB_MAX */
function knNetIds(t){
  const max = typeof NB_MAX==='number' ? NB_MAX : 8;
  return [...(REL[t.id]||[])].map(id=>BY_ID[id]).filter(Boolean)
    .sort((a,b)=>(b.f?1:0)-(a.f?1:0) || deCompare(a.t,b.t)).slice(0,max).map(o=>o.id);
}
/* „Wird erwähnt bei“ (eigene Klasse .kn-back statt .rel: 69-atlas.css blendet .rel aus, wenn das Netz alle REL-Nachbarn zeigt): eingehende r-Verweise zuerst, dann Textnennungen; ohne eigene r.
   opts.net (Lernen mit Begriffsnachbarschaft): ohne die Begriffe, die das Netz schon als Knoten zeigt – keine Doppelung */
function knBacklinks(t, opts={}){
  const own = new Set((t.r||[]).map(x=>(BY_TITLE[x]||BY_ID[x]||{}).id).filter(Boolean));
  if(opts.net) knNetIds(t).forEach(id=>own.add(id));
  const inc = TERMS.filter(o=>o.id!==t.id && (o.r||[]).some(x=>(BY_TITLE[x]||BY_ID[x]||{}).id===t.id)).map(o=>o.id);
  const ment = [...(KN_MENT[t.id]||[])];
  const seen = new Set([t.id, ...own]), out = [];
  [...inc, ...ment.sort((a,b)=>(BY_ID[b].f||0)-(BY_ID[a].f||0))].forEach(id=>{ if(!seen.has(id)){ seen.add(id); out.push(id); } });
  return out;
}
const KN_BACK_MAX = 6;
function knBacklinksHTML(t, opts={}){
  const ids = knBacklinks(t, opts); if(!ids.length) return '';
  const btn = id => `<button type="button" class="kn-back" data-goto="${id}">${termHTML(BY_ID[id])}</button>`;
  const more = ids.slice(KN_BACK_MAX);
  return `<div class="kn-backs"><span class="kn-backs-lbl" id="knb-${t.id}">Wird erwähnt bei</span><div class="place-row" role="group" aria-labelledby="knb-${t.id}">
    ${ids.slice(0,KN_BACK_MAX).map(btn).join('')}
    ${more.length?`<details class="kn-more"><summary class="kn-back">+${more.length} weitere</summary><div class="place-row">${more.map(btn).join('')}</div></details>`:''}
  </div></div>`;
}
/* Kartentitel im (bereits escapten, ggf. mit <abbr> versehenen) Text klickbar machen.
   ctx = {self:id, seen:Set} – nur die erste Nennung je Antwort, nie die eigene Karte, nie innerhalb von <abbr>/<button>. */
function knLinkify(html, ctx){
  if(!ctx) return html;
  return html.split(/(<abbr[\s\S]*?<\/abbr>|<button[\s\S]*?<\/button>|<[^>]+>)/).map((seg,i)=>{
    if(i%2) return seg;
    return seg.replace(KN_RE_HTML, (m, q, key)=>{
      const id = knKeyId(key, KN_ESC_KEY);
      if(!id || id===ctx.self || ctx.seen.has(id)) return m;
      ctx.seen.add(id);
      /* Ein öffnendes „ steht im Knopf: Zeilenumbruch fällt nie zwischen „ und Verweis (ein Knopf selbst ist atomar) */
      return `<button type="button" class="kn-link" data-goto="${id}" aria-label="${esc(BY_ID[id].t)} im Lernen öffnen">${m}</button>`;
    });
  }).join('');
}
document.addEventListener('click',e=>{
  const b=e.target.closest && e.target.closest('.kn-link[data-goto],.kn-back[data-goto]'); if(!b) return;
  e.preventDefault(); closeSheet(); go('lernen',{focusId:b.dataset.goto, focus:false});
});

/* ================= REGISTER-SUCHE ================= */
/* Normalisieren mit Positionszuordnung: klein, Umlaute auf den Grundbuchstaben (ä→a, ö→o, ü→u), ß→ss,
   dazu ae/oe/ue → a/o/u (beide Seiten gleich gefaltet: „Überweisung“, „Ueberweisung“ und „Uberweisung“ ergeben „uberweisung“),
   Bindestriche/Klammern/Schrägstriche → Leerzeichen */
const KN_FOLD = {'ä':'a','ö':'o','ü':'u','ß':'ss','é':'e','è':'e','á':'a','à':'a','ç':'c','ş':'s','ı':'i'};
function knFold(s){
  let out='', map=[]; const src=String(s||'').toLowerCase();
  for(let i=0;i<src.length;i++){
    let c=src[i];
    if(c==='e' && i>0 && /[aou]/.test(src[i-1])) continue;   /* ue → u (Umschreibung des Umlauts) */
    c = KN_FOLD[c] || (/[-–—()\[\]\/„“"'’,;:!?·•]|\s/.test(c) ? ' ' : c);
    if(c===' ' && (out.endsWith(' ') || !out)) continue;
    for(const ch of c){ out+=ch; map.push(i); }
  }
  return {s:out, map};
}
const knNorm = s => knFold(s).s.trim();
/* Abkürzungen: Kürzel ↔ Langform (Langform ohne Klammerzusatz und Klammerinhalt einzeln) */
const KN_ABBR = (function(){
  const fw={}, rv=[];
  Object.entries(typeof ABBR==='object'?ABBR:{}).forEach(([k,v])=>{
    const nk=knNorm(k), m=v.match(/^(.*?)\s*\((.*)\)\s*$/), forms=(m?[m[1],m[2]]:[v]).map(knNorm).filter(x=>x.length>=4);
    fw[nk]=forms; forms.forEach(f=>rv.push([f,nk]));
  });
  return {fw, rv};
})();
/* Suchfelder in Rangfolge (Titel → Kernpunkte/Kernaussage → Rest) */
function knFields(t){
  const p=t.p||{}, pn=[]; (p.n||[]).forEach(f=>{ pn.push(f[0]+' '+f[1]); (f[2]||[]).forEach(s=>pn.push(s[0]+' '+s[1])); });
  const kern = kernOf(t);
  return [
    ['title', t.t, 0],
    ['kern', kern.k, 2], ['kp', (t.kp||[]).join(' · '), 2],
    ['d', kern.rest, 3], ['x', t.x||'', 3], ['n', (t.n||[]).map(n=>n.join(' ')).join(' · '), 3], ['tip', t.tip||'', 3],
    ['pa', p.a||'', 3], ['pn', pn.join(' · '), 3]
  ];
}
const KN_FIELD_LBL = {kern:'Kernaussage', kp:'Kernpunkten', d:'Erklärung', x:'Beispiel', n:'Nachfrage', tip:'Prüfungstipp', pa:'Prüfungsfassung', pn:'Prüfungsfassung (Nachfrage)'};
const KN_FIELD_CACHE = {};
function knFieldsCached(t){
  const c = KN_FIELD_CACHE[t.id];
  if(c && c.src===t) return c.f;
  const f = knFields(t).map(([k,raw,rank])=>{ const n=knFold(raw); return {k, raw, rank, n, sq:knSquashed(n)}; });
  KN_FIELD_CACHE[t.id] = {src:t, f}; return f;
}
/* Kürzel aus Kartentiteln („Betriebsabrechnungsbogen (BAB)“ → bab), gefaltet */
const KN_ACRO_SET = new Set(TERMS.flatMap(t=>knKeysOf(t)).filter(k=>KN_ACRO.test(k)).map(k=>knNorm(k)));
/* Suchanfrage vorbereiten (ohne Schreibweisen-Ausweichsuche): Wörter + Alternativen (Kürzel ↔ Langform) */
function knQueryPlain(q){
  const nq = knNorm(q); if(!nq) return null;
  const words = nq.split(' ').filter(Boolean).map(w=>{
    const alts = [w];
    (KN_ABBR.fw[w]||[]).forEach(f=>alts.push(f));
    return alts;
  });
  /* ganze Anfrage als Langform einer Abkürzung („gewinn und verlustrechnung“ → guv) */
  const whole = nq.length>=6 ? KN_ABBR.rv.filter(([f])=>f===nq || (f.startsWith(nq) && nq.includes(' '))).map(([,k])=>k) : [];
  /* Anfrage ist Schlusswort einer Langform („kapitalkosten“ → „gewichtete kapitalkosten“ → wacc): nur Bonus in der Rangfolge */
  const near = nq.length>=8 && !nq.includes(' ') ? KN_ABBR.rv.filter(([f])=>f.endsWith(' '+nq)).map(([,k])=>k) : [];
  /* bekannte Kürzel („bab“, „guv“) nur als ganzes Wort – sonst trifft „bab“ auch „Babyboomer“ */
  const exact = new Set(nq.split(' ').filter(w=>KN_ABBR.fw[w] || KN_ACRO_SET.has(w)));
  return {nq, words, whole, near, exact};
}
/* Schreibweisen-Ausweichsuche: greift NUR, wenn die normale Suche für keine einzige Karte etwas findet.
   Stufe 1: Alltagswort durch Fachwort ersetzen (Schlüssel und Werte mit knNorm gefaltet), Stufe 2: Anfrage ohne Leerzeichen vergleichen */
const KN_SYN = Object.fromEntries(Object.entries({
  'breakeven':'break even', 'break even point':'break even', 'ecommerce':'e commerce', 'marketingmix':'marketing mix',
  'mehrwertsteuer':'umsatzsteuer', 'mwst':'umsatzsteuer', 'rückgaberecht':'widerrufsrecht', 'kundenwert':'customer lifetime value',
  'mitarbeitermotivation':'motivationstheorien', '5 forces':'five forces', 'click and collect':'click & collect'
}).map(([k,v])=>[knNorm(k), knNorm(v)]));
const KN_ANY = Q => TERMS.some(t=>knMatchPlain(t, Q));
function knQuery(q){
  const Q = knQueryPlain(q);
  if(!Q || KN_ANY(Q)) return Q;
  const S = KN_SYN[Q.nq] ? knQueryPlain(KN_SYN[Q.nq]) : null;
  if(S && KN_ANY(S)) return S;
  const sq = Q.nq.replace(/ /g,'');
  return sq.length>=6 ? {...Q, sq} : Q;
}
/* Ganzes Wort (mit Beugungsendung) – Position oder -1 */
const KN_W_RE = {};
function knAtWord(hay, a){
  const re = KN_W_RE[a] ||= new RegExp('(?:^| )('+KN_RX_ESC(a)+')(?:en|n|s|es|e)?(?= |$)');
  const m = re.exec(hay); return m ? m.index + (m[0].length - m[0].trimStart().length) : -1;
}
/* Kurze Suchwörter (unter 4 Zeichen, z. B. „kp“, „7p“) nur am Wortanfang – sonst trifft „kp“ jedes „Stückprämie“ */
const knAt = (hay, a, Q) => { if(Q && Q.exact.has(a)) return knAtWord(hay, a); if(a.length>=4) return hay.indexOf(a); const i=(' '+hay).indexOf(' '+a); return i; };
const knHas = (hay, a, Q) => knAt(hay, a, Q) >= 0;
/* Güte eines Suchworts in einem Text: 2 = ganzes Wort, 1 = Wortanfang, 0 = Wortteil, -1 = fehlt */
function knGrade(hay, a, Q){
  if(!knHas(hay, a, Q)) return -1;
  if(knAtWord(hay, a)>=0) return 2;
  return (' '+hay).includes(' '+a) ? 1 : 0;
}
/* Treffer einer Karte: null oder {rank, field, snip} */
function knMatch(t, Q){
  if(!Q) return {rank:9};
  return Q.sq ? knSqMatch(t, Q) : knMatchPlain(t, Q);
}
function knMatchPlain(t, Q){
  const F = knFieldsCached(t), all = F.map(f=>f.n.s).join(' | ');
  const hasAll = Q.words.every(alts=>alts.some(a=>knHas(all,a,Q)));
  const inWhole = s => Q.whole.some(k=>knAtWord(s,k)>=0);
  const hasWhole = inWhole(all);
  if(!hasAll && !hasWhole) return null;
  const title = F[0].n.s, top = F.filter(f=>f.rank<=2);
  let rank;
  if(title.startsWith(Q.nq)) rank = 0;
  else if(Q.words.every(alts=>alts.some(a=>knHas(title,a,Q))) || Q.whole.some(k=>title.split(' ').includes(k))) rank = 1;
  else rank = (Q.words.every(alts=>alts.some(a=>top.some(f=>knHas(f.n.s,a,Q)))) || top.some(f=>inWhole(f.n.s))) ? 2 : 3;
  /* Güte innerhalb eines Rangs: Kürzel der Langform als ganzes Wort, verwandtes Kürzel, ganze Wörter vor Wortteilen */
  let score = (hasWhole?6:0) + (Q.near.some(k=>knAtWord(all,k)>=0)?4:0);
  Q.words.forEach(alts=>{ score += Math.max(-1, ...alts.map(a=>Math.max(...F.map(f=>knGrade(f.n.s,a,Q))))); });
  if(rank<=1) return {rank, score};
  /* „Treffer in …“: erstes Feld (in Rangfolge), das die Langform-Abkürzung oder das erste Suchwort enthält – ganze Wörter zuerst */
  const needles = Q.whole.concat(Q.words.length ? Q.words[0] : []);
  for(const whole of [true, false]){
    for(const f of F.slice(1)){
      for(const a of needles){
        const at = whole || Q.whole.includes(a) ? knAtWord(f.n.s, a) : knAt(f.n.s, a, Q); if(at<0) continue;
        return {rank, score, field:f.k, snip:knSnippet(f, at, a.length)};
      }
    }
  }
  return {rank, score};
}
/* Ausweichsuche Stufe 2: Anfrage und Feldtext ohne Leerzeichen vergleichen (Bindestriche sind nach knFold schon Leerzeichen).
   Titel → rank 1, übrige Felder → rank 3 mit „Treffer in …“; Markierung über die Positionen der Originalzeichen */
function knSquashed(n){
  const s=[], map=[]; for(let i=0;i<n.s.length;i++){ if(n.s[i]===' ') continue; s.push(n.s[i]); map.push(n.map[i]); }
  return {s:s.join(''), map};
}
function knSqMatch(t, Q){
  const F = knFieldsCached(t);
  if(F[0].sq.s.indexOf(Q.sq)>=0) return {rank:1, score:0};
  for(const f of F.slice(1)){
    const at = f.sq.s.indexOf(Q.sq);
    if(at>=0) return {rank:3, score:0, field:f.k, snip:knSnippet({raw:f.raw, n:f.sq}, at, Q.sq.length)};
  }
  return null;
}
/* Sortierung der Treffer: Rang, dann Güte (für views/learn.js und die Köder-Suche) */
const knHitCmp = (x, y) => (x.rank-y.rank) || ((y.score||0)-(x.score||0));
/* ca. 60 Zeichen um den Treffer, Treffer mit <mark> (auf dem Originaltext) */
function knSnippet(f, at, len){
  const fr=f.raw, s=f.n.map[at], e=f.n.map[Math.min(f.n.map.length-1, at+len-1)]+1;
  const a=Math.max(0, s-28), b=Math.min(fr.length, e+32);
  let pre=fr.slice(a,s), post=fr.slice(e,b);
  if(a>0) pre='…'+pre.replace(/^\S*\s/,''); if(b<fr.length) post=post.replace(/\s\S*$/,'')+'…';
  return `${esc(pre)}<mark>${esc(fr.slice(s,e))}</mark>${esc(post)}`;
}
function knHitHTML(hit){
  if(!hit || !hit.field) return '';
  return `<span class="kn-hit"><span class="kn-hit-in">Treffer in ${KN_FIELD_LBL[hit.field]}:</span> ${hit.snip}</span>`;
}
/* Kein Treffer: ähnlichste Titel (Bigramm-Ähnlichkeit) */
function knBigrams(s){ const n=' '+knNorm(s)+' ', g=new Set(); for(let i=0;i<n.length-1;i++) g.add(n.slice(i,i+2)); return g; }
function knSimilar(q, n=4){
  const a=knBigrams(q); if(a.size<3) return [];
  return TERMS.map(t=>{ const b=knBigrams(t.t); let c=0; a.forEach(x=>{ if(b.has(x)) c++; }); return [t, 2*c/(a.size+b.size)]; })
    .filter(([,s])=>s>=.4).sort((x,y)=>y[1]-x[1]).slice(0,n).map(([t])=>t);
}
