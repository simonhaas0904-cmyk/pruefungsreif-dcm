// Logik-Tests ohne Browser: lädt Inhalte und Kernmodule in eine vm (wie im Browser in einem gemeinsamen
// Gültigkeitsbereich) und prüft Lernlogik, Tagesziel, Termin-Wiederholung, Zusammenführen und Import.
// Aufruf: npm test  (bzw. node scripts/test-logic.mjs) – Exit-Code 1 bei Fehlern.
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(join(ROOT, p), 'utf8');

/* Reihenfolge wie in index.html; DOM-Module werden nur so weit geladen, wie die Logik sie braucht */
const html = read('index.html');
const scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1])
  .filter(p => p.startsWith('src/content/') || /core\/(config|store|learning|utils)\.js$|views\/(practice|exam|progress)\.js$|ui\/(glossary|answer|knowledge|contrast|cases|import-export|profile|exam-day|group|qr|speech)\.js$/.test(p));

const mem = new Map();
const noop = () => {};
const el = new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : el, apply: () => el });
const ctx = vm.createContext({
  console, SETTINGS_EXT: [], TextEncoder, TextDecoder, setTimeout: noop, clearTimeout: noop, setInterval: noop, clearInterval: noop,
  localStorage: { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) },
  sessionStorage: { getItem: () => null, setItem: noop, removeItem: noop },
  document: { addEventListener: noop, querySelector: () => null, querySelectorAll: () => [], createElement: () => el, body: el },
  window: { addEventListener: noop, claude: undefined, matchMedia: () => ({ matches: false, addEventListener: noop }), scrollTo: noop },
  navigator: {}, location: { hash: '' }, btoa: s => Buffer.from(s, 'binary').toString('base64'), atob: s => Buffer.from(s, 'base64').toString('binary'),
});
const src = scripts.map(read).join('\n;\n');
vm.runInContext(src + `
;globalThis.__ = { get S(){ return S; }, set S(v){ S = v; }, TERMS, BY_ID, CLASSICS, rate, level, effDue, examCap, EXAM_WINDOW,
  dailyPlan, dueIds, DUE_CAP, Practice, MINI_ROUND, scaffoldHTML, coreSafe, coreForecast, learnDays14, buildStudyPlanICS, backupDue, nextIntervalLabel, mergeState, defaultState, today, localISO, isFocusTerm,
  exportCode: typeof exportCode==='function'?exportCode:null, importCode: typeof importCode==='function'?importCode:null,
  knQuery, knMatch, knHitCmp };`, ctx, { filename: 'bundle.js' });
const A = ctx.__;

let fails = 0, passes = 0;
const ok = (cond, name) => { if (cond) passes++; else { fails++; console.log('✗ ' + name); } };
const fresh = () => { A.S = A.defaultState(); };
const iso = days => A.localISO(new Date(Date.now() + days * 864e5));
const d = A.today();
const core = A.TERMS.find(t => t.f), rest = A.TERMS.find(t => !t.f && t.c !== 'aktuell');

/* ---- rate(): Stufen ---- */
fresh(); A.rate(core.id, 3); ok(A.S.cards[core.id].b === 2 && A.S.cards[core.id].due === d + 3, 'neu + Gewusst → Stufe 2, in 3 Tagen');
A.S.cards[core.id].upAt = d - 1; A.rate(core.id, 3); ok(A.level(core.id) === 'sicher', 'zweimal Gewusst (an zwei Tagen) → sicher');
fresh(); A.rate(core.id, 4); ok(A.S.cards[core.id].b === 2 && A.level(core.id) === 'lernend', 'neu + Sofort sicher → nur Stufe 2 (nicht sicher)');
A.rate(core.id, 4); ok(A.S.cards[core.id].b === 2, 'am selben Tag kein zweiter Aufstieg');
A.S.cards[core.id].upAt = d - 1; A.rate(core.id, 4); ok(A.S.cards[core.id].b === 4, 'bekannt + Sofort sicher (anderer Tag) → +2 Stufen');
fresh(); A.rate(core.id, 'mark', { count: false }); A.rate(core.id, 4); A.rate(core.id, 3); ok(A.S.cards[core.id].b === 2, '„Kenne ich“ + Sofort sicher + Gewusst am selben Tag → bleibt Stufe 2');
fresh(); A.S.cards[core.id] = { b: 3, due: d, seen: 3, ok: 3, ng: 0, last: d - 7 }; A.rate(core.id, 'hold'); { const r = A.S.cards[core.id]; ok(r.b === 3 && r.due === d + 1 && r.ng === 0, 'Nachfrage nicht gewusst: Stufe bleibt, morgen wieder, keine Schwachstelle'); }
fresh(); A.rate(core.id, 'mark', { count: false }); ok(A.S.cards[core.id].b === 2 && A.S.cards[core.id].due === d + 3 && !A.S.days[d], '„Kenne ich“ → Stufe 2, in 3 Tagen, zählt nicht als Lerntag');
ok(A.S.cards[core.id].first == null, '„Kenne ich“ setzt kein first (Tagesziel unverändert)');
fresh(); A.rate(core.id, 1); ok(A.S.cards[core.id].b === 1 && A.S.cards[core.id].due === d, 'Nicht gewusst → Stufe 1, heute fällig');
ok(A.nextIntervalLabel(rest.id, 4) === 'in 3 Tagen', 'Button-Beschriftung Sofort sicher bei neuem Begriff = 3 Tage');

/* ---- Termin-Wiederholung (effDue) ---- */
fresh(); A.S.settings.examDate = iso(10);
A.S.cards[core.id] = { b: 5, due: d + 25, last: d - 5, seen: 4, ok: 4, ng: 0 };
let e = A.effDue(core.id); ok(e >= d + 10 - A.EXAM_WINDOW - 1 && e <= d + 9, `Kernthema mit Wiederholung nach der Prüfung wird vorgezogen (${e - d})`);
A.S.cards[rest.id] = { b: 5, due: d + 25, last: d - 5, seen: 4, ok: 4, ng: 0 };
ok(A.effDue(rest.id) === d + 25, 'Nicht-Kernthema bleibt unverändert');
A.S.cards[core.id] = { b: 5, due: d + 25, last: d + 10 - A.EXAM_WINDOW, seen: 4, ok: 4, ng: 0 };
ok(A.effDue(core.id) === d + 25, 'im Fenster schon wiederholt → nicht erneut vorgezogen');
A.S.cards[core.id] = { b: 2, due: d + 3, last: d, seen: 1, ok: 1, ng: 0 };
ok(A.effDue(core.id) === d + 3, 'Fälligkeit vor der Prüfung bleibt');
A.S.settings.examDate = iso(2); A.S.cards[core.id] = { b: 5, due: d + 30, last: d - 20, seen: 4, ok: 4, ng: 0 };
e = A.effDue(core.id); ok(e >= d && e <= d + 1, 'Prüfung in 2 Tagen → fällig heute oder morgen, nie in der Vergangenheit');
ok(A.dueIds().includes(core.id) === (e <= d), 'dueIds nutzt effDue');
A.S.settings.examDate = iso(0); ok(A.effDue(core.id) === d + 30, 'am Prüfungstag kein Vorziehen');
A.S.settings.examDate = ''; ok(A.effDue(core.id) === d + 30, 'ohne Termin kein Vorziehen');
fresh(); A.S.settings.examDate = iso(20);
A.S.cards[core.id] = { b: 3, due: d, last: d - 7, seen: 3, ok: 3, ng: 0 };
ok(A.nextIntervalLabel(core.id, 4) !== 'in 30 Tagen', 'Button-Beschriftung zeigt vorgezogenen Termin');

fresh(); A.S.settings.examDate = iso(2); A.rate(core.id, 'mark', { count: false });
ok(A.effDue(core.id) <= d + 1, '„Kenne ich“ 2 Tage vor der Prüfung → Abfrage noch vor der Prüfung');
/* Last im Fenster: alle Kernthemen sicher, Wiederholung nach der Prüfung → je Tag höchstens etwa die Hälfte */
fresh(); A.S.settings.examDate = iso(12);
A.CLASSICS.forEach(t => { A.S.cards[t.id] = { b: 5, due: d + 40, last: d - 3, seen: 5, ok: 5, ng: 0 }; });
const perDay = {}; A.CLASSICS.forEach(t => { const x = A.effDue(t.id); perDay[x] = (perDay[x] || 0) + 1; });
ok(Object.keys(perDay).length >= 3 && Math.max(...Object.values(perDay)) <= Math.ceil(A.CLASSICS.length * 0.5), `Fensterlast verteilt: ${JSON.stringify(Object.values(perDay))}`);

/* ---- dailyPlan ---- */
fresh(); let p = A.dailyPlan(); ok(p.newCards === 15 && p.total === 15, 'ohne Termin 15 neue');
fresh(); A.S.settings.examDate = iso(3); p = A.dailyPlan(); ok(p.focus && p.newCards > 0, 'unter 7 Tagen: Fokusmodus');
fresh(); A.S.settings.examDate = iso(0); p = A.dailyPlan(); ok(p.newCards === 0, 'Prüfungstag: nichts Neues');
fresh(); A.S.settings.examDate = iso(1); p = A.dailyPlan(); ok(p.newCards === 0, 'Vorabend: nichts Neues');
fresh(); A.S.settings.examDate = iso(4); p = A.dailyPlan(); ok(p.newCards === Math.ceil(A.TERMS.filter(A.isFocusTerm).length / 3), 'unter 7 Tagen: Kernthemen auf die Tage bis zum Vorabend verteilt');
fresh(); A.rate(core.id, 3); A.rate(core.id, 1); A.rate(core.id, 3); ok(A.S.cards[core.id].due === d + 1, 'nach Aufstieg + Nicht gewusst + Gewusst am selben Tag: morgen wieder (nicht heute)');

/* ---- Ideen-Team 2: Comeback-Plan (fällige Karten pro Tag gedeckelt) ---- */
{ const backlogState = () => { fresh(); A.TERMS.slice(0, 150).forEach((t, i) => { A.S.cards[t.id] = { b: 1 + (i % 4), due: d - 3, last: d - 10, first: d - 20, seen: 3, ok: 2, ng: 1 }; }); A.S.days[d - 9] = 5; };
  const focusDue = () => A.TERMS.slice(0, 150).filter(A.isFocusTerm).length;
  backlogState(); let q = A.dailyPlan();
  ok(q.due === A.DUE_CAP && q.backlog === 150 - A.DUE_CAP && q.catchUpDays === Math.ceil((150 - A.DUE_CAP) / A.DUE_CAP), `150 fällig → heute ${A.DUE_CAP}, Rest verteilt (${q.due}/${q.backlog}/${q.catchUpDays})`);
  ok(q.comeback === true, 'nach Pause: Comeback-Hinweis');
  ok(A.dueIds().length === 150, 'Leitner-Daten unverändert: alle 150 bleiben fällig');
  { const fc = Math.min(focusDue(), A.DUE_CAP); ok(q.dueList.slice(0, fc).length === fc && q.dueList.filter(id => A.isFocusTerm(A.BY_ID[id])).length === fc, `Kernthemen zuerst (${fc} im Tagesplan)`); }
  /* Nach dem Abarbeiten der 40 rücken heute keine weiteren nach */
  q.dueList.forEach(id => { A.S.cards[id].upAt = d - 1; A.rate(id, 3); });
  q = A.dailyPlan(); ok(q.due === 0 && q.total === q.newCards, `Gedeckeltes Ziel erledigt → keine weiteren Wiederholungen heute (due ${q.due}, total ${q.total})`);
  ok(A.dueIds().length === 150 - A.DUE_CAP, 'Rest bleibt fällig für die Folgetage');
  /* Nicht gewusste Karten von heute bleiben im Plan, auch wenn das Kontingent aufgebraucht ist */
  backlogState(); q = A.dailyPlan(); const first = q.dueList[0]; A.rate(first, 1); q = A.dailyPlan();
  ok(q.dueList.includes(first) && q.due === A.DUE_CAP, 'heute nicht gewusst: bleibt drin, Kontingent unverändert');
  /* Ohne Rückstand: unverändert */
  fresh(); A.TERMS.slice(0, 20).forEach(t => { A.S.cards[t.id] = { b: 2, due: d, last: d - 3, first: d - 6, seen: 1, ok: 1, ng: 0 }; });
  q = A.dailyPlan(); ok(q.due === 20 && q.backlog === 0 && !q.comeback, 'unter der Grenze: keine Kürzung');
  /* Prüfungsnähe: in der letzten Woche werden Kernthemen nie verschoben */
  backlogState(); A.S.settings.examDate = iso(4); q = A.dailyPlan();
  ok(q.focus && A.dueIds().filter(id => A.isFocusTerm(A.BY_ID[id])).every(id => q.dueList.includes(id)), 'letzte Woche: alle fälligen Kernthemen im Plan');
  backlogState(); A.S.settings.examDate = iso(1); q = A.dailyPlan(); ok(q.newCards === 0 && q.focus, 'Vorabend mit Rückstand: nichts Neues');
  backlogState(); A.S.settings.examDate = iso(0); q = A.dailyPlan(); ok(q.dueList.every(id => A.isFocusTerm(A.BY_ID[id])) && q.newCards === 0, 'Prüfungstag mit Rückstand: nur Kernthemen, nichts Neues');
  /* Kein Vorwurf ohne Pause: Rückstand ohne Lernpause → kein Comeback-Satz */
  backlogState(); A.S.days[d - 1] = 3; q = A.dailyPlan(); ok(q.backlog > 0 && !q.comeback, 'Rückstand ohne Pause: kein „wieder da“'); }

/* ---- Ideen-Team 2: Sanfter Anfang, Mini-Runde, Denkraum ---- */
{ fresh(); A.TERMS.slice(0, 12).forEach((t, i) => { A.S.cards[t.id] = { b: 1 + (i % 5), due: d, last: d - 4, first: d - 30, seen: 4, ok: 3, ng: i % 5 === 1 ? 0 : 1 }; });
  const q = A.Practice.buildQueue('smart', '', 'goal'), bs = q.map(id => A.S.cards[id] ? A.S.cards[id].b : 0);
  const due = q.filter(id => A.S.cards[id]).map(id => A.S.cards[id].b).sort((x, y) => x - y), med = due[Math.floor(due.length / 2)];
  ok(bs[0] >= med && bs[1] >= med && bs[0] >= 3, `sanfter Anfang: erste zwei Karten fast sicher (${bs.slice(0, 4).join(',')}, Median ${med})`);
  ok(new Set(q).size === q.length && q.length === A.dailyPlan().total, 'Tagesziel-Warteschlange vollständig, ohne Doppelte');
  const mini = A.Practice.buildQueue('smart', '', A.MINI_ROUND);
  ok(mini.length === A.MINI_ROUND && mini.every(id => q.includes(id)) && A.S.cards[mini[0]].b >= 3, 'Mini-Runde: 5 aus dem Tagesziel, sanfter Anfang');
  const next = A.Practice.buildQueue('smart', '', A.MINI_ROUND, mini);
  ok(next.length === A.MINI_ROUND && !next.some(id => mini.includes(id)), '„Noch 5“ lässt schon Geübtes aus');
  fresh(); A.TERMS.slice(0, 3).forEach(t => { A.S.cards[t.id] = { b: 5, due: d, last: d - 4, first: d - 30, seen: 4, ok: 4, ng: 0 }; });
  ok(A.Practice.buildQueue('weak', '', 20).length === 0, 'Schwachstellen: kein sanfter Anfang mit sicheren Karten');
  const withKp = A.TERMS.find(t => Array.isArray(t.kp) && t.kp.length > 1), s = A.scaffoldHTML(withKp);
  ok(/scaffold-steps/.test(s) && s.includes(`${withKp.kp.length} Kernpunkte`) && (s.match(/<i><\/i>/g) || []).length === withKp.kp.length, 'Denkraum: Gerüst und Kernpunkt-Anzahl');
  ok(!/scaffold-kp/.test(A.scaffoldHTML(withKp, { kp: false })) && A.scaffoldHTML(null) === '', 'Denkraum: ohne Kernpunkte / ohne Begriff'); }

/* ---- mergeState ---- */
const base = A.defaultState(), mine = A.defaultState();
base.cards.a = { b: 3, u: 200 }; mine.cards.a = { b: 1, u: 100 };
base.cards.b = { b: 1, u: 100 }; mine.cards.b = { b: 2, u: 300 };
let m = A.mergeState(base, mine); ok(m.cards.a.b === 3 && m.cards.b.b === 2, 'Merge: je Karte gewinnt der neuere Stand');
mine.resetAt = 500; m = A.mergeState(base, mine); ok(m.cards.a.b === 1, 'Merge: eigener jüngerer Reset gilt vollständig');

/* ---- Export / Import ---- */
if (A.exportCode && A.importCode) {
  fresh(); A.rate(core.id, 3); A.rate(rest.id, 1);
  const code = A.exportCode(); ok(/^PR1\./.test(code), 'Export-Code beginnt mit PR1.');
  fresh(); const r = A.importCode(code);
  ok(r !== false && A.S.cards[core.id] && A.S.cards[core.id].b === 2 && A.S.cards[rest.id].b === 1, 'Import stellt Lernstand wieder her');
} else ok(false, 'exportCode/importCode nicht gefunden');

/* ---- Mein Einstieg: Merge, Export, Import ---- */
{ const b = A.defaultState(), m = A.defaultState();
  b.profile = { firma: 'neu', u: 300 }; m.profile = { firma: 'alt', u: 100 };
  ok(A.mergeState(b, m).profile.firma === 'neu', 'Profil: neuerer Stand aus anderem Tab gewinnt');
  delete m.profile; ok(A.mergeState(b, m).profile.firma === 'neu', 'Profil: Tab ohne Profil löscht es nicht');
  fresh(); A.S.profile = { firma: 'Firma X', ba: 'BA', u: 1 }; const code = A.exportCode();
  fresh(); A.importCode(code); ok(A.S.profile && A.S.profile.firma === 'Firma X', 'Profil übersteht Export/Import');
  A.S.profile = { firma: 'bleibt', u: 1 }; A.S.cards = {}; const c2 = 'PR1.' + Buffer.from(JSON.stringify({ cards: {} })).toString('base64');
  A.importCode(c2); ok(A.S.profile.firma === 'bleibt', 'Import ohne Profil behält vorhandenes'); }

/* ---- Welle 4: Kennzahl, Prognose, Kalender, Sicherung ---- */
fresh(); A.rate(core.id, 3); A.S.cards[core.id].upAt = d - 1; A.rate(core.id, 3); ok(A.coreSafe() === 1, 'Kernthemen sicher zählt nur sichere Kernthemen');
fresh(); A.S.settings.examDate = iso(20); ok(A.coreForecast() === null, 'Prognose erst ab 5 Lerntagen');
for (let k = 0; k < 5; k++) A.S.days[d - k] = 3; ok(typeof A.coreForecast() === 'string', 'Prognose ab 5 Lerntagen');
A.S.settings.examDate = iso(4); ok(A.coreForecast() === null, 'keine Prognose in den letzten 5 Tagen');
A.S.settings.examDate = iso(10); { const ics = A.buildStudyPlanICS('18:30');
  ok(/BEGIN:VCALENDAR/.test(ics) && /RRULE:FREQ=DAILY/.test(ics) && (ics.match(/BEGIN:VEVENT/g) || []).length === 5 && /T183000/.test(ics) && /DURATION:PT20M/.test(ics) && /\r\n$/.test(ics), 'Kalenderdatei: täglich + 2 Generalproben + Vorabend + Prüfung'); }
{ const ics = A.buildStudyPlanICS('21:00'); ok(/BEGIN:VALARM/.test(ics) && /EXDATE:/.test(ics) && /T190000/.test(ics), 'Kalender: Alarme, Generalprobe ersetzt Übung, Vorabend nicht spät'); }
A.S.settings.examDate = ''; ok(A.buildStudyPlanICS('18:00') === null, 'ohne Termin keine Kalenderdatei');
fresh(); for (let k = 0; k < 7; k++) A.S.days[d - k * 2] = 1; ok(A.backupDue(), 'Sicherung fällig nach 7 Lerntagen');
A.S.settings.lastBackup = Date.now(); ok(!A.backupDue(), 'nach Sicherung 14 Tage Ruhe');
A.S.settings.lastBackup = 0; A.S.settings.examDate = iso(2); ok(!A.backupDue(), 'keine Sicherungs-Erinnerung kurz vor der Prüfung');

/* ---- Inhalte: Kernpunkte ---- */
const coreNoKp = A.CLASSICS.filter(t => !Array.isArray(t.kp));
ok(!coreNoKp.length, `alle Kernthemen haben Kernpunkte (fehlen: ${coreNoKp.map(t => t.id).join(', ')})`);

/* ---- Ideen-Team 2, Team C: Simulation & Auftritt (Köder, Sprechdauer, Verlauf) ---- */
{ const C = s => vm.runInContext(s, ctx);
  const ids = A.TERMS.slice(0, 5).map(t => t.id);
  const cp = C('cleanProfile')({ firma: 'X', koeder: [ids[0], 'gibt-es-nicht', ids[0], ids[1], ids[2], ids[3]] });
  ok(cp && cp.koeder.length === 3 && cp.koeder[0] === ids[0] && !cp.koeder.includes('gibt-es-nicht'), 'Köder: nur gültige ids, ohne Doppel, höchstens 3');
  ok(!('koeder' in C('cleanProfile')({ firma: 'X', koeder: 'kaputt' })), 'Köder: ungültiges Feld wird verworfen');
  fresh(); A.S.profile = { firma: 'F', koeder: [ids[0], ids[1]], u: 1 }; const code = A.exportCode();
  fresh(); A.importCode(code); ok(A.S.profile && Array.isArray(A.S.profile.koeder) && A.S.profile.koeder.join() === [ids[0], ids[1]].join(), 'Köder übersteht Export/Import');
  { const b = A.defaultState(), m = A.defaultState(); b.profile = { koeder: [ids[2]], u: 500 }; m.profile = { koeder: [ids[3]], u: 100 };
    ok(A.mergeState(b, m).profile.koeder[0] === ids[2], 'Köder: neuerer Profilstand gewinnt beim Zusammenführen'); }
  fresh(); A.S.profile = { firma: '• Muster GmbH, Onlinehandel für Sportartikel\n• Abteilung E-Commerce', u: 1 };
  ok(C('profileFirmName')() === 'Muster GmbH', 'Firmenname aus erster Stichpunktzeile');
  A.S.profile = { firma: 'Ich war in der Praxisphase in einem großen Unternehmen der Lebensmittelbranche tätig', u: 1 };
  ok(C('profileFirmName')() === '', 'kein Firmenname aus langem Satz');
  const run = { bait: [ids[0]], used: new Set(), items: [{}], baitDone: false }; C('Exam').run = run;
  ok(C('Exam').baitPick() === ids[0] && run.baitDone, 'Köder spätestens als zweiter Begriff');
  ok(C('Exam').baitPick() === null, 'höchstens ein Köder je Simulation');
  C('Exam').run = { bait: [ids[0]], used: new Set([ids[0]]), items: [], baitDone: false }; ok(C('Exam').baitPick() === null, 'schon gefragter Köder wird nicht wiederholt');
  C('Exam').run = null;
  const pace = C('examPaceNote');
  ok(pace(12, true) === 'knapp' && pace(12, false) === '' && pace(200, false) === 'lang' && pace(60, true) === '', 'Sprechdauer: knapp < 20 s (bei Gewusst), lang > 3 Min.');
  const trend = C('examTrendHTML');
  ok(trend([{ ts: 1, n: 5, score: .5 }]) === '' && /<svg[^>]+role="img"/.test(trend([{ ts: 1, n: 5, score: .5 }, { ts: 2, n: 6, score: .8 }])), 'Verlauf erst ab zwei Simulationen'); }

/* ---- Go-Live (Ideen-Team 3): App-Begriffe, Herkunft, Build-Kennung ---- */
{ const help = vm.runInContext('APP_HELP', ctx), files = readdirSync(join(ROOT, 'src/js'), { recursive: true }).filter(f => f.endsWith('.js'));
  const keys = files.flatMap(f => [...read('src/js/' + f).matchAll(/helpTip\('([^']+)'\)/g)].map(m => m[1]));
  ok(keys.length >= 8 && keys.every(k => help[k]), 'jeder ?-Knopf (helpTip) hat eine Erklärung in APP_HELP');
  const srcAll = files.map(f => read('src/js/' + f)).join('\n');
  ok(!/Vorjahrgang|WDCM23/.test(srcAll), 'keine alternden Herkunftsangaben („Vorjahrgang“, „WDCM23“) mehr im Code');
  ok(/const BUILD_ID = 'dev';/.test(read('src/js/core/config.js')), 'BUILD_ID-Platzhalter für den Build vorhanden'); }

/* ---- Go-Live G5: Sicherungsdatei ---- */
{ const C = n => vm.runInContext(n, ctx);
  fresh(); A.rate(core.id, 3); A.rate(rest.id, 1); A.S.days[d - 3] = 4; A.S.settings.examDate = iso(20); A.S.profile = { firma: 'Muster GmbH', u: 5 };
  const before = JSON.stringify({ c: A.S.cards, d: A.S.days });
  const file = C('backupFileText')(); const parsed = JSON.parse(file);
  ok(parsed.app === 'Prüfungsreif' && parsed.code.startsWith('PR1.') && parsed.begriffe === 2, 'Sicherungsdatei: JSON mit Kopf und PR1-Code');
  ok(/\.json$/.test(C('backupFileName')()), 'Sicherungsdatei heißt pruefungsreif-sicherung-JJJJ-MM-TT.json');
  fresh(); const p = C('parseBackup')(file); ok(p.n === 2 && p.created, 'Sicherung wird vor dem Laden geprüft (Anzahl, Datum)');
  const n = A.importCode(p.code);
  const strip = c => JSON.stringify(Object.fromEntries(Object.entries(c).map(([k, r]) => { const { u, ...x } = r; return [k, x]; })));
  ok(n === 2 && strip(A.S.cards) === strip(JSON.parse(before).c) && JSON.stringify(A.S.days) === JSON.stringify(JSON.parse(before).d) && A.S.settings.examDate === iso(20) && A.S.profile.firma === 'Muster GmbH',
    'Datei sichern → leerer Stand → Datei laden → identischer Lernstand');
  ok(C('parseBackup')('\uFEFF' + p.code + '\n').n === 2, 'alte .txt-Sicherung (nur Code) wird gelesen');
  let err = ''; try { C('parseBackup')('{"foo":1}'); } catch (e) { err = e.message; } ok(/kein Lernstand/.test(err), 'fremde JSON-Datei wird abgelehnt');
  err = ''; try { C('parseBackup')('hallo'); } catch (e) { err = e.message; } ok(/keine Prüfungsreif-Sicherung/.test(err), 'beliebige Textdatei wird abgelehnt'); }

/* U4 Lerngruppen-Link: Kartencodes eindeutig, Link → dieselben Begriffe in derselben Reihenfolge */
{ const C = n => vm.runInContext(n, ctx); const code = C('cardCode'), parse = C('parseGroup'), link = C('groupLink'), url = C('APP_URL');
  const codes = new Set(A.TERMS.map(t => code(t.id)));
  ok(codes.size === A.TERMS.length && [...codes].every(c => /^[0-9a-z]{5}$/.test(c)), 'Lerngruppe: jede Karte hat einen eindeutigen 5-stelligen Code');
  const ids = A.TERMS.slice(3, 13).map(t => t.id).reverse();
  const l = link({ m: 'u', opt: 'fd', ids }); const g = parse(l);
  ok(l.startsWith(url + '#runde=1.u.fd.') && g && g.m === 'u' && g.feynman && g.deep && JSON.stringify(g.ids) === JSON.stringify(ids) && g.skipped === 0, 'Lerngruppe: Link (Üben) ergibt dieselben Begriffe in derselben Reihenfolge');
  const gp = parse(link({ m: 'p', opt: 't20', ids: ids.slice(0, 5) }));
  ok(gp && gp.m === 'p' && gp.mode === 'time' && gp.min === 20 && gp.ids.length === 5, 'Lerngruppe: Link (Prüfung auf Zeit) mit Dauer');
  const gs = parse(l.replace('#runde=1.u.fd.', '#runde=1.u.fd.zzzzz-'));
  ok(gs && gs.ids.length === 10 && gs.skipped === 1, 'Lerngruppe: unbekannte Karten werden übersprungen');
  ok(parse(url + '#runde=1.x.0.abcde') === null && parse('hallo') === null && parse(url + '#runde=1.u.0.') === null, 'Lerngruppe: ungültige Links werden abgelehnt');
  ok(parse('  ' + l + '  \n').ids.length === 10, 'Lerngruppe: eingefügter Link mit Leerzeichen wird gelesen');
  /* Prüfung: feste Folge wird genau so gezogen */
  const E = A.Exam || C('Exam'); E.run = { pool: ids.map(id => [id, 1]), used: new Set(), items: [], fixed: ids, flow: false };
  const got = []; for (let i = 0; i < 12; i++) { const [id] = E.draw(); if (!id) break; got.push(id); E.run.used.add(id); E.run.items.push({ id, g: 3 }); }
  ok(JSON.stringify(got) === JSON.stringify(ids), 'Lerngruppe: Prüfung zieht die geteilte Folge in derselben Reihenfolge'); E.run = null;
  const gi = E.groupIds(); ok(gi.length === C('EXAM_CAP') && new Set(gi).size === gi.length, 'Lerngruppe: Prüfungsrunde zum Teilen hat EXAM_CAP verschiedene Begriffe'); }

/* U5 QR-Code: Größe passend zur Version, Finder-Muster an den drei Ecken (Lesbarkeit mit macOS-QR-Leser geprüft) */
{ const C = n => vm.runInContext(n, ctx); const m = C('qrMatrix')(C('APP_URL')); const n = m.length;
  const finder = (r, c) => [0, 6].every(i => m[r + i][c] && m[r][c + i] && m[r + 6][c + i] && m[r + i][c + 6]) && m[r + 3][c + 3] && !m[r + 1][c + 1];
  ok(n === 33 && finder(0, 0) && finder(0, n - 7) && finder(n - 7, 0), 'QR: App-Adresse ergibt Version 4 mit drei Finder-Mustern');
  let err = ''; try { C('qrMatrix')('x'.repeat(200)); } catch (e) { err = e.message; } ok(/zu lang/.test(err), 'QR: zu langer Text wird abgelehnt'); }

/* L3 „Ich hänge“ und L4 Hörmodus */
{ const C = n => vm.runInContext(n, ctx); const P = A.Practice, steps = C('hintSteps');
  const kpT = A.TERMS.find(t => Array.isArray(t.kp) && t.kp.length && t.x), noKp = A.TERMS.find(t => !t.kp && t.x && (t.k || t.d).split(' ').length > 8);
  const s1 = steps(kpT), s2 = steps(noKp);
  ok(s1.length === 2 && s1[0].x === kpT.kp[0] && s1[1].x === kpT.x, 'Ich hänge: Stufe 1 erster Kernpunkt, Stufe 2 Praxisbeispiel');
  ok(s2.length === 2 && s2[0].x.endsWith('…') && s2[0].x.length < C('kernOf')(noKp).k.length + 2, 'Ich hänge: ohne Kernpunkte die erste Hälfte der Kernaussage');
  fresh(); P.queue = [kpT.id]; P.idx = 0; P.kpOn = kpT.kp.map(() => true); P.help = 0;
  const g0 = P.suggestedGrade(); P.help = 1;
  ok(g0 >= 3 && P.suggestedGrade() === 2, 'Ich hänge: mit Hilfe schlägt der Abgleich höchstens „Unsicher“ vor');
  /* Weiter ohne Bewertung: keine Stufenänderung, im Ergebnis g=0 */
  fresh(); A.rate(rest.id, 3); const b0 = A.S.cards[rest.id].b;
  P.cfg.noRate = false; P.help = 0; P.queue = [rest.id, core.id]; P.idx = 0; P.results = []; P.retried = new Set(); P.view = { el };
  const dc = P.drawCard; P.drawCard = () => {}; P.commit(0, { rateAs: 'hold' }); P.drawCard = dc;
  ok(A.S.cards[rest.id].b === b0 && P.results[0].g === 0 && P.queue.length === 2, 'Hörmodus: „Weiter ohne Bewertung“ ändert die Stufe nicht und wiederholt nicht');
  P.queue = []; P.idx = 0; P.results = [];
  const st = C('speechText');
  ok(st('Die GuV zeigt den EBIT – siehe § 242 HGB.') === 'Die Gewinn- und Verlustrechnung zeigt den Earnings Before Interest and Taxes, siehe Paragraf 242 Handelsgesetzbuch.', 'Hörmodus: Abkürzungen werden ausgeschrieben, Zeichen geglättet');
  ok(C('speechOK')() === false, 'Hörmodus: ohne Sprachausgabe (keine deutsche Stimme) ist der Modus aus'); }

/* L1 Abgrenzen: redaktionelle Paare sind in der Übung und werden bevorzugt */
{ const C = n => vm.runInContext(n, ctx); const cx = C('CONTRASTS'), pairs = C('cxPairs')();
  ok(cx.length >= 30, 'Abgrenzen: mindestens 30 Paare mit Unterschied-Antwort');
  ok(cx.every(c => pairs.some(p => p.cur === c && p.a === c.a && p.b === c.b)), 'Abgrenzen: jedes redaktionelle Paar ist in der Übung, Reihenfolge wie in der Datei');
  fresh(); let curN = 0; for (let i = 0; i < 20; i++) curN += C('cxPick')(pairs).filter(p => p.cur).length;
  ok(curN >= 20 * 4, 'Abgrenzen: eine Runde besteht überwiegend aus Paaren mit Unterschied-Antwort');
  const one = cx[0].a, mine = C('cxPairsOf')(one); ok(mine.some(p => p.cur), 'Abgrenzen: Runde zu einem Begriff enthält dessen redaktionelles Paar'); }

/* L2 Fallaufgaben: Verweise, Auswahl, „im Fall unsicher“ → Schwachstelle, in Üben gewusst → weg */
{ const C = n => vm.runInContext(n, ctx); const cs = C('CASES');
  ok(cs.length >= 15 && cs.every(c => c.q.length >= 3 && c.q.every(q => q[2].length && q[2].every(id => A.BY_ID[id]))), 'Fall: mindestens 15 Fälle, jede Frage verweist auf vorhandene Karten');
  fresh(); A.S.settings.casesDone = Object.fromEntries(cs.slice(1).map(c => [c.id, d]));
  ok(C('casePick')().id === cs[0].id, 'Fall: noch nicht gelöste Fälle kommen zuerst');
  fresh(); const P = A.Practice, id = cs[0].q[0][2][0];
  ok(!C('weakIds')().includes(id), 'Fall: Begriff ist vorher keine Schwachstelle');
  C('caseWeakAdd')([id]);
  ok(C('weakIds')().includes(id), 'Fall: „Unsicher“ im Fall macht den Begriff zur Schwachstelle (ohne Leitner-Wirkung)');
  ok(!A.S.cards[id], 'Fall: Lernstand der Karte bleibt unverändert');
  P.cfg.noRate = false; P.help = 0; P.queue = [id, rest.id]; P.idx = 0; P.results = []; P.retried = new Set(); P.view = { el };
  const dc = P.drawCard; P.drawCard = () => {}; P.commit(3); P.drawCard = dc; P.queue = []; P.idx = 0; P.results = [];
  ok(!C('caseWeakIds')().includes(id), 'Fall: in Üben gewusst → nicht mehr „im Fall unsicher“');
  A.S.settings.caseWeak = { [id]: d - 30 }; ok(!C('caseWeakIds')().includes(id), 'Fall: Vormerkung läuft nach drei Wochen ab'); }

/* ---- Robustheit (Optimierungsrunde 12/2026) ---- */
{ const C = n => vm.runInContext(n, ctx); const Store = C('Store'), KEY = C('STORE_KEY');
  /* Unlesbarer Speicherstand: kein falscher „Speichern geht nicht“-Hinweis, Rohtext bleibt als Kopie erhalten */
  mem.clear(); mem.set(KEY, '{"cards":{"x":'); Store.ok = true; fresh(); C('loadState')();
  ok(Store.ok === true && mem.get(KEY + '_defekt') === '{"cards":{"x":' && Object.keys(A.S.cards).length === 0, 'kaputter Speicherstand: kein Speicher-Hinweis, Rohtext als Kopie gesichert');
  mem.set(KEY, 'auch kaputt'); C('loadState')(); ok(mem.get(KEY + '_defekt') === '{"cards":{"x":', 'vorhandene Kopie wird nicht überschrieben');
  mem.clear(); mem.set(KEY, JSON.stringify({ cards: { [core.id]: { b: 3, due: d, u: 1 } }, settings: { examDate: '2026-13-45x' } })); C('loadState')();
  ok(A.S.cards[core.id].b === 3 && !mem.has(KEY + '_defekt'), 'gültiger Stand wird normal geladen');
  /* Kaputter Prüfungstermin: kein „Noch NaN Tage“, Tagesziel wie ohne Termin */
  for (const bad of ['2026-13-45x', 'abc', '2026-', '--', 42]) { A.S.settings.examDate = bad; const x = C('daysUntilExam')(); ok(x === null || Number.isFinite(x), `unlesbarer Prüfungstermin ${JSON.stringify(bad)} → ${x}`); }
  A.S.settings.examDate = 'abc'; ok(C('daysUntilExam')() === null && A.dailyPlan().left === null, 'unlesbarer Termin zählt als kein Termin');
  mem.clear(); fresh();
  /* Store.set: klappt Schreiben wieder, verschwindet der Hinweis */
  Store.ok = false; Store.set('__t', 1); ok(Store.ok === true, 'erfolgreiches Speichern hebt den Speicher-Hinweis auf'); mem.delete('__t'); }

/* Sofortiges Abschließen einer fliegenden Karte (Beenden/Bereichswechsel während der Animation) folgt denselben Regeln */
{ vm.runInContext('toast = () => {}', ctx);
  const P = A.Practice, dc = P.drawCard, fin = P.finish; P.drawCard = () => {}; P.finish = () => {};
  const setup = (g, help, kpOn) => { fresh(); P.cfg.noRate = false; P.queue = [rest.id, core.id]; P.idx = 0; P.results = []; P.retried = new Set(); P.revealed = true; P.busy = true; P.swipeT = 1; P.pendingG = g; P.help = help; P.kpOn = kpOn; P.deep = null; };
  setup(3, 1, null); P.flushSwipe();
  ok(P.results[0].g === 2 && P.results[0].help === 1 && A.S.cards[rest.id].b === 1 && P.idx === 1 && !P.busy, 'Abschließen während der Animation: nach „Ich hänge“ höchstens „Unsicher“');
  setup(4, 0, [true, false, true]); P.flushSwipe(); ok(P.results[0].g === 3 && P.results[0].miss.join() === '1', 'Abschließen: „Sofort sicher“ mit fehlenden Kernpunkten zählt als „Gewusst“, fehlende Punkte gemerkt');
  setup(1, 0, null); P.flushSwipe(); ok(P.queue.length === 3 && P.queue[2] === rest.id, 'Abschließen: „Nicht gewusst“ kommt am Rundenende wieder');
  setup(3, 0, null); P.revealed = false; P.flushSwipe(); ok(P.results.length === 0 && !A.S.cards[rest.id], 'Abschließen ohne aufgedeckte Karte bewertet nichts');
  P.drawCard = dc; P.finish = fin; P.queue = []; P.idx = 0; P.results = []; P.help = 0; P.kpOn = null; P.busy = false; P.swipeT = null; P.revealed = false; }

/* Deutsche Sortierung: gemeinsamer Collator sortiert wie localeCompare(…, 'de', {sensitivity:'base'}) */
{ const cmp = vm.runInContext('deCompare', ctx), titles = A.TERMS.map(t => t.t);
  ok(JSON.stringify(titles.slice().sort(cmp)) === JSON.stringify(titles.slice().sort((a, b) => a.localeCompare(b, 'de', { sensitivity: 'base' }))), 'Lernen-Liste: Sortierung unverändert'); }

/* Zeitumstellung und Mitternacht (Europe/Berlin): Tageszählung, Prüfungs-Countdown und Fälligkeit bleiben stimmig */
{ const tz0 = process.env.TZ; process.env.TZ = 'Europe/Berlin';
  vm.runInContext('globalThis.__RealDate = Date; globalThis.__fakeNow = (now) => { Date = class extends __RealDate { constructor(...a) { if (a.length) super(...a); else super(now); } static now() { return now; } }; };', ctx);
  const at = s => vm.runInContext(`__fakeNow(${new Date(s).getTime()})`, ctx);
  const T = () => vm.runInContext('today()', ctx), L = () => vm.runInContext('daysUntilExam()', ctx);
  const cases = [['2026-03-28T23:59:00+01:00', '2026-03-29T00:01:00+01:00'], ['2026-03-29T00:30:00+01:00', '2026-03-29T23:30:00+02:00'],
    ['2026-10-24T23:59:00+02:00', '2026-10-25T00:01:00+02:00'], ['2026-10-25T00:30:00+02:00', '2026-10-25T23:30:00+01:00'], ['2026-12-31T23:59:59+01:00', '2027-01-01T00:00:01+01:00']];
  const same = [false, true, false, true, false];
  cases.forEach(([a, b], i) => { at(a); const ta = T(); at(b); const tb = T(); ok(tb - ta === (same[i] ? 0 : 1), `Tageszählung ${a} → ${b}: ${tb - ta}`); });
  fresh(); A.S.settings.examDate = '2026-03-30'; at('2026-03-29T23:30:00+02:00'); ok(L() === 1, 'Sommerzeit-Nacht: Prüfung morgen = 1 Tag');
  at('2026-03-28T00:30:00+01:00'); ok(L() === 2, 'vor der Umstellung: 2 Tage');
  A.S.settings.examDate = '2026-10-26'; at('2026-10-25T23:59:00+01:00'); ok(L() === 1 && T() + L() === vm.runInContext('today()', ctx) + 1, 'Winterzeit-Nacht: 1 Tag');
  at('2026-10-26T00:00:30+01:00'); ok(L() === 0, 'nach Mitternacht am Prüfungstag: 0');
  A.S.settings.examDate = '2026-10-20'; ok(L() === -6 && A.dailyPlan().newCards === 15, 'Prüfungstag in der Vergangenheit: Tagesziel wie ohne Termin');
  vm.runInContext('Date = __RealDate', ctx); if (tz0 === undefined) delete process.env.TZ; else process.env.TZ = tz0; fresh(); }

/* Suche: Schreibweisen (ui/knowledge.js knQuery/knMatch). Sortierung wie views/learn.js: Rang, dann Kernthema, dann Titel */
{ const cmpT = vm.runInContext('deCompare', ctx);
  const run = q => { const Q = A.knQuery(q), hits = {};
    const list = A.TERMS.filter(t => { const h = A.knMatch(t, Q); if (h) hits[t.id] = h; return !!h; });
    list.sort((a, b) => A.knHitCmp(hits[a.id], hits[b.id]) || (b.f ? 1 : 0) - (a.f ? 1 : 0) || cmpT(a.t, b.t));
    return { n: list.length, top: list.slice(0, 3), hits }; };
  const ids = q => run(q).top.map(t => t.id);
  /* Ausweichsuche: die passende Karte unter den ersten drei */
  [['breakeven', t => t.id === 'break-even-analyse'], ['break even point', t => t.id === 'break-even-analyse'],
   ['ecommerce', t => /E-Commerce/.test(t.t)], ['marketingmix', t => t.id === '4p-des-marketings'],
   ['supplychain', t => /^Supply Chain Management/.test(t.t)], ['5 forces', t => t.id === 'five-forces-porter-'],
   ['mehrwertsteuer', t => t.id === 'umsatzsteuer-vorsteuer'], ['mwst', t => t.id === 'umsatzsteuer-vorsteuer'],
   ['rückgaberecht', t => t.id === 'widerrufsrecht'], ['kundenwert', t => t.id === 'customer-lifetime-value'],
   ['mitarbeitermotivation', t => /^Bedürfnis- und Motivationstheorien/.test(t.t)], ['click and collect', t => t.id === 'omnichannel-unified-commerce']]
    .forEach(([q, pred]) => { const r = run(q); ok(r.top.some(pred), `Schreibweise „${q}“ findet die Karte unter den ersten drei (${r.top.map(t => t.t).join(' | ')})`); });
  ok(run('dekungsbeitrag').n === 0, 'Tippfehler „dekungsbeitrag“ findet weiterhin nichts (Meintest du)');
  /* Normale Treffer bleiben unverändert (Anzahl und erste Treffer) */
  const same = (q, n, first) => { const r = run(q); ok(r.n === n && JSON.stringify(r.top.map(t => t.id)) === JSON.stringify(first), `„${q}“ unverändert: ${r.n} Treffer, erste ${r.top.map(t => t.id).join(', ')}`); };
  same('ebit', 2, ['ebit', 'gewinn-und-verlustrechnung']);
  same('abc analyse', 2, ['abc-analyse', 'sortimentspolitik']);
  same('zins', 41, ['leitzins', 'ezb-leitzins-aktuell', 'interne-zinsfu-methode']);
  /* Ausweichsuche Stufe 2 mit Textfeld: Markierung liegt auf den Originalzeichen („planmäßige Verteilung“ im Feld Kernaussage) */
  { const r = run('planmäßigeverteilung'), h = r.hits['abschreibung'];
    const mk = h && /<mark>([\s\S]*?)<\/mark>/.exec(h.snip);
    ok(h && h.rank === 3 && h.field === 'kern' && mk && mk[1] === 'planmäßige Verteilung', `Zusammengezogene Suche: Markierung auf den Originalzeichen (${mk ? mk[1] : '–'})`); } }

console.log(`${passes} Tests bestanden${fails ? ` · ${fails} fehlgeschlagen` : ''}`);
process.exit(fails ? 1 : 0);
