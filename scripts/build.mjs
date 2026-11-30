// Baut index.html + alle verlinkten CSS/JS-Dateien zu gebündelten Ausgaben:
//   dist/site/                    die Website zum Hosten (index.html + Manifest + Service Worker + Icons)
//   dist/pruefungsreif-dcm.html   eine einzelne Datei zum Weitergeben/Öffnen ohne Server (ohne Offline-Modus)
//   dist/artifact.html            wie oben, ohne Dokumentgerüst (für ein Claude-Artefakt)
// Aufruf: node scripts/build.mjs   (keine Abhängigkeiten nötig)
import { readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync, readdirSync } from 'node:fs';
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

let html = read('index.html');
const styles = [], scripts = [];

html = html
  .replace(/^\s*<!--[^]*?-->\n/gm, '')
  .replace(/(<link rel="icon" href=")([^"]+)"/, (_, a, p) => `${a}${dataURI(p)}"`)
  .replace(/^\s*<link rel="stylesheet" href="([^"]+)">\n/gm, (_, p) => { styles.push(p); return ''; })
  .replace(/^\s*<script src="([^"]+)"><\/script>\n/gm, (_, p) => { scripts.push(p); return ''; });

const css = styles.map(p => `/* ${p} */\n` + inlineUrls(read(p), p)).join('\n');
// Jede Quelldatei beginnt mit 'use strict'; im Bundle reicht es einmal am Anfang.
const js = "'use strict';\n" + scripts.map(p => `/* ${p} */\n` + read(p).replace(/^'use strict';\n/m, '')).join('\n');

const bundle = (h, script) => h
  .replace('</head>', `<style>\n${css}</style>\n</head>`)
  .replace('</body>', `<script>\n${script.replaceAll('</script', '<\\/script')}</script>\n</body>`);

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
const version = createHash('sha256').update(siteHtmlDev).digest('hex').slice(0, 10);
if (!siteHtmlDev.includes("const BUILD_ID = 'dev';")) throw new Error('BUILD_ID nicht gefunden (core/config.js)');
const siteHtml = siteHtmlDev.replace("const BUILD_ID = 'dev';", `const BUILD_ID = '${version}';`);
writeFileSync(join(SITE, 'index.html'), siteHtml);
// Lizenztext der eingebetteten Schrift mit ausliefern (SIL OFL verlangt ihn bei Weitergabe); in „Über diese App“ verlinkt
copyFileSync(join(ROOT, 'src/fonts/OFL-LICENSE.txt'), join(SITE, 'LICENSE-Inter-OFL.txt'));
writeFileSync(join(SITE, 'manifest.webmanifest'), read('src/pwa/manifest.webmanifest').replaceAll('../icons/', 'icons/'));
const assets = ['./', 'manifest.webmanifest', ...icons.map(f => 'icons/' + f)];
writeFileSync(join(SITE, 'sw.js'), read('src/pwa/sw.js').replace('__VERSION__', version).replace('__ASSETS__', JSON.stringify(assets)));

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
