/* Kategorie „logistik“ – 16 Karten. Format: siehe _init.js und docs/INHALTE.md */
TERMS.push(...[
  {
    "id": "abc-analyse",
    "t": "ABC-Analyse",
    "c": "logistik",
    "r": ["Optimale Bestellmenge", "Sortimentspolitik (Breite & Tiefe)", "Lagersysteme & Lagerorganisation", "Category Management"],
    "d": "Sie klassifiziert Objekte wie Produkte oder Kunden nach ihrem wertmäßigen Beitrag in die Kategorien A (wenige, hoher Wertanteil), B und C (viele, geringer Wertanteil), meist nach dem Pareto-Prinzip (ca. 80/20). Im Handel dient sie dazu, Lagerhaltung, Kontrollintensität oder Sortimentsentscheidungen auf die wichtigsten Artikel zu konzentrieren, oft kombiniert mit einer XYZ-Analyse nach Vorhersagegenauigkeit.",
    "x": "In einem Lager machen oft nur 20 % der Artikel (A-Güter) rund 80 % des Umsatzwerts aus und werden entsprechend engmaschig disponiert, während zahlreiche C-Güter mit geringem Wertbeitrag pauschaler gesteuert werden.",
    "n": [
      [
        "Wie führt man eine ABC-Analyse praktisch durch?",
        "Die Artikel werden nach ihrem Verbrauchswert (Menge × Preis) absteigend sortiert, die kumulierten Wertanteile berechnet und anhand festgelegter Grenzen (z. B. 80 % und 95 %) den Klassen A, B und C zugeordnet."
      ],
      [
        "Wo liegt die Schwäche einer reinen ABC-Analyse?",
        "Sie betrachtet nur den Wertanteil, nicht Verbrauchsschwankungen, Marge oder Kritikalität; ein billiges C-Teil kann bei Fehlen die Produktion stoppen. Deshalb wird sie oft mit der XYZ-Analyse kombiniert."
      ]
    ],
    "p": {
      "a": "Einteilung von Artikeln oder Kunden nach Wertanteil: A wenige mit hohem, C viele mit geringem Anteil (Pareto, ca. 80/20). Ziel: Steuerungsaufwand auf A-Güter konzentrieren.",
      "n": [
        [
          "Wie führt man eine ABC-Analyse praktisch durch?",
          "Verbrauchswert (Menge × Preis) je Artikel, absteigend sortieren, kumulierte Anteile bilden, Klassen über Grenzen (z. B. 80 % und 95 %) zuordnen."
        ],
        [
          "Wo liegt die Schwäche einer reinen ABC-Analyse?",
          "Sie sieht nur den Wertanteil, nicht Schwankungen, Marge oder Kritikalität; ein billiges C-Teil kann bei Fehlen die Produktion stoppen.",
          [
            [
              "Womit kombiniert man die ABC-Analyse, um diese Schwäche auszugleichen?",
              "Mit der XYZ-Analyse, die Artikel nach Vorhersagegenauigkeit bzw. Verbrauchsschwankung einteilt."
            ]
          ]
        ],
        [
          "Wie unterscheidet sich die Steuerung von A- und C-Gütern nach der ABC-Analyse?",
          "A-Güter werden engmaschig disponiert und kontrolliert, C-Güter pauschal und mit geringem Aufwand gesteuert."
        ]
      ]
    }
  },
  {
    "id": "kommissionierung-arten-und-stufen-",
    "t": "Kommissionierung (Arten und Stufen)",
    "c": "logistik",
    "r": ["Lagersysteme & Lagerorganisation", "Letzte Meile", "Warenwirtschaftssystem"],
    "d": "Das Zusammenstellen von Waren gemäß Kundenaufträgen aus dem Lager. Bei der einstufigen Kommissionierung bearbeitet eine Person den Auftrag komplett, bei der mehrstufigen arbeiten mehrere Stationen nacheinander; moderne Verfahren wie Pick-by-Light, Pick-by-Voice oder Robotik sollen Fehlerquote und Durchlaufzeit reduzieren.",
    "x": "In einem Lager des Onlinehandels läuft bei einstufiger Kommissionierung ein Mitarbeiter mit einem Kundenauftrag durch das Lager und stellt ihn komplett zusammen. Bei der zweistufigen Variante werden zuerst die Artikel vieler Aufträge gesammelt entnommen und anschließend an einer Sortierstation auf die einzelnen Kundenaufträge verteilt; im Tiefkühlbereich des Lebensmittelgroßhandels bietet sich Pick-by-Voice an, weil die Hände frei bleiben.",
    "n": [
      [
        "Was unterscheidet auftragsorientierte von artikelorientierter Kommissionierung?",
        "Auftragsorientiert wird ein Auftrag nach dem anderen abgearbeitet. Artikelorientiert werden gleiche Artikel mehrerer Aufträge gesammelt entnommen (Batch) und erst danach auf die Aufträge verteilt, was typischerweise zu einem zweistufigen Ablauf führt."
      ],
      [
        "Was bedeuten „Person zur Ware“ und „Ware zur Person“?",
        "Bei „Person zur Ware“ läuft der Kommissionierer zu festen Lagerplätzen. Bei „Ware zur Person“ bringt ein automatisiertes Lager die Behälter zum Kommissionierplatz, wodurch Wegezeiten, meist der größte Zeitanteil, stark sinken."
      ]
    ],
    "p": {
      "a": "Zusammenstellen von Waren nach Kundenaufträgen. Einstufig: ein Mitarbeiter je Auftrag; mehrstufig: erst sammeln, dann auf Aufträge verteilen.",
      "n": [
        [
          "Was unterscheidet auftrags- und artikelorientierte Kommissionierung?",
          "Auftragsorientiert: ein Auftrag nach dem anderen. Artikelorientiert: gleiche Artikel mehrerer Aufträge gesammelt (Batch) entnehmen, dann verteilen; meist zweistufig."
        ],
        [
          "Was bedeuten „Person zur Ware“ und „Ware zur Person“ in der Kommissionierung?",
          "Person zur Ware: Kommissionierer läuft zu festen Plätzen. Ware zur Person: automatisiertes Lager bringt Behälter zum Platz.",
          [
            [
              "Warum ist „Ware zur Person“ meist effizienter?",
              "Wegezeiten sind meist der größte Zeitanteil der Kommissionierung und sinken dabei stark."
            ]
          ]
        ],
        [
          "Welche technischen Verfahren unterstützen die Kommissionierung?",
          "Pick-by-Light, Pick-by-Voice, Robotik; Ziel: geringere Fehlerquote und Durchlaufzeit."
        ]
      ]
    }
  },
  {
    "id": "letzte-meile",
    "t": "Letzte Meile",
    "c": "logistik",
    "r": ["Kommissionierung (Arten und Stufen)", "Retourenmanagement", "Omnichannel / Unified Commerce", "Skalen-, Verbund- und Dichtevorteile"],
    "d": "Der letzte Abschnitt der Lieferkette vom letzten Umschlagspunkt bis zum Endkunden, der besonders kosten- und zeitintensiv ist, da viele einzelne Stopps mit geringem Volumen angefahren werden müssen. Lösungsansätze sind u. a. Paketstationen, Mikro-Hubs in Innenstädten oder gebündelte Lieferungen.",
    "x": "Ein Paketdienst liefert den Großteil der Strecke gebündelt per Lkw zum Verteilzentrum, doch die letzten Kilometer zu jeder Haustür verursachen unverhältnismäßig hohe Kosten – deshalb setzen viele Anbieter auf Paketstationen oder Lastenrad-Zustellung in Innenstädten.",
    "n": [
      [
        "Warum ist die letzte Meile so kostenintensiv?",
        "Viele Einzelstopps mit kleinen Sendungen, geringe Bündelung, gescheiterte Zustellversuche bei Abwesenheit sowie Retouren und Zeitfensterwünsche treiben den Personal- und Fahrzeugaufwand je Sendung."
      ],
      [
        "Welcher Zielkonflikt besteht auf der letzten Meile?",
        "Kunden erwarten schnelle, kostenlose und termingenaue Lieferung, während Anbieter Kosten und Emissionen senken wollen. Bündelung, z. B. über Paketstationen oder feste Liefertage, senkt Kosten, verringert aber Bequemlichkeit und Geschwindigkeit."
      ]
    ],
    "p": {
      "a": "Letzter Abschnitt vom letzten Umschlagspunkt zum Endkunden; besonders teuer, weil viele Einzelstopps mit kleinem Volumen. Ansätze: Paketstationen, Mikro-Hubs, Bündelung.",
      "n": [
        [
          "Warum ist die letzte Meile so kostenintensiv?",
          "Viele Einzelstopps, kleine Sendungen, wenig Bündelung, gescheiterte Zustellungen, Retouren und Zeitfensterwünsche treiben Personal- und Fahrzeugaufwand."
        ],
        [
          "Welcher Zielkonflikt besteht auf der letzten Meile?",
          "Kunden wollen schnell, kostenlos, termingenau; Anbieter wollen Kosten und Emissionen senken."
        ],
        [
          "Welche Lösungsansätze gibt es für die letzte Meile in Innenstädten?",
          "Mikro-Hubs, Lastenrad-Zustellung, Paketstationen und gebündelte Lieferungen."
        ]
      ]
    }
  },
  {
    "id": "make-or-buy",
    "t": "Make or Buy",
    "c": "logistik",
    "r": ["Outsourcing", "Sourcing-Konzepte", "Teilkostenrechnung", "Cloud Computing (IaaS, PaaS, SaaS)"],
    "d": "Die strategische Entscheidung, ob eine Leistung selbst erstellt (Make) oder von externen Anbietern zugekauft wird (Buy). Kriterien sind Kostenvergleich, strategische Bedeutung der Kompetenz fürs Kerngeschäft, Qualitäts- und Lieferrisiken sowie mögliche Abhängigkeiten vom Zulieferer.",
    "x": "Ein Hersteller prüft, ob er ein Gehäuseteil selbst fertigt (Fixkosten 20.000 € pro Jahr, variable Kosten 5 € je Stück) oder für 9 € je Stück zukauft. Die kritische Menge liegt bei 20.000 / (9 − 5) = 5.000 Stück: Darüber ist Make kostengünstiger, darunter Buy.",
    "n": [
      [
        "Welche Kosten sind bei der Make-or-Buy-Entscheidung kurzfristig relevant?",
        "Bei freien Kapazitäten nur die variablen Kosten der Eigenfertigung im Vergleich zum Fremdbezugspreis, da die Fixkosten ohnehin anfallen. Langfristig sind die vollen Kosten einschließlich Fixkosten zu vergleichen."
      ],
      [
        "Wann ist Eigenfertigung trotz höherer Kosten sinnvoll?",
        "Wenn die Leistung zur Kernkompetenz gehört, Know-how geschützt werden muss oder die Qualität kritisch ist. Nach der Transaktionskostentheorie spricht eine hohe Spezifität der Leistung für Eigenerstellung, weil Fremdbezug Abhängigkeit und Kontrollaufwand erzeugt."
      ]
    ],
    "p": {
      "a": "Entscheidung, ob eine Leistung selbst erstellt oder zugekauft wird. Kriterien: Kosten, strategische Bedeutung, Qualitäts- und Lieferrisiken, Abhängigkeit.",
      "n": [
        [
          "Welche Kosten sind bei Make or Buy kurzfristig relevant?",
          "Bei freien Kapazitäten nur variable Kosten der Eigenfertigung gegen den Fremdbezugspreis; langfristig Vollkosten inkl. Fixkosten."
        ],
        [
          "Wie berechnet man die kritische Menge bei Make or Buy?",
          "Fixkosten / (Fremdbezugspreis − variable Stückkosten); darüber Make, darunter Buy.",
          [
            [
              "Welche kritische Menge ergibt sich bei 20.000 € Fixkosten, 5 € variabel und 9 € Zukauf?",
              "20.000 / (9 − 5) = 5.000 Stück."
            ]
          ]
        ],
        [
          "Wann ist Eigenfertigung trotz höherer Kosten sinnvoll?",
          "Bei Kernkompetenz, schützenswertem Know-how oder kritischer Qualität.",
          [
            [
              "Was sagt die Transaktionskostentheorie zu Make or Buy?",
              "Hohe Spezifität spricht für Eigenerstellung, da Fremdbezug Abhängigkeit und Kontrollaufwand erzeugt."
            ]
          ]
        ]
      ]
    },
    "en": 1
  },
  {
    "id": "methoden-zur-bedarfsermittlung",
    "t": "Methoden zur Bedarfsermittlung",
    "c": "logistik",
    "r": ["Optimale Bestellmenge", "Predictive Analytics", "Bullwhip-Effekt (Peitscheneffekt)"],
    "d": "Deterministische Verfahren errechnen den Bedarf exakt aus Stücklisten und Kundenaufträgen (v. a. bei kundenindividueller Fertigung), stochastische Verfahren schätzen ihn statistisch aus Vergangenheitsdaten, und heuristische Verfahren beruhen auf Erfahrungswerten, wenn belastbare Daten fehlen.",
    "x": "Ein Küchenhersteller ermittelt den Bedarf an Fronten und Arbeitsplatten für eine bestellte Einbauküche deterministisch aus der Stückliste, den Bedarf an Schrauben und Verbrauchsmaterial stochastisch über einen gleitenden Durchschnitt der Vormonate. Für eine neue Produktlinie ohne Absatzhistorie schätzt er den Bedarf heuristisch, etwa per Analogie zu einem ähnlichen Produkt.",
    "n": [
      [
        "Wie ergibt sich der Nettobedarf aus dem Bruttobedarf?",
        "Vom Bruttobedarf werden verfügbare Lagerbestände und offene Bestellungen abgezogen, Reservierungen und Sicherheitsbestand werden hinzugerechnet. Nur der verbleibende Nettobedarf muss beschafft oder produziert werden."
      ],
      [
        "Welche stochastischen Prognoseverfahren gibt es?",
        "Typisch sind gleitender und gewogener Durchschnitt, exponentielle Glättung und Regressionsanalyse; zunehmend werden auch Machine-Learning-Modelle eingesetzt. Sie setzen eine ausreichende und halbwegs stabile Datenhistorie voraus."
      ]
    ],
    "p": {
      "a": "Deterministisch: exakt aus Stücklisten und Aufträgen. Stochastisch: statistisch aus Vergangenheitsdaten. Heuristisch: Schätzung aus Erfahrung, wenn Daten fehlen.",
      "n": [
        [
          "Wie ergibt sich bei der Bedarfsermittlung der Nettobedarf aus dem Bruttobedarf?",
          "Bruttobedarf − Lagerbestand − offene Bestellungen + Reservierungen + Sicherheitsbestand."
        ],
        [
          "Welche stochastischen Verfahren der Bedarfsermittlung gibt es?",
          "Gleitender und gewogener Durchschnitt, exponentielle Glättung, Regression, zunehmend Machine Learning.",
          [
            [
              "Was setzen stochastische Bedarfsprognosen voraus?",
              "Eine ausreichende und halbwegs stabile Datenhistorie."
            ]
          ]
        ],
        [
          "Wann nutzt man welches Verfahren der Bedarfsermittlung?",
          "Deterministisch bei kundenindividueller Fertigung, stochastisch bei Verbrauchsmaterial, heuristisch bei neuen Produkten ohne Historie."
        ]
      ]
    }
  },
  {
    "id": "optimale-bestellmenge",
    "t": "Optimale Bestellmenge",
    "c": "logistik",
    "r": ["ABC-Analyse", "Servicegrad", "Umschlagshäufigkeit", "Kalkulatorische Zinsen"],
    "d": "Die Bestellmenge, bei der die Summe aus Bestell- und Lagerkosten minimal ist, klassisch über die Andler-Formel: optimale Bestellmenge = Wurzel aus (2 × Jahresbedarf × Bestellkosten je Bestellung / Lagerkosten je Stück und Jahr); die Lagerkosten je Stück ergeben sich meist als Einstandspreis × Lager- und Zinskostensatz. Sie dient als Ausgangspunkt für die Beschaffungsplanung, auch wenn reale Nebenbedingungen wie Mindestbestellmengen oft Anpassungen erfordern.",
    "x": "Bei einem Jahresbedarf von 4.000 Stück, Bestellkosten von 50 € je Bestellung und Lagerkosten von 2 € je Stück und Jahr ergibt die Andler-Formel √(2 × 4.000 × 50 / 2) = √200.000 ≈ 447 Stück je Bestellung, also rund neun Bestellungen pro Jahr.",
    "n": [
      [
        "Welche Annahmen liegen der Andler-Formel zugrunde?",
        "Bekannter und konstanter Bedarf, konstante Preise ohne Mengenrabatte, konstante Bestell- und Lagerkostensätze, keine Fehlmengen, sofortige Lieferung sowie unbegrenzte Lager- und Finanzkapazität."
      ],
      [
        "Wie lässt sich der Zielkonflikt grafisch darstellen?",
        "Die Bestellkosten pro Jahr sinken mit steigender Bestellmenge, die Lagerkosten steigen linear. Die Gesamtkosten haben ihr Minimum bei der optimalen Bestellmenge, wo im Andler-Modell Bestell- und Lagerkosten gleich hoch sind."
      ]
    ],
    "p": {
      "a": "Bestellmenge mit minimaler Summe aus Bestell- und Lagerkosten; Andler-Formel: √(2 × Jahresbedarf × Bestellkosten / Lagerkostensatz).",
      "n": [
        [
          "Welche Annahmen liegen der Andler-Formel zugrunde?",
          "Konstanter, bekannter Bedarf; konstante Preise ohne Rabatte; konstante Kostensätze; keine Fehlmengen; sofortige Lieferung; unbegrenzte Kapazität."
        ],
        [
          "Wie stellt man den Zielkonflikt der optimalen Bestellmenge grafisch dar?",
          "Bestellkosten sinken mit steigender Menge, Lagerkosten steigen linear; das Gesamtkostenminimum ist die optimale Bestellmenge.",
          [
            [
              "Was gilt im Andler-Modell im Optimum für Bestell- und Lagerkosten?",
              "Beide sind gleich hoch."
            ]
          ]
        ],
        [
          "Optimale Bestellmenge bei 4.000 Stück Bedarf, 50 € Bestell-, 2 € Lagerkosten?",
          "√(2 × 4.000 × 50 / 2) = √200.000 ≈ 447 Stück, rund neun Bestellungen pro Jahr."
        ]
      ]
    }
  },
  {
    "id": "outsourcing",
    "t": "Outsourcing",
    "c": "logistik",
    "r": ["Make or Buy", "Personalleasing", "Cloud Computing (IaaS, PaaS, SaaS)"],
    "d": "Die Auslagerung von Unternehmensfunktionen oder -prozessen an externe Dienstleister, z. B. IT, Buchhaltung oder Kundenservice, um sich auf Kernkompetenzen zu konzentrieren oder Kosten zu senken. Risiken sind Abhängigkeit vom Dienstleister, Qualitätsverlust und der Abfluss von internem Know-how.",
    "x": "Ein mittelständischer Onlinehändler übergibt Lagerhaltung, Kommissionierung und Versand an einen Fulfillment-Dienstleister und konzentriert sich selbst auf Sortiment und Marketing. Eine Bank lagert den Betrieb ihrer IT-Infrastruktur an einen Cloud-Anbieter aus.",
    "n": [
      [
        "Wie grenzt man Outsourcing von Offshoring ab?",
        "Outsourcing bedeutet Fremdvergabe an ein anderes Unternehmen, unabhängig vom Standort. Offshoring bedeutet Verlagerung ins Ausland, die auch innerhalb des eigenen Konzerns erfolgen kann; Nearshoring ist die Verlagerung in nahegelegene Länder."
      ],
      [
        "Wie steuert ein Unternehmen die Risiken des Outsourcings?",
        "Über Service Level Agreements mit messbaren Kennzahlen, Vertragsstrafen, Audit- und Exit-Klauseln sowie eine interne Steuerungseinheit, die Know-how behält. Banken müssen zusätzlich aufsichtsrechtliche Vorgaben erfüllen, etwa die MaRisk-Regeln zu Auslagerungen und DORA für IKT-Dienstleister."
      ]
    ],
    "p": {
      "a": "Auslagerung von Funktionen an externe Dienstleister (z. B. IT, Fulfillment), um sich auf Kernkompetenzen zu konzentrieren oder Kosten zu senken.",
      "n": [
        [
          "Wie grenzt man Outsourcing von Offshoring ab?",
          "Outsourcing: Fremdvergabe an ein anderes Unternehmen, standortunabhängig. Offshoring: Verlagerung ins Ausland, auch konzernintern; Nearshoring: in nahe Länder."
        ],
        [
          "Welche Risiken hat Outsourcing?",
          "Abhängigkeit vom Dienstleister, Qualitätsverlust, Abfluss von internem Know-how."
        ],
        [
          "Wie steuert ein Unternehmen die Risiken des Outsourcings?",
          "SLAs mit messbaren Kennzahlen, Vertragsstrafen, Audit- und Exit-Klauseln, interne Steuerungseinheit mit Know-how.",
          [
            [
              "Welche Zusatzvorgaben gelten für Banken beim Outsourcing?",
              "Aufsichtsrecht: MaRisk-Regeln zu Auslagerungen und DORA für IKT-Dienstleister."
            ]
          ]
        ]
      ]
    },
    "en": 1
  },
  {
    "id": "servicegrad",
    "t": "Servicegrad",
    "c": "logistik",
    "r": ["Optimale Bestellmenge", "Supply Chain Management (Just-in-time, Cross-Docking)", "Kundenzufriedenheit"],
    "d": "Eine Kennzahl, die angibt, mit welcher Wahrscheinlichkeit oder in welchem Umfang Kundenaufträge direkt aus dem verfügbaren Bestand erfüllt werden können. Ein hoher Servicegrad erhöht die Kundenzufriedenheit, verursacht aber steigende Lagerkosten; das optimale Niveau ergibt sich aus einer Abwägung zwischen Fehlmengenkosten und Lagerkosten.",
    "x": "Ein Onlinehändler legt für Bestseller einen Servicegrad von 98 % fest (fast nie „nicht vorrätig“), toleriert bei Nischenartikeln aber auch mal 90 %, um nicht unnötig viel Kapital in selten nachgefragten Beständen zu binden.",
    "n": [
      [
        "Was unterscheidet α- und β-Servicegrad?",
        "Der α-Servicegrad ist ereignisorientiert und gibt die Wahrscheinlichkeit an, dass in einer Periode kein Fehlbestand auftritt. Der β-Servicegrad ist mengenorientiert und misst den Anteil der Nachfragemenge, der sofort aus dem Lager geliefert werden kann."
      ],
      [
        "Warum steigen die Lagerkosten bei hohem Servicegrad überproportional?",
        "Um auch seltene Nachfragespitzen abzudecken, ist ein stark wachsender Sicherheitsbestand nötig; bei normalverteilter Nachfrage steigt der Sicherheitsfaktor gegen 100 % immer steiler an. Die letzten Prozentpunkte Servicegrad sind daher besonders teuer."
      ]
    ],
    "p": {
      "a": "Anteil bzw. Wahrscheinlichkeit, mit der Aufträge direkt aus dem Bestand erfüllt werden. Höher heißt zufriedenere Kunden, aber höhere Lagerkosten.",
      "n": [
        [
          "Was unterscheidet α- und β-Servicegrad?",
          "α: ereignisorientiert, Wahrscheinlichkeit ohne Fehlbestand in einer Periode. β: mengenorientiert, Anteil der sofort lieferbaren Nachfragemenge."
        ],
        [
          "Warum steigen die Lagerkosten bei hohem Servicegrad überproportional?",
          "Für seltene Nachfragespitzen ist ein stark wachsender Sicherheitsbestand nötig; die letzten Prozentpunkte sind besonders teuer.",
          [
            [
              "Warum wächst der Sicherheitsbestand gegen 100 % Servicegrad so stark?",
              "Bei normalverteilter Nachfrage steigt der Sicherheitsfaktor gegen 100 % immer steiler an."
            ]
          ]
        ],
        [
          "Wie legt ein Händler den optimalen Servicegrad fest?",
          "Abwägung Fehlmengen- gegen Lagerkosten; z. B. 98 % bei Bestsellern, 90 % bei Nischenartikeln."
        ]
      ]
    }
  },
  {
    "id": "sourcing-konzepte",
    "t": "Sourcing-Konzepte",
    "c": "logistik",
    "r": ["Make or Buy", "Supply Chain Management (Just-in-time, Cross-Docking)", "Lieferkettengesetz (LkSG) und EU-Lieferkettenrichtlinie (CSDDD)"],
    "d": "Single Sourcing (ein Lieferant) senkt Komplexität und stärkt Verhandlungsmacht, erhöht aber das Abhängigkeitsrisiko; Multiple Sourcing streut das Risiko. Global Sourcing nutzt weltweite Beschaffungsmärkte für Kostenvorteile, Local Sourcing setzt auf kurze Wege; Modular Sourcing bezieht komplette, vormontierte Baugruppen statt Einzelteile.",
    "x": "Ein Automobilzulieferer bezieht Standardschrauben von mehreren Lieferanten weltweit (Multiple/Global Sourcing), um Preisvorteile zu sichern, kauft eine komplette vormontierte Sitzbaugruppe aber bewusst als Modul von nur einem spezialisierten Partner (Modular Sourcing).",
    "n": [
      [
        "Was ist Dual Sourcing?",
        "Die Beschaffung eines Teils bei genau zwei Lieferanten als Kompromiss: Es erhält Wettbewerb und Ausfallsicherheit, ohne die Komplexität von Multiple Sourcing."
      ],
      [
        "Warum haben Unternehmen ihre Sourcing-Strategien in den letzten Jahren überprüft?",
        "Lieferengpässe während der Pandemie, etwa bei Halbleitern in der Autoindustrie, die Umwege um das Rote Meer seit Ende 2023 und die US-Zölle seit 2025 zeigten die Risiken von Global und Single Sourcing. Viele Unternehmen setzen seither stärker auf Dual Sourcing, Nearshoring und höhere Sicherheitsbestände, um resilienter zu werden."
      ]
    ],
    "p": {
      "a": "Single Sourcing: ein Lieferant, wenig Komplexität, hohe Abhängigkeit; Multiple Sourcing streut Risiko. Dazu Global vs. Local Sourcing und Modular Sourcing (Baugruppen).",
      "n": [
        [
          "Was ist Dual Sourcing?",
          "Beschaffung bei genau zwei Lieferanten: erhält Wettbewerb und Ausfallsicherheit ohne die Komplexität von Multiple Sourcing."
        ],
        [
          "Warum haben Unternehmen ihre Sourcing-Strategien zuletzt überprüft?",
          "Pandemie-Engpässe, etwa bei Halbleitern, zeigten die Risiken von Global und Single Sourcing."
        ],
        [
          "Was bedeutet Modular Sourcing?",
          "Bezug kompletter, vormontierter Baugruppen statt Einzelteilen, oft von einem spezialisierten Partner."
        ]
      ]
    }
  },
  {
    "id": "umschlagsh-ufigkeit",
    "t": "Umschlagshäufigkeit",
    "c": "logistik",
    "r": ["Optimale Bestellmenge", "Working Capital", "Handelskennzahlen (Flächenproduktivität, Rohertrag, Lagerdauer)", "ABC-Analyse"],
    "d": "Umschlagshäufigkeit = Wareneinsatz (bzw. Absatzmenge) einer Periode / durchschnittlicher Lagerbestand (zu Einstandspreisen). Eine hohe Umschlagshäufigkeit bedeutet, dass das Kapital nur kurz im Lager gebunden ist; das senkt Lager- und Kapitalbindungskosten. Sehr niedrige Werte deuten auf Überbestände oder Ladenhüter hin. Die durchschnittliche Lagerdauer ergibt sich als 360 Tage / Umschlagshäufigkeit.",
    "x": "Ein Modehändler hat einen Wareneinsatz von 1,2 Mio. € pro Jahr und einen durchschnittlichen Lagerbestand von 300.000 € zu Einstandspreisen. Die Umschlagshäufigkeit liegt bei 4, die Ware bleibt im Schnitt rund 90 Tage (360 / 4) im Lager.",
    "n": [
      [
        "Wie kann ein Händler die Umschlagshäufigkeit erhöhen?",
        "Durch Sortimentsbereinigung, Abverkauf von Ladenhütern, bessere Absatzprognosen, kleinere und häufigere Bestellungen oder Streckengeschäft, bei dem der Lieferant direkt an den Kunden liefert."
      ],
      [
        "Ist eine möglichst hohe Umschlagshäufigkeit immer gut?",
        "Nein, zu niedrige Bestände erhöhen Fehlmengen, senken den Servicegrad und treiben die Bestellkosten. Zudem ist nur ein Branchenvergleich aussagekräftig, da etwa Frischware deutlich schneller umschlägt als Möbel."
      ]
    ],
    "p": {
      "a": "Wareneinsatz / Ø-Lagerbestand zu Einstandspreisen. Hoch heißt kurze Kapitalbindung; Ø-Lagerdauer = 360 Tage / Umschlagshäufigkeit.",
      "n": [
        [
          "Wie kann ein Händler die Umschlagshäufigkeit erhöhen?",
          "Sortimentsbereinigung, Abverkauf von Ladenhütern, bessere Prognosen, kleinere und häufigere Bestellungen, Streckengeschäft."
        ],
        [
          "Ist eine möglichst hohe Umschlagshäufigkeit immer gut?",
          "Nein: Zu niedrige Bestände erhöhen Fehlmengen, senken den Servicegrad und treiben Bestellkosten."
        ],
        [
          "Wie lange liegt Ware bei 1,2 Mio. € Wareneinsatz und 300.000 € Ø-Bestand im Lager?",
          "Umschlagshäufigkeit 4, Lagerdauer rund 90 Tage (360 / 4)."
        ]
      ]
    }
  },
  {
    "id": "warenwirtschaftssystem",
    "t": "Warenwirtschaftssystem",
    "c": "logistik",
    "f": 1,
    "d": "Ein IT-System zur Erfassung, Steuerung und Kontrolle des Waren- und Materialflusses eines Unternehmens, von der Beschaffung über den Bestand bis zum Verkauf. Es verknüpft typischerweise Einkauf, Lager, Kasse/POS und oft Finanzbuchhaltung, sodass Bestände in Echtzeit über alle Kanäle sichtbar sind – zentrale Voraussetzung für Omnichannel-Management.",
    "n": [
      [
        "Was ist der Unterschied zum ERP-System?",
        "Ein WWS steuert den Warenfluss; ein ERP-System integriert zusätzlich Finanzen, Personal, Produktion usw. – das WWS ist oft ein Modul davon."
      ],
      [
        "Warum ist ein WWS für Omnichannel wichtig?",
        "Nur mit Echtzeit-Beständen über alle Kanäle kann man Click & Collect oder Versand aus der Filiale anbieten."
      ]
    ],
    "kp": [
      "IT-System steuert Warenfluss von Beschaffung bis Verkauf",
      "Verknüpft Einkauf, Lager, Kasse und oft Buchhaltung",
      "Bestände in Echtzeit über alle Kanäle sichtbar",
      "Voraussetzung für Omnichannel-Management"
    ],
    "p": {
      "a": "IT-System zur Steuerung des Warenflusses von Beschaffung über Bestand bis Verkauf; verknüpft Einkauf, Lager, Kasse und oft Buchhaltung mit Echtzeit-Beständen.",
      "n": [
        [
          "Was unterscheidet ein Warenwirtschaftssystem von einem ERP-System?",
          "WWS steuert den Warenfluss; ERP integriert zusätzlich Finanzen, Personal, Produktion. Das WWS ist oft ein Modul davon."
        ],
        [
          "Warum ist ein Warenwirtschaftssystem für Omnichannel wichtig?",
          "Nur mit Echtzeit-Beständen über alle Kanäle sind Click & Collect oder Versand aus der Filiale möglich."
        ],
        [
          "Wie löst ein Warenwirtschaftssystem automatisch Nachbestellungen aus?",
          "Jeder Verkauf wird sofort abgebucht; bei Erreichen des Meldebestands bestellt das System nach."
        ]
      ]
    },
    "r": [
      "Omnichannel / Unified Commerce",
      "Lagersysteme & Lagerorganisation",
      "Schnittstellenmanagement (Abteilungen)"
    ],
    "x": "Kauft ein Kunde in der Filiale die letzte Jacke in Größe M, bucht das Warenwirtschaftssystem den Bestand sofort ab. Der Onlineshop zeigt die Größe dann als ausverkauft, und bei Erreichen des Meldebestands wird automatisch nachbestellt."
  },
  {
    "id": "bullwhip-effekt-peitscheneffekt-",
    "t": "Bullwhip-Effekt (Peitscheneffekt)",
    "c": "logistik",
    "r": ["Supply Chain Management (Just-in-time, Cross-Docking)", "Push- und Pull-Prinzip (Logistik)", "Methoden zur Bedarfsermittlung", "Working Capital"],
    "d": "Ein Phänomen in Lieferketten, bei dem sich bereits kleine Schwankungen der Endkundennachfrage entlang der vorgelagerten Stufen (Handel, Großhandel, Hersteller, Zulieferer) zunehmend verstärken (bekannt aus dem „Beer Game“ des MIT). Ursachen sind u. a. verzögerte Informationsweitergabe, Sicherheitsbestände und Bestellmengenrundungen an jeder Stufe; das Ergebnis sind überproportionale Schwankungen bei Produktion und Lagerbeständen weiter oben in der Kette.",
    "x": "Steigt die Nachfrage im Einzelhandel nur leicht um 5 %, bestellt der Händler vorsichtshalber 15 % mehr beim Großhändler, dieser wiederum 30 % mehr beim Hersteller – die ursprünglich kleine Schwankung schaukelt sich die Lieferkette hinauf immer weiter auf.",
    "n": [
      [
        "Wie lässt sich der Bullwhip-Effekt reduzieren?",
        "Durch Teilen der Endkunden-Abverkaufsdaten entlang der Kette (z. B. CPFR), Vendor Managed Inventory, kürzere Lieferzeiten, kleinere Bestelllose und stabile Preise statt häufiger Aktionen."
      ],
      [
        "Welche Rolle spielen Preisaktionen beim Bullwhip-Effekt?",
        "Rabattaktionen lösen Vorratskäufe aus, sodass Bestellungen stärker schwanken als der tatsächliche Verbrauch. Eine Dauerniedrigpreisstrategie (Every Day Low Price) glättet die Bestellmuster."
      ]
    ],
    "p": {
      "a": "Kleine Schwankungen der Endkundennachfrage verstärken sich stromaufwärts in der Lieferkette, etwa durch verzögerte Information, Sicherheitsbestände und Losrundung.",
      "n": [
        [
          "Wie lässt sich der Bullwhip-Effekt reduzieren?",
          "Abverkaufsdaten teilen (z. B. CPFR), Vendor Managed Inventory, kürzere Lieferzeiten, kleinere Lose, stabile Preise."
        ],
        [
          "Welche Rolle spielen Preisaktionen beim Bullwhip-Effekt?",
          "Rabatte lösen Vorratskäufe aus, Bestellungen schwanken stärker als der Verbrauch; Every Day Low Price glättet die Muster."
        ],
        [
          "Welche Ursachen hat der Bullwhip-Effekt?",
          "Verzögerte Informationsweitergabe, Sicherheitsbestände und Bestellmengenrundungen auf jeder Stufe."
        ]
      ]
    }
  },
  {
    "id": "push-und-pull-prinzip-logistik-",
    "t": "Push- und Pull-Prinzip (Logistik)",
    "c": "logistik",
    "r": ["Bullwhip-Effekt (Peitscheneffekt)", "Kanban", "Push- und Pull-Faktoren (Marketing)"],
    "d": "Beim Push-Prinzip produziert und verteilt ein Unternehmen basierend auf Absatzprognosen, die Ware wird also in die Lieferkette „gedrückt“, bevor konkrete Kundenaufträge vorliegen. Beim Pull-Prinzip wird erst auf Basis eines tatsächlichen Kundenbedarfs produziert bzw. nachgeliefert, die Nachfrage „zieht“ die Ware durch die Lieferkette – Pull-Systeme reduzieren Lagerbestände, reagieren aber langsamer auf plötzliche Nachfragespitzen.",
    "x": "Ein Modehändler ordert Saisonware Monate im Voraus auf Basis von Absatzprognosen und verteilt sie auf die Filialen (Push). Ein Supermarkt löst Nachbestellungen dagegen automatisch aus den Kassendaten der tatsächlichen Verkäufe aus (Pull).",
    "n": [
      [
        "Was ist der Kundenentkopplungspunkt?",
        "Die Stelle in der Wertschöpfungskette, ab der auftragsbezogen gearbeitet wird: Davor wird nach Prognose produziert (Push), danach auf Kundenauftrag (Pull). Beim Postponement werden z. B. Module vorgefertigt und erst nach Bestellung endmontiert."
      ],
      [
        "Wie hängen Pull-Prinzip und Kanban zusammen?",
        "Kanban ist ein Pull-Steuerungsinstrument: Nachschub wird über Karten oder Signale erst ausgelöst, wenn Material verbraucht wurde. Voraussetzung sind eine relativ stabile Nachfrage und zuverlässige, kurze Wiederbeschaffungszeiten."
      ]
    ],
    "p": {
      "a": "Push: Produktion und Verteilung nach Prognose, vor konkretem Auftrag. Pull: erst der tatsächliche Bedarf löst Nachschub aus; weniger Bestand, aber träger bei Spitzen.",
      "n": [
        [
          "Was ist der Kundenentkopplungspunkt?",
          "Stelle in der Wertschöpfungskette, ab der auftragsbezogen gearbeitet wird: davor Push nach Prognose, danach Pull auf Kundenauftrag.",
          [
            [
              "Was ist Postponement im Zusammenhang mit dem Entkopplungspunkt?",
              "Module werden vorgefertigt, die Endmontage erfolgt erst nach Bestellung."
            ]
          ]
        ],
        [
          "Wie hängen Pull-Prinzip und Kanban zusammen?",
          "Kanban ist Pull-Steuerung: Nachschub wird per Karte oder Signal erst nach Verbrauch ausgelöst.",
          [
            [
              "Was setzt eine Kanban-Steuerung voraus?",
              "Relativ stabile Nachfrage und zuverlässige, kurze Wiederbeschaffungszeiten."
            ]
          ]
        ],
        [
          "Welche Beispiele gibt es im Handel für Push und Pull?",
          "Push: Modehändler ordert Saisonware Monate vorab. Pull: Supermarkt bestellt automatisch aus Kassendaten nach."
        ]
      ]
    }
  },
  {
    "id": "lagersysteme-lagerorganisation",
    "t": "Lagersysteme & Lagerorganisation",
    "c": "logistik",
    "f": 1,
    "d": "Lagerarten nach Bauform: Bodenlager/Blocklager (einfach, günstig, schlechter Zugriff), Fachbodenregal (Kleinteile, manuell), Palettenregal, Hochregallager (hohe Flächennutzung, oft automatisiert), automatisches Kleinteilelager (AKL). Platzvergabe: Festplatzsystem (jeder Artikel hat festen Platz, leicht zu finden, schlechte Raumnutzung) vs. chaotische Lagerhaltung (freier Platz, gesteuert über ein Lagerverwaltungssystem, optimale Raumnutzung). Organisation: zentrale vs. dezentrale Lager, Eigen- vs. Fremdlager (Kontraktlogistik). Steuerungsgrößen: Mindest-, Melde- und Höchstbestand, Sicherheitsbestand.",
    "x": "Große Onlinehändler lagern chaotisch: Ein Buch steht neben einer Handyhülle. Das Lagerverwaltungssystem kennt jeden Platz und berechnet den kürzesten Pickweg – das spart Fläche und Laufzeit.",
    "n": [
      [
        "Was ist der Vorteil der chaotischen Lagerhaltung?",
        "Bessere Raumnutzung und kürzere Wege; Voraussetzung ist ein Lagerverwaltungssystem."
      ],
      [
        "Was ist der Meldebestand?",
        "Der Bestand, bei dem nachbestellt werden muss: Tagesverbrauch × Wiederbeschaffungszeit + Sicherheitsbestand."
      ]
    ],
    "kp": [
      "Bauformen: Boden-, Regal-, Hochregal-, Kleinteilelager",
      "Festplatzsystem: fester Platz je Artikel, schlechte Raumnutzung",
      "Chaotische Lagerhaltung: freier Platz, optimale Raumnutzung",
      "Organisation: zentral/dezentral, Eigen-/Fremdlager",
      "Steuerung über Mindest-, Melde-, Höchst-, Sicherheitsbestand"
    ],
    "p": {
      "a": "Bauformen: Boden-, Fachboden-, Paletten-, Hochregallager, AKL. Platzvergabe: Festplatz oder chaotische Lagerhaltung; dazu zentral/dezentral, Eigen-/Fremdlager.",
      "n": [
        [
          "Was ist der Vorteil der chaotischen Lagerhaltung?",
          "Bessere Raumnutzung und kürzere Wege; Voraussetzung ist ein Lagerverwaltungssystem.",
          [
            [
              "Welchen Nachteil hat das Festplatzsystem gegenüber der chaotischen Lagerhaltung?",
              "Leicht zu finden, aber schlechte Raumnutzung, da Plätze auch leer reserviert bleiben."
            ]
          ]
        ],
        [
          "Was ist der Meldebestand im Lager?",
          "Bestand, bei dem nachbestellt wird: Tagesverbrauch × Wiederbeschaffungszeit + Sicherheitsbestand."
        ],
        [
          "Welche Bestandsgrößen steuern ein Lager?",
          "Mindest-, Melde-, Höchst- und Sicherheitsbestand."
        ]
      ]
    },
    "r": [
      "Warenwirtschaftssystem",
      "Kommissionierung (Arten und Stufen)",
      "ABC-Analyse",
      "Optimale Bestellmenge"
    ],
    "k": "Lager unterscheiden sich nach Bauform (Boden-, Regal-, Hochregal-, automatisches Kleinteilelager) und nach Platzvergabe (Festplatz oder chaotische Lagerhaltung)."
  },
  {
    "id": "retourenmanagement",
    "chk": "2026-12",
    "t": "Retourenmanagement",
    "c": "logistik",
    "d": "Retourenmanagement umfasst alle Maßnahmen, um Rücksendungen zu vermeiden und unvermeidbare Retouren schnell und kostengünstig abzuwickeln. Präventiv wirken genaue Produktbeschreibungen und Bilder, Größenberater, Kundenbewertungen, sorgfältige Verpackung und die Auswertung von Retourengründen. Die Abwicklung reicht von der Retourenanmeldung über Transport, Wareneingang und Prüfung bis zur Aufbereitung, Wiedereinlagerung und Gutschrift. Danach wird verwertet: als Neuware, als B-Ware oder im Outlet, über Restpostenhändler, durch Spende oder Recycling. Kennzahl ist die Retourenquote (zurückgesandte / versandte Artikel); Kosten entstehen durch Transport, Bearbeitung und den Wertverlust der Ware. Rechtlich hängt das Thema am Widerrufsrecht: Verbraucher können Fernabsatzkäufe meist innerhalb von 14 Tagen widerrufen; die Rücksendekosten darf der Händler dem Kunden auferlegen, wenn er vorher darüber informiert hat – viele verzichten aus Wettbewerbsgründen darauf, einige Modehändler haben inzwischen Retourengebühren eingeführt. Nach der EU-Ökodesign-Verordnung dürfen große Unternehmen unverkaufte Kleidung und Schuhe seit dem 19.07.2026 nicht mehr vernichten. Seit 19.06.2026 müssen Onlineshops zudem einen gut sichtbaren Widerrufsbutton anbieten (§ 356a BGB); kommentarloses Zurückschicken der Ware gilt dagegen nicht als Widerruf.",
    "k": "Retourenmanagement heißt zuerst Retouren vermeiden (Beschreibung, Größenberater, Gründe auswerten), dann Rücksendungen effizient prüfen, aufbereiten und wiederverwerten.",
    "x": "Ein Modehändler stellt fest, dass ein Sneaker-Modell vor allem mit dem Grund „zu klein“ zurückkommt. Er ergänzt im Shop den Hinweis „fällt eine halbe Nummer kleiner aus“ und einen Größenberater; die Retourenquote des Modells sinkt. Zurückgekommene Ware wird innerhalb von 48 Stunden geprüft und wieder verkaufsfähig eingelagert.",
    "w": "Die deutsche Obhutspflicht (§ 23 KrWG) und eine mögliche Ausweitung des Vernichtungsverbots der Ökodesign-Verordnung (EU) 2024/1781 auf weitere Produkte vor der Prüfung prüfen.",
    "n": [
      [
        "Warum sind Retouren im Onlinehandel so teuer?",
        "Neben Hin- und Rücktransport fallen Prüfung, Aufbereitung, Wiedereinlagerung und Gutschrift an; dazu kommt der Wertverlust, wenn Ware nicht mehr als Neuware verkauft werden kann oder die Saison vorbei ist."
      ],
      [
        "Ist eine Retourengebühr rechtlich zulässig?",
        "Ja, wenn der Händler Verbraucher vor Vertragsschluss darüber informiert, dass sie die Rücksendekosten tragen. Das Widerrufsrecht selbst darf aber nicht eingeschränkt werden."
      ]
    ],
    "p": {
      "a": "Alle Maßnahmen, um Retouren zu vermeiden und unvermeidbare Rücksendungen schnell und günstig zu prüfen, aufzubereiten und wiederzuverwerten.",
      "n": [
        [
          "Wie lassen sich Retouren im Onlinehandel vermeiden?",
          "Genaue Beschreibungen und Bilder, Größenberater, Bewertungen, gute Verpackung und systematische Auswertung der Retourengründe."
        ],
        [
          "Darf ein Onlinehändler Rücksendekosten im Retourenmanagement berechnen?",
          "Ja, wenn er Verbraucher vor Vertragsschluss informiert hat; das Widerrufsrecht selbst bleibt unberührt."
        ],
        [
          "Was kostet eine Retoure den Händler?",
          "Transport, Prüfung, Aufbereitung, Wiedereinlagerung und Gutschrift – plus Wertverlust, wenn die Ware nicht mehr als Neuware verkaufbar ist."
        ]
      ]
    },
    "r": [
      "Widerrufsrecht",
      "Fernabsatzvertrag",
      "Letzte Meile",
      "Circular Economy",
      "E-Commerce-KPIs und Geschäftsmodelle"
    ]
  },
  {
    "id": "supply-chain-management",
    "t": "Supply Chain Management (Just-in-time, Cross-Docking)",
    "c": "logistik",
    "d": "Supply Chain Management (SCM) ist die unternehmensübergreifende Planung und Steuerung der Waren-, Informations- und Geldflüsse vom Rohstofflieferanten bis zum Endkunden. Ziel ist, die gesamte Kette statt nur das eigene Unternehmen zu optimieren: niedrige Bestände und Kosten bei hoher Lieferfähigkeit (Servicegrad) und kurzen Durchlaufzeiten. Werkzeuge sind geteilte Absatz- und Bestandsdaten, gemeinsame Planung mit Lieferanten und vom Lieferanten gesteuerte Bestände (Vendor Managed Inventory) – das dämpft auch den Bullwhip-Effekt. Just-in-time liefert Material genau dann, wenn es gebraucht wird; das senkt Lager- und Kapitalbindungskosten, macht die Kette aber anfällig für Störungen. Beim Cross-Docking wird Ware in einem Umschlagpunkt ohne Einlagerung direkt von eingehenden auf ausgehende Touren verteilt, etwa vom Lieferanten-Lkw sortiert auf die Filialtouren. Seit Pandemie, Containerengpässen und geopolitischen Krisen gewichten viele Unternehmen Resilienz stärker: Sicherheitsbestände, zweite Lieferanten, Nearshoring („just in case“ statt nur „just in time“).",
    "k": "SCM steuert Waren-, Informations- und Geldflüsse über alle Stufen hinweg; Just-in-time senkt Bestände, Cross-Docking spart Einlagerung – beides auf Kosten der Störanfälligkeit.",
    "x": "Ein Lebensmittelhändler lässt Lieferanten an sein Zentrallager liefern, wo die Ware ohne Einlagerung nach Filialen sortiert und noch am selben Tag weitergefahren wird (Cross-Docking). Abverkaufsdaten aus den Kassen gehen täglich an wichtige Lieferanten, die ihren Nachschub danach planen.",
    "n": [
      [
        "Welche Risiken hat Just-in-time?",
        "Ohne Puffer führt jede Störung – Streik, Stau, Lieferantenausfall, gesperrte Seewege – sofort zu Fehlmengen. Deshalb kombinieren Unternehmen JIT heute häufiger mit Sicherheitsbeständen und mehreren Lieferquellen."
      ],
      [
        "Wie hilft SCM gegen den Bullwhip-Effekt?",
        "Indem alle Stufen auf echte Endkundendaten statt auf Bestellungen der nächsten Stufe planen, Bestellungen kleiner und gleichmäßiger werden und Lieferanten Bestände selbst steuern."
      ]
    ],
    "p": {
      "a": "Unternehmensübergreifende Planung und Steuerung der Waren-, Informations- und Geldflüsse vom Lieferanten bis zum Endkunden, um die ganze Kette zu optimieren.",
      "n": [
        [
          "Was ist Cross-Docking im Supply Chain Management?",
          "Ware wird im Umschlagpunkt ohne Einlagerung direkt von eingehenden auf ausgehende Touren verteilt – spart Lagerfläche und Zeit."
        ],
        [
          "Welche Risiken hat Just-in-time in der Supply Chain?",
          "Ohne Puffer führt jede Störung sofort zu Fehlmengen; deshalb mehr Sicherheitsbestände und zweite Lieferanten.",
          [
            [
              "Was bedeutet „just in case“ statt „just in time“?",
              "Resilienz wird höher gewichtet: Sicherheitsbestände, mehrere Lieferquellen, Nearshoring – auf Kosten höherer Kapitalbindung."
            ]
          ]
        ],
        [
          "Wie dämpft Supply Chain Management den Bullwhip-Effekt?",
          "Alle Stufen planen auf geteilten Endkundendaten; gleichmäßigere Bestellungen und vom Lieferanten gesteuerte Bestände."
        ]
      ]
    },
    "r": [
      "Bullwhip-Effekt (Peitscheneffekt)",
      "Servicegrad",
      "Sourcing-Konzepte",
      "Working Capital",
      "Geopolitische Krisen & Auswirkungen auf die Wirtschaft"
    ]
  }
]);
