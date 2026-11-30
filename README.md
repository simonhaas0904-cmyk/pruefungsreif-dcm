# Prüfungsreif DCM

Inoffizielle Lernhilfe für die mündliche Prüfung im Studiengang Digital Commerce Management (DHBW Mannheim), weitergegeben vom DCM-Jahrgang 2023 (Abschluss 2026) an den Jahrgang 2024 (Abschluss 2027). Nutzung freiwillig, keine Gewähr. Kein Angebot der DHBW; maßgeblich sind Vorlesung, Skripte und Prüfungsordnung.

**App öffnen:** https://simonhaas0904-cmyk.github.io/pruefungsreif-dcm/

272 Begriffe in 11 Themengebieten, Karteikasten (Leitner), Active-Recall-Üben, Prüfungssimulation mit Timer und Prüfer-Nachfragen. Inhalte Stand 30.11.2026; Werte, die sich jährlich ändern, stehen mit ihrem Stand in der Karte, Stellen mit „Bitte prüfen“ vor der Prüfung nachschlagen.

## Datenschutz in einem Satz

Die App speichert deinen Lernstand nur in deinem Browser (localStorage) – es gibt keinen Server, kein Konto und kein Tracking. Ausgeliefert wird sie über GitHub Pages; dabei gilt die [Datenschutzerklärung von GitHub](https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement).

**Wichtig:** Der Lernstand hängt an der Adresse oben und am Browser. Auf dem iPad in Safari öffnen und über Teilen › „Zum Home-Bildschirm“ installieren; ab und zu unter Einstellungen › „Als Datei sichern“ eine Sicherung anlegen.

## Technik

Reines HTML/CSS/JavaScript: kein Framework, keine Abhängigkeiten, kein Server nötig. Läuft nach dem ersten Öffnen auch offline (Service Worker).

```
index.html            Einstiegspunkt für die Entwicklung (lädt alle Dateien aus src/)
src/content/terms/    Karten, eine Datei je Themengebiet – Format in docs/INHALTE.md
src/js/               core/ (Speicher, Lernlogik), ui/ (Bausteine, Dialoge), views/ (die fünf Bereiche)
src/styles/           nummeriert = Ladereihenfolge; Farben, Abstände, Radien nur über 00-tokens.css
src/pwa/              Manifest + Service Worker
scripts/              build.mjs, check-content.mjs, test-logic.mjs, frischecheck.mjs, dev-server.py
docs/                 INHALTE.md (Kartenformat, jährliche Prüfung), ARCHITEKTUR.md, FARBPALETTE.md, WEB-LAYOUT.md
```

```bash
npm run dev      # lokaler Server auf http://localhost:8080
npm test         # Logik-Tests
npm run check    # prüft alle Karten (Pflichtfelder, Verweise, Frische-Warnungen)
npm run build    # dist/site/ (Website), dist/pruefungsreif-dcm.html (eine Datei zum Weitergeben)
```

## Veröffentlichen

Jeder Push auf `main` startet `.github/workflows/pages.yml`: Tests, Inhaltsprüfung und Build laufen; nur wenn alles grün ist, wird `dist/site/` über GitHub Pages ausgeliefert. Die Adresse darf sich nie ändern, sonst verlieren alle ihren Lernstand. Geöffnete Apps zeigen nach einem Update „Neue Version verfügbar“.

Die App wird nicht weiter gepflegt. Wer sie für einen späteren Jahrgang auffrischen möchte, forkt das Repository und folgt der Checkliste in `docs/INHALTE.md` – mit neuer Adresse, also mit neuem Lernstand.

Schrift: Inter (SIL Open Font License 1.1, siehe `src/fonts/`).
