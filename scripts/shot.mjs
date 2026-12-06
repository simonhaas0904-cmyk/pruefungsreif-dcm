// Screenshot-Werkzeug fürs Layout (Chrome headless über das DevTools-Protokoll, keine Abhängigkeiten).
// Voraussetzung: Entwicklungsserver läuft (npm run dev → http://localhost:8080, oder --base angeben).
//
// Aufruf:
//   node scripts/shot.mjs --view start --w 1440 --h 900 --out /tmp/x.png
// Optionen:
//   --view   start | lernen | ueben | pruefung | fortschritt   (Standard: start)
//   --w/--h  Fenstergröße in CSS-Pixeln (Standard 1440×900)
//   --theme  light | dark | system                              (Standard: light)
//   --demo   0 = leerer Lernstand, 1 = realistischer Demo-Lernstand (Standard: 1)
//   --full   1 = ganze Seite statt nur sichtbarer Bereich
//   --eval   JavaScript, das nach dem Laden in der Seite läuft (mehrfach möglich, z. B. Klicks).
//            Zwischen zwei --eval wird 400 ms gewartet. Beispiel:
//            --eval "document.querySelector('#goPractice').click()" --eval "document.querySelector('.flash').click()"
//   --base   Server-Adresse (Standard http://localhost:8080)
//   --out    Ziel-PNG (Standard: shot.png im aktuellen Ordner)
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const evals = args.flatMap((a, i) => a === '--eval' ? [args[i + 1]] : []);
const view = opt('view', 'start'), W = +opt('w', 1440), H = +opt('h', 900);
const theme = opt('theme', 'light'), demo = opt('demo', '1') !== '0', full = opt('full', '0') === '1';
const base = opt('base', 'http://localhost:8080'), out = opt('out', 'shot.png');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

// Begriffs-IDs aus den Inhaltsdateien holen (für den Demo-Lernstand)
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(ROOT, 'index.html'), 'utf8');
const contentFiles = [...html.matchAll(/<script src="(src\/content\/[^"]+)"><\/script>/g)].map(m => m[1]);
const ctx = vm.createContext({});
vm.runInContext(contentFiles.map(p => readFileSync(join(ROOT, p), 'utf8')).join('\n;\n') + ';globalThis.__T=TERMS;', ctx);
const ids = ctx.__T.map(t => t.id);

function demoState() {
  const now = new Date(), d = Math.floor((now.getTime() - now.getTimezoneOffset() * 60000) / 864e5);
  const cards = {}, days = {};
  ids.forEach((id, i) => {
    const r = (i * 37) % 100;
    if (r < 28) cards[id] = { b: 3 + (i % 3), due: d + 3 + (i % 20), seen: 3, ok: 3, ng: 0, last: d - (i % 9), u: Date.now() };
    else if (r < 50) cards[id] = { b: 1 + (i % 2), due: d - (i % 3), seen: 2, ok: 1, ng: 1 + (i % 3), last: d - (i % 5), u: Date.now() };
  });
  for (let k = 0; k < 14; k++) if (k % 4 !== 2) days[d - k] = 6 + ((k * 7) % 19);
  const exam = (k, score) => ({ ts: Date.now() - k * 864e5, m: 'exam', score, items: Array.from({ length: 8 }, (_, j) => ({ id: ids[(k * 11 + j) % ids.length], g: 1 + ((j + k) % 3) })) });
  const ex = new Date(Date.now() + 23 * 864e5);
  const examDate = ex.getFullYear() + '-' + String(ex.getMonth() + 1).padStart(2, '0') + '-' + String(ex.getDate()).padStart(2, '0');
  return { v: 1, cards, days, exams: [exam(9, .55), exam(5, .68), exam(2, .74)], del: {}, resetAt: 0,
    settings: { theme, onboarded: true, examDate, guideOpen: true } };
}
const state = demo ? demoState() : { v: 1, cards: {}, days: {}, exams: [], del: {}, resetAt: 0, settings: { theme, onboarded: true, examDate: '', guideOpen: true } };

const prof = mkdtempSync(join(tmpdir(), 'shot-'));
const port = 9300 + (process.pid % 600);
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, '--no-first-run',
  '--no-default-browser-check', '--hide-scrollbars', `--window-size=${W},${H}`, 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, seq = 0; const pending = new Map();
const send = (method, params = {}) => new Promise((res, rej) => { const id = ++seq; pending.set(id, { res, rej }); ws.send(JSON.stringify({ id, method, params })); });
const evaluate = async expr => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
try {
  let target;
  for (let i = 0; i < 50 && !target; i++) { await sleep(150); try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === 'page'); } catch {} }
  if (!target) throw new Error('Chrome nicht erreichbar');
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise(r => ws.addEventListener('open', r));
  // Konsolenfehler und unbehandelte Ausnahmen der App mitschreiben (nach dem Vorbelegen, die 404-Seite zählt nicht;
  // Chromes Hinweis „Blocked call to navigator.vibrate“ bei Klicks per Skript ist kein App-Fehler)
  const pageErrs = []; let collect = false;
  ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(m.error.message)) : p.res(m.result); }
    else if (collect && m.method === 'Runtime.exceptionThrown') pageErrs.push(m.params.exceptionDetails.exception?.description?.split('\n')[0] || m.params.exceptionDetails.text);
    else if (collect && m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') pageErrs.push('console.error: ' + m.params.args.map(a => a.value ?? a.description).join(' '));
    else if (collect && m.method === 'Log.entryAdded' && m.params.entry.level === 'error' && !/navigator\.vibrate/.test(m.params.entry.text)) pageErrs.push(m.params.entry.text + (m.params.entry.url ? ' ' + m.params.entry.url : '')); });
  await send('Page.enable'); await send('Runtime.enable'); await send('Log.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
  if (theme !== 'system') await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: theme }] });
  // Erst eine Seite derselben Herkunft laden, Lernstand setzen, dann die App öffnen
  // 404-Seite des Servers: HTML derselben Herkunft, in der localStorage verfügbar ist
  await send('Page.navigate', { url: base + '/__shot_seed__' });
  for (let i = 0; i < 40; i++) { await sleep(100); try { if (await evaluate(`location.origin===${JSON.stringify(new URL(base).origin)} && document.readyState!=='loading'`)) break; } catch {} }
  await evaluate(`localStorage.clear(); sessionStorage.clear(); localStorage.setItem('pruefungsreif_v1', ${JSON.stringify(JSON.stringify(state))}); true`);
  collect = true;
  await send('Page.navigate', { url: `${base}/?shot=${Date.now()}#${view}` }); await sleep(1200);
  for (const e of evals) { await evaluate(e); await sleep(400); }
  await evaluate(`document.querySelectorAll('*').forEach(el=>{el.style.animation='none';}); true`); await sleep(300);
  let clip;
  if (full) { const m = await send('Page.getLayoutMetrics'); const ch = Math.ceil(m.cssContentSize.height); await send('Emulation.setDeviceMetricsOverride', { width: W, height: ch, deviceScaleFactor: 1, mobile: false }); await sleep(300); clip = { x: 0, y: 0, width: W, height: ch, scale: 1 }; }
  const errs = pageErrs.join('\n');
  const shot = await send('Page.captureScreenshot', Object.assign({ format: 'png' }, clip ? { clip, captureBeyondViewport: true } : {}));
  writeFileSync(out, Buffer.from(shot.data, 'base64'));
  console.log(`${out} (${W}×${H}, ${view}, ${theme}${demo ? ', Demo' : ''})${errs ? '\nFehler: ' + errs : ''}`);
} catch (e) { console.error('Fehler:', e.message); process.exitCode = 1; }
finally { try { ws && ws.close(); } catch {} chrome.kill('SIGKILL'); await sleep(200); try { rmSync(prof, { recursive: true, force: true }); } catch {} }
