/* Kategorie „rechnungswesen“ – 52 Karten. Format: siehe _init.js und docs/INHALTE.md */
TERMS.push(...[
  {
    "id": "abschreibung",
    "t": "Abschreibung",
    "c": "rechnungswesen",
    "f": 3,
    "d": "Die planmäßige Verteilung der Anschaffungs- oder Herstellungskosten eines Vermögensgegenstands über seine Nutzungsdauer, die den Wertverzehr in der Buchhaltung abbildet. Abschreibungen mindern als Aufwand den Gewinn, sind aber nicht zahlungswirksam und werden im Cashflow wieder hinzugerechnet. Welche Methoden es gibt (linear, degressiv, leistungsabhängig, außerplanmäßig) und was der Restbuchwert ist, steht auf der Karte „Abschreibungsarten & Restwert“.",
    "n": [
      [
        "Warum mindert die Abschreibung den Gewinn, aber nicht die Liquidität?",
        "Sie ist Aufwand in der GuV, es fließt aber kein Geld ab – das Geld ging schon beim Kauf raus. Deshalb wird sie im Cashflow wieder hinzugerechnet."
      ],
      [
        "Wie wirkt Abschreibung als Finanzierung?",
        "Über die Verkaufspreise verdiente Abschreibungsgegenwerte fließen zurück, ohne als Gewinn ausgeschüttet zu werden (Finanzierung aus Abschreibungsrückflüssen, Kapitalfreisetzungseffekt). Werden sie sofort reinvestiert, kann sich die Kapazität erweitern (Lohmann-Ruchti-Effekt)."
      ]
    ],
    "kp": [
      "Verteilt Anschaffungs-/Herstellungskosten über die Nutzungsdauer",
      "Bildet den Wertverzehr in der Buchhaltung ab",
      "Mindert als Aufwand den Gewinn",
      "Nicht zahlungswirksam, im Cashflow wieder hinzugerechnet"
    ],
    "p": {
      "a": "Planmäßige Verteilung der Anschaffungs- oder Herstellungskosten über die Nutzungsdauer; bildet den Wertverzehr ab. Mindert als Aufwand den Gewinn, ist aber nicht zahlungswirksam.",
      "n": [
        [
          "Warum mindert die Abschreibung den Gewinn, aber nicht die Liquidität?",
          "Sie ist Aufwand in der GuV, Geld fließt aber nur beim Kauf ab; deshalb wird sie im Cashflow wieder hinzugerechnet."
        ],
        [
          "Wie wirkt Abschreibung als Finanzierungsquelle?",
          "Über die Verkaufspreise verdiente Abschreibungsgegenwerte fließen zurück, ohne als Gewinn ausgeschüttet zu werden (Kapitalfreisetzungseffekt).",
          [
            [
              "Was besagt der Lohmann-Ruchti-Effekt?",
              "Werden die Abschreibungsrückflüsse sofort reinvestiert, kann sich die Periodenkapazität erweitern (Kapazitätserweiterungseffekt)."
            ]
          ]
        ]
      ]
    },
    "r": [
      "Abschreibungsarten & Restwert",
      "Nicht abnutzbares Anlagevermögen",
      "Cashflow",
      "Niederstwertprinzip",
      "Innen- und Außenfinanzierung"
    ],
    "x": "Ein Onlinehändler kauft für 60.000 € eine Verpackungsanlage mit 5 Jahren Nutzungsdauer. Jedes Jahr bucht er 12.000 € Abschreibung als Aufwand – der Gewinn sinkt jeweils um 12.000 €, das Bankkonto aber nur einmal beim Kauf."
  },
  {
    "id": "anschaffungsnebenkosten",
    "t": "Anschaffungsnebenkosten",
    "c": "rechnungswesen",
    "r": ["Anschaffungswertprinzip", "Abschreibung", "Skonto", "Umsatzsteuer & Vorsteuer"],
    "d": "Zusätzliche Kosten neben dem Kaufpreis, die zur Erlangung der Betriebsbereitschaft eines Vermögensgegenstands anfallen, z. B. Transport, Zoll oder Montage. Sie erhöhen die Anschaffungskosten und damit die Bemessungsgrundlage für die Abschreibung, im Unterschied zu Anschaffungspreisminderungen wie Skonto, die abgezogen werden.",
    "x": "Ein Onlinehändler kauft eine Kommissionieranlage für 100.000 € netto, zahlt 5.000 € Transport und 3.000 € Montage und zieht 2 % Skonto (2.000 €) ab. Die Anschaffungskosten betragen 100.000 + 5.000 + 3.000 − 2.000 = 106.000 € und bilden die Bemessungsgrundlage der Abschreibung.",
    "n": [
      [
        "Gehört die Vorsteuer zu den Anschaffungskosten?",
        "Nein, die abziehbare Vorsteuer gehört nicht zu den Anschaffungskosten (§ 9b Abs. 1 EStG); nur nicht abziehbare Vorsteuer erhöht sie."
      ],
      [
        "Dürfen Gemeinkosten, etwa anteilige Kosten der Einkaufsabteilung, als Anschaffungsnebenkosten aktiviert werden?",
        "Nein, nach § 255 Abs. 1 HGB zählen nur Aufwendungen, die dem Vermögensgegenstand einzeln zugeordnet werden können; Gemeinkosten sind als laufender Aufwand zu erfassen."
      ]
    ],
    "p": {
      "a": "Kosten neben dem Kaufpreis, um einen Vermögensgegenstand betriebsbereit zu machen, z. B. Transport, Zoll, Montage. Sie erhöhen die Anschaffungskosten und damit die AfA-Basis.",
      "n": [
        [
          "Gehört die Vorsteuer zu den Anschaffungskosten?",
          "Nein, abziehbare Vorsteuer nicht (§ 9b Abs. 1 EStG); nur nicht abziehbare Vorsteuer erhöht die Anschaffungskosten."
        ],
        [
          "Dürfen Gemeinkosten der Einkaufsabteilung als Nebenkosten aktiviert werden?",
          "Nein, nach § 255 Abs. 1 HGB nur einzeln zurechenbare Aufwendungen; Gemeinkosten sind laufender Aufwand."
        ],
        [
          "Wie wird Skonto bei den Anschaffungskosten behandelt?",
          "Als Anschaffungspreisminderung: wird abgezogen, im Gegensatz zu den Nebenkosten, die hinzugerechnet werden."
        ]
      ]
    }
  },
  {
    "id": "anschaffungswertprinzip",
    "t": "Anschaffungswertprinzip",
    "c": "rechnungswesen",
    "f": 1,
    "d": "Vermögensgegenstände dürfen höchstens zu ihren ursprünglichen Anschaffungs- oder Herstellungskosten angesetzt werden (Bewertungsobergrenze). Es verhindert, dass Unternehmen ihr Vermögen durch bloße Wertsteigerungen schönrechnen; eine Zuschreibung über die ursprünglichen Kosten hinaus ist grundsätzlich nicht zulässig, selbst wenn der Marktwert gestiegen ist.",
    "n": [
      [
        "Was gehört zu den Anschaffungskosten?",
        "Kaufpreis plus Anschaffungsnebenkosten (Transport, Montage, Zoll) minus Anschaffungspreisminderungen (Skonto, Rabatt); die Umsatzsteuer gehört nicht dazu, wenn sie als Vorsteuer abziehbar ist."
      ],
      [
        "Warum darf man nicht zum höheren Marktwert bilanzieren?",
        "Unrealisierte Gewinne dürfen nach dem Vorsichts- und Realisationsprinzip nicht ausgewiesen werden."
      ]
    ],
    "kp": [
      "Vermögen höchstens zu Anschaffungs-/Herstellungskosten ansetzen",
      "Bewertungsobergrenze: kein Schönrechnen durch Wertsteigerungen",
      "Zuschreibung darüber hinaus auch bei höherem Marktwert unzulässig"
    ],
    "p": {
      "a": "Vermögensgegenstände höchstens zu Anschaffungs- oder Herstellungskosten ansetzen (Bewertungsobergrenze); Zuschreibung über diese hinaus ist auch bei gestiegenem Marktwert unzulässig.",
      "n": [
        [
          "Was gehört zu den Anschaffungskosten?",
          "Kaufpreis + Anschaffungsnebenkosten (Transport, Montage, Zoll) − Anschaffungspreisminderungen (Skonto, Rabatt); abziehbare Vorsteuer nicht."
        ],
        [
          "Warum darf man nicht zum höheren Marktwert bilanzieren?",
          "Unrealisierte Gewinne dürfen nach Vorsichts- und Realisationsprinzip nicht ausgewiesen werden.",
          [
            [
              "Was entsteht durch das Anschaffungswertprinzip in der Bilanz, wenn Marktwerte steigen?",
              "Stille Reserven: Der tatsächliche Wert liegt über dem Buchwert; aufgedeckt werden sie erst bei Veräußerung."
            ]
          ]
        ]
      ]
    },
    "r": [
      "Anschaffungsnebenkosten",
      "Niederstwertprinzip",
      "Vorsichtsprinzip"
    ],
    "x": "Ein Unternehmen hat 2015 ein Grundstück für 500.000 € gekauft, heute ist es 900.000 € wert. In der Bilanz steht es weiterhin mit 500.000 €; die 400.000 € Wertsteigerung sind eine stille Reserve."
  },
  {
    "id": "break-even-analyse",
    "t": "Break-Even-Analyse",
    "c": "rechnungswesen",
    "r": ["Deckungsbeitragsrechnung", "Fixkostendegression", "Preisuntergrenze", "Kostenfunktion"],
    "d": "Sie ermittelt die Absatz- oder Umsatzmenge, bei der Erlöse und Gesamtkosten gleich hoch sind (Gewinnschwelle): Break-Even-Menge = Fixkosten / (Preis − variable Stückkosten). Unterhalb dieser Menge entsteht ein Verlust, oberhalb ein Gewinn; die Analyse zeigt, wie sensibel der Erfolg auf Preis-, Kosten- oder Mengenänderungen reagiert.",
    "x": "Bei Fixkosten von 50.000 €, einem Verkaufspreis von 20 € und variablen Stückkosten von 12 € liegt die Gewinnschwelle bei 50.000 / (20−12) = 6.250 verkauften Einheiten.",
    "n": [
      [
        "Wie ermittelt man den Break-Even-Umsatz statt der Break-Even-Menge?",
        "Break-Even-Umsatz = Fixkosten / Deckungsbeitragsquote (Stückdeckungsbeitrag / Preis); bei 50.000 € Fixkosten und einer DB-Quote von 0,4 (8 € von 20 €) also 125.000 € Umsatz, das entspricht 6.250 Einheiten zu je 20 €."
      ],
      [
        "Wo liegen die Grenzen der Break-Even-Analyse?",
        "Sie unterstellt lineare Kosten- und Erlösverläufe, konstante Preise und eine eindeutige Trennung in fixe und variable Kosten; bei mehreren Produkten ist sie nur mit Annahmen zum Absatzmix anwendbar."
      ]
    ],
    "p": {
      "a": "Ermittelt die Gewinnschwelle, an der Erlöse = Gesamtkosten: Break-Even-Menge = Fixkosten ÷ (Preis − variable Stückkosten). Darunter Verlust, darüber Gewinn.",
      "n": [
        [
          "Wie ermittelt man den Break-Even-Umsatz statt der Menge?",
          "Fixkosten ÷ Deckungsbeitragsquote (Stück-DB ÷ Preis); z. B. 50.000 € ÷ 0,4 = 125.000 € Umsatz."
        ],
        [
          "Wo liegen die Grenzen der Break-Even-Analyse?",
          "Unterstellt lineare Kosten/Erlöse, konstante Preise und klare Fix/variabel-Trennung; bei mehreren Produkten nur mit Annahmen zum Absatzmix."
        ],
        [
          "Was zeigt die Break-Even-Analyse über die Sensitivität?",
          "Wie stark sich die Gewinnschwelle bei Änderungen von Preis, Fixkosten oder variablen Kosten verschiebt."
        ]
      ]
    }
  },
  {
    "id": "budgetierung",
    "t": "Budgetierung",
    "c": "rechnungswesen",
    "r": ["Controlling", "Balanced Scorecard", "Quantitative Personalplanung"],
    "d": "Der Prozess der Planung und Zuweisung finanzieller Mittel für einen bestimmten Zeitraum, meist als Grundlage für Controlling und Soll-Ist-Vergleiche. Budgets werden top-down (von der Leitung vorgegeben), bottom-up (von Fachbereichen erarbeitet) oder im Gegenstromverfahren (Kombination) erstellt und dienen sowohl der Planung als auch als Kontrollmaßstab.",
    "x": "Die Geschäftsleitung eines Onlinehändlers gibt top-down ein Marketingbudget von 2 Mio. € für das Jahr vor, die Teams für Suchmaschinenwerbung, Social Media und CRM melden bottom-up ihren Bedarf, und im Gegenstromverfahren wird die Aufteilung abgestimmt. Monatlich vergleicht das Controlling die Ist-Ausgaben mit dem Budget und analysiert Abweichungen.",
    "n": [
      [
        "Was versteht man unter Zero-Base-Budgeting?",
        "Jedes Budget wird ohne Rückgriff auf Vorjahreswerte von null an neu begründet; das verhindert eine bloße Fortschreibung, ist aber sehr aufwendig."
      ],
      [
        "Welche typischen Probleme bringt Budgetierung mit sich?",
        "Bereiche bauen Budgetpolster ein, und zum Periodenende werden Restbudgets oft ausgegeben, um Kürzungen im Folgejahr zu vermeiden („Dezemberfieber“); zudem veralten starre Jahresbudgets in dynamischen Märkten schnell."
      ]
    ],
    "p": {
      "a": "Planung und Zuweisung finanzieller Mittel für einen Zeitraum; Basis für Soll-Ist-Vergleiche. Erstellung top-down, bottom-up oder im Gegenstromverfahren.",
      "n": [
        [
          "Was versteht man unter Zero-Base-Budgeting?",
          "Jedes Budget wird ohne Vorjahreswerte von null an neu begründet; verhindert Fortschreibung, ist aber sehr aufwendig."
        ],
        [
          "Welche typischen Probleme bringt Budgetierung mit sich?",
          "Budgetpolster, „Dezemberfieber“ (Restbudgets ausgeben, um Kürzungen zu vermeiden); starre Jahresbudgets veralten schnell."
        ],
        [
          "Was ist das Gegenstromverfahren bei der Budgetierung?",
          "Kombination: Leitung gibt Rahmenziele top-down vor, Fachbereiche planen bottom-up, anschließend Abstimmung beider Pläne."
        ]
      ]
    }
  },
  {
    "id": "cash-flow",
    "t": "Cashflow",
    "c": "rechnungswesen",
    "r": ["Abschreibung", "Liquiditätsgrade (Liquiditätsrechnung)", "Unternehmensbewertung (DCF, Multiples)", "Auszahlung, Ausgabe, Aufwand, Kosten (Abgrenzung)"],
    "d": "Der Zahlungsmittelüberschuss (Einzahlungen − Auszahlungen) einer Periode; er zeigt, wie viel liquide Mittel tatsächlich erwirtschaftet wurden, unabhängig vom bilanziellen Gewinn. In der Kapitalflussrechnung wird er in operativen Cashflow (laufende Geschäftstätigkeit, im engeren Sinne „der“ Cashflow), Investitions- und Finanzierungs-Cashflow unterteilt und gilt als weniger manipulierbar als der buchhalterische Gewinn.",
    "x": "Ein Onlinehändler weist 1 Mio. € Jahresüberschuss aus, hat 300.000 € Abschreibungen und baut seine Vorräte um 500.000 € auf. Der operative Cashflow beträgt vereinfacht 1.000.000 + 300.000 − 500.000 = 800.000 € und liegt damit unter dem Gewinn.",
    "n": [
      [
        "Wie wird der operative Cashflow indirekt ermittelt?",
        "Ausgehend vom Jahresergebnis werden nicht zahlungswirksame Aufwendungen wie Abschreibungen addiert, nicht zahlungswirksame Erträge abgezogen und Veränderungen von Vorräten, Forderungen und Verbindlichkeiten berücksichtigt."
      ],
      [
        "Was ist der Free Cashflow?",
        "Vereinfacht der operative Cashflow abzüglich der Netto-Investitionsauszahlungen; er zeigt, welche Mittel für Zinsen, Tilgung oder Ausschüttungen frei verfügbar sind."
      ]
    ],
    "p": {
      "a": "Zahlungsmittelüberschuss, v. a. aus laufender Geschäftstätigkeit; zeigt die tatsächlich erwirtschafteten liquiden Mittel. Unterteilt in operativen, Investitions- und Finanzierungs-Cashflow.",
      "n": [
        [
          "Wie wird der operative Cashflow indirekt ermittelt?",
          "Jahresergebnis + nicht zahlungswirksame Aufwendungen (z. B. Abschreibungen) − nicht zahlungswirksame Erträge ± Veränderung von Vorräten, Forderungen, Verbindlichkeiten."
        ],
        [
          "Was ist der Free Cashflow?",
          "Vereinfacht operativer Cashflow − Netto-Investitionsauszahlungen; frei verfügbar für Zinsen, Tilgung, Ausschüttungen."
        ],
        [
          "Warum gilt der Cashflow als aussagekräftiger als der Gewinn?",
          "Er ist weniger durch Bewertungswahlrechte beeinflussbar und damit schwerer zu manipulieren als der buchhalterische Gewinn."
        ]
      ]
    }
  },
  {
    "id": "controlling",
    "t": "Controlling",
    "c": "rechnungswesen",
    "r": ["Budgetierung", "Balanced Scorecard", "Kennzahl (vorlaufende und nachlaufende)", "Deckungsbeitragsrechnung"],
    "d": "Eine Unternehmensfunktion, die Planung, Steuerung und Kontrolle betrieblicher Abläufe unterstützt, u. a. durch Kennzahlen, Soll-Ist-Vergleiche und Abweichungsanalysen. Man unterscheidet operatives Controlling (kurzfristig, z. B. Kosten) von strategischem Controlling (langfristig, z. B. Erfolgspotenziale).",
    "x": "Im E-Commerce überwacht das operative Controlling monatlich Kennzahlen wie Retourenquote, Kosten pro Bestellung und Deckungsbeitrag je Warengruppe im Soll-Ist-Vergleich. Das strategische Controlling bewertet dagegen z. B., ob sich der Markteintritt in ein neues Land langfristig lohnt.",
    "n": [
      [
        "Worin unterscheiden sich Controlling und Kontrolle?",
        "Kontrolle ist der vergangenheitsbezogene Soll-Ist-Vergleich; Controlling umfasst zusätzlich Planung, Informationsversorgung und Steuerung und ist zukunftsorientiert."
      ],
      [
        "Welche Instrumente nutzt das strategische Controlling?",
        "Z. B. SWOT-Analyse, Portfolio-Analysen, Szenariotechnik oder die Balanced Scorecard, um langfristige Erfolgspotenziale zu erkennen und zu sichern."
      ]
    ],
    "p": {
      "a": "Unterstützt Planung, Steuerung und Kontrolle, u. a. mit Kennzahlen, Soll-Ist-Vergleichen und Abweichungsanalysen. Operativ (kurzfristig, Kosten) vs. strategisch (Erfolgspotenziale).",
      "n": [
        [
          "Worin unterscheiden sich Controlling und Kontrolle?",
          "Kontrolle ist der vergangenheitsbezogene Soll-Ist-Vergleich; Controlling umfasst zusätzlich Planung, Information und Steuerung – zukunftsorientiert."
        ],
        [
          "Welche Instrumente nutzt das strategische Controlling?",
          "Z. B. SWOT-Analyse, Portfolio-Analysen, Szenariotechnik, Balanced Scorecard.",
          [
            [
              "Wie verbindet die Balanced Scorecard Strategie und Kennzahlen?",
              "Über Ursache-Wirkungs-Ketten: vorlaufende Leistungstreiber (z. B. Kundenzufriedenheit) werden mit nachlaufenden Ergebniskennzahlen verknüpft."
            ]
          ]
        ]
      ]
    }
  },
  {
    "id": "deckungsbeitragsrechnung",
    "t": "Deckungsbeitragsrechnung",
    "c": "rechnungswesen",
    "f": 1,
    "d": "Eine Teilkostenrechnung, die vom Erlös die variablen Kosten abzieht: Deckungsbeitrag = Erlös − variable Kosten. Sie erlaubt kurzfristige Entscheidungen wie Sortimentsentscheidungen, da sie zeigt, welchen Beitrag ein Produkt zur Deckung der Fixkosten leistet, auch wenn die Vollkostenrechnung es fälschlich als unrentabel ausweisen würde.",
    "x": "Ein Produkt mit 30 € Verkaufspreis und 18 € variablen Kosten je Stück leistet einen Deckungsbeitrag von 12 € – selbst wenn eine Vollkostenrechnung es wegen anteiliger Fixkosten als „unrentabel“ ausweist, lohnt sich die Produktion kurzfristig, solange der Deckungsbeitrag positiv ist.",
    "n": [
      [
        "Wann sollte man einen Zusatzauftrag annehmen?",
        "Kurzfristig, wenn freie Kapazitäten bestehen und der Preis über den variablen Kosten liegt (positiver Deckungsbeitrag)."
      ],
      [
        "Was ist der Unterschied zur Vollkostenrechnung?",
        "Die Teilkostenrechnung rechnet nur variable Kosten zu und vermeidet willkürliche Fixkostenschlüssel."
      ]
    ],
    "kp": [
      "Teilkostenrechnung: Deckungsbeitrag = Erlös − variable Kosten",
      "Zeigt den Beitrag eines Produkts zur Fixkostendeckung",
      "Basis für kurzfristige Entscheidungen, z. B. Sortimentswahl",
      "Vollkostenrechnung kann ein Produkt fälschlich als unrentabel zeigen"
    ],
    "p": {
      "a": "Teilkostenrechnung: Deckungsbeitrag = Erlös − variable Kosten. Zeigt, was ein Produkt zur Fixkostendeckung beiträgt; Basis für kurzfristige Entscheidungen.",
      "n": [
        [
          "Wann sollte man einen Zusatzauftrag annehmen?",
          "Kurzfristig, wenn freie Kapazitäten bestehen und der Preis über den variablen Kosten liegt (positiver DB).",
          [
            [
              "Warum gilt die Annahme von Zusatzaufträgen über den variablen Kosten nur kurzfristig?",
              "Langfristig müssen auch die Fixkosten gedeckt werden; dauerhafte Preise nur über variablen Kosten führen zu Verlusten."
            ]
          ]
        ],
        [
          "Was unterscheidet die Deckungsbeitragsrechnung von der Vollkostenrechnung?",
          "Nur variable Kosten werden den Produkten zugerechnet; willkürliche Fixkostenschlüsselung entfällt."
        ],
        [
          "Warum kann ein Produkt mit Vollkostenverlust im Sortiment bleiben?",
          "Hat es einen positiven DB, trägt es zur Fixkostendeckung bei; ohne es müssten die Fixkosten von anderen Produkten getragen werden."
        ]
      ]
    },
    "r": [
      "Deckungsbeitrag I–III (mehrstufige DB-Rechnung)",
      "Break-Even-Analyse",
      "Teilkostenrechnung",
      "Vollkostenrechnung"
    ]
  },
  {
    "id": "ebit",
    "t": "EBIT",
    "c": "rechnungswesen",
    "r": ["Gewinn- und Verlustrechnung", "Return on Investment (ROI / DuPont-Schema)", "Gesamtkapitalrentabilität", "Unternehmensbewertung (DCF, Multiples)"],
    "d": "Earnings Before Interest and Taxes: EBIT = Jahresüberschuss + Ertragsteuern + Zinsaufwand − Zinserträge, also das operative Ergebnis vor Finanzergebnis und Steuern. Da EBIT unabhängig von Kapitalstruktur und Steuersätzen ist, eignet es sich gut zum Vergleich der operativen Ertragskraft unterschiedlich finanzierter Unternehmen.",
    "x": "Jahresüberschuss 700.000 €, Ertragsteuern 300.000 €, Zinsaufwand 150.000 €, Zinserträge 50.000 €: EBIT = 700.000 + 300.000 + 150.000 − 50.000 = 1,1 Mio. €.",
    "n": [
      [
        "Worin unterscheidet sich das EBITDA vom EBIT?",
        "Beim EBITDA werden zusätzlich die Abschreibungen herausgerechnet; das erleichtert den Vergleich unterschiedlich investitionsintensiver Unternehmen, blendet aber den Werteverzehr des Anlagevermögens aus."
      ],
      [
        "Ist das EBIT gesetzlich definiert?",
        "Nein, das EBIT ist im HGB nicht als Posten definiert; Unternehmen berechnen es teils unterschiedlich und weisen oft „bereinigte“ Werte ohne Sondereffekte aus, was Vergleiche erschwert."
      ]
    ],
    "p": {
      "a": "Earnings Before Interest and Taxes: Jahresüberschuss + Ertragsteuern + Zinsaufwand − Zinserträge. Operatives Ergebnis, unabhängig von Kapitalstruktur und Steuern.",
      "n": [
        [
          "Worin unterscheidet sich das EBITDA vom EBIT?",
          "Zusätzlich ohne Abschreibungen; erleichtert Vergleich unterschiedlich investitionsintensiver Firmen, blendet aber den Werteverzehr aus."
        ],
        [
          "Ist das EBIT gesetzlich definiert?",
          "Nein, nicht im HGB; Berechnungen variieren, oft „bereinigte“ Werte ohne Sondereffekte – das erschwert Vergleiche."
        ],
        [
          "Wofür eignet sich das EBIT besonders?",
          "Zum Vergleich der operativen Ertragskraft unterschiedlich finanzierter Unternehmen, da Finanzergebnis und Steuern herausgerechnet sind."
        ]
      ]
    }
  },
  {
    "id": "eigenkapitalrentabilit-t",
    "t": "Eigenkapitalrentabilität",
    "c": "rechnungswesen",
    "f": 1,
    "d": "Eigenkapitalrentabilität = Gewinn / Eigenkapital. Sie zeigt aus Sicht der Eigentümer, wie profitabel ihr eingesetztes Kapital verzinst wird, und steigt durch den Leverage-Effekt, wenn zusätzliches, günstiges Fremdkapital eingesetzt wird.",
    "x": "Erzielt ein Unternehmen 80.000 € Gewinn bei 400.000 € eingesetztem Eigenkapital, beträgt die Eigenkapitalrentabilität 20 % – ein Wert, an dem Eigentümer die Verzinsung ihres investierten Kapitals ablesen.",
    "n": [
      [
        "Was ist die Fremdkapitalrentabilität?",
        "Fremdkapitalzinsen / Fremdkapital – also die Verzinsung aus Sicht der Kreditgeber bzw. die Kosten des Fremdkapitals für das Unternehmen."
      ],
      [
        "Warum ist eine sehr hohe EK-Rentabilität nicht automatisch gut?",
        "Sie kann durch hohe Verschuldung entstehen (Leverage) und geht dann mit hohem Risiko einher."
      ]
    ],
    "kp": [
      "Eigenkapitalrentabilität = Gewinn / Eigenkapital",
      "Zeigt die Verzinsung des Kapitals der Eigentümer",
      "Steigt durch den Leverage-Effekt bei günstigem Fremdkapital"
    ],
    "p": {
      "a": "Gewinn ÷ Eigenkapital. Zeigt, wie sich das Kapital der Eigentümer verzinst; steigt durch den Leverage-Effekt bei günstigem Fremdkapital.",
      "n": [
        [
          "Was ist die Fremdkapitalrentabilität?",
          "FK-Zinsen ÷ Fremdkapital: Verzinsung aus Sicht der Kreditgeber bzw. Kosten des Fremdkapitals."
        ],
        [
          "Warum ist eine sehr hohe EK-Rentabilität nicht automatisch gut?",
          "Sie kann durch hohe Verschuldung (Leverage) entstehen und geht dann mit hohem Risiko einher.",
          [
            [
              "Wann schlägt der Leverage-Effekt bei der EK-Rentabilität ins Negative um?",
              "Wenn die Gesamtkapitalrentabilität unter den FK-Zins fällt; dann senkt zusätzliches Fremdkapital die EK-Rentabilität."
            ]
          ]
        ]
      ]
    },
    "r": [
      "Gesamtkapitalrentabilität",
      "Leverage-Effekt",
      "Return on Investment (ROI / DuPont-Schema)"
    ],
    "k": "Die Eigenkapitalrentabilität (Gewinn / Eigenkapital) zeigt, wie hoch sich das Kapital der Eigentümer verzinst."
  },
  {
    "id": "fifo",
    "t": "Fifo / Lifo (Verbrauchsfolgeverfahren)",
    "c": "rechnungswesen",
    "r": ["Niederstwertprinzip", "Inventur & Inventurverfahren", "Inflation"],
    "d": "Verbrauchsfolgeverfahren zur Bewertung gleichartiger Vorräte. First In, First Out (Fifo): Zuerst beschaffte Bestände gelten als zuerst verbraucht bzw. verkauft. Last In, First Out (Lifo): Zuletzt beschaffte Bestände gelten als zuerst verbraucht. Bei steigenden Preisen führt Fifo zu einem niedrigeren Wareneinsatz und damit höherem ausgewiesenem Gewinn als Lifo. Nach Handelsrecht (§ 256 HGB) sind Fifo und Lifo zulässig, steuerrechtlich als Verbrauchsfolge nur Lifo (§ 6 Abs. 1 Nr. 2a EStG), daneben die Durchschnittsbewertung, die in der Praxis am häufigsten genutzt wird. Nach IFRS (IAS 2) ist Lifo verboten.",
    "x": "Bei steigenden Rohstoffpreisen unterstellt Fifo, dass zuerst die günstiger eingekauften älteren Bestände verbraucht werden – der ausgewiesene Wareneinsatz fällt dadurch niedriger und der Gewinn höher aus als bei Lifo.",
    "n": [
      [
        "Gilt neben dem Verbrauchsfolgeverfahren noch eine weitere Bewertungsgrenze?",
        "Ja, für Vorräte gilt zusätzlich das strenge Niederstwertprinzip (§ 253 Abs. 4 HGB): Liegt der Wert am Abschlussstichtag niedriger, ist auf diesen abzuschreiben."
      ],
      [
        "Wie wirkt Lifo bei steigenden Preisen auf die Bilanz?",
        "Der Endbestand wird zu den älteren, niedrigeren Preisen bewertet; es entstehen stille Reserven im Vorratsvermögen, und der niedrigere Gewinn kann steuerlich vorteilhaft sein."
      ]
    ],
    "p": {
      "a": "Verbrauchsfolgeverfahren für gleichartige Vorräte: Fifo – zuerst Beschafftes gilt als zuerst verbraucht; Lifo – zuletzt Beschafftes zuerst. HGB erlaubt beide, steuerlich als Verbrauchsfolge nur Lifo.",
      "n": [
        [
          "Wie wirkt Fifo bei steigenden Preisen auf den Gewinn?",
          "Verbraucht gelten die alten, günstigen Bestände: niedrigerer Wareneinsatz, höherer ausgewiesener Gewinn als bei Lifo."
        ],
        [
          "Wie wirkt Lifo bei steigenden Preisen auf die Bilanz?",
          "Endbestand zu älteren, niedrigeren Preisen: stille Reserven im Vorratsvermögen, niedrigerer Gewinn, steuerlich vorteilhaft."
        ],
        [
          "Gilt neben dem Verbrauchsfolgeverfahren noch eine Bewertungsgrenze?",
          "Ja, das strenge Niederstwertprinzip (§ 253 Abs. 4 HGB): Liegt der Stichtagswert niedriger, ist darauf abzuschreiben."
        ]
      ]
    }
  },
  {
    "id": "gesamtkapitalrentabilit-t",
    "t": "Gesamtkapitalrentabilität",
    "c": "rechnungswesen",
    "f": 1,
    "d": "Gesamtkapitalrentabilität = (Gewinn + Fremdkapitalzinsen) / Gesamtkapital. Die Addition der Fremdkapitalzinsen macht die Kennzahl unabhängig von der Finanzierungsstruktur und damit vergleichbar zwischen unterschiedlich verschuldeten Unternehmen; sie ist zentral für die Beurteilung des Leverage-Effekts.",
    "x": "Erwirtschaftet ein Unternehmen 120.000 € Gewinn zzgl. 30.000 € Fremdkapitalzinsen bei 1.500.000 € Gesamtkapital, liegt die Gesamtkapitalrentabilität bei (120.000+30.000)/1.500.000 = 10 % – unabhängig davon, wie das Kapital finanziert wurde.",
    "n": [
      [
        "Warum addiert man die FK-Zinsen zum Gewinn?",
        "Damit die Kennzahl die Verzinsung des gesamten Kapitals zeigt – unabhängig davon, ob es Eigen- oder Fremdkapital ist."
      ],
      [
        "Wie hängt sie mit dem Leverage-Effekt zusammen?",
        "Liegt sie über dem FK-Zins, steigert zusätzliches Fremdkapital die EK-Rentabilität."
      ]
    ],
    "kp": [
      "(Gewinn + Fremdkapitalzinsen) / Gesamtkapital",
      "Zeigt die Verzinsung des gesamten eingesetzten Kapitals",
      "Unabhängig von der Finanzierungsstruktur, daher vergleichbar",
      "Zentral für die Beurteilung des Leverage-Effekts"
    ],
    "p": {
      "a": "(Gewinn + FK-Zinsen) ÷ Gesamtkapital. Verzinsung des gesamten Kapitals, unabhängig von der Finanzierungsstruktur; zentral für den Leverage-Effekt.",
      "n": [
        [
          "Warum addiert man bei der GK-Rentabilität die FK-Zinsen zum Gewinn?",
          "Damit die Verzinsung des gesamten Kapitals gezeigt wird – egal ob Eigen- oder Fremdkapital; so sind Firmen vergleichbar."
        ],
        [
          "Wie hängt die GK-Rentabilität mit dem Leverage-Effekt zusammen?",
          "Liegt sie über dem FK-Zins, steigert zusätzliches Fremdkapital die EK-Rentabilität.",
          [
            [
              "Was passiert, wenn die GK-Rentabilität unter dem FK-Zins liegt?",
              "Der Effekt kehrt sich um: Jeder zusätzliche Kredit senkt die EK-Rentabilität und verstärkt Verluste."
            ]
          ]
        ]
      ]
    },
    "r": [
      "Eigenkapitalrentabilität",
      "Leverage-Effekt",
      "Return on Investment (ROI / DuPont-Schema)"
    ]
  },
  {
    "id": "gewinn-und-verlustrechnung",
    "t": "Gewinn- und Verlustrechnung",
    "c": "rechnungswesen",
    "d": "Ein Rechenwerk, das Erträge und Aufwendungen einer Periode gegenüberstellt, um den Periodengewinn oder -verlust zu ermitteln. Sie kann nach dem Gesamtkostenverfahren oder dem Umsatzkostenverfahren aufgestellt werden. Der Jahresabschluss besteht aus Bilanz und GuV, bei Kapitalgesellschaften zusätzlich aus dem Anhang; mittelgroße und große Kapitalgesellschaften stellen außerdem einen Lagebericht auf (§ 264 HGB).",
    "x": "Ein Onlinehändler mit 10 Mio. € Umsatzerlösen, 6 Mio. € Materialaufwand (Wareneinsatz), 2 Mio. € Personalaufwand, 0,5 Mio. € Abschreibungen und 0,8 Mio. € sonstigen Aufwendungen kommt auf 0,7 Mio. € Betriebsergebnis vor Zinsen und Steuern.",
    "r": [
      "Bilanz (Aufbau & Gliederung)",
      "Jahresabschluss: Bestandteile, Größenklassen, Offenlegung",
      "EBIT"
    ],
    "n": [
      [
        "Worin unterscheiden sich Gesamtkosten- und Umsatzkostenverfahren?",
        "Das Gesamtkostenverfahren gliedert nach Aufwandsarten und berücksichtigt Bestandsveränderungen; das Umsatzkostenverfahren gliedert nach Funktionsbereichen (Herstellung, Vertrieb, Verwaltung) und stellt den Umsatzerlösen nur die Herstellungskosten der abgesetzten Leistungen gegenüber (§ 275 HGB). Das Jahresergebnis ist bei beiden gleich."
      ],
      [
        "Warum entspricht der Jahresüberschuss nicht dem Zahlungsmittelzufluss?",
        "Die GuV erfasst Aufwendungen und Erträge periodengerecht, auch ohne Zahlung, etwa Abschreibungen oder Umsätze auf Ziel; die tatsächlichen Zahlungsströme zeigt die Kapitalflussrechnung."
      ]
    ],
    "p": {
      "a": "Stellt Erträge und Aufwendungen einer Periode gegenüber und ermittelt den Gewinn oder Verlust. Aufstellung nach Gesamtkosten- oder Umsatzkostenverfahren.",
      "n": [
        [
          "Worin unterscheiden sich Gesamtkosten- und Umsatzkostenverfahren?",
          "GKV: nach Aufwandsarten, mit Bestandsveränderungen; UKV: nach Funktionsbereichen, nur Herstellungskosten der abgesetzten Leistungen (§ 275 HGB).",
          [
            [
              "Führen Gesamtkosten- und Umsatzkostenverfahren zum gleichen Jahresergebnis?",
              "Ja, das Jahresergebnis ist bei beiden gleich; nur die Gliederung unterscheidet sich."
            ]
          ]
        ],
        [
          "Warum entspricht der Jahresüberschuss nicht dem Zahlungsmittelzufluss?",
          "Die GuV erfasst periodengerecht, auch ohne Zahlung (Abschreibungen, Zielverkäufe); Zahlungsströme zeigt die Kapitalflussrechnung."
        ],
        [
          "Woraus besteht der Jahresabschluss?",
          "Bilanz und GuV; Kapitalgesellschaften zusätzlich Anhang. Mittelgroße und große stellen daneben einen Lagebericht auf, der nicht Teil des Jahresabschlusses ist."
        ]
      ]
    }
  },
  {
    "id": "grenzkosten",
    "t": "Grenzkosten",
    "c": "rechnungswesen",
    "r": ["Kostenfunktion", "Teilkostenrechnung", "Preisuntergrenze", "Marktformen"],
    "d": "Die Kosten, die durch die Produktion einer zusätzlichen Einheit eines Produkts entstehen. In der kurzfristigen Preisuntergrenze müssen mindestens die Grenzkosten gedeckt sein, damit zusätzliche Produktion nicht verlustbringend ist; sinkende Grenzkosten deuten oft auf Skaleneffekte hin.",
    "x": "Steigen die Gesamtkosten eines Fotobuch-Anbieters von 10.000 € bei 1.000 Büchern auf 10.008 € bei 1.001 Büchern, betragen die Grenzkosten 8 €. Bei linearer Kostenfunktion entsprechen die Grenzkosten den variablen Stückkosten.",
    "n": [
      [
        "Wo liegt das Gewinnmaximum eines Unternehmens?",
        "Dort, wo Grenzerlös und Grenzkosten gleich sind; solange eine zusätzliche Einheit mehr Erlös als Kosten bringt, lohnt sich eine Ausweitung der Menge."
      ],
      [
        "Welche Rolle spielen Grenzkosten bei digitalen Gütern?",
        "Bei Software, Streaming oder E-Books liegen die Grenzkosten nahe null, da eine weitere Kopie kaum Kosten verursacht; die Preisbildung orientiert sich daher stärker am Kundennutzen und an der Deckung hoher Fixkosten."
      ]
    ],
    "p": {
      "a": "Kosten, die durch eine zusätzlich produzierte Einheit entstehen. Kurzfristig müssen mindestens sie gedeckt sein; sinkende Grenzkosten deuten auf Skaleneffekte hin.",
      "n": [
        [
          "Wo liegt das Gewinnmaximum eines Unternehmens?",
          "Wo Grenzerlös = Grenzkosten; solange eine Einheit mehr Erlös als Kosten bringt, lohnt die Mengenausweitung."
        ],
        [
          "Welche Rolle spielen Grenzkosten bei digitalen Gütern?",
          "Nahe null (Software, Streaming, E-Books); Preise orientieren sich daher am Kundennutzen und an der Deckung hoher Fixkosten."
        ]
      ]
    }
  },
  {
    "id": "kalkulatorische-zinsen",
    "t": "Kalkulatorische Zinsen",
    "c": "rechnungswesen",
    "r": ["Auszahlung, Ausgabe, Aufwand, Kosten (Abgrenzung)", "Kostenartenrechnung", "Weighted Average Cost of Capital"],
    "d": "In der Kostenrechnung angesetzte Zinsen auf das betriebsnotwendige Kapital – also auf das gesamte im Betrieb gebundene Kapital, nicht nur auf das Eigenkapital. Sie ersetzen die tatsächlich gezahlten Fremdkapitalzinsen der Finanzbuchhaltung und berücksichtigen zusätzlich die entgangene Verzinsung des eingesetzten Eigenkapitals (Opportunitätskosten). So werden Betriebe unabhängig von ihrer Finanzierung vergleichbar.",
    "x": "Ein Betrieb bindet 500.000 € betriebsnotwendiges Kapital (300.000 € Eigen-, 200.000 € Fremdkapital). Bei einem kalkulatorischen Zinssatz von 4 % setzt die Kostenrechnung 20.000 € kalkulatorische Zinsen an – unabhängig davon, dass tatsächlich nur auf die 200.000 € Kredit Zinsen gezahlt werden.",
    "n": [
      [
        "Wie wird das betriebsnotwendige Kapital ermittelt?",
        "Vom betriebsnotwendigen Vermögen (ohne nicht betrieblich genutzte Teile wie vermietete Immobilien) wird das Abzugskapital abgezogen, also zinslos verfügbares Kapital wie Kundenanzahlungen oder Lieferantenverbindlichkeiten."
      ],
      [
        "Sind kalkulatorische Zinsen Anders- oder Zusatzkosten?",
        "Soweit sie die gezahlten Fremdkapitalzinsen ersetzen, sind sie Anderskosten; der Anteil für die Eigenkapitalverzinsung ist Zusatzkosten, da ihm kein Aufwand gegenübersteht."
      ]
    ],
    "p": {
      "a": "Zinsen auf das gesamte betriebsnotwendige Kapital in der Kostenrechnung; ersetzen gezahlte FK-Zinsen und erfassen die entgangene EK-Verzinsung (Opportunitätskosten).",
      "n": [
        [
          "Wie wird das betriebsnotwendige Kapital ermittelt?",
          "Betriebsnotwendiges Vermögen − Abzugskapital (zinslos verfügbar, z. B. Kundenanzahlungen, Lieferantenverbindlichkeiten)."
        ],
        [
          "Sind kalkulatorische Zinsen Anders- oder Zusatzkosten?",
          "Anstelle gezahlter FK-Zinsen Anderskosten; der EK-Anteil ist Zusatzkosten, da ihm kein Aufwand gegenübersteht.",
          [
            [
              "Was unterscheidet Anders- von Zusatzkosten?",
              "Anderskosten stehen Aufwand in anderer Höhe gegenüber; Zusatzkosten haben gar keinen Aufwand als Gegenstück."
            ]
          ]
        ],
        [
          "Warum setzt man kalkulatorische statt tatsächlicher Zinsen an?",
          "So werden Betriebe unabhängig von ihrer Finanzierung vergleichbar."
        ]
      ]
    }
  },
  {
    "id": "kennzahl-vorlaufende-und-nachlaufende-",
    "t": "Kennzahl (vorlaufende und nachlaufende)",
    "c": "rechnungswesen",
    "r": ["Konjunkturindikatoren", "Balanced Scorecard", "Controlling"],
    "d": "Vorlaufende (Leading) Kennzahlen wie Kundenanfragen oder Website-Traffic erlauben frühzeitiges Gegensteuern, da sie zukünftige Entwicklungen andeuten. Nachlaufende (Lagging) Kennzahlen wie Umsatz oder Gewinn dokumentieren bereits eingetretene Ergebnisse, lassen aber kaum noch Handlungsspielraum.",
    "x": "Ein Onlineshop beobachtet als vorlaufende Kennzahlen Besucherzahlen, Warenkorbabbrüche und Newsletter-Anmeldungen; sinken diese, kann er noch im laufenden Monat Marketingmaßnahmen anpassen. Umsatz und Gewinn des Quartals zeigen dagegen erst im Nachhinein, ob das gelungen ist.",
    "n": [
      [
        "Welches Steuerungsinstrument verknüpft beide Kennzahlenarten?",
        "Die Balanced Scorecard verbindet über Ursache-Wirkungs-Ketten Leistungstreiber (vorlaufend, z. B. Kundenzufriedenheit) mit Ergebniskennzahlen (nachlaufend, z. B. Umsatzrendite)."
      ],
      [
        "Wo liegen die Grenzen vorlaufender Kennzahlen?",
        "Ihr Zusammenhang mit dem späteren Ergebnis ist eine Annahme, die regelmäßig überprüft werden muss; zudem lassen sie sich verbessern, ohne dass das Ergebnis folgt, etwa durch Traffic aus wenig kaufbereiten Zielgruppen."
      ]
    ],
    "p": {
      "a": "Vorlaufende (Leading) Kennzahlen wie Anfragen oder Traffic kündigen Entwicklungen an und erlauben Gegensteuern; nachlaufende (Lagging) wie Umsatz, Gewinn dokumentieren Ergebnisse.",
      "n": [
        [
          "Welches Steuerungsinstrument verknüpft beide Kennzahlenarten?",
          "Die Balanced Scorecard: Leistungstreiber (z. B. Kundenzufriedenheit) werden über Ursache-Wirkungs-Ketten mit Ergebnisgrößen verbunden."
        ],
        [
          "Wo liegen die Grenzen vorlaufender Kennzahlen?",
          "Der Zusammenhang zum Ergebnis ist eine Annahme, die geprüft werden muss; sie steigen evtl. ohne Ergebniswirkung, etwa durch wenig kaufbereiten Traffic."
        ]
      ]
    }
  },
  {
    "id": "kostenartenrechnung",
    "t": "Kostenartenrechnung",
    "c": "rechnungswesen",
    "r": ["Kostenstellenrechnung", "Kostenträgerrechnung", "Auszahlung, Ausgabe, Aufwand, Kosten (Abgrenzung)"],
    "d": "Der erste Schritt der Kostenrechnung: die systematische Erfassung und Gliederung aller angefallenen Kosten nach ihrer Art (z. B. Personal-, Material-, Kapitalkosten). Sie beantwortet die Frage „Welche Kosten sind angefallen?“ und bildet die Datengrundlage für Kostenstellen- und Kostenträgerrechnung.",
    "x": "Ein Onlinehändler erfasst im Monat z. B. 400.000 € Wareneinsatz, 120.000 € Personalkosten, 30.000 € Versandkosten und 15.000 € kalkulatorische Abschreibungen getrennt nach Kostenarten. Diese Werte werden anschließend in der Kostenstellenrechnung auf Lager, Kundenservice und Marketing verteilt.",
    "n": [
      [
        "Wie unterscheiden sich Einzel- und Gemeinkosten?",
        "Einzelkosten lassen sich einem Kostenträger direkt zurechnen (z. B. Materialeinzelkosten), Gemeinkosten nur indirekt über Schlüssel (z. B. Miete, Verwaltungsgehälter)."
      ],
      [
        "Woher stammen die Daten der Kostenartenrechnung?",
        "Grundlage sind die Aufwendungen der Finanzbuchhaltung; neutrale Aufwendungen werden ausgegrenzt und kalkulatorische Kosten wie Abschreibungen, Zinsen oder Unternehmerlohn ergänzt."
      ]
    ],
    "p": {
      "a": "Erster Schritt der Kostenrechnung: Erfassung und Gliederung aller Kosten nach Art (Personal, Material, Kapital). Frage: „Welche Kosten sind angefallen?“",
      "n": [
        [
          "Wie unterscheiden sich Einzel- und Gemeinkosten?",
          "Einzelkosten direkt dem Kostenträger zurechenbar (Materialeinzelkosten); Gemeinkosten nur über Schlüssel (Miete, Verwaltungsgehälter).",
          [
            [
              "Wie gelangen Gemeinkosten auf die Produkte?",
              "Über die Kostenstellenrechnung (BAB) und daraus abgeleitete Zuschlagssätze in der Kostenträgerrechnung."
            ]
          ]
        ],
        [
          "Woher stammen die Daten der Kostenartenrechnung?",
          "Aus den Aufwendungen der Finanzbuchhaltung; neutrale Aufwendungen werden ausgegrenzt, kalkulatorische Kosten ergänzt."
        ]
      ]
    }
  },
  {
    "id": "kostenfunktion",
    "t": "Kostenfunktion",
    "c": "rechnungswesen",
    "r": ["Grenzkosten", "Fixkostendegression", "Break-Even-Analyse", "Skalen-, Verbund- und Dichtevorteile"],
    "d": "Die mathematische Darstellung des Zusammenhangs zwischen Ausbringungsmenge und Gesamtkosten. In der einfachsten linearen Form gilt: Gesamtkosten = Fixkosten + variable Stückkosten × Menge; komplexere Funktionen mit Sprungfixkosten bilden reale Produktionsbedingungen genauer ab.",
    "x": "Ein Versandlager hat Fixkosten von 20.000 € pro Monat und variable Kosten von 3 € je Paket: K(x) = 20.000 + 3x. Bei 10.000 Paketen betragen die Gesamtkosten 50.000 €, die Stückkosten also 5 €; erfordert die nächste Mengenstufe eine weitere Schicht, steigen die Fixkosten sprunghaft (Sprungfixkosten).",
    "n": [
      [
        "Was versteht man unter Fixkostendegression?",
        "Mit steigender Menge verteilen sich die Fixkosten auf mehr Einheiten, sodass die Stückkosten sinken; im linearen Fall nähern sie sich den variablen Stückkosten an."
      ],
      [
        "Welche Kostenverläufe gibt es neben dem linearen?",
        "Degressive (unterproportionale), progressive (überproportionale) und s-förmige Verläufe nach dem Ertragsgesetz; degressive Verläufe entstehen z. B. durch Mengenrabatte, progressive durch Überstundenzuschläge."
      ]
    ],
    "p": {
      "a": "Zusammenhang zwischen Ausbringungsmenge und Gesamtkosten; linear: Gesamtkosten = Fixkosten + variable Stückkosten × Menge.",
      "n": [
        [
          "Was versteht man unter Fixkostendegression?",
          "Fixkosten verteilen sich mit steigender Menge auf mehr Einheiten, die Stückkosten sinken und nähern sich linear den variablen Stückkosten."
        ],
        [
          "Welche Kostenverläufe gibt es neben dem linearen?",
          "Degressiv (z. B. Mengenrabatte), progressiv (z. B. Überstundenzuschläge) und s-förmig nach dem Ertragsgesetz."
        ],
        [
          "Was sind sprungfixe Kosten in der Kostenfunktion?",
          "Fixkosten, die ab bestimmten Mengen sprunghaft steigen, z. B. durch eine zusätzliche Maschine an der Kapazitätsgrenze."
        ]
      ]
    }
  },
  {
    "id": "kostenstellenrechnung",
    "t": "Kostenstellenrechnung",
    "c": "rechnungswesen",
    "r": ["Kostenartenrechnung", "Betriebsabrechnungsbogen (BAB)", "Kostenträgerrechnung"],
    "d": "Der zweite Schritt der Kostenrechnung: Sie verteilt die erfassten Kosten auf die Orte ihrer Entstehung (Kostenstellen) und beantwortet „Wo sind die Kosten angefallen?“. Sie nutzt dazu oft den Betriebsabrechnungsbogen (BAB), in dem Gemeinkosten über Verteilungsschlüssel auf Kostenstellen verteilt werden.",
    "x": "Ein Onlinehändler bildet Kostenstellen wie Einkauf, Lager, Kundenservice und Verwaltung. Die Miete von 60.000 € wird nach Fläche verteilt: Belegt das Lager 80 % der Fläche, trägt es 48.000 €, die übrigen Stellen zusammen 12.000 €.",
    "n": [
      [
        "Worin unterscheiden sich Haupt- und Hilfskostenstellen?",
        "Hauptkostenstellen (z. B. Fertigung, Vertrieb) rechnen ihre Kosten direkt auf die Kostenträger ab; Hilfskostenstellen (z. B. Fuhrpark, IT) erbringen innerbetriebliche Leistungen und werden vorher auf die Hauptkostenstellen umgelegt."
      ],
      [
        "Welchen Nutzen hat die Kostenstellenrechnung für die Kostenkontrolle?",
        "Da jede Kostenstelle einem Verantwortlichen zugeordnet ist, lassen sich Abweichungen dort analysieren, wo sie entstehen, und Verantwortlichkeiten klar zuweisen."
      ]
    ],
    "p": {
      "a": "Zweiter Schritt der Kostenrechnung: verteilt Kosten auf die Orte ihrer Entstehung. Frage: „Wo sind die Kosten angefallen?“ – meist über den BAB.",
      "n": [
        [
          "Worin unterscheiden sich Haupt- und Hilfskostenstellen?",
          "Hauptkostenstellen (Fertigung, Vertrieb) rechnen auf Kostenträger ab; Hilfskostenstellen (Fuhrpark, IT) werden vorher auf Hauptkostenstellen umgelegt.",
          [
            [
              "Welche Verfahren gibt es, um Hilfskostenstellen auf Hauptkostenstellen umzulegen?",
              "Anbauverfahren, Stufenleiterverfahren (schrittweise, ohne Rückflüsse) und Gleichungsverfahren (gegenseitige Leistungen exakt)."
            ]
          ]
        ],
        [
          "Welchen Nutzen hat die Kostenstellenrechnung für die Kostenkontrolle?",
          "Jede Kostenstelle hat einen Verantwortlichen; Abweichungen werden dort analysiert, wo sie entstehen."
        ]
      ]
    }
  },
  {
    "id": "kostentr-gerrechnung",
    "t": "Kostenträgerrechnung",
    "c": "rechnungswesen",
    "r": ["Kostenstellenrechnung", "Zuschlagssatz", "Handelskalkulation (Bezugs- und Verkaufskalkulation)"],
    "d": "Der dritte Schritt der Kostenrechnung: Sie rechnet Kosten den einzelnen Produkten oder Dienstleistungen (Kostenträgern) zu und beantwortet „Wofür sind die Kosten angefallen?“. Sie liefert die Grundlage für Preiskalkulation, Sortimentsentscheidungen und die Ermittlung der Selbstkosten, etwa über die Zuschlagskalkulation.",
    "x": "Zuschlagskalkulation für einen Rucksack: Materialeinzelkosten 50 € plus 10 % Materialgemeinkosten (5 €), Fertigungslöhne 30 € plus 100 % Fertigungsgemeinkosten (30 €) ergeben Herstellkosten von 115 €. Mit 20 % Verwaltungs- und Vertriebsgemeinkosten (23 €) betragen die Selbstkosten 138 €.",
    "n": [
      [
        "Was unterscheidet Kostenträgerstück- und Kostenträgerzeitrechnung?",
        "Die Stückrechnung (Kalkulation) ermittelt die Kosten je Produkteinheit; die Zeitrechnung stellt Kosten und Erlöse einer Periode je Kostenträger gegenüber und dient als kurzfristige Erfolgsrechnung."
      ],
      [
        "Welche Kalkulationsverfahren gibt es neben der Zuschlagskalkulation?",
        "Die Divisionskalkulation für einheitliche Massenprodukte, die Äquivalenzziffernkalkulation für ähnliche Sorten und die Kuppelkalkulation für verbundene Produktion; die Zuschlagskalkulation eignet sich für unterschiedliche Produkte in Serien- oder Einzelfertigung."
      ]
    ],
    "p": {
      "a": "Dritter Schritt der Kostenrechnung: rechnet Kosten den Produkten/Leistungen zu. Frage: „Wofür sind die Kosten angefallen?“ – Basis für Preiskalkulation und Selbstkosten.",
      "n": [
        [
          "Was unterscheidet Kostenträgerstück- und Kostenträgerzeitrechnung?",
          "Stückrechnung (Kalkulation): Kosten je Einheit; Zeitrechnung: Kosten und Erlöse einer Periode je Kostenträger – kurzfristige Erfolgsrechnung."
        ],
        [
          "Welche Kalkulationsverfahren gibt es neben der Zuschlagskalkulation?",
          "Divisionskalkulation (Massenprodukte), Äquivalenzziffern (ähnliche Sorten), Kuppelkalkulation (verbundene Produktion).",
          [
            [
              "Wann nutzt man die Zuschlagskalkulation?",
              "Bei unterschiedlichen Produkten in Serien- oder Einzelfertigung, wo Gemeinkosten per Zuschlagssatz verteilt werden müssen."
            ]
          ]
        ]
      ]
    }
  },
  {
    "id": "leverage-effekt",
    "t": "Leverage-Effekt",
    "c": "rechnungswesen",
    "f": 1,
    "d": "Eigenkapitalrentabilität = Gesamtkapitalrentabilität + (Gesamtkapitalrentabilität − Fremdkapitalzins) × Verschuldungsgrad. Solange die Gesamtkapitalrentabilität über dem Fremdkapitalzins liegt, steigert zusätzliches Fremdkapital die Eigenkapitalrentabilität (positiver Leverage); liegt sie darunter, verstärkt der Effekt Verluste.",
    "x": "Erwirtschaftet ein Unternehmen 8 % Gesamtkapitalrentabilität und zahlt nur 4 % Zinsen auf sein Fremdkapital, steigert zusätzliche Fremdfinanzierung die Eigenkapitalrentabilität; sinkt die Gesamtkapitalrentabilität unter die 4 %, verstärkt derselbe Hebel die Verluste.",
    "n": [
      [
        "Wann kippt der Leverage-Effekt ins Negative?",
        "Wenn die Gesamtkapitalrentabilität unter den Fremdkapitalzins fällt – dann senkt jeder zusätzliche Kredit die EK-Rentabilität."
      ],
      [
        "Warum ist das gerade aktuell relevant?",
        "Bei steigenden Zinsen (EZB-Erhöhungen) verteuert sich Fremdkapital, der positive Hebel schrumpft."
      ]
    ],
    "kp": [
      "Mehr Fremdkapital verändert die Eigenkapitalrentabilität",
      "Gesamtkapitalrentabilität > Fremdkapitalzins: EK-Rendite steigt",
      "Gesamtkapitalrentabilität < Fremdkapitalzins: Verluste verstärkt",
      "EK-Rend. = GK-Rend. + (GK-Rend. − FK-Zins) × Verschuldungsgrad"
    ],
    "p": {
      "a": "EK-Rentabilität = GK-Rentabilität + (GK-Rentabilität − FK-Zins) × Verschuldungsgrad. Liegt die GK-Rendite über dem FK-Zins, hebt mehr Fremdkapital die EK-Rendite.",
      "n": [
        [
          "Wann kippt der Leverage-Effekt ins Negative?",
          "Wenn die GK-Rentabilität unter den FK-Zins fällt; dann senkt jeder zusätzliche Kredit die EK-Rentabilität und verstärkt Verluste."
        ],
        [
          "Wie wirken steigende Zinsen auf den Leverage-Effekt?",
          "Fremdkapital verteuert sich, der Abstand zwischen GK-Rendite und FK-Zins schrumpft – der positive Hebel wird kleiner."
        ],
        [
          "Warum spricht man beim Leverage-Effekt auch vom Leverage-Risiko?",
          "Der Hebel wirkt in beide Richtungen: Höhere Verschuldung verstärkt Schwankungen der EK-Rendite und das Insolvenzrisiko."
        ]
      ]
    },
    "r": [
      "Eigenkapitalrentabilität",
      "Gesamtkapitalrentabilität",
      "Fremdfinanzierung",
      "EZB-Leitzins (Lage Ende 2026)"
    ]
  },
  {
    "id": "liquidit-tsrechnung",
    "t": "Liquiditätsgrade (Liquiditätsrechnung)",
    "c": "rechnungswesen",
    "f": 2,
    "d": "Liquiditätsgrade beurteilen die kurzfristige Zahlungsfähigkeit, indem sie verfügbare Mittel den kurzfristigen Verbindlichkeiten gegenüberstellen. Liquidität 1. Grades = liquide Mittel / kurzfristige Verbindlichkeiten (Richtwert ≥ 20 %). Liquidität 2. Grades = (liquide Mittel + kurzfristige Forderungen) / kurzfristige Verbindlichkeiten (Richtwert ≥ 100 %). Liquidität 3. Grades = gesamtes Umlaufvermögen / kurzfristige Verbindlichkeiten (Richtwert 120–200 %). Grenzen: Stichtagsbetrachtung aus der Vergangenheit; für die Steuerung nutzt man zusätzlich eine Liquiditätsplanung (erwartete Ein- und Auszahlungen) und Liquiditätsreserven.",
    "x": "Ein Händler hat 50.000 € auf dem Konto, 150.000 € Forderungen, 200.000 € Vorräte und 250.000 € kurzfristige Verbindlichkeiten: 1. Grad 20 % (ok), 2. Grad 80 % (kritisch), 3. Grad 160 % (ok) – er sollte Forderungen schneller eintreiben oder sich eine Kreditlinie sichern.",
    "n": [
      [
        "Warum muss Liquidität 1. Grades nicht 100 % sein?",
        "Weil nicht alle kurzfristigen Verbindlichkeiten sofort fällig sind und zu viel Bargeld keine Rendite bringt."
      ],
      [
        "Was tun bei drohendem Liquiditätsengpass?",
        "Forderungen schneller eintreiben (Mahnwesen, Factoring), Zahlungsziele verhandeln, Lager abbauen, Kreditlinie nutzen, Investitionen verschieben."
      ]
    ],
    "kp": [
      "Beurteilen die kurzfristige Zahlungsfähigkeit zum Stichtag",
      "Verfügbare Mittel im Verhältnis zu kurzfristigen Verbindlichkeiten",
      "1. Grad: liquide Mittel (≥ 20 %); 2. Grad: plus Forderungen (≥ 100 %)",
      "3. Grad: gesamtes Umlaufvermögen (120–200 %)",
      "Grenze: Vergangenheitsbezug, ergänzend Liquiditätsplanung nötig"
    ],
    "p": {
      "a": "Liquiditätsgrade setzen verfügbare Mittel ins Verhältnis zu kurzfristigen Verbindlichkeiten: 1. Grad liquide Mittel, 2. Grad + Forderungen, 3. Grad gesamtes Umlaufvermögen.",
      "n": [
        [
          "Welche Richtwerte gelten für die Liquiditätsgrade?",
          "1. Grad ≥ 20 %, 2. Grad ≥ 100 %, 3. Grad 120–200 %."
        ],
        [
          "Warum muss die Liquidität 1. Grades nicht 100 % sein?",
          "Nicht alle kurzfristigen Verbindlichkeiten sind sofort fällig, und zu viel Bargeld bringt keine Rendite."
        ],
        [
          "Was tun bei drohendem Liquiditätsengpass?",
          "Forderungen schneller eintreiben (Mahnwesen, Factoring), Zahlungsziele verhandeln, Lager abbauen, Kreditlinie nutzen, Investitionen verschieben.",
          [
            [
              "Warum reichen Liquiditätsgrade für die Steuerung nicht aus?",
              "Sie sind vergangenheitsbezogene Stichtagswerte; nötig sind zusätzlich Liquiditätsplanung (erwartete Zahlungen) und Reserven."
            ]
          ]
        ]
      ]
    },
    "r": [
      "Working Capital",
      "Forderungsausfall & Mahnwesen",
      "Factoring",
      "Bilanzkennzahlen (EK-Quote, Anlagendeckung, Goldene Bilanzregel)"
    ]
  },
  {
    "id": "niederstwertprinzip",
    "t": "Niederstwertprinzip",
    "c": "rechnungswesen",
    "f": 1,
    "d": "Vermögensgegenstände müssen mit dem niedrigeren von Anschaffungswert und aktuellem Marktwert angesetzt werden – eine konkrete Ausprägung des Vorsichtsprinzips. Sinkt der Marktwert dauerhaft unter die Anschaffungskosten, muss außerplanmäßig abgeschrieben werden; Wertsteigerungen darüber hinaus dürfen nicht ausgewiesen werden.",
    "n": [
      [
        "Was ist der Unterschied zwischen strengem und gemildertem Niederstwertprinzip?",
        "Streng (Umlaufvermögen): Bei jeder Wertminderung muss abgeschrieben werden. Gemildert (Anlagevermögen): Pflicht nur bei voraussichtlich dauerhafter Wertminderung."
      ],
      [
        "Darf man später wieder zuschreiben?",
        "Ja, wenn der Grund entfällt, sogar Pflicht – aber höchstens bis zu den ursprünglichen Anschaffungskosten."
      ]
    ],
    "kp": [
      "Ansatz zum niedrigeren von Anschaffungswert und Marktwert",
      "Ausprägung des Vorsichtsprinzips",
      "Bei dauerhaft gesunkenem Marktwert außerplanmäßig abschreiben",
      "Höhere Wertsteigerungen dürfen nicht ausgewiesen werden"
    ],
    "p": {
      "a": "Ansatz zum niedrigeren Wert von Anschaffungskosten und Marktwert – Ausprägung des Vorsichtsprinzips. Bei Wertminderung außerplanmäßig abschreiben, Wertsteigerungen nicht ausweisen.",
      "n": [
        [
          "Was unterscheidet strenges und gemildertes Niederstwertprinzip?",
          "Streng (Umlaufvermögen): bei jeder Wertminderung abschreiben. Gemildert (Anlagevermögen): Pflicht nur bei voraussichtlich dauerhafter Minderung."
        ],
        [
          "Darf man nach einer außerplanmäßigen Abschreibung wieder zuschreiben?",
          "Ja, entfällt der Grund, ist es sogar Pflicht – höchstens bis zu den ursprünglichen Anschaffungskosten.",
          [
            [
              "Warum ist die Zuschreibung nach oben begrenzt?",
              "Das Anschaffungswertprinzip setzt die Obergrenze; darüber wären es unrealisierte Gewinne."
            ]
          ]
        ],
        [
          "Was ist das Gegenstück zum Niederstwertprinzip auf der Passivseite?",
          "Das Höchstwertprinzip: Verbindlichkeiten werden mit dem höheren von zwei möglichen Werten angesetzt."
        ]
      ]
    },
    "r": [
      "Höchstwertprinzip & Imparitätsprinzip",
      "Anschaffungswertprinzip",
      "Vorsichtsprinzip"
    ],
    "x": "Ein Händler hat 1.000 Smartphones für je 400 € eingekauft. Zum Bilanzstichtag ist der Marktpreis wegen eines Nachfolgemodells auf 300 € gefallen – er muss die Ware auf 300.000 € abschreiben, obwohl er sie noch nicht verkauft hat."
  },
  {
    "id": "prozesskostenrechnung",
    "t": "Prozesskostenrechnung",
    "c": "rechnungswesen",
    "r": ["Vollkostenrechnung", "Business Process Model and Notation (BPMN)", "Retourenmanagement"],
    "d": "Ein Kostenrechnungsverfahren, das Gemeinkosten verursachungsgerecht auf Basis tatsächlich beanspruchter Prozesse zuordnet, statt pauschaler Zuschlagssätze. Besonders sinnvoll in Bereichen mit hohem Gemeinkostenanteil (z. B. Einkauf, Logistik); Kostentreiber wie „Anzahl Bestellungen“ verknüpfen Ressourcenverbrauch direkt mit dem Produkt oder Auftrag.",
    "x": "Statt Gemeinkosten im Einkauf pauschal nach Materialwert zu verteilen, rechnet die Prozesskostenrechnung z. B. 25 € pro Bestellvorgang direkt den Produkten zu, die tatsächlich viele kleine Bestellungen auslösen.",
    "n": [
      [
        "Was unterscheidet leistungsmengeninduzierte von leistungsmengenneutralen Prozessen?",
        "Leistungsmengeninduzierte Kosten verändern sich mit der Menge des Kostentreibers (z. B. Bestellungen bearbeiten); leistungsmengenneutrale fallen unabhängig davon an (z. B. Abteilung leiten) und werden meist per Umlagesatz auf die induzierten Prozesse verteilt."
      ],
      [
        "Welche Grenzen hat die Prozesskostenrechnung?",
        "Sie ist aufwendig in Einführung und Pflege und bleibt eine Vollkostenrechnung, die Fixkosten proportionalisiert; für kurzfristige Entscheidungen ist sie daher nur eingeschränkt geeignet."
      ]
    ],
    "p": {
      "a": "Verteilt Gemeinkosten über beanspruchte Prozesse und Kostentreiber (z. B. Anzahl Bestellungen) statt pauschaler Zuschläge; sinnvoll bei hohem Gemeinkostenanteil.",
      "n": [
        [
          "Was unterscheidet lmi- von lmn-Prozessen?",
          "Leistungsmengeninduziert: Kosten variieren mit dem Kostentreiber (Bestellungen bearbeiten); neutral: mengenunabhängig (Abteilung leiten), per Umlage verteilt."
        ],
        [
          "Welche Grenzen hat die Prozesskostenrechnung?",
          "Aufwendig in Einführung und Pflege; bleibt Vollkostenrechnung, proportionalisiert Fixkosten – für kurzfristige Entscheidungen nur eingeschränkt geeignet."
        ],
        [
          "Warum ist die Prozesskostenrechnung genauer als die Zuschlagskalkulation?",
          "Gemeinkosten werden nach tatsächlicher Prozessbeanspruchung zugeordnet, statt proportional zu einer pauschalen Bezugsgröße."
        ]
      ]
    }
  },
  {
    "id": "r-ckstellung",
    "t": "Rückstellung",
    "c": "rechnungswesen",
    "f": 3,
    "d": "Rückstellungen sind Passivposten (Fremdkapital) für ungewisse Verbindlichkeiten, deren Grund wahrscheinlich, deren Höhe oder Fälligkeit aber noch unsicher ist (§ 249 HGB). Sie werden als Aufwand gebucht und mindern den Gewinn im Jahr der Verursachung (periodengerechte Erfolgsermittlung, Vorsichtsprinzip). Arten: Pensionsrückstellungen, Steuerrückstellungen, Garantie- und Gewährleistungsrückstellungen, Prozesskostenrückstellungen, Drohverlustrückstellungen sowie Rückstellungen für unterlassene Instandhaltung, die in den ersten drei Monaten des Folgejahres nachgeholt wird. Fällt der Grund weg, wird die Rückstellung ertragswirksam aufgelöst.",
    "x": "Ein Onlinehändler verkauft 2026 Elektronik mit Gewährleistung. Erfahrungsgemäß führen 2 % der Umsätze zu Reparaturkosten – dafür bildet er zum 31.12. eine Gewährleistungsrückstellung, obwohl die Reklamationen erst 2027 eingehen.",
    "n": [
      [
        "Was ist der Unterschied zwischen Rückstellung und Verbindlichkeit?",
        "Bei einer Verbindlichkeit stehen Höhe und Fälligkeit fest, bei einer Rückstellung sind sie ungewiss und müssen geschätzt werden."
      ],
      [
        "Was passiert, wenn die Rückstellung zu hoch war?",
        "Der nicht benötigte Teil wird ertragswirksam aufgelöst und erhöht den Gewinn des betreffenden Jahres."
      ],
      [
        "Wie hängt die Rückstellung mit dem Vorsichtsprinzip zusammen?",
        "Erwartete Belastungen werden schon gebucht, bevor sie anfallen – Risiken werden also früh berücksichtigt."
      ]
    ],
    "kp": [
      "Passivposten (Fremdkapital) für ungewisse Verbindlichkeiten",
      "Grund wahrscheinlich, Höhe oder Fälligkeit noch unsicher",
      "Als Aufwand gebucht, mindert den Gewinn der Verursachungsperiode",
      "Beispiele: Pensions-, Steuer-, Garantie-, Prozesskostenrückstellungen",
      "Fällt der Grund weg, wird sie ertragswirksam aufgelöst"
    ],
    "p": {
      "a": "Passivposten (Fremdkapital) für ungewisse Verbindlichkeiten: Grund wahrscheinlich, Höhe oder Fälligkeit unsicher (§ 249 HGB). Als Aufwand gebucht, mindert den Gewinn.",
      "n": [
        [
          "Was unterscheidet eine Rückstellung von einer Verbindlichkeit?",
          "Bei der Verbindlichkeit stehen Höhe und Fälligkeit fest; bei der Rückstellung sind sie ungewiss und werden geschätzt."
        ],
        [
          "Was passiert, wenn die Rückstellung zu hoch war?",
          "Der nicht benötigte Teil wird ertragswirksam aufgelöst und erhöht den Gewinn des betreffenden Jahres."
        ],
        [
          "Welche Arten von Rückstellungen gibt es?",
          "Z. B. Pensions-, Steuer-, Gewährleistungs-, Prozesskosten- und Drohverlustrückstellungen sowie für unterlassene Instandhaltung.",
          [
            [
              "Wann ist eine Rückstellung für unterlassene Instandhaltung zulässig?",
              "Wenn die Instandhaltung in den ersten drei Monaten des Folgejahres nachgeholt wird."
            ]
          ]
        ]
      ]
    },
    "r": [
      "Rücklagen vs. Rückstellungen",
      "Vorsichtsprinzip",
      "Bilanz (Aufbau & Gliederung)"
    ]
  },
  {
    "id": "target-costing",
    "t": "Target Costing",
    "c": "rechnungswesen",
    "r": ["Marktforschung (primär/sekundär, quantitativ/qualitativ)", "Kano-Modell", "Preismanagement"],
    "d": "Ein Kalkulationsansatz, der vom am Markt erzielbaren Preis ausgehend rückwärts die maximal zulässigen Kosten eines Produkts ableitet („Was darf es kosten?“). Der Zielpreis wird durch Marktforschung ermittelt, davon der geplante Zielgewinn abgezogen; die verbleibenden Zielkosten werden auf einzelne Komponenten heruntergebrochen und lenken die Produktentwicklung von Beginn an.",
    "x": "Weiß ein Elektronikhersteller, dass Kunden für ein neues Gerät maximal 299 € zahlen und 20 % Marge erwartet werden, ergeben sich maximale Herstellkosten von rund 239 € – Entwicklung und Einkauf müssen die Komponentenkosten entsprechend darauf zuschneiden.",
    "n": [
      [
        "Was ist die Zielkostenlücke und wie wird sie geschlossen?",
        "Sie ist die Differenz zwischen den mit heutigen Technologien und Prozessen erwarteten Kosten (Drifting Costs) und den Zielkosten; geschlossen wird sie z. B. durch Wertanalyse, Produktvereinfachung oder Verhandlungen mit Lieferanten, sonst wird das Produkt angepasst oder nicht realisiert."
      ],
      [
        "Wie werden die Zielkosten auf die Komponenten verteilt?",
        "Über die Zielkostenspaltung, z. B. nach der Funktionsmethode: Die vom Kunden gewichteten Produktfunktionen werden auf Komponenten übertragen, und der Zielkostenindex (Nutzenanteil / Kostenanteil) zeigt, ob eine Komponente zu teuer ist."
      ]
    ],
    "p": {
      "a": "Rückwärtskalkulation vom erzielbaren Marktpreis: Zielpreis − Zielgewinn = Zielkosten („Was darf es kosten?“). Zielkosten werden auf Komponenten heruntergebrochen.",
      "n": [
        [
          "Was ist die Zielkostenlücke beim Target Costing?",
          "Differenz zwischen erwarteten Kosten mit heutigen Technologien (Drifting Costs) und Zielkosten.",
          [
            [
              "Wie wird die Zielkostenlücke geschlossen?",
              "Z. B. Wertanalyse, Produktvereinfachung, Lieferantenverhandlungen; sonst Produkt anpassen oder nicht realisieren."
            ]
          ]
        ],
        [
          "Wie werden Zielkosten auf die Komponenten verteilt?",
          "Per Zielkostenspaltung, z. B. Funktionsmethode: kundengewichtete Funktionen auf Komponenten übertragen.",
          [
            [
              "Was zeigt der Zielkostenindex?",
              "Nutzenanteil ÷ Kostenanteil einer Komponente; zeigt, ob sie im Verhältnis zum Kundennutzen zu teuer ist."
            ]
          ]
        ]
      ]
    },
    "en": 1
  },
  {
    "id": "teilkostenrechnung",
    "t": "Teilkostenrechnung",
    "c": "rechnungswesen",
    "r": ["Vollkostenrechnung", "Deckungsbeitragsrechnung", "Preisuntergrenze"],
    "d": "Ein Kostenrechnungssystem, das nur variable, beschäftigungsabhängige Kosten den Produkten zurechnet, während Fixkosten als Block behandelt werden. Sie ist besser für kurzfristige Entscheidungen geeignet, z. B. die Annahme eines Zusatzauftrags knapp über den variablen Kosten, da sie nicht durch willkürliche Fixkostenschlüsselung verzerrt wird.",
    "x": "Ein Shop verkauft Rucksäcke für 50 € bei variablen Kosten von 30 € und Vollkosten von 45 € je Stück. Ein Firmenkunde bietet für 500 Stück 35 € je Rucksack; bei freien Kapazitäten erhöht der Zusatzauftrag den Gewinn um 500 × (35 − 30) = 2.500 €, obwohl der Preis unter den Vollkosten liegt.",
    "n": [
      [
        "Wie funktioniert die mehrstufige Deckungsbeitragsrechnung?",
        "Statt den Fixkostenblock als Ganzes abzuziehen, wird er in Erzeugnis-, Erzeugnisgruppen-, Bereichs- und Unternehmensfixkosten aufgespalten; so wird sichtbar, auf welcher Ebene die Fixkosten gedeckt werden."
      ],
      [
        "Welche Grenzen hat die Teilkostenrechnung?",
        "Langfristig müssen alle Kosten gedeckt werden; wer dauerhaft nur nach variablen Kosten kalkuliert, erzielt Verluste. Zudem ist die Trennung in fixe und variable Kosten in der Praxis nicht immer eindeutig."
      ]
    ],
    "p": {
      "a": "Rechnet nur variable Kosten den Produkten zu; Fixkosten bleiben als Block. Geeignet für kurzfristige Entscheidungen, ohne Verzerrung durch Fixkostenschlüssel.",
      "n": [
        [
          "Wie funktioniert die mehrstufige Deckungsbeitragsrechnung?",
          "Der Fixkostenblock wird in Erzeugnis-, Gruppen-, Bereichs- und Unternehmensfixkosten zerlegt; so sieht man, wo Fixkosten gedeckt werden."
        ],
        [
          "Welche Grenzen hat die Teilkostenrechnung?",
          "Langfristig müssen alle Kosten gedeckt sein; die Trennung in fixe und variable Kosten ist zudem nicht immer eindeutig."
        ],
        [
          "Für welche Entscheidung ist die Teilkostenrechnung typisch?",
          "Zusatzauftrag: annehmen, wenn der Preis über den variablen Kosten liegt und Kapazität frei ist."
        ]
      ]
    }
  },
  {
    "id": "vollkostenrechnung",
    "t": "Vollkostenrechnung",
    "c": "rechnungswesen",
    "r": ["Teilkostenrechnung", "Zuschlagssatz", "Betriebsabrechnungsbogen (BAB)"],
    "d": "Ein Kostenrechnungssystem, das sowohl variable als auch fixe Kosten vollständig auf die Kostenträger verteilt. Sie liefert eine vollständige Selbstkostenkalkulation, birgt aber das Risiko willkürlicher Fixkostenschlüsselung: Produkte können dadurch fälschlich als unrentabel erscheinen, obwohl sie einen positiven Deckungsbeitrag leisten.",
    "x": "Einer Produktlinie mit 100.000 € Umsatz und 70.000 € variablen Kosten werden 40.000 € Fixkosten zugeschlüsselt, sodass sie 10.000 € Verlust ausweist. Da ihr Deckungsbeitrag von 30.000 € positiv ist und die Fixkosten kurzfristig weiter anfallen, würde eine Einstellung den Gesamtgewinn um 30.000 € senken.",
    "n": [
      [
        "Wofür wird die Vollkostenrechnung trotz ihrer Schwächen benötigt?",
        "Für die langfristige Preisuntergrenze und Preiskalkulation sowie für die Bewertung selbst erstellter Bestände zu Herstellungskosten in der Bilanz, die anteilige Gemeinkosten einschließen (§ 255 Abs. 2 HGB)."
      ],
      [
        "Was versteht man unter Fixkostenproportionalisierung?",
        "Fixkosten werden über Zuschlagssätze so verrechnet, als würden sie mit der Menge schwanken; bei sinkender Beschäftigung steigen die kalkulierten Stückkosten, was zu Preiserhöhungen und weiterem Absatzrückgang führen kann."
      ]
    ],
    "p": {
      "a": "Verteilt variable und fixe Kosten vollständig auf die Kostenträger; liefert Selbstkosten, birgt aber das Risiko willkürlicher Fixkostenschlüsselung.",
      "n": [
        [
          "Wofür wird die Vollkostenrechnung trotz ihrer Schwächen benötigt?",
          "Langfristige Preisuntergrenze, Preiskalkulation und Bewertung selbst erstellter Bestände zu Herstellungskosten (§ 255 Abs. 2 HGB)."
        ],
        [
          "Was versteht man unter Fixkostenproportionalisierung?",
          "Fixkosten werden per Zuschlag verrechnet, als schwankten sie mit der Menge.",
          [
            [
              "Welche Gefahr birgt die Fixkostenproportionalisierung bei sinkender Beschäftigung?",
              "Kalkulierte Stückkosten steigen, das führt zu Preiserhöhungen und weiterem Absatzrückgang (Teufelskreis)."
            ]
          ]
        ]
      ]
    }
  },
  {
    "id": "zuschlagssatz",
    "t": "Zuschlagssatz",
    "c": "rechnungswesen",
    "r": ["Betriebsabrechnungsbogen (BAB)", "Vollkostenrechnung", "Handelskalkulation (Bezugs- und Verkaufskalkulation)"],
    "d": "Zuschlagssatz (%) = Gemeinkosten der Kostenstelle / Bezugsgröße (z. B. Materialeinzelkosten) × 100. Er wird in der Zuschlagskalkulation genutzt, um Gemeinkosten prozentual auf die Bezugsgröße umzulegen und so zusammen mit den Einzelkosten die Selbstkosten eines Produkts zu ermitteln.",
    "x": "Fallen in einer Kostenstelle 40.000 € Gemeinkosten bei 200.000 € Materialeinzelkosten an, beträgt der Zuschlagssatz 20 % – dieser wird dann auf die Materialeinzelkosten jedes einzelnen Produkts aufgeschlagen.",
    "n": [
      [
        "Welche Bezugsgrößen werden für die einzelnen Gemeinkosten typischerweise verwendet?",
        "Materialgemeinkosten auf Materialeinzelkosten, Fertigungsgemeinkosten auf Fertigungslöhne sowie Verwaltungs- und Vertriebsgemeinkosten auf die Herstellkosten."
      ],
      [
        "Welche Schwäche hat die Rechnung mit Zuschlagssätzen?",
        "Sie unterstellt eine proportionale Beziehung zwischen Gemeinkosten und Bezugsgröße; bei hohem Gemeinkostenanteil entstehen sehr hohe Zuschlagssätze und Verzerrungen, weshalb ergänzend z. B. Maschinenstundensätze oder die Prozesskostenrechnung genutzt werden."
      ]
    ],
    "p": {
      "a": "Gemeinkosten der Kostenstelle ÷ Bezugsgröße (z. B. Materialeinzelkosten) × 100. Legt Gemeinkosten in der Zuschlagskalkulation prozentual auf die Einzelkosten um.",
      "n": [
        [
          "Welche Bezugsgrößen nutzt man für die einzelnen Gemeinkosten?",
          "MGK auf Materialeinzelkosten, FGK auf Fertigungslöhne, Verwaltungs- und Vertriebsgemeinkosten auf die Herstellkosten."
        ],
        [
          "Welche Schwäche hat die Rechnung mit Zuschlagssätzen?",
          "Unterstellt Proportionalität von Gemeinkosten und Bezugsgröße; bei hohem Gemeinkostenanteil entstehen hohe Zuschläge und Verzerrungen.",
          [
            [
              "Welche Alternativen gibt es zur Verrechnung über Zuschlagssätze?",
              "Ergänzend Maschinenstundensätze oder die Prozesskostenrechnung mit Kostentreibern."
            ]
          ]
        ],
        [
          "Woher stammen die Daten für den Zuschlagssatz?",
          "Aus dem Betriebsabrechnungsbogen (BAB), in dem die Gemeinkosten auf die Kostenstellen verteilt werden."
        ]
      ]
    }
  },
  {
    "id": "betriebsabrechnungsbogen-bab-",
    "t": "Betriebsabrechnungsbogen (BAB)",
    "c": "rechnungswesen",
    "r": ["Kostenstellenrechnung", "Zuschlagssatz", "Kostenartenrechnung"],
    "d": "Eine tabellarische Übersicht innerhalb der Kostenstellenrechnung, mit der Gemeinkosten verursachungsgerecht auf die einzelnen Kostenstellen (z. B. Material, Fertigung, Verwaltung, Vertrieb) verteilt werden. Aus dem BAB werden anschließend die Zuschlagssätze berechnet, die als Grundlage für die nachfolgende Kostenträgerrechnung dienen.",
    "x": "Ein Betrieb verteilt im BAB 90.000 € Gemeinkosten auf Material, Fertigung, Verwaltung und Vertrieb, z. B. die Miete nach Fläche und den Strom nach Verbrauch. Entfallen auf die Materialstelle 12.000 € bei 120.000 € Materialeinzelkosten, ergibt sich ein Materialgemeinkostenzuschlag von 10 %.",
    "n": [
      [
        "In welchen Schritten wird ein BAB erstellt?",
        "Zuerst werden die primären Gemeinkosten aus der Kostenartenrechnung auf die Kostenstellen verteilt, dann die Hilfskostenstellen in der innerbetrieblichen Leistungsverrechnung auf die Hauptkostenstellen umgelegt und schließlich die Zuschlagssätze berechnet."
      ],
      [
        "Welche Verfahren der innerbetrieblichen Leistungsverrechnung gibt es?",
        "Z. B. das Anbauverfahren (nur Leistungen an Hauptkostenstellen), das Stufenleiterverfahren (schrittweise, ohne Rückflüsse) und das Gleichungsverfahren (exakte Berücksichtigung gegenseitiger Leistungen)."
      ]
    ],
    "p": {
      "a": "Tabellarisches Instrument der Kostenstellenrechnung: verteilt Gemeinkosten auf Kostenstellen (Material, Fertigung, Verwaltung, Vertrieb) und liefert die Zuschlagssätze.",
      "n": [
        [
          "In welchen Schritten wird ein BAB erstellt?",
          "Primäre Gemeinkosten auf Kostenstellen verteilen, Hilfskostenstellen auf Hauptkostenstellen umlegen, Zuschlagssätze berechnen."
        ],
        [
          "Welche Verfahren der innerbetrieblichen Leistungsverrechnung gibt es?",
          "Anbauverfahren (nur an Hauptkostenstellen), Stufenleiterverfahren (schrittweise, ohne Rückflüsse), Gleichungsverfahren (exakt)."
        ],
        [
          "Wofür werden die Ergebnisse des BAB genutzt?",
          "Die Zuschlagssätze dienen der Kostenträgerrechnung, etwa der Zuschlagskalkulation der Selbstkosten."
        ]
      ]
    }
  },
  {
    "id": "skonto",
    "t": "Skonto",
    "c": "rechnungswesen",
    "r": ["Handelskalkulation (Bezugs- und Verkaufskalkulation)", "Anschaffungsnebenkosten", "Working Capital", "Fremdfinanzierung"],
    "d": "Ein Preisnachlass, den ein Kunde erhält, wenn er eine Rechnung innerhalb einer vereinbarten, kurzen Frist deutlich vor dem eigentlichen Zahlungsziel begleicht. Aus Sicht des Verkäufers ist es ein Anreiz für schnelle Zahlung und verbessert die eigene Liquidität; aus Sicht des Käufers lohnt sich die Skontonutzung meist, da der effektive Jahreszins beim Verzicht darauf oft sehr hoch ausfällt.",
    "x": "Bei „2 % Skonto innerhalb von 10 Tagen, netto innerhalb von 30 Tagen“ zahlt ein Kunde bei einer Rechnung über 1.000 € nur 980 €, wenn er innerhalb von 10 statt 30 Tagen überweist – verzichtet er darauf, entspricht das einem sehr hohen effektiven Zinssatz für die zusätzlichen 20 Tage Zahlungsaufschub.",
    "n": [
      [
        "Wie berechnet man den effektiven Jahreszins beim Verzicht auf Skonto?",
        "Näherungsweise Skontosatz × 360 / (Zahlungsziel − Skontofrist): bei 2 % Skonto innerhalb von 10 Tagen, netto 30 Tage also 2 × 360 / 20 = 36 % p. a.; bezogen auf den tatsächlich gezahlten Betrag (20 / 980 × 360 / 20) sind es rund 36,7 %."
      ],
      [
        "Wie wird in Anspruch genommenes Skonto beim Käufer behandelt?",
        "Als Anschaffungspreisminderung: Es mindert die Anschaffungskosten der Ware bzw. des Vermögensgegenstands (§ 255 Abs. 1 HGB), und die Vorsteuer ist entsprechend zu korrigieren."
      ]
    ],
    "p": {
      "a": "Preisnachlass für Zahlung innerhalb einer kurzen Frist vor dem Zahlungsziel. Verkäufer gewinnt Liquidität; für Käufer lohnt Nutzung meist, da Verzicht teuer ist.",
      "n": [
        [
          "Wie berechnet man den Jahreszins beim Verzicht auf Skonto?",
          "Näherung: Skontosatz × 360 ÷ (Zahlungsziel − Skontofrist); 2 %, 10 Tage, netto 30 → 36 % p. a.",
          [
            [
              "Warum ist der genaue Skonto-Jahreszins höher als die Näherung?",
              "Der Skontobetrag wird auf den tatsächlich gezahlten, kleineren Betrag bezogen: 20 ÷ 980 × 360 ÷ 20 ≈ 36,7 %."
            ]
          ]
        ],
        [
          "Wie wird in Anspruch genommenes Skonto beim Käufer behandelt?",
          "Als Anschaffungspreisminderung (§ 255 Abs. 1 HGB): mindert die Anschaffungskosten; Vorsteuer entsprechend korrigieren."
        ]
      ]
    }
  },
  {
    "id": "vorsichtsprinzip",
    "t": "Vorsichtsprinzip",
    "c": "rechnungswesen",
    "f": 1,
    "d": "Ein zentraler Bilanzierungsgrundsatz nach HGB, wonach Vermögen und Gewinne nicht zu hoch und Risiken und Verluste nicht zu niedrig angesetzt werden dürfen. Konkretisiert wird es u. a. durch das Realisationsprinzip (Gewinne erst bei Realisierung ausweisen) und das Imparitätsprinzip (drohende Verluste bereits vor Realisierung berücksichtigen), etwa über das Niederstwertprinzip.",
    "x": "Sinkt der Marktwert einer Ware im Umlaufvermögen von 10.000 € auf 7.000 €, muss der niedrigere Wert angesetzt werden (strenges Niederstwertprinzip); im Anlagevermögen gilt diese Pflicht nur bei voraussichtlich dauerhafter Wertminderung. Ein gestiegener Marktwert darf dagegen nicht gewinnerhöhend ausgewiesen werden, solange er nicht realisiert ist.",
    "n": [
      [
        "Wem nützt das Vorsichtsprinzip?",
        "Vor allem den Gläubigern: Das Vermögen wird eher zu niedrig ausgewiesen, damit nicht zu viel ausgeschüttet wird."
      ],
      [
        "Was ist die Kehrseite?",
        "Es entstehen stille Reserven; das Bild der wirtschaftlichen Lage ist eher zu pessimistisch."
      ]
    ],
    "kp": [
      "Zentraler Bilanzierungsgrundsatz nach HGB",
      "Vermögen und Gewinne nicht zu hoch ansetzen",
      "Risiken und Verluste nicht zu niedrig ansetzen",
      "Konkretisiert durch Realisations- und Imparitätsprinzip"
    ],
    "p": {
      "a": "HGB-Grundsatz: Vermögen und Gewinne nicht zu hoch, Risiken und Verluste nicht zu niedrig ansetzen. Konkretisiert durch Realisations- und Imparitätsprinzip.",
      "n": [
        [
          "Wem nützt das Vorsichtsprinzip?",
          "Vor allem den Gläubigern: Vermögen wird eher zu niedrig ausgewiesen, damit nicht zu viel ausgeschüttet wird."
        ],
        [
          "Was ist die Kehrseite des Vorsichtsprinzips?",
          "Es entstehen stille Reserven; die wirtschaftliche Lage wird eher zu pessimistisch dargestellt."
        ],
        [
          "Was besagt das Imparitätsprinzip?",
          "Ungleichbehandlung: drohende Verluste schon vor Realisierung erfassen, Gewinne erst bei Realisierung.",
          [
            [
              "Wie wird das Imparitätsprinzip konkret umgesetzt?",
              "Aktivseite über das Niederstwertprinzip, Passivseite über das Höchstwertprinzip."
            ]
          ]
        ]
      ]
    },
    "r": [
      "Niederstwertprinzip",
      "Höchstwertprinzip & Imparitätsprinzip",
      "Anschaffungswertprinzip"
    ]
  },
  {
    "id": "working-capital",
    "t": "Working Capital",
    "c": "rechnungswesen",
    "r": ["Liquiditätsgrade (Liquiditätsrechnung)", "Umschlagshäufigkeit", "Factoring", "Supply Chain Management (Just-in-time, Cross-Docking)"],
    "d": "Das kurzfristig gebundene Kapital eines Unternehmens: Working Capital = Umlaufvermögen − kurzfristige Verbindlichkeiten. Es zeigt, wie viel finanziellen Spielraum ein Unternehmen hat, um sein laufendes Geschäft (z. B. Lagerbestände, offene Forderungen) zu finanzieren, ohne zusätzliche externe Mittel aufnehmen zu müssen; ein zu niedriges Working Capital kann auf Liquiditätsengpässe hindeuten.",
    "x": "Ein Onlinehändler hat 3 Mio. € Umlaufvermögen (Vorräte, Forderungen, liquide Mittel) und 2 Mio. € kurzfristige Verbindlichkeiten; sein Working Capital beträgt 1 Mio. €. Kauft er vor dem Weihnachtsgeschäft Ware für 500.000 € auf Lieferantenziel, steigen beide Größen um diesen Betrag und das Working Capital bleibt bei 1 Mio. €.",
    "n": [
      [
        "Ist ein möglichst hohes Working Capital immer positiv?",
        "Nein, ein sehr hohes Working Capital kann auf zu viel gebundenes Kapital in Lagerbeständen oder Forderungen hindeuten, das Finanzierungskosten verursacht und die Rentabilität senkt."
      ],
      [
        "Wie lässt sich das Working Capital steuern?",
        "Über Working-Capital-Management, z. B. Lagerabbau, schnelleren Forderungseinzug und Ausnutzung von Zahlungszielen bei Lieferanten; gemessen wird das oft mit dem Cash Conversion Cycle (DIO + DSO − DPO)."
      ]
    ],
    "p": {
      "a": "Umlaufvermögen − kurzfristige Verbindlichkeiten. Zeigt den Spielraum, das laufende Geschäft ohne zusätzliche externe Mittel zu finanzieren; zu niedrig deutet auf Liquiditätsengpässe hin.",
      "n": [
        [
          "Ist ein möglichst hohes Working Capital immer positiv?",
          "Nein, es kann auf zu viel gebundenes Kapital in Lager oder Forderungen hindeuten – Finanzierungskosten, geringere Rentabilität."
        ],
        [
          "Wie lässt sich das Working Capital steuern?",
          "Lagerabbau, schnellerer Forderungseinzug, Ausnutzen von Lieferanten-Zahlungszielen.",
          [
            [
              "Wie misst man den Erfolg des Working-Capital-Managements?",
              "Oft mit dem Cash Conversion Cycle: DIO + DSO − DPO."
            ]
          ]
        ]
      ]
    },
    "en": 1
  },
  {
    "id": "bilanz-aufbau-gliederung-",
    "t": "Bilanz (Aufbau & Gliederung)",
    "c": "rechnungswesen",
    "f": 6,
    "d": "Die Bilanz stellt zum Stichtag Vermögen (Aktiva = Mittelverwendung) und Kapital (Passiva = Mittelherkunft) gegenüber; beide Seiten sind immer gleich groß. Gliederung nach § 266 HGB – Aktiva (nach Liquidität aufsteigend): A. Anlagevermögen (immaterielle VG, Sachanlagen, Finanzanlagen), B. Umlaufvermögen (Vorräte, Forderungen, Wertpapiere, liquide Mittel), C. aktive Rechnungsabgrenzung. Passiva (nach Fristigkeit): A. Eigenkapital (gezeichnetes Kapital, Kapital- und Gewinnrücklagen, Gewinnvortrag, Jahresüberschuss), B. Rückstellungen, C. Verbindlichkeiten, D. passive Rechnungsabgrenzung. Daneben kennt § 266 HGB weitere, seltenere Posten: aktive latente Steuern und den aktiven Unterschiedsbetrag aus der Vermögensverrechnung (Aktiva D und E) sowie passive latente Steuern (Passiva E).",
    "x": "Ein Onlinehändler weist auf der Aktivseite u. a. Lagerhalle und Server (Sachanlagen), den Warenbestand (Vorräte), offene Kundenrechnungen (Forderungen) und das Bankguthaben (liquide Mittel) aus. Auf der Passivseite stehen Stammkapital und Gewinnrücklagen (Eigenkapital), Rückstellungen für Gewährleistungen und Steuern sowie Bankdarlehen und offene Lieferantenrechnungen (Verbindlichkeiten). Beide Seiten ergeben dieselbe Summe.",
    "n": [
      [
        "Warum sind Aktiva und Passiva immer gleich groß?",
        "Weil die Passivseite zeigt, woher das Kapital kommt, und die Aktivseite, wofür es verwendet wurde – jeder Euro hat eine Herkunft und eine Verwendung."
      ],
      [
        "Wo steht der Gewinn in der Bilanz?",
        "Als Jahresüberschuss im Eigenkapital auf der Passivseite; ermittelt wird er in der GuV."
      ],
      [
        "Was ist der Unterschied zwischen Bilanz und GuV?",
        "Die Bilanz ist eine Bestandsrechnung zum Stichtag, die GuV eine Stromgrößenrechnung über die ganze Periode (Erträge minus Aufwendungen)."
      ]
    ],
    "kp": [
      "Stellt zum Stichtag Vermögen und Kapital gegenüber",
      "Aktiva zeigen die Mittelverwendung, Passiva die Mittelherkunft",
      "Beide Seiten sind immer gleich groß",
      "Aktiva: Anlagevermögen, Umlaufvermögen, aktive Rechnungsabgrenzung",
      "Passiva: Eigenkapital, Rückstellungen, Verbindlichkeiten, PRAP"
    ],
    "p": {
      "a": "Stellt zum Stichtag Aktiva (Mittelverwendung) und Passiva (Mittelherkunft) gegenüber; beide Seiten gleich groß. Gliederung nach § 266 HGB.",
      "n": [
        [
          "Wie sind Aktiva und Passiva nach § 266 HGB gegliedert?",
          "Aktiva nach Liquidität aufsteigend: Anlage-, Umlaufvermögen, ARAP. Passiva nach Fristigkeit: Eigenkapital, Rückstellungen, Verbindlichkeiten, PRAP."
        ],
        [
          "Warum sind Aktiva und Passiva immer gleich groß?",
          "Passiva zeigen, woher das Kapital kommt, Aktiva, wofür es verwendet wird – jeder Euro hat Herkunft und Verwendung."
        ],
        [
          "Was unterscheidet Bilanz und GuV?",
          "Bilanz: Bestandsrechnung zum Stichtag. GuV: Stromgrößenrechnung über die Periode (Erträge − Aufwendungen).",
          [
            [
              "Wo steht der Gewinn in der Bilanz?",
              "Als Jahresüberschuss im Eigenkapital auf der Passivseite; ermittelt wird er in der GuV."
            ]
          ]
        ]
      ]
    },
    "r": [
      "Bilanzveränderungen (Aktiv-/Passivtausch, Bilanzverlängerung/-verkürzung)",
      "Rechnungsabgrenzungsposten (ARAP & PRAP)",
      "Gewinn- und Verlustrechnung",
      "Bilanzkennzahlen (EK-Quote, Anlagendeckung, Goldene Bilanzregel)"
    ],
    "tip": "Typischer Einstieg: „Wie ist eine Bilanz aufgebaut?“ – mit beiden Seiten, der Ordnungslogik (Liquidität vs. Fristigkeit) und je zwei bis drei Beispielposten antworten. Danach folgen fast immer Nachfragen zu Rückstellungen, Rechnungsabgrenzung oder Abschreibungen."
  },
  {
    "id": "bilanzver-nderungen-aktiv-passivtausch-bilanzverl-ngerung-verk-rzung-",
    "t": "Bilanzveränderungen (Aktiv-/Passivtausch, Bilanzverlängerung/-verkürzung)",
    "c": "rechnungswesen",
    "f": 1,
    "d": "Jeder Geschäftsvorfall verändert die Bilanz auf eine von vier Arten. Aktivtausch: nur Aktivposten ändern sich, Summe bleibt gleich. Passivtausch: nur Passivposten ändern sich, Summe bleibt gleich. Aktiv-Passiv-Mehrung (Bilanzverlängerung): beide Seiten steigen. Aktiv-Passiv-Minderung (Bilanzverkürzung): beide Seiten sinken.",
    "x": "Aktivtausch: Maschine bar gekauft (Kasse ↓, Maschinen ↑). Passivtausch: kurzfristiger Kredit wird in langfristiges Darlehen umgewandelt. Bilanzverlängerung: Ware auf Ziel gekauft (Vorräte ↑, Verbindlichkeiten ↑). Bilanzverkürzung: Kredit per Banküberweisung getilgt (Bank ↓, Verbindlichkeiten ↓).",
    "n": [
      [
        "Welche Veränderung ändert die Bilanzsumme nicht?",
        "Aktivtausch und Passivtausch – nur die Zusammensetzung einer Seite ändert sich."
      ],
      [
        "Ordne zu: Wir zahlen eine Lieferantenrechnung per Bank.",
        "Aktiv-Passiv-Minderung (Bilanzverkürzung): Bank sinkt, Verbindlichkeiten sinken."
      ]
    ],
    "kp": [
      "Aktivtausch: nur Aktivposten ändern sich, Bilanzsumme gleich",
      "Passivtausch: nur Passivposten ändern sich, Bilanzsumme gleich",
      "Aktiv-Passiv-Mehrung: beide Seiten steigen (Bilanzverlängerung)",
      "Aktiv-Passiv-Minderung: beide Seiten sinken (Bilanzverkürzung)"
    ],
    "p": {
      "a": "Vier Arten: Aktivtausch, Passivtausch (Summe gleich), Aktiv-Passiv-Mehrung (Bilanzverlängerung), Aktiv-Passiv-Minderung (Bilanzverkürzung).",
      "n": [
        [
          "Welche Bilanzveränderungen lassen die Bilanzsumme unverändert?",
          "Aktivtausch und Passivtausch – nur die Zusammensetzung einer Seite ändert sich."
        ],
        [
          "Welche Bilanzveränderung ist die Zahlung einer Lieferantenrechnung per Bank?",
          "Aktiv-Passiv-Minderung (Bilanzverkürzung): Bank sinkt, Verbindlichkeiten sinken."
        ],
        [
          "Welche Bilanzveränderung ist ein Wareneinkauf auf Ziel?",
          "Aktiv-Passiv-Mehrung (Bilanzverlängerung): Waren steigen, Verbindlichkeiten steigen."
        ]
      ]
    },
    "r": [
      "Bilanz (Aufbau & Gliederung)"
    ]
  },
  {
    "id": "rechnungsabgrenzungsposten-arap-prap-",
    "t": "Rechnungsabgrenzungsposten (ARAP & PRAP)",
    "c": "rechnungswesen",
    "f": 3,
    "d": "Rechnungsabgrenzungsposten (§ 250 HGB) sorgen für periodengerechte Erfolgsermittlung, wenn Zahlung und Aufwand/Ertrag in verschiedene Geschäftsjahre fallen (transitorische Posten). ARAP (aktiv): Ausgabe vor dem Stichtag, Aufwand gehört ins nächste Jahr. PRAP (passiv): Einnahme vor dem Stichtag, Ertrag gehört ins nächste Jahr. Abgrenzung: Liegt die Zahlung erst nach dem Stichtag (antizipativ), bucht man stattdessen sonstige Forderungen bzw. sonstige Verbindlichkeiten.",
    "x": "ARAP: Ein Unternehmen zahlt im Dezember die Januarmiete für sein Büro – der Aufwand gehört ins neue Jahr. PRAP: Ein Vermieter erhält im Dezember die Miete für Januar – der Ertrag gehört ins neue Jahr. Merksatz: „Jetzt Geld, später Erfolg“.",
    "n": [
      [
        "Was ist der Unterschied zu sonstigen Forderungen/Verbindlichkeiten?",
        "RAP sind transitorisch (Zahlung jetzt, Erfolg später); sonstige Forderungen/Verbindlichkeiten sind antizipativ (Erfolg jetzt, Zahlung später)."
      ],
      [
        "Warum gibt es RAP überhaupt?",
        "Für die periodengerechte Gewinnermittlung: Aufwand und Ertrag sollen in dem Jahr erscheinen, zu dem sie wirtschaftlich gehören."
      ]
    ],
    "kp": [
      "Sichern periodengerechte Erfolgsermittlung (§ 250 HGB)",
      "Zahlung und Aufwand/Ertrag fallen in verschiedene Geschäftsjahre",
      "ARAP: Ausgabe vor dem Stichtag, Aufwand gehört ins Folgejahr",
      "PRAP: Einnahme vor dem Stichtag, Ertrag gehört ins Folgejahr",
      "Zahlung erst nach dem Stichtag: sonstige Forderung/Verbindlichkeit"
    ],
    "p": {
      "a": "Transitorische Posten (§ 250 HGB) für periodengerechte Erfolgsermittlung: ARAP – Ausgabe vor Stichtag, Aufwand im Folgejahr; PRAP – Einnahme vor Stichtag, Ertrag im Folgejahr.",
      "n": [
        [
          "Was unterscheidet RAP von sonstigen Forderungen/Verbindlichkeiten?",
          "RAP sind transitorisch (Zahlung jetzt, Erfolg später); sonstige Forderungen/Verbindlichkeiten antizipativ (Erfolg jetzt, Zahlung später)."
        ],
        [
          "Warum gibt es Rechnungsabgrenzungsposten überhaupt?",
          "Für periodengerechte Gewinnermittlung: Aufwand und Ertrag sollen im Jahr erscheinen, zu dem sie wirtschaftlich gehören."
        ]
      ]
    },
    "r": [
      "Bilanz (Aufbau & Gliederung)",
      "Grundsätze ordnungsmäßiger Buchführung (GoB)",
      "Rückstellung"
    ]
  },
  {
    "id": "r-cklagen-vs-r-ckstellungen",
    "t": "Rücklagen vs. Rückstellungen",
    "c": "rechnungswesen",
    "f": 1,
    "d": "Rücklagen sind Teil des Eigenkapitals: Sie entstehen aus einbehaltenen Gewinnen (Gewinnrücklagen) oder aus Einzahlungen über den Nennwert hinaus, z. B. Agio (Kapitalrücklage), und mindern den Gewinn nicht. Rückstellungen sind Fremdkapital: Sie werden für ungewisse Verbindlichkeiten oder drohende Verluste gebildet, als Aufwand gebucht und mindern daher den Gewinn.",
    "x": "Ein Unternehmen behält 100.000 € Gewinn ein: Gewinnrücklage (EK). Es rechnet mit einem Gerichtsprozess und erwarteten Kosten von 30.000 €: Prozesskostenrückstellung (FK, Aufwand). Merkhilfe: Rücklage = Reserve der Eigentümer, Rückstellung = erwartete Schuld.",
    "n": [
      [
        "Wie bildet man Gewinnrücklagen?",
        "Durch Einbehaltung (Thesaurierung) von Jahresüberschüssen statt Ausschüttung; das stärkt das Eigenkapital."
      ],
      [
        "Mindert eine Rücklage den Gewinn?",
        "Nein, sie entsteht aus dem Gewinn. Eine Rückstellung dagegen ist Aufwand und mindert den Gewinn."
      ]
    ],
    "kp": [
      "Rücklagen sind Eigenkapital, Rückstellungen sind Fremdkapital",
      "Rücklagen: einbehaltene Gewinne oder Agio, mindern den Gewinn nicht",
      "Rückstellungen: für ungewisse Verbindlichkeiten oder drohende Verluste",
      "Rückstellungen werden als Aufwand gebucht und mindern den Gewinn"
    ],
    "p": {
      "a": "Rücklagen sind Eigenkapital aus einbehaltenen Gewinnen oder Agio und mindern den Gewinn nicht; Rückstellungen sind Fremdkapital für ungewisse Verbindlichkeiten und Aufwand.",
      "n": [
        [
          "Wie bildet man Gewinnrücklagen?",
          "Durch Einbehaltung (Thesaurierung) von Jahresüberschüssen statt Ausschüttung; stärkt das Eigenkapital."
        ],
        [
          "Mindert eine Rücklage den Gewinn?",
          "Nein, sie entsteht aus dem Gewinn; eine Rückstellung ist dagegen Aufwand und mindert ihn."
        ],
        [
          "Wie entsteht eine Kapitalrücklage?",
          "Aus Einzahlungen über den Nennwert hinaus, z. B. einem Agio bei der Ausgabe von Anteilen."
        ]
      ]
    },
    "r": [
      "Rückstellung",
      "Eigenfinanzierung",
      "Bilanz (Aufbau & Gliederung)"
    ]
  },
  {
    "id": "grunds-tze-ordnungsm-iger-buchf-hrung-gob-",
    "chk": "2026-12",
    "t": "Grundsätze ordnungsmäßiger Buchführung (GoB)",
    "c": "rechnungswesen",
    "f": 2,
    "d": "Ungeschriebene und teils kodifizierte Regeln (§§ 238, 239, 243, 252 HGB), nach denen Buchführung und Jahresabschluss erstellt werden müssen. Dokumentationsgrundsätze: Klarheit und Übersichtlichkeit, Vollständigkeit, Richtigkeit, zeitgerechte Erfassung, Belegprinzip („keine Buchung ohne Beleg“), Aufbewahrungspflichten (Bücher/Abschlüsse 10 Jahre, Buchungsbelege 8 Jahre). Bewertungsgrundsätze (§ 252 HGB): Bilanzidentität, Going Concern, Einzelbewertung, Vorsichtsprinzip (Realisations- und Imparitätsprinzip), Periodenabgrenzung, Bewertungsstetigkeit.",
    "n": [
      [
        "Was bedeutet „Keine Buchung ohne Beleg“?",
        "Jeder Geschäftsvorfall muss durch einen Beleg nachweisbar sein (Rechnung, Kontoauszug, Eigenbeleg), sonst ist die Buchung nicht prüfbar."
      ],
      [
        "Was heißt Going Concern?",
        "Bei der Bewertung wird von der Fortführung des Unternehmens ausgegangen, nicht von Zerschlagungswerten."
      ],
      [
        "Wer muss die GoB beachten?",
        "Alle Kaufleute nach HGB; über das Maßgeblichkeitsprinzip wirken sie auch in die Steuerbilanz."
      ]
    ],
    "kp": [
      "Regeln, nach denen Buchführung und Jahresabschluss zu erstellen sind",
      "Teils ungeschrieben, teils kodifiziert (§§ 238 ff., 252 HGB)",
      "Dokumentation: vollständig, richtig, zeitgerecht, Belegprinzip",
      "Bewertung: Going Concern, Einzelbewertung, Vorsicht, Stetigkeit"
    ],
    "p": {
      "a": "Teils kodifizierte Regeln (§§ 238 ff., 252 HGB): Dokumentation (vollständig, richtig, zeitgerecht, Belegprinzip) und Bewertung (Going Concern, Einzelbewertung, Vorsicht, Stetigkeit).",
      "n": [
        [
          "Was bedeutet „Keine Buchung ohne Beleg“?",
          "Jeder Geschäftsvorfall muss durch einen Beleg nachweisbar sein (Rechnung, Kontoauszug, Eigenbeleg), sonst ist er nicht prüfbar.",
          [
            [
              "Wie lange sind Bücher und Belege aufzubewahren?",
              "Bücher und Abschlüsse 10 Jahre, Buchungsbelege 8 Jahre."
            ]
          ]
        ],
        [
          "Was heißt Going Concern?",
          "Bewertung unter Annahme der Unternehmensfortführung, nicht zu Zerschlagungswerten."
        ],
        [
          "Wer muss die GoB beachten?",
          "Alle Kaufleute nach HGB; über das Maßgeblichkeitsprinzip wirken sie auch in die Steuerbilanz."
        ]
      ]
    },
    "r": [
      "Vorsichtsprinzip",
      "Niederstwertprinzip",
      "Rechnungsabgrenzungsposten (ARAP & PRAP)"
    ],
    "k": "Die GoB sind die Regeln, nach denen Buchführung und Jahresabschluss erstellt werden müssen – damit ein sachverständiger Dritter sich in angemessener Zeit einen Überblick verschaffen kann (§ 238 HGB).",
    "x": "Ein Mitarbeiter bezahlt eine Bewirtung privat und reicht keine Quittung ein. Nach dem Belegprinzip darf die Buchhaltung den Betrag nicht als Betriebsausgabe buchen – erst ein ordentlicher Bewirtungsbeleg macht ihn buchbar."
  },
  {
    "id": "abschreibungsarten-restwert",
    "chk": "2026-12",
    "t": "Abschreibungsarten & Restwert",
    "c": "rechnungswesen",
    "f": 2,
    "d": "Planmäßige Abschreibung bei abnutzbarem Anlagevermögen: linear (gleiche Jahresbeträge = AK / Nutzungsdauer), degressiv (fester Prozentsatz vom Restbuchwert, anfangs hohe Beträge; steuerlich für Anschaffungen von 07/2025 bis Ende 2027 wieder erlaubt, höchstens das Dreifache des linearen Satzes und maximal 30 %) oder leistungsabhängig (nach tatsächlicher Nutzung, z. B. Maschinenstunden). Außerplanmäßige Abschreibung bei voraussichtlich dauerhafter Wertminderung (Niederstwertprinzip). Der Restbuchwert ist der Wert nach bisherigen Abschreibungen; ein noch genutztes, voll abgeschriebenes Gut steht mit 1 € Erinnerungswert in der Bilanz. Geringwertige Wirtschaftsgüter bis 800 € netto dürfen sofort abgeschrieben werden.",
    "x": "Ein Firmenwagen für 30.000 € mit 6 Jahren Nutzungsdauer wird linear mit 5.000 € pro Jahr abgeschrieben – nach 2 Jahren beträgt der Restbuchwert 20.000 €. Wird er durch einen Unfall dauerhaft entwertet, kommt eine außerplanmäßige Abschreibung hinzu.",
    "n": [
      [
        "Wann ist degressive Abschreibung sinnvoll?",
        "Wenn ein Gut am Anfang stark an Wert verliert (z. B. IT, Fahrzeuge); sie verschiebt Steuerlast in die Zukunft und verbessert die Liquidität in den ersten Jahren."
      ],
      [
        "Was passiert mit einem voll abgeschriebenen Gut, das noch genutzt wird?",
        "Es bleibt mit einem Erinnerungswert von 1 € in der Bilanz, bis es ausscheidet."
      ],
      [
        "Was sind geringwertige Wirtschaftsgüter?",
        "Selbstständig nutzbare bewegliche Güter bis 800 € netto, die im Anschaffungsjahr sofort voll abgeschrieben werden dürfen."
      ]
    ],
    "kp": [
      "Planmäßig bei abnutzbarem Anlagevermögen",
      "Linear: gleiche Jahresbeträge; degressiv: fester % vom Restbuchwert",
      "Leistungsabhängig: nach tatsächlicher Nutzung",
      "Außerplanmäßig bei voraussichtlich dauerhafter Wertminderung",
      "Restbuchwert = Wert nach bisherigen Abschreibungen"
    ],
    "p": {
      "a": "Planmäßig bei abnutzbarem Anlagevermögen: linear, degressiv, leistungsabhängig; außerplanmäßig bei voraussichtlich dauerhafter Wertminderung. Restbuchwert = Wert nach bisheriger AfA.",
      "n": [
        [
          "Wann ist degressive Abschreibung sinnvoll?",
          "Wenn ein Gut anfangs stark an Wert verliert (IT, Fahrzeuge); verschiebt Steuerlast in die Zukunft, verbessert frühe Liquidität."
        ],
        [
          "Was passiert mit einem voll abgeschriebenen Gut, das noch genutzt wird?",
          "Es bleibt mit 1 € Erinnerungswert in der Bilanz, bis es ausscheidet."
        ],
        [
          "Was sind geringwertige Wirtschaftsgüter?",
          "Selbstständig nutzbare bewegliche Güter bis 800 € netto, die im Anschaffungsjahr sofort voll abgeschrieben werden dürfen."
        ]
      ]
    },
    "r": [
      "Abschreibung",
      "Nicht abnutzbares Anlagevermögen",
      "Niederstwertprinzip"
    ],
    "k": "Man unterscheidet planmäßige Abschreibung (linear, degressiv, leistungsabhängig) für abnutzbares Anlagevermögen und außerplanmäßige Abschreibung bei dauerhafter Wertminderung."
  },
  {
    "id": "nicht-abnutzbares-anlageverm-gen",
    "t": "Nicht abnutzbares Anlagevermögen",
    "c": "rechnungswesen",
    "f": 1,
    "d": "Vermögensgegenstände des Anlagevermögens, deren Nutzung zeitlich nicht begrenzt ist und die deshalb nicht planmäßig abgeschrieben werden – vor allem Grund und Boden sowie Finanzanlagen (z. B. Beteiligungen). Sie werden nur außerplanmäßig abgeschrieben, wenn eine voraussichtlich dauerhafte Wertminderung vorliegt; bei Finanzanlagen besteht zusätzlich ein Wahlrecht, auch bei nur vorübergehender Wertminderung abzuschreiben (§ 253 Abs. 3 HGB). Das Gebäude auf dem Grundstück wird dagegen planmäßig abgeschrieben.",
    "x": "Kauft ein Unternehmen ein bebautes Grundstück für 1 Mio. €, muss es den Kaufpreis auf Grund und Boden (keine planmäßige Abschreibung) und Gebäude (planmäßige AfA, steuerlich meist 3 % pro Jahr) aufteilen. Sinkt der Bodenwert z. B. wegen einer entdeckten Altlast dauerhaft, ist eine außerplanmäßige Abschreibung nötig.",
    "n": [
      [
        "Wird ein Firmengebäude abgeschrieben?",
        "Ja, das Gebäude planmäßig (steuerlich meist 3 % pro Jahr), der Grund und Boden darunter nicht."
      ],
      [
        "Kann ein Grundstück trotzdem abgeschrieben werden?",
        "Nur außerplanmäßig, wenn sein Wert voraussichtlich dauerhaft sinkt, z. B. durch eine Altlast."
      ]
    ],
    "kp": [
      "Anlagevermögen ohne zeitlich begrenzte Nutzung",
      "Vor allem Grund und Boden sowie Finanzanlagen",
      "Keine planmäßige Abschreibung",
      "Nur außerplanmäßig bei voraussichtlich dauerhafter Wertminderung"
    ],
    "p": {
      "a": "Anlagevermögen ohne zeitlich begrenzte Nutzung, v. a. Grund und Boden, Finanzanlagen; keine planmäßige, nur außerplanmäßige Abschreibung bei dauerhafter Wertminderung.",
      "n": [
        [
          "Wird ein Firmengebäude abgeschrieben?",
          "Ja, das Gebäude planmäßig; der Grund und Boden darunter nicht."
        ],
        [
          "Kann ein Grundstück trotzdem abgeschrieben werden?",
          "Nur außerplanmäßig bei voraussichtlich dauerhafter Wertminderung, z. B. durch eine Altlast."
        ],
        [
          "Was gilt bei Finanzanlagen und nur vorübergehender Wertminderung?",
          "Wahlrecht: Sie dürfen auch dann außerplanmäßig abgeschrieben werden (§ 253 Abs. 3 HGB)."
        ]
      ]
    },
    "r": [
      "Abschreibung",
      "Abschreibungsarten & Restwert",
      "Niederstwertprinzip"
    ],
    "tip": "Typische Prüfungsfrage: „Was wird nicht planmäßig abgeschrieben?“ – Grund und Boden sowie Finanzanlagen."
  },
  {
    "id": "h-chstwertprinzip-imparit-tsprinzip",
    "t": "Höchstwertprinzip & Imparitätsprinzip",
    "c": "rechnungswesen",
    "f": 1,
    "d": "Das Höchstwertprinzip ist das Gegenstück zum Niederstwertprinzip auf der Passivseite: Verbindlichkeiten werden mit dem höheren von zwei möglichen Werten angesetzt (z. B. bei Fremdwährungsschulden nach Kursanstieg). Beide folgen aus dem Imparitätsprinzip (Ungleichbehandlung): Unrealisierte Verluste müssen bereits ausgewiesen werden, unrealisierte Gewinne dürfen erst bei Realisierung gezeigt werden (Realisationsprinzip). Zusammen konkretisieren sie das Vorsichtsprinzip und dienen dem Gläubigerschutz.",
    "x": "Ein Unternehmen hat eine Verbindlichkeit über 100.000 USD, eingebucht mit 90.000 €. Steigt der Dollar, sodass die Schuld nun 95.000 € wert ist, muss sie mit 95.000 € angesetzt werden; fällt der Dollar, bleibt es bei 90.000 €.",
    "n": [
      [
        "Was ist das Realisationsprinzip?",
        "Gewinne dürfen erst ausgewiesen werden, wenn sie durch einen Umsatz realisiert sind."
      ],
      [
        "Gib ein Beispiel für das Höchstwertprinzip.",
        "Eine Verbindlichkeit in US-Dollar steigt bei einem stärkeren Dollar in Euro gerechnet – sie muss mit dem höheren Wert angesetzt werden."
      ]
    ],
    "kp": [
      "Höchstwertprinzip: Verbindlichkeiten mit dem höheren Wert ansetzen",
      "Gegenstück zum Niederstwertprinzip auf der Passivseite",
      "Imparitätsprinzip: unrealisierte Verluste ausweisen",
      "Unrealisierte Gewinne erst bei Realisierung (Realisationsprinzip)",
      "Konkretisieren das Vorsichtsprinzip, dienen dem Gläubigerschutz"
    ],
    "p": {
      "a": "Höchstwertprinzip: Verbindlichkeiten mit dem höheren von zwei Werten ansetzen. Folgt wie das Niederstwertprinzip aus dem Imparitätsprinzip: unrealisierte Verluste zeigen, Gewinne nicht.",
      "n": [
        [
          "Was ist das Realisationsprinzip?",
          "Gewinne dürfen erst ausgewiesen werden, wenn sie durch einen Umsatz realisiert sind."
        ],
        [
          "Welches Beispiel gibt es für das Höchstwertprinzip?",
          "Eine US-Dollar-Verbindlichkeit steigt bei stärkerem Dollar in Euro – sie ist mit dem höheren Wert anzusetzen."
        ],
        [
          "Welchem Zweck dienen Höchstwert- und Imparitätsprinzip?",
          "Sie konkretisieren das Vorsichtsprinzip und dienen dem Gläubigerschutz."
        ]
      ]
    },
    "r": [
      "Niederstwertprinzip",
      "Vorsichtsprinzip"
    ]
  },
  {
    "id": "umsatzsteuer-vorsteuer",
    "chk": "2026-12",
    "t": "Umsatzsteuer & Vorsteuer",
    "c": "rechnungswesen",
    "f": 1,
    "d": "Die Umsatzsteuer (Regelsatz 19 %, ermäßigt 7 %) wird auf jeder Wertschöpfungsstufe erhoben, wirtschaftlich aber nur vom Endverbraucher getragen. Unternehmen stellen Umsatzsteuer in Rechnung und ziehen die ihnen selbst berechnete Steuer als Vorsteuer ab. Zahllast = Umsatzsteuer − Vorsteuer, abgeführt über die Umsatzsteuer-Voranmeldung. Für Unternehmen ist die USt daher grundsätzlich erfolgsneutral (durchlaufender Posten).",
    "x": "Ein Händler kauft Ware für 100 € + 19 € USt (Vorsteuer) und verkauft sie für 200 € + 38 € USt. Er führt 38 € − 19 € = 19 € ans Finanzamt ab – das entspricht 19 % auf seine Wertschöpfung von 100 €.",
    "n": [
      [
        "Wer trägt die Umsatzsteuer wirtschaftlich?",
        "Der Endverbraucher; für Unternehmen ist sie durch den Vorsteuerabzug ein durchlaufender Posten."
      ],
      [
        "Was ist ein Vorsteuerüberhang?",
        "Wenn die gezahlte Vorsteuer höher ist als die eingenommene Umsatzsteuer (z. B. bei großen Investitionen) – dann erstattet das Finanzamt."
      ]
    ],
    "kp": [
      "Wird auf jeder Wertschöpfungsstufe erhoben",
      "Wirtschaftlich trägt sie nur der Endverbraucher",
      "Vorsteuer: die dem Unternehmen berechnete USt, abziehbar",
      "Zahllast = Umsatzsteuer − Vorsteuer",
      "Für Unternehmen erfolgsneutral (durchlaufender Posten)"
    ],
    "p": {
      "a": "Auf jeder Wertschöpfungsstufe erhoben (19 %, ermäßigt 7 %), getragen vom Endverbraucher. Zahllast = Umsatzsteuer − Vorsteuer; für Unternehmen erfolgsneutral.",
      "n": [
        [
          "Wer trägt die Umsatzsteuer wirtschaftlich?",
          "Der Endverbraucher; für Unternehmen ist sie durch den Vorsteuerabzug ein durchlaufender Posten."
        ],
        [
          "Was ist ein Vorsteuerüberhang?",
          "Vorsteuer ist höher als die eingenommene Umsatzsteuer (z. B. bei großen Investitionen); das Finanzamt erstattet."
        ],
        [
          "Wie wird die Zahllast an das Finanzamt abgeführt?",
          "Über die Umsatzsteuer-Voranmeldung."
        ]
      ]
    },
    "r": [
      "Gewerbesteuer",
      "Kaufvertrag"
    ]
  },
  {
    "id": "return-on-investment-roi-dupont-schema-",
    "t": "Return on Investment (ROI / DuPont-Schema)",
    "c": "rechnungswesen",
    "f": 3,
    "d": "ROI = Gewinn / eingesetztes Kapital. Im DuPont-Schema wird er zerlegt in Umsatzrendite (Gewinn / Umsatz) × Kapitalumschlag (Umsatz / Gesamtkapital). So wird sichtbar, ob eine Rendite über hohe Margen oder über effizienten Kapitaleinsatz entsteht. Im Marketing wird der ROI auch für einzelne Maßnahmen berechnet: (Ertrag der Maßnahme − Kosten) / Kosten.",
    "x": "Umsatzrendite 5 % × Kapitalumschlag 3 = ROI 15 %. Ein Discounter erreicht seinen ROI eher über hohen Kapitalumschlag bei niedriger Marge, ein Luxusanbieter über hohe Marge bei niedrigem Umschlag.",
    "n": [
      [
        "Wie kann ein Unternehmen seinen ROI steigern?",
        "Über höhere Umsatzrendite (Preise, Kosten) oder höheren Kapitalumschlag (weniger gebundenes Kapital, z. B. Lagerabbau)."
      ],
      [
        "Was ist der Unterschied zum ROI im Marketing?",
        "Im Marketing bezieht man den Zusatzgewinn einer Kampagne auf ihre Kosten: (Ertrag − Kosten) / Kosten."
      ]
    ],
    "kp": [
      "ROI = Gewinn / eingesetztes Kapital",
      "DuPont: ROI = Umsatzrendite × Kapitalumschlag",
      "Zeigt, ob Rendite aus Marge oder effizientem Kapitaleinsatz kommt",
      "Marketing-ROI = (Ertrag der Maßnahme − Kosten) / Kosten"
    ],
    "p": {
      "a": "ROI = Gewinn ÷ eingesetztes Kapital; im DuPont-Schema = Umsatzrendite × Kapitalumschlag. Zeigt, ob Rendite aus Marge oder effizientem Kapitaleinsatz stammt.",
      "n": [
        [
          "Wie kann ein Unternehmen seinen ROI steigern?",
          "Höhere Umsatzrendite (Preise, Kosten) oder höherer Kapitalumschlag (weniger gebundenes Kapital, z. B. Lagerabbau)."
        ],
        [
          "Wie wird der ROI im Marketing berechnet?",
          "Für einzelne Maßnahmen: (Ertrag der Maßnahme − Kosten) ÷ Kosten."
        ],
        [
          "Wie berechnet man Umsatzrendite und Kapitalumschlag im DuPont-Schema?",
          "Umsatzrendite = Gewinn ÷ Umsatz; Kapitalumschlag = Umsatz ÷ Gesamtkapital."
        ]
      ]
    },
    "r": [
      "Eigenkapitalrentabilität",
      "Gesamtkapitalrentabilität",
      "Umschlagshäufigkeit"
    ]
  },
  {
    "id": "bilanzkennzahlen-ek-quote-anlagendeckung-goldene-bilanzregel-",
    "t": "Bilanzkennzahlen (EK-Quote, Anlagendeckung, Goldene Bilanzregel)",
    "c": "rechnungswesen",
    "f": 1,
    "d": "Eigenkapitalquote = EK / Gesamtkapital (Stabilität, Bonität). Verschuldungsgrad = FK / EK. Anlagendeckungsgrad I = EK / Anlagevermögen, Anlagendeckungsgrad II = (EK + langfristiges FK) / Anlagevermögen. Goldene Bilanzregel (Fristenkongruenz): Langfristig gebundenes Vermögen soll langfristig finanziert sein, also Anlagendeckungsgrad II ≥ 100 %.",
    "x": "Hat ein Unternehmen 400.000 € EK, 300.000 € langfristige Kredite und 600.000 € Anlagevermögen, liegt der Anlagendeckungsgrad II bei 117 % – die Goldene Bilanzregel ist erfüllt.",
    "n": [
      [
        "Welche EK-Quote ist gut?",
        "Pauschal oft 30 % und mehr; sie hängt aber stark von der Branche ab (Handel und Banken haben typischerweise niedrigere Quoten)."
      ],
      [
        "Was sagt die Goldene Bilanzregel aus?",
        "Langfristig gebundenes Vermögen soll langfristig finanziert sein, damit man es nicht kurzfristig verkaufen muss, um Schulden zu tilgen."
      ]
    ],
    "kp": [
      "Beurteilen Kapitalstruktur und Finanzierungssicherheit",
      "EK-Quote = EK / Gesamtkapital; Verschuldungsgrad = FK / EK",
      "Anlagendeckung I = EK / AV; II = (EK + lfr. FK) / AV",
      "Goldene Bilanzregel: langfristiges Vermögen langfristig finanzieren",
      "Konkret: Anlagendeckungsgrad II ≥ 100 %"
    ],
    "p": {
      "a": "Beurteilen Kapitalstruktur und Finanzierungssicherheit: EK-Quote = EK ÷ Gesamtkapital, Verschuldungsgrad = FK ÷ EK, Anlagendeckungsgrade I und II.",
      "n": [
        [
          "Welche EK-Quote ist gut?",
          "Pauschal oft 30 % und mehr; stark branchenabhängig (Handel, Banken typischerweise niedriger)."
        ],
        [
          "Was sagt die Goldene Bilanzregel aus?",
          "Langfristig gebundenes Vermögen soll langfristig finanziert sein (Fristenkongruenz), damit es nicht zur Schuldentilgung verkauft werden muss.",
          [
            [
              "Mit welcher Kennzahl prüft man die Goldene Bilanzregel?",
              "Anlagendeckungsgrad II = (EK + langfristiges FK) ÷ Anlagevermögen; soll ≥ 100 % sein."
            ]
          ]
        ],
        [
          "Wie berechnet man den Anlagendeckungsgrad I?",
          "Eigenkapital ÷ Anlagevermögen."
        ]
      ]
    },
    "r": [
      "Liquiditätsgrade (Liquiditätsrechnung)",
      "Eigenkapitalrentabilität",
      "Leverage-Effekt"
    ],
    "k": "Bilanzkennzahlen beurteilen Kapitalstruktur und Finanzierungssicherheit, z. B. Eigenkapitalquote, Verschuldungsgrad und Anlagendeckungsgrade."
  },
  {
    "id": "forderungsausfall-mahnwesen",
    "t": "Forderungsausfall & Mahnwesen",
    "c": "rechnungswesen",
    "f": 1,
    "d": "Zahlt ein Kunde nicht, folgt das Mahnwesen: Zahlungserinnerung, Mahnungen, ggf. gerichtliches Mahnverfahren und Inkasso. Bilanziell werden zweifelhafte Forderungen einzelwertberichtigt, das allgemeine Ausfallrisiko über eine Pauschalwertberichtigung abgebildet; uneinbringliche Forderungen werden abgeschrieben und die Umsatzsteuer korrigiert. Vorbeugend helfen Bonitätsprüfung, Vorkasse, Anzahlungen, Eigentumsvorbehalt, Factoring oder Warenkreditversicherung – und eine Liquiditätsreserve, damit ein Ausfall nicht die eigene Zahlungsfähigkeit gefährdet.",
    "n": [
      [
        "Was ist der Unterschied zwischen Einzel- und Pauschalwertberichtigung?",
        "Einzel: für eine konkrete zweifelhafte Forderung. Pauschal: für das allgemeine Ausfallrisiko aller übrigen Forderungen auf Erfahrungsbasis."
      ],
      [
        "Wie schützt man sich vorab?",
        "Bonitätsprüfung, Vorkasse oder Anzahlung, Eigentumsvorbehalt, Factoring oder Warenkreditversicherung."
      ]
    ],
    "kp": [
      "Mahnwesen: Erinnerung, Mahnungen, Mahnverfahren, Inkasso",
      "Zweifelhafte Forderungen: Einzelwertberichtigung",
      "Allgemeines Ausfallrisiko: Pauschalwertberichtigung",
      "Uneinbringliches wird abgeschrieben, Umsatzsteuer korrigiert",
      "Vorbeugung: Bonitätsprüfung, Vorkasse, Eigentumsvorbehalt, Reserve"
    ],
    "p": {
      "a": "Bei Nichtzahlung: Erinnerung, Mahnungen, ggf. gerichtliches Mahnverfahren, Inkasso. Bilanziell Einzel- oder Pauschalwertberichtigung; uneinbringliche Forderungen abschreiben, USt korrigieren.",
      "n": [
        [
          "Was unterscheidet Einzel- und Pauschalwertberichtigung?",
          "Einzel: für eine konkrete zweifelhafte Forderung. Pauschal: allgemeines Ausfallrisiko der übrigen Forderungen auf Erfahrungsbasis."
        ],
        [
          "Wie schützt man sich vorab gegen Forderungsausfälle?",
          "Bonitätsprüfung, Vorkasse/Anzahlung, Eigentumsvorbehalt, Factoring, Warenkreditversicherung; dazu eine Liquiditätsreserve."
        ],
        [
          "Was passiert mit der Umsatzsteuer bei uneinbringlicher Forderung?",
          "Die Forderung wird abgeschrieben und die darauf entfallende Umsatzsteuer korrigiert."
        ]
      ]
    },
    "r": [
      "Factoring",
      "Liquiditätsgrade (Liquiditätsrechnung)",
      "Verzug",
      "Bonität"
    ],
    "x": "Ein B2B-Kunde zahlt eine Rechnung über 20.000 € nicht. Der Händler mahnt zweimal, beantragt dann einen gerichtlichen Mahnbescheid. Als der Kunde Insolvenz anmeldet, schreibt er die Forderung ab und korrigiert die Umsatzsteuer."
  },
  {
    "id": "deckungsbeitrag-i-iii-mehrstufige-db-rechnung-",
    "t": "Deckungsbeitrag I–III (mehrstufige DB-Rechnung)",
    "c": "rechnungswesen",
    "f": 1,
    "d": "Die mehrstufige Deckungsbeitragsrechnung (Fixkostendeckungsrechnung) teilt den Fixkostenblock nach Zurechenbarkeit auf. DB I = Erlöse − variable Kosten. DB II = DB I − Produktfixkosten (z. B. Spezialmaschine). DB III = DB II − Produktgruppenfixkosten (z. B. Produktmanager der Gruppe). Danach Bereichsfixkosten (DB IV) und Unternehmensfixkosten abziehen = Betriebsergebnis. So sieht man, welche Ebene ihre eigenen Fixkosten nicht trägt.",
    "x": "Ein Produkt mit DB I von 50.000 € und Produktfixkosten von 60.000 € hat einen negativen DB II – es deckt nicht einmal die eigens für es angefallenen Fixkosten und ist langfristig ein Kandidat zur Einstellung.",
    "n": [
      [
        "Was sind Produktfixkosten?",
        "Fixkosten, die einem einzelnen Produkt direkt zuzuordnen sind, z. B. eine Spezialmaschine oder Werbung nur für dieses Produkt."
      ],
      [
        "Wozu nutzt man die mehrstufige Rechnung?",
        "Für Sortiments- und Programmentscheidungen: Man sieht, auf welcher Ebene Fixkosten nicht gedeckt sind."
      ]
    ],
    "kp": [
      "Fixkostenblock wird nach Zurechenbarkeit gestuft aufgeteilt",
      "DB I = Erlöse − variable Kosten",
      "DB II = DB I − Produktfixkosten",
      "DB III = DB II − Produktgruppenfixkosten",
      "Zeigt, welche Ebene ihre eigenen Fixkosten nicht trägt"
    ],
    "p": {
      "a": "Fixkostendeckungsrechnung: DB I = Erlöse − variable Kosten; DB II = DB I − Produktfixkosten; DB III = DB II − Produktgruppenfixkosten; dann Bereichs- und Unternehmensfixkosten.",
      "n": [
        [
          "Was sind Produktfixkosten?",
          "Fixkosten, die einem einzelnen Produkt direkt zuzuordnen sind, z. B. Spezialmaschine oder produktspezifische Werbung."
        ],
        [
          "Wozu nutzt man die mehrstufige DB-Rechnung?",
          "Für Sortiments- und Programmentscheidungen: zeigt, auf welcher Ebene Fixkosten nicht gedeckt sind."
        ],
        [
          "Was ergibt sich nach Abzug aller Fixkostenstufen?",
          "Das Betriebsergebnis."
        ]
      ]
    },
    "r": [
      "Deckungsbeitragsrechnung",
      "Fixkostendegression",
      "Teilkostenrechnung"
    ]
  },
  {
    "id": "fixkostendegression",
    "t": "Fixkostendegression",
    "c": "rechnungswesen",
    "f": 1,
    "d": "Mit steigender Ausbringungsmenge verteilen sich die Fixkosten auf mehr Stück, die fixen Stückkosten sinken (Fixkosten / Menge). Dadurch sinken auch die gesamten Stückkosten, solange die Kapazität reicht. Sie ist eine zentrale Ursache für Economies of Scale und erklärt, warum Massenproduktion günstiger ist.",
    "x": "Eine Maschine verursacht 100.000 € Fixkosten pro Jahr. Bei 10.000 Stück entfallen 10 € Fixkosten auf jedes Stück, bei 50.000 Stück nur noch 2 €.",
    "n": [
      [
        "Was ist der Unterschied zu Economies of Scale?",
        "Fixkostendegression ist eine Ursache von Skaleneffekten; Economies of Scale umfassen zusätzlich z. B. Einkaufsvorteile durch größere Mengen."
      ],
      [
        "Wo endet die Fixkostendegression?",
        "An der Kapazitätsgrenze: Dann sind neue Fixkosten nötig (sprungfixe Kosten, z. B. eine zweite Maschine)."
      ]
    ],
    "kp": [
      "Mit steigender Menge verteilen sich Fixkosten auf mehr Stück",
      "Fixe Stückkosten (Fixkosten / Menge) sinken",
      "Gesamtstückkosten sinken, solange die Kapazität reicht",
      "Zentrale Ursache für Economies of Scale"
    ],
    "p": {
      "a": "Mit steigender Menge verteilen sich die Fixkosten auf mehr Stück: fixe Stückkosten (Fixkosten ÷ Menge) und Gesamtstückkosten sinken, solange die Kapazität reicht.",
      "n": [
        [
          "Was unterscheidet Fixkostendegression von Economies of Scale?",
          "Sie ist eine Ursache von Skaleneffekten; Economies of Scale umfassen zusätzlich z. B. Einkaufsvorteile."
        ],
        [
          "Wo endet die Fixkostendegression?",
          "An der Kapazitätsgrenze: dann sind neue Fixkosten nötig (sprungfixe Kosten, z. B. zweite Maschine)."
        ]
      ]
    },
    "r": [
      "Skalen-, Verbund- und Dichtevorteile",
      "Erfahrungskurve",
      "Break-Even-Analyse"
    ]
  },
  {
    "id": "doppelte-buchfuehrung",
    "t": "Doppelte Buchführung (Soll/Haben, Buchungssatz)",
    "c": "rechnungswesen",
    "d": "Bei der doppelten Buchführung wird jeder Geschäftsvorfall zweimal in gleicher Höhe erfasst: im Soll eines Kontos und im Haben eines anderen. Bestandskonten leiten sich aus der Bilanz ab: Aktivkonten (z. B. Bank, Waren) nehmen Zugänge im Soll auf, Passivkonten (z. B. Darlehen, Verbindlichkeiten) im Haben. Erfolgskonten erfassen Aufwendungen (Soll) und Erträge (Haben) und werden über das GuV-Konto abgeschlossen, dessen Saldo als Gewinn oder Verlust ins Eigenkapital geht. Der Buchungssatz nennt zuerst das Soll-, dann das Haben-Konto („Soll an Haben“). Vorteil: Der Erfolg wird doppelt ermittelt – über den Eigenkapitalvergleich in der Bilanz und über die GuV.",
    "k": "Jeder Geschäftsvorfall wird doppelt gebucht – im Soll eines Kontos und im Haben eines anderen; Bestandskonten bilden die Bilanz, Erfolgskonten die GuV.",
    "x": "Ein Onlinehändler kauft Ware für 5.000 € auf Rechnung. Buchungssatz (vereinfacht, ohne Umsatzsteuer): Waren 5.000 € an Verbindlichkeiten aus Lieferungen und Leistungen 5.000 €. Bezahlt er später per Überweisung: Verbindlichkeiten aus Lieferungen und Leistungen an Bank 5.000 €.",
    "n": [
      [
        "Was ist der Unterschied zwischen Bestands- und Erfolgskonten?",
        "Bestandskonten erfassen Vermögen und Kapital und gehen in die Bilanz, Erfolgskonten erfassen Aufwand und Ertrag und gehen über das GuV-Konto ins Eigenkapital."
      ],
      [
        "Warum ist die Bilanz immer ausgeglichen?",
        "Weil jede Buchung Soll und Haben in gleicher Höhe berührt – die Summen beider Seiten bleiben gleich."
      ]
    ],
    "p": {
      "a": "Jeder Geschäftsvorfall wird zweimal in gleicher Höhe gebucht: im Soll eines und im Haben eines anderen Kontos. Bestandskonten bilden die Bilanz, Erfolgskonten die GuV.",
      "n": [
        [
          "Was unterscheidet Bestands- und Erfolgskonten?",
          "Bestandskonten: Vermögen und Kapital, gehen in die Bilanz. Erfolgskonten: Aufwand und Ertrag, gehen über das GuV-Konto ins Eigenkapital.",
          [
            [
              "Wo buchen Aktiv- und Passivkonten ihre Zugänge?",
              "Aktivkonten (Bank, Waren) im Soll, Passivkonten (Darlehen, Verbindlichkeiten) im Haben."
            ]
          ]
        ],
        [
          "Wie ist ein Buchungssatz aufgebaut?",
          "Zuerst Soll-, dann Haben-Konto: „Soll an Haben“."
        ],
        [
          "Welchen Vorteil hat die doppelte Buchführung?",
          "Der Erfolg wird doppelt ermittelt: über den Eigenkapitalvergleich in der Bilanz und über die GuV."
        ]
      ]
    },
    "r": [
      "Bilanz (Aufbau & Gliederung)",
      "Gewinn- und Verlustrechnung",
      "Bilanzveränderungen (Aktiv-/Passivtausch, Bilanzverlängerung/-verkürzung)",
      "Grundsätze ordnungsmäßiger Buchführung (GoB)"
    ]
  },
  {
    "id": "jahresabschluss-groessenklassen",
    "chk": "2026-12",
    "t": "Jahresabschluss: Bestandteile, Größenklassen, Offenlegung",
    "c": "rechnungswesen",
    "d": "Der Jahresabschluss besteht für alle Kaufleute aus Bilanz und GuV (§ 242 HGB). Kapitalgesellschaften und GmbH & Co. KG ergänzen ihn um den Anhang; mittelgroße und große stellen zusätzlich einen Lagebericht auf (§ 264 HGB), kapitalmarktorientierte Unternehmen außerdem Kapitalflussrechnung und Eigenkapitalspiegel. Die Größenklasse nach § 267 HGB bestimmt Pflichten und Erleichterungen; maßgeblich sind zwei von drei Merkmalen an zwei aufeinanderfolgenden Stichtagen: klein bis 7,5 Mio. € Bilanzsumme, 15 Mio. € Umsatz und 50 Beschäftigte, mittelgroß bis 25 Mio. €, 50 Mio. € und 250 Beschäftigte, darüber groß. Mittelgroße und große Kapitalgesellschaften müssen ihren Abschluss prüfen lassen. Offengelegt wird im Unternehmensregister spätestens 12 Monate nach dem Stichtag; kleine Gesellschaften müssen nur Bilanz und Anhang offenlegen.",
    "k": "Jahresabschluss = Bilanz + GuV, bei Kapitalgesellschaften plus Anhang; die Größenklasse (§ 267 HGB) entscheidet über Lagebericht, Prüfungspflicht und Umfang der Offenlegung.",
    "x": "Eine Onlinehandels-GmbH mit 9 Mio. € Bilanzsumme, 30 Mio. € Umsatz und 120 Beschäftigten überschreitet alle drei Grenzen für kleine Gesellschaften und ist mittelgroß: Sie braucht Anhang und Lagebericht, muss den Abschluss prüfen lassen und im Unternehmensregister offenlegen.",
    "n": [
      [
        "Wer gilt als Kleinstkapitalgesellschaft?",
        "Wer zwei von drei Grenzen nicht überschreitet: 450.000 € Bilanzsumme, 900.000 € Umsatz, 10 Beschäftigte (§ 267a HGB). Sie darf den Abschluss hinterlegen statt offenlegen."
      ],
      [
        "Ist der Lagebericht Teil des Jahresabschlusses?",
        "Nein, er ergänzt ihn: Er erläutert Geschäftsverlauf, Lage sowie Chancen und Risiken und wird von mittelgroßen und großen Kapitalgesellschaften aufgestellt."
      ]
    ],
    "p": {
      "a": "Bilanz + GuV (§ 242 HGB), bei Kapitalgesellschaften plus Anhang; die Größenklasse (§ 267 HGB) bestimmt Lagebericht, Prüfungspflicht und Offenlegungsumfang.",
      "n": [
        [
          "Wie wird die Größenklasse nach § 267 HGB bestimmt?",
          "Zwei von drei Merkmalen (Bilanzsumme, Umsatz, Beschäftigte) an zwei aufeinanderfolgenden Stichtagen.",
          [
            [
              "Wo liegen die Grenzen für kleine Kapitalgesellschaften?",
              "Bis 7,5 Mio. € Bilanzsumme, 15 Mio. € Umsatz, 50 Beschäftigte; mittelgroß bis 25 Mio. €, 50 Mio. €, 250 Beschäftigte."
            ]
          ]
        ],
        [
          "Wer gilt als Kleinstkapitalgesellschaft?",
          "Wer zwei von drei Grenzen nicht überschreitet: 450.000 € Bilanzsumme, 900.000 € Umsatz, 10 Beschäftigte (§ 267a HGB); darf hinterlegen statt offenlegen."
        ],
        [
          "Ist der Lagebericht Teil des Jahresabschlusses?",
          "Nein, er ergänzt ihn: erläutert Geschäftsverlauf, Lage, Chancen und Risiken; Pflicht für mittelgroße und große Kapitalgesellschaften."
        ]
      ]
    },
    "r": [
      "Bilanz (Aufbau & Gliederung)",
      "Gewinn- und Verlustrechnung",
      "Kapitalgesellschaften"
    ],
    "w": "Schwellenwerte nach der Anhebung 2024 (anwendbar für Geschäftsjahre ab 2024), Stand Dezember 2026 unverändert; vor der Prüfung auf weitere Änderungen prüfen."
  },
  {
    "id": "handelskalkulation",
    "t": "Handelskalkulation (Bezugs- und Verkaufskalkulation)",
    "c": "rechnungswesen",
    "f": 4,
    "d": "Die Handelskalkulation ermittelt in zwei Stufen den Verkaufspreis einer Ware. Die Bezugskalkulation führt vom Listeneinkaufspreis über Liefererrabatt (→ Zieleinkaufspreis) und Liefererskonto (→ Bareinkaufspreis) plus Bezugskosten wie Fracht und Verpackung zum Bezugs- oder Einstandspreis. Die Verkaufskalkulation schlägt darauf die Handlungskosten (Personal, Miete, Logistik, Marketing) als Handlungskostenzuschlag auf (→ Selbstkostenpreis), dann den Gewinnzuschlag (→ Barverkaufspreis); Kundenskonto und Kundenrabatt werden „im Hundert“ hinzugerechnet (→ Ziel- und Listenverkaufspreis netto), zuletzt die Umsatzsteuer. Abkürzungen für die Praxis: Kalkulationszuschlag = (Listenverkaufspreis netto − Bezugspreis) / Bezugspreis × 100; Kalkulationsfaktor = Listenverkaufspreis netto / Bezugspreis = 1 + Kalkulationszuschlag / 100. Bezieht man denselben Unterschiedsbetrag auf den Verkaufspreis, erhält man die Handelsspanne. Je nach Ausgangspunkt unterscheidet man Vorwärtskalkulation (vom Einkaufs- zum Verkaufspreis), Rückwärtskalkulation (vom marktgegebenen Verkaufspreis zum maximal zahlbaren Einkaufspreis) und Differenzkalkulation (Gewinn als Restgröße bei gegebenem Ein- und Verkaufspreis).",
    "k": "Bezugskalkulation: Listeneinkaufspreis − Rabatt − Skonto + Bezugskosten = Bezugspreis; Verkaufskalkulation: + Handlungskosten + Gewinn + Kundenskonto/-rabatt = Listenverkaufspreis.",
    "x": "Ein Sportfachhändler kauft Laufschuhe zum Listeneinkaufspreis von 60 €, erhält 20 % Rabatt (48 €) und zieht 2 % Skonto ab (47,04 €); mit 2,96 € Fracht liegt der Bezugspreis bei 50 €. Bei 40 % Handlungskosten (20 €) und 10 % Gewinn (7 €) ergibt sich ein Netto-Verkaufspreis von 77 €. Kalkulationszuschlag: 27 / 50 = 54 %, Kalkulationsfaktor 1,54, Handelsspanne 27 / 77 ≈ 35,1 %.",
    "tip": "Rechne in der Prüfung laut und in der richtigen Reihenfolge – und erkläre, warum Kundenskonto und -rabatt „im Hundert“ (vom höheren Wert) gerechnet werden. Wer danach ungefragt Kalkulationszuschlag und Handelsspanne voneinander abgrenzt, punktet.",
    "n": [
      [
        "Warum werden Kundenskonto und Kundenrabatt „im Hundert“ gerechnet?",
        "Sie werden später vom höheren Ziel- bzw. Listenverkaufspreis abgezogen. Damit nach Abzug genau der Barverkaufspreis übrig bleibt, teilt man durch (1 − Satz), z. B. Barverkaufspreis / 0,98 bei 2 % Skonto."
      ],
      [
        "Wann nutzt ein Händler die Rückwärtskalkulation?",
        "Wenn der Verkaufspreis vom Markt vorgegeben ist, etwa durch Wettbewerb oder Preisschwellen. Er rechnet zurück, wie viel er beim Einkauf höchstens zahlen darf – Grundlage für die Einkaufsverhandlung."
      ],
      [
        "Wie hängen Kalkulationszuschlag und Handelsspanne zusammen?",
        "Beide beruhen auf derselben Differenz zwischen Verkaufs- und Bezugspreis; der Zuschlag bezieht sie auf den Bezugspreis, die Spanne auf den Verkaufspreis. Ein Zuschlag von 54 % entspricht einer Spanne von rund 35 %."
      ]
    ],
    "kp": [
      "Bezugskalkulation führt vom Listeneinkaufspreis zum Bezugspreis",
      "Verkaufskalkulation schlägt Handlungskosten und Gewinn auf",
      "Kundenskonto und -rabatt werden im Hundert hinzugerechnet",
      "Kalkulationsfaktor = Listenverkaufspreis netto / Bezugspreis",
      "Vorwärts-, Rückwärts- und Differenzkalkulation je nach Ausgangsgröße"
    ],
    "p": {
      "a": "Zweistufige Preisermittlung im Handel: Bezugskalkulation vom Listeneinkaufs- zum Bezugspreis, Verkaufskalkulation mit Handlungskosten, Gewinn und Kundenkonditionen zum Listenverkaufspreis.",
      "n": [
        [
          "Was ist der Kalkulationsfaktor in der Handelskalkulation?",
          "Listenverkaufspreis netto / Bezugspreis, also 1 + Kalkulationszuschlag / 100. Mit ihm rechnet man vom Bezugspreis direkt auf den Verkaufspreis hoch.",
          [
            [
              "Wie unterscheidet sich der Kalkulationszuschlag von der Handelsspanne?",
              "Gleiche Differenz, andere Basis: Zuschlag auf den Bezugspreis, Spanne auf den Verkaufspreis; 54 % Zuschlag entsprechen rund 35 % Spanne."
            ]
          ]
        ],
        [
          "Warum rechnet man Kundenskonto in der Handelskalkulation im Hundert?",
          "Skonto wird vom höheren Zielverkaufspreis abgezogen; damit danach der Barverkaufspreis bleibt, teilt man durch (1 − Skontosatz)."
        ],
        [
          "Wann nutzt man in der Handelskalkulation die Rückwärtskalkulation?",
          "Wenn der Markt den Verkaufspreis vorgibt: Man rechnet zurück, welchen Einkaufspreis man höchstens zahlen kann."
        ]
      ]
    },
    "r": [
      "Handelsspanne",
      "Zuschlagssatz",
      "Skonto",
      "Preisuntergrenze",
      "Preismanagement"
    ]
  },
  {
    "id": "auszahlung-ausgabe-aufwand-kosten",
    "t": "Auszahlung, Ausgabe, Aufwand, Kosten (Abgrenzung)",
    "c": "rechnungswesen",
    "f": 4,
    "d": "Die vier Begriffspaare gehören zu verschiedenen Rechenkreisen. Auszahlung/Einzahlung verändert den Bestand an Zahlungsmitteln (Kasse, Bank) – Liquiditätsrechnung. Ausgabe/Einnahme verändert das Geldvermögen (Zahlungsmittel + Forderungen − Verbindlichkeiten); ein Zielkauf ist schon eine Ausgabe, aber noch keine Auszahlung. Aufwand/Ertrag ist der periodisierte Wertverzehr bzw. Wertzuwachs der Finanzbuchhaltung (GuV, Reinvermögen); Ware, die aufs Lager geht, ist Ausgabe, aber erst bei Verbrauch oder Verkauf Aufwand. Kosten/Leistung sind der bewertete, betriebszweckbezogene Güterverbrauch der Kosten- und Leistungsrechnung. Aufwand und Kosten decken sich nur teilweise: Zweckaufwand = Grundkosten. Neutraler Aufwand ist betriebsfremd (Spende), periodenfremd (Steuernachzahlung für Vorjahre) oder außerordentlich (Brandschaden) und keine Kosten. Kalkulatorische Kosten sind entweder Anderskosten (Aufwand in anderer Höhe, z. B. kalkulatorische statt bilanzieller Abschreibung) oder Zusatzkosten (gar kein Aufwand, z. B. kalkulatorischer Unternehmerlohn, Eigenkapitalzinsen).",
    "k": "Auszahlung betrifft Zahlungsmittel, Ausgabe das Geldvermögen, Aufwand den periodisierten Wertverzehr der Fibu, Kosten den betriebsbedingten Werteverzehr der KLR.",
    "x": "Ein Onlinehändler kauft im Dezember Ware für 10.000 € auf Ziel: Ausgabe, aber keine Auszahlung. Im Januar überweist er: Auszahlung, aber keine Ausgabe mehr. Aufwand und Kosten entstehen erst, wenn die Ware verkauft ist (Wareneinsatz). Eine Spende an den Sportverein ist Aufwand, aber keine Kosten; der kalkulatorische Unternehmerlohn des Inhabers sind Kosten ohne Aufwand.",
    "tip": "Nicht nur definieren, sondern zu jeder Abgrenzung ein Beispiel geben – am stärksten wirkt ein einziger Geschäftsvorfall (Zielkauf von Ware), den man durch alle vier Ebenen verfolgt. Häufige Nachfrage: Anders- vs. Zusatzkosten.",
    "n": [
      [
        "Nennen Sie einen Fall: Aufwand, aber keine Auszahlung.",
        "Abschreibung: Sie mindert den Gewinn der Periode, das Geld ist aber schon beim Kauf der Anlage abgeflossen. Ebenso die Bildung einer Rückstellung."
      ],
      [
        "Was ist neutraler Aufwand?",
        "Aufwand, der nicht dem Betriebszweck dient (betriebsfremd), eine andere Periode betrifft (periodenfremd) oder ungewöhnlich ist (außerordentlich). Er wird in der KLR ausgegrenzt."
      ],
      [
        "Wozu braucht man kalkulatorische Kosten?",
        "Damit die KLR den tatsächlichen Werteverzehr zeigt und Betriebe vergleichbar werden, z. B. Einzelunternehmen (Unternehmerlohn) und GmbH (Geschäftsführergehalt als Aufwand)."
      ]
    ],
    "kp": [
      "Auszahlung verändert den Bestand an Zahlungsmitteln",
      "Ausgabe verändert das Geldvermögen inkl. Forderungen/Verbindlichkeiten",
      "Aufwand ist periodisierter Wertverzehr der Finanzbuchhaltung",
      "Kosten sind betriebsbedingter, bewerteter Güterverbrauch der KLR",
      "Neutraler Aufwand ist keine Kosten; Anders- und Zusatzkosten ergänzen"
    ],
    "p": {
      "a": "Vier Rechenkreise: Auszahlung (Zahlungsmittel), Ausgabe (Geldvermögen), Aufwand (periodisierter Wertverzehr der Fibu), Kosten (betriebsbedingter Werteverzehr der KLR).",
      "n": [
        [
          "Wann ist ein Vorgang Ausgabe, aber noch keine Auszahlung?",
          "Beim Kauf auf Ziel: Die Verbindlichkeit mindert das Geldvermögen sofort, das Geld fließt erst bei Bezahlung ab."
        ],
        [
          "Was unterscheidet beim Rechengrößen-Vergleich neutralen Aufwand von Kosten?",
          "Neutraler Aufwand ist betriebsfremd, periodenfremd oder außerordentlich (z. B. Spende, Brandschaden) und gehört nicht in die Kostenrechnung.",
          [
            [
              "Was sind Anders- und Zusatzkosten?",
              "Anderskosten stehen Aufwand in anderer Höhe gegenüber (kalkulatorische Abschreibung), Zusatzkosten gar keinem Aufwand (kalkulatorischer Unternehmerlohn)."
            ]
          ]
        ],
        [
          "Nennen Sie ein Beispiel für Aufwand ohne Auszahlung in derselben Periode.",
          "Die Abschreibung: Sie mindert den Gewinn, das Geld floss aber schon beim Kauf der Anlage ab."
        ]
      ]
    },
    "r": [
      "Kalkulatorische Zinsen",
      "Kostenartenrechnung",
      "Gewinn- und Verlustrechnung",
      "Liquiditätsgrade (Liquiditätsrechnung)",
      "Cashflow"
    ]
  },
  {
    "id": "inventur-inventurverfahren",
    "chk": "2026-12",
    "t": "Inventur & Inventurverfahren",
    "c": "rechnungswesen",
    "d": "Die Inventur ist die mengen- und wertmäßige Bestandsaufnahme aller Vermögensgegenstände und Schulden zu einem Stichtag; ihr Ergebnis ist das Inventar, aus dem die Bilanz abgeleitet wird. Kaufleute müssen sie zu Beginn des Handelsgewerbes und zum Schluss jedes Geschäftsjahres durchführen (§ 240 HGB). Bei körperlichen Gegenständen wird gezählt, gemessen oder gewogen, bei Forderungen und Schulden anhand von Belegen aufgenommen (Buchinventur). § 241 HGB erlaubt Vereinfachungen: die Stichprobeninventur mit anerkannten mathematisch-statistischen Methoden, die permanente Inventur auf Basis einer laufend geführten Lagerbuchführung (z. B. im Warenwirtschaftssystem) sowie die vor- oder nachverlegte Stichtagsinventur (bis drei Monate vor oder zwei Monate nach dem Stichtag), bei der der Bestand wertmäßig auf den Bilanzstichtag fortgeschrieben oder zurückgerechnet wird. Im Handel macht die Inventur Inventurdifferenzen sichtbar, also Abweichungen zwischen Buch- und Istbestand durch Diebstahl, Bruch, Verderb oder Erfassungsfehler.",
    "k": "Inventur ist die körperliche und buchmäßige Bestandsaufnahme zum Stichtag (§ 240 HGB); § 241 HGB erlaubt Stichproben-, permanente und vor- oder nachverlegte Inventur.",
    "x": "Ein Modehändler mit Warenwirtschaftssystem zählt nicht alles am 31.12., sondern Regal für Regal übers Jahr verteilt (permanente Inventur). Stimmen Buch- und Istbestand nicht überein, wird der Bestand korrigiert; eine dauerhafte Inventurdifferenz in einer Filiale ist ein Hinweis auf Diebstahl oder Fehler beim Wareneingang.",
    "n": [
      [
        "Was ist der Unterschied zwischen Inventur und Inventar?",
        "Die Inventur ist die Tätigkeit der Bestandsaufnahme, das Inventar ihr Ergebnis: das ausführliche Bestandsverzeichnis aller Vermögensgegenstände und Schulden nach Art, Menge und Wert."
      ],
      [
        "Was setzt die permanente Inventur voraus?",
        "Eine verlässliche Lagerbuchführung, in der alle Zu- und Abgänge laufend erfasst werden. Jeder Artikel muss trotzdem mindestens einmal im Geschäftsjahr körperlich aufgenommen werden."
      ]
    ],
    "p": {
      "a": "Mengen- und wertmäßige Bestandsaufnahme aller Vermögensgegenstände und Schulden zum Stichtag (§ 240 HGB); Ergebnis ist das Inventar als Grundlage der Bilanz.",
      "n": [
        [
          "Welche Inventurvereinfachungen erlaubt das HGB?",
          "§ 241 HGB: Stichprobeninventur, permanente Inventur mit laufender Lagerbuchführung und vor- oder nachverlegte Stichtagsinventur."
        ],
        [
          "Was unterscheidet Inventur und Inventar?",
          "Inventur ist die Tätigkeit der Bestandsaufnahme, das Inventar ihr Ergebnis – das Bestandsverzeichnis nach Art, Menge und Wert."
        ],
        [
          "Was zeigen Inventurdifferenzen im Handel?",
          "Abweichungen zwischen Buch- und Istbestand, etwa durch Diebstahl, Bruch, Verderb oder Erfassungsfehler."
        ]
      ]
    },
    "r": [
      "Bilanz (Aufbau & Gliederung)",
      "Grundsätze ordnungsmäßiger Buchführung (GoB)",
      "Warenwirtschaftssystem",
      "Fifo / Lifo (Verbrauchsfolgeverfahren)",
      "Jahresabschluss: Bestandteile, Größenklassen, Offenlegung"
    ]
  }
]);
