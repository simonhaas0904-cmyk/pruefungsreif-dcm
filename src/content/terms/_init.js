/* ============ INHALTE ============
   Jede Karte: {id, t (Begriff), c (Kategorie), f (Kernthema; Zahl = Gewicht in Übung und Simulation, wird nicht angezeigt),
   d (Antwort), k (Kernaussage, optional), x (Praxisbeispiel), tip (Prüfungstipp), n (Prüfer-Nachfragen [[Frage, Kurzantwort]]),
   r (verwandte Begriffe, per Titel), w (Warnhinweis: bitte prüfen), kp (Kernpunkte: 3–5 Kernaussagen zum Abhaken, für Kernthemen),
   p (Prüfungsfassung {a: Kurzantwort, n: [[Nachfrage, Antwort, [[Vertiefung, Antwort]]?]]}, siehe docs/INHALTE.md),
   chk (optional: Monat der letzten fachlichen Prüfung als 'JJJJ-MM', erscheint klein als „Fachlich geprüft MM/JJJJ“)}
   "id" ist dauerhaft: Titel dürfen geändert werden, der Lernfortschritt bleibt erhalten.
   Neue Karten: einfach mit neuer, eindeutiger id anhängen. */
'use strict';
const TERMS = [];   /* jede Datei in content/terms/ hängt ihre Karten an */
