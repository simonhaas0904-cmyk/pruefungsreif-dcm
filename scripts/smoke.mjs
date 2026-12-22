// Rauchtest für die ganze App (Chrome headless über das DevTools-Protokoll, keine Abhängigkeiten).
// Startet selbst einen kleinen statischen Server für den Projektordner auf freiem Port – kein Entwicklungsserver nötig.
//
// Aufruf:
//   node scripts/smoke.mjs                      alle Fenster (1180×746, 820×1106, 1440×789), jeweils hell und dunkel
//   node scripts/smoke.mjs --window 1180x300   nur dieses Fenster (zum Gegenprobieren; muss rot sein)
// Ausgabe: bei Erfolg genau eine Zeile mit der Dauer, sonst je Fehler eine Zeile und Exit-Code 1.
// Je Fenster und Design (Demo-Lernstand): Überschriften aller fünf Bereiche, kein waagerechtes Scrollen,
// #goPractice, #pStart und #exStart beim Öffnen ganz im Fenster, keine Konsolenfehler.
// Einmal je Lauf: Übungsrunde (5 Begriffe) nur per Tastatur, Prüfungssimulation bis zum Protokoll,
// Begriff im Protokoll als Sheet öffnen und mit Escape schließen, Lernstand per Code sichern, leeren und wieder laden.
// Voraussetzung: Google Chrome unter /Applications/Google Chrome.app. Chrome-Prozesse dieses Tests laufen
// in eigener Prozessgruppe und werden auch bei Fehler, Zeitüberschreitung und Strg+C beendet.
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const T0 = Date.now();
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const VIEWS = ['start', 'lernen', 'ueben', 'pruefung', 'fortschritt'];
const MAIN_BTN = { start: 'goPractice', ueben: 'pStart', pruefung: 'exStart' };
const THEMES = [{ name: 'hell', scheme: 'light' }, { name: 'dunkel', scheme: 'dark' }];
const WATCHDOG_MS = 90000;

// Fenstergrößen: Standard die drei Zielgrößen, --window BREITExHÖHE prüft nur dieses Fenster
const args = process.argv.slice(2);
let SIZES = [[1180, 746], [820, 1106], [1440, 789]];
const wi = args.indexOf('--window');
if (wi >= 0) {
  const m = /^(\d+)[x×](\d+)$/.exec(args[wi + 1] || '');
  if (!m) { console.log('FEHLER: --window erwartet die Form BREITExHÖHE, z. B. 1180x300'); process.exit(1); }
  SIZES = [[+m[1], +m[2]]];
}
if (!existsSync(CHROME)) { console.log('FEHLER: Google Chrome nicht gefunden: ' + CHROME); process.exit(1); }

const sleep = ms => new Promise(r => setTimeout(r, ms));

// Begriffs-IDs aus den Inhaltsdateien (für den Demo-Lernstand), wie in scripts/shot.mjs
const html = readFileSync(join(ROOT, 'index.html'), 'utf8');
const contentFiles = [...html.matchAll(/<script src="(src\/content\/[^"]+)"><\/script>/g)].map(m => m[1]);
const vmCtx = vm.createContext({});
vm.runInContext(contentFiles.map(p => readFileSync(join(ROOT, p), 'utf8')).join('\n;\n') + ';globalThis.__T=TERMS;', vmCtx);
const IDS = vmCtx.__T.map(t => t.id);

function demoState(scheme) {
  const now = new Date(), d = Math.floor((now.getTime() - now.getTimezoneOffset() * 60000) / 864e5);
  const cards = {}, days = {};
  IDS.forEach((id, i) => {
    const r = (i * 37) % 100;
    if (r < 28) cards[id] = { b: 3 + (i % 3), due: d + 3 + (i % 20), seen: 3, ok: 3, ng: 0, last: d - (i % 9), u: Date.now() };
    else if (r < 50) cards[id] = { b: 1 + (i % 2), due: d - (i % 3), seen: 2, ok: 1, ng: 1 + (i % 3), last: d - (i % 5), u: Date.now() };
  });
  for (let k = 0; k < 14; k++) if (k % 4 !== 2) days[d - k] = 6 + ((k * 7) % 19);
  const exam = (k, score) => ({ ts: Date.now() - k * 864e5, m: 'exam', score, items: Array.from({ length: 8 }, (_, j) => ({ id: IDS[(k * 11 + j) % IDS.length], g: 1 + ((j + k) % 3) })) });
  const ex = new Date(Date.now() + 23 * 864e5);
  const examDate = ex.getFullYear() + '-' + String(ex.getMonth() + 1).padStart(2, '0') + '-' + String(ex.getDate()).padStart(2, '0');
  return { v: 1, cards, days, exams: [exam(9, .55), exam(5, .68), exam(2, .74)], del: {}, resetAt: 0,
    settings: { theme: scheme, onboarded: true, examDate, guideOpen: true } };
}

// Statischer Server für den Projektordner (nur Lesen, nichts außerhalb des Ordners)
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.mp4': 'video/mp4' };
function startServer() {
  return new Promise((res, rej) => {
    const srv = createServer(async (req, rsp) => {
      try {
        let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
        // Chrome fragt zusätzlich ohne Angabe nach /favicon.ico; die App hat ein eigenes Symbol (index.html) – daher leere Antwort statt 404
        if (p === '/favicon.ico') { rsp.writeHead(204); rsp.end(); return; }
        if (p.endsWith('/')) p += 'index.html';
        const file = resolve(ROOT, '.' + p);
        if (file !== ROOT && !file.startsWith(ROOT + sep)) throw new Error('außerhalb');
        const data = await readFile(file);
        rsp.writeHead(200, { 'Content-Type': MIME[extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
        rsp.end(data);
      } catch {
        rsp.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' }); rsp.end('<!doctype html><title>404</title><p>Nicht gefunden</p>');
      }
    });
    srv.on('error', rej);
    srv.listen(0, '127.0.0.1', () => res({ srv, base: `http://127.0.0.1:${srv.address().port}` }));
  });
}

// Alle selbst gestarteten Chrome-Prozessgruppen merken, damit sie bei jedem Ende beendet werden
const live = new Map();
function killAll() {
  for (const [pid, { prof }] of live) {
    try { process.kill(-pid, 'SIGKILL'); } catch {}
    try { rmSync(prof, { recursive: true, force: true }); } catch {}
  }
  live.clear();
}
process.on('exit', killAll);
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => { killAll(); process.exit(130); });

async function devtoolsPort(prof) {
  for (let i = 0; i < 100; i++) {
    try { const t = readFileSync(join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0].trim(); if (t) return +t; } catch {}
    await sleep(100);
  }
  throw new Error('Chrome hat keinen Debug-Port gemeldet');
}
async function findPage(port) {
  for (let i = 0; i < 100; i++) {
    try { const p = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === 'page'); if (p) return p; } catch {}
    await sleep(100);
  }
  throw new Error('Chrome-Seite nicht erreichbar');
}

// Javascript-Ausdrücke, die im Seitenkontext auf die Prüfung warten
const LAYOUT = (id) => `(()=>{const m=[];const id=${JSON.stringify(id)};
  const sec=document.getElementById('view-'+id);
  const t=document.getElementById('title-'+id)||(sec&&sec.querySelector('.view-title'))||document.querySelector('.view-title');
  if(!sec||sec.hidden) m.push('Bereich nicht sichtbar');
  if(!t) m.push('Überschrift fehlt');
  else { const cs=getComputedStyle(t); if(!t.getClientRects().length||cs.display==='none'||cs.visibility==='hidden'||t.closest('[hidden]')) m.push('Überschrift nicht sichtbar');
    if(!t.textContent.trim()) m.push('Überschrift leer'); }
  if(document.documentElement.scrollWidth>innerWidth) m.push('waagerechtes Scrollen ('+document.documentElement.scrollWidth+' > '+innerWidth+')');
  const b=${JSON.stringify(MAIN_BTN)}[id];
  if(b){ const e=document.getElementById(b);
    if(!e||!e.getClientRects().length) m.push('#'+b+' fehlt oder nicht sichtbar');
    else { const r=e.getBoundingClientRect();
      if(scrollY!==0) m.push('scrollY='+scrollY+' beim Öffnen');
      else if(r.top<0||r.left<0||r.bottom>innerHeight||r.right>innerWidth) m.push('#'+b+' nicht ganz im Fenster (oben '+Math.round(r.top)+', unten '+Math.round(r.bottom)+' von '+innerHeight+' px)'); } }
  return m;})()`;
const CANON = o => Array.isArray(o) ? o.map(CANON) : (o && typeof o === 'object') ? Object.fromEntries(Object.keys(o).sort().map(k => [k, CANON(o[k])])) : o;

// Eine Chrome-Sitzung mit einem Design und einer Fenstergröße; withFlow: einmal je Lauf die Bedienabläufe
async function session(size, theme, withFlow, base) {
  const [W, H] = size, label = `${W}×${H} ${theme.name}`;
  const errs = [];
  const fail = m => errs.push(`FEHLER [${label}] ${m}`);
  const prof = mkdtempSync(join(tmpdir(), 'pruefungsreif-smoke-'));
  let child = null, ws = null;
  try {
    child = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${prof}`, '--no-first-run',
      '--no-default-browser-check', '--hide-scrollbars', `--window-size=${W},${H}`, 'about:blank'],
      { stdio: 'ignore', detached: true });
    live.set(child.pid, { prof });
    const target = await findPage(await devtoolsPort(prof));
    ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.addEventListener('open', res); ws.addEventListener('error', () => rej(new Error('WebSocket-Fehler'))); });

    // Konsolenfehler und Ausnahmen der App ab dem Laden der Anwendung (Chromes „navigator.vibrate“-Hinweis zählt nicht)
    const pageErrs = []; let collect = false;
    let seq = 0; const pending = new Map();
    const send = (method, params = {}) => new Promise((res, rej) => { const id = ++seq; pending.set(id, { res, rej }); ws.send(JSON.stringify({ id, method, params })); });
    ws.addEventListener('message', e => {
      const m = JSON.parse(e.data);
      if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(m.error.message)) : p.res(m.result); }
      else if (collect && m.method === 'Runtime.exceptionThrown') pageErrs.push(m.params.exceptionDetails.exception?.description?.split('\n')[0] || m.params.exceptionDetails.text);
      else if (collect && m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') pageErrs.push('console.error: ' + m.params.args.map(a => a.value ?? a.description).join(' '));
      else if (collect && m.method === 'Log.entryAdded' && m.params.entry.level === 'error' && !/navigator\.vibrate/.test(m.params.entry.text)) pageErrs.push(m.params.entry.text + (m.params.entry.url ? ' ' + m.params.entry.url : ''));
    });
    const ev = async expr => {
      const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description?.split('\n')[0] || r.exceptionDetails.text);
      return r.result.value;
    };
    // Wartet, bis ein Ausdruck wahr ist (höchstens ms)
    const waitEv = async (expr, ms = 3000) => { for (let t = 0; t < ms; t += 50) { try { if (await ev(expr)) return true; } catch {} await sleep(50); } return false; };
    // Taste wie vom Benutzer: Tastendruck und Loslassen über das Protokoll
    const KEY = { Enter: [13, 'Enter', '\r'], ' ': [32, 'Space', ' '], Escape: [27, 'Escape', undefined] };
    const press = async k => {
      const [vk, code, text] = KEY[k] || [48 + +k, 'Digit' + k, k];
      await send('Input.dispatchKeyEvent', { type: 'keyDown', key: k, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk, text });
      await send('Input.dispatchKeyEvent', { type: 'keyUp', key: k, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk });
      await sleep(60);
    };
    // Mit der Maus auf ein Element klicken (Mitte des Elements)
    const clickSel = async sel => {
      const p = await ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)}); if(!e) return null; e.scrollIntoView({block:'center'}); const r=e.getBoundingClientRect(); return [r.x+r.width/2, r.y+r.height/2];})()`);
      if (!p) throw new Error('Element fehlt: ' + sel);
      for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x: p[0], y: p[1], button: 'left', clickCount: 1 });
      await sleep(150);
    };

    await send('Page.enable'); await send('Runtime.enable'); await send('Log.enable');
    await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: theme.scheme }] });
    // Erst eine Seite derselben Herkunft laden (404-Seite), Demo-Lernstand setzen, dann die App öffnen
    await send('Page.navigate', { url: base + '/__smoke_seed__' });
    await waitEv(`location.origin===${JSON.stringify(base)} && document.readyState!=='loading'`, 4000);
    await ev(`localStorage.clear(); sessionStorage.clear(); localStorage.setItem('pruefungsreif_v1', ${JSON.stringify(JSON.stringify(demoState(theme.scheme)))}); true`);
    collect = true;
    await send('Page.navigate', { url: `${base}/?smoke=${Date.now()}#start` });
    if (!await waitEv(`document.readyState==='complete' && typeof go==='function' && !!document.getElementById('views')`, 6000)) fail('App startet nicht');
    await sleep(400);

    // 1) Fenster: Überschriften, Scrollen, Hauptknöpfe – je Bereich über go('<id>')
    for (const v of VIEWS) {
      await ev(`go(${JSON.stringify(v)})`); await sleep(600);
      for (const m of await ev(LAYOUT(v))) fail(`Bereich ${v}: ${m}`);
    }

    // 2) Einmal je Lauf: Bedienabläufe mit Demo-Lernstand
    if (withFlow) {
      // 2a) Übungsrunde: Fokus auf „Los geht’s“, dann nur Tasten (Leertaste aufdecken, 1–4 bewerten)
      await ev(`go('ueben')`); await sleep(400);
      await ev(`document.getElementById('pStart').focus()`);
      await press('Enter');
      if (!await waitEv(`!!(Practice.queue.length && document.querySelector('#view-ueben .p-session:not(.cx-session):not(.case-session)'))`)) fail('Übung: Runde startet nicht');
      else {
        const n0 = await ev('Practice.queue.length');
        if (n0 !== 5) fail(`Übung: Runde hat ${n0} statt 5 Begriffen`);
        for (let i = 0; i < 60; i++) {
          const s = await ev(`(()=>({on:Practice.idx<Practice.queue.length && !!document.querySelector('#view-ueben .p-session:not(.cx-session):not(.case-session)'), deep:!!Practice.deep, shown:!!(Practice.deep&&Practice.deep.shown), rev:!!Practice.revealed}))()`);
          if (!s.on) break;
          await press(s.deep ? (s.shown ? '1' : ' ') : (s.rev ? '3' : ' '));
        }
        if (!await waitEv(`/geschafft|beendet/i.test(document.querySelector('#view-ueben #title-ueben')?.textContent||'')`)) fail('Übung: kein Ergebnis');
        else if (!/5 Begriffe geübt/.test(await ev(`document.querySelector('#view-ueben .view-lead')?.textContent||''`))) fail('Übung: Ergebnis nennt nicht 5 Begriffe');
      }

      // 2b) Prüfungssimulation: Start per Tastatur, dann Gewusst/Nicht gewusst (1/2) und Weiter (Enter) bis zum Protokoll
      await ev(`go('pruefung')`); await sleep(400);
      await ev(`document.getElementById('exStart').focus()`);
      await press('Enter');
      if (!await waitEv(`Exam.active()`)) fail('Prüfung: Simulation startet nicht');
      else {
        for (let i = 0; i < 400; i++) {
          const s = await ev(`(()=>{ if(!Exam.active()) return {done:true}; const b=[...document.querySelectorAll('main button')].filter(x=>x.offsetParent).map(x=>x.innerText).join('|'); return {done:false, paused:!!Exam.run.pausedAt, ans:/ewusst/.test(b)}; })()`);
          if (s.done) break;
          if (s.paused) { fail('Prüfung: Simulation bleibt pausiert'); break; }
          await press(s.ans ? (i % 3 === 0 ? '1' : '2') : 'Enter');
        }
        if (!await waitEv(`/Prüfungsprotokoll/.test(document.getElementById('title-pruefung')?.textContent||'')`)) fail('Prüfung: kein Protokoll');
        else {
          // Begriff im Protokoll öffnet ein Sheet, Escape schließt es
          if (!await ev(`!!document.querySelector('[data-ex-card]')`)) fail('Prüfung: Protokoll ohne Begriffe');
          else {
            await clickSel('[data-ex-card]');
            if (!await waitEv(`!!document.querySelector('#overlayRoot .sheet-backdrop:not(.closing)')`, 2000)) fail('Prüfung: Begriff im Protokoll öffnet kein Sheet');
            await press('Escape');
            if (!await waitEv(`!document.querySelector('#overlayRoot .sheet-backdrop:not(.closing)')`, 2000)) fail('Prüfung: Escape schließt das Sheet nicht');
            // Verweis [data-goto] im Protokoll-Sheet springt ins Lernen; danach zeigt das Protokoll dasselbe, einmalig
            const PR = `(()=>({h:document.getElementById('title-pruefung')?.textContent||'', lead:document.querySelector('#view-pruefung .view-lead')?.textContent||'', res:document.querySelector('#view-pruefung .ex-res')?.textContent||'', n:S.exams.length}))()`;
            const sb = await ev(PR);
            const cards = await ev(`document.querySelectorAll('[data-ex-card]').length`);
            let jumped = false;
            for (let i = 0; i < Math.min(cards, 12) && !jumped; i++) {
              await ev(`document.querySelectorAll('[data-ex-card]')[${i}].click()`);
              if (await waitEv(`!!document.querySelector('#overlayRoot .sheet-backdrop:not(.closing) [data-goto]')`, 1500)) {
                await clickSel('#overlayRoot .sheet-backdrop:not(.closing) [data-goto]');
                jumped = await waitEv(`current && current.id==='lernen'`, 2000);
              } else {
                await press('Escape'); await waitEv(`!document.querySelector('#overlayRoot .sheet-backdrop:not(.closing)')`, 2000);
              }
            }
            if (!jumped) fail('Verweis im Protokoll-Sheet springt nicht ins Lernen');
            else {
              await ev(`go('pruefung')`); await sleep(400);
              const sa = await ev(PR);
              if (sa.h !== sb.h) fail(`Protokoll nach Rücksprung: Überschrift „${sa.h}“ statt „${sb.h}“`);
              if (sa.lead !== sb.lead) fail('Protokoll nach Rücksprung: Zeile unter der Überschrift weicht ab');
              if (sa.res !== sb.res) fail('Protokoll nach Rücksprung: Ergebnis weicht ab');
              if (sa.n !== sb.n) fail(`Protokoll nach Rücksprung: S.exams.length ${sa.n} statt ${sb.n}`);
              await ev(`go('lernen')`); await sleep(300);
              await ev(`go('pruefung')`); await sleep(400);
              if (!await ev(`!!document.getElementById('exStart')`)) fail('Zweiter Besuch der Prüfung zeigt nicht die Einrichtung (#exStart fehlt)');
            }
          }
        }
      }

      // 2c) Lernstand sichern (exportCode), leeren, wieder laden (importCode): Karten bis auf das Feld u gleich
      const snap = `(()=>{const o={};for(const[k,v] of Object.entries(S.cards)){const{u,...r}=v;o[k]=r;}return o;})()`;
      const before = await ev(snap);
      const code = await ev('exportCode()');
      if (!String(code).startsWith('PR1.')) fail('Sicherung: Code beginnt nicht mit PR1.');
      await ev(`(S.cards={}, S.days={}, S.exams=[], save(), Object.keys(S.cards).length)`);
      const n = await ev(`importCode(${JSON.stringify(code)})`);
      const after = await ev(snap);
      const nBefore = Object.keys(before).length;
      if (n !== nBefore) fail(`Sicherung: ${n} statt ${nBefore} Begriffen geladen`);
      if (JSON.stringify(CANON(before)) !== JSON.stringify(CANON(after))) fail('Sicherung: Karten nach dem Laden nicht identisch');
    }

    // 3) Konsolenfehler und Ausnahmen der App
    for (const e of [...new Set(pageErrs)]) fail('Konsolenfehler: ' + e);
  } catch (e) {
    fail('Ablauf abgebrochen: ' + e.message);
  } finally {
    try { ws && ws.close(); } catch {}
    if (child) { try { process.kill(-child.pid, 'SIGKILL'); } catch {} live.delete(child.pid); }
    await sleep(150);
    try { rmSync(prof, { recursive: true, force: true }); } catch {}
  }
  return errs;
}

// Hauptablauf: Server, höchstens drei Chrome gleichzeitig, Zeitwächter
const { srv, base } = await startServer();
const jobs = SIZES.flatMap(size => THEMES.map(theme => ({ size, theme })));
const queue = jobs.map((j, i) => ({ ...j, withFlow: i === 0 }));
const errors = [];
const watchdog = setTimeout(() => {
  console.log(`FEHLER: Zeitüberschreitung nach ${WATCHDOG_MS / 1000} s`);
  killAll(); srv.close(); process.exit(1);
}, WATCHDOG_MS);
await Promise.all(Array.from({ length: Math.min(3, queue.length) }, async () => {
  while (queue.length) { const j = queue.shift(); errors.push(...await session(j.size, j.theme, j.withFlow, base)); }
}));
clearTimeout(watchdog);
srv.close();
killAll();
if (errors.length) {
  for (const e of errors) console.log(e);
  process.exitCode = 1;
} else {
  const sec = ((Date.now() - T0) / 1000).toFixed(1).replace('.', ',');
  console.log(`Rauchtest grün in ${sec} s: ${jobs.length} Fenster-Design-Kombinationen, Übungsrunde, Prüfungssimulation, Lernstand-Sicherung`);
}
