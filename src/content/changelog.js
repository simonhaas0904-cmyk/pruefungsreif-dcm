/* Inhaltliche Änderungen: s = Sprint, card = Begriff, what = Änderung, why = Begründung */
const CHANGELOG = [
  {
    "s": 3,
    "card": "Besonderer und allgemeiner Kündigungsschutz",
    "what": "Kategorie vwl → recht",
    "why": "Arbeitsrecht gehört fachlich zu Wirtschaftsrecht, nicht zu VWL; wird in Prüfungen zusammen mit Kündigung/Abmahnung gefragt."
  },
  {
    "s": 3,
    "card": "Kapitalgesellschaften",
    "what": "Kategorie finanzierung → recht",
    "why": "Rechtsformen sind Gesellschaftsrecht; stehen jetzt neben „Rechtsformen im Überblick“."
  },
  {
    "s": 3,
    "card": "Personengesellschaften",
    "what": "Kategorie finanzierung → recht",
    "why": "Wie Kapitalgesellschaften: Gesellschaftsrecht statt Finanzierung."
  },
  {
    "s": 3,
    "card": "Lebensarbeitszeitmodell",
    "what": "Kategorie vwl → personal",
    "why": "Arbeitszeitmodell ist ein Personalinstrument, kein VWL-Thema."
  },
  {
    "s": 3,
    "card": "Höchst- und Mindestpreis",
    "what": "VWL-Bedeutung (staatliche Preisregulierung) ergänzt, Beispiel Mietpreisbremse, Kategorie marketing → vwl",
    "why": "Die Karte beschrieb nur Preisober-/untergrenze aus Marketingsicht; in der Prüfung ist meist der staatliche Eingriff gemeint."
  },
  {
    "s": 3,
    "card": "Fifo",
    "what": "Titel um Lifo ergänzt, Zulässigkeit nach HGB und EStG ergänzt",
    "why": "Typische Nachfrage „Ist das steuerlich erlaubt?“ war nicht beantwortbar."
  },
  {
    "s": 3,
    "card": "Liquiditätsrechnung",
    "what": "Titel präzisiert, alle drei Formeln mit Richtwerten, Grenzen der Kennzahl und Rechenbeispiel ergänzt",
    "why": "Prüfer fragen gezielt nach „Liquidität 1. Grades“ und Richtwerten."
  },
  {
    "s": 3,
    "card": "Leitzins",
    "what": "Drei EZB-Leitzinsen und Steuerung über den Einlagesatz ergänzt",
    "why": "Die Karte nannte nur einen „Leitzins“; Prüfer fragen nach Instrumenten der EZB."
  },
  {
    "s": 3,
    "card": "Mindestlohn",
    "what": "Aktuelle Höhe (13,90€ / 14,60€), Verfahren und Einordnung als Mindestpreis ergänzt",
    "why": "Aktuelle Zahl fehlte; Verfahren war ungenau („empfiehlt“)."
  },
  {
    "s": 3,
    "card": "Widerrufsrecht",
    "what": "Rechtsgrundlage präzisiert (§312g BGB), Fristbeginn, Widerrufsbutton seit 19.06.2026 und Ausnahmen ergänzt",
    "why": "neue Pflicht seit Juni 2026 und Ausnahmen sind typische Nachfragen."
  },
  {
    "s": 3,
    "card": "Rückstellung",
    "what": "Rechtsgrundlage, Arten, Auflösung und Praxisbeispiel ergänzt",
    "why": "Prüfer fragen nach Arten und nach dem Unterschied zu Rücklagen."
  },
  {
    "s": 3,
    "card": "Personalleasing",
    "what": "Höchstüberlassungsdauer (18 Monate) konkretisiert",
    "why": "Zahl fehlte."
  },
  {
    "s": 3,
    "card": "Gewerbesteuer",
    "what": "Freibetrag, Anrechnung auf die Einkommensteuer und Mindesthebesatz ergänzt",
    "why": "Die Belastung unterscheidet sich je nach Rechtsform."
  },
  {
    "s": 3,
    "card": "Kapitalgesellschaften",
    "what": "Steuersätze ergänzt, Hinweis auf geplante KSt-Senkung als „bitte prüfen“ markiert",
    "why": "Steuerliche Unterschiede der Rechtsformen werden häufig nachgefragt; künftige Änderung nicht als Fakt darstellen."
  },
  {
    "s": 3,
    "card": "Sozialversicherung",
    "what": "Beitragssätze 2026 ergänzt",
    "why": "Typische Frage: alle Abzüge mit Prozentsätzen nennen."
  },
  {
    "s": 3,
    "card": "Eigenmarke",
    "what": "Begründung der höheren Marge präzisiert",
    "why": "„Marketingkosten entfallen“ war fachlich zu pauschal."
  },
  {
    "s": 3,
    "card": "Renteneintritt & gesetzliche Rente",
    "what": "Aktivrente nach Gesetzesbeschluss präzisiert (Personenkreis, Stichtag)",
    "why": "Fakt verifiziert; Einschränkung auf Beschäftigte ergänzt."
  },
  {
    "s": 3,
    "card": "EU AI Act",
    "what": "Hinweis „bitte prüfen“ ergänzt",
    "why": "Rechtslage war bei Redaktionsschluss frisch beschlossen."
  },
  {
    "s": 3,
    "card": "Gehaltsverhandlung aus Arbeitgebersicht",
    "what": "Hinweis „bitte prüfen“ ergänzt",
    "why": "Umsetzungsstand in Deutschland war nicht sicher belegbar."
  },
  {
    "s": 3,
    "card": "Brutto zu Netto (Abzüge)",
    "what": "Hinweis „bitte prüfen“ ergänzt",
    "why": "Zahlen sind Näherungen, keine exakte Lohnabrechnung."
  },
  {
    "s": 3,
    "card": "Aktuelle Wirtschaftslage (6 Karten)",
    "what": "Hinweis „Stand Oktober 2026 – aktualisieren“ ergänzt",
    "why": "Aktuelle Zahlen veralten; der nächste Jahrgang muss sie erneuern."
  },
  {
    "s": 5,
    "card": "Alle 83 Kernthemen",
    "what": "174 mögliche Prüfer-Nachfragen mit Kurzantwort und verwandte Begriffe (Einordnung) ergänzt",
    "why": "Prüfer haken nach (z. B. Abschreibung → Restwert → Grundstück). Nachfragen werden auch in der Prüfungssimulation gestellt."
  },
  {
    "s": 5,
    "card": "Abschreibungsarten & Restwert, Grundsätze ordnungsmäßiger Buchführung (GoB), Bilanzkennzahlen (EK-Quote, Anlagendeckung, Goldene Bilanzregel), Eigenkapitalrentabilität, Vertragsarten im BGB, B2B- vs. B2C-Kauf (rechtlich), Online- vs. stationärer Handel (rechtliche Unterschiede), EU AI Act, Kündigung (Arten & Fristen), Rechtsformen im Überblick, BCG-Matrix, Skalen-, Verbund- und Dichtevorteile, Lagersysteme & Lagerorganisation, Bedürfnis- und Motivationstheorien (McClelland/Herzberg/Wert-Erwartungsmodelle), Gen Z: Anforderungen an den Arbeitsmarkt, Brutto zu Netto (Abzüge), Zölle & Protektionismus",
    "what": "Eigene Kernaussage formuliert statt automatisch erster Satz",
    "why": "Bei Aufzählungskarten war der erste Satz zu lang oder kein guter Einstiegssatz für die Prüfung."
  },
  {
    "s": 9,
    "card": "Abschreibung, AI Agents / Agentic AI, Anschaffungswertprinzip, Bedürfnis- und Motivationstheorien (McClelland/Herzberg/Wert-Erwartungsmodelle), Besonderer und allgemeiner Kündigungsschutz, Eigenfinanzierung, ESG / Sustainable Commerce, Generationenkonflikt, Generative AI / Large Language Models, Inflation, Kapitalgesellschaften, Megatrends, Niederstwertprinzip, Produktlebenszyklus, Prozess vs. Projekt, Skalen-, Verbund- und Dichtevorteile, Steuerprogression, Warenwirtschaftssystem, Kaufvertrag, Fernabsatzvertrag, Fiskalpolitik vs. Geldpolitik, Grundsätze ordnungsmäßiger Buchführung (GoB), Forderungsausfall & Mahnwesen, B2B- vs. B2C-Kauf (rechtlich), Tarifvertrag vs. Arbeitsvertrag, Entgeltfortzahlung im Krankheitsfall, Renteneintritt & gesetzliche Rente, Gehaltsverhandlung aus Arbeitgebersicht, B2B- vs. B2C-Marketing",
    "what": "Praxisbeispiel ergänzt (29 Kernthemen)",
    "why": "Definition of Ready to Launch Punkt 4: Jedes Kernthema braucht ein Beispiel, damit die Antwortformel vollständig trainiert werden kann."
  },
  {
    "s": "U1",
    "card": "Optimale Bestellmenge",
    "what": "Rechenergebnis im Beispiel von 632 auf 447 Stück korrigiert, Zwischenschritt ergänzt",
    "why": "Rechenfehler (CON-001): 632 wäre √400.000, also ohne Division durch den Lagerkostensatz."
  },
  {
    "s": "U1",
    "card": "Wertschöpfungskette nach Porter",
    "what": "Beispiel korrigiert: Einkauf als unterstützende Aktivität (Beschaffung), Logistik als primär",
    "why": "Widerspruch zur eigenen Definition (CON-002); Zuordnung Beschaffung = unterstützend nach Porter."
  },
  {
    "s": "U1",
    "card": "Marke",
    "what": "Aussage „bilanzierbarer Vermögenswert“ durch Aktivierungsverbot für selbst geschaffene Marken ersetzt",
    "why": "Fachlich falsch ohne Einschränkung (CON-003), § 248 Abs. 2 Satz 2 HGB."
  },
  {
    "s": "U2",
    "card": "Umschlagshäufigkeit",
    "what": "Aussage zur Kapitalbindung korrigiert („nur kurz gebunden“), Beispiel auf Wareneinsatz umgestellt, Lagerdauer ergänzt",
    "why": "Sinnentstellende Formulierung und Verkaufswert statt Wareneinsatz im Beispiel (CON-004)."
  },
  {
    "s": "U2",
    "card": "Bilanz (Aufbau & Gliederung)",
    "what": "Prüfungstipp in eigenes Feld „Prüfungstipp“ verschoben, echtes Praxisbeispiel ergänzt",
    "why": "Im Feld „Beispiel“ stand ein Prüfungstipp statt eines Beispiels (CON-005); Tipps bleiben laut PO erhalten."
  },
  {
    "s": "U2",
    "card": "Nicht abnutzbares Anlagevermögen",
    "what": "Prüfungstipp in eigenes Feld „Prüfungstipp“ verschoben, echtes Praxisbeispiel ergänzt",
    "why": "Im Feld „Beispiel“ stand ein Prüfungstipp statt eines Beispiels (CON-005); Tipps bleiben laut PO erhalten."
  },
  {
    "s": "U2",
    "card": "KI und der Arbeitsplatz der Zukunft",
    "what": "Prüfungstipp in eigenes Feld „Prüfungstipp“ verschoben, echtes Praxisbeispiel ergänzt",
    "why": "Im Feld „Beispiel“ stand ein Prüfungstipp statt eines Beispiels (CON-005); Tipps bleiben laut PO erhalten."
  },
  {
    "s": "U2",
    "card": "Arbeitgeber- vs. Arbeitnehmermarkt",
    "what": "Prüfungstipp in eigenes Feld „Prüfungstipp“ verschoben, echtes Praxisbeispiel ergänzt",
    "why": "Im Feld „Beispiel“ stand ein Prüfungstipp statt eines Beispiels (CON-005); Tipps bleiben laut PO erhalten."
  },
  {
    "s": "U2",
    "card": "EZB: Mandat & Instrumente",
    "what": "Prüfungstipp in eigenes Feld „Prüfungstipp“ verschoben, echtes Praxisbeispiel ergänzt",
    "why": "Im Feld „Beispiel“ stand ein Prüfungstipp statt eines Beispiels (CON-005); Tipps bleiben laut PO erhalten."
  },
  {
    "s": "U2",
    "card": "Geopolitische Krisen & Auswirkungen auf die Wirtschaft",
    "what": "Prüfungstipp in eigenes Feld „Prüfungstipp“ verschoben, echtes Praxisbeispiel ergänzt",
    "why": "Im Feld „Beispiel“ stand ein Prüfungstipp statt eines Beispiels (CON-005); Tipps bleiben laut PO erhalten."
  },
  {
    "s": "U2",
    "card": "Bilaterale Handelsbeziehungen (Beispiel Kanada / CETA)",
    "what": "Prüfungstipp in eigenes Feld „Prüfungstipp“ verschoben, echtes Praxisbeispiel ergänzt",
    "why": "Im Feld „Beispiel“ stand ein Prüfungstipp statt eines Beispiels (CON-005); Tipps bleiben laut PO erhalten."
  },
  {
    "s": "U2",
    "card": "Inflation aktuell",
    "what": "Prüfungstipp in eigenes Feld „Prüfungstipp“ verschoben, echtes Praxisbeispiel ergänzt",
    "why": "Im Feld „Beispiel“ stand ein Prüfungstipp statt eines Beispiels (CON-005); Tipps bleiben laut PO erhalten."
  },
  {
    "s": "U2",
    "card": "EZB-Leitzins aktuell",
    "what": "Prüfungstipp in eigenes Feld „Prüfungstipp“ verschoben, echtes Praxisbeispiel ergänzt",
    "why": "Im Feld „Beispiel“ stand ein Prüfungstipp statt eines Beispiels (CON-005); Tipps bleiben laut PO erhalten."
  },
  {
    "s": "U2",
    "card": "Arbeitsmarkt aktuell",
    "what": "Prüfungstipp in eigenes Feld „Prüfungstipp“ verschoben, echtes Praxisbeispiel ergänzt",
    "why": "Im Feld „Beispiel“ stand ein Prüfungstipp statt eines Beispiels (CON-005); Tipps bleiben laut PO erhalten."
  },
  {
    "s": "U2",
    "card": "Konjunktur aktuell",
    "what": "Prüfungstipp in eigenes Feld „Prüfungstipp“ verschoben, echtes Praxisbeispiel ergänzt",
    "why": "Im Feld „Beispiel“ stand ein Prüfungstipp statt eines Beispiels (CON-005); Tipps bleiben laut PO erhalten."
  },
  {
    "s": "U2",
    "card": "Top-3 Themen der Wirtschaftspolitik (Antwortgerüst)",
    "what": "Prüfungstipp in eigenes Feld „Prüfungstipp“ verschoben, echtes Praxisbeispiel ergänzt",
    "why": "Im Feld „Beispiel“ stand ein Prüfungstipp statt eines Beispiels (CON-005); Tipps bleiben laut PO erhalten."
  },
  {
    "s": "U2",
    "card": "Rechtsformen im Überblick",
    "what": "Typische Nachfrage aus dem Beispielfeld in „Mögliche Nachfragen“ verschoben, Prüfungstipp und echtes Beispiel ergänzt",
    "why": "Nachfrage stand unter „Beispiel“ (CON-005)."
  },
  {
    "s": "U2",
    "card": "Brutto zu Netto (Abzüge)",
    "what": "Prüfungstipp aus dem Beispiel in eigenes Feld verschoben",
    "why": "Struktur Beispiel/Tipp vereinheitlicht (CON-005)."
  },
  {
    "s": "U2",
    "card": "Handelspolitik aktuell (EU–USA-Zolldeal)",
    "what": "Praxisbeispiel ergänzt",
    "why": "Karte hatte als einzige Aktuelles-Karte kein Beispiel (Tabelle 4.1, Zeile 27)."
  },
  {
    "s": "U2",
    "card": "Online- vs. stationärer Handel (rechtliche Unterschiede)",
    "what": "Auf den Vergleich online/stationär fokussiert, Widerrufsdetails auf die Hauptkarte „Widerrufsrecht“ verwiesen",
    "why": "Dreifache Dublette der Widerrufs-Kernaussage (CON-007); PO: behalten und klar abgrenzen."
  },
  {
    "s": "U2",
    "card": "Fernabsatzvertrag",
    "what": "Abgrenzung zur Hauptkarte „Widerrufsrecht“ ergänzt",
    "why": "CON-007: Karte definiert den Vertragstyp, nicht den Widerruf."
  },
  {
    "s": "U2",
    "card": "Widerrufsrecht",
    "what": "Als Hauptkarte zum Widerruf verlinkt",
    "why": "CON-007."
  },
  {
    "s": "U2",
    "card": "Digitale Plattformen",
    "what": "Direkte/indirekte Netzwerkeffekte, Beispiel und Abgrenzung zur Plattformökonomie ergänzt",
    "why": "Fast deckungsgleich mit „Plattformökonomie“ (CON-007)."
  },
  {
    "s": "U2",
    "card": "Plattformökonomie",
    "what": "Auf gesamtwirtschaftliche Perspektive (Pipeline vs. Plattform, Konzentration, Regulierung, Plattformarbeit) fokussiert",
    "why": "Klare Abgrenzung zu „Digitale Plattformen“ (CON-007)."
  },
  {
    "s": "U2",
    "card": "Steuerprogression",
    "what": "Verweis auf Vertiefung ergänzt",
    "why": "Überschneidung mit „Grenz- vs. Durchschnittssteuersatz“ (CON-007): Oberbegriff vs. Vertiefung."
  },
  {
    "s": "U2",
    "card": "Bruttogehalt vs. zu versteuerndes Einkommen (zvE)",
    "what": "Abgrenzung zu „Brutto zu Netto“ und „Sozialversicherung“ sowie Beispiel ergänzt",
    "why": "Überschneidung bei den Abzügen (CON-007)."
  },
  {
    "s": "U2",
    "card": "Abschreibung",
    "what": "Auf Grundidee und Wirkung (Gewinn vs. Liquidität) fokussiert, Methoden auf Vertiefungskarte verwiesen",
    "why": "Überschneidung mit „Abschreibungsarten & Restwert“ (CON-007)."
  },
  {
    "s": "U2",
    "card": "Höchst- und Mindestpreis",
    "what": "Marketing-Teil durch Verweis auf „Preisuntergrenze“ ersetzt",
    "why": "Überschneidung mit „Preisuntergrenze“ (CON-007)."
  },
  {
    "s": "U2",
    "card": "Preisuntergrenze",
    "what": "Beispiel und Abgrenzung zum VWL-Begriff ergänzt",
    "why": "CON-007 / CON-006."
  },
  {
    "s": "U2",
    "card": "Leitzins",
    "what": "Verweise geschärft",
    "why": "Leitzins = Begriff und Wirkung, „EZB: Mandat & Instrumente“ = Institution (CON-007)."
  },
  {
    "s": "U2",
    "card": "EZB: Mandat & Instrumente",
    "what": "Verweise geschärft",
    "why": "CON-007."
  },
  {
    "s": "U2",
    "card": "Factoring",
    "what": "Aussage „verkürzt die Bilanz“ an Bedingung geknüpft",
    "why": "Nur bei Schuldentilgung mit dem Erlös (Tabelle 4.1, Zeile 6)."
  },
  {
    "s": "U2",
    "card": "EBIT",
    "what": "Formel um Zinserträge ergänzt, Rechenbeispiel ergänzt",
    "why": "Finanzergebnis fehlte (Tabelle 4.1, Zeile 7)."
  },
  {
    "s": "U2",
    "card": "Kalkulatorische Zinsen",
    "what": "Bezugsgröße auf betriebsnotwendiges Kapital korrigiert, Beispiel angepasst",
    "why": "Nur auf Eigenkapital bezogen (Tabelle 4.1, Zeile 8)."
  },
  {
    "s": "U2",
    "card": "Allgemeine Geschäftsbedingungen (AGB)",
    "what": "Überzogene Aussage „nur per Checkbox wirksam“ korrigiert",
    "why": "Hinweis + zumutbare Kenntnisnahme + Einverständnis genügen (Tabelle 4.1, Zeile 9)."
  },
  {
    "s": "U2",
    "card": "Fifo / Lifo (Verbrauchsfolgeverfahren)",
    "what": "Lifo definiert",
    "why": "Lifo stand im Titel, war aber nicht erklärt (Tabelle 4.1, Zeile 11)."
  },
  {
    "s": "U2",
    "card": "Ansoff-Matrix",
    "what": "Diversifikations-Beispiel eindeutig gemacht",
    "why": "Kaffeemaschinen-Laden wäre eher verwandte Diversifikation bzw. Produktentwicklung (Tabelle 4.1, Zeile 12)."
  },
  {
    "s": "U2",
    "card": "Scrum",
    "what": "Auf Scrum Guide 2020 aktualisiert (Developers, Events, Artefakte)",
    "why": "Veraltete Begriffe „Team“ und „Rituale“ (Tabelle 4.1, Zeile 13)."
  },
  {
    "s": "U2",
    "card": "Personengesellschaften",
    "what": "Optionsmodell § 1a KStG ergänzt",
    "why": "Fehlte (Tabelle 4.1, Zeile 14)."
  },
  {
    "s": "U2",
    "card": "Vorsichtsprinzip",
    "what": "Unterscheidung Umlauf-/Anlagevermögen ergänzt",
    "why": "Tabelle 4.1, Zeile 15."
  },
  {
    "s": "U2",
    "card": "Gewährleistung vs. Garantie",
    "what": "Rangfolge der Mängelrechte (Nacherfüllung vorrangig) ergänzt",
    "why": "Rechte waren unvollständig (Tabelle 4.1, Zeile 16)."
  },
  {
    "s": "U2",
    "card": "Verzug",
    "what": "30-Tage-Regel ergänzt",
    "why": "Tabelle 4.1, Zeile 17."
  },
  {
    "s": "U2",
    "card": "Kündigung (Arten & Fristen)",
    "what": "Probezeit-Frist an vereinbarte Probezeit (max. 6 Monate) geknüpft",
    "why": "Tabelle 4.1, Zeile 18."
  },
  {
    "s": "U2",
    "card": "Bilanz (Aufbau & Gliederung)",
    "what": "Weitere Bilanzposten nach § 266 HGB ergänzt",
    "why": "Aktiva D/E fehlten (Tabelle 4.1, Zeile 19)."
  },
  {
    "s": "U2",
    "card": "Gewinn- und Verlustrechnung",
    "what": "Bestandteile des Jahresabschlusses und Lagebericht präzisiert, Beispiel ergänzt",
    "why": "Tabelle 4.1, Zeile 20."
  },
  {
    "s": "U2",
    "card": "Leverage-Effekt",
    "what": "Kategorie Finanzierung → Rechnungswesen",
    "why": "Steht jetzt neben Eigen- und Gesamtkapitalrentabilität (UI-003)."
  },
  {
    "s": "U2",
    "card": "Business Process Model Notation",
    "what": "Kategorie Digitalisierung → Projekt- & Prozessmanagement",
    "why": "Steht jetzt neben „Prozess vs. Projekt“ (UI-003)."
  },
  {
    "s": "U2",
    "card": "Inflation aktuell",
    "what": "Primärquelle im Warnhinweis benannt",
    "why": "Quellenqualität (CON-009); Pflege übernimmt laut PO der Herausgeber."
  },
  {
    "s": "U2",
    "card": "EZB-Leitzins aktuell",
    "what": "Primärquelle im Warnhinweis benannt",
    "why": "Quellenqualität (CON-009); Pflege übernimmt laut PO der Herausgeber."
  },
  {
    "s": "U2",
    "card": "Arbeitsmarkt aktuell",
    "what": "Primärquelle im Warnhinweis benannt",
    "why": "Quellenqualität (CON-009); Pflege übernimmt laut PO der Herausgeber."
  },
  {
    "s": "U2",
    "card": "Konjunktur aktuell",
    "what": "Primärquelle im Warnhinweis benannt",
    "why": "Quellenqualität (CON-009); Pflege übernimmt laut PO der Herausgeber."
  },
  {
    "s": "U2",
    "card": "Handelspolitik aktuell (EU–USA-Zolldeal)",
    "what": "Primärquelle im Warnhinweis benannt",
    "why": "Quellenqualität (CON-009); Pflege übernimmt laut PO der Herausgeber."
  },
  {
    "s": "U2",
    "card": "Top-3 Themen der Wirtschaftspolitik (Antwortgerüst)",
    "what": "Primärquelle im Warnhinweis benannt",
    "why": "Quellenqualität (CON-009); Pflege übernimmt laut PO der Herausgeber."
  },
  {
    "s": "U2",
    "card": "EZB-Leitzins aktuell",
    "what": "Gegen EZB-Primärquelle geprüft: zweite Erhöhung in Folge, Wirksamkeitsdatum 16.09.2026 ergänzt",
    "why": "CON-009: Werte bisher nur über ein Verbraucherportal belegt."
  },
  {
    "s": "U2",
    "card": "Doppelte Buchführung (Soll/Haben, Buchungssatz)",
    "what": "Neue Karte",
    "why": "Fehlendes Thema (CON-008, Priorität hoch): Buchungslogik als Fundament der Bilanzfragen."
  },
  {
    "s": "U2",
    "card": "Jahresabschluss: Bestandteile, Größenklassen, Offenlegung",
    "what": "Neue Karte",
    "why": "Fehlendes Thema (CON-008, Priorität hoch): typische Nachfrage nach Bilanz und GuV."
  },
  {
    "s": "U2",
    "card": "Insolvenzgründe (Zahlungsunfähigkeit, Überschuldung)",
    "what": "Neue Karte",
    "why": "Fehlendes Thema (CON-008): Anschluss an Liquidität und Zahlungsausfall."
  },
  {
    "s": "U2",
    "card": "Betriebsrat und Mitbestimmung (BetrVG)",
    "what": "Neue Karte",
    "why": "Fehlendes Thema (CON-008, Priorität hoch): Mitbestimmung fehlte im starken Arbeitsrechtsblock."
  },
  {
    "s": "U2",
    "card": "Befristung und Probezeit (TzBfG)",
    "what": "Neue Karte",
    "why": "Fehlendes Thema (CON-008): Anschluss an Kündigung."
  },
  {
    "s": "U2",
    "card": "Kartellrecht (GWB) und Abgrenzung zum UWG",
    "what": "Neue Karte",
    "why": "Fehlendes Thema (CON-008): Wettbewerbsrecht war nur über UWG und DMA abgedeckt."
  },
  {
    "s": "U2",
    "card": "Lieferkettengesetz (LkSG) und EU-Lieferkettenrichtlinie (CSDDD)",
    "what": "Neue Karte",
    "why": "Fehlendes Thema (CON-008): ESG-Nachfrage; Rechtsstand gegen EU-Amtsblatt und DIHK geprüft."
  },
  {
    "s": "U2",
    "card": "Corporate Social Responsibility (CSR)",
    "what": "Neue Karte",
    "why": "Fehlendes Thema (CON-008): wurde referenziert, eigene Karte fehlte."
  },
  {
    "s": "U2",
    "card": "Marktsegmentierung, Targeting, Positionierung (STP)",
    "what": "Neue Karte",
    "why": "Fehlendes Thema (CON-008, Priorität hoch): Marketing-Grundlage."
  },
  {
    "s": "U2",
    "card": "Marktforschung (primär/sekundär, quantitativ/qualitativ)",
    "what": "Neue Karte",
    "why": "Fehlendes Thema (CON-008): Grundlage für Persona und Target Costing."
  },
  {
    "s": "U2",
    "card": "E-Commerce-KPIs und Geschäftsmodelle",
    "what": "Neue Karte",
    "why": "Fehlendes Thema (CON-008, Priorität hoch): Studiengang Digital Commerce, „E-Commerce“ wurde explizit abgefragt."
  },
  {
    "s": "U2",
    "card": "Unternehmensbewertung (DCF, Multiples)",
    "what": "Neue Karte",
    "why": "Fehlendes Thema (CON-008): Anschluss an Kapitalwert, Praxisrelevanz Consulting und Banking."
  },
  {
    "s": "U3",
    "card": "Anschaffungsnebenkosten",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Break-Even-Analyse",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Budgetierung",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Cash Flow",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Controlling",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "EBIT",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Fifo / Lifo (Verbrauchsfolgeverfahren)",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Gewinn- und Verlustrechnung",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Grenzkosten",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Kalkulatorische Zinsen",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Kennzahl (vorlaufende und nachlaufende)",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Kostenartenrechnung",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Kostenfunktion",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Kostenstellenrechnung",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Kostenträgerrechnung",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Prozesskostenrechnung",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Target Costing",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Teilkostenrechnung",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Vollkostenrechnung",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Zuschlagssatz",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Betriebsabrechnungsbogen (BAB)",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Skonto",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Working Capital",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Personengesellschaften",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Allgemeine Geschäftsbedingungen (AGB)",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Impressumspflicht",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Wettbewerbsrecht (UWG)",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Markenrecht",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Urheberrecht",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Gewährleistung vs. Garantie",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Produkthaftung",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Handelsrecht (Kaufmannseigenschaft)",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Verbraucherschutzrecht",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Plattformhaftung",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Compliance-Pflichten im E-Commerce",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Gesellschaftsvertrag",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Bürgschaft",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Digital Markets Act (DMA)",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Digital Services Act (DSA)",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Freier Beruf",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Gewerbebetrieb",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Sozialauswahl",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Treu und Glauben",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Verzug",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Inflation aktuell",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "EZB-Leitzins aktuell",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Arbeitsmarkt aktuell",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Konjunktur aktuell",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Handelspolitik aktuell (EU–USA-Zolldeal)",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Top-3 Themen der Wirtschaftspolitik (Antwortgerüst)",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "4P des Marketings",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "A/B-Testing",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Betriebsformen des Handels",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Big Data / 4Vs",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Category Management",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Churn Rate",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Conversion Rate Optimization (CRO)",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "CRISP DM",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Customer Journey",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Customer Lifetime Value",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Customer Relationship Management",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "D2C (Direct-to-Consumer)",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Digital Twin",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Digitale Plattformen",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "EDLP",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Eigenmarke",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Handelsspanne",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Influencer Marketing",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Kano-Modell",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Kundenzufriedenheit",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Marke",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Net Promoter Score (NPS)",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Omnichannel / Unified Commerce",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Performance Marketing",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Persona",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Plattformökonomie",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Predictive Analytics",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Preiselastizität",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Preismanagement",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Preisuntergrenze",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Retail Media",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "SEO / SEA",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Social Commerce",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Strukturierte und unstrukturierte Daten",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "AIDA-Modell",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Push- und Pull-Faktoren (Marketing)",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "ABC-Analyse",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Amortisationsrechnung (statisch und dynamisch)",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Annuitätendarlehen",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Bonität",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Factoring",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Fremdfinanzierung",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Gender Pay Gap",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Höchst- und Mindestpreis",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Interne-Zinsfuß-Methode",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Investition",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Kapitalwertrechnung",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Kommissionierung (Arten und Stufen)",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Konjunktur(-zyklus)",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Letzte Meile",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Make or Buy",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Marktformen",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Marktversagen",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Methoden zur Bedarfsermittlung",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Mindestlohn",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Optimale Bestellmenge",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Outsourcing",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Rentabilitätsvergleichsrechnung",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Servicegrad",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Sourcing-Konzepte",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Umschlagshäufigkeit",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Wechselkurs",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Weighted Average Cost of Capital",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Allmende / Tragödie der Allmende",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Angebotsinflation",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Nachfrageinflation",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Freerider-Problem (Trittbrettfahrer)",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Haushaltsdefizit und Staatsschuldenquote",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Komparativer Vorteil",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Magisches Viereck",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Bruttogehalt vs. zu versteuerndes Einkommen (zvE)",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Bezugsrecht",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Bullwhip-Effekt (Peitscheneffekt)",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Push- und Pull-Prinzip (Logistik)",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "3-Phasen-Modell nach Lewin",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "7-Phasen-Modell nach Streich",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Agilität",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Balanced Scorecard",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Business Model Canvas",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Business Process Model Notation",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Change Management",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Charakteristika von Konflikten und Konfliktdynamiken",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Circular Economy",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Cultural Fit",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Delegation",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Diversity",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Employer Branding",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Erfahrungskurve",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Evolutionäre vs. Disruptive Innovation",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Exponentielle Entwicklung",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Five Forces (Porter)",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Führungsstile: Aufgaben- und Beziehungsorientierung",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Hype Cycle",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Informationsmacht",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Interne Personalbeschaffung",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Job Rotation",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Kaizen / KVP",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Kanban",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Klassisches vs. Agiles Projektvorgehen",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Leadership vs. Management",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Lebensarbeitszeitmodell",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Long Tail",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Netzwerkeffekt",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "PDCA-Zyklus",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Personalleasing",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Quantitative Personalplanung",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Scrum",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Technologischer Wandel / Diffusionstheorie",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Trendradar",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "War for Talent",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Wertschöpfungskette nach Porter",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Wettbewerbsstrategie nach Porter",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "8-Stufen-Modell nach Kotter (Change Management)",
    "what": "2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U3",
    "card": "Effizienz vs. Effektivität",
    "what": "Praxisbeispiel und 2 Prüfer-Nachfragen ergänzt",
    "why": "Einheitliches Antwortformat (CON-006); fachlich gegengelesen von den Wirtschaftsspezialisten."
  },
  {
    "s": "U5",
    "card": "4P des Marketings",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "7-Phasen-Modell nach Streich",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "A/B-Testing",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow); englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "ABC-Analyse",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Abschreibung",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "AI Agents / Agentic AI",
    "what": "englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Amortisationsrechnung (statisch und dynamisch)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Annuitätendarlehen",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Anschaffungsnebenkosten",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Anschaffungswertprinzip",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Balanced Scorecard",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow); englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Big Data / 4Vs",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow); englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Break-Even-Analyse",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Business Model Canvas",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow); englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Business Process Model Notation",
    "what": "englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Cashflow",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Category Management",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow); englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Change Management",
    "what": "englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Churn Rate",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow); englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Circular Economy",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow); englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Conversion Rate Optimization (CRO)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow); englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "CRISP DM",
    "what": "englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Cultural Fit",
    "what": "englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Customer Journey",
    "what": "englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Customer Lifetime Value",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow); englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Customer Relationship Management",
    "what": "englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "D2C (Direct-to-Consumer)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow); englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Deckungsbeitragsrechnung",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Digital Twin",
    "what": "englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Diversity",
    "what": "englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "EBIT",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "EDLP",
    "what": "englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Eigenfinanzierung",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Eigenkapitalrentabilität",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Employer Branding",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow); englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Erfahrungskurve",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Factoring",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Fifo / Lifo (Verbrauchsfolgeverfahren)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Five Forces (Porter)",
    "what": "englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Gender Pay Gap",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow); englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Generative AI / Large Language Models",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow); englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Gesamtkapitalrentabilität",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Gewinn- und Verlustrechnung",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Grenzkosten",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Handelsspanne",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Hype Cycle",
    "what": "englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Inflation",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Influencer Marketing",
    "what": "englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Interne-Zinsfuß-Methode",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Job Rotation",
    "what": "englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Kalkulatorische Zinsen",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Kapitalgesellschaften",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Kapitalwertrechnung",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Kostenartenrechnung",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Kostenfunktion",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Kostenstellenrechnung",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Kostenträgerrechnung",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Leadership vs. Management",
    "what": "englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Leverage-Effekt",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Liquiditätsgrade (Liquiditätsrechnung)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Long Tail",
    "what": "englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Make or Buy",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow); englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Marke",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Mindestlohn",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Net Promoter Score (NPS)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow); englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Netzwerkeffekt",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Niederstwertprinzip",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Omnichannel / Unified Commerce",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow); englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Optimale Bestellmenge",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Outsourcing",
    "what": "englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Performance Marketing",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow); englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Persona",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Personengesellschaften",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Predictive Analytics",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow); englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Preiselastizität",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Preisuntergrenze",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Prozess vs. Projekt",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Prozesskostenrechnung",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Rentabilitätsvergleichsrechnung",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Retail Media",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow); englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Rückstellung",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "SEO / SEA",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Servicegrad",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Social Commerce",
    "what": "englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Sozialversicherung",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Steuerprogression",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Target Costing",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow); englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Technologischer Wandel / Diffusionstheorie",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Teilkostenrechnung",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Umschlagshäufigkeit",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Vollkostenrechnung",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "War for Talent",
    "what": "englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Warenwirtschaftssystem",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Wechselkurs",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Weighted Average Cost of Capital",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow); englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Wettbewerbsstrategie nach Porter",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Zuschlagssatz",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Kaufvertrag",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Allgemeine Geschäftsbedingungen (AGB)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Widerrufsrecht",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Impressumspflicht",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Datenschutz-Grundverordnung (DSGVO)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Wettbewerbsrecht (UWG)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Markenrecht",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Gewährleistung vs. Garantie",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Handelsrecht (Kaufmannseigenschaft)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Verbraucherschutzrecht",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Compliance-Pflichten im E-Commerce",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Gesellschaftsvertrag",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "8-Stufen-Modell nach Kotter (Change Management)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Push- und Pull-Faktoren (Marketing)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Allmende / Tragödie der Allmende",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Haushaltsdefizit und Staatsschuldenquote",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Magisches Viereck",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Bruttogehalt vs. zu versteuerndes Einkommen (zvE)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Betriebsabrechnungsbogen (BAB)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Skonto",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Vorsichtsprinzip",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Working Capital",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow); englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Bezugsrecht",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Bullwhip-Effekt (Peitscheneffekt)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Push- und Pull-Prinzip (Logistik)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Bürgschaft",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Digital Markets Act (DMA)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow); englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Digital Services Act (DSA)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow); englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Freier Beruf",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Gewerbebetrieb",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Gewerbesteuer",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Sozialauswahl",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Treu und Glauben",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Verzug",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Bilanz (Aufbau & Gliederung)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Rechnungsabgrenzungsposten (ARAP & PRAP)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Rücklagen vs. Rückstellungen",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Grundsätze ordnungsmäßiger Buchführung (GoB)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Abschreibungsarten & Restwert",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Nicht abnutzbares Anlagevermögen",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Höchstwertprinzip & Imparitätsprinzip",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Umsatzsteuer & Vorsteuer",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Return on Investment (ROI / DuPont-Schema)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Bilanzkennzahlen (EK-Quote, Anlagendeckung, Goldene Bilanzregel)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Forderungsausfall & Mahnwesen",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Deckungsbeitrag I–III (mehrstufige DB-Rechnung)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Fixkostendegression",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Leasing vs. Kreditkauf",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Online- vs. stationärer Handel (rechtliche Unterschiede)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "B2B- vs. B2C-Kauf (rechtlich)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Vertragsentstehung (Angebot & Annahme)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Vertragsarten im BGB",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Kündigung (Arten & Fristen)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Entgeltfortzahlung im Krankheitsfall",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Renteneintritt & gesetzliche Rente",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Rechtsformen im Überblick",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "EU AI Act",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Cloud Computing (IaaS, PaaS, SaaS)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow); englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Brutto zu Netto (Abzüge)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Grenz- vs. Durchschnittssteuersatz",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "EZB: Mandat & Instrumente",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Geopolitische Krisen & Auswirkungen auf die Wirtschaft",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Bilaterale Handelsbeziehungen (Beispiel Kanada / CETA)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Gehaltsverhandlung aus Arbeitgebersicht",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Lagersysteme & Lagerorganisation",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Inflation aktuell",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "EZB-Leitzins aktuell",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Arbeitsmarkt aktuell",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Konjunktur aktuell",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Handelspolitik aktuell (EU–USA-Zolldeal)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Top-3 Themen der Wirtschaftspolitik (Antwortgerüst)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Doppelte Buchführung (Soll/Haben, Buchungssatz)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Jahresabschluss: Bestandteile, Größenklassen, Offenlegung",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Insolvenzgründe (Zahlungsunfähigkeit, Überschuldung)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Betriebsrat und Mitbestimmung (BetrVG)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Befristung und Probezeit (TzBfG)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Kartellrecht (GWB) und Abgrenzung zum UWG",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Corporate Social Responsibility (CSR)",
    "what": "englischer Titel für Screenreader ausgezeichnet",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "E-Commerce-KPIs und Geschäftsmodelle",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U5",
    "card": "Unternehmensbewertung (DCF, Multiples)",
    "what": "Schreibweise vereinheitlicht (% und € mit geschütztem Leerzeichen, „…“, § mit Leerzeichen, Onlineshop/Onlinehändler/Cashflow)",
    "why": "TXT-001/002/003, A11Y-005."
  },
  {
    "s": "U7",
    "card": "Abschreibung",
    "what": "Nachfrage präzisiert: Lohmann-Ruchti-Effekt = Kapazitätserweiterung durch Reinvestition",
    "why": "Nachtest Prüfergremium: Effekt war mit der Finanzierung aus Abschreibungen gleichgesetzt."
  },
  {
    "s": "U7",
    "card": "Brutto zu Netto (Abzüge)",
    "what": "Summe der Sozialabgaben auf rund 21–22 % korrigiert",
    "why": "Nachtest Prüfergremium: 9,3 + 1,3 + 7,3 + 1,45 + 1,8 = 21,15 %, kinderlos 21,75 % (passt jetzt zum eigenen Beispiel)."
  },
  {
    "s": "U7",
    "card": "Rechtsformen im Überblick",
    "what": "Ende der UG-Rücklagepflicht präzisiert (Erhöhung des Stammkapitals)",
    "why": "Nachtest Prüfergremium: Eine angesparte Rücklage allein beendet die Pflicht nicht (§ 5a Abs. 5 GmbHG)."
  },
  {
    "s": "U7",
    "card": "Nicht abnutzbares Anlagevermögen",
    "what": "Abschreibungswahlrecht für Finanzanlagen ergänzt",
    "why": "Nachtest Prüfergremium."
  },
  {
    "s": "U7",
    "card": "Business Process Model and Notation (BPMN)",
    "what": "Titel auf offiziellen Namen „Business Process Model and Notation“ korrigiert",
    "why": "Nachtest Prüfergremium: offizieller OMG-Name seit BPMN 2.0."
  },
  {
    "s": "U7",
    "card": "Prozess vs. Projekt",
    "what": "Verweis auf umbenannte BPMN-Karte angepasst",
    "why": "Titeländerung BPMN."
  },
  {
    "s": "U7",
    "card": "Schnittstellenmanagement (Abteilungen)",
    "what": "Verweis auf umbenannte BPMN-Karte angepasst",
    "why": "Titeländerung BPMN."
  },
  {
    "s": "U7",
    "card": "Allgemeine Geschäftsbedingungen (AGB)",
    "what": "Unterscheidung überraschende Klausel (§ 305c) vs. unwirksame Klausel (§§ 307 ff.) ergänzt",
    "why": "Nachtest Prüfergremium."
  },
  {
    "s": "U7",
    "card": "Produkthaftung",
    "what": "Geschützte Rechtsgüter und Selbstbeteiligung präzisiert",
    "why": "Nachtest Prüfergremium: Sachschäden nur an anderen, privat genutzten Sachen; auch der Käufer ist geschützt."
  },
  {
    "s": "U7",
    "card": "Personengesellschaften",
    "what": "Kreis der optionsberechtigten Gesellschaften nicht mehr als abschließend dargestellt",
    "why": "Nachtest Prüfergremium: Aufzählung war unvollständig."
  },
  {
    "s": "U7",
    "card": "Insolvenzgründe (Zahlungsunfähigkeit, Überschuldung)",
    "what": "Insolvenzplan nicht nur als Sanierung dargestellt",
    "why": "Nachtest Prüfergremium."
  },
  {"s": "P1", "card": "Betriebsformen des Handels", "what": "Discounter: „schmales, flaches Sortiment“ statt „breites, flaches“", "why": "Fachliche Korrektur aus der Prüfungsredaktion."},
  {"s": "P1", "card": "Leasing vs. Kreditkauf", "what": "40–90-%-Regel den steuerlichen Leasingerlassen statt dem HGB zugeordnet", "why": "Die Zurechnungsregel stammt aus den BMF-Leasingerlassen."},
  {"s": "P1", "card": "Personalleasing", "what": "Equal Pay grundsätzlich ab Tag 1, tarifliche Abweichung bis 9 Monate", "why": "AÜG § 8: „nach 9 Monaten“ war ungenau."},
  {"s": "P1", "card": "Bezugsrecht", "what": "Vereinfachter Bezugsrechtsausschluss bis 20 % statt 10 % des Grundkapitals", "why": "Zukunftsfinanzierungsgesetz (Dez. 2023) hat § 186 Abs. 3 S. 4 AktG angehoben."},
  {"s": "P1", "card": "Produkthaftung", "what": "Warnhinweis zur EU-Produkthaftungsrichtlinie 2024/2853 ergänzt", "why": "Umsetzung bis 12/2026 ändert Selbstbeteiligung und Produktbegriff."},
  {"s": "P1", "card": "Push- und Pull-Faktoren (Marketing)", "what": "Push über den Handel (Verkaufsförderung, Konditionen), Pull über Endkundenwerbung und Marke", "why": "Werbung stand fälschlich unter Push; klassische Abgrenzung nach Kotler."},
  {"s": "P1", "card": "alle Karten", "what": "Prüfungsfassung p ergänzt: Kurzantwort, 2–3 Nachfragen, teils Vertiefung", "why": "Neue Prüfungssimulation mit Gewusst/Nicht gewusst und Nachfrage-Kette; Antworten in Sekunden lesbar. Fachlich gegengeprüft (46 Korrekturen eingearbeitet)."},
  {"s": "I2", "card": "13 neue Karten", "what": "Handelskalkulation, Auszahlung/Ausgabe/Aufwand/Kosten, Inventur, Sortimentspolitik, Handelskennzahlen, Preisdifferenzierung & Dynamic Pricing, Retourenmanagement, Supply Chain Management, Magisches Dreieck, Netzplantechnik, Stakeholderanalyse, BFSG, Greenwashing-Verbot (EmpCo)", "why": "Handels-Klassiker und aktuelle Rechtsthemen fehlten (Ideen-Team 2, Prüfer Idee 4)."},
  {"s": "I2", "card": "alle Karten ohne verwandte Begriffe", "what": "Feld r bei 158 Karten ergänzt, viele davon fachübergreifend", "why": "Gesprächsfluss und „Verwandte Begriffe“ liefen bei 158 Karten ins Leere (Prüfer Idee 2)."},
  {"s": "G3", "card": "Inflation (Lage Ende 2026)", "what": "Auf November 2026 aktualisiert (2,6 %, Kern 2,2 %, Energie +9,6 %); Titel statt „aktuell“ mit Stand", "why": "Frischecheck vor der Weitergabe (G3), Recherche am 30.11.2026; Liste: docs/ideen-team-3/frischecheck.md."},
  {"s": "G3", "card": "EZB-Leitzins (Lage Ende 2026)", "what": "Entscheidung vom 29.10.2026 (unverändert) ergänzt, veralteten Hinweis auf die nächste Sitzung entfernt", "why": "Frischecheck vor der Weitergabe (G3), Recherche am 30.11.2026; Liste: docs/ideen-team-3/frischecheck.md."},
  {"s": "G3", "card": "Arbeitsmarkt (Lage Ende 2026)", "what": "Auf Oktober 2026 aktualisiert (2,955 Mio., 6,3 %, 654.000 Stellen)", "why": "Frischecheck vor der Weitergabe (G3), Recherche am 30.11.2026; Liste: docs/ideen-team-3/frischecheck.md."},
  {"s": "G3", "card": "Konjunktur (Lage Ende 2026)", "what": "BIP 3. Quartal 2026 (+0,1 %) ergänzt", "why": "Frischecheck vor der Weitergabe (G3), Recherche am 30.11.2026; Liste: docs/ideen-team-3/frischecheck.md."},
  {"s": "G3", "card": "Handelspolitik EU–USA (Lage Ende 2026)", "what": "Gerichtsurteil in den USA (derzeit 10 %) und neuer US-Vorschlag von 15 % (25.11.2026) ergänzt", "why": "Frischecheck vor der Weitergabe (G3), Recherche am 30.11.2026; Liste: docs/ideen-team-3/frischecheck.md."},
  {"s": "G3", "card": "Top-3 Themen der Wirtschaftspolitik (Antwortgerüst)", "what": "Stand auf Ende 2026 gesetzt", "why": "Frischecheck vor der Weitergabe (G3), Recherche am 30.11.2026; Liste: docs/ideen-team-3/frischecheck.md."},
  {"s": "G3", "card": "EU AI Act", "what": "Digital Omnibus (VO (EU) 2026/1744) mit genauen Fristen 02.12.2027/02.08.2028; Prüfhinweis erledigt", "why": "Frischecheck vor der Weitergabe (G3), Recherche am 30.11.2026; Liste: docs/ideen-team-3/frischecheck.md."},
  {"s": "G3", "card": "Greenwashing-Verbot (EU-Richtlinie Empowering Consumers)", "what": "Deutsche UWG-Umsetzung gilt seit 27.09.2026; Prüfhinweis nur noch zur Green-Claims-Richtlinie", "why": "Frischecheck vor der Weitergabe (G3), Recherche am 30.11.2026; Liste: docs/ideen-team-3/frischecheck.md."},
  {"s": "G3", "card": "Produkthaftung", "what": "Neues Produkthaftungsrecht für Produkte ab 09.12.2026 (Software als Produkt, keine 500-€-Selbstbeteiligung)", "why": "Frischecheck vor der Weitergabe (G3), Recherche am 30.11.2026; Liste: docs/ideen-team-3/frischecheck.md."},
  {"s": "G3", "card": "Lieferkettengesetz (LkSG) und EU-Lieferkettenrichtlinie (CSDDD)", "what": "LkSG-Änderung Ende 2026 noch nicht verkündet, BAFA prüft keine Berichte mehr", "why": "Frischecheck vor der Weitergabe (G3), Recherche am 30.11.2026; Liste: docs/ideen-team-3/frischecheck.md."},
  {"s": "G3", "card": "Kapitalgesellschaften", "what": "Beschlossene Stufen der Körperschaftsteuer 2028–2032 ergänzt; Prüfhinweis erledigt", "why": "Frischecheck vor der Weitergabe (G3), Recherche am 30.11.2026; Liste: docs/ideen-team-3/frischecheck.md."},
  {"s": "G3", "card": "Gehaltsverhandlung aus Arbeitgebersicht", "what": "Entgelttransparenzrichtlinie: Deutschland hat die Frist verpasst, EntgTranspG 2017 gilt weiter", "why": "Frischecheck vor der Weitergabe (G3), Recherche am 30.11.2026; Liste: docs/ideen-team-3/frischecheck.md."},
  {"s": "G3", "card": "Retourenmanagement", "what": "Vernichtungsverbot gilt seit 19.07.2026", "why": "Frischecheck vor der Weitergabe (G3), Recherche am 30.11.2026; Liste: docs/ideen-team-3/frischecheck.md."},
  {"s": "G3", "card": "Mindestlohn", "what": "Minijob-Grenze 603 € (2026) und 633 € (2027) ergänzt", "why": "Frischecheck vor der Weitergabe (G3), Recherche am 30.11.2026; Liste: docs/ideen-team-3/frischecheck.md."},
  {"s": "G3", "card": "Sozialversicherung", "what": "Beitragssätze 2026/27 mit Ø-Zusatzbeitrag 2,9 % und geplantem Pflege-Zuschlag 0,9 %; Prüfhinweis ergänzt", "why": "Frischecheck vor der Weitergabe (G3), Recherche am 30.11.2026; Liste: docs/ideen-team-3/frischecheck.md."},
  {"s": "G3", "card": "Brutto zu Netto (Abzüge)", "what": "Arbeitnehmeranteile 2026/27, geplanter Pflege-Zuschlag", "why": "Frischecheck vor der Weitergabe (G3), Recherche am 30.11.2026; Liste: docs/ideen-team-3/frischecheck.md."},
  {"s": "G3", "card": "Grenz- vs. Durchschnittssteuersatz", "what": "Geplanter Grundfreibetrag 2027 (12.564 €) ergänzt", "why": "Frischecheck vor der Weitergabe (G3), Recherche am 30.11.2026; Liste: docs/ideen-team-3/frischecheck.md."},
  {"s": "G3", "card": "Personalleasing", "what": "Equal Pay mit Branchenzuschlägen bis 15 Monate ergänzt", "why": "Frischecheck vor der Weitergabe (G3), Recherche am 30.11.2026; Liste: docs/ideen-team-3/frischecheck.md."},
  {"s": "G3", "card": "21 Karten", "what": "Prüfdatum chk 2026-11 gesetzt", "why": "Frischecheck vor der Weitergabe (G3), Recherche am 30.11.2026; Liste: docs/ideen-team-3/frischecheck.md."},
  {"s": "OPT-B", "card": "Kundenzufriedenheit", "what": "C/D-Paradigma präzisiert: Bestätigung (Ist = Soll) ergibt Zufriedenheit, positive Diskonfirmation hohe Zufriedenheit", "why": "Bisher entstand Zufriedenheit nur bei Leistung über der Erwartung – widersprach dem ersten Satz der Karte."},
  {"s": "OPT-B", "card": "Customer Relationship Management", "what": "Einwilligung für Werbe-E-Mails § 7 UWG zugeordnet, Bestandskundenausnahme § 7 Abs. 3 UWG ergänzt", "why": "Die Einwilligungspflicht für Werbe-Mails stammt aus dem UWG, nicht aus der DSGVO."},
  {"s": "OPT-B", "card": "Marke", "what": "Erworbene Marken: Aktivierungspflicht statt „dürfen aktiviert werden“", "why": "Vollständigkeitsgebot nach HGB; nur selbst geschaffene Marken sind verboten (§ 248 Abs. 2 S. 2 HGB)."},
  {"s": "OPT-B", "card": "Sortimentspolitik (Breite & Tiefe)", "what": "Beispiel: Discounter schmal und flach, Warenhaus breit", "why": "Widersprach der Karte Betriebsformen des Handels (Discounter = schmales, flaches Sortiment)."},
  {"s": "OPT-B", "card": "Betriebsformen des Handels", "what": "Fachmarkt, Supermarkt/SB-Warenhaus und Online-Marktplatz ergänzt, Galeria als aktuelles Beispiel", "why": "Prüfungstypische Betriebsformen fehlten."},
  {"s": "OPT-B", "card": "Influencer Marketing", "what": "§ 5a Abs. 4 UWG und Ausnahme ohne Gegenleistung ergänzt", "why": "Seit der UWG-Reform 2022 ist die Kennzeichnungspflicht ausdrücklich geregelt."},
  {"s": "OPT-B", "card": "Kano-Modell", "what": "Rückweisungsmerkmale präzisiert (Vorhandensein löst Unzufriedenheit aus)", "why": "Abgrenzung zu Basisfaktoren war unscharf."},
  {"s": "OPT-B", "card": "SEO / SEA", "what": "Nachfrage zu KI-Suche (AI Overviews, Zero-Click, GEO) ergänzt", "why": "Prüfungsrelevante Entwicklung 2025/26."},
  {"s": "OPT-B", "card": "Preisdifferenzierung & Dynamic Pricing", "what": "Nachfrage zu den Graden der Preisdifferenzierung (1./2./3. Grades) ergänzt", "why": "Klassische Prüfungsfrage fehlte."},
  {"s": "OPT-B", "card": "Social Commerce", "what": "TikTok Shop (in Deutschland seit 31.03.2025) als Beispiel", "why": "Aktuelles Praxisbeispiel."},
  {"s": "OPT-B", "card": "4P des Marketings", "what": "7P Booms und Bitner zugeordnet", "why": "Urheber der Erweiterung fehlte."},
  {"s": "OPT-B", "card": "6 Marketing-Karten", "what": "Prüfdatum chk 2026-12 gesetzt (Influencer Marketing, CRM, Marke, Preisdifferenzierung, Preismanagement, Social Commerce)", "why": "Rechtsstände (UWG, PAngV, HGB) im Dezember 2026 geprüft."},
  {"s": "OPT-B", "card": "ESG / Sustainable Commerce", "what": "CSRD konkretisiert: Omnibus (RL (EU) 2026/470), Schwellen über 1.000 Beschäftigte und 450 Mio. € Umsatz, deutsche Umsetzung ausstehend; Prüfhinweis ergänzt. Greenwashing-Verbot mit Geltung seit 27.09.2026; Verweise ergänzt", "why": "„Umfang und Zeitplan wurden zuletzt überarbeitet“ war in der Prüfung nicht verwertbar; Stand Dezember 2026 recherchiert."},
  {"s": "OPT-B", "card": "BCG-Matrix", "what": "Achsenlage aller vier Felder ergänzt (Question Marks: hohes Wachstum, niedriger Anteil; Poor Dogs: geringes Wachstum, niedriger Anteil), Finanzierungsfunktion der Cash Cows", "why": "Question Marks und Poor Dogs waren nicht über die Achsen definiert – Standardfrage in der Prüfung."},
  {"s": "OPT-B", "card": "Five Forces (Porter)", "what": "Beispiel Lebensmittelhandel korrigiert: Rivalität der großen Gruppen und preissensible Kunden statt hoher Lieferantenmacht", "why": "Im deutschen LEH liegt die Verhandlungsmacht überwiegend beim Handel, nicht bei den Herstellern."},
  {"s": "OPT-B", "card": "PESTEL-Analyse", "what": "Beispiel: Kaufprämien als Political statt Economic eingeordnet", "why": "Staatliche Förderung ist ein politischer Faktor."},
  {"s": "OPT-B", "card": "Circular Economy", "what": "Nachfrage zu Ökodesign-Verordnung (Vernichtungsverbot seit 19.07.2026) und Recht auf Reparatur (seit 31.07.2026) ergänzt", "why": "Aktueller Rechtsrahmen fehlte."},
  {"s": "OPT-B", "card": "Corporate Social Responsibility (CSR)", "what": "Nachfrage zur Freiwilligkeit (EU-Definition 2011, LkSG, CSRD) ergänzt; Verweis auf Greenwashing-Verbot", "why": "Typische kritische Nachfrage."},
  {"s": "OPT-B", "card": "Long Tail", "what": "Chris Anderson (2004) als Urheber ergänzt", "why": "Urheber fehlte."},
  {"s": "OPT-B", "card": "3 Strategie-Karten", "what": "Prüfdatum chk 2026-12 (ESG, Circular Economy, CSR)", "why": "Rechtsstände im Dezember 2026 geprüft."},
  {"s": "OPT-B", "card": "Diversity", "what": "Nachfrage zum rechtlichen Rahmen (AGG, sechs Merkmale) ergänzt", "why": "Prüfer fragen bei Diversity regelmäßig nach dem AGG."},
  {"s": "OPT-B", "card": "Interne Personalbeschaffung", "what": "Nachfrage zur Rolle des Betriebsrats (§ 93 und § 99 BetrVG) ergänzt", "why": "Mitbestimmung bei Ausschreibung und Versetzung fehlte."},
  {"s": "OPT-B", "card": "Führungsstile: Aufgaben- und Beziehungsorientierung", "what": "Ohio-State-Begriffe (Initiating Structure, Consideration) und Nachfrage zu Lewins Führungsstilen und dem Kontinuum nach Tannenbaum/Schmidt ergänzt", "why": "Klassische Prüfungsfragen fehlten."},
  {"s": "OPT-B", "card": "Bedürfnis- und Motivationstheorien (McClelland/Herzberg/Wert-Erwartungsmodelle)", "what": "Vroom (VIE-Theorie) als Beispiel des Erwartungs-Wert-Modells genannt", "why": "Bekanntester Vertreter fehlte."},
  {"s": "OPT-B", "card": "Lebensarbeitszeitmodell", "what": "Rechtsgrundlage §§ 7b ff. SGB IV, Insolvenzschutz § 7e SGB IV", "why": "„meist abzusichern“ war ungenau."},
  {"s": "OPT-B", "card": "Gen Z: Anforderungen an den Arbeitsmarkt", "what": "Verhandlungsposition konjunkturabhängig relativiert (Arbeitsmarkt 2025/26)", "why": "Bei fast 3 Mio. Arbeitslosen trifft die pauschale Aussage für Berufseinsteiger nicht mehr zu."},
  {"s": "OPT-B", "card": "Retourenmanagement", "what": "Widerrufsbutton (seit 19.06.2026, § 356a BGB) und „kommentarloses Zurückschicken ist kein Widerruf“ ergänzt; chk 2026-12", "why": "Abgleich mit den Rechtskarten; Rechtsstand Dezember 2026."},
  {"s": "OPT-B", "card": "Optimale Bestellmenge", "what": "Lagerkosten je Stück präzisiert (Einstandspreis × Lager- und Zinskostensatz)", "why": "„Lagerkostensatz“ war mehrdeutig (Prozentsatz oder Euro je Stück)."},
  {"s": "OPT-B", "card": "Sourcing-Konzepte", "what": "Aktuelle Anlässe ergänzt: Umwege um das Rote Meer seit Ende 2023, US-Zölle seit 2025", "why": "Nur das Pandemie-Beispiel war zu alt."},
  {"s": "OPT-B", "card": "Bullwhip-Effekt (Peitscheneffekt)", "what": "Hinweis auf das „Beer Game“ ergänzt", "why": "Bekanntes Lehrbeispiel, oft in Prüfungen genannt."},
  {"s": "OPT-B", "card": "Plattformökonomie", "what": "Plattformarbeitsrichtlinie (EU) 2024/2831 konkretisiert (Vermutung mit Beweislastumkehr, algorithmisches Management, Umsetzungsfrist 02.12.2026, deutsches Gesetz ausstehend); Prüfhinweis, Verweis Netzwerkeffekt", "why": "Bisher ohne Fundstelle und Stand."},
  {"s": "OPT-B", "card": "Cloud Computing (IaaS, PaaS, SaaS)", "what": "Nachfrage zum Data Act (Anbieterwechsel, Wechselentgelte ab 12.01.2027 verboten) ergänzt; „Office 365“ → „Microsoft 365“", "why": "Aktuelle EU-Antwort auf den Vendor Lock-in fehlte; Produktname veraltet."},
  {"s": "OPT-B", "card": "KI und der Arbeitsplatz der Zukunft", "what": "Nachfrage zu Regeln für KI am Arbeitsplatz (AI Act: Verbot der Emotionserkennung, Hochrisiko-KI im Recruiting ab 02.12.2027; § 87 Abs. 1 Nr. 6 und § 90 BetrVG); Verweis Betriebsrat", "why": "Die Karte nannte Mitbestimmung und AI Act nur als Stichwort."},
  {"s": "OPT-B", "card": "Big Data / 4Vs", "what": "Herkunft (drei V nach Laney 2001) ergänzt", "why": "Typische Nachfrage nach dem Ursprung des Modells."},
  {"s": "OPT-B", "card": "3 Digital-Karten", "what": "Prüfdatum chk 2026-12 (Plattformökonomie, Cloud Computing, KI und der Arbeitsplatz der Zukunft)", "why": "Rechtsstände im Dezember 2026 geprüft."},
  {"s": "OPT-B", "card": "Scrum", "what": "Commitments des Scrum Guide 2020 ergänzt (Produktziel, Sprint-Ziel, Definition of Done)", "why": "Neuerung des aktuellen Scrum Guide fehlte; der Guide von 2020 ist weiter gültig (2025 nur ergänzendes „Expansion Pack“)."},
  {"s": "OPT-B", "card": "Kanban", "what": "Herkunft präzisiert: Toyota-Produktionssystem (Ohno), Kanban-Methode für Wissensarbeit (Anderson)", "why": "Typische Nachfrage nach dem Ursprung."},
  {"s": "OPT-B", "card": "Abgrenzen: 4 Paare", "what": "Reihenfolge a/b korrigiert bei EBIT–Cashflow, Zuschlagskalkulation–Prozesskostenrechnung, Kundenzufriedenheit–NPS, CSR–ESG", "why": "Die Vergleichstabelle zeigte die Merkmale unter der jeweils falschen Spalte (z. B. „Ein- und Auszahlungen“ unter EBIT)."},
  {"s": "OPT-B", "card": "Abgrenzen: Marke–Eigenmarke, ESG–CSR", "what": "„nur in den eigenen Geschäften“ → „in der Regel nur im eigenen Handel“; CSRD-Pflicht auf große Unternehmen bezogen", "why": "Präzisierung; Omnibus-Paket 2026 hat den CSRD-Anwenderkreis stark verkleinert."},
  {"s": "OPT-B", "card": "Abgrenzen: 10 neue Paare", "what": "Preisuntergrenze–Höchst- und Mindestpreis, AIDA–Customer Journey, Influencer Marketing–Social Commerce, Wertschöpfungskette–Supply Chain Management, Megatrends–Hype Cycle, Digitale Plattformen–Plattformökonomie, Lewin–Streich, Cultural Fit–Diversity, Marke–Employer Branding, Agilität–Scrum", "why": "Prüfungstypische Abgrenzungsfragen ohne redaktionelle Musterantwort."},
  {"s": "OPT-A", "card": "Arbeitsmarkt (Lage Ende 2026)", "what": "Auf November 2026 aktualisiert (2,936 Mio., 6,2 %, +51.000 zum Vorjahr, 646.000 Stellen)", "why": "Neue BA-Zahlen vom 27.11.2026; Recherche am 04.12.2026."},
  {"s": "OPT-A", "card": "EZB-Leitzins (Lage Ende 2026), Handelspolitik EU–USA (Lage Ende 2026)", "what": "Euroraum-Inflation bis November 2026 (Okt. 4,0 %, Nov. 3,7 %) und nächste Sitzung 17.12.2026 ergänzt; US-Vorschlag vom 25.11.2026 als Section-301-Zoll präzisiert (noch nicht in Kraft); alle 6 Aktuell-Karten neu gegengeprüft, chk 2026-12", "why": "Recherche bei EZB, Eurostat, Destatis, BA und USTR-Berichten am 04.12.2026."},
  {"s": "OPT-A", "card": "Innen- und Außenfinanzierung", "what": "Neue Karte (Kernthema): Herkunft des Kapitals, Selbstfinanzierung, Abschreibungs- und Rückstellungsgegenwerte, Lohmann-Ruchti-Effekt, Vier-Felder-Matrix", "why": "Klassischer Prüfungsbegriff der Finanzierung fehlte; Querverweise von Eigen-/Fremdfinanzierung und Factoring ergänzt."},
  {"s": "OPT-A", "card": "Factoring, Leasing vs. Kreditkauf, Eigenfinanzierung, Insolvenzgründe, Bezugsrecht, Rentabilitätsvergleichsrechnung", "what": "Bilanzverkürzung nur beim echten Factoring (unechtes = Kredit), Kosten ergänzt; IFRS 16 (Leasingnehmer bilanziert Nutzungsrecht) ergänzt; Eigenfinanzierung in Beteiligungs- und Selbstfinanzierung gegliedert; drohende Zahlungsunfähigkeit mit 24-Monats-Prognose; § 186 Abs. 3 AktG präzisiert; Ø-Kapital und Gewinn vor kalk. Zinsen bei der Rentabilitätsrechnung", "why": "Fachliche Prüfung der Finanzierungskarten (OPT-A): typische Prüfer-Nachfragen waren sonst falsch oder nicht beantwortbar."},
  {"s": "OPT-A", "card": "Bruttoinlandsprodukt (BIP), Marktgleichgewicht (Angebot und Nachfrage)", "what": "Zwei neue Kernthema-Karten: BIP (drei Rechenwege, nominal/real, BNE, Grenzen als Wohlstandsmaß, Stand 2025) und Marktgleichgewicht (Kurven, Überhänge, Verschiebung, Renten, Preisfunktionen)", "why": "Grundbegriffe der VWL fehlten, obwohl Konjunktur-, Inflations- und Höchstpreis-Karten darauf aufbauen."},
  {"s": "OPT-A", "card": "Sozialversicherung, Brutto zu Netto, Grenz- vs. Durchschnittssteuersatz, Mindestlohn, Steuerprogression, Gender Pay Gap, EZB: Mandat & Instrumente, Zölle & Protektionismus, Konjunktur(-zyklus), Marktformen, Bruttogehalt vs. zvE", "what": "Beitragsbemessungsgrenzen 2026/2027 und Ø-Zusatzbeitrag 2027 (2,9 %) ergänzt, Pflege-Zuschlag 0,9 % weiter als geplant markiert; Grundfreibetrag 2027 weiter „geplant“ (Gesetz noch nicht verabschiedet); Gender Pay Gap 2025 (16 %/6 %); Art. 127 AEUV und 21 Euro-Länder; USA größtes Abnehmerland, China größter Handelspartner; technische Rezession; Nachfrageseite im Marktformenschema; Mindestlohnkommission ohne Stimmrecht der Wissenschaft; Arbeitnehmer-Pauschbetrag 1.230 €; acht Karten chk 2026-12", "why": "Fachliche Prüfung VWL (OPT-A), Recherche bei Destatis, DRV, BMG, Bundestag am 04.12.2026."},
  {"s": "OPT-A", "card": "EU AI Act", "what": "Digital Omnibus (VO (EU) 2026/1744) nachgeprüft: KI-Kompetenz (Art. 4) bleibt Pflicht, aber abgeschwächt auf „Maßnahmen zur Förderung“ ohne festes Kompetenzniveau; Hochrisiko-Termine 02.12.2027/02.08.2028 bestätigt; Kennzeichnung generativer Bestandssysteme seit 02.12.2026; zwei zusätzliche Verbote seit 02.12.2026", "why": "Anfrage Inhaltsteam B über den Projektleiter; Recherche am 04.12.2026."},
  {"s": "OPT-A", "card": "Recht: Bürgschaft, Kapitalgesellschaften, Kündigungsschutz, Kaufvertrag, Fernabsatzvertrag, DSGVO, UWG, Produkthaftung, Compliance-Pflichten, Gewerbesteuer, Freier Beruf, Tarifvertrag, Renteneintritt, Vertragsarten, LkSG", "what": "Bürgschafts-Beispiel korrigiert (nicht die GmbH haftet beschränkt, sondern die Gesellschafter haften nicht persönlich); Mutterschutz bis 4 Monate nach Entbindung, Elternzeit; Aufsichtsrat GmbH erst ab 500 AN; UG und Gesamtsteuerlast ~30 %; Abnahmepflicht des Käufers; § 312c-Vertriebssystem; DSGVO-Bußgeld 20 Mio. € oder 4 %; Newsletter-Ausnahme § 7 Abs. 3 UWG; Verbraucher-Schadensersatz § 9 Abs. 2 UWG; neue Produkthaftung (Importeur, Fulfilment, Marktplatz) und Verkündung; GPSR seit 13.12.2024; Hinzurechnungen bei der Gewerbesteuer; Abfärbe-Bagatellgrenze; Tarifbindung; Rentenniveau-Haltelinie 48 % bis 2031; Rechtsstände chk 2026-12", "why": "Fachliche Prüfung Recht (OPT-A)."},
  {"s": "OPT-A", "card": "Rechnungswesen (alle 52 Karten)", "what": "Fifo/Lifo um Durchschnittsbewertung und IFRS-Lifo-Verbot ergänzt, Cashflow-Definition widerspruchsfrei, degressive AfA mit Obergrenze (3-fach, max. 30 %), Inventurfristen, Größenklassen-Stand bestätigt, Querverweis Abschreibung → Innen- und Außenfinanzierung", "why": "Fachliche Prüfung Stand 12/2026"},
  {"s": "OPT-A", "card": "Fallaufgaben (alle 16 Fälle)", "what": "Musterlösungen mit den geprüften Karten abgeglichen: Vernichtungsverbot (ESPR, seit 19.07.2026), Klimaneutral-Verbot seit 27.09.2026, AI-Act-Transparenzpflicht seit 02.08.2026, Rückstellungsbewertung nach § 253 HGB, Bilanzverkürzung beim echten Factoring", "why": "Fachliche Prüfung Stand 12/2026"},
  {"s": "FAKT", "card": "Vertragsarten (BGB)", "what": "Darlehensvertrag: § 488 BGB nur für das Gelddarlehen, Sachdarlehen nach § 607 BGB ergänzt", "why": "Faktencheck 04.12.2026: § 488 BGB regelt ausschließlich das Gelddarlehen, das Sachdarlehen steht in §§ 607 ff. BGB (gesetze-im-internet.de)."},
  {"s": "FAKT", "card": "Abgrenzen: Agilität–Scrum", "what": "„Rollen“ → „Verantwortlichkeiten“", "why": "Faktencheck 04.12.2026: Der Scrum Guide 2020 spricht von Verantwortlichkeiten (Accountabilities) statt Rollen; einheitlich mit der Karte Scrum."},
  {"s": "FAKT", "card": "Alle OPT-A/OPT-B-Änderungen", "what": "Rund 90 neue oder geänderte Tatsachenbehauptungen (Zahlen, Daten, Fundstellen) unabhängig gegengeprüft; bis auf die zwei Präzisierungen oben bestätigt", "why": "Faktencheck 04.12.2026 u. a. bei EZB (Beschlüsse 10.09. und 29.10.2026), Eurostat (Schnellschätzung 01.12.2026), BA (Monatsbericht 27.11.2026), Destatis (BIP 2025, Gender Pay Gap 2025, Außenhandel 2025), DRV/Bundesrat (Rechengrößen 2027), BMG (Zusatzbeitrag 2027), Fachpresse zu VO (EU) 2026/1744, RL (EU) 2026/470, RL (EU) 2024/2831 und VO (EU) 2026/1455, Bundestag (Produkthaftungsrecht 08.10.2026), IHK (Widerrufsbutton, EmpCo-UWG, Recht auf Reparatur)."},
  {"s": "LEKTORAT", "card": "17 Karten: Digital Twin, Plattformökonomie, KI und der Arbeitsplatz der Zukunft, Bezugsrecht, Betriebsformen des Handels, Customer Relationship Management, Influencer Marketing, SEO / SEA, Preisdifferenzierung & Dynamic Pricing, Diversity, Plattformhaftung, Freier Beruf, Sozialauswahl, Treu und Glauben, Circular Economy, ESG / Sustainable Commerce, Marktgleichgewicht (Angebot und Nachfrage)", "what": "Je eine Antwort auf eine Prüfer-Nachfrage von 340–618 auf höchstens rund 320 Zeichen gekürzt; Paragraphen, Daten und Zahlen bleiben, Beispiele und Nebensätze entfallen", "why": "Antworten auf Nachfragen sollen sich in der mündlichen Prüfung in zwei bis drei Sätzen sagen lassen."}
];
