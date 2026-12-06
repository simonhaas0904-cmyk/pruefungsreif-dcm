/* Kategorie „finanzierung“ – 16 Karten. Format: siehe _init.js und docs/INHALTE.md */
TERMS.push(...[
  {
    "id": "amortisationsrechnung-statisch-und-dynamisch-",
    "t": "Amortisationsrechnung (statisch und dynamisch)",
    "c": "finanzierung",
    "r": ["Kapitalwertrechnung", "Investition", "Rentabilitätsvergleichsrechnung", "Cashflow"],
    "d": "Ein Investitionsrechenverfahren, das ermittelt, nach welcher Zeit sich eine Investition durch Rückflüsse amortisiert: Amortisationsdauer = Anschaffungsauszahlung / durchschnittlicher jährlicher Rückfluss. Die statische Variante vernachlässigt den Zeitwert des Geldes, die dynamische Variante diskontiert die Rückflüsse vorher; je kürzer die Amortisationsdauer, desto risikoärmer gilt die Investition.",
    "x": "Kostet eine Anlage 60.000 € und bringt jährlich 15.000 € Rückfluss, amortisiert sie sich statisch nach 4 Jahren – bei zwei sonst gleichwertigen Projekten wird meist das mit der kürzeren Amortisationsdauer bevorzugt, weil das Risiko geringer eingeschätzt wird.",
    "n": [
      [
        "Warum ist die Amortisationsdauer kein Maß für die Rentabilität?",
        "Rückflüsse nach dem Amortisationszeitpunkt werden ignoriert; ein Projekt mit längerer Amortisationsdauer kann insgesamt deutlich rentabler sein. Sie ist daher eher ein Risiko- bzw. Liquiditätsmaß und Ergänzung zu anderen Verfahren."
      ],
      [
        "Was unterscheidet die Durchschnitts- von der Kumulationsmethode?",
        "Die Durchschnittsmethode teilt die Anschaffungsauszahlung durch den durchschnittlichen Rückfluss und passt bei gleichmäßigen Rückflüssen. Die Kumulationsmethode addiert die Rückflüsse Jahr für Jahr, bis die Anschaffungsauszahlung gedeckt ist, und ist bei schwankenden Rückflüssen genauer."
      ]
    ],
    "p": {
      "a": "Ermittelt, nach wie vielen Jahren die Rückflüsse die Anschaffungsauszahlung decken; statisch ohne, dynamisch mit Abzinsung. Je kürzer, desto risikoärmer.",
      "n": [
        [
          "Warum misst die Amortisationsdauer nicht die Rentabilität?",
          "Rückflüsse nach dem Amortisationszeitpunkt bleiben unberücksichtigt; sie ist ein Risiko- bzw. Liquiditätsmaß und ergänzt andere Verfahren."
        ],
        [
          "Was unterscheidet Durchschnitts- und Kumulationsmethode der Amortisationsrechnung?",
          "Durchschnitt: Anschaffungsauszahlung / Ø-Rückfluss, passt bei gleichmäßigen Rückflüssen. Kumulation: Rückflüsse jährlich aufaddieren, genauer bei Schwankungen.",
          [
            [
              "Was ändert die dynamische Amortisationsrechnung an der Kumulationsmethode?",
              "Die Rückflüsse werden vor dem Aufaddieren abgezinst; die Amortisationsdauer wird dadurch länger als statisch berechnet."
            ]
          ]
        ],
        [
          "Wie lange amortisiert sich eine Anlage für 60.000 € mit 15.000 € Rückfluss pro Jahr?",
          "Statisch nach 4 Jahren: 60.000 / 15.000."
        ]
      ]
    }
  },
  {
    "id": "annuit-tendarlehen",
    "t": "Annuitätendarlehen",
    "c": "finanzierung",
    "r": ["Fremdfinanzierung", "Bonität", "Leitzins"],
    "d": "Eine Kreditform mit konstanter Rate über die Laufzeit, bei der sich Zins- und Tilgungsanteil verschieben – der Zinsanteil sinkt, der Tilgungsanteil steigt. Die Annuität bleibt über die gesamte Laufzeit gleich, wodurch die Planbarkeit für den Kreditnehmer hoch ist, meist verbunden mit einem festen Zinssatz für einen bestimmten Zeitraum (Zinsbindung).",
    "x": "Ein Händler nimmt ein Annuitätendarlehen über 100.000 € zu 4 % Zinsen auf und zahlt jährlich konstant 8.000 €. Im ersten Jahr entfallen 4.000 € auf Zinsen und 4.000 € auf Tilgung; im zweiten Jahr sind es bei einer Restschuld von 96.000 € nur noch 3.840 € Zinsen und bereits 4.160 € Tilgung.",
    "n": [
      [
        "Wie unterscheidet sich das Annuitätendarlehen vom Tilgungsdarlehen?",
        "Beim Tilgungs- bzw. Ratendarlehen ist die Tilgung konstant, die Zinsen und damit die Gesamtrate sinken; die Anfangsbelastung ist höher. Beim Annuitätendarlehen bleibt die Gesamtrate gleich, die Schuld wird anfangs langsamer getilgt."
      ],
      [
        "Welches Risiko besteht nach Ablauf der Zinsbindung?",
        "Die Restschuld muss zu den dann gültigen Marktzinsen anschlussfinanziert werden (Zinsänderungsrisiko). Absichern lässt sich das z. B. über eine längere Zinsbindung oder ein Forward-Darlehen."
      ]
    ],
    "p": {
      "a": "Kredit mit konstanter Rate (Annuität): Der Zinsanteil sinkt, der Tilgungsanteil steigt. Hohe Planbarkeit, meist mit fester Zinsbindung.",
      "n": [
        [
          "Wie unterscheidet sich das Annuitätendarlehen vom Tilgungsdarlehen?",
          "Tilgungsdarlehen: konstante Tilgung, sinkende Gesamtrate, höhere Anfangsbelastung. Annuitätendarlehen: gleiche Rate, anfangs langsamere Tilgung."
        ],
        [
          "Welches Risiko hat ein Annuitätendarlehen nach Ablauf der Zinsbindung?",
          "Zinsänderungsrisiko: Die Restschuld muss zu dann gültigen Marktzinsen anschlussfinanziert werden.",
          [
            [
              "Wie sichert man das Zinsänderungsrisiko beim Annuitätendarlehen ab?",
              "Durch eine längere Zinsbindung oder ein Forward-Darlehen, das den Anschlusszins vorab festlegt."
            ]
          ]
        ],
        [
          "Warum steigt beim Annuitätendarlehen der Tilgungsanteil jedes Jahr?",
          "Die Zinsen werden auf die sinkende Restschuld berechnet; bei gleicher Rate bleibt so jedes Jahr mehr für die Tilgung."
        ]
      ]
    }
  },
  {
    "id": "bonit-t",
    "t": "Bonität",
    "c": "finanzierung",
    "r": ["Fremdfinanzierung", "Bilanzkennzahlen (EK-Quote, Anlagendeckung, Goldene Bilanzregel)", "Bürgschaft", "Leitzins"],
    "d": "Die Kreditwürdigkeit einer Person oder eines Unternehmens, also die Fähigkeit und Bereitschaft, Zahlungsverpflichtungen fristgerecht zu erfüllen. Sie wird u. a. anhand von Kennzahlen wie Eigenkapitalquote und Zahlungshistorie durch Banken oder Auskunfteien (z. B. Schufa) beurteilt und beeinflusst Kreditkonditionen wie Zinssatz und Kreditlinie.",
    "x": "Ein Onlinehändler bietet „Kauf auf Rechnung“ nur Kunden an, deren Bonitätsprüfung bei einer Auskunftei positiv ausfällt. Ebenso erhält ein Logistikunternehmen mit hoher Eigenkapitalquote und sauberer Zahlungshistorie von seiner Bank einen günstigeren Kreditzins als ein hoch verschuldeter Wettbewerber.",
    "n": [
      [
        "Welche Folgen hat eine schlechtere Bonität für ein Unternehmen?",
        "Banken verlangen höhere Risikoaufschläge, mehr Sicherheiten oder strengere Kreditauflagen (Covenants), im Extremfall gibt es keinen Kredit. Hintergrund ist u. a., dass Banken für riskantere Kredite nach den Basel-Regeln mehr Eigenkapital vorhalten müssen."
      ],
      [
        "Was unterscheidet internes und externes Rating?",
        "Ein externes Rating vergeben Ratingagenturen wie S&P, Moody's oder Fitch, v. a. für kapitalmarktorientierte Unternehmen und Anleihen. Ein internes Rating erstellt die Bank selbst auf Basis von Jahresabschlüssen und qualitativen Faktoren, um Kreditentscheidung und Konditionen festzulegen."
      ]
    ],
    "p": {
      "a": "Kreditwürdigkeit: Fähigkeit und Bereitschaft, Zahlungen fristgerecht zu leisten. Bewertet über Kennzahlen und Zahlungshistorie, bestimmt Zins und Kreditlinie.",
      "n": [
        [
          "Welche Folgen hat eine schlechtere Bonität für ein Unternehmen?",
          "Höhere Risikoaufschläge, mehr Sicherheiten, strengere Covenants, im Extremfall kein Kredit.",
          [
            [
              "Warum verlangen Banken bei schlechter Bonität höhere Zinsen?",
              "Nach den Basel-Regeln müssen sie für riskantere Kredite mehr Eigenkapital vorhalten; diese Kosten und das Ausfallrisiko preisen sie ein."
            ]
          ]
        ],
        [
          "Was unterscheidet internes und externes Rating bei der Bonitätsbeurteilung?",
          "Extern: Ratingagenturen (S&P, Moody's, Fitch), v. a. für Kapitalmarkt und Anleihen. Intern: Bank bewertet selbst anhand Abschlüssen und qualitativer Faktoren."
        ],
        [
          "Wo spielt Bonität im E-Commerce eine Rolle?",
          "Etwa beim Kauf auf Rechnung: Händler bieten ihn nur nach positiver Bonitätsprüfung bei einer Auskunftei an."
        ]
      ]
    }
  },
  {
    "id": "eigenfinanzierung",
    "t": "Eigenfinanzierung",
    "c": "finanzierung",
    "f": 1,
    "d": "Die Beschaffung von Eigenkapital – entweder von außen durch Einlagen der bisherigen oder neuer Eigentümer (Beteiligungsfinanzierung) oder von innen durch einbehaltene Gewinne (Selbstfinanzierung). Sie erhöht die Eigenkapitalquote und damit die Kreditwürdigkeit, verwässert bei externer Beteiligungsfinanzierung aber ggf. die Anteile bestehender Eigentümer.",
    "n": [
      [
        "Wie kommt eine GmbH schnell an Eigenkapital?",
        "Durch Einlagen der Gesellschafter (Kapitalerhöhung oder Einzahlung in die Kapitalrücklage) oder die Aufnahme neuer Gesellschafter."
      ],
      [
        "Was sind Vor- und Nachteile gegenüber Fremdkapital?",
        "Vorteile: keine Zins- und Tilgungspflicht, haftet für Verluste und verbessert so die Bonität. Nachteile: teurer, weil Eigenkapitalgeber für ihr höheres Risiko mehr Rendite erwarten; Mitspracherechte und Verwässerung der Anteile; Gewinnausschüttungen sind steuerlich nicht abzugsfähig."
      ]
    ],
    "kp": [
      "Kapital aus Mitteln der Eigentümer oder einbehaltenen Gewinnen",
      "Beteiligungsfinanzierung (außen), Selbstfinanzierung (innen)",
      "Erhöht die Eigenkapitalquote und damit die Kreditwürdigkeit",
      "Externe Beteiligung kann Anteile der Eigentümer verwässern"
    ],
    "p": {
      "a": "Kapitalbeschaffung aus Mitteln der Eigentümer oder einbehaltenen Gewinnen. Stärkt Eigenkapitalquote und Bonität, verwässert bei neuen Beteiligten aber Anteile.",
      "n": [
        [
          "Wie kommt eine GmbH schnell an Eigenkapital?",
          "Einlagen der Gesellschafter (Kapitalerhöhung, Kapitalrücklage) oder Aufnahme neuer Gesellschafter."
        ],
        [
          "Welche Vor- und Nachteile hat Eigenfinanzierung gegenüber Fremdkapital?",
          "Vorteile: keine Zins- und Tilgungspflicht, bessere Bonität. Nachteile: teurer wegen Renditeerwartung, Mitspracherechte, Verwässerung."
        ],
        [
          "Was gibt ein Start-up bei Eigenfinanzierung durch einen Business Angel ab?",
          "Es zahlt keine Zinsen, gibt aber Unternehmensanteile und Mitsprache ab."
        ]
      ]
    },
    "r": [
      "Fremdfinanzierung",
      "Innen- und Außenfinanzierung",
      "Rücklagen vs. Rückstellungen",
      "Leverage-Effekt",
      "Rechtsformen im Überblick"
    ],
    "x": "Ein Start-up braucht 200.000 € für die Expansion: Die Gründer legen 50.000 € nach, ein Business Angel steigt mit 150.000 € für 15 % der Anteile ein. Es entstehen keine Zinsen, aber die Gründer geben Anteile und Mitsprache ab."
  },
  {
    "id": "factoring",
    "t": "Factoring",
    "c": "finanzierung",
    "r": ["Forderungsausfall & Mahnwesen", "Working Capital", "Fremdfinanzierung", "Liquiditätsgrade (Liquiditätsrechnung)", "Innen- und Außenfinanzierung"],
    "d": "Der Verkauf von Forderungen aus Lieferungen und Leistungen an ein Factoring-Unternehmen gegen sofortige Liquidität. Beim echten Factoring übernimmt der Factor auch das Ausfallrisiko, beim unechten Factoring verbleibt es beim Verkäufer. Factoring verbessert die Liquidität; beim echten Factoring scheiden die Forderungen aus der Bilanz aus, sodass sich die Bilanz verkürzt, wenn mit dem Erlös Verbindlichkeiten getilgt werden. Unechtes Factoring ist dagegen wirtschaftlich ein Kredit: Die Forderungen bleiben in der Bilanz. Kosten: Zinsen für die Vorfinanzierung, Factoringgebühr und beim echten Factoring eine Delkrederegebühr.",
    "x": "Ein Unternehmen verkauft offene Kundenrechnungen über 200.000 € an eine Factoring-Gesellschaft und erhält sofort liquide Mittel, statt 60 Tage auf die Zahlung der Kunden zu warten.",
    "n": [
      [
        "Welche Funktionen übernimmt der Factor?",
        "Die Finanzierungsfunktion (sofortige Liquidität), beim echten Factoring zusätzlich die Delkrederefunktion (Übernahme des Ausfallrisikos) sowie häufig die Dienstleistungsfunktion wie Debitorenbuchhaltung, Mahnwesen und Inkasso."
      ],
      [
        "Was ist der Unterschied zwischen offenem und stillem Factoring?",
        "Beim offenen Factoring wird der Kunde über den Forderungsverkauf informiert und zahlt direkt an den Factor. Beim stillen Factoring erfährt der Kunde nichts, zahlt weiter an den Lieferanten, der das Geld weiterleitet – das schont die Kundenbeziehung."
      ]
    ],
    "p": {
      "a": "Verkauf von Forderungen an einen Factor gegen sofortige Liquidität. Echtes Factoring: Factor trägt das Ausfallrisiko; unechtes: es bleibt beim Verkäufer.",
      "n": [
        [
          "Welche Funktionen übernimmt der Factor beim Factoring?",
          "Finanzierungsfunktion; beim echten Factoring Delkrederefunktion (Ausfallrisiko); oft Dienstleistung: Debitorenbuchhaltung, Mahnwesen, Inkasso."
        ],
        [
          "Was ist der Unterschied zwischen offenem und stillem Factoring?",
          "Offen: Kunde wird informiert und zahlt an den Factor. Still: Kunde erfährt nichts, zahlt an den Lieferanten; schont die Kundenbeziehung."
        ],
        [
          "Wie kann Factoring die Bilanz verkürzen?",
          "Beim echten Factoring verschwinden die Forderungen von der Aktivseite; wird der Erlös zur Tilgung von Verbindlichkeiten genutzt, sinkt die Bilanzsumme.",
          [
            [
              "Welchen Kennzahleneffekt hat die Bilanzverkürzung durch Factoring?",
              "Bei gleichem Eigenkapital und kleinerer Bilanzsumme steigt die Eigenkapitalquote."
            ]
          ]
        ]
      ]
    }
  },
  {
    "id": "fremdfinanzierung",
    "t": "Fremdfinanzierung",
    "c": "finanzierung",
    "r": ["Eigenfinanzierung", "Innen- und Außenfinanzierung", "Leverage-Effekt", "Bonität", "Annuitätendarlehen", "Leitzins"],
    "d": "Die Kapitalbeschaffung durch außenstehende Kapitalgeber wie Banken oder Anleihegläubiger, die dem Unternehmen Fremdkapital mit Rückzahlungs- und Zinsverpflichtung zur Verfügung stellen. Sie erhöht die finanzielle Hebelwirkung (Leverage-Effekt) und ist meist günstiger als Eigenkapital, erhöht aber Risiko und Abhängigkeit von Gläubigern.",
    "x": "Typische Formen sind der klassische Bankkredit, ein flexibler Kontokorrentkredit für kurzfristige Liquiditätsspitzen, der Lieferantenkredit durch verlängerte Zahlungsziele sowie die Ausgabe von Anleihen zur Finanzierung am Kapitalmarkt.",
    "n": [
      [
        "Wann wirkt der Leverage-Effekt positiv, wann negativ?",
        "Solange die Gesamtkapitalrendite über dem Fremdkapitalzins liegt, steigt die Eigenkapitalrendite mit zunehmender Verschuldung. Fällt die Gesamtkapitalrendite unter den Fremdkapitalzins, kehrt sich der Effekt um und die Eigenkapitalrendite sinkt überproportional (Leverage-Risiko)."
      ],
      [
        "Warum ist Fremdkapital meist günstiger als Eigenkapital?",
        "Gläubiger haben feste Zinsansprüche und werden im Insolvenzfall vorrangig bedient, tragen also weniger Risiko und fordern eine geringere Rendite. Zudem sind Fremdkapitalzinsen grundsätzlich als Betriebsausgabe steuerlich abzugsfähig (Tax Shield)."
      ]
    ],
    "p": {
      "a": "Kapital von externen Gläubigern (Banken, Anleihegläubiger) mit Zins- und Rückzahlungspflicht. Meist günstiger als Eigenkapital, erhöht aber Risiko und Abhängigkeit.",
      "n": [
        [
          "Wann wirkt der Leverage-Effekt der Fremdfinanzierung positiv, wann negativ?",
          "Positiv, solange Gesamtkapitalrendite > Fremdkapitalzins: Mehr Schulden steigern die EK-Rendite. Darunter sinkt sie überproportional (Leverage-Risiko)."
        ],
        [
          "Warum ist Fremdkapital meist günstiger als Eigenkapital?",
          "Gläubiger haben feste Ansprüche und werden in der Insolvenz vorrangig bedient, tragen also weniger Risiko.",
          [
            [
              "Welchen steuerlichen Vorteil hat Fremdkapital?",
              "Fremdkapitalzinsen sind grundsätzlich als Betriebsausgabe abzugsfähig (Tax Shield)."
            ]
          ]
        ],
        [
          "Welche typischen Formen der Fremdfinanzierung gibt es?",
          "Bankkredit, Kontokorrentkredit für kurzfristige Spitzen, Lieferantenkredit über Zahlungsziele, Anleihen am Kapitalmarkt."
        ]
      ]
    }
  },
  {
    "id": "interne-zinsfu-methode",
    "t": "Interne-Zinsfuß-Methode",
    "c": "finanzierung",
    "r": ["Kapitalwertrechnung", "Weighted Average Cost of Capital", "Investition"],
    "d": "Ein dynamisches Investitionsrechenverfahren, das den Zinssatz ermittelt, bei dem der Kapitalwert einer Investition genau null ist. Liegt der interne Zinsfuß über dem geforderten Mindestzinssatz, gilt die Investition als vorteilhaft; die Berechnung erfolgt meist iterativ, da eine analytische Lösung oft nicht möglich ist.",
    "x": "Liegt der interne Zinsfuß einer Investition bei 9 %, der unternehmensinterne Mindestzinssatz aber nur bei 7 %, gilt die Investition als vorteilhaft, da sie mehr Rendite abwirft, als gefordert wird.",
    "n": [
      [
        "Welche Schwächen hat die Interne-Zinsfuß-Methode?",
        "Sie unterstellt die Wiederanlage der Rückflüsse zum internen Zinsfuß, was oft unrealistisch ist. Bei mehreren Vorzeichenwechseln der Zahlungsreihe kann es mehrere oder keine Lösung geben, und beim Vergleich von Alternativen kann die Rangfolge von der Kapitalwertmethode abweichen."
      ],
      [
        "Wie lässt sich der interne Zinsfuß näherungsweise bestimmen?",
        "Mit linearer Interpolation (Regula falsi): Man berechnet den Kapitalwert für einen Zinssatz mit positivem und einen mit negativem Ergebnis und interpoliert dazwischen: i = i1 − C1 × (i2 − i1) / (C2 − C1)."
      ]
    ],
    "p": {
      "a": "Dynamisches Verfahren: Ermittelt den Zinssatz, bei dem der Kapitalwert null ist. Liegt er über dem Mindestzinssatz, ist die Investition vorteilhaft.",
      "n": [
        [
          "Welche Schwächen hat die Interne-Zinsfuß-Methode?",
          "Unterstellt Wiederanlage zum internen Zinsfuß; bei mehreren Vorzeichenwechseln mehrere oder keine Lösung; Rangfolge kann von der Kapitalwertmethode abweichen.",
          [
            [
              "Welches Verfahren entscheidet bei Widerspruch zwischen internem Zinsfuß und Kapitalwert?",
              "Meist die Kapitalwertmethode, da sie mit dem realistischeren Kalkulationszins als Wiederanlagesatz rechnet."
            ]
          ]
        ],
        [
          "Wie bestimmt man den internen Zinsfuß näherungsweise?",
          "Lineare Interpolation (Regula falsi) zwischen einem Zins mit positivem und einem mit negativem Kapitalwert: i = i1 − C1 × (i2 − i1) / (C2 − C1)."
        ],
        [
          "Wann ist eine Investition nach der Interne-Zinsfuß-Methode vorteilhaft?",
          "Wenn der interne Zinsfuß über dem Mindestzinssatz liegt, z. B. 9 % gegenüber geforderten 7 %."
        ]
      ]
    }
  },
  {
    "id": "investition",
    "t": "Investition",
    "c": "finanzierung",
    "r": ["Kapitalwertrechnung", "Amortisationsrechnung (statisch und dynamisch)", "Abschreibung", "Make or Buy"],
    "d": "Der Einsatz finanzieller Mittel in Vermögensgegenstände, von denen zukünftige Rückflüsse oder Nutzen erwartet werden. Man unterscheidet u. a. Sachinvestitionen, Finanzinvestitionen und immaterielle Investitionen; zur Bewertung dienen statische (z. B. Amortisationsrechnung) und dynamische Verfahren (z. B. Kapitalwertmethode).",
    "x": "Ein Lebensmittelhändler kauft neue Kühlregale (Sachinvestition), lässt einen Onlineshop entwickeln (immaterielle Investition) und erwirbt eine Beteiligung an einem regionalen Lieferanten (Finanzinvestition).",
    "n": [
      [
        "Wie grenzt man Investition und Finanzierung ab?",
        "Investition ist die Mittelverwendung (Aktivseite der Bilanz), Finanzierung die Mittelbeschaffung (Passivseite). Die Zahlungsreihe einer Investition beginnt mit einer Auszahlung, die einer Finanzierung mit einer Einzahlung."
      ],
      [
        "Warum gelten dynamische Verfahren als aussagekräftiger als statische?",
        "Sie betrachten die gesamte Nutzungsdauer und berücksichtigen über die Abzinsung den Zeitpunkt der Zahlungen. Statische Verfahren rechnen mit einer Durchschnittsperiode, sind dafür aber einfacher und schneller."
      ]
    ],
    "p": {
      "a": "Einsatz finanzieller Mittel in Vermögensgegenstände, von denen künftige Rückflüsse erwartet werden: Sach-, Finanz- und immaterielle Investitionen.",
      "n": [
        [
          "Wie grenzt man Investition und Finanzierung ab?",
          "Investition = Mittelverwendung (Aktivseite), Finanzierung = Mittelbeschaffung (Passivseite); Zahlungsreihe beginnt mit Aus- bzw. Einzahlung."
        ],
        [
          "Warum gelten dynamische Investitionsrechenverfahren als aussagekräftiger als statische?",
          "Sie betrachten die gesamte Nutzungsdauer und berücksichtigen per Abzinsung den Zeitpunkt der Zahlungen; statische rechnen mit einer Durchschnittsperiode."
        ],
        [
          "Welche Beispiele für Sach-, immaterielle und Finanzinvestitionen gibt es im Handel?",
          "Sach: neue Kühlregale; immateriell: Onlineshop-Entwicklung; Finanz: Beteiligung an einem Lieferanten."
        ]
      ]
    }
  },
  {
    "id": "kapitalwertrechnung",
    "t": "Kapitalwertrechnung",
    "c": "finanzierung",
    "r": ["Interne-Zinsfuß-Methode", "Weighted Average Cost of Capital", "Leitzins", "Investition", "Unternehmensbewertung (DCF, Multiples)"],
    "d": "Ein dynamisches Investitionsrechenverfahren: Kapitalwert = Summe der abgezinsten Zahlungsüberschüsse − Anschaffungsauszahlung. Ist der Kapitalwert positiv, übersteigt die Rendite den angesetzten Kalkulationszinssatz und die Investition steigert den Unternehmenswert; bei mehreren Alternativen wird meist die mit dem höchsten Kapitalwert gewählt.",
    "x": "Kostet eine Maschine 100.000 € und erwirtschaftet über 5 Jahre abgezinste Rückflüsse von insgesamt 118.000 €, ist der Kapitalwert mit +18.000 € positiv – die Investition übertrifft die geforderte Mindestverzinsung und lohnt sich.",
    "n": [
      [
        "Welche Rolle spielt der Kalkulationszinssatz?",
        "Er bildet die Mindestrendite bzw. Opportunitätskosten ab, häufig in Form des WACC. Je höher er ist, desto niedriger fällt der Kapitalwert aus – die Wahl des Zinssatzes kann daher über die Vorteilhaftigkeit entscheiden."
      ],
      [
        "Was bedeutet ein Kapitalwert von genau null?",
        "Die Investition verzinst das eingesetzte Kapital genau zum Kalkulationszinssatz; dieser entspricht dann dem internen Zinsfuß. Der Investor ist zwischen Durchführung und Unterlassung indifferent."
      ]
    ],
    "p": {
      "a": "Kapitalwert = Summe der abgezinsten Zahlungsüberschüsse − Anschaffungsauszahlung. Positiv heißt: Rendite über Kalkulationszins, die Investition steigert den Unternehmenswert.",
      "n": [
        [
          "Welche Rolle spielt der Kalkulationszinssatz in der Kapitalwertrechnung?",
          "Er bildet Mindestrendite bzw. Opportunitätskosten ab, oft als WACC; je höher er, desto niedriger der Kapitalwert."
        ],
        [
          "Was bedeutet ein Kapitalwert von genau null?",
          "Die Investition verzinst sich genau zum Kalkulationszins, der dann dem internen Zinsfuß entspricht; Investor ist indifferent."
        ],
        [
          "Wie entscheidet die Kapitalwertrechnung zwischen mehreren Alternativen?",
          "Meist wird die Alternative mit dem höchsten positiven Kapitalwert gewählt."
        ]
      ]
    }
  },
  {
    "id": "rentabilit-tsvergleichsrechnung",
    "t": "Rentabilitätsvergleichsrechnung",
    "c": "finanzierung",
    "r": ["Amortisationsrechnung (statisch und dynamisch)", "Return on Investment (ROI / DuPont-Schema)", "Kalkulatorische Zinsen"],
    "d": "Ein statisches Investitionsrechenverfahren: Rentabilität = durchschnittlicher Gewinn / durchschnittlich eingesetztes Kapital, mit Ø-Kapital = (Anschaffungskosten + Restwert) / 2. Der Gewinn wird dabei vor Abzug kalkulatorischer Zinsen angesetzt, damit die Rendite mit dem geforderten Mindestzinssatz verglichen werden kann. Es vergleicht verschiedene Investitionsalternativen, vernachlässigt aber den zeitlichen Anfall der Zahlungen und eignet sich vor allem für einen schnellen, groben Vergleich.",
    "x": "Anlage A kostet 200.000 € (ohne Restwert) und erzielt durchschnittlich 12.000 € Gewinn pro Jahr: Rentabilität = 12.000 / (200.000 / 2) = 12 %. Anlage B kostet 300.000 € und erzielt 15.000 €: 15.000 / 150.000 = 10 %, daher ist A vorzuziehen.",
    "n": [
      [
        "Warum wird das durchschnittlich eingesetzte Kapital mit (Anschaffungskosten + Restwert) / 2 angesetzt?",
        "Bei linearer Abschreibung sinkt die Kapitalbindung gleichmäßig von den Anschaffungskosten auf den Restwert. Im Durchschnitt über die Nutzungsdauer ist daher der Mittelwert beider Größen gebunden."
      ],
      [
        "Wo liegen die Grenzen des Verfahrens?",
        "Es arbeitet mit einer Durchschnittsperiode und ignoriert den Zeitwert des Geldes. Zudem sind Alternativen mit unterschiedlichem Kapitaleinsatz oder unterschiedlicher Laufzeit nur bedingt vergleichbar, weil offen bleibt, wie der Differenzbetrag verzinst wird."
      ]
    ],
    "p": {
      "a": "Statisches Verfahren: Rentabilität = Ø-Gewinn / Ø eingesetztes Kapital. Schneller Grobvergleich von Alternativen, ignoriert aber den Zeitpunkt der Zahlungen.",
      "n": [
        [
          "Warum setzt die Rentabilitätsvergleichsrechnung das Kapital mit (AK + Restwert) / 2 an?",
          "Bei linearer Abschreibung sinkt die Kapitalbindung gleichmäßig von den Anschaffungskosten auf den Restwert; gebunden ist im Schnitt der Mittelwert."
        ],
        [
          "Wo liegen die Grenzen der Rentabilitätsvergleichsrechnung?",
          "Durchschnittsperiode, kein Zeitwert des Geldes; Alternativen mit unterschiedlichem Kapitaleinsatz oder Laufzeit nur bedingt vergleichbar."
        ],
        [
          "Welche Rentabilität hat eine Anlage für 200.000 € ohne Restwert bei 12.000 € Ø-Gewinn?",
          "12.000 / (200.000 / 2) = 12 %."
        ]
      ]
    }
  },
  {
    "id": "weighted-average-cost-of-capital",
    "t": "Weighted Average Cost of Capital",
    "c": "finanzierung",
    "r": ["Kapitalwertrechnung", "Unternehmensbewertung (DCF, Multiples)", "Leverage-Effekt", "Eigenkapitalrentabilität"],
    "d": "WACC = (Eigenkapitalanteil × Eigenkapitalkosten) + (Fremdkapitalanteil × Fremdkapitalkosten nach Steuern). Er repräsentiert die Mindestrendite, die eine Investition erwirtschaften muss, um Eigen- und Fremdkapitalgeber angemessen zu entlohnen, und wird häufig als Diskontierungssatz in der Kapitalwertmethode verwendet.",
    "x": "Finanziert sich ein Unternehmen zu 60 % mit Eigenkapital (Kostensatz 10 %) und zu 40 % mit Fremdkapital (Kostensatz 5 % nach Steuern), ergibt sich ein WACC von 0,6×10 % + 0,4×5 % = 8 % als Mindestrendite für neue Investitionen.",
    "n": [
      [
        "Warum werden die Fremdkapitalkosten nach Steuern angesetzt?",
        "Fremdkapitalzinsen mindern die steuerliche Bemessungsgrundlage (Tax Shield), sodass die effektiven Kosten nur Fremdkapitalzins × (1 − Steuersatz) betragen."
      ],
      [
        "Wie werden die Eigenkapitalkosten ermittelt?",
        "Meist über das CAPM: risikoloser Zins + Beta × Marktrisikoprämie. Die Gewichtung im WACC erfolgt idealerweise mit Marktwerten statt Buchwerten."
      ]
    ],
    "p": {
      "a": "Gewichtete Kapitalkosten: EK-Anteil × EK-Kosten + FK-Anteil × FK-Kosten nach Steuern. Mindestrendite für Investitionen, oft Diskontierungssatz im Kapitalwert.",
      "n": [
        [
          "Warum gehen beim WACC die Fremdkapitalkosten nach Steuern ein?",
          "Zinsen mindern die steuerliche Bemessungsgrundlage (Tax Shield): effektiv Fremdkapitalzins × (1 − Steuersatz)."
        ],
        [
          "Wie werden die Eigenkapitalkosten im WACC ermittelt?",
          "Meist über das CAPM: risikoloser Zins + Beta × Marktrisikoprämie."
        ],
        [
          "Mit welchen Werten gewichtet man Eigen- und Fremdkapital im WACC?",
          "Idealerweise mit Marktwerten statt Buchwerten."
        ]
      ]
    },
    "en": 1
  },
  {
    "id": "bezugsrecht",
    "t": "Bezugsrecht",
    "c": "finanzierung",
    "r": ["Eigenfinanzierung", "Kapitalgesellschaften"],
    "d": "Ein Recht, das bestehende Aktionäre bei einer Kapitalerhöhung durch Ausgabe neuer Aktien erhalten, um neue Aktien zu einem festgelegten Bezugspreis erwerben zu können. Es schützt vor einer Verwässerung des eigenen Stimm- und Gewinnanteils, da Altaktionäre so ihre prozentuale Beteiligung am Unternehmen aufrechterhalten können, und hat selbst einen wirtschaftlichen Wert, der gehandelt werden kann.",
    "x": "Eine AG mit Aktienkurs 50 € gibt im Bezugsverhältnis 4:1 neue Aktien zum Bezugspreis von 40 € aus. Der Mischkurs liegt bei (4 × 50 + 40) / 5 = 48 €, der rechnerische Wert des Bezugsrechts also bei 50 − 48 = 2 € – er gleicht genau den Kursrückgang je Altaktie aus.",
    "n": [
      [
        "Unter welchen Voraussetzungen kann das Bezugsrecht ausgeschlossen werden?",
        "Per Beschluss der Hauptversammlung mit mindestens Dreiviertelmehrheit des vertretenen Grundkapitals (§ 186 Abs. 3 AktG), laut Rechtsprechung zudem sachlich gerechtfertigt. Vereinfacht bei Barkapitalerhöhungen bis 20 % des Grundkapitals, wenn der Ausgabepreis den Börsenkurs nicht wesentlich unterschreitet."
      ],
      [
        "Was kann ein Aktionär tun, der keine neuen Aktien zeichnen will?",
        "Er kann seine Bezugsrechte während der Bezugsfrist an der Börse verkaufen und so den Kursverlust durch die Verwässerung ausgleichen. Lässt er sie ungenutzt, verfällt ihr Wert; Depotbanken verkaufen nicht ausgeübte Bezugsrechte daher in der Regel am letzten Handelstag."
      ]
    ],
    "p": {
      "a": "Recht der Altaktionäre, bei einer Kapitalerhöhung neue Aktien zum Bezugspreis zu erwerben. Schützt vor Verwässerung und ist selbst handelbar.",
      "n": [
        [
          "Wie berechnet man den rechnerischen Wert des Bezugsrechts?",
          "Alter Kurs minus Mischkurs; Mischkurs = (Bezugsverhältnis × alter Kurs + Bezugspreis) / (Bezugsverhältnis + 1).",
          [
            [
              "Welchen Wert hat das Bezugsrecht bei Kurs 50 €, Verhältnis 4:1, Bezugspreis 40 €?",
              "Mischkurs (4 × 50 + 40) / 5 = 48 €; Bezugsrecht 50 − 48 = 2 €, gleicht genau den Kursrückgang je Altaktie aus."
            ]
          ]
        ],
        [
          "Unter welchen Voraussetzungen kann das Bezugsrecht ausgeschlossen werden?",
          "HV-Beschluss mit mind. Dreiviertelmehrheit des vertretenen Grundkapitals (§ 186 Abs. 3 AktG) plus sachliche Rechtfertigung; vereinfacht bei Barkapitalerhöhung bis 20 %."
        ],
        [
          "Was tut ein Aktionär, der keine neuen Aktien zeichnen will, mit seinem Bezugsrecht?",
          "Er verkauft es während der Bezugsfrist an der Börse und gleicht so den Verwässerungsverlust aus; ungenutzt verfällt der Wert."
        ]
      ]
    }
  },
  {
    "id": "leasing-vs-kreditkauf",
    "t": "Leasing vs. Kreditkauf",
    "c": "finanzierung",
    "f": 2,
    "d": "Beim Kreditkauf wird das Unternehmen Eigentümer, bilanziert das Gut, schreibt es ab und zahlt Zinsen; die Bilanz verlängert sich, die EK-Quote sinkt. Beim Leasing bleibt das Gut meist Eigentum des Leasinggebers (nach den steuerlichen Leasingerlassen, wenn die Grundmietzeit 40–90 % der Nutzungsdauer beträgt), die Raten sind sofort Betriebsausgabe. Vorteile Leasing: liquiditäts- und bilanzschonend, planbare Raten, aktuelle Technik, Service möglich. Nachteile: insgesamt meist teurer, kein Eigentum, vertragliche Bindung. Operating-Leasing ist kurzfristig und kündbar, Finanzierungsleasing langfristig, das Investitionsrisiko trägt der Leasingnehmer. Achtung: Der Bilanzvorteil gilt nach HGB und Steuerrecht; nach IFRS 16 bilanziert der Leasingnehmer grundsätzlich ein Nutzungsrecht und eine Leasingverbindlichkeit.",
    "x": "Ein Start-up least seine Laptops: Es braucht kein Kapital vorab, hält die Bilanz schlank und tauscht die Geräte nach drei Jahren. Ein Mittelständler mit hoher Liquidität kauft eine langlebige Produktionsanlage per Kredit, weil das über die Nutzungsdauer günstiger ist.",
    "n": [
      [
        "Was sind Leasingerlasse?",
        "Steuerliche Regeln: Liegt die Grundmietzeit zwischen 40 % und 90 % der Nutzungsdauer, bilanziert in der Regel der Leasinggeber."
      ],
      [
        "Warum leasen Unternehmen trotz höherer Gesamtkosten?",
        "Liquidität bleibt erhalten, Bilanz bleibt schlank (EK-Quote), Kosten sind planbar, Technik bleibt aktuell."
      ],
      [
        "Gilt der Bilanzvorteil des Leasings auch nach IFRS?",
        "Nein. Nach IFRS 16 aktiviert der Leasingnehmer grundsätzlich ein Nutzungsrecht und passiviert die Leasingverbindlichkeit; ausgenommen sind nur kurzfristige Verträge und geringwertige Güter. Der Bilanzvorteil besteht also vor allem im HGB-Abschluss."
      ]
    ],
    "kp": [
      "Kreditkauf: Unternehmen wird Eigentümer, bilanziert und schreibt ab",
      "Kreditkauf: Bilanz verlängert sich, EK-Quote sinkt",
      "Leasing: Gut bleibt meist beim Leasinggeber, Raten = Betriebsausgabe",
      "Leasing ist liquiditätsschonend, aber insgesamt meist teurer",
      "Operating-Leasing kurzfristig, Finanzierungsleasing langfristig"
    ],
    "p": {
      "a": "Kreditkauf: Eigentum, Bilanzierung, Abschreibung, Zinsen; Bilanz verlängert sich. Leasing: Gut bleibt meist beim Leasinggeber, Raten sind sofort Betriebsausgabe.",
      "n": [
        [
          "Warum leasen Unternehmen trotz höherer Gesamtkosten?",
          "Liquidität bleibt erhalten, Bilanz bleibt schlank (EK-Quote), planbare Raten, aktuelle Technik, Service möglich."
        ],
        [
          "Was regeln die Leasingerlasse?",
          "Wer bilanziert: Liegt die Grundmietzeit zwischen 40 % und 90 % der Nutzungsdauer, bilanziert in der Regel der Leasinggeber."
        ],
        [
          "Was unterscheidet Operating-Leasing von Finanzierungsleasing?",
          "Operating: kurzfristig, kündbar. Finanzierungsleasing: langfristig, das Investitionsrisiko trägt der Leasingnehmer."
        ]
      ]
    },
    "r": [
      "Fremdfinanzierung",
      "Bilanzkennzahlen (EK-Quote, Anlagendeckung, Goldene Bilanzregel)",
      "Annuitätendarlehen"
    ]
  },
  {
    "id": "insolvenzgruende",
    "t": "Insolvenzgründe (Zahlungsunfähigkeit, Überschuldung)",
    "c": "finanzierung",
    "d": "Die Insolvenzordnung kennt drei Eröffnungsgründe. Zahlungsunfähigkeit (§ 17 InsO): Fällige Zahlungspflichten können nicht erfüllt werden; eine Liquiditätslücke von 10 % oder mehr, die nicht innerhalb von drei Wochen geschlossen werden kann, gilt nach der Rechtsprechung in der Regel als Zahlungsunfähigkeit. Drohende Zahlungsunfähigkeit (§ 18 InsO): Der Schuldner wird voraussichtlich nicht in der Lage sein, bestehende Zahlungspflichten bei Fälligkeit zu erfüllen (Prognosezeitraum in der Regel 24 Monate); deswegen kann nur der Schuldner selbst einen Antrag stellen. Überschuldung (§ 19 InsO, nur bei juristischen Personen und haftungsbeschränkten Gesellschaften): Das Vermögen deckt die Verbindlichkeiten nicht mehr, und die Fortführung ist in den nächsten 12 Monaten nicht überwiegend wahrscheinlich. Bei Zahlungsunfähigkeit oder Überschuldung muss die Geschäftsführung einer GmbH oder AG ohne schuldhaftes Zögern, spätestens nach drei bzw. sechs Wochen, Insolvenz beantragen (§ 15a InsO); sonst drohen persönliche Haftung und Strafbarkeit.",
    "k": "Insolvenzgründe sind Zahlungsunfähigkeit, drohende Zahlungsunfähigkeit (nur Eigenantrag) und – bei juristischen Personen und haftungsbeschränkten Gesellschaften – Überschuldung; bei Zahlungsunfähigkeit und Überschuldung besteht für deren Geschäftsleitung eine Antragspflicht.",
    "x": "Ein Onlinehändler hat 400.000 € fällige Rechnungen, aber nur 300.000 € verfügbar und kann die Lücke von 25 % auch nicht innerhalb von drei Wochen schließen. Er ist zahlungsunfähig; die Geschäftsführung der GmbH muss unverzüglich, spätestens nach drei Wochen, Insolvenz anmelden.",
    "n": [
      [
        "Warum ist Liquidität wichtiger als Gewinn?",
        "Ein Unternehmen kann Gewinne ausweisen und trotzdem insolvent werden, wenn das Geld fehlt, um fällige Rechnungen zu bezahlen."
      ],
      [
        "Was ist ein Insolvenzplan?",
        "Ein vom gesetzlichen Ablauf abweichender Plan im Insolvenzverfahren, dem die Gläubiger zustimmen. Er wird meist zur Sanierung genutzt, um das Unternehmen zu erhalten, kann aber auch eine Liquidation regeln (§ 217 InsO)."
      ]
    ],
    "p": {
      "a": "Zahlungsunfähigkeit (§ 17 InsO), drohende Zahlungsunfähigkeit (§ 18, nur Eigenantrag) und bei haftungsbeschränkten Gesellschaften Überschuldung (§ 19 InsO).",
      "n": [
        [
          "Wann liegt nach der Rechtsprechung Zahlungsunfähigkeit vor?",
          "In der Regel bei einer Liquiditätslücke von 10 % oder mehr, die nicht innerhalb von drei Wochen geschlossen werden kann."
        ],
        [
          "Wann ist eine GmbH insolvenzrechtlich überschuldet?",
          "Das Vermögen deckt die Verbindlichkeiten nicht und die Fortführung in den nächsten 12 Monaten ist nicht überwiegend wahrscheinlich."
        ],
        [
          "Welche Antragspflicht hat die Geschäftsführung bei einem Insolvenzgrund?",
          "Bei Zahlungsunfähigkeit spätestens nach drei, bei Überschuldung nach sechs Wochen, jeweils ohne schuldhaftes Zögern (§ 15a InsO).",
          [
            [
              "Was droht der Geschäftsführung bei Insolvenzverschleppung?",
              "Persönliche Haftung und Strafbarkeit."
            ]
          ]
        ]
      ]
    },
    "r": [
      "Liquiditätsgrade (Liquiditätsrechnung)",
      "Cashflow",
      "Kapitalgesellschaften"
    ]
  },
  {
    "id": "unternehmensbewertung",
    "t": "Unternehmensbewertung (DCF, Multiples)",
    "c": "finanzierung",
    "d": "Die Unternehmensbewertung ermittelt den Wert eines Unternehmens, z. B. für Kauf, Verkauf, Börsengang oder Nachfolge. Discounted-Cashflow-Verfahren (DCF): Die erwarteten freien Cashflows werden mit den Kapitalkosten (meist dem gewichteten Kapitalkostensatz WACC) auf heute abgezinst; hinzu kommt ein Endwert (Terminal Value) für die Zeit nach dem Planungszeitraum. Ergebnis ist der Gesamtunternehmenswert (Enterprise Value); abzüglich der Nettofinanzschulden ergibt sich der Wert des Eigenkapitals (Equity Value). Multiplikatorverfahren: Der Wert wird aus Kennzahlen vergleichbarer Unternehmen abgeleitet, z. B. EV/EBITDA, EV/Umsatz oder Kurs-Gewinn-Verhältnis – schnell und marktnah, aber abhängig von der Vergleichbarkeit. Weitere Verfahren sind der Substanzwert und das Ertragswertverfahren (in Deutschland nach IDW S 1).",
    "k": "Unternehmenswert = Barwert der künftigen Cashflows (DCF mit WACC) oder Ableitung aus Vergleichsunternehmen (Multiples wie EV/EBITDA); Enterprise Value minus Nettoschulden ergibt den Eigenkapitalwert.",
    "x": "Ein Onlinehändler erzielt 5 Mio. € EBITDA; vergleichbare börsennotierte Händler werden mit dem 8-Fachen des EBITDA bewertet. Der Enterprise Value liegt damit grob bei 40 Mio. €; abzüglich 10 Mio. € Nettofinanzschulden bleiben rund 30 Mio. € Eigenkapitalwert.",
    "n": [
      [
        "Warum ist der Terminal Value so wichtig?",
        "Er macht oft den größten Teil des DCF-Werts aus; kleine Änderungen bei Wachstumsrate oder WACC verändern den Wert stark."
      ],
      [
        "Was ist der Unterschied zwischen Enterprise Value und Equity Value?",
        "Der Enterprise Value ist der Wert des operativen Geschäfts für alle Kapitalgeber, der Equity Value nur der Anteil der Eigentümer nach Abzug der Nettoschulden."
      ]
    ],
    "p": {
      "a": "DCF: freie Cashflows plus Terminal Value mit dem WACC abzinsen. Multiples: Ableitung aus Vergleichsunternehmen, z. B. EV/EBITDA. EV − Nettoschulden = Equity Value.",
      "n": [
        [
          "Was ist der Unterschied zwischen Enterprise Value und Equity Value?",
          "Enterprise Value: Wert des operativen Geschäfts für alle Kapitalgeber. Equity Value: Anteil der Eigentümer nach Abzug der Nettoschulden."
        ],
        [
          "Warum ist der Terminal Value in der DCF-Bewertung so wichtig?",
          "Er macht oft den größten Teil des Werts aus; kleine Änderungen bei Wachstumsrate oder WACC verändern das Ergebnis stark."
        ],
        [
          "Welche Vor- und Nachteile haben Multiplikatorverfahren in der Unternehmensbewertung?",
          "Schnell und marktnah, aber abhängig davon, wie vergleichbar die Referenzunternehmen sind.",
          [
            [
              "Wert per Multiple: 5 Mio. € EBITDA, Faktor 8, 10 Mio. € Nettofinanzschulden?",
              "EV ≈ 8 × 5 = 40 Mio. €; minus 10 Mio. € Nettofinanzschulden ergibt rund 30 Mio. € Eigenkapitalwert."
            ]
          ]
        ]
      ]
    },
    "r": [
      "Kapitalwertrechnung",
      "Cashflow",
      "Leverage-Effekt"
    ]
  },
  {
    "id": "innen-und-aussenfinanzierung",
    "t": "Innen- und Außenfinanzierung",
    "c": "finanzierung",
    "f": 1,
    "d": "Die Einteilung der Finanzierung nach der Herkunft des Kapitals. Außenfinanzierung: Kapital fließt von außen zu – als Beteiligungsfinanzierung (Einlagen der Eigentümer), Kreditfinanzierung (Fremdkapital von Gläubigern) oder Subventionen. Innenfinanzierung: Die Mittel stammen aus dem Umsatzprozess – Selbstfinanzierung aus einbehaltenen Gewinnen, Finanzierung aus Abschreibungsgegenwerten und aus Rückstellungen (z. B. Pensionsrückstellungen) sowie durch Vermögensumschichtung (z. B. Verkauf nicht betriebsnotwendiger Anlagen, Factoring). Quer dazu steht die Einteilung nach der Rechtsstellung der Kapitalgeber: Eigen- oder Fremdfinanzierung.",
    "k": "Außenfinanzierung holt Kapital von Eigentümern, Gläubigern oder dem Staat; Innenfinanzierung schöpft es aus den Umsatzerlösen (einbehaltene Gewinne, Abschreibungs- und Rückstellungsgegenwerte).",
    "x": "Ein Onlinehändler behält von 400.000 € Jahresgewinn 150.000 € ein (Selbstfinanzierung) und reinvestiert die über die Preise verdienten Abschreibungen auf seine Lagertechnik (Finanzierung aus Abschreibungen). Für ein neues Lager nimmt er zusätzlich einen Bankkredit auf (Außen- und Fremdfinanzierung).",
    "tip": "Mit der Vier-Felder-Matrix antworten: Herkunft (innen/außen) × Rechtsstellung (Eigen-/Fremdkapital). Selbstfinanzierung = innen und eigen, Bankkredit = außen und fremd, Rückstellungen = innen und fremd.",
    "n": [
      [
        "Was ist der Lohmann-Ruchti-Effekt (Kapazitätserweiterungseffekt)?",
        "Werden die über die Preise verdienten Abschreibungen sofort in gleichartige Anlagen reinvestiert, wächst die Zahl der Anlagen und damit die Periodenkapazität, ohne dass neues Kapital zugeführt wird. Voraussetzung ist, dass die Abschreibungen tatsächlich über die Umsatzerlöse verdient werden."
      ],
      [
        "Warum zählt die Finanzierung aus Rückstellungen zur Innenfinanzierung?",
        "Rückstellungen mindern als Aufwand den ausgewiesenen Gewinn und damit Steuern und Ausschüttungen, führen aber erst später zu Auszahlungen. Bis dahin bleiben die Mittel im Unternehmen – besonders lange bei Pensionsrückstellungen. Bilanziell sind sie Fremdkapital, also Innen- und Fremdfinanzierung zugleich."
      ],
      [
        "Was unterscheidet offene und stille Selbstfinanzierung?",
        "Bei der offenen Selbstfinanzierung wird der Gewinn ausgewiesen und in die Gewinnrücklagen eingestellt. Bei der stillen Selbstfinanzierung entstehen durch Bewertungsspielräume (z. B. Unterbewertung von Aktiva) stille Reserven; der ausgewiesene Gewinn sinkt, Steuern werden aufgeschoben."
      ]
    ],
    "kp": [
      "Einteilung nach der Herkunft des Kapitals",
      "Außen: Beteiligung, Kredit, Subventionen",
      "Innen: Selbstfinanzierung aus einbehaltenen Gewinnen",
      "Innen: Gegenwerte aus Abschreibungen und Rückstellungen",
      "Quer dazu: Eigen- vs. Fremdfinanzierung nach Rechtsstellung"
    ],
    "p": {
      "a": "Einteilung nach Herkunft: Außenfinanzierung über Eigentümer, Gläubiger oder Staat; Innenfinanzierung aus dem Umsatzprozess – einbehaltene Gewinne, Abschreibungs- und Rückstellungsgegenwerte.",
      "n": [
        [
          "Was ist der Lohmann-Ruchti-Effekt bei der Innenfinanzierung?",
          "Reinvestierte Abschreibungsgegenwerte erhöhen die Zahl der Anlagen und damit die Kapazität, ohne dass neues Kapital zugeführt wird.",
          [
            [
              "Welche Voraussetzung hat der Lohmann-Ruchti-Effekt?",
              "Die Abschreibungen müssen über die Umsatzerlöse tatsächlich verdient und sofort in gleichartige Anlagen reinvestiert werden."
            ]
          ]
        ],
        [
          "Warum ist Finanzierung aus Rückstellungen Innen- und Fremdfinanzierung zugleich?",
          "Rückstellungen mindern als Aufwand den Gewinn, führen aber erst später zu Auszahlungen; bilanziell sind sie Fremdkapital."
        ],
        [
          "Wie ordnet man Selbstfinanzierung und Bankkredit in die Finanzierungsmatrix ein?",
          "Selbstfinanzierung: innen und eigen. Bankkredit: außen und fremd. Rückstellungen: innen und fremd."
        ]
      ]
    },
    "r": [
      "Eigenfinanzierung",
      "Fremdfinanzierung",
      "Abschreibung",
      "Rücklagen vs. Rückstellungen",
      "Factoring",
      "Cashflow"
    ]
  }
]);
