// Prüft alle Karten in src/content/terms/: Pflichtfelder, eindeutige IDs, gültige Kategorien,
// Verweise in r (verwandte Begriffe) auf existierende Titel, Format der Prüfungsfassung p, Abgrenzungen, Fallaufgaben;
// dazu Schreib-Hinweise (doppelte Leerzeichen, unpaarige Klammern, tote Kartenverweise …), die den Build nie brechen.
// Aufruf: node scripts/check-content.mjs   – Exit-Code 1 bei Fehlern.
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(ROOT, 'src/content/terms');
const ctx = vm.createContext({});
vm.runInContext(readFileSync(join(dir, '_init.js'), 'utf8') + ';globalThis.TERMS=TERMS;', ctx);
const files = readdirSync(dir).filter(f => f.endsWith('.js') && f !== '_init.js');
const fileOf = {};
for (const f of files) {
  const before = ctx.TERMS.length;
  vm.runInContext(readFileSync(join(dir, f), 'utf8'), ctx);
  ctx.TERMS.slice(before).forEach(t => { fileOf[t.id] = f; });
}

const cfg = readFileSync(join(ROOT, 'src/js/core/config.js'), 'utf8');
/* L1: redaktionelle Abgrenzungs-Paare (src/content/contrasts.js) */
const contrastErrors = [];
{
  const cx = vm.runInContext(readFileSync(join(ROOT, 'src/content/contrasts.js'), 'utf8') + ';CONTRASTS', ctx);
  const known = new Set(ctx.TERMS.map(t => t.id)), seenPairs = new Set();
  cx.forEach((c, i) => {
    const at = `contrasts.js › ${i + 1} (${c.a} | ${c.b})`;
    if (!known.has(c.a) || !known.has(c.b)) contrastErrors.push(`${at}: unbekannte Karten-ID`);
    if (c.a === c.b) contrastErrors.push(`${at}: zweimal dieselbe Karte`);
    const key = [c.a, c.b].sort().join('|'); if (seenPairs.has(key)) contrastErrors.push(`${at}: Paar doppelt`); seenPairs.add(key);
    if (typeof c.k !== 'string' || c.k.length < 30 || c.k.length > 240) contrastErrors.push(`${at}: k (Kern-Unterschied) fehlt oder länger als 240 Zeichen`);
    if (typeof c.f !== 'string' || c.f.length < 20 || c.f.length > 200) contrastErrors.push(`${at}: f (Denkfehler) fehlt oder länger als 200 Zeichen`);
    if (!Array.isArray(c.m) || c.m.length < 2 || c.m.length > 3) contrastErrors.push(`${at}: m braucht 2–3 Merkmale`);
    else c.m.forEach((r, j) => { if (!Array.isArray(r) || r.length !== 3 || r.some(x => typeof x !== 'string' || !x.trim())) contrastErrors.push(`${at}: m[${j}] braucht [Kriterium, a, b]`); else if (r.some(x => x.length > 110)) contrastErrors.push(`${at}: m[${j}] Zelle länger als 110 Zeichen`); });
  });
  globalThis.__cxCount = cx.length;
}
const cats = JSON.parse(cfg.match(/const CAT_ORDER = (\[[^\]]*\])/)[1]);
const errors = [], warnings = [];
const ids = new Set(), titles = new Set(ctx.TERMS.map(t => t.t));

for (const t of ctx.TERMS) {
  const at = `${fileOf[t.id]} › ${t.id || '(ohne id)'}`;
  for (const k of ['id', 't', 'c', 'd']) if (!t[k]) errors.push(`${at}: Feld „${k}“ fehlt`);
  if (ids.has(t.id)) errors.push(`${at}: id doppelt`);
  ids.add(t.id);
  if (!cats.includes(t.c)) errors.push(`${at}: unbekannte Kategorie „${t.c}“`);
  if (`${t.c}.js` !== fileOf[t.id]) warnings.push(`${at}: Kategorie „${t.c}“ liegt in falscher Datei`);
  (t.r || []).forEach(r => { if (!titles.has(r)) warnings.push(`${at}: verwandter Begriff „${r}“ existiert nicht`); });
  if (!t.x) warnings.push(`${at}: kein Praxisbeispiel (x)`);
  if (!t.n || t.n.length < 2) warnings.push(`${at}: weniger als 2 Nachfragen (n)`);
  checkExam(t, at);
  /* Kernpunkte kp: 3–5 kurze Kernaussagen, nach dem Aufdecken zum Abhaken (Bewertungsvorschlag) */
  if (t.kp != null) {
    if (!Array.isArray(t.kp) || t.kp.length < 3 || t.kp.length > 5) errors.push(`${at}: kp braucht 3–5 Einträge`);
    else t.kp.forEach((k, i) => { if (typeof k !== 'string' || !k.trim()) errors.push(`${at}: kp[${i}] leer`); else if (k.length > 70) warnings.push(`${at}: kp[${i}] länger als 70 Zeichen`); });
  } else if (t.f) warnings.push(`${at}: Kernthema ohne Kernpunkte (kp)`);
}

/* Prüfungsfassung p: {a: Kurzantwort, n: [[Frage, Antwort, [[Vertiefung, Antwort]]?], …]} – kurz, weil in Sekunden lesbar */
function checkExam(t, at) {
  const p = t.p;
  if (!p) { warnings.push(`${at}: keine Prüfungsfassung (p)`); return; }
  const str = (x, max, what) => { if (typeof x !== 'string' || !x.trim()) errors.push(`${at}: p – ${what} fehlt`); else if (x.length > max) warnings.push(`${at}: p – ${what} länger als ${max} Zeichen`); };
  str(p.a, 200, 'Kurzantwort');
  if (!Array.isArray(p.n) || p.n.length < 2) { errors.push(`${at}: p – mindestens 2 Nachfragen nötig`); return; }
  for (const f of p.n) {
    if (!Array.isArray(f) || f.length < 2 || f.length > 3) { errors.push(`${at}: p – Nachfrage muss [Frage, Antwort, Vertiefung?] sein`); continue; }
    str(f[0], 90, 'Nachfrage'); str(f[1], 170, `Antwort zu „${f[0]}“`);
    if (f[2] !== undefined) {
      if (!Array.isArray(f[2]) || f[2].length !== 1 || !Array.isArray(f[2][0]) || f[2][0].length !== 2) { errors.push(`${at}: p – Vertiefung muss [[Frage, Antwort]] sein`); continue; }
      str(f[2][0][0], 90, 'Vertiefung'); str(f[2][0][1], 170, `Antwort zu „${f[2][0][0]}“`);
    }
  }
}

/* Go-Live G3 (Frischecheck): „aktuell/derzeit“ zusammen mit einer Jahreszahl, die mindestens ein Jahr zurückliegt → Warnung.
   Und: Format von chk prüfen, Karten mit Prüfhinweis w zählen. Warnungen, keine Fehler. */
const YEAR = new Date().getFullYear(), fresh = [];
const NOW_RX = /\b(aktuell|derzeit|zurzeit|momentan|gegenwärtig)\b/i;
const textsOf = t => [t.t, t.k, t.d, t.tip, ...(t.kp||[]), ...(t.n||[]).flat(), ...(t.p ? [t.p.a, ...(t.p.n||[]).flatMap(q => [q[0], q[1], ...(q[2] ? q[2][0] : [])])] : [])].filter(x => typeof x === 'string');
for (const t of ctx.TERMS) {
  const at = `${fileOf[t.id]} › ${t.id}`;
  if (t.chk != null && !/^20\d\d-(0[1-9]|1[0-2])$/.test(t.chk)) errors.push(`${at}: chk muss 'JJJJ-MM' sein`);
  for (const s of textsOf(t).flatMap(x => x.split(/(?<=[.!?;])\s+/))) {
    if (!NOW_RX.test(s)) continue;
    const old = (s.match(/\b20\d\d\b/g) || []).map(Number).filter(y => y <= YEAR - 1 && !/\b(seit|ab|nach|vor|bis)\s+(\d{2}\.\d{2}\.|\w+\s)?20\d\d/i.test(s));
    if (old.length) fresh.push(`${at}: „aktuell“ mit Jahreszahl ${old.join('/')} – Stand prüfen: ${s.slice(0, 110)}`);
  }
}
fresh.forEach(f => console.log('Frische:', f));
const wCount = ctx.TERMS.filter(t => t.w).length, chkCount = ctx.TERMS.filter(t => t.chk).length;
console.log(`Frischecheck: ${wCount} Karten mit Prüfhinweis w · ${chkCount} Karten mit Prüfdatum chk · ${fresh.length} Frische-Warnungen (Liste: node scripts/frischecheck.mjs --md)`);
warnings.forEach(w => console.log('Hinweis:', w));
errors.push(...contrastErrors);
/* L2: Fallaufgaben (src/content/cases.js) */
{
  const cs = vm.runInContext(readFileSync(join(ROOT, 'src/content/cases.js'), 'utf8') + ';CASES', ctx);
  const known = new Set(ctx.TERMS.map(t => t.id)), caseIds = new Set();
  cs.forEach((c, i) => {
    const at = `cases.js › ${c.id || i + 1}`;
    if (!c.id || caseIds.has(c.id)) errors.push(`${at}: id fehlt oder doppelt`); caseIds.add(c.id);
    if (!c.t || typeof c.s !== 'string' || c.s.length < 80 || c.s.length > 450) errors.push(`${at}: Titel oder Ausgangslage s (80–450 Zeichen) fehlt`);
    if (!Array.isArray(c.q) || c.q.length < 3 || c.q.length > 4) errors.push(`${at}: q braucht 3–4 Fragen`);
    else c.q.forEach((q, j) => {
      if (!Array.isArray(q) || q.length !== 3 || typeof q[0] !== 'string' || !q[0].endsWith('?') || q[0].length > 110) errors.push(`${at} › Frage ${j + 1}: [Frage mit „?“ (max. 110), Lösung, [IDs]] nötig`);
      else {
        if (typeof q[1] !== 'string' || q[1].length < 40 || q[1].length > 320) errors.push(`${at} › Frage ${j + 1}: Musterlösung 40–320 Zeichen`);
        if (!Array.isArray(q[2]) || !q[2].length) errors.push(`${at} › Frage ${j + 1}: verweist auf keine Karte`);
        else q[2].forEach(id => { if (!known.has(id)) errors.push(`${at} › Frage ${j + 1}: unbekannte Karten-ID „${id}“`); });
      }
    });
  });
  console.log(`Fallaufgaben: ${cs.length} Fälle mit ${cs.reduce((a, c) => a + (c.q || []).length, 0)} Fragen`);
}
console.log(`Abgrenzen: ${globalThis.__cxCount} Paare mit Unterschied-Antwort`);

/* Schreib-Hinweise (nur Hinweise, brechen nichts): Tippspuren, die beim Lesen auf dem iPad stören.
   Doppelte Leerzeichen, Leerraum am Rand, Leerzeichen vor Satzzeichen, unpaarige Klammern/Anführungszeichen,
   Platzhalter, Verweise „Karte „…““ auf Titel, die es nicht gibt, sehr lange Kurzantworten, doppelte Titel/Verweise. */
const style = [];
{
  const cx = vm.runInContext('CONTRASTS', ctx), cs = vm.runInContext('CASES', ctx);
  const allTitles = new Set(ctx.TERMS.map(t => t.t));
  const fieldsOf = t => {
    const out = []; const add = (k, s) => { if (typeof s === 'string') out.push([k, s]); };
    ['t', 'k', 'd', 'x', 'tip', 'w'].forEach(k => add(k, t[k]));
    (t.kp || []).forEach((s, i) => add(`kp[${i}]`, s));
    (t.n || []).forEach((q, i) => { add(`n[${i}]`, q[0]); add(`n[${i}] Antwort`, q[1]); });
    if (t.p) { add('p.a', t.p.a); (t.p.n || []).forEach((q, i) => { add(`p.n[${i}]`, q[0]); add(`p.n[${i}] Antwort`, q[1]); if (Array.isArray(q[2]?.[0])) { add(`p.n[${i}] Vertiefung`, q[2][0][0]); add(`p.n[${i}] Vertiefung Antwort`, q[2][0][1]); } }); }
    return out;
  };
  const texts = [
    ...ctx.TERMS.flatMap(t => fieldsOf(t).map(([k, s]) => [`${fileOf[t.id]} › ${t.id} › ${k}`, s])),
    ...cx.flatMap((c, i) => [['k', c.k], ['f', c.f], ...(c.m || []).flat().map((s, j) => [`m${j}`, s])].map(([k, s]) => [`contrasts.js › ${i + 1} › ${k}`, s])),
    ...cs.flatMap(c => [['s', c.s], ...(c.q || []).flatMap((q, j) => [[`q${j + 1}`, q[0]], [`q${j + 1} Lösung`, q[1]]])].map(([k, s]) => [`cases.js › ${c.id} › ${k}`, s])),
  ].filter(([, s]) => typeof s === 'string');
  const pairs = [['(', ')'], ['[', ']'], ['„', '“']];
  /* Klammern der Reihe nach zählen; „1)“ oder „a)“ ohne offene Klammer ist ein Aufzählungszeichen, kein Fehler */
  const unbalanced = (s, a, b) => {
    let depth = 0;
    for (let i = 0; i < s.length; i++) {
      if (s[i] === a) depth++;
      else if (s[i] === b) { if (depth) depth--; else if (!(a === '(' && /(^|\s)(\d{1,2}|[a-z])$/.test(s.slice(Math.max(0, i - 3), i)))) return true; }
    }
    return depth > 0;
  };
  for (const [at, s] of texts) {
    const short = s.length > 60 ? s.slice(0, 57) + '…' : s;
    if (/ {2,}/.test(s)) style.push(`${at}: doppeltes Leerzeichen – ${short}`);
    if (s !== s.trim()) style.push(`${at}: Leerraum am Anfang/Ende`);
    if (/\S [,.;:!?](?![\d.])/.test(s.replace(/ \.\.\./g, '').replace(/(\d) : (\d)/g, '$1:$2'))) style.push(`${at}: Leerzeichen vor Satzzeichen – ${short}`);
    for (const [a, b] of pairs) if (unbalanced(s, a, b)) style.push(`${at}: ${a}…${b} unpaarig – ${short}`);
    if ((s.split('"').length - 1) % 2) style.push(`${at}: ungerade Zahl gerader Anführungszeichen "`);
    if (/\b(TODO|FIXME|XXX)\b|\?\?|lorem ipsum/i.test(s)) style.push(`${at}: Platzhalter? – ${short}`);
    for (const m of s.matchAll(/Karten?\s+„([^“]+)“/g)) if (!allTitles.has(m[1])) style.push(`${at}: Verweis auf Karte „${m[1]}“ – kein Titel heißt so`);
    if (/Antwort$/.test(at) && !/Vertiefung/.test(at) && s.length > 340) style.push(`${at}: Kurzantwort mit ${s.length} Zeichen sehr lang`);
  }
  const seenT = new Map();
  for (const t of ctx.TERMS) {
    if (seenT.has(t.t)) style.push(`${fileOf[t.id]} › ${t.id}: Titel „${t.t}“ auch bei ${seenT.get(t.t)}`); else seenT.set(t.t, t.id);
    const r = t.r || [];
    if (r.includes(t.t)) style.push(`${fileOf[t.id]} › ${t.id}: verweist in r auf sich selbst`);
    if (new Set(r).size !== r.length) style.push(`${fileOf[t.id]} › ${t.id}: verwandter Begriff doppelt in r`);
  }
}
style.forEach(s => console.log('Schreib-Hinweis:', s));
errors.forEach(e => console.log('FEHLER: ', e));
console.log(`\n${ctx.TERMS.length} Karten in ${files.length} Dateien · ${errors.length} Fehler · ${warnings.length} Hinweise · ${fresh.length} Frische-Warnungen · ${style.length} Schreib-Hinweise`);
process.exit(errors.length ? 1 : 0);
