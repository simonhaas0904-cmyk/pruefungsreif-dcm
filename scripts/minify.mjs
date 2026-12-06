// Bewusst vorsichtige Verkleinerung für scripts/build.mjs (keine Abhängigkeiten).
// Entfernt nur, was sicher bedeutungslos ist; im Zweifel bleibt die Quelle unverändert.
//   minifyJs:      Kommentare, Einrückung, Leerraum am Zeilenende, Leerzeilen. Zeilenumbrüche bleiben
//                  (automatische Semikolons ändern sich nicht); Strings, Template-Literale und Regex bleiben Zeichen für Zeichen.
//   minifyContent: Inhaltsdateien der Form `TERMS.push(...[ JSON ]);` kompakt als JSON neu schreiben.
//   minifyCss:     Kommentare raus, Leerraum zusammenfassen, Leerzeichen an { } ; , weg. Strings bleiben unverändert.
//   usedFontFaces: @font-face-Regeln entfernen, deren unicode-range kein Zeichen des Textes abdeckt.
import vm from 'node:vm';

const KEYWORDS_BEFORE_EXPR = new Set(['return', 'typeof', 'instanceof', 'in', 'of', 'new', 'delete', 'void', 'throw', 'case', 'do', 'else', 'yield', 'await']);
const isIdent = c => /[\w$\u0080-￿]/.test(c);

/** Gibt die verkleinerte Quelle zurück oder wirft, wenn etwas nicht eindeutig erkannt wird. */
function stripJs(src) {
  let out = '', i = 0, pending = '', lineStart = true;   // pending: Leerraum mitten in der Zeile, bleibt unverändert
  let prevKind = 'start', prevWord = '';           // für Regex-oder-Division
  const tpl = [];                                    // Klammertiefe je offener ${ … }
  let depth = 0;
  const n = src.length;
  const emit = (s, kind, word = '') => {
    if (!lineStart) out += pending;
    pending = ''; lineStart = false; out += s; prevKind = kind; prevWord = word;
  };
  const newline = () => { pending = ''; if (!lineStart) { out += '\n'; lineStart = true; } };
  // Template-Literal ab src[i] === '`' oder nach '}' einer Ersetzung; kopiert bis '`' oder '${'
  const templateChunk = () => {
    let s = '';
    while (i < n) {
      const c = src[i];
      if (c === '\\') { s += c + src[i + 1]; i += 2; continue; }
      if (c === '`') { s += c; i++; return { s, closed: true }; }
      if (c === '$' && src[i + 1] === '{') { s += '${'; i += 2; return { s, closed: false }; }
      s += c; i++;
    }
    throw new Error('Template-Literal nicht geschlossen');
  };
  while (i < n) {
    const c = src[i], d = src[i + 1];
    if (c === '\n') { newline(); i++; continue; }
    if (c === ' ' || c === '\t' || c === '\r' || c === '\f' || c === '\v' || c === ' ' || c === '﻿') { pending += c; i++; continue; }
    if (c === '/' && d === '/') { while (i < n && src[i] !== '\n') i++; continue; }
    if (c === '/' && d === '*') {
      const end = src.indexOf('*/', i + 2); if (end < 0) throw new Error('Kommentar nicht geschlossen');
      if (src.slice(i, end).includes('\n')) newline(); else pending += ' ';
      i = end + 2; continue;
    }
    if (c === '"' || c === "'") {
      let j = i + 1;
      while (j < n && src[j] !== c) { if (src[j] === '\\') j++; else if (src[j] === '\n') throw new Error('Zeilenumbruch im String'); j++; }
      if (j >= n) throw new Error('String nicht geschlossen');
      emit(src.slice(i, j + 1), 'str'); i = j + 1; continue;
    }
    if (c === '`') {
      i++; const t = templateChunk(); emit('`' + t.s, t.closed ? 'str' : 'punct');
      if (!t.closed) { tpl.push(depth); }
      continue;
    }
    if (c === '}' && tpl.length && tpl[tpl.length - 1] === depth) {
      tpl.pop(); i++; const t = templateChunk(); emit('}' + t.s, t.closed ? 'str' : 'punct');
      if (!t.closed) tpl.push(depth);
      continue;
    }
    if (c === '/') {
      const regexOk = prevKind === 'start' || (prevKind === 'punct' && !/[)\]]/.test(prevWord)) || (prevKind === 'word' && KEYWORDS_BEFORE_EXPR.has(prevWord));
      if (regexOk) {
        let j = i + 1, cls = false;
        while (j < n) {
          const r = src[j];
          if (r === '\n') throw new Error('Zeilenumbruch im Regex');
          if (r === '\\') { j += 2; continue; }
          if (r === '[') cls = true; else if (r === ']') cls = false; else if (r === '/' && !cls) break;
          j++;
        }
        j++; while (j < n && /[a-z]/i.test(src[j])) j++;
        emit(src.slice(i, j), 'str'); i = j; continue;
      }
      emit('/', 'punct', '/'); i++; continue;
    }
    if (isIdent(c)) {
      let j = i; while (j < n && isIdent(src[j])) j++;
      const w = src.slice(i, j);
      // Zahlen mit Exponent/Punkt (1e-3, .5) werden hier nur bis zum Nicht-Wortzeichen gelesen – unkritisch, nichts wird verändert
      emit(w, /^\d/.test(w) ? 'num' : 'word', w); i = j; continue;
    }
    if (c === '{') depth++;
    if (c === '}') depth--;
    emit(c, 'punct', c); i++;
  }
  if (tpl.length || depth !== 0) throw new Error('Klammern nicht ausgeglichen');
  return out.endsWith('\n') ? out : out + '\n';
}

/** JS verkleinern; bei jedem Zweifel (Erkennungsfehler, Syntaxfehler danach) Original zurückgeben. */
export function minifyJs(src, name = 'Skript') {
  let min;
  try { min = stripJs(src); new vm.Script(min, { filename: name }); }
  catch (e) { console.warn(`  Hinweis: ${name} unverkleinert übernommen (${e.message})`); return src; }
  return min;
}

/** Inhaltsdatei `/* … *\/ TERMS.push(...[ … ]);` → kompaktes JSON. Andere Formen: wie minifyJs. */
export function minifyContent(src, name) {
  const m = /^\s*(?:\/\*[^]*?\*\/\s*)?TERMS\.push\(\.\.\.(\[[^]*\])\);\s*$/.exec(src);
  if (m) {
    try { return `TERMS.push(...${JSON.stringify(JSON.parse(m[1]))});\n`; } catch { /* kein reines JSON → allgemeiner Weg */ }
  }
  return minifyJs(src, name);
}

/** CSS verkleinern (Strings bleiben unverändert). */
export function minifyCss(css) {
  let out = '', i = 0; const n = css.length;
  while (i < n) {
    const c = css[i];
    if (c === '/' && css[i + 1] === '*') { const e = css.indexOf('*/', i + 2); if (e < 0) throw new Error('CSS-Kommentar nicht geschlossen'); out += ' '; i = e + 2; continue; }
    if (c === '"' || c === "'") {
      let j = i + 1; while (j < n && css[j] !== c) { if (css[j] === '\\') j++; j++; }
      out += '\u0000' + css.slice(i, j + 1) + '\u0001'; i = j + 1; continue;   // Strings markieren, damit die Regeln unten sie nicht anfassen
    }
    out += /\s/.test(c) ? ' ' : c; i++;
  }
  const strings = [];
  out = out.replace(/\u0000([^]*?)\u0001/g, (_, s) => `\u0000${strings.push(s) - 1}\u0001`)
    .replace(/ {2,}/g, ' ')
    .replace(/(:?)( ?)([{};,]) ?/g, (_, colon, sp, ch) => colon + (colon ? sp : '') + ch)   // „--x: ;“ (leerer Wert) behält sein Leerzeichen
    .replace(/:\s(?![;}!])/g, ':')
    .replace(/;}/g, '}')
    .trim()
    .replace(/\u0000(\d+)\u0001/g, (_, k) => strings[k]);
  return out + '\n';
}

/** @font-face-Regeln mit unicode-range weglassen, wenn kein Zeichen aus `text` hineinfällt. */
export function usedFontFaces(css, text) {
  const cps = new Set(); for (const ch of text) cps.add(ch.codePointAt(0));
  return css.replace(/@font-face\s*\{[^}]*\}\s*/g, rule => {
    const ur = /unicode-range:([^;}]+)/.exec(rule); if (!ur) return rule;
    const ranges = ur[1].split(',').map(s => s.trim().replace(/^U\+/i, '')).map(s => {
      if (s.includes('?')) return [parseInt(s.replace(/\?/g, '0'), 16), parseInt(s.replace(/\?/g, 'F'), 16)];
      const [a, b] = s.split('-'); return [parseInt(a, 16), parseInt(b || a, 16)];
    });
    for (const cp of cps) if (ranges.some(([a, b]) => cp >= a && cp <= b)) return rule;
    return '';
  });
}
