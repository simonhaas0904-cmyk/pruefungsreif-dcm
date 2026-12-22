# Architektur

## Laden ohne Build-Werkzeug

Alle Dateien sind klassische `<script>`-Dateien (keine ES-Module), damit `index.html` auch per Doppelklick über `file://` läuft. Top-Level-`const` und Funktionen teilen sich deshalb einen globalen Gültigkeitsbereich – Namen müssen projektweit eindeutig sein.

**Die Reihenfolge in `index.html` ist relevant:**

1. `content/terms/_init.js` legt `TERMS = []` an, jede Gebietsdatei hängt ihre Karten an. `content/changelog.js` ist reine Dokumentation der inhaltlichen Änderungen und wird nicht mehr in die App geladen.
2. `core/config.js` baut daraus `BY_ID`, `BY_TITLE`, `CLASSICS` und die Katalognummern.
3. Die übrigen Module definieren nur Funktionen und Objekte. Die Views (`Start`, `Learn`, `Practice`, `Exam`, `Progress`) werden erst in `main.js` registriert.
4. `main.js` startet die App (`init`).

Eine neue Datei wird in `index.html` eingetragen; `scripts/build.mjs` übernimmt automatisch alle dort verlinkten Stylesheets und Skripte in derselben Reihenfolge.

## CSS

Die Dateien in `src/styles/` sind nummeriert, weil die Kaskade zählt. Die Dateien ab `50-` stammen aus späteren Überarbeitungen und überschreiben frühere Regeln gezielt. Wer eine Regel ändert, sucht deshalb erst nach dem Selektor in allen Dateien.

**Zielgeräte: nur iPad und Laptop.** Es gibt keine Handy-Ansicht. Web-App-Rahmen in `59-web-shell.css` (Seitenleiste, mittiger Inhalt, 12-Spalten-Raster), je Bereich eine Datei `60–65-web-*.css`. Details, Zielgrößen und Bausteine: `docs/WEB-LAYOUT.md`. Unter 560 px zeigt `.device-hint` einen Hinweis statt der App. Neue Regeln für schmale Breiten (`max-width` unter 560 px) bitte nicht mehr anlegen.

Farben, Schriftgrößen, Abstände und Radien kommen ausschließlich aus den Tokens in `00-tokens.css` (inkl. Dunkelmodus). Palette „Midnight Neon“ (fünf Grundfarben, Rollen siehe `docs/FARBPALETTE.md`): Violett steht für richtig/sicher/Fortschritt, „nicht gewusst“ ist neutral, Rot nur für Löschen und abgelaufene Zeit; Themengebiete sind bewusst neutral.

## Speicher

- `localStorage["pruefungsreif_v1"]` – Lernstand, Tage, Prüfungsprotokolle, Einstellungen. Wird beim Speichern mit dem Stand anderer Tabs zusammengeführt (`mergeState` in `store.js`).
- `sessionStorage["pruefungsreif_session"]` – laufende Übungs- oder Prüfungssitzung, je Tab, max. 3 Tage alt (`core/session.js`). Übersteht Neuladen, nicht das Schließen des Tabs.
- Alle Zugriffe laufen über `Store` (try/catch). Ohne Speicher (privates Fenster) bleibt die App nutzbar und zeigt einen Hinweis.
- Export/Import als Code `PR1.<base64-JSON>` (`ui/import-export.js`). Seit 2.2.0 zusätzlich als **Sicherungsdatei** `pruefungsreif-sicherung-JJJJ-MM-TT.json` (JSON-Kopf + derselbe Code, `backupFileText`/`parseBackup`); Laden über die Dateiauswahl nutzt `importCode`, liest auch alte .txt-Dateien mit reinem Code.
- `settings.installHintDone`: Installationshilfe auf Start ausgeblendet (`ui/install.js`). Läuft über die normale Einstellungs-Zusammenführung.

## Lernlogik

Leitner mit 5 Stufen, Intervalle 0 / 1 / 3 / 7 / 14 / 30 Tage, „sicher“ ab Stufe 3 (`core/learning.js`). Ein Themengebiet gilt als sicher ab 80 % sicheren Begriffen (`views/progress.js`).

Seit 1.5.0 (Team-Review, Details in `docs/team-review/FORTSCHRITT.md`):
- **Höchstens ein Aufstieg pro Karte und Tag** (`r.upAt`). „Sofort sicher“ bei neuen Karten und „Kenne ich“ in Lernen (`rate(id,'mark')`) führen nur auf Stufe 2.
- **Note `'hold'`**: Prüfer-Nachfrage in Üben nicht gewusst/abgebrochen – keine Stufenänderung, morgen wieder, keine Schwachstelle.
- **Termin-Wiederholung** (`examCap`/`effDue`): Kernthemen, deren Wiederholung am/nach dem Prüfungstag läge, werden in den letzten 4 Tagen davor fällig. Berechnet beim Lesen – alle Leser nutzen `effDue(id)` statt `r.due`.
- **Tagesziel**: am Vorabend und am Prüfungstag nichts Neues; unter 7 Tagen werden Kernthemen auf die Tage bis zum Vorabend verteilt.
- **Kernpunkte** (`kp`) erzeugen in Üben einen Bewertungsvorschlag (alle → Gewusst, ≥ 60 % → Unsicher, sonst Nicht gewusst).
- **Speicher**: `S.profile` („Mein Einstieg“, Merge nach Zeitstempel `u`, im Export-Code optional). Tests: `npm test` (`scripts/test-logic.mjs`).

**Tagesziel** (`dailyPlan` in `views/progress.js`): neue Begriffe je nach Abstand zur Prüfung – ohne Termin 15/Tag; unter 7 Tagen nur Kernthemen und „Aktuelle Lage“ (80/20), verteilt auf die Tage vor der Prüfung, max. 60; 7–30 Tage Kernthemen in der ersten Hälfte und der Rest bis eine Woche vorher, max. 30 (darüber max. 20); am Prüfungstag nur fällige Kernthemen. Neu + fällig höchstens 60 pro Tag, gekürzt werden nur Nicht-Kernthemen. Gerechnet wird vom Stand am Tagesbeginn (`first` = Tag des ersten echten Lernens, gesetzt in `rate()`), damit ein erledigtes Ziel nicht wieder wächst.

**Prüfungssimulation** (`views/exam.js`): Modus „Prüfung“ endet nach `EXAM_CAP` (25) Begriffen oder `EXAM_MIN` (30) Minuten, Modus „Auf Zeit“ läuft 10/20/30 Minuten. Jeder Begriff ist eine Kachel-Kette (Begriff → Nachfrage → Vertiefung) aus der Prüfungsfassung `p` der Karte.

## Website, Offline und Installierbarkeit

`npm run build` erzeugt `dist/site/` – **dieser Ordner wird gehostet**, nicht der Projektordner (dort wären es über 60 Einzeldateien).

- `index.html`: alles gebündelt (Stile, Schrift, Inhalte, Skripte); `IS_BUILD` ist hier `true`.
- `manifest.webmanifest` + `icons/`: Name, Farben, Icons für „Zum Home-Bildschirm“ (Quelle: `src/pwa/`, `src/icons/`).
- `sw.js`: Service Worker (Quelle: `src/pwa/sw.js`). Seite zuerst aus dem Netz, offline aus dem Cache. Die Cache-Version ist ein Hash der Seite – nach jedem Build lädt die App beim nächsten Online-Start die neue Fassung.

**Update-Hinweis (seit 2.1.0, Erkennung seit 2.7.1):** Der Build setzt `BUILD_ID` in der Seite auf denselben Hash wie die Cache-Version des Service Workers. `checkStaleBuild()` in `main.js` holt `sw.js` ohne Cache und vergleicht den Hash im Cache-Namen mit der eigenen `BUILD_ID`; weicht er ab, läuft eine ältere Fassung und `showUpdateBar()` zeigt „Neue Version verfügbar · Neu laden“ (laufende Sitzung wird vorher gesichert). Geprüft wird nach dem Registrieren (load), beim Zurückholen der App (visibilitychange, zusammen mit `reg.update()`) und bei `controllerchange` (Listener sofort angemeldet). Höchstens alle 5 s, offline passiert nichts. Bis 2.7.0 wurden nur Cache-Namen verglichen – das verpasste den Fall, dass der neue Service Worker schon vor „load“ übernommen hatte und der Browser die alte Seite aus seinem HTTP-Cache lieferte. Der Service Worker holt Seitenaufrufe seit 2.7.1 mit `cache:'no-cache'`.

**App-Begriffe erklären (seit 2.1.0):** `helpTip('Begriff')` (ui/glossary.js) erzeugt einen kleinen ?-Knopf, der die Erklärung aus `APP_HELP` im selben Popover wie die Abkürzungen zeigt. Neue Schlüssel immer in `APP_HELP` eintragen (Test prüft das). Herkunftstexte stehen zentral in `HERKUNFT` und `KERN_QUELLE` (core/config.js).

Der Service Worker wird nur im Build registriert (`registerOffline` in `main.js`), damit in der Entwicklung nie eine alte Fassung aus dem Cache kommt. Lokal testen: `npm run dev`, dann http://localhost:8080/dist/site/.

Sobald es Lernfortschritt gibt, bittet die App den Browser per `navigator.storage.persist()`, den Speicher nicht automatisch zu löschen (`requestPersistence`). Auf dem iPad schützt zusätzlich das Installieren auf dem Home-Bildschirm vor der 7-Tage-Löschung von Safari.

## Fallaufgaben (2.7.0)

`src/content/cases.js` (L2) liefert `CASES` – 16 Fälle mit je 4 Fragen. Die Übung steckt in `ui/cases.js` (`Cases`, gebaut wie `Contrast`): ein Fall = eine Runde, Ausgangslage einklappbar über jeder Frage, aufdecken → Musterlösung und Karten-Chips (öffnen die Karte im Sheet, ohne die Runde zu verlassen), bewerten „Unsicher“/„Gut beantwortet“ (Tasten 1/2). Keine Leitner-Wirkung. „Unsicher“ schreibt die verlinkten Karten mit Tagesnummer in `S.settings.caseWeak`; `weakIds()` nimmt sie für `CASE_WEAK_DAYS` (21) Tage zu den Schwachstellen, `Practice.commit()` löscht den Eintrag, sobald die Karte in Üben gewusst wird. `S.settings.casesDone` merkt gelöste Fälle; `casePick()` nimmt ungelöste zuerst. Einstieg: Karte „Fall lösen“ in der Üben-Einrichtung (`casesSetupHTML()`).

## Abgrenzen mit Unterschied-Antworten (2.6.0)

`src/content/contrasts.js` (L1) liefert `CONTRASTS` – 41 redaktionelle Paare mit Kern-Unterschied `k`, Merkmalsvergleich `m` und Denkfehler `f`. `cxPairs()` in `ui/contrast.js` fügt sie zu den automatisch gebildeten Paaren hinzu (vorhandene Paare bekommen `cur`, Reihenfolge a/b wie in der Datei). `cxPick()` bewertet Paare mit `cur` deutlich höher; die Begrenzung `CX_FU_MAX` gilt nur noch für Paare mit bloßer Prüfer-Nachfrage. Nach dem Aufdecken zeigt `curHTML()` Kern-Unterschied, Vergleichstabelle und Denkfehler; die beiden Karten stehen eingeklappt darunter. `check-content.mjs` validiert die Datei.

## Üben: „Ich hänge“ und Hörmodus (2.5.0)

- **L3 „Ich hänge“** (`views/practice.js`, `hintSteps(t)`): vor dem Aufdecken bis zu zwei Anstöße – 1. erster Kernpunkt `kp[0]` (ohne Kernpunkte: erste Hälfte der Kernaussage mit „…“), 2. Praxisbeispiel `x`. Taste `H`. `Practice.help` zählt die Stufen der aktuellen Karte. Mit Hilfe sind „Gewusst“/„Sofort sicher“ gesperrt; Tasten 3/4 und Wischen nach rechts werden zu „Unsicher“ (2), `suggestedGrade()` höchstens 2. Ergebnis bekommt `help:1`, das Rundenende zeigt „Mit Hilfe: n“. Nicht beim Aufwärmen und nicht in der Simulation (dort gibt es das Gerüst).
- **L4 Hörmodus** (`ui/speech.js`, `views/practice.js`): reine Ausgabe über `speechSynthesis`, nichts wird aufgenommen. Nur sichtbar, wenn eine deutsche Stimme da ist (`speechOK()`). Ablauf je Karte: `listenRun()` liest die Frage → Denkpause mit Balken (10/20/30 s) → `reveal()` → `listenSay()` liest `p.a` bzw. die Kernaussage. Prüfer-Nachfragen laufen genauso. Bewertung: drei große Knöpfe oder „Weiter ohne Bewertung“ (`hold()` → `rate(id,'hold')`, im Ergebnis `g:0`, zählt nicht in die Prozentzahl). `speechText()` schreibt Abkürzungen aus `ABBR` aus (ohne Klammerzusatz) und glättet →, –, /, §. Einstellungen › Hörmodus: Stimme, Tempo, Denkpause in `S.settings.speech`. `listenStop()` bei Kartenwechsel, Rundenende und Verlassen des Tabs; der Schalter `cfg.listen` wird nach dem Neuladen nicht wiederhergestellt (Vorlesen braucht eine Nutzergeste).

## Teilen: Lerngruppe und App weitergeben (2.4.0)

- `APP_URL` (config.js) ist die feste Adresse aus G1. QR-Code und Lerngruppen-Links zeigen immer dorthin, auch aus dem Artefakt oder der Einzeldatei.
- **Lerngruppen-Runde** (`ui/group.js`): Der Link `APP_URL#runde=1.<u|p>.<Optionen>.<Codes>` enthält die ganze Runde, es gibt keinen Server. `cardCode(id)` = 5 Zeichen FNV-1a der Karten-ID, also unabhängig von der Version; unbekannte Codes werden übersprungen, höchstens `GROUP_MAX` Begriffe. Üben: `Practice.start(ids,{group:true})`. Prüfung: `Exam.startGroup(ids,{mode,min,examiner})` → `run.fixed` (feste Folge in `draw()`), ohne Gesprächsfluss und ohne Köder aus dem eigenen Einstieg. Am Ende `groupTalkHTML()`: die bis zu 3 eigenen unsichersten Begriffe, kein Vergleich. Der Hash wird beim Start (`takeGroupHash` in main.js) und bei `hashchange` gelesen und danach durch den Bereich ersetzt. Weil die installierte App auf dem iPad einen eigenen Speicher hat, gibt es zusätzlich „Runde einer Lerngruppe öffnen“ zum Einfügen des Links (`openGroupPaste`).
- **App weitergeben** (`ui/share-app.js`, `ui/qr.js`): eigener QR-Encoder (Byte-Modus, Level M, Version 1–6, Maskenwahl nach Norm), getestet mit dem QR-Leser von macOS (CoreImage) für Version 1–6 und am Bildschirmfoto. Farben über `--qr-dark`/`--qr-light`, in beiden Themen schwarz auf weiß. Das Plakat ist ein eigenes Element `#printPoster`, das nur `@media print` zeigt; im Artefakt gibt es keinen Druckknopf.

## Optimierungsrunde (2.9.0)

- **Start:** `noticesHTML()` steht über der Tagesaufgabe (nur Fortsetzen-Leiste, Vorabend/Prüfungstag), `extrasHTML()` darunter (Installationskarte, „Außerdem“).
- **Einrichtung unter 1024 px:** In Üben und Prüfung löst `display:contents` die Seitenspalte auf; die Startkarte klebt als einzeilige Leiste unten.
- **Protokoll:** `Exam.finish()` wertet aus und speichert, `Exam.drawResult()` zeichnet nur. Begriffe öffnen die Karte im Sheet; `run.back` zeigt das Protokoll nach einem Sprung ins Lernen einmalig wieder.
- **Suche:** Findet `knQueryPlain` nichts, versucht `knQuery` erst das Fachwort aus `KN_SYN`, dann den Vergleich ohne Leerzeichen (`knSqMatch`).
- **Rauchtest:** `node scripts/smoke.mjs` prüft Bereiche, Hauptknöpfe und Abläufe in drei Fenstergrößen.
