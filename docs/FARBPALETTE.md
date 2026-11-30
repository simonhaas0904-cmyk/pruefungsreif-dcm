# Farbpalette „Petrol & Neon“ (ab Version 1.9.0)

Vorgabe des Nutzers (29.11.2026): drei Pflichtfarben, Neon nur als sparsamer Akzent, der durch die App führt. Ersetzt „Midnight Neon“ (1.6.0–1.8.0).
Ausgearbeitet vom Designteam: `docs/design-team/00-entscheidungen.md` (verbindlich), `01-farbsystem.md` (Rollen, Kontrasttabelle), `02-akzent-leitsystem.md` (wo Neon sitzt), `03-visual.md` (Flächen, Verläufe, Logo). Alle Werte als Tokens in `src/styles/00-tokens.css`.

| Farbe | Rolle |
|---|---|
| `#092742` Petrolblau | Hell: Text, Primär-Buttons, Seitenleiste, Hero-Flächen. Dunkel: Kartenfläche; Grund ist die tiefere Stufe `#03172D` |
| `#FBFBFA` Geisterweiß | Hell: Seitengrund. Dunkel: Text, Primär-Buttons |
| `#D2F000` Neon Birnengrün | Leitsystem: genau **eine** Hauptaktion pro Screen (`.btn.cta`), 3-px-Strich am aktiven Navigationspunkt, Fokus im Dunkeln, Nachfrage in der Prüfung. Nie als Text/Linie auf Hell (1,25 : 1) |

## Abgeleitet
- Petrol-Türkis (OKLCH-Mitte zwischen Petrol und Neon) = richtig/sicher/Fortschritt (`--pos`): hell `#006D63`, dunkel `#63CCBE`; „lernend“ `#4D9C92`/`#46968B`.
- Petrol-Leiter `--petrol-950 … --petrol-50`, Verläufe `--grad-side`, `--grad-hero`, `--grad-mist`.
- Rot (`#C8102E`/`#F87171`) nur für Löschen und abgelaufene Zeit.

## Regeln
- Neon-Budget je Screen: eine Neon-Fläche (Petrol-Text darauf, 11,7 : 1) + höchstens zwei kleine Wegmarken auf Petrol/dunkel. Vorrang auf Start: Fortsetzen › Aufwärmen › Jetzt üben › Termin wählen (start.js).
- Kein Neon auf Bewertungen, Datenbalken, Fehlern, Löschen, Fließtext.
- Aufleuchten nur einmal (`.neon-once`, 700 ms), bei reduzierter Bewegung aus.
