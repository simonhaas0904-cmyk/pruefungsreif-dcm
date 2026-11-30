# Inhalte pflegen

Alle Karten liegen in `src/content/terms/`, eine Datei je Themengebiet. Die Datei bestimmt nur die Ablage; maßgeblich ist das Feld `c`. `npm run check` meldet, wenn beides nicht zusammenpasst.

## Kartenformat

| Feld  | Pflicht | Bedeutung |
|-------|---------|-----------|
| `id`  | ja | dauerhafte, eindeutige Kennung. **Nie ändern** – daran hängt der Lernfortschritt. Titel dürfen sich ändern. |
| `t`   | ja | Begriff (Titel) |
| `c`   | ja | Kategorie, einer der Schlüssel aus `CAT_ORDER` in `src/js/core/config.js` |
| `d`   | ja | Antwort / Definition |
| `k`   | –  | Kernaussage; fehlt sie, gilt der erste Satz von `d` |
| `x`   | –  | Praxisbeispiel |
| `tip` | –  | Prüfungstipp |
| `n`   | –  | Prüfer-Nachfragen als `[["Frage", "Kurzantwort"], …]`, mindestens 2 |
| `p`   | –  | **Prüfungsfassung** für die Simulation: `{"a": "Kurzantwort", "n": [["Nachfrage", "Antwort", [["Vertiefung", "Antwort"]]], …]}` – siehe unten |
| `r`   | –  | verwandte Begriffe, als **Titel** (`t`) anderer Karten |
| `f`   | –  | Kernthema; Zahl = Gewicht in Übung und Simulation (wird nicht angezeigt) |
| `w`   | –  | Warnhinweis „Bitte prüfen“ mit Primärquelle (für Zahlen und Rechtsstände) |
| `chk` | –  | Prüfdatum `'JJJJ-MM'`, z. B. `'2026-11'`: wann die Zahlen/Rechtsstände zuletzt gegen die Quelle geprüft wurden; erscheint klein als „Fachlich geprüft 11/2026“ |
| `en`  | –  | `true`, wenn der Begriff englisch ist (für die Aussprache in Screenreadern) |

Die Katalognummer (z. B. `REW·012`) ergibt sich aus der Reihenfolge innerhalb der Kategorie. Neue Karten deshalb **am Ende** der jeweiligen Datei anhängen.

## Kernpunkte (`kp`)

Für jedes Kernthema (`f`) 3–5 kurze Kernaussagen als Satz oder Satzteil (keine Einzelwörter, höchstens 70 Zeichen), z. B. „Passiva zeigen die Mittelherkunft“. Sie erscheinen in Üben nach dem Aufdecken zum Abhaken; daraus schlägt die App die Bewertung vor. Nur aus dem Karteninhalt ableiten, keine Beispiele. `npm run check` warnt bei Kernthemen ohne `kp`. Leitfaden für neue Kernpunkte: `docs/team-review/kp-brief.md`.

## Prüfungsfassung (`p`)

Die Simulation zeigt nicht die lange Antwort `d`, sondern eine eigene, knappe Fassung. Ablauf: Begriff → „Gewusst“ / „Nicht gewusst“. Nicht gewusst zeigt die Kurzantwort; gewusst stellt eine zufällige Nachfrage aus `n`, und wenn diese eine Vertiefung hat und ebenfalls gewusst wurde, auch die Vertiefung. Danach geht es zum nächsten Begriff.

- `a`: 1–2 Sätze, max. 200 Zeichen – das, was man im Gespräch als Kern sagen muss
- `n`: 2–3 Nachfragen; Frage max. 90 Zeichen (mit „?“), Antwort max. 170 Zeichen
- Vertiefung (drittes Element einer Nachfrage): höchstens eine, nur wenn sie logisch auf die Antwort der Nachfrage aufbaut
- Jede Frage muss für sich verständlich sein und den Begriff nennen
- Zahlen und Rechtsstände nur so, wie sie in `d` stehen – bei Änderungen an `d` die Fassung `p` mitpflegen

Fehlt `p`, nimmt die Simulation die Kernaussage und die normalen Nachfragen `n`. `npm run check` meldet fehlende oder zu lange Prüfungsfassungen.

## Abgrenzen: Unterschied-Antworten (`src/content/contrasts.js`)

Für die wichtigsten Begriffspaare gibt es eine redaktionelle Antwort auf „Was ist der Unterschied zwischen A und B?“. Die Übung „Abgrenzen“ nimmt diese Paare bevorzugt; andere Paare bildet sie weiter automatisch aus Nachfragen und Verweisen.

```js
{a:'eigenfinanzierung', b:'fremdfinanzierung',
 k:'Kern-Unterschied in einem Satz',
 m:[['Kriterium','bei a','bei b'], …],   // 2–3 Merkmale
 f:'typischer Denkfehler'}
```

- `a`, `b`: Karten-IDs (a wird in der Frage zuerst genannt, Spalte links)
- `k`: 30–240 Zeichen · `f`: 20–200 Zeichen · jede Zelle in `m` höchstens 110 Zeichen
- Nur Aussagen, die zu den beiden Karten passen; ändern sich Karten (z. B. Rechtsstand), das Paar mitprüfen
- `npm run check` meldet unbekannte IDs, doppelte Paare, fehlende Felder und zu lange Texte

## Fallaufgaben (`src/content/cases.js`)

Fächerübergreifende Mini-Fälle für die Übung „Fall lösen“ in Üben.

```js
{id:'outdoor-expansion', t:'Titel', s:'Ausgangslage in 3–4 Sätzen',
 q:[['Frage?', 'Musterlösung', ['karten-id', …]], …]}   // 3–4 Fragen
```

- `id` ist dauerhaft (merkt, welche Fälle gelöst sind) · `s`: 80–450 Zeichen
- Frage mit „?“, höchstens 110 Zeichen · Musterlösung 40–320 Zeichen · jede Frage verweist auf mindestens eine vorhandene Karte
- Zahlen und Rechtsstände nur so, wie sie auf den Karten stehen; bei Änderungen an Karten die Fälle mitprüfen
- `npm run check` meldet unbekannte IDs, fehlende Felder und zu lange Texte

## Jährliche Aktualisierung – Checkliste

- [ ] Gebiet „Aktuelle Wirtschaftslage“ (`aktuell.js`): alle Zahlen bei der Primärquelle prüfen, die im Warnhinweis `w` steht (Destatis, EZB, Bundesagentur für Arbeit, Gemeinschaftsdiagnose, EU-Kommission)
- [ ] Alle Karten mit Feld `w` verifizieren: Rechtsstände (LkSG, AI Act, Widerrufsbutton), Schwellenwerte, Beitragssätze, Mindestlohn, Grundfreibetrag
- [ ] `node scripts/frischecheck.mjs --md` erzeugt die Liste aller Stellen mit Jahreszahlen, Prozenten, Beträgen und Fristen; geprüfte Karten bekommen `chk: 'JJJJ-MM'`. `npm run check` warnt, wenn „aktuell/derzeit“ neben einer Jahreszahl von vor mindestens einem Jahr steht – besser „Stand 2026/27“ schreiben
- [ ] `SOURCES` in `src/js/ui/about.js` auf die aktuellen Primärquellen umstellen
- [ ] `CONTENT_STAND` in `src/js/core/config.js` auf das neue Datum setzen
- [ ] Neue Themen aus euren Prüfungsprotokollen als Karte ergänzen: neue, eindeutige `id`; volles Format `d`, `x`, `n` (mind. 2 Nachfragen), `p` (Prüfungsfassung), `r`; wichtige Begriffe mit `f` als Kernthema markieren
- [ ] Jede inhaltliche Änderung in `src/content/changelog.js` eintragen (was, warum)
- [ ] `npm run check`, dann `npm run build`, dann das Artefakt aktualisieren
- [ ] Weitergeben: Link im Kurs teilen. Für eine öffentliche Veröffentlichung zusätzlich Impressum und Datenschutz-Verantwortliche ergänzen.
