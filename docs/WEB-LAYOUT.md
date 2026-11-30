# Web-Layout (ab Version 1.8.0)

Prüfungsreif ist eine **Web-App für iPad und Laptop**. Es gibt keine Handy-Ansicht (unter 560 px erscheint ein Hinweis).
Ziel des Umbaus 1.8.0: weg von der „gestreckten Handy-App“ hin zu einem echten Web-Layout – Inhalte nebeneinander statt untereinander, Flächen mit klarer Aufgabe, alles mittig im Fenster.

## Zielgrößen (immer alle prüfen)

| Gerät | Fenster (CSS-px) | Seitenleiste |
|---|---|---|
| Laptop groß | 1440 × 900, 1680 × 1050 | breit (248 px) |
| Laptop klein | 1280 × 800 | breit (224 px) |
| iPad quer | 1180 × 820, 1024 × 768 | breit (224 px) |
| iPad hochkant | 820 × 1180, 768 × 1024 | schmal (92 px, Symbol über Text) |

Hell- und Dunkelmodus müssen beide funktionieren (der Bereich Prüfung ist immer dunkel).

## Rahmen (fest, `src/styles/59-web-shell.css`)

```
.app  (Raster, max. 1560 px, mittig)
 ├─ aside.sidebar   Marke · Navigation (#tabbar) · Einstellungen unten
 └─ .main-col → main#main (max. 1200 px, mittig) → #views → section.view#view-<id>
```

Die alte App-Leiste oben gibt es nicht mehr. Die Seitenleiste bleibt auch in Sitzungen sichtbar (Üben und Prüfung pausieren beim Verlassen und lassen sich fortsetzen). `body.in-session` ist während einer Sitzung gesetzt.

### Bausteine

- `.view-head` / `.page-head` – Titel (`h1.view-title`) und Lead links, `.page-actions` rechts.
- `.wgrid` – 12-Spalten-Raster, Kinder mit `.c-3 … .c-12`. Unter 1024 px werden `.c-3`–`.c-6` zu Hälften, `.c-7`–`.c-9` zu voller Breite.
- `.wcard` – Fläche mit `.wcard-head` (h2 + optionale Aktion rechts).
- `.focus-col` – ruhige, mittige Spalte (max. 860 px).
- Vorhandene Komponenten weiter nutzen: `.btn`, `.btn.primary`, `.chip`, `.seg`, `.option-list`, `.toggle`, `.tile`, `.sbar`/`stackBar()`, `.kpi`, `.stat`, `.list`/`.list-row`, `.flash`, `.rate-grid`, `ico()`.

## Konzept je Bereich

**Start (Dashboard)** – Hinweise (Sitzung fortsetzen, Mein Einstieg, Sichern) als schmale Leiste oben. Darunter Raster: „Heute dran“ groß mit „Jetzt üben“ | Prüfungstermin mit Countdown. Dann Kennzahlen nebeneinander. Dann Schnellzugriffe als Kacheln (Prüfung simulieren, Mein Einstieg, Lernen …) statt iOS-Liste.

**Lernen (Nachschlagen)** – Zwei-Spalten-Ansicht (Master-Detail) ab 1024 px: links Suche, Filter und Begriffsliste (eigene Scrollfläche), rechts der ausgewählte Begriff mit Antwort und „Kenne ich / Nochmal üben“. Pfeiltasten wechseln den Begriff. Darunter (iPad hochkant) darf es die bisherige Aufklapp-Liste bleiben.

**Üben** – Einrichtung: Optionen links (breit), rechts eine klebende Zusammenfassung „Deine Runde“ mit Start-Button. Sitzung: Karte in der Hauptspalte, rechts Seitenspalte mit Rundenfortschritt, Tastenkürzeln und Beenden. Ergebnis als Raster.

**Prüfung** – Einrichtung wie Üben (Optionen | Zusammenfassung + Start). Sitzung: Gesprächskette links, rechts klebend Timer-Ring, Fragenzähler, Pause/Beenden, Prüferhinweise. Protokoll als Raster (Ergebnis | Verlauf).

**Fortschritt** – Kennzahlen-Reihe, dann Themengebiete | Aktivität + Wiederholungen, dann Schwachstellen | Simulationen.

**Dialoge** – mittig, Breite passend zum Inhalt (Einstellungen breiter, ggf. zweispaltig), Einführung als ruhiger Dialog.

### Dialoge

`openSheet(titel, element, {size, foot, cls, onClose})` – `size`: `'s'` (≈ 420 px), `'m'` (Standard, ≈ 680 px), `'l'` (≈ 860 px), `'xl'` (≈ 1000 px); `foot`: Element für die Fußzeile (bleibt stehen, nur der Inhalt scrollt). In Einstellungen-ähnlichen Dialogen `setRow()` aus `settings.js` nutzen (links Titel/Erklärung, rechts Bedienung).

### Screenshots

`node scripts/shot.mjs --view <id> --w 1440 --h 900 --out x.png` (Chrome headless, Demo-Lernstand, siehe Kopf der Datei). Mehrere Aufrufe dürfen parallel laufen.

## Regeln fürs Team

- Jede Person ändert **nur ihre Dateien** (siehe Aufteilung). Stile für den eigenen Bereich in die eigene Datei `6x-web-*.css`, mit `#view-<id>` eingegrenzt. Ältere Stildateien (00–59) nicht ändern – bei Bedarf in der eigenen Datei überschreiben.
- Keine neuen Handy-Regeln (`max-width` unter 560 px).
- Bestehende Funktionen, IDs, Tastenkürzel, Barrierefreiheit (Fokus, aria-Attribute, Screenreader-Texte) und Texte erhalten; Logik nicht ändern.
- Prüfen mit `npm test` und `node scripts/shot.mjs` (Screenshots, siehe Kopf der Datei). `npm run build` macht nur die Projektleitung.

| Bereich | Dateien |
|---|---|
| Rahmen, Tokens, Navigation | Projektleitung: `index.html`, `src/styles/00–59`, `core/*`, `main.js` |
| Start | `views/start.js`, `ui/exam-day.js`, `60-web-start.css` |
| Lernen | `views/learn.js`, `61-web-learn.css` |
| Üben | `views/practice.js`, `62-web-practice.css` |
| Prüfung | `views/exam.js`, `63-web-exam.css` |
| Fortschritt | `views/progress.js`, `64-web-progress.css` |
| Dialoge | `ui/overlays.js`, `settings.js`, `onboarding.js`, `about.js`, `profile.js`, `glossary.js`, `import-export.js`, `datepicker.js`, `40-sheets.css`, `41-onboarding.css`, `42-about.css`, `65-web-overlays.css` |
