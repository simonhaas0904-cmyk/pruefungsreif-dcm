/* Kategorie „marketing“ – 37 Karten. Format: siehe _init.js und docs/INHALTE.md */
TERMS.push(...[
  {
    "id": "4p-des-marketings",
    "t": "4P des Marketings",
    "c": "marketing",
    "r": ["Marktsegmentierung, Targeting, Positionierung (STP)", "Preismanagement", "Sortimentspolitik (Breite & Tiefe)", "Omnichannel / Unified Commerce"],
    "d": "Product (Leistungsangebot: Eigenschaften, Qualität, Sortiment), Price (Preispolitik: Preisniveau, Rabatte, Konditionen), Place (Distributionspolitik: Vertriebswege, Verfügbarkeit) und Promotion (Kommunikationspolitik: Werbung, PR, Verkaufsförderung) – die vier klassischen Stellhebel des Marketing-Mix nach McCarthy. Für Dienstleistungen wird das Modell nach Booms und Bitner um People, Process und Physical Evidence zu den „7P“ erweitert.",
    "x": "Ein Sportartikelhersteller entscheidet z. B. über Produktqualität (Product), Premium- vs. Einstiegspreis (Price), Verkauf im eigenen Onlineshop vs. über den Fachhandel (Place) und eine Kampagne mit Sportlern (Promotion) – erst im Zusammenspiel aller vier Hebel ergibt sich eine stimmige Marktbearbeitung.",
    "n": [
      [
        "Welche Kritik gibt es am 4P-Modell?",
        "Es ist stark anbieterorientiert; Lauterborn stellte ihm die 4C aus Kundensicht gegenüber (Customer Value, Cost, Convenience, Communication). Zudem bildet es Dienstleistungen und digitale Interaktion nur begrenzt ab, daher die Erweiterung zu den 7P."
      ],
      [
        "Wie verändern sich die 4P im E-Commerce?",
        "Price wird durch hohe Preistransparenz und dynamische Preise geprägt, Place durch eigene Shops, Marktplätze und Omnichannel. Promotion verlagert sich zu SEA, Social Media und personalisierter Ansprache, Product wird um digitale Zusatzleistungen wie Bewertungen oder Konfiguratoren ergänzt."
      ]
    ],
    "p": {
      "a": "Die vier Stellhebel des Marketing-Mix nach McCarthy: Product, Price, Place, Promotion. Für Dienstleistungen erweitert um People, Process, Physical Evidence (7P).",
      "n": [
        [
          "Welche Kritik gibt es am 4P-Modell?",
          "Stark anbieterorientiert; Dienstleistungen und digitale Interaktion nur begrenzt abgebildet – daher die Erweiterung zu den 7P.",
          [
            [
              "Welches kundenorientierte Gegenmodell zu den 4P kennen Sie?",
              "Lauterborns 4C: Customer Value, Cost, Convenience, Communication – die 4P aus Kundensicht formuliert."
            ]
          ]
        ],
        [
          "Wie verändern sich die 4P im E-Commerce?",
          "Price: Preistransparenz, dynamische Preise; Place: Shop, Marktplätze, Omnichannel; Promotion: SEA, Social, Personalisierung; Product: digitale Zusatzleistungen."
        ],
        [
          "Warum reicht es nicht, die 4P einzeln zu optimieren?",
          "Die Hebel müssen konsistent zusammenspielen: Ein Premiumprodukt verträgt z. B. keinen Ramschpreis und keinen Discount-Vertriebsweg."
        ]
      ]
    }
  },
  {
    "id": "a-b-testing",
    "t": "A/B-Testing",
    "c": "marketing",
    "r": ["Conversion Rate Optimization (CRO)", "Marktforschung (primär/sekundär, quantitativ/qualitativ)", "Datenschutz-Grundverordnung (DSGVO)"],
    "d": "Ein kontrolliertes Experiment, bei dem zwei Varianten (A und B) gleichzeitig unterschiedlichen, per Zufall zugeteilten Nutzergruppen ausgespielt werden, um einen kausalen Effekt auf eine Zielgröße wie Conversion Rate oder Klickrate zu ermitteln. Entscheidend sind eine ausreichend große Stichprobe und statistische Signifikanz, damit das Ergebnis nicht auf Zufall beruht.",
    "x": "Ein Onlineshop zeigt je 10.000 zufällig zugeteilten Besuchern zwei Varianten der Produktseite: Variante A mit klassischem Warenkorb-Button erzielt 300 Käufe (3,0 %), Variante B mit hervorgehobenem Button und Lieferzeitangabe 360 Käufe (3,6 %), also 20 % relativen Uplift. Erst nachdem ein Signifikanztest bestätigt, dass der Unterschied auf dem 5-%-Niveau nicht zufällig ist, wird Variante B für alle Nutzer übernommen.",
    "n": [
      [
        "Wie unterscheidet sich ein A/B-Test von einem multivariaten Test?",
        "Ein A/B-Test vergleicht Varianten, die sich meist in einem Element unterscheiden, und isoliert so dessen Effekt. Ein multivariater Test prüft mehrere Elemente und ihre Kombinationen gleichzeitig und benötigt dafür deutlich mehr Traffic."
      ],
      [
        "Welche typischen Fehler und Grenzen gibt es?",
        "Häufige Fehler sind zu kleine Stichproben, zu frühes Abbrechen bei scheinbarer Signifikanz („Peeking“) sowie Verzerrungen durch Saison- oder Neuheitseffekte. Zudem misst ein Test nur die gewählte kurzfristige Zielgröße, nicht etwa langfristige Wirkungen auf Retouren oder Markenwahrnehmung."
      ]
    ],
    "p": {
      "a": "Kontrolliertes Experiment: Zwei Varianten werden zufällig zugeteilten Nutzergruppen gleichzeitig gezeigt, um den kausalen Effekt auf z. B. die Conversion Rate statistisch signifikant zu messen.",
      "n": [
        [
          "Wie unterscheidet sich ein A/B-Test von einem multivariaten Test?",
          "A/B: Varianten unterscheiden sich meist in einem Element, dessen Effekt isoliert wird. Multivariat: mehrere Elemente und Kombinationen zugleich – braucht mehr Traffic."
        ],
        [
          "Welche typischen Fehler gibt es beim A/B-Testing?",
          "Zu kleine Stichprobe; zu frühes Abbrechen bei scheinbarer Signifikanz („Peeking“); Verzerrung durch Saison- oder Neuheitseffekte.",
          [
            [
              "Warum ist „Peeking“ bei A/B-Tests problematisch?",
              "Wer laufend auf Signifikanz schaut und beim ersten Treffer stoppt, erhöht die Wahrscheinlichkeit, einen reinen Zufallseffekt für echt zu halten."
            ]
          ]
        ],
        [
          "Wo liegen die Grenzen eines A/B-Tests?",
          "Er misst nur die gewählte kurzfristige Zielgröße, nicht langfristige Wirkungen etwa auf Retouren oder Markenwahrnehmung."
        ]
      ]
    },
    "en": 1
  },
  {
    "id": "betriebsformen-des-handels",
    "t": "Betriebsformen des Handels",
    "c": "marketing",
    "r": ["Sortimentspolitik (Breite & Tiefe)", "EDLP", "Online- vs. stationärer Handel (rechtliche Unterschiede)", "Omnichannel / Unified Commerce"],
    "d": "Unterschieden werden stationäre Formen wie Fachgeschäft (schmales, tiefes Sortiment, hohe Beratung), Fachmarkt (tiefes Sortiment einer Branche in Selbstbedienung auf großer Fläche, z. B. Elektronik- oder Baumarkt), Discounter (schmales, flaches Sortiment, Preisfokus), Supermarkt bzw. SB-Warenhaus (breites Lebensmittel- und Non-Food-Sortiment in Selbstbedienung) und Warenhaus (breites Vollsortiment mit Bedienung in Innenstadtlage) sowie nicht-stationäre Formen wie Versandhandel, Onlineshop und Online-Marktplatz, jeweils nach Sortiment, Service, Preisniveau und Standortkonzept. Die Wahl der Betriebsform prägt Standort-, Sortiments- und Preisstrategie.",
    "x": "Ein Fahrradfachgeschäft führt wenige Warengruppen, darin aber viele Modelle samt Beratung und Werkstatt; ein Discounter bietet Fahrräder nur zeitweise als Aktionsartikel zum Niedrigpreis an. Ein reiner Onlinehändler verkauft dagegen ohne Ladenlokal bundesweit, muss aber Versand, Montagehinweise und Retouren selbst organisieren.",
    "n": [
      [
        "Was besagt das „Wheel of Retailing“?",
        "Nach McNair treten neue Betriebsformen oft als Niedrigpreisanbieter in den Markt ein, werten Service, Sortiment und Ausstattung schrittweise auf (Trading-up) und schaffen so wieder Raum für neue Niedrigpreisanbieter. Das Modell erklärt die Dynamik der Betriebsformen, gilt aber nicht für jede Entwicklung."
      ],
      [
        "Wie verändert der E-Commerce die stationären Betriebsformen?",
        "Preistransparenz und Bequemlichkeit des Onlinehandels setzen vor allem Warenhäuser und Fachhandel unter Druck, sichtbar etwa an den wiederholten Insolvenzen und Filialschließungen von Galeria. Stationäre Händler reagieren mit Omnichannel wie Click & Collect und mehr Beratung, Service und Einkaufserlebnis."
      ]
    ],
    "p": {
      "a": "Typen von Handelsbetrieben, unterschieden nach Sortiment, Service und Standort: stationär (Fachgeschäft, Discounter, Warenhaus) und nicht-stationär (Versandhandel, E-Commerce).",
      "n": [
        [
          "Wie unterscheiden sich Fachgeschäft und Discounter beim Sortiment?",
          "Fachgeschäft: schmales, tiefes Sortiment mit hoher Beratung. Discounter: schmales, flaches Sortiment, wenig Service, Preisfokus."
        ],
        [
          "Was besagt das „Wheel of Retailing“?",
          "Nach McNair starten neue Betriebsformen als Niedrigpreisanbieter, werten schrittweise auf (Trading-up) und schaffen so Raum für neue Niedrigpreisanbieter."
        ],
        [
          "Wie verändert der E-Commerce die stationären Betriebsformen?",
          "Preistransparenz und Bequemlichkeit setzen v. a. Warenhäuser und Fachhandel unter Druck; Antwort: Omnichannel (Click & Collect), Beratung, Erlebnis."
        ]
      ]
    }
  },
  {
    "id": "category-management",
    "t": "Category Management",
    "c": "marketing",
    "r": ["Sortimentspolitik (Breite & Tiefe)", "Eigenmarke", "Kartellrecht (GWB) und Abgrenzung zum UWG", "Retail Media"],
    "d": "Die Steuerung eines Sortiments als eigenständige strategische Geschäftseinheit („Category“), meist in Zusammenarbeit von Handel und Hersteller (Category Captain), um Sortiment, Platzierung, Preis und Promotions einer Warengruppe aus Konsumentensicht statt nur aus Herstellersicht zu optimieren.",
    "x": "Ein Handelsunternehmen lässt einen führenden Markenhersteller (Category Captain) die gesamte Warengruppe „Frühstückscerealien“ inklusive Regalplatzierung und Aktionsplanung mitgestalten, statt jede Marke isoliert zu verhandeln.",
    "n": [
      [
        "Welche Risiken birgt das Category-Captain-Modell?",
        "Der Captain kann seine eigenen Marken bei Platzierung und Sortiment bevorzugen und Wettbewerber benachteiligen, was auch kartellrechtlich relevant ist. Der Händler sollte Empfehlungen daher kritisch prüfen, etwa mit einem zweiten Hersteller als „Category Validator“."
      ],
      [
        "Welche Rollen kann eine Warengruppe im Category Management haben?",
        "Typisch sind Profilierungs-, Pflicht- bzw. Routine-, Saison- bzw. Gelegenheits- und Ergänzungs- bzw. Convenience-Kategorien. Die Rolle bestimmt, wie viel Regalfläche, Preisaggressivität und Promotion-Aufwand eine Kategorie erhält."
      ]
    ],
    "p": {
      "a": "Steuerung einer Warengruppe als eigene strategische Geschäftseinheit – Sortiment, Platzierung, Preis und Promotion aus Konsumentensicht, meist gemeinsam von Handel und Hersteller.",
      "n": [
        [
          "Welche Rollen kann eine Warengruppe im Category Management haben?",
          "Profilierungs-, Pflicht-/Routine-, Saison-/Gelegenheits- und Ergänzungs-/Convenience-Kategorie.",
          [
            [
              "Was folgt aus der Rolle einer Kategorie im Category Management?",
              "Sie bestimmt Regalfläche, Preisaggressivität und Promotion-Aufwand – Profilierungskategorien bekommen am meisten."
            ]
          ]
        ],
        [
          "Welche Risiken birgt das Category-Captain-Modell?",
          "Der Captain kann eigene Marken bevorzugen und Wettbewerber benachteiligen – auch kartellrechtlich relevant.",
          [
            [
              "Wie kann der Händler dem Category-Captain-Risiko begegnen?",
              "Empfehlungen kritisch prüfen, z. B. durch einen zweiten Hersteller als „Category Validator“."
            ]
          ]
        ]
      ]
    },
    "en": 1
  },
  {
    "id": "churn-rate",
    "t": "Churn Rate",
    "c": "marketing",
    "r": ["Customer Lifetime Value", "Customer Relationship Management", "Predictive Analytics", "Kundenzufriedenheit"],
    "d": "Die Abwanderungsrate: Churn Rate = abgewanderte Kunden im Zeitraum / Kunden zu Periodenbeginn. Sie ist besonders bei Abo-Modellen entscheidend, da Neukundengewinnung meist deutlich teurer ist als Kundenbindung.",
    "x": "Verliert ein Streaming-Dienst in einem Monat 2.000 von 100.000 Abonnenten, beträgt die Churn Rate 2 % – ein Wert, der bei wiederkehrenden Umsatzmodellen engmaschig beobachtet wird, weil er die Kundenlebensdauer und damit den CLV direkt bestimmt.",
    "n": [
      [
        "Wie hängen Churn Rate und Kundenlebensdauer zusammen?",
        "Bei konstanter Churn Rate entspricht die erwartete Kundenlebensdauer näherungsweise 1 / Churn Rate. Bei 2 % monatlichem Churn bleibt ein Kunde also im Schnitt etwa 50 Monate."
      ],
      [
        "Wie kann ein Unternehmen Churn senken?",
        "Ansätze sind Frühwarnmodelle zur Churn Prediction, gutes Onboarding, gezielte Rückgewinnungsangebote und längere Vertragslaufzeiten mit Rabatt. Dabei sollte man freiwilligen Churn (Kündigung) von unfreiwilligem Churn (z. B. fehlgeschlagene Zahlungen) unterscheiden, da beide unterschiedliche Maßnahmen erfordern."
      ]
    ],
    "p": {
      "a": "Abwanderungsrate: abgewanderte Kunden im Zeitraum / Kunden zu Periodenbeginn. Zentral bei Abo-Modellen, weil Neukundengewinnung meist teurer ist als Bindung.",
      "n": [
        [
          "Wie hängen Churn Rate und Kundenlebensdauer zusammen?",
          "Bei konstanter Churn Rate gilt: Lebensdauer ≈ 1 / Churn Rate. Bei 2 % monatlich also rund 50 Monate."
        ],
        [
          "Wie kann ein Unternehmen die Churn Rate senken?",
          "Churn Prediction als Frühwarnsystem, gutes Onboarding, Rückgewinnungsangebote, längere Laufzeiten mit Rabatt."
        ],
        [
          "Welche Arten von Churn sollte man unterscheiden?",
          "Freiwilliger Churn (Kündigung) vs. unfreiwilliger Churn (z. B. fehlgeschlagene Zahlung) – erfordern unterschiedliche Maßnahmen."
        ]
      ]
    },
    "en": 1
  },
  {
    "id": "conversion-rate-optimization-cro-",
    "t": "Conversion Rate Optimization (CRO)",
    "c": "marketing",
    "r": ["A/B-Testing", "Customer Journey", "E-Commerce-KPIs und Geschäftsmodelle", "Barrierefreiheitsstärkungsgesetz (BFSG)"],
    "d": "Die systematische Optimierung einer Website oder App, um den Anteil der Besucher zu erhöhen, die eine gewünschte Aktion ausführen. Typische Methoden sind A/B-Tests, Heatmaps und Nutzerbefragungen, mit denen Hindernisse im Kaufprozess identifiziert werden, um mehr Umsatz aus vorhandenem Traffic zu erzielen.",
    "x": "Ein Onlineshop für Outdoor-Bekleidung erkennt per Funnel-Analyse und Heatmaps, dass viele Nutzer im Checkout bei der Pflicht zur Kontoerstellung abbrechen, und testet daraufhin einen Gastkauf per A/B-Test. Steigt die Conversion Rate bei 50.000 Besuchern von 2,0 % auf 2,4 %, ergeben sich 1.200 statt 1.000 Bestellungen ohne zusätzliches Werbebudget.",
    "n": [
      [
        "Warum ist CRO oft wirtschaftlicher als zusätzlicher Traffic?",
        "Eine höhere Conversion Rate senkt die Kosten pro Conversion bei gleichem Werbebudget und wirkt auf alle Traffic-Quellen gleichzeitig. Mehr Traffic muss dagegen meist laufend eingekauft werden."
      ],
      [
        "Wo liegen die Grenzen von CRO?",
        "Eine reine Fixierung auf die Conversion Rate kann zu manipulativen Gestaltungsmustern (Dark Patterns) führen, die Vertrauen kosten und rechtlich problematisch sind. Zudem ignoriert sie Warenkorbwert, Retouren und Marge, weshalb oft Umsatz oder Deckungsbeitrag je Besucher die bessere Zielgröße ist."
      ]
    ],
    "p": {
      "a": "Systematische Optimierung von Website oder App, damit mehr Besucher die Zielaktion ausführen – mit A/B-Tests, Heatmaps, Befragungen. Ziel: mehr Umsatz aus vorhandenem Traffic.",
      "n": [
        [
          "Warum ist CRO oft wirtschaftlicher als zusätzlicher Traffic?",
          "Höhere Conversion Rate senkt die Kosten pro Conversion und wirkt auf alle Traffic-Quellen; Traffic muss dagegen laufend eingekauft werden."
        ],
        [
          "Wo liegen die Grenzen von Conversion Rate Optimization?",
          "Reine CR-Fixierung verleitet zu Dark Patterns und ignoriert Warenkorbwert, Retouren und Marge.",
          [
            [
              "Welche Zielgröße ist für CRO statt der reinen Conversion Rate besser?",
              "Umsatz oder Deckungsbeitrag je Besucher – berücksichtigt Warenkorbwert, Retouren und Marge."
            ]
          ]
        ],
        [
          "Mit welchen Methoden findet CRO Hindernisse im Kaufprozess?",
          "Heatmaps und Session-Analysen, Nutzerbefragungen, Funnel-Analysen; Lösungen werden dann per A/B-Test validiert."
        ]
      ]
    },
    "en": 1
  },
  {
    "id": "customer-journey",
    "t": "Customer Journey",
    "c": "marketing",
    "r": ["AIDA-Modell", "Omnichannel / Unified Commerce", "Persona", "Conversion Rate Optimization (CRO)"],
    "d": "Der gesamte Weg eines Kunden über alle Touchpoints hinweg, typischerweise in den Phasen Awareness, Consideration, Purchase, Retention und Advocacy. Die Analyse der Journey hilft, Marketing- und Serviceleistungen gezielt auf die jeweilige Phase abzustimmen.",
    "x": "Bei einem Online-Möbelkauf reicht die Journey typischerweise von einer Instagram-Anzeige (Awareness) über Produktvergleiche und Bewertungen (Consideration) bis zum Checkout (Purchase) und einer Erinnerungsmail zur Ersatzteilbestellung Monate später (Retention).",
    "n": [
      [
        "Welche Arten von Touchpoints werden unterschieden?",
        "Häufig wird nach Owned (eigene Kanäle wie Shop oder Newsletter), Paid (bezahlte Werbung) und Earned Touchpoints (Bewertungen, Empfehlungen, Presse) unterschieden. Beim Customer Journey Mapping werden diese Kontaktpunkte samt Erwartungen und Pain Points je Phase visualisiert."
      ],
      [
        "Warum ist die Journey in der Praxis selten linear und was folgt daraus?",
        "Kunden wechseln zwischen Kanälen und Geräten, springen zwischen Phasen und recherchieren mehrfach. Daraus folgt das Attributionsproblem: Modelle wie Last Click überbewerten den letzten Kontakt und unterschätzen frühe Touchpoints."
      ]
    ],
    "p": {
      "a": "Der gesamte Weg eines Kunden über alle Touchpoints – typisch Awareness, Consideration, Purchase, Retention, Advocacy – um Marketing und Service je Phase abzustimmen.",
      "n": [
        [
          "Welche Arten von Touchpoints werden in der Customer Journey unterschieden?",
          "Owned (Shop, Newsletter), Paid (bezahlte Werbung), Earned (Bewertungen, Empfehlungen, Presse).",
          [
            [
              "Was ist Customer Journey Mapping?",
              "Visualisierung der Touchpoints je Phase samt Kundenerwartungen und Pain Points, um Schwachstellen zu finden."
            ]
          ]
        ],
        [
          "Warum ist die Customer Journey in der Praxis selten linear?",
          "Kunden wechseln Kanäle und Geräte, springen zwischen Phasen und recherchieren mehrfach.",
          [
            [
              "Welches Messproblem folgt aus der nicht-linearen Customer Journey?",
              "Das Attributionsproblem: Last-Click-Modelle überbewerten den letzten Kontakt und unterschätzen frühe Touchpoints."
            ]
          ]
        ]
      ]
    },
    "en": 1
  },
  {
    "id": "customer-lifetime-value",
    "t": "Customer Lifetime Value",
    "c": "marketing",
    "r": ["Churn Rate", "Customer Relationship Management", "Performance Marketing", "Kapitalwertrechnung"],
    "d": "Der gesamte, meist diskontierte Deckungsbeitrag, den ein Kunde über die Dauer der Geschäftsbeziehung erwirtschaftet: CLV = durchschnittlicher Deckungsbeitrag pro Periode × erwartete Kundenbeziehungsdauer. Er wird häufig den Customer Acquisition Costs (CAC) gegenübergestellt, um zu beurteilen, ob sich die Kundengewinnung lohnt.",
    "x": "Bringt ein Abo-Kunde im Schnitt 15 € Deckungsbeitrag pro Monat und bleibt im Schnitt 24 Monate dabei, liegt der CLV bei 360 € – überschreiten die Kosten pro Neukunde (CAC) diesen Wert deutlich, lohnt sich die Akquise nicht.",
    "n": [
      [
        "Warum wird der CLV diskontiert?",
        "Deckungsbeiträge, die erst in späteren Perioden anfallen, sind heute weniger wert, daher werden sie mit einem Kalkulationszins auf den Barwert abgezinst. In erweiterten Modellen wird zusätzlich die Bindungswahrscheinlichkeit je Periode berücksichtigt."
      ],
      [
        "Welche Schwächen hat der CLV als Steuerungsgröße?",
        "Er beruht auf Prognosen zu Kundenbeziehungsdauer und künftigen Deckungsbeiträgen, die unsicher sind. Zudem erfasst die einfache Formel indirekte Werte wie Weiterempfehlungen oder Kundenfeedback nicht."
      ]
    ],
    "p": {
      "a": "Gesamter, meist diskontierter Deckungsbeitrag eines Kunden über die Beziehungsdauer: Ø Deckungsbeitrag je Periode × erwartete Dauer. Wird mit den CAC verglichen.",
      "n": [
        [
          "Warum wird der Customer Lifetime Value diskontiert?",
          "Spätere Deckungsbeiträge sind heute weniger wert; sie werden mit einem Kalkulationszins auf den Barwert abgezinst.",
          [
            [
              "Was berücksichtigen erweiterte CLV-Modelle zusätzlich zur Diskontierung?",
              "Die Bindungswahrscheinlichkeit je Periode – nicht jeder Kunde bleibt bis zum Ende."
            ]
          ]
        ],
        [
          "Welche Schwächen hat der CLV als Steuerungsgröße?",
          "Beruht auf unsicheren Prognosen zu Dauer und Deckungsbeiträgen; erfasst indirekte Werte wie Weiterempfehlungen nicht."
        ],
        [
          "Wozu stellt man den CLV den Customer Acquisition Costs gegenüber?",
          "Um zu prüfen, ob sich die Kundengewinnung lohnt: Der CLV sollte die Akquisitionskosten klar übersteigen."
        ]
      ]
    },
    "en": 1
  },
  {
    "id": "customer-relationship-management",
    "chk": "2026-12",
    "t": "Customer Relationship Management",
    "c": "marketing",
    "r": ["Customer Lifetime Value", "Datenschutz-Grundverordnung (DSGVO)", "Churn Rate", "Big Data / 4Vs"],
    "d": "Das systematische, meist softwaregestützte Management von Kundenbeziehungen zur Erfassung, Analyse und Pflege von Kundendaten entlang des gesamten Lebenszyklus. CRM-Systeme bündeln Kontakt-, Kauf- und Interaktionshistorie, damit Vertrieb, Marketing und Service koordiniert und personalisiert agieren können.",
    "x": "Ein Onlineshop für Tierbedarf erkennt im CRM, dass ein Kunde etwa alle sechs Wochen denselben Futtersack bestellt, und sendet kurz vor dem erwarteten Nachkauf eine Erinnerung. Meldet derselbe Kunde parallel eine Reklamation beim Service, sieht das Marketing dies im System und pausiert Werbemails, bis der Fall gelöst ist.",
    "n": [
      [
        "Welche CRM-Arten werden unterschieden?",
        "Operatives CRM unterstützt die Prozesse in Vertrieb, Marketing und Service, analytisches CRM wertet Kundendaten aus (z. B. Segmentierung, Churn-Analysen). Kommunikatives CRM steuert und synchronisiert die Kundenkontakte über alle Kanäle."
      ],
      [
        "Woran scheitern CRM-Projekte häufig?",
        "Meist nicht an der Software, sondern an schlechter Datenqualität, fehlender Akzeptanz und unveränderten Prozessen. Zudem braucht jede Verarbeitung eine Rechtsgrundlage (DSGVO), Werbe-E-Mails grundsätzlich eine Einwilligung (§ 7 UWG) – außer für ähnliche Waren an Bestandskunden mit Widerspruchsrecht (§ 7 Abs. 3 UWG)."
      ]
    ],
    "p": {
      "a": "Systematisches, softwaregestütztes Management von Kundenbeziehungen: Kundendaten erfassen, analysieren, pflegen, damit Vertrieb, Marketing und Service koordiniert personalisiert agieren.",
      "n": [
        [
          "Welche CRM-Arten werden unterschieden?",
          "Operativ (Prozesse in Vertrieb, Marketing, Service), analytisch (Auswertung, z. B. Segmentierung, Churn), kommunikativ (Steuerung der Kontakte über alle Kanäle)."
        ],
        [
          "Woran scheitern CRM-Projekte häufig?",
          "Selten an der Software: schlechte Datenqualität, fehlende Akzeptanz der Mitarbeitenden, unveränderte Prozesse.",
          [
            [
              "Welche rechtliche Hürde betrifft CRM-Systeme besonders?",
              "DSGVO (Rechtsgrundlage je Verarbeitung) und § 7 UWG: Werbe-E-Mails nur mit Einwilligung, Ausnahme ähnliche Waren an Bestandskunden (§ 7 Abs. 3 UWG)."
            ]
          ]
        ]
      ]
    },
    "en": 1
  },
  {
    "id": "d2c-direct-to-consumer-",
    "t": "D2C (Direct-to-Consumer)",
    "c": "marketing",
    "r": ["Omnichannel / Unified Commerce", "Marke", "Social Commerce", "Digitale Plattformen"],
    "d": "Ein Vertriebsmodell, bei dem Hersteller ihre Produkte ohne zwischengeschaltete Händler direkt an Endkunden verkaufen, meist über eigene Onlineshops. Vorteile sind die direkte Kundenbeziehung, eigene Kundendaten und höhere Margen; Nachteile sind der eigene Aufwand für Logistik, Marketing und Kundenservice.",
    "x": "Ein Matratzenhersteller, der ausschließlich über den eigenen Onlineshop statt über Möbelhäuser verkauft, behält die volle Marge und eigene Kundendaten, trägt aber auch komplett das Marketing- und Retourenrisiko selbst.",
    "n": [
      [
        "Was ist der Kanalkonflikt bei D2C?",
        "Verkauft ein Hersteller zusätzlich direkt, konkurriert er mit seinen eigenen Handelspartnern, etwa bei Preisen und Kundenzugang. Gegenmaßnahmen sind z. B. abgestimmte Preise, exklusive Online-Sortimente oder die Beteiligung des Handels an Online-Umsätzen."
      ],
      [
        "Warum stoßen reine D2C-Marken oft an Wachstumsgrenzen?",
        "Ohne die Reichweite des Handels müssen sie Kunden überwiegend über bezahlte Online-Werbung gewinnen, deren Kosten pro Neukunde mit wachsender Konkurrenz steigen können. Viele D2C-Marken ergänzen daher später Marktplätze oder stationären Handel."
      ]
    ],
    "p": {
      "a": "Hersteller verkaufen ohne Händler direkt an Endkunden, meist über eigene Onlineshops. Plus: Kundenbeziehung, Daten, Marge; Minus: eigener Aufwand für Logistik, Marketing, Service.",
      "n": [
        [
          "Was ist der Kanalkonflikt bei D2C?",
          "Der Hersteller konkurriert mit seinen eigenen Handelspartnern um Preise und Kundenzugang.",
          [
            [
              "Wie lässt sich der D2C-Kanalkonflikt entschärfen?",
              "Abgestimmte Preise, exklusive Online-Sortimente oder Beteiligung des Handels an Online-Umsätzen."
            ]
          ]
        ],
        [
          "Warum stoßen reine D2C-Marken oft an Wachstumsgrenzen?",
          "Ohne Handelsreichweite gewinnen sie Kunden v. a. über bezahlte Online-Werbung, deren Kosten pro Neukunde steigen können; daher oft später Marktplätze oder Handel."
        ]
      ]
    },
    "en": 1
  },
  {
    "id": "edlp",
    "t": "EDLP",
    "c": "marketing",
    "r": ["Preismanagement", "Betriebsformen des Handels", "Preisdifferenzierung & Dynamic Pricing"],
    "d": "Every Day Low Price: eine Preisstrategie mit dauerhaft niedrigen Preisen statt häufiger Sonderangebote, um Kundenvertrauen und Planbarkeit zu schaffen, z. B. bei Discountern. Der Gegenpol ist die High-Low-Strategie mit wechselnden Aktionspreisen; EDLP stärkt langfristig das Preisimage, verzichtet aber auf kurzfristige Umsatzimpulse.",
    "x": "Ein Lebensmitteldiscounter wirbt mit dauerhaft niedrigen Preisen statt wöchentlich wechselnder Sonderangebote, damit Kunden ihm die Preisgünstigkeit ohne ständigen Preisvergleich vertrauen.",
    "n": [
      [
        "Welche Voraussetzungen braucht eine EDLP-Strategie?",
        "Dauerhaft niedrige Preise sind nur mit Kostenführerschaft durchzuhalten, etwa durch hohe Einkaufsvolumina, effiziente Logistik und ein schlankes Sortiment. Fehlt dieser Kostenvorteil, gehen die niedrigen Preise direkt zulasten der Marge."
      ],
      [
        "Welche Vor- und Nachteile hat die High-Low-Strategie im Vergleich?",
        "Aktionen erzeugen Kundenfrequenz, Kaufimpulse und ermöglichen eine Preisdifferenzierung zwischen preissensiblen und weniger preissensiblen Kunden. Nachteile sind schwankende Nachfrage, höherer Planungs- und Logistikaufwand und Kunden, die sich an Aktionspreise gewöhnen."
      ]
    ],
    "p": {
      "a": "Every Day Low Price: dauerhaft niedrige Preise statt häufiger Aktionen – schafft Preisvertrauen und Planbarkeit. Gegenpol: High-Low-Strategie mit wechselnden Aktionspreisen.",
      "n": [
        [
          "Welche Voraussetzungen braucht eine EDLP-Strategie?",
          "Kostenführerschaft: hohe Einkaufsvolumina, effiziente Logistik, schlankes Sortiment – sonst gehen die Preise direkt zulasten der Marge."
        ],
        [
          "Welche Vor- und Nachteile hat High-Low im Vergleich zu EDLP?",
          "Plus: Frequenz, Kaufimpulse, Preisdifferenzierung. Minus: schwankende Nachfrage, Planungs- und Logistikaufwand, Gewöhnung an Aktionspreise."
        ],
        [
          "Worauf verzichtet ein Händler mit EDLP-Strategie?",
          "Auf kurzfristige Umsatzimpulse durch Aktionen – im Tausch gegen ein langfristig stabiles Preisimage."
        ]
      ]
    },
    "en": 1
  },
  {
    "id": "eigenmarke",
    "t": "Eigenmarke",
    "c": "marketing",
    "r": ["Marke", "Category Management", "Handelsspanne", "Markenrecht"],
    "d": "Eine Handelsmarke, die einem Handelsunternehmen gehört, im Gegensatz zu Herstellermarken. Sie reicht von günstigen Gattungsmarken bis zu Premium-Eigenmarken, stärkt die Verhandlungsposition des Handels und erzielt oft höhere Margen, weil der Handel keine Markenaufschläge des Herstellers zahlt und Werbung über die eigenen Kanäle läuft. Beispiele: Discounter-Eigenmarken oder Premium-Linien von Drogerieketten.",
    "x": "Eine Drogeriekette lässt Handcremes bei einem Lohnhersteller produzieren und platziert sie unter eigenem Namen günstiger direkt neben der Herstellermarke. Weil Markenaufschlag und eigene Markenwerbung des Herstellers entfallen, erzielt sie trotz niedrigerem Preis eine höhere Spanne und gewinnt zugleich Verhandlungsmacht gegenüber Markenherstellern.",
    "n": [
      [
        "Wer produziert Eigenmarken?",
        "Häufig spezialisierte Lohn- bzw. Auftragshersteller, teilweise auch Markenhersteller selbst, um Kapazitäten auszulasten. Der Handel verantwortet Spezifikation, Qualitätssicherung und Markenführung."
      ],
      [
        "Welche Risiken haben Eigenmarken für den Händler?",
        "Qualitätsprobleme oder Rückrufe fallen unmittelbar auf das Image des Händlers zurück, da er als Markeninhaber auftritt. Zudem steigt der Aufwand für Qualitätssicherung, und Eigenmarken können Herstellermarken im eigenen Sortiment kannibalisieren."
      ]
    ],
    "p": {
      "a": "Handelsmarke im Eigentum des Händlers, von günstiger Gattungsmarke bis Premium-Eigenmarke. Stärkt die Verhandlungsposition und bringt oft höhere Margen.",
      "n": [
        [
          "Wer produziert Eigenmarken?",
          "Meist spezialisierte Lohn-/Auftragshersteller, teils Markenhersteller zur Kapazitätsauslastung; der Handel verantwortet Spezifikation, Qualität, Markenführung."
        ],
        [
          "Warum erzielen Eigenmarken oft höhere Margen als Herstellermarken?",
          "Der Händler zahlt keine Markenaufschläge des Herstellers, und Werbung läuft über die eigenen Kanäle."
        ],
        [
          "Welche Risiken haben Eigenmarken für den Händler?",
          "Qualitätsprobleme und Rückrufe fallen direkt aufs Händlerimage; höherer QS-Aufwand; Kannibalisierung der Herstellermarken im Sortiment."
        ]
      ]
    }
  },
  {
    "id": "handelsspanne",
    "t": "Handelsspanne",
    "c": "marketing",
    "r": ["Handelskalkulation (Bezugs- und Verkaufskalkulation)", "Handelskennzahlen (Flächenproduktivität, Rohertrag, Lagerdauer)", "Deckungsbeitragsrechnung"],
    "d": "Handelsspanne (%) = (Verkaufspreis − Einkaufspreis) / Verkaufspreis × 100 – die Basis für die Kalkulation im Handel. Sie unterscheidet sich vom Kalkulationsaufschlag, der auf den Einkaufspreis bezogen wird, und variiert stark nach Branche und Betriebsform.",
    "x": "Ein Onlineshop kauft einen Rucksack für 60 € netto ein und verkauft ihn für 100 € netto. Die Handelsspanne beträgt (100 € − 60 €) / 100 € = 40 %, der Kalkulationsaufschlag dagegen 40 € / 60 € ≈ 66,7 %.",
    "n": [
      [
        "Wie rechnet man Handelsspanne und Kalkulationsaufschlag ineinander um?",
        "Aufschlag = Spanne / (100 − Spanne) × 100 und Spanne = Aufschlag / (100 + Aufschlag) × 100. Eine Spanne von 40 % entspricht also einem Aufschlag von rund 66,7 %."
      ],
      [
        "Warum bedeutet eine hohe Handelsspanne nicht automatisch hohen Gewinn?",
        "Aus der Spanne müssen alle Handlungskosten wie Personal, Miete, Logistik, Marketing und Retouren gedeckt werden. Zudem kommt es auf Absatzmenge und Lagerumschlag an: Eine niedrige Spanne bei hohem Umsatz kann mehr Rohertrag bringen als eine hohe Spanne bei geringem Absatz."
      ]
    ],
    "p": {
      "a": "(Verkaufspreis − Einkaufspreis) / Verkaufspreis × 100 – Basis der Handelskalkulation. Anders als der Kalkulationsaufschlag, der sich auf den Einkaufspreis bezieht.",
      "n": [
        [
          "Wie rechnet man Handelsspanne in Kalkulationsaufschlag um?",
          "Aufschlag = Spanne / (100 − Spanne) × 100. Eine Spanne von 40 % entspricht rund 66,7 % Aufschlag.",
          [
            [
              "Wie rechnet man den Kalkulationsaufschlag in die Handelsspanne um?",
              "Spanne = Aufschlag / (100 + Aufschlag) × 100."
            ]
          ]
        ],
        [
          "Warum bedeutet eine hohe Handelsspanne nicht automatisch hohen Gewinn?",
          "Aus ihr sind alle Handlungskosten zu decken (Personal, Miete, Logistik, Retouren); zudem zählen Absatz und Lagerumschlag."
        ]
      ]
    }
  },
  {
    "id": "influencer-marketing",
    "chk": "2026-12",
    "t": "Influencer Marketing",
    "c": "marketing",
    "r": ["Social Commerce", "Marketing für junge Zielgruppen & neue Produkte", "Wettbewerbsrecht (UWG)"],
    "d": "Eine Marketingform, bei der Personen mit Reichweite und Glaubwürdigkeit in sozialen Medien genutzt werden, um Marken oder Produkte zu bewerben. Man unterscheidet nach Reichweite u. a. Mega-, Makro-, Mikro- und Nano-Influencer; kleinere Influencer haben oft geringere Reichweite, aber höhere Glaubwürdigkeit in einer Nische.",
    "x": "Eine Marke für vegane Proteinriegel arbeitet statt mit einem großen Prominenten mit mehreren Mikro-Influencern aus der Fitness-Nische zusammen. Jeder erhält einen eigenen Rabattcode, sodass sich Verkäufe den Kooperationen zuordnen lassen; die Beiträge werden als Werbung gekennzeichnet.",
    "n": [
      [
        "Welche rechtlichen Pflichten gelten in Deutschland?",
        "Kommerzielle Beiträge müssen klar als Werbung erkennbar sein, etwa mit „Werbung“ oder „Anzeige“, sonst ist es unlautere Schleichwerbung (§ 5a Abs. 4 UWG). Das gilt auch bei Gegenleistungen ohne Geld, z. B. Gratisprodukten; nur wer ohne Gegenleistung über selbst gekaufte Produkte berichtet, muss nicht kennzeichnen."
      ],
      [
        "Wie misst man den Erfolg von Influencer-Kampagnen?",
        "Reichweite allein ist wenig aussagekräftig; relevanter sind Engagement Rate, Klicks über getrackte Links, Rabattcode-Einlösungen und Conversions. Zusätzlich sollte die Echtheit der Follower geprüft werden, da gekaufte Reichweite die Kennzahlen verzerrt."
      ]
    ],
    "p": {
      "a": "Nutzung von Personen mit Reichweite und Glaubwürdigkeit in sozialen Medien zur Bewerbung von Marken – von Mega- bis Nano-Influencern.",
      "n": [
        [
          "Welche Vor- und Nachteile haben kleinere Influencer?",
          "Geringere Reichweite, aber oft höhere Glaubwürdigkeit in einer Nische."
        ],
        [
          "Welche rechtlichen Pflichten gelten für Influencer Marketing in Deutschland?",
          "Kommerzielle Beiträge klar als „Werbung“/„Anzeige“ kennzeichnen; sonst Schleichwerbung nach UWG.",
          [
            [
              "Gilt die Werbekennzeichnung auch ohne Geldzahlung an Influencer?",
              "Ja, auch bei sonstigen Gegenleistungen wie kostenlosen Produkten."
            ]
          ]
        ],
        [
          "Wie misst man den Erfolg von Influencer-Kampagnen?",
          "Nicht nur Reichweite: Engagement Rate, getrackte Klicks, Rabattcode-Einlösungen, Conversions; Echtheit der Follower prüfen."
        ]
      ]
    },
    "en": 1
  },
  {
    "id": "kano-modell",
    "t": "Kano-Modell",
    "c": "marketing",
    "r": ["Kundenzufriedenheit", "Produktlebenszyklus", "Net Promoter Score (NPS)"],
    "d": "Ein Modell zur Klassifikation von Produkteigenschaften nach ihrer Wirkung auf die Kundenzufriedenheit: Basisfaktoren werden vorausgesetzt und fallen nur bei Fehlen negativ auf, Leistungsfaktoren wirken proportional zur Zufriedenheit, und Begeisterungsfaktoren übertreffen die Erwartung und erzeugen überproportionale Zufriedenheit.",
    "x": "Bei einem Auto ist eine funktionierende Bremse ein Basisfaktor (fällt nur negativ auf, wenn sie fehlt), eine sparsame Motorisierung ein Leistungsfaktor, und ein unerwartetes Massage-Sitzsystem ein Begeisterungsfaktor.",
    "n": [
      [
        "Sind die Kano-Kategorien dauerhaft stabil?",
        "Nein, Begeisterungsfaktoren werden mit der Zeit zu Leistungs- und schließlich zu Basisfaktoren, weil sich Kunden daran gewöhnen. Im Onlinehandel war z. B. die Sendungsverfolgung früher ein Begeisterungsfaktor und wird heute erwartet."
      ],
      [
        "Wie werden Kano-Faktoren ermittelt?",
        "Über den Kano-Fragebogen mit je einer funktionalen Frage (Eigenschaft vorhanden) und einer dysfunktionalen Frage (Eigenschaft fehlt) pro Merkmal. Die Antwortkombination wird über eine Auswertungstabelle zugeordnet; zusätzlich gibt es indifferente und Rückweisungsmerkmale."
      ]
    ],
    "p": {
      "a": "Klassifiziert Produktmerkmale nach Wirkung auf Zufriedenheit: Basisfaktoren (fallen nur bei Fehlen auf), Leistungsfaktoren (proportional), Begeisterungsfaktoren (überproportional).",
      "n": [
        [
          "Sind die Kano-Kategorien dauerhaft stabil?",
          "Nein: Begeisterungsfaktoren werden durch Gewöhnung zu Leistungs- und Basisfaktoren – z. B. Sendungsverfolgung im Onlinehandel."
        ],
        [
          "Wie werden Kano-Faktoren ermittelt?",
          "Kano-Fragebogen: je Merkmal eine funktionale (vorhanden) und eine dysfunktionale Frage (fehlt); Zuordnung über eine Auswertungstabelle.",
          [
            [
              "Welche Kategorien gibt es im Kano-Modell neben Basis-, Leistungs-, Begeisterungsfaktoren?",
              "Indifferente Merkmale (egal für den Kunden) und Rückweisungsmerkmale (ihr Vorhandensein löst Unzufriedenheit aus)."
            ]
          ]
        ]
      ]
    }
  },
  {
    "id": "kundenzufriedenheit",
    "t": "Kundenzufriedenheit",
    "c": "marketing",
    "r": ["Net Promoter Score (NPS)", "Kano-Modell", "Customer Lifetime Value", "Servicegrad"],
    "d": "Der Grad, in dem die wahrgenommene Leistung eines Produkts die Erwartungen eines Kunden erfüllt oder übertrifft. Nach dem Confirmation/Disconfirmation-Paradigma (C/D) vergleicht der Kunde Ist- und Soll-Leistung: Bestätigung (Ist = Soll) führt zu Zufriedenheit, positive Diskonfirmation (Ist > Soll) zu hoher Zufriedenheit bis Begeisterung, negative Diskonfirmation (Ist < Soll) zu Unzufriedenheit; gemessen wird sie u. a. über Befragungen, den NPS oder Beschwerdequoten.",
    "x": "Ein Onlineshop verspricht Lieferung in drei bis fünf Werktagen; kommt das Paket nach zwei Tagen, wird die Erwartung übertroffen und der Kunde ist zufrieden. Verspricht ein anderer Shop Lieferung am nächsten Tag und braucht ebenfalls zwei Tage, entsteht Unzufriedenheit, obwohl die tatsächliche Leistung identisch ist.",
    "n": [
      [
        "Führt Kundenzufriedenheit automatisch zu Kundenbindung?",
        "Nein, Zufriedenheit ist eine wichtige, aber keine hinreichende Bedingung: Auch zufriedene Kunden wechseln, z. B. aus Abwechslungsbedürfnis (Variety Seeking) oder wegen attraktiver Konkurrenzangebote. Umgekehrt können Wechselbarrieren Kunden binden, obwohl sie unzufrieden sind."
      ],
      [
        "Welche Rolle spielt das Erwartungsmanagement?",
        "Da Zufriedenheit aus dem Abgleich mit der Erwartung entsteht, beeinflussen Unternehmen sie über ihre eigenen Leistungsversprechen. Überzogene Werbeaussagen erhöhen das Risiko der Unzufriedenheit, realistische Versprechen schaffen Raum für positive Überraschungen."
      ]
    ],
    "p": {
      "a": "Grad, in dem die wahrgenommene Leistung die Erwartung erfüllt oder übertrifft (C/D-Paradigma). Gemessen u. a. über Befragungen, NPS, Beschwerdequoten.",
      "n": [
        [
          "Führt Kundenzufriedenheit automatisch zu Kundenbindung?",
          "Nein, notwendig, aber nicht hinreichend: Zufriedene wechseln z. B. aus Variety Seeking oder wegen Konkurrenzangeboten.",
          [
            [
              "Warum bleiben manche unzufriedenen Kunden trotzdem beim Anbieter?",
              "Wegen Wechselbarrieren, etwa Vertragsbindung oder Wechselkosten – Bindung ohne Zufriedenheit."
            ]
          ]
        ],
        [
          "Welche Rolle spielt Erwartungsmanagement für die Kundenzufriedenheit?",
          "Unternehmen prägen die Erwartung selbst: Überzogene Werbeversprechen riskieren Unzufriedenheit, realistische schaffen Raum für positive Überraschung."
        ]
      ]
    }
  },
  {
    "id": "marke",
    "chk": "2026-12",
    "t": "Marke",
    "c": "marketing",
    "r": ["Eigenmarke", "Markenrecht", "Employer Branding", "Influencer Marketing"],
    "d": "Name, Zeichen oder Symbol, das Produkte oder Leistungen eines Anbieters kennzeichnet und von der Konkurrenz unterscheidet. Eine starke Marke schafft Wiedererkennung, Vertrauen und Differenzierung und stellt oft einen erheblichen Unternehmenswert dar. Bilanziell gilt: Erworbene Marken sind nach HGB als immaterielle Vermögensgegenstände zu aktivieren; selbst geschaffene Marken unterliegen dem Aktivierungsverbot (§ 248 Abs. 2 Satz 2 HGB).",
    "x": "Ein Onlinehändler für Laufbekleidung baut über Jahre eine eigene Marke auf; die Ausgaben für Werbung und Markenaufbau sind nach HGB Aufwand und erscheinen nicht als Vermögensgegenstand in der Bilanz. Kauft er dagegen eine bereits etablierte Sportmarke von einem anderen Unternehmen, wird diese als immaterieller Vermögensgegenstand aktiviert und planmäßig abgeschrieben.",
    "n": [
      [
        "Wie lässt sich der Markenwert messen?",
        "Finanzorientierte Ansätze bewerten die Marke monetär, etwa über die Lizenzpreisanalogie oder markenbedingte Mehrerträge. Kundenorientierte Ansätze wie Kellers Customer-Based Brand Equity messen Markenbekanntheit und Markenimage."
      ],
      [
        "Warum dürfen selbst geschaffene Marken nicht aktiviert werden?",
        "Ihre Herstellungskosten lassen sich nicht verlässlich von Ausgaben für die Entwicklung des Unternehmens insgesamt abgrenzen, daher greift das Vorsichtsprinzip. Auch nach IFRS (IAS 38) dürfen selbst geschaffene Marken nicht aktiviert werden."
      ]
    ],
    "p": {
      "a": "Name, Zeichen oder Symbol, das Leistungen eines Anbieters kennzeichnet und von der Konkurrenz abhebt; schafft Wiedererkennung, Vertrauen, Differenzierung – oft erheblicher Unternehmenswert.",
      "n": [
        [
          "Wie lässt sich der Markenwert messen?",
          "Finanzorientiert: Lizenzpreisanalogie, markenbedingte Mehrerträge. Kundenorientiert: z. B. Kellers Customer-Based Brand Equity (Bekanntheit, Image)."
        ],
        [
          "Wie werden Marken nach HGB bilanziert?",
          "Erworbene Marken werden aktiviert (Pflicht) und abgeschrieben; selbst geschaffene unterliegen dem Aktivierungsverbot (§ 248 Abs. 2 Satz 2 HGB).",
          [
            [
              "Warum dürfen selbst geschaffene Marken nicht aktiviert werden?",
              "Ihre Kosten lassen sich nicht verlässlich von der allgemeinen Unternehmensentwicklung abgrenzen – Vorsichtsprinzip. Auch nach IFRS (IAS 38) verboten."
            ]
          ]
        ]
      ]
    }
  },
  {
    "id": "net-promoter-score-nps-",
    "t": "Net Promoter Score (NPS)",
    "c": "marketing",
    "r": ["Kundenzufriedenheit", "Churn Rate", "Kennzahl (vorlaufende und nachlaufende)"],
    "d": "NPS = Anteil Promotoren (Bewertung 9–10) − Anteil Detraktoren (Bewertung 0–6) in Prozentpunkten, basierend auf der Weiterempfehlungsfrage. Werte 0–10 werden in Promotoren, passiv Zufriedene (7–8) und Detraktoren eingeteilt; der NPS gilt als einfache, vielgenutzte Kennzahl für Kundenbindung.",
    "x": "Antworten 100 befragte Kunden auf einer 0–10-Skala z. B. mit 60 Promotoren (9–10) und 15 Detraktoren (0–6), ergibt sich ein NPS von 60 % − 15 % = 45.",
    "n": [
      [
        "In welchem Bereich kann der NPS liegen?",
        "Zwischen −100 (alle Befragten sind Detraktoren) und +100 (alle sind Promotoren). Passiv Zufriedene gehen nicht in die Differenz ein, zählen aber in der Grundgesamtheit mit und senken damit indirekt den Wert."
      ],
      [
        "Welche Kritik gibt es am NPS?",
        "Als Ein-Frage-Kennzahl erklärt er nicht, warum Kunden zufrieden oder unzufrieden sind, und unterschiedliche Verteilungen können zum gleichen Wert führen. Zudem ist er bei kleinen Stichproben stark schwankungsanfällig, und der behauptete enge Zusammenhang mit Unternehmenswachstum ist wissenschaftlich umstritten."
      ]
    ],
    "p": {
      "a": "Anteil Promotoren (9–10) minus Anteil Detraktoren (0–6) auf die Weiterempfehlungsfrage, in Prozentpunkten. Einfache Kennzahl für Kundenbindung.",
      "n": [
        [
          "In welchem Bereich kann der NPS liegen?",
          "Von −100 (alle Detraktoren) bis +100 (alle Promotoren).",
          [
            [
              "Welche Rolle spielen passiv Zufriedene beim NPS?",
              "Sie (7–8) gehen nicht in die Differenz ein, zählen aber in der Grundgesamtheit mit und senken so indirekt den Wert."
            ]
          ]
        ],
        [
          "Welche Kritik gibt es am NPS?",
          "Erklärt nicht das Warum; verschiedene Verteilungen ergeben gleiche Werte; schwankt bei kleinen Stichproben; Wachstumszusammenhang umstritten."
        ]
      ]
    },
    "en": 1
  },
  {
    "id": "omnichannel-unified-commerce",
    "t": "Omnichannel / Unified Commerce",
    "c": "marketing",
    "r": ["Customer Journey", "Warenwirtschaftssystem", "Letzte Meile", "Betriebsformen des Handels"],
    "d": "Omnichannel verzahnt alle Vertriebs- und Kommunikationskanäle zu einem einheitlichen Kundenerlebnis, z. B. online bestellen und im Laden abholen (Click & Collect). Unified Commerce geht technisch weiter: Eine zentrale Plattform hält Bestand, Preise und Kundendaten in Echtzeit über alle Kanäle synchron, statt separate Systeme nachträglich zu verknüpfen.",
    "x": "Bestellt ein Kunde online eine Jacke und möchte sie in der Filiale anprobieren und dort direkt umtauschen, muss der Bestand in Echtzeit über Onlineshop, App und Kasse synchron sein – genau das leistet ein Unified-Commerce-System.",
    "n": [
      [
        "Wie grenzen sich Multi-, Cross- und Omnichannel ab?",
        "Beim Multichannel werden mehrere Kanäle parallel, aber weitgehend unabhängig betrieben; beim Cross-Channel sind sie teilweise verknüpft, sodass Kunden Kanäle wechseln können. Beim Omnichannel sind alle Kanäle so integriert, dass die Kanalgrenzen aus Kundensicht verschwinden."
      ],
      [
        "Welche Herausforderungen hat die Umsetzung?",
        "Technisch müssen Warenwirtschaft, Shop, App und Kassensysteme integriert und Bestände genau geführt werden. Organisatorisch muss geklärt werden, wie kanalübergreifende Umsätze zugerechnet werden, damit z. B. Filialen Click & Collect nicht als Konkurrenz zum eigenen Umsatz sehen."
      ]
    ],
    "p": {
      "a": "Omnichannel verzahnt alle Kanäle zu einem einheitlichen Kundenerlebnis (z. B. Click & Collect); Unified Commerce hält Bestand, Preise, Kundendaten auf einer Plattform in Echtzeit synchron.",
      "n": [
        [
          "Wie grenzen sich Multi-, Cross- und Omnichannel ab?",
          "Multi: Kanäle parallel, unabhängig; Cross: teilweise verknüpft, Kanalwechsel möglich; Omni: voll integriert, Kanalgrenzen verschwinden für Kunden."
        ],
        [
          "Welche Herausforderungen hat die Umsetzung von Omnichannel?",
          "Technisch: Integration von Warenwirtschaft, Shop, App, Kasse und genaue Bestände. Organisatorisch: Zurechnung kanalübergreifender Umsätze.",
          [
            [
              "Warum ist die Umsatzzurechnung im Omnichannel so wichtig?",
              "Sonst sehen Filialen z. B. Click & Collect als Konkurrenz zum eigenen Umsatz und unterstützen es nicht."
            ]
          ]
        ]
      ]
    },
    "en": 1
  },
  {
    "id": "performance-marketing",
    "t": "Performance Marketing",
    "c": "marketing",
    "r": ["SEO / SEA", "Retail Media", "Customer Lifetime Value", "Datenschutz-Grundverordnung (DSGVO)"],
    "d": "Eine messbare, datengetriebene Form des Online-Marketings, bei der Kampagnen anhand konkreter Erfolgskennzahlen wie Klicks, Conversions oder ROI gesteuert werden. Typische Kanäle sind SEA, Social-Media-Ads oder Affiliate-Marketing; entscheidend ist durchgehendes Tracking, um Budgets datenbasiert auf performante Kampagnen zu verschieben.",
    "x": "Ein Onlineshop für Kaffeezubehör investiert je 5.000 € in Suchanzeigen und in eine Social-Media-Kampagne: Die Suchanzeigen bringen 20.000 € Umsatz (ROAS 4), die Social-Kampagne 7.500 € (ROAS 1,5). Bei einer Bruttomarge von 40 % liegt der Break-even-ROAS bei 2,5, daher wird Budget von der unprofitablen Social-Kampagne zu den Suchanzeigen umgeschichtet.",
    "n": [
      [
        "Wie unterscheiden sich ROAS und ROI?",
        "Der ROAS setzt den erzielten Umsatz ins Verhältnis zu den Werbekosten und berücksichtigt keine Warenkosten. Der ROI bezieht den Gewinn nach Abzug aller Kosten auf die Investition und zeigt damit, ob sich eine Kampagne tatsächlich rechnet."
      ],
      [
        "Wo liegen die Grenzen des Performance Marketings?",
        "Cookie-Einwilligungen, Datenschutzregeln und Browser-Einschränkungen machen das Tracking lückenhafter, und die Attribution über mehrere Kontaktpunkte bleibt unscharf. Zudem kann der Fokus auf kurzfristig messbare Abschlüsse den langfristigen Markenaufbau vernachlässigen."
      ]
    ],
    "p": {
      "a": "Messbares, datengetriebenes Online-Marketing, gesteuert über Kennzahlen wie Klicks, Conversions, ROI – z. B. SEA, Social Ads, Affiliate. Voraussetzung: durchgehendes Tracking.",
      "n": [
        [
          "Wie unterscheiden sich ROAS und ROI im Performance Marketing?",
          "ROAS: Umsatz / Werbekosten, ohne Warenkosten. ROI: Gewinn nach allen Kosten / Investition – zeigt, ob sich die Kampagne wirklich rechnet."
        ],
        [
          "Wo liegen die Grenzen des Performance Marketings?",
          "Tracking wird durch Cookie-Einwilligungen, Datenschutz und Browser-Einschränkungen lückenhaft; Attribution bleibt unscharf.",
          [
            [
              "Welches strategische Risiko hat ein reiner Performance-Fokus?",
              "Kurzfristig messbare Abschlüsse dominieren, der langfristige Markenaufbau wird vernachlässigt."
            ]
          ]
        ]
      ]
    },
    "en": 1
  },
  {
    "id": "persona",
    "t": "Persona",
    "c": "marketing",
    "r": ["Marktsegmentierung, Targeting, Positionierung (STP)", "Customer Journey", "Marktforschung (primär/sekundär, quantitativ/qualitativ)"],
    "d": "Eine fiktive, aber datenbasierte Beispielfigur, die eine typische Zielgruppe mit ihren Bedürfnissen, Zielen und Verhaltensweisen repräsentiert. Sie wird auf Basis echter Nutzerdaten (Interviews, Analytics) erstellt, um Produktentscheidungen und Marketingbotschaften konkret an realen Bedürfnissen statt einer abstrakten Zielgruppe auszurichten.",
    "x": "Statt allgemein an „junge Erwachsene“ zu denken, arbeitet ein Team mit der Persona „Lena, 27, Berufseinsteigerin, kauft nachhaltig ein und recherchiert vor jedem Kauf online Bewertungen“ – konkrete Entscheidungen lassen sich daran leichter ausrichten.",
    "n": [
      [
        "Wie unterscheidet sich eine Persona von einem Zielgruppensegment?",
        "Ein Segment ist eine Gruppe von Kunden mit gemeinsamen Merkmalen, meist statistisch beschrieben. Die Persona verdichtet ein Segment zu einer konkreten Figur mit Zielen, Motiven und Problemen und soll so Empathie und konkrete Entscheidungen erleichtern."
      ],
      [
        "Welche Risiken haben Personas?",
        "Ohne echte Datenbasis spiegeln sie oft Annahmen oder Stereotype des Teams wider. Zudem veralten sie, wenn sie nicht regelmäßig überprüft werden, und zu viele Personas verwässern den Fokus."
      ]
    ],
    "p": {
      "a": "Fiktive, aber datenbasierte Beispielfigur einer typischen Zielgruppe mit Bedürfnissen, Zielen und Verhalten – macht Produkt- und Marketingentscheidungen konkret.",
      "n": [
        [
          "Wie unterscheidet sich eine Persona von einem Zielgruppensegment?",
          "Segment: statistisch beschriebene Kundengruppe mit gemeinsamen Merkmalen. Persona: verdichtet es zu einer konkreten Figur mit Zielen, Motiven, Problemen."
        ],
        [
          "Welche Risiken haben Personas?",
          "Ohne echte Daten spiegeln sie Annahmen und Stereotype; sie veralten ohne Überprüfung; zu viele verwässern den Fokus."
        ],
        [
          "Auf welcher Datenbasis wird eine Persona erstellt?",
          "Auf echten Nutzerdaten, z. B. Interviews und Analytics – nicht auf Bauchgefühl des Teams."
        ]
      ]
    }
  },
  {
    "id": "preiselastizit-t",
    "t": "Preiselastizität",
    "c": "marketing",
    "r": ["Preismanagement", "Preisdifferenzierung & Dynamic Pricing", "Inflation", "Marktformen"],
    "d": "Preiselastizität der Nachfrage = (prozentuale Mengenänderung) / (prozentuale Preisänderung). Ist der Betrag größer als 1, reagiert die Nachfrage überproportional (elastisch, z. B. Luxusgüter), ist er kleiner als 1, kaum (unelastisch, z. B. Grundnahrungsmittel) – die Elastizität bestimmt, ob eine Preiserhöhung den Umsatz steigert oder senkt.",
    "x": "Steigt der Preis für ein Luxusparfüm um 10 % und die Nachfrage sinkt um 20 %, ist die Nachfrage elastisch (Elastizität −2); steigt bei Grundnahrungsmitteln wie Brot der Preis um 10 % und die Nachfrage sinkt nur um 2 %, ist sie unelastisch.",
    "n": [
      [
        "Was ist die Kreuzpreiselastizität?",
        "Sie misst die prozentuale Mengenänderung bei Gut B im Verhältnis zur prozentualen Preisänderung bei Gut A. Ein positiver Wert deutet auf Substitute hin, ein negativer auf Komplementärgüter."
      ],
      [
        "Wie wird die Preiselastizität in der Praxis ermittelt?",
        "Etwa über Preistests im Onlineshop, Conjoint-Analysen oder die statistische Auswertung historischer Abverkaufsdaten. Dabei ist zu beachten, dass die Elastizität nicht über alle Preisbereiche konstant ist und sich kurz- und langfristig unterscheiden kann."
      ]
    ],
    "p": {
      "a": "Prozentuale Mengenänderung / prozentuale Preisänderung. Betrag > 1: elastisch, < 1: unelastisch. Bestimmt, ob eine Preiserhöhung den Umsatz steigert oder senkt.",
      "n": [
        [
          "Was folgt aus der Preiselastizität für eine Preiserhöhung?",
          "Elastisch (Betrag > 1): Umsatz sinkt, z. B. Luxusgüter. Unelastisch (< 1): Umsatz steigt, z. B. Grundnahrungsmittel."
        ],
        [
          "Was ist die Kreuzpreiselastizität?",
          "% Mengenänderung bei Gut B / % Preisänderung bei Gut A.",
          [
            [
              "Wie interpretiert man das Vorzeichen der Kreuzpreiselastizität?",
              "Positiv: Substitute. Negativ: Komplementärgüter."
            ]
          ]
        ],
        [
          "Wie wird die Preiselastizität in der Praxis ermittelt?",
          "Preistests im Shop, Conjoint-Analyse, Auswertung historischer Abverkaufsdaten; Achtung: nicht konstant über Preisbereiche und Zeit."
        ]
      ]
    }
  },
  {
    "id": "preismanagement",
    "chk": "2026-12",
    "t": "Preismanagement",
    "c": "marketing",
    "r": ["Preiselastizität", "Preisdifferenzierung & Dynamic Pricing", "Preisuntergrenze", "Handelskalkulation (Bezugs- und Verkaufskalkulation)"],
    "d": "Die systematische Planung, Umsetzung und Kontrolle der Preispolitik, um Absatz-, Umsatz- oder Gewinnziele zu erreichen. Es umfasst Preisstrategie (Penetration vs. Skimming), Preisdifferenzierung nach Kundengruppen sowie zunehmend datenbasiertes, dynamisches Preismanagement in Echtzeit.",
    "x": "Ein Softwareanbieter staffelt Preise nach Nutzergruppen (Studierende, Privatpersonen, Unternehmen) und passt sie über das Jahr datenbasiert an Nachfrage und Wettbewerbsreaktionen an, statt einen einzigen Listenpreis dauerhaft festzuschreiben.",
    "n": [
      [
        "Wann eignet sich Skimming, wann Penetration?",
        "Skimming mit hohem Einführungspreis eignet sich bei Innovationen, hoher Zahlungsbereitschaft früher Käufer und Schutz vor Nachahmung, der Preis wird später gesenkt. Penetration mit niedrigem Einstiegspreis zielt auf schnelle Marktanteile und lohnt sich bei Skalen- oder Netzwerkeffekten und preissensibler Nachfrage."
      ],
      [
        "Welche Grenzen hat dynamisches Preismanagement?",
        "Häufige oder personalisierte Preisänderungen können als unfair wahrgenommen werden und Vertrauen kosten. Rechtlich gelten Transparenzpflichten, z. B. muss im Onlinehandel auf eine auf automatisierter Entscheidungsfindung beruhende personalisierte Preissetzung hingewiesen werden."
      ]
    ],
    "p": {
      "a": "Systematische Planung, Umsetzung und Kontrolle der Preispolitik für Absatz-, Umsatz- oder Gewinnziele: Preisstrategie, Preisdifferenzierung, dynamische Preise.",
      "n": [
        [
          "Wann eignet sich Skimming, wann Penetration?",
          "Skimming: Innovation, hohe Zahlungsbereitschaft früher Käufer, Nachahmungsschutz. Penetration: schnelle Marktanteile bei Skalen-/Netzwerkeffekten."
        ],
        [
          "Welche Grenzen hat dynamisches Preismanagement?",
          "Häufige oder personalisierte Preisänderungen wirken unfair und kosten Vertrauen; zudem gelten Transparenzpflichten.",
          [
            [
              "Welche Transparenzpflicht gilt für personalisierte Preise im Onlinehandel?",
              "Es muss darauf hingewiesen werden, wenn der Preis auf Basis automatisierter Entscheidungsfindung personalisiert wurde."
            ]
          ]
        ]
      ]
    }
  },
  {
    "id": "preisuntergrenze",
    "t": "Preisuntergrenze",
    "c": "marketing",
    "d": "Der niedrigste Preis, den ein Unternehmen mindestens verlangen muss, um keine Verluste zu erwirtschaften. Die kurzfristige Preisuntergrenze deckt nur die variablen Kosten (bei freien Kapazitäten relevant), die langfristige muss alle Kosten inklusive Fixkosten decken, damit das Geschäft dauerhaft tragfähig bleibt.",
    "x": "Ein Shop verkauft Kopfhörer mit 30 € variablen Kosten und 12 € anteiligen Fixkosten je Stück. Bei freien Kapazitäten kann er kurzfristig einen Großauftrag ab 30 € pro Stück annehmen (kurzfristige Preisuntergrenze), dauerhaft braucht er mindestens 42 € (langfristige Preisuntergrenze).",
    "r": [
      "Höchst- und Mindestpreis",
      "Grenzkosten",
      "Deckungsbeitragsrechnung"
    ],
    "n": [
      [
        "Warum reicht kurzfristig die Deckung der variablen Kosten?",
        "Fixkosten fallen kurzfristig unabhängig vom Auftrag an und sind daher nicht entscheidungsrelevant. Jeder Preis über den variablen Kosten liefert einen positiven Deckungsbeitrag zur Fixkostendeckung; bei 30 € variablen Kosten bringt ein Preis von 35 € also 5 € je Stück."
      ],
      [
        "Wie ändert sich die Preisuntergrenze bei Vollauslastung?",
        "Bei einem Kapazitätsengpass verdrängt ein Zusatzauftrag andere Aufträge, daher kommen zu den variablen Kosten die entgangenen Deckungsbeiträge (Opportunitätskosten) hinzu. Daneben gibt es die liquiditätsorientierte Preisuntergrenze, die nur die auszahlungswirksamen Kosten berücksichtigt."
      ]
    ],
    "p": {
      "a": "Niedrigster Preis ohne Verlust: kurzfristig Deckung der variablen Kosten (bei freien Kapazitäten), langfristig Deckung aller Kosten inkl. Fixkosten.",
      "n": [
        [
          "Warum reicht kurzfristig die Deckung der variablen Kosten?",
          "Fixkosten fallen ohnehin an, sind nicht entscheidungsrelevant; jeder Preis darüber bringt Deckungsbeitrag – bei 30 € variablen Kosten bringen 35 € also 5 €."
        ],
        [
          "Wie ändert sich die Preisuntergrenze bei Vollauslastung?",
          "Ein Zusatzauftrag verdrängt andere: Zu den variablen Kosten kommen die entgangenen Deckungsbeiträge (Opportunitätskosten)."
        ],
        [
          "Was ist die liquiditätsorientierte Preisuntergrenze?",
          "Sie berücksichtigt nur die auszahlungswirksamen Kosten – relevant, wenn die Zahlungsfähigkeit gesichert werden muss."
        ]
      ]
    }
  },
  {
    "id": "produktlebenszyklus",
    "t": "Produktlebenszyklus",
    "c": "marketing",
    "f": 1,
    "d": "Ein Modell, das Absatz- und Gewinnverlauf eines Produkts über die Phasen Einführung, Wachstum, Reife und Rückgang beschreibt. In der Einführung sind Umsätze niedrig und Kosten hoch, in der Wachstumsphase steigen Umsätze stark, in der Reifephase intensiviert sich der Wettbewerb, und im Rückgang sinken Absatz und Gewinn – die Phase bestimmt jeweils die passende Marketing- und Preisstrategie.",
    "n": [
      [
        "Was macht man in der Reifephase?",
        "Kosten senken, Produkt variieren oder relaunchen, neue Zielgruppen erschließen, Preise verteidigen."
      ],
      [
        "Was ist die Kritik am Modell?",
        "Phasen sind schwer abzugrenzen und nicht naturgegeben; Marketing kann den Verlauf selbst beeinflussen."
      ]
    ],
    "kp": [
      "Modell des Absatz- und Gewinnverlaufs eines Produkts",
      "Phasen: Einführung, Wachstum, Reife, Rückgang",
      "Reife: intensiver Wettbewerb; Rückgang: Absatz und Gewinn sinken",
      "Die Phase bestimmt Marketing- und Preisstrategie"
    ],
    "p": {
      "a": "Modell des Absatz- und Gewinnverlaufs über Einführung, Wachstum, Reife und Rückgang; die Phase bestimmt die passende Marketing- und Preisstrategie.",
      "n": [
        [
          "Was kennzeichnet Einführungs- und Wachstumsphase im Produktlebenszyklus?",
          "Einführung: niedrige Umsätze, hohe Kosten. Wachstum: stark steigende Umsätze."
        ],
        [
          "Was macht man in der Reifephase des Produktlebenszyklus?",
          "Kosten senken, Produkt variieren oder relaunchen, neue Zielgruppen erschließen, Preise verteidigen."
        ],
        [
          "Welche Kritik gibt es am Produktlebenszyklus-Modell?",
          "Phasen sind schwer abzugrenzen und nicht naturgegeben; Marketing kann den Verlauf selbst beeinflussen."
        ]
      ]
    },
    "r": [
      "BCG-Matrix",
      "Marketing für junge Zielgruppen & neue Produkte",
      "Preismanagement"
    ],
    "x": "Smartwatches waren um 2015 in der Einführung (hohe Preise, wenige Käufer), dann im Wachstum. Heute sind sie in der Reifephase: viele Anbieter, sinkende Preise, Differenzierung über Gesundheitsfunktionen."
  },
  {
    "id": "retail-media",
    "t": "Retail Media",
    "c": "marketing",
    "r": ["Performance Marketing", "Digitale Plattformen", "Category Management"],
    "d": "Werbeflächen und -formate, bei denen Handelsunternehmen eigene digitale Kontaktpunkte (z. B. Onlineshop, App) als Werbeflächen an Hersteller und Marken vermarkten. Da die Werbung mit echten Kaufdaten des Händlers direkt am Ort des Kaufs ausgespielt wird, gilt sie als besonders wirksam und ist für den Handel eine zusätzliche, margenstarke Erlösquelle.",
    "x": "Ein Online-Supermarkt verkauft einem Markenhersteller Werbeplätze, die genau dann ausgespielt werden, wenn Kunden nach vergleichbaren Produkten suchen – finanziert über eigene Kaufdaten, die der Supermarkt sonst niemandem weitergeben würde.",
    "n": [
      [
        "Welche Formen von Retail Media gibt es?",
        "Onsite-Formate wie gesponserte Produkte in Suchergebnissen und Banner im eigenen Shop, Offsite-Formate, bei denen Händlerdaten für Werbung auf fremden Websites genutzt werden, sowie In-Store-Formate wie digitale Bildschirme in Filialen."
      ],
      [
        "Welche Kritik gibt es an Retail Media?",
        "Zu viele gesponserte Treffer können Suchergebnisse verzerren und das Einkaufserlebnis verschlechtern. Zudem misst der Händler den Erfolg meist selbst, und Hersteller können sich gedrängt fühlen, Werbebudgets als Teil der Konditionen zu investieren."
      ]
    ],
    "p": {
      "a": "Händler vermarkten eigene digitale Kontaktpunkte (Shop, App) als Werbeflächen an Hersteller – mit echten Kaufdaten am Ort des Kaufs; margenstarke Zusatzerlösquelle.",
      "n": [
        [
          "Welche Formen von Retail Media gibt es?",
          "Onsite (Sponsored Products, Banner im Shop), Offsite (Händlerdaten für Werbung auf fremden Seiten), In-Store (digitale Screens in Filialen)."
        ],
        [
          "Warum gilt Retail Media als besonders wirksam?",
          "Werbung wird mit echten Kaufdaten des Händlers ausgespielt, direkt dort, wo die Kaufentscheidung fällt."
        ],
        [
          "Welche Kritik gibt es an Retail Media?",
          "Zu viele gesponserte Treffer verzerren die Suche; der Händler misst den Erfolg meist selbst; Hersteller fühlen sich zu Budgets als Konditionsbestandteil gedrängt."
        ]
      ]
    },
    "en": 1
  },
  {
    "id": "seo-sea",
    "t": "SEO / SEA",
    "c": "marketing",
    "r": ["Performance Marketing", "Customer Journey", "Generative AI / Large Language Models"],
    "d": "SEO (Search Engine Optimization) umfasst technische Optimierung, Content-Qualität und Backlinks für bessere organische Sichtbarkeit, wirkt aber erst mittel- bis langfristig. SEA (Search Engine Advertising, z. B. Google Ads) erzeugt sofort Sichtbarkeit durch bezahlte Anzeigen, verursacht aber laufende Kosten pro Klick (CPC).",
    "x": "Ein neuer Onlineshop für Fahrradzubehör schaltet zum Start Suchanzeigen auf „Fahrradschloss kaufen“: Bei einem CPC von 0,80 € kosten 1.000 Klicks 800 €, liefern aber sofort Besucher. Parallel veröffentlicht er Ratgeberinhalte, die nach einigen Monaten organisch ranken und dann Besucher ohne Klickkosten bringen.",
    "n": [
      [
        "Was unterscheidet On-Page- und Off-Page-SEO?",
        "On-Page-SEO umfasst Maßnahmen auf der eigenen Website, etwa Inhalte, Seitenstruktur, Ladezeit und Meta-Daten. Off-Page-SEO betrifft externe Signale, vor allem Backlinks von anderen vertrauenswürdigen Websites."
      ],
      [
        "Wovon hängt der CPC bei SEA ab?",
        "Eine Auktion bestimmt die Position; neben dem Gebot zählt die Anzeigenqualität, bei Google Ads der Qualitätsfaktor (u. a. erwartete Klickrate, Anzeigenrelevanz, Landingpage). Hohe Qualität bringt bessere Positionen zu geringeren Klickpreisen; zudem steigt der CPC mit dem Wettbewerb ums Keyword."
      ],
      [
        "Wie verändert generative KI die Suchmaschinenoptimierung?",
        "KI-Antworten direkt in der Suche (z. B. Googles AI Overviews) und Chatbots beantworten viele Fragen ohne Klick auf eine Website (Zero-Click). SEO erweitert sich daher um Generative Engine Optimization (GEO): Inhalte so klar, belegt und strukturiert aufbereiten, dass KI-Systeme sie als Quelle nennen."
      ]
    ],
    "p": {
      "a": "SEO: technische Optimierung, Content, Backlinks für organische Sichtbarkeit – wirkt mittel- bis langfristig. SEA: bezahlte Suchanzeigen, sofort sichtbar, laufende Kosten pro Klick.",
      "n": [
        [
          "Was unterscheidet On-Page- und Off-Page-SEO?",
          "On-Page: Maßnahmen auf der eigenen Seite (Inhalte, Struktur, Ladezeit, Meta-Daten). Off-Page: externe Signale, v. a. Backlinks."
        ],
        [
          "Wovon hängt der CPC bei SEA ab?",
          "Von der Auktion: Gebot plus Anzeigenqualität (Google: Qualitätsfaktor) sowie dem Wettbewerb um das Keyword.",
          [
            [
              "Woraus setzt sich der Qualitätsfaktor bei Google Ads zusammen?",
              "U. a. erwartete Klickrate, Anzeigenrelevanz, Landingpage – hohe Qualität ermöglicht bessere Positionen zu geringerem CPC."
            ]
          ]
        ],
        [
          "Wie verändert generative KI die Suchmaschinenoptimierung (SEO)?",
          "KI-Antworten in der Suche senken Klicks auf Websites (Zero-Click); SEO wird um GEO ergänzt: Inhalte so aufbereiten, dass KI-Systeme sie als Quelle nennen."
        ]
      ]
    }
  },
  {
    "id": "social-commerce",
    "chk": "2026-12",
    "t": "Social Commerce",
    "c": "marketing",
    "r": ["Influencer Marketing", "Digitale Plattformen", "Marketing für junge Zielgruppen & neue Produkte", "Digital Services Act (DSA)"],
    "d": "Der Verkauf von Produkten direkt über soziale Medien, die Einkaufsfunktionen in soziale Interaktionen integrieren, z. B. Shoppable Posts oder TikTok Shop (in Deutschland seit 2025). Nutzer entdecken Produkte eher zufällig im Feed (Impulskauf), weshalb Social Commerce stark auf visuelle Inszenierung, Influencer und nahtlose In-App-Checkout-Prozesse setzt.",
    "x": "Ein kleines Label für handgemachten Schmuck markiert in Kurzvideos die gezeigten Ketten mit Produkt-Tags, sodass Nutzer direkt aus dem Feed kaufen können, ohne den Onlineshop separat aufzurufen. Ergänzend stellt es neue Kollektionen im Livestream vor und beantwortet Fragen in Echtzeit (Live Shopping).",
    "n": [
      [
        "Wie grenzt sich Social Commerce vom klassischen E-Commerce ab?",
        "Klassischer E-Commerce ist überwiegend suchgetrieben: Kunden suchen gezielt ein Produkt. Social Commerce ist entdeckungsgetrieben, Produkte begegnen den Nutzern im Feed und Kaufentscheidungen werden durch Inhalte, Influencer und soziale Bestätigung angestoßen."
      ],
      [
        "Welche Risiken hat Social Commerce für Händler?",
        "Händler werden abhängig von Algorithmen, Gebühren und Regeln der Plattform. Zudem verbleiben Kundendaten und Kundenbeziehung teilweise bei der Plattform statt beim Händler."
      ]
    ],
    "p": {
      "a": "Verkauf direkt über soziale Medien mit integrierten Kauffunktionen, z. B. Shoppable Posts; setzt auf visuelle Inszenierung, Influencer und In-App-Checkout.",
      "n": [
        [
          "Wie grenzt sich Social Commerce vom klassischen E-Commerce ab?",
          "Klassisch suchgetrieben (Kunde sucht gezielt); Social Commerce entdeckungsgetrieben: Produkte begegnen im Feed, Kauf durch Inhalte und soziale Bestätigung."
        ],
        [
          "Welche Risiken hat Social Commerce für Händler?",
          "Abhängigkeit von Algorithmen, Gebühren und Regeln der Plattform.",
          [
            [
              "Warum ist die Datenhoheit im Social Commerce ein Problem?",
              "Kundendaten und Kundenbeziehung bleiben teils bei der Plattform statt beim Händler."
            ]
          ]
        ]
      ]
    },
    "en": 1
  },
  {
    "id": "aida-modell",
    "t": "AIDA-Modell",
    "c": "marketing",
    "r": ["Customer Journey", "Influencer Marketing", "Push- und Pull-Faktoren (Marketing)"],
    "d": "Ein klassisches Stufenmodell der Werbewirkung, das den Weg eines Kunden zur Kaufentscheidung in vier Phasen beschreibt: Attention (Aufmerksamkeit erzeugen), Interest (Interesse wecken), Desire (Kauf- bzw. Besitzwunsch aufbauen) und Action (zur Handlung, meist zum Kauf, bewegen). Es dient als einfache Orientierung für die Gestaltung von Werbebotschaften und Kampagnen entlang dieser Wirkungskette.",
    "x": "Eine Anzeige zieht mit einem auffälligen Bild die Aufmerksamkeit auf sich (Attention), weckt mit der Schlagzeile Interesse an einem neuen Produkt (Interest), baut über Kundenbewertungen den Wunsch danach auf (Desire) und endet mit einem zeitlich befristeten Rabattcode als Handlungsaufforderung (Action).",
    "n": [
      [
        "Welche Kritik gibt es am AIDA-Modell?",
        "Es unterstellt einen linearen, rationalen Ablauf, der bei Impulskäufen oder Low-Involvement-Produkten oft nicht zutrifft. Zudem endet es mit dem Kauf; Erweiterungen wie AIDAS ergänzen deshalb die Zufriedenheit nach dem Kauf (Satisfaction)."
      ],
      [
        "Wie lässt sich AIDA im Online-Marketing messbar machen?",
        "Den Phasen lassen sich Funnel-Kennzahlen zuordnen: Impressionen und Reichweite für Attention, Klickrate und Verweildauer für Interest, Merklisten- oder Warenkorbaktionen für Desire und die Conversion Rate für Action. So lässt sich erkennen, an welcher Stufe Kunden verloren gehen."
      ]
    ],
    "p": {
      "a": "Stufenmodell der Werbewirkung: Attention, Interest, Desire, Action – Orientierung für die Gestaltung von Werbebotschaften entlang der Wirkungskette.",
      "n": [
        [
          "Welche Kritik gibt es am AIDA-Modell?",
          "Unterstellt einen linearen, rationalen Ablauf, der bei Impulskäufen und Low Involvement oft nicht zutrifft; endet mit dem Kauf.",
          [
            [
              "Wie wird das AIDA-Modell über den Kauf hinaus erweitert?",
              "Zu AIDAS: Satisfaction ergänzt die Zufriedenheit nach dem Kauf."
            ]
          ]
        ],
        [
          "Wie lässt sich das AIDA-Modell im Online-Marketing messbar machen?",
          "Funnel-Kennzahlen: Impressionen (Attention), CTR/Verweildauer (Interest), Merkliste/Warenkorb (Desire), Conversion Rate (Action)."
        ]
      ]
    }
  },
  {
    "id": "push-und-pull-faktoren-marketing-",
    "t": "Push- und Pull-Faktoren (Marketing)",
    "c": "marketing",
    "r": ["Push- und Pull-Prinzip (Logistik)", "4P des Marketings", "Marke"],
    "d": "Zwei gegensätzliche Kommunikationsstrategien: Push-Marketing „drückt“ ein Produkt über den Handel zum Kunden, z. B. durch Händler-Verkaufsförderung, Konditionen oder persönlichen Verkauf. Pull-Marketing baut dagegen eine so starke Marke oder Nachfrage auf, dass Kunden das Produkt aktiv nachfragen bzw. selbst zum Anbieter „gezogen“ werden, etwa über Endkundenwerbung, Markenimage, Influencer oder Empfehlungen.",
    "x": "Ein Hersteller, der den Handel mit Rabattaktionen zur Listung überzeugt, betreibt Push-Marketing; wirbt er stattdessen mit einer starken Markenkampagne, sodass Kunden gezielt danach im Laden fragen, ist das Pull-Marketing.",
    "n": [
      [
        "Wann eignet sich eher Push, wann eher Pull?",
        "Push passt bei austauschbaren Low-Involvement-Produkten, Impulskäufen oder neuen Produkten ohne Bekanntheit, bei denen Listung und Verkaufsförderung entscheidend sind. Pull setzt eine starke, differenzierte Marke voraus; in der Praxis werden beide Strategien meist kombiniert."
      ],
      [
        "Wie zeigen sich Push und Pull im Online-Marketing?",
        "Push-Maßnahmen erreichen Kunden aktiv, etwa über Newsletter, Push-Benachrichtigungen oder Display-Werbung. Pull-Maßnahmen wie SEO und Content Marketing setzen dort an, wo Kunden selbst aktiv nach Informationen oder Produkten suchen."
      ]
    ],
    "p": {
      "a": "Push: Hersteller drückt das Produkt über den Handel zum Kunden (Verkaufsförderung, Konditionen, Außendienst). Pull: Endkundenwerbung und Marke erzeugen Nachfrage, die es durch den Handel zieht.",
      "n": [
        [
          "Wann eignet sich im Marketing eher Push, wann eher Pull?",
          "Push: austauschbare Low-Involvement-Produkte, Impulskäufe, neue unbekannte Produkte. Pull: setzt starke, differenzierte Marke voraus; meist kombiniert."
        ],
        [
          "Wie zeigen sich Push und Pull im Online-Marketing?",
          "Push: Newsletter, Push-Benachrichtigungen, Display-Werbung. Pull: SEO, Content Marketing – dort, wo Kunden selbst suchen."
        ]
      ]
    }
  },
  {
    "id": "b2b-vs-b2c-marketing",
    "t": "B2B- vs. B2C-Marketing",
    "c": "marketing",
    "f": 1,
    "d": "B2C richtet sich an viele Endkunden mit eher emotionalen, schnellen Kaufentscheidungen, Massenkommunikation (TV, Social Media, Influencer) und starkem Markenfokus. B2B richtet sich an wenige Geschäftskunden mit rationalen, mehrstufigen Entscheidungen durch ein Buying Center (Einkäufer, Anwender, Entscheider, Beeinflusser), langen Verkaufszyklen und höheren Auftragswerten. Typische Instrumente: persönlicher Vertrieb, Messen, Fachcontent (Whitepaper, Webinare), LinkedIn, Account-Based Marketing, langfristige Kundenbeziehungen.",
    "n": [
      [
        "Was ist ein Buying Center?",
        "Alle Personen, die an einer B2B-Kaufentscheidung beteiligt sind: Initiator, Einkäufer, Entscheider, Nutzer, Beeinflusser, Gatekeeper."
      ],
      [
        "Welche Kanäle passen zum B2B-Marketing?",
        "LinkedIn, Messen, Fachartikel, Webinare, persönlicher Vertrieb und Account-Based Marketing."
      ]
    ],
    "kp": [
      "B2C: viele Endkunden, emotionale, schnelle Kaufentscheidungen",
      "B2C setzt auf Massenkommunikation und starken Markenfokus",
      "B2B: wenige Geschäftskunden, rationale, mehrstufige Entscheidungen",
      "B2B-Entscheidung im Buying Center, lange Verkaufszyklen"
    ],
    "p": {
      "a": "B2C: viele Endkunden, emotionale, schnelle Käufe, Massenkommunikation, Markenfokus. B2B: wenige Geschäftskunden, rationale, mehrstufige Entscheidungen im Buying Center.",
      "n": [
        [
          "Was ist ein Buying Center im B2B-Marketing?",
          "Alle an einer B2B-Kaufentscheidung Beteiligten: Initiator, Einkäufer, Entscheider, Nutzer, Beeinflusser, Gatekeeper."
        ],
        [
          "Welche Kanäle passen zum B2B-Marketing?",
          "LinkedIn, Messen, Fachcontent (Whitepaper, Webinare), persönlicher Vertrieb, Account-Based Marketing."
        ],
        [
          "Wie unterscheiden sich Verkaufszyklus und Auftragswert im B2B von B2C?",
          "B2B: lange Verkaufszyklen, höhere Auftragswerte, langfristige Kundenbeziehungen."
        ]
      ]
    },
    "r": [
      "Marketing für junge Zielgruppen & neue Produkte",
      "Customer Journey",
      "4P des Marketings"
    ],
    "x": "Ein Softwareanbieter für Lagerverwaltung wirbt mit Whitepapern, Fachmessen und persönlichen Demos bei Logistikleitern (B2B). Ein Sneaker-Hersteller setzt auf Instagram, Influencer und limitierte Drops (B2C)."
  },
  {
    "id": "marketing-f-r-junge-zielgruppen-neue-produkte",
    "t": "Marketing für junge Zielgruppen & neue Produkte",
    "c": "marketing",
    "f": 1,
    "d": "Junge Zielgruppen (Gen Z/Alpha) erreicht man mobile-first über Social Media (TikTok, Instagram, YouTube), Influencer und Creator, User Generated Content, Community-Aufbau, Authentizität statt Hochglanz, Nachhaltigkeit und Werte sowie Social Commerce. Für neue Produkte (Einführungsphase im Produktlebenszyklus) gelten: Bekanntheit aufbauen (Launch-Kampagne, PR), Ausprobieren ermöglichen (Sampling, Testaktionen), Early Adopters gezielt ansprechen und Preisstrategie wählen – Penetration (niedriger Einstiegspreis für schnellen Marktanteil) oder Skimming (hoher Einstiegspreis, später senken).",
    "x": "Eine neue Energy-Drink-Marke startet mit TikTok-Creatorn, kostenlosen Samples an Unis und limitierten Drops, um Hype zu erzeugen – klassische TV-Werbung käme bei dieser Zielgruppe kaum an.",
    "n": [
      [
        "Was ist der Unterschied zwischen Penetrations- und Skimming-Strategie?",
        "Penetration: niedriger Einstiegspreis für schnellen Marktanteil. Skimming: hoher Einstiegspreis, der später gesenkt wird, um Zahlungsbereitschaft abzuschöpfen."
      ],
      [
        "Wie misst man den Erfolg einer Social-Media-Kampagne?",
        "Reichweite, Engagement-Rate, Klickrate, Conversion Rate, Kosten pro Akquisition und ROI."
      ]
    ],
    "kp": [
      "Junge Zielgruppen mobile-first über Social Media erreichen",
      "Creator, UGC, Community, Authentizität und Werte nutzen",
      "Neue Produkte: Bekanntheit aufbauen, Ausprobieren ermöglichen",
      "Early Adopters ansprechen; Penetration oder Skimming wählen"
    ],
    "p": {
      "a": "Junge Zielgruppen: mobile-first über Social Media, Creator, UGC, Community, Authentizität, Werte. Neue Produkte: Bekanntheit aufbauen, Testen ermöglichen, Early Adopters, Preisstrategie.",
      "n": [
        [
          "Was ist der Unterschied zwischen Penetrations- und Skimming-Strategie?",
          "Penetration: niedriger Einstiegspreis für schnellen Marktanteil. Skimming: hoher Einstiegspreis, später gesenkt, um Zahlungsbereitschaft abzuschöpfen."
        ],
        [
          "Wie misst man den Erfolg einer Social-Media-Kampagne?",
          "Reichweite, Engagement-Rate, Klickrate, Conversion Rate, Kosten pro Akquisition, ROI."
        ],
        [
          "Wie ermöglicht man bei neuen Produkten das Ausprobieren?",
          "Durch Sampling und Testaktionen; flankiert von Launch-Kampagne und PR für Bekanntheit."
        ]
      ]
    },
    "r": [
      "Influencer Marketing",
      "Social Commerce",
      "Produktlebenszyklus",
      "Gen Z: Anforderungen an den Arbeitsmarkt"
    ]
  },
  {
    "id": "marktsegmentierung-stp",
    "t": "Marktsegmentierung, Targeting, Positionierung (STP)",
    "c": "marketing",
    "d": "Das STP-Modell beschreibt in drei Schritten den Weg vom Gesamtmarkt zum Marketing-Mix. Segmentierung: Der Markt wird in in sich möglichst ähnliche, untereinander verschiedene Kundengruppen geteilt – nach geografischen, soziodemografischen, psychografischen (Werte, Lebensstil) und verhaltensbezogenen Kriterien (Kaufhäufigkeit, Nutzungsanlass, Preissensibilität). Targeting: Das Unternehmen bewertet die Segmente (Größe, Wachstum, Erreichbarkeit, Wettbewerb, Passung zu den eigenen Stärken) und wählt Zielsegmente aus. Positionierung: Es legt fest, wie das Angebot in den Köpfen der Zielgruppe gegenüber dem Wettbewerb wahrgenommen werden soll (z. B. günstigster, nachhaltigster oder schnellster Anbieter). Gute Segmente sind messbar, ausreichend groß, erreichbar und zeitlich stabil.",
    "k": "STP: den Markt in ähnliche Gruppen teilen (Segmentierung), attraktive Segmente auswählen (Targeting) und das eigene Angebot gegenüber dem Wettbewerb im Kopf der Zielgruppe verankern (Positionierung).",
    "x": "Ein Sportartikel-Onlineshop segmentiert nach Sportart und Preissensibilität, wählt ambitionierte Läuferinnen und Läufer zwischen 25 und 45 Jahren als Zielsegment und positioniert sich als Spezialist mit Laufanalyse und schneller Lieferung statt als günstigster Anbieter.",
    "n": [
      [
        "Was ist der Unterschied zwischen Segment und Persona?",
        "Ein Segment ist eine Gruppe nach Kriterien; eine Persona ist eine konkrete, beispielhafte Person, die ein Zielsegment greifbar macht."
      ],
      [
        "Welche Kriterien sind im E-Commerce besonders nützlich?",
        "Verhaltensdaten wie Kaufhäufigkeit, Warenkorbwert und Retourenquote, weil sie direkt messbar sind und Personalisierung erlauben."
      ]
    ],
    "p": {
      "a": "Segmentierung: Markt in ähnliche Gruppen teilen; Targeting: attraktive Segmente wählen; Positionierung: Angebot gegenüber dem Wettbewerb im Kopf der Zielgruppe verankern.",
      "n": [
        [
          "Nach welchen Kriterien segmentiert man im STP-Modell?",
          "Geografisch, soziodemografisch, psychografisch (Werte, Lebensstil), verhaltensbezogen (Kaufhäufigkeit, Anlass, Preissensibilität).",
          [
            [
              "Welche Segmentierungskriterien sind im E-Commerce besonders nützlich?",
              "Verhaltensdaten wie Kaufhäufigkeit, Warenkorbwert, Retourenquote – direkt messbar und für Personalisierung nutzbar."
            ]
          ]
        ],
        [
          "Was macht ein gutes Marktsegment aus?",
          "Messbar, ausreichend groß, erreichbar und zeitlich stabil."
        ],
        [
          "Was ist der Unterschied zwischen Segment und Persona?",
          "Segment: Gruppe nach Kriterien. Persona: konkrete, beispielhafte Person, die ein Zielsegment greifbar macht."
        ]
      ]
    },
    "r": [
      "Persona",
      "4P des Marketings",
      "Marketing für junge Zielgruppen & neue Produkte",
      "B2B- vs. B2C-Marketing"
    ]
  },
  {
    "id": "marktforschung",
    "t": "Marktforschung (primär/sekundär, quantitativ/qualitativ)",
    "c": "marketing",
    "d": "Marktforschung beschafft und analysiert systematisch Informationen über Märkte, Kunden und Wettbewerber als Grundlage für Entscheidungen. Sekundärforschung (Desk Research) wertet vorhandene Daten aus – intern (CRM, Shop-Analytics) oder extern (Statistisches Bundesamt, Branchenstudien); sie ist günstig und schnell, aber nicht passgenau. Primärforschung erhebt neue Daten für die konkrete Frage: quantitativ (standardisierte Befragung, Experiment, A/B-Test – messen, repräsentativ) oder qualitativ (Tiefeninterviews, Fokusgruppen, Beobachtung – verstehen, warum). Typischer Ablauf: Problem definieren, Forschungsdesign wählen, Daten erheben, auswerten und in Maßnahmen übersetzen.",
    "k": "Sekundärforschung nutzt vorhandene Daten, Primärforschung erhebt neue – quantitativ zum Messen (Befragung, A/B-Test), qualitativ zum Verstehen (Interviews, Fokusgruppen).",
    "x": "Ein Onlineshop will wissen, warum viele Kundinnen den Warenkorb abbrechen. Er wertet zuerst seine Shop-Analytics aus (sekundär, intern), führt dann fünf Tiefeninterviews (primär, qualitativ) und prüft die Vermutung „Versandkosten werden zu spät angezeigt“ per A/B-Test mit 20.000 Besuchern (primär, quantitativ).",
    "n": [
      [
        "Was ist ein A/B-Test?",
        "Zwei Varianten, z. B. einer Seite, werden zufällig verschiedenen Nutzergruppen gezeigt; anhand einer Kennzahl wie der Conversion Rate wird gemessen, welche besser funktioniert."
      ],
      [
        "Wann reicht Sekundärforschung?",
        "Für Marktgrößen, Trends und Grundinformationen; für Fragen zum eigenen Angebot oder zur eigenen Zielgruppe braucht man meist Primärdaten."
      ]
    ],
    "p": {
      "a": "Systematische Beschaffung und Analyse von Markt-, Kunden- und Wettbewerbsinfos. Sekundär nutzt vorhandene Daten, primär erhebt neue – quantitativ zum Messen, qualitativ zum Verstehen.",
      "n": [
        [
          "Wann reicht Sekundärforschung?",
          "Für Marktgrößen, Trends, Grundinformationen; für Fragen zum eigenen Angebot oder zur eigenen Zielgruppe braucht man meist Primärdaten."
        ],
        [
          "Wie unterscheiden sich quantitative und qualitative Marktforschung?",
          "Quantitativ: standardisierte Befragung, Experiment, A/B-Test – messen, repräsentativ. Qualitativ: Tiefeninterview, Fokusgruppe, Beobachtung – Warum verstehen."
        ],
        [
          "Was ist ein A/B-Test in der Marktforschung?",
          "Zwei Varianten werden zufällig verschiedenen Nutzergruppen gezeigt; eine Kennzahl wie die Conversion Rate zeigt, welche besser wirkt."
        ]
      ]
    },
    "r": [
      "Persona",
      "Conversion Rate Optimization (CRO)",
      "Marktsegmentierung, Targeting, Positionierung (STP)"
    ]
  },
  {
    "id": "sortimentspolitik",
    "t": "Sortimentspolitik (Breite & Tiefe)",
    "c": "marketing",
    "d": "Die Sortimentspolitik legt fest, welche Waren ein Händler in welcher Auswahl anbietet – die Produktpolitik des Handels. Die Sortimentsbreite gibt an, wie viele Warengruppen oder Produktlinien geführt werden (breit vs. schmal), die Sortimentstiefe, wie viele Artikel, Marken und Varianten es innerhalb einer Warengruppe gibt (tief vs. flach). Das Kernsortiment bringt den Großteil von Umsatz und Profil, das Randsortiment ergänzt es (Zusatz- und Impulskäufe). Entscheidungen sind Sortimentserweiterung (neue Warengruppen, Eigenmarken), Sortimentsvertiefung und Sortimentsbereinigung (Auslistung schwacher Artikel, z. B. nach ABC-Analyse oder Deckungsbeitrag). Zu breite und tiefe Sortimente binden Kapital und Lagerfläche und können Kunden überfordern; zu schmale verlieren Kunden an Wettbewerber. Online ist dank virtueller Regalfläche ein viel tieferes Sortiment möglich (Long Tail), aber nicht jeder gelistete Artikel ist profitabel.",
    "k": "Sortimentsbreite = Zahl der Warengruppen, Sortimentstiefe = Auswahl innerhalb einer Warengruppe; dazu Kern- vs. Randsortiment und Erweiterung, Vertiefung oder Bereinigung.",
    "x": "Ein Fachgeschäft für Laufbedarf führt wenige Warengruppen (schmal), darin aber viele Schuhmodelle in allen Größen und Weiten (tief). Ein Discounter führt wenige Warengruppen mit je wenigen Artikeln (schmal und flach), ein Warenhaus dagegen sehr viele Warengruppen (breit). Der Onlineshop des Fachhändlers ergänzt Nischenmodelle, die im Laden keinen Platz hätten.",
    "tip": "Breite und Tiefe immer an einer konkreten Betriebsform zeigen (Fachgeschäft, Discounter, Warenhaus, eigener Betrieb) und die Kehrseite nennen: Kapitalbindung und Komplexität.",
    "n": [
      [
        "Nach welchen Kriterien bereinigt man ein Sortiment?",
        "Nach Umsatz- und Deckungsbeitragsanteil (ABC-Analyse), Umschlagshäufigkeit, Retourenquote und strategischer Rolle – manche schwachen Artikel bleiben als Verbundartikel oder Profilträger."
      ],
      [
        "Was ist der Unterschied zwischen Kern- und Randsortiment?",
        "Das Kernsortiment prägt das Profil und trägt den Großteil des Umsatzes; das Randsortiment ergänzt es mit Zusatz- und Impulsartikeln, etwa Pflegemittel beim Schuhhändler."
      ]
    ],
    "p": {
      "a": "Entscheidung, welche Waren in welcher Auswahl geführt werden: Breite = Zahl der Warengruppen, Tiefe = Artikel und Varianten je Warengruppe; dazu Kern- und Randsortiment.",
      "n": [
        [
          "Wie bereinigt man ein Sortiment in der Sortimentspolitik?",
          "Schwache Artikel nach Umsatz, Deckungsbeitrag (ABC-Analyse), Umschlag und Retourenquote auslisten – außer sie sind Verbund- oder Profilartikel."
        ],
        [
          "Was unterscheidet Kern- und Randsortiment?",
          "Kernsortiment trägt Profil und Großteil des Umsatzes; Randsortiment ergänzt mit Zusatz- und Impulsartikeln."
        ],
        [
          "Warum kann ein Onlinehändler ein tieferes Sortiment führen als eine Filiale?",
          "Keine physische Regalfläche – Nischenartikel lassen sich listen (Long Tail); Lager und Logistik begrenzen trotzdem die Wirtschaftlichkeit."
        ]
      ]
    },
    "r": [
      "Betriebsformen des Handels",
      "Category Management",
      "ABC-Analyse",
      "Long Tail",
      "Eigenmarke"
    ]
  },
  {
    "id": "handelskennzahlen",
    "t": "Handelskennzahlen (Flächenproduktivität, Rohertrag, Lagerdauer)",
    "c": "marketing",
    "d": "Mit Handelskennzahlen steuern Händler Filialen, Warengruppen und Kanäle. Rohertrag = Nettoumsatz − Wareneinsatz (zu Einstandspreisen); die Rohertragsquote setzt ihn ins Verhältnis zum Umsatz und entspricht der realisierten Handelsspanne. Aus dem Rohertrag müssen alle Handlungskosten und der Gewinn gedeckt werden. Flächenproduktivität = Umsatz / Verkaufsfläche (€ je m²) zeigt, wie gut die teure Fläche genutzt wird; aussagekräftiger ist oft der Rohertrag je m². Lagerumschlagshäufigkeit = Wareneinsatz / durchschnittlicher Lagerbestand, Lagerdauer = 360 / Umschlagshäufigkeit. Personalproduktivität = Umsatz je Vollzeitkraft. Im Onlinehandel kommen Conversion Rate, durchschnittlicher Warenkorbwert, Retourenquote und Kundenakquisitionskosten hinzu; Omnichannel-Händler müssen Online-Umsätze den Filialen fair zuordnen, sonst sinkt deren Flächenproduktivität scheinbar.",
    "k": "Rohertrag = Umsatz − Wareneinsatz; Flächenproduktivität = Umsatz je m²; Lagerdauer = 360 / Umschlagshäufigkeit – dazu online Conversion Rate, Warenkorb und Retourenquote.",
    "x": "Eine Filiale mit 400 m² Verkaufsfläche setzt 1,6 Mio. € netto um, der Wareneinsatz beträgt 1,0 Mio. €. Flächenproduktivität: 4.000 € je m²; Rohertrag 600.000 €, also 1.500 € je m² und eine Rohertragsquote von 37,5 %. Bei einem durchschnittlichen Lagerbestand von 250.000 € liegt die Umschlagshäufigkeit bei 4, die Lagerdauer bei rund 90 Tagen.",
    "n": [
      [
        "Warum ist der Rohertrag je m² aussagekräftiger als der Umsatz je m²?",
        "Hoher Umsatz mit geringer Spanne kann weniger zur Kostendeckung beitragen als niedrigerer Umsatz mit hoher Spanne. Der Rohertrag zeigt, was nach dem Wareneinsatz für Miete, Personal und Gewinn bleibt."
      ],
      [
        "Wie lässt sich die Lagerdauer verkürzen?",
        "Durch bessere Absatzprognosen, kleinere und häufigere Bestellungen, konsequenten Abverkauf von Ladenhütern und Sortimentsbereinigung – das senkt die Kapitalbindung."
      ]
    ],
    "p": {
      "a": "Steuerungsgrößen im Handel: Rohertrag (Umsatz − Wareneinsatz), Flächenproduktivität (Umsatz je m²), Umschlagshäufigkeit und Lagerdauer, online z. B. Conversion Rate und Retourenquote.",
      "n": [
        [
          "Warum ist der Rohertrag je m² besser als der Umsatz je m²?",
          "Er berücksichtigt die Spanne: Es zählt, was nach dem Wareneinsatz für Miete, Personal und Gewinn übrig bleibt."
        ],
        [
          "Wie berechnet man die Lagerdauer als Handelskennzahl?",
          "360 Tage / Umschlagshäufigkeit; die Umschlagshäufigkeit ist Wareneinsatz / durchschnittlicher Lagerbestand."
        ],
        [
          "Welches Problem haben Handelskennzahlen bei Omnichannel?",
          "Online-Umsätze, die die Filiale anstößt (Beratung, Click & Collect), müssen fair zugeordnet werden, sonst wirkt die Fläche schwächer, als sie ist."
        ]
      ]
    },
    "r": [
      "Handelsspanne",
      "Umschlagshäufigkeit",
      "Kennzahl (vorlaufende und nachlaufende)",
      "E-Commerce-KPIs und Geschäftsmodelle",
      "Omnichannel / Unified Commerce"
    ]
  },
  {
    "id": "preisdifferenzierung-dynamic-pricing",
    "chk": "2026-12",
    "t": "Preisdifferenzierung & Dynamic Pricing",
    "c": "marketing",
    "d": "Bei der Preisdifferenzierung verkauft ein Anbieter gleiche oder sehr ähnliche Leistungen zu unterschiedlichen Preisen, um die unterschiedliche Zahlungsbereitschaft der Kunden abzuschöpfen. Formen sind zeitlich (Frühbucher, Happy Hour), räumlich (Länderpreise), personenbezogen (Studierendenrabatt), mengenbezogen (Staffelpreise) und leistungsbezogen (Versionen wie Standard- und Premiumversand). Voraussetzung ist, dass sich die Märkte trennen lassen und Kunden nicht einfach in die günstigere Gruppe wechseln. Dynamic Pricing passt Preise automatisiert und häufig an Nachfrage, Wettbewerbspreise, Lagerbestand oder Tageszeit an; personalisierte Preise gehen noch weiter und richten sich nach Daten über den einzelnen Kunden. Rechtlich muss ein Onlinehändler darauf hinweisen, wenn ein Preis auf Grundlage automatisierter Entscheidungsfindung personalisiert wurde; bei Preisermäßigungen ist der niedrigste Preis der letzten 30 Tage anzugeben (§ 11 PAngV). Risiken sind wahrgenommene Unfairness, Vertrauensverlust und Preiskämpfe zwischen Algorithmen.",
    "k": "Preisdifferenzierung schöpft unterschiedliche Zahlungsbereitschaften ab (zeitlich, räumlich, personell, mengen- oder leistungsbezogen); Dynamic Pricing passt Preise automatisiert an Nachfrage und Wettbewerb an.",
    "x": "Ein Elektronik-Onlineshop senkt den Preis eines Kopfhörers automatisch, sobald ein großer Wettbewerber günstiger wird, und hebt ihn bei knappem Bestand wieder an. Rabattiert er den Kopfhörer zum Black Friday, muss er den niedrigsten Preis der letzten 30 Tage als Bezug angeben.",
    "n": [
      [
        "Welche Voraussetzungen braucht Preisdifferenzierung?",
        "Unterschiedliche Zahlungsbereitschaften, trennbare Teilmärkte und geringe Möglichkeiten zur Arbitrage, also dass Kunden nicht einfach günstig kaufen und weiterverkaufen oder die Gruppe wechseln."
      ],
      [
        "Wo liegt die Grenze von Dynamic Pricing?",
        "Bei Fairness und Vertrauen: Kunden reagieren empfindlich, wenn sie für dasselbe Produkt mehr zahlen als andere. Rechtlich gelten Informationspflichten zu personalisierten Preisen und Preisermäßigungen, kartellrechtlich darf es keine Preisabsprache über Algorithmen geben."
      ],
      [
        "Welche Grade der Preisdifferenzierung unterscheidet man?",
        "1. Grades: Jeder zahlt seine maximale Zahlungsbereitschaft (theoretisches Ideal, am nächsten kommen personalisierte Preise). 2. Grades: Kunden wählen selbst (Selbstselektion), z. B. Mengenrabatte oder Versionen. 3. Grades: Der Anbieter trennt nach beobachtbaren Gruppenmerkmalen, z. B. Studierende, Regionen."
      ]
    ],
    "p": {
      "a": "Gleiche Leistung zu unterschiedlichen Preisen, um verschiedene Zahlungsbereitschaften abzuschöpfen; Dynamic Pricing passt Preise automatisiert an Nachfrage, Wettbewerb und Bestand an.",
      "n": [
        [
          "Welche Formen der Preisdifferenzierung gibt es?",
          "Zeitlich (Frühbucher), räumlich (Länderpreise), personell (Studierendenrabatt), mengenbezogen (Staffelpreise) und leistungsbezogen (Versionen)."
        ],
        [
          "Welche Pflichten gelten bei Dynamic Pricing und Rabatten im Onlinehandel?",
          "Hinweis auf personalisierte Preise aus automatisierter Entscheidung; bei Preisermäßigung Angabe des niedrigsten Preises der letzten 30 Tage (§ 11 PAngV)."
        ],
        [
          "Welches Risiko hat Dynamic Pricing für den Händler?",
          "Wahrgenommene Unfairness und Vertrauensverlust; außerdem Preiskämpfe zwischen Algorithmen, die die Marge drücken."
        ]
      ]
    },
    "r": [
      "Preismanagement",
      "Preiselastizität",
      "Verbraucherschutzrecht",
      "Kartellrecht (GWB) und Abgrenzung zum UWG",
      "Predictive Analytics"
    ]
  }
]);
