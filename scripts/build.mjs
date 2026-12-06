// Baut index.html + alle verlinkten CSS/JS-Dateien zu gebündelten Ausgaben:
//   dist/site/                    die Website zum Hosten (index.html + Manifest + Service Worker + Icons)
//   dist/pruefungsreif-dcm.html   eine einzelne Datei zum Weitergeben/Öffnen ohne Server (ohne Offline-Modus)
//   dist/artifact.html            wie oben, ohne Dokumentgerüst (für ein Claude-Artefakt)
// Aufruf: node scripts/build.mjs   (keine Abhängigkeiten nötig; --roh = ohne Verkleinerung, zum Fehlersuchen)
import vm from 'node:vm';
import { minifyJs, minifyContent, minifyCss, usedFontFaces } from './minify.mjs';
import { readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(join(ROOT, p), 'utf8');
const MIME = { woff2: 'font/woff2', svg: 'image/svg+xml', png: 'image/png' };
// Datei als data:-URI, damit das Bundle ohne Nachbardateien funktioniert (Schriften, Icons)
const dataURI = p => `data:${MIME[p.split('.').pop()]};base64,${readFileSync(join(ROOT, p)).toString('base64')}`;
// url("../fonts/x.woff2") in einer CSS-Datei relativ zu deren Ordner auflösen und einbetten
const inlineUrls = (css, cssPath) => css.replace(/url\("([^"]+)"\)/g, (_, u) => `url("${dataURI(posix.join(posix.dirname(cssPath), u))}")`);

const RAW = process.argv.includes('--roh');
let html = read('index.html');
const styles = [], scripts = [];

html = html
  .replace(/^\s*<!--[^]*?-->\n/gm, '')
  .replace(/(<link rel="icon" href=")([^"]+)"/, (_, a, p) => `${a}${dataURI(p)}"`)
  .replace(/^\s*<link rel="stylesheet" href="([^"]+)">\n/gm, (_, p) => { styles.push(p); return ''; })
  .replace(/^\s*<script src="([^"]+)"><\/script>\n/gm, (_, p) => { scripts.push(p); return ''; });

// Einrückung im Markup: Zeilenumbruch + Leerzeichen rendern wie ein Leerzeichen, daher gefahrlos (kein <pre>/<textarea> in index.html)
if (!RAW) html = html.replace(/\n[ \t]+/g, '\n');

// Verkleinern (scripts/minify.mjs): nur Kommentare und Leerraum, Inhaltsdateien als kompaktes JSON. Dateimarker bleiben zur Orientierung.
const jsOf = p => { const src = read(p).replace(/^'use strict';\n/m, ''); return RAW ? src : p.startsWith('src/content/') ? minifyContent(src, p) : minifyJs(src, p); };
// Schriftschnitte, deren unicode-range kein Zeichen aus Inhalten und Markup abdeckt, fallen weg (Inter latin-ext: ~110 KB,
// solange keine Karte ein Zeichen wie „ł“ enthält). Kommt so ein Zeichen dazu, ist der Schnitt automatisch wieder dabei.
const shownText = html + scripts.filter(p => p.startsWith('src/content/')).map(read).join(''); // UI-Code bewusst nicht: KN_FOLD enthält ş nur zum Umwandeln
const cssAll = styles.map(p => `/* ${p} */\n` + inlineUrls(RAW ? read(p) : minifyCss(read(p)), p)).join('\n');
const css = RAW ? cssAll : usedFontFaces(cssAll, shownText);
// Jede Quelldatei beginnt mit 'use strict'; im Bundle reicht es einmal am Anfang.
const js = "'use strict';\n" + scripts.map(p => `/* ${p} */\n` + jsOf(p)).join('\n');
new vm.Script(js, { filename: 'bundle.js' });   // Syntaxfehler im Bundle → Build bricht ab, bevor etwas geschrieben wird

const bundle = (h, script) => h
  // Ersetzungsfunktionen statt Strings: sonst würden $&, $' usw. im Code als Ersetzungsmuster ausgewertet
  .replace('</head>', () => `<style>\n${css}</style>\n</head>`)
  .replace('</body>', () => `<script>\n${script.replaceAll('</script', '<\\/script')}</script>\n</body>`);

// Einzeldatei: Manifest und Touch-Icon bräuchten Nachbardateien – weglassen
const out = bundle(html.replace(/^\s*<link rel="(apple-touch-icon|manifest)"[^>]*>\n/gm, ''), js);

// Website: Pfade auf die Ordnerstruktur von dist/site umstellen, Offline-Modus einschalten
const SITE = join(ROOT, 'dist/site');
rmSync(SITE, { recursive: true, force: true });
mkdirSync(join(SITE, 'icons'), { recursive: true });
const siteHtmlDev = bundle(
  html.replace('href="src/icons/icon-180.png"', 'href="icons/icon-180.png"').replace('href="src/pwa/manifest.webmanifest"', 'href="manifest.webmanifest"'),
  js.replace('const IS_BUILD = false;', 'const IS_BUILD = true;'));
const icons = readdirSync(join(ROOT, 'src/icons'));
icons.forEach(f => copyFileSync(join(ROOT, 'src/icons', f), join(SITE, 'icons', f)));
// Cache-Version = Inhalts-Hash: jede Änderung an der App lädt beim nächsten Online-Start neu.
// Dieselbe Kennung steht als BUILD_ID in der Seite – daran erkennt eine offene ältere Seite, dass es eine neuere gibt (Update-Hinweis).
// Auch Service Worker und Manifest fließen ein: ändert sich nur deren Logik, gibt es trotzdem eine neue Version.
const version = createHash('sha256').update(siteHtmlDev).update(read('src/pwa/sw.js')).update(read('src/pwa/manifest.webmanifest')).update(Buffer.concat(icons.map(f => readFileSync(join(ROOT, 'src/icons', f))))).digest('hex').slice(0, 10);
if (!siteHtmlDev.includes("const BUILD_ID = 'dev';")) throw new Error('BUILD_ID nicht gefunden (core/config.js)');
const siteHtml = siteHtmlDev.replace("const BUILD_ID = 'dev';", `const BUILD_ID = '${version}';`);
writeFileSync(join(SITE, 'index.html'), siteHtml);
// Lizenztext der eingebetteten Schrift mit ausliefern (SIL OFL verlangt ihn bei Weitergabe); in „Über diese App“ verlinkt
copyFileSync(join(ROOT, 'src/fonts/OFL-LICENSE.txt'), join(SITE, 'LICENSE-Inter-OFL.txt'));
writeFileSync(join(SITE, 'manifest.webmanifest'), read('src/pwa/manifest.webmanifest').replaceAll('../icons/', 'icons/'));
// Vorab in den Offline-Cache: Seite, Manifest und die kleinen Icons, auf die Seite oder Manifest verweisen.
// Große Icons (512 px, nur für den Installationsdialog) holt der Browser bei Bedarf selbst – spart Datenvolumen bei jeder neuen Version.
const manifestText = read('src/pwa/manifest.webmanifest');
const assets = ['./', 'manifest.webmanifest', ...icons
  .filter(f => (html.includes('icons/' + f) || manifestText.includes('icons/' + f)) && statSync(join(ROOT, 'src/icons', f)).size <= 32 * 1024)
  .map(f => 'icons/' + f)];
const sw = read('src/pwa/sw.js').replace('__VERSION__', version).replace('__ASSETS__', JSON.stringify(assets));
// main.js (checkStaleBuild) liest den Hash so aus sw.js – muss passen, sonst gibt es keinen Update-Hinweis
if (/pruefungsreif-([0-9a-f]{6,})/.exec(sw)?.[1] !== version || sw.includes('__')) throw new Error('sw.js: Cache-Name/Platzhalter passen nicht');
new vm.Script(sw, { filename: 'sw.js' });
writeFileSync(join(SITE, 'sw.js'), sw);

// Artefakt-Variante: Die Plattform legt selbst <!doctype>/<html>/<head>/<body> um die Seite,
// deshalb hier nur der Inhalt (Meta, Stile, Markup, Skripte) ohne eigenes Dokumentgerüst.
const fragment = out
  .replace(/^<!doctype html>\n<html lang="de">\n<head>\n/, '')
  .replace('</head>\n<body>\n', '')
  .replace(/<\/body>\n<\/html>\n?$/, '');

mkdirSync(join(ROOT, 'dist'), { recursive: true });
writeFileSync(join(ROOT, 'dist/pruefungsreif-dcm.html'), out);
writeFileSync(join(ROOT, 'dist/artifact.html'), fragment);
console.log(`dist/pruefungsreif-dcm.html – ${styles.length} Stylesheets, ${scripts.length} Skripte, ${(out.length / 1024).toFixed(0)} KB`);
console.log(`dist/artifact.html          – dasselbe ohne Dokumentgerüst, zum Veröffentlichen als Artefakt`);
console.log(`dist/site/                  – Website zum Hosten (Offline-Version ${version}, ${assets.length} Dateien im Cache)`);
