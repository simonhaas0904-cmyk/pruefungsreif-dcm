/* Kategorie „projekt“ – 13 Karten. Format: siehe _init.js und docs/INHALTE.md */
TERMS.push(...[
  {
    "id": "agilit-t",
    "t": "Agilität",
    "c": "projekt",
    "r": ["Scrum", "Kanban", "Klassisches vs. Agiles Projektvorgehen"],
    "d": "Die Fähigkeit einer Organisation oder eines Teams, flexibel und iterativ auf Veränderungen zu reagieren, statt starr einem Plan zu folgen. Kernprinzipien sind kurze Iterationen, funktionsübergreifende Teams und kontinuierliches Kundenfeedback; verbreitete agile Rahmenwerke sind Scrum und Kanban.",
    "x": "Ein Onlineshop entwickelt eine neue Checkout-Funktion nicht in einem einjährigen Großprojekt, sondern veröffentlicht alle zwei Wochen eine verbesserte Version. Ein funktionsübergreifendes Team aus Entwicklung, UX und Marketing wertet nach jedem Release Conversion-Daten und Kundenfeedback aus und passt die Prioritäten an.",
    "n": [
      [
        "Auf welches Dokument gehen die Grundwerte agilen Arbeitens zurück?",
        "Auf das Agile Manifest von 2001 mit vier Werten, u. a. Individuen und Interaktionen vor Prozessen und Werkzeugen sowie Reagieren auf Veränderung vor dem Befolgen eines Plans. Die rechten Seiten sind dabei nicht wertlos, die linken werden nur höher gewichtet."
      ],
      [
        "Wo stößt Agilität an Grenzen?",
        "Bei stabilen, gut planbaren Vorhaben oder starken regulatorischen Vorgaben bringt sie wenig Mehrwert. Zudem erfordert sie eine passende Kultur mit Eigenverantwortung; die Skalierung auf große Organisationen (z. B. mit SAFe oder LeSS) ist aufwendig und wird oft nur formal umgesetzt."
      ]
    ],
    "p": {
      "a": "Fähigkeit eines Teams oder einer Organisation, flexibel und iterativ auf Veränderungen zu reagieren statt starr einem Plan zu folgen: kurze Iterationen, cross-funktionale Teams, Kundenfeedback.",
      "n": [
        [
          "Auf welches Dokument gehen die Grundwerte der Agilität zurück?",
          "Agiles Manifest (2001), vier Werte, u. a.: Individuen und Interaktionen vor Prozessen und Werkzeugen; Reagieren auf Veränderung vor Befolgen eines Plans.",
          [
            [
              "Sind Pläne und Prozesse laut Agilem Manifest damit wertlos?",
              "Nein: Die rechten Seiten haben Wert, die linken werden nur höher gewichtet."
            ]
          ]
        ],
        [
          "Wo stößt Agilität an Grenzen?",
          "Bei stabilen, gut planbaren oder stark regulierten Vorhaben; sie braucht eine Kultur der Eigenverantwortung.",
          [
            [
              "Warum ist die Skalierung von Agilität auf große Organisationen schwierig?",
              "Frameworks wie SAFe oder LeSS sind aufwendig und werden oft nur formal eingeführt, ohne Kulturwandel."
            ]
          ]
        ],
        [
          "Welche agilen Rahmenwerke sind verbreitet?",
          "Vor allem Scrum (feste Sprints, Rollen, Events) und Kanban (kontinuierlicher Fluss, WIP-Limits)."
        ]
      ]
    }
  },
  {
    "id": "business-process-model-notation",
    "t": "Business Process Model and Notation (BPMN)",
    "c": "projekt",
    "r": ["Prozess vs. Projekt", "Kaizen / KVP", "Prozesskostenrechnung"],
    "d": "Eine standardisierte grafische Notation (BPMN) zur Modellierung und Dokumentation von Geschäftsprozessen mit definierten Symbolen für Aktivitäten, Ereignisse und Entscheidungen (Gateways). Sie dient als gemeinsame Sprache zwischen Fachabteilung und IT bei Prozessanalyse und Digitalisierung.",
    "x": "Ein Onlinehändler modelliert seinen Retourenprozess in BPMN: Das Startereignis „Retoure eingegangen“ führt zur Aktivität „Ware prüfen“, danach entscheidet ein Gateway, ob die Ware wieder eingelagert oder entsorgt wird. Fachbereich und IT nutzen das Modell anschließend, um die Erstattung automatisiert anzustoßen.",
    "n": [
      [
        "Wozu dienen Pools und Lanes in BPMN?",
        "Pools stellen eigenständige Prozessbeteiligte wie Kunde und Unternehmen dar, Lanes unterteilen einen Pool nach Rollen oder Abteilungen. So wird sichtbar, wer welche Aktivität verantwortet und wo Schnittstellen und Übergaben liegen."
      ],
      [
        "Wie grenzt sich BPMN von der EPK ab?",
        "Die ereignisgesteuerte Prozesskette (EPK, ARIS-Umfeld) ist vor allem im deutschsprachigen Raum verbreitet und eher fachlich orientiert. BPMN ist ein internationaler Standard der OMG und so präzise definiert, dass Modelle auch technisch, etwa in Workflow-Engines, ausgeführt werden können."
      ]
    ],
    "p": {
      "a": "Standardisierte grafische Notation zur Modellierung von Geschäftsprozessen mit Symbolen für Aktivitäten, Ereignisse und Gateways – gemeinsame Sprache von Fachbereich und IT.",
      "n": [
        [
          "Wozu dienen Pools und Lanes in BPMN?",
          "Pools: eigenständige Beteiligte (z. B. Kunde, Unternehmen); Lanes: Rollen/Abteilungen im Pool. Zeigt Verantwortung und Übergaben."
        ],
        [
          "Wie grenzt sich BPMN von der EPK ab?",
          "EPK (ARIS): v. a. im deutschsprachigen Raum, fachlich orientiert. BPMN: internationaler OMG-Standard, präzise genug für die technische Ausführung.",
          [
            [
              "Was bedeutet es, dass BPMN-Modelle ausführbar sind?",
              "Sie können direkt in Workflow-Engines laufen und so Prozesse automatisieren, z. B. eine Erstattung anstoßen."
            ]
          ]
        ],
        [
          "Wofür steht ein Gateway in BPMN?",
          "Für eine Verzweigung oder Zusammenführung des Ablaufs, also eine Entscheidung, z. B. Ware wieder einlagern oder entsorgen."
        ]
      ]
    },
    "en": 1
  },
  {
    "id": "kaizen-kvp",
    "t": "Kaizen / KVP",
    "c": "projekt",
    "r": ["PDCA-Zyklus", "Effizienz vs. Effektivität", "Kanban"],
    "d": "Ein japanisches Konzept der kontinuierlichen Verbesserung in kleinen Schritten, das alle Mitarbeitenden in die stetige Optimierung von Prozessen einbindet, oft über ein betriebliches Vorschlagswesen. Anders als radikale Veränderungen setzt Kaizen auf viele kleine, kontinuierliche Schritte und ist zentraler Baustein des Toyota-Produktionssystems.",
    "x": "In einem Versandlager schlagen Mitarbeitende vor, häufig bestellte Artikel näher an die Packstationen zu legen und Packmaterial vorzusortieren. Viele solcher kleinen Verbesserungen verkürzen die Laufwege und senken nach und nach die Bearbeitungszeit pro Bestellung.",
    "n": [
      [
        "Wie grenzt sich Kaizen von Innovation bzw. Kaikaku ab?",
        "Kaizen steht für viele kleine, kostengünstige Verbesserungen durch die Mitarbeitenden, Kaikaku bzw. Innovation für radikale, sprunghafte Veränderungen, meist durch das Management angestoßen. Beide Ansätze ergänzen sich."
      ],
      [
        "Wo liegen die Grenzen von Kaizen?",
        "Inkrementelle Verbesserung optimiert bestehende Prozesse, schützt aber nicht vor disruptiven Veränderungen des Geschäftsmodells. Außerdem erfordert sie eine Kultur, in der Mitarbeitende Probleme offen ansprechen dürfen und Vorschläge tatsächlich umgesetzt werden."
      ]
    ],
    "p": {
      "a": "Japanisches Konzept der kontinuierlichen Verbesserung in vielen kleinen Schritten unter Einbindung aller Mitarbeitenden; Kernbaustein des Toyota-Produktionssystems.",
      "n": [
        [
          "Wie grenzt sich Kaizen von Kaikaku bzw. Innovation ab?",
          "Kaizen: viele kleine, günstige Verbesserungen durch Mitarbeitende. Kaikaku: radikale, sprunghafte Veränderung, meist vom Management. Beide ergänzen sich."
        ],
        [
          "Wo liegen die Grenzen von Kaizen?",
          "Optimiert Bestehendes, schützt aber nicht vor Disruption des Geschäftsmodells; braucht offene Fehlerkultur und echte Umsetzung von Vorschlägen."
        ],
        [
          "Mit welchem Werkzeug wird Kaizen methodisch umgesetzt?",
          "Mit dem PDCA-Zyklus (Plan-Do-Check-Act) und oft über ein betriebliches Vorschlagswesen."
        ]
      ]
    }
  },
  {
    "id": "kanban",
    "t": "Kanban",
    "c": "projekt",
    "r": ["Scrum", "Agilität", "Push- und Pull-Prinzip (Logistik)"],
    "d": "Ein visuelles Steuerungssystem für Arbeitsabläufe mit Karten und Spalten (z. B. To-do, In Arbeit, Fertig), das den Workflow sichtbar macht. Das Prinzip stammt aus dem Toyota-Produktionssystem (Taiichi Ohno), David J. Anderson übertrug es als Kanban-Methode auf Wissensarbeit; Work-in-Progress-Limits pro Spalte verhindern zu viele parallele Aufgaben, machen Engpässe sichtbar und erhöhen den Durchsatz.",
    "x": "Ein Content-Team eines Onlineshops visualisiert Produkttexte auf einem Board mit den Spalten „To-do“, „In Arbeit“, „Review“ und „Online“ und begrenzt „Review“ auf fünf Karten. Staut sich dort die Arbeit, wird sichtbar, dass die Freigabe der Engpass ist, und das Team hilft dort aus, statt neue Texte zu beginnen.",
    "n": [
      [
        "Wie unterscheidet sich Kanban von Scrum?",
        "Kanban arbeitet im kontinuierlichen Fluss ohne feste Sprints und schreibt keine Rollen vor; gesteuert wird über WIP-Limits und Durchlaufzeiten. Scrum arbeitet in festen Sprints mit definierten Verantwortlichkeiten und Events."
      ],
      [
        "Was bedeutet das Pull-Prinzip in Kanban?",
        "Neue Arbeit wird erst dann gezogen, wenn im nachfolgenden Schritt Kapazität frei ist, statt Aufgaben in das System zu drücken. Das verhindert Überlastung und Zwischenstaus und macht den Fluss planbarer."
      ]
    ],
    "p": {
      "a": "Visuelles Steuerungssystem für Arbeitsabläufe mit Karten und Spalten; aus der Lean-Produktion. WIP-Limits begrenzen parallele Arbeit, zeigen Engpässe und erhöhen den Durchsatz.",
      "n": [
        [
          "Wie unterscheidet sich Kanban von Scrum?",
          "Kanban: kontinuierlicher Fluss ohne Sprints und vorgeschriebene Rollen, Steuerung über WIP-Limits. Scrum: feste Sprints, Verantwortlichkeiten, Events."
        ],
        [
          "Was bedeutet das Pull-Prinzip in Kanban?",
          "Neue Arbeit wird erst gezogen, wenn im nächsten Schritt Kapazität frei ist, statt sie ins System zu drücken.",
          [
            [
              "Welchen Vorteil bringt das Pull-Prinzip in Kanban?",
              "Es verhindert Überlastung und Zwischenstaus und macht den Arbeitsfluss planbarer."
            ]
          ]
        ],
        [
          "Was passiert in Kanban, wenn eine Spalte ihr WIP-Limit erreicht?",
          "Es wird keine neue Arbeit begonnen; das Team hilft am Engpass aus, bis dort wieder Kapazität frei ist."
        ]
      ]
    }
  },
  {
    "id": "klassisches-vs-agiles-projektvorgehen",
    "t": "Klassisches vs. Agiles Projektvorgehen",
    "c": "projekt",
    "r": ["Scrum", "Agilität", "Magisches Dreieck des Projektmanagements", "Netzplantechnik & kritischer Pfad"],
    "d": "Klassisches (Wasserfall-)Projektmanagement plant sequenziell mit festen Phasen im Voraus und eignet sich für Vorhaben mit stabilen Anforderungen. Agiles Vorgehen arbeitet iterativ in kurzen Zyklen mit laufender Anpassung und eignet sich besser für Vorhaben mit hoher Unsicherheit, da es durch kurze Feedbackschleifen schneller reagieren kann.",
    "x": "Der Umzug eines Rechenzentrums mit klar definiertem Umfang und festem Termin eignet sich für ein klassisches, phasenorientiertes Vorgehen. Die Entwicklung einer neuen Shopping-App, deren Funktionen von noch unbekannten Kundenbedürfnissen abhängen, profitiert dagegen von agilen Iterationen mit laufendem Nutzerfeedback.",
    "n": [
      [
        "Wie unterscheidet sich der Umgang mit dem magischen Dreieck?",
        "Klassisch wird meist der Leistungsumfang fixiert und Zeit und Kosten werden daraus geplant. Agil sind Zeit und Budget je Iteration eher fix, während der Umfang flexibel priorisiert wird."
      ],
      [
        "Muss man sich zwischen beiden Ansätzen entscheiden?",
        "Nein, in der Praxis sind hybride Modelle verbreitet, z. B. eine klassische Rahmenplanung mit Meilensteinen und agile Umsetzung in Teilprojekten. Hilfreich für die Wahl ist eine Einordnung nach Unsicherheit von Anforderungen und Lösungsweg, etwa mit der Stacey-Matrix."
      ]
    ],
    "p": {
      "a": "Klassisch (Wasserfall): sequenzielle, vorab geplante Phasen – gut bei stabilen Anforderungen. Agil: iterativ in kurzen Zyklen mit laufender Anpassung – gut bei hoher Unsicherheit.",
      "n": [
        [
          "Wie gehen klassisches und agiles Vorgehen mit dem magischen Dreieck um?",
          "Klassisch: Leistungsumfang fix, Zeit und Kosten werden daraus geplant. Agil: Zeit und Budget je Iteration fix, Umfang wird flexibel priorisiert."
        ],
        [
          "Muss man sich zwischen klassischem und agilem Vorgehen entscheiden?",
          "Nein, hybride Modelle sind verbreitet: klassische Rahmenplanung mit Meilensteinen, agile Umsetzung in Teilprojekten.",
          [
            [
              "Welches Hilfsmittel unterstützt die Wahl zwischen klassisch und agil?",
              "Die Stacey-Matrix: Einordnung nach Unsicherheit von Anforderungen und Lösungsweg."
            ]
          ]
        ],
        [
          "Welche Beispiele passen zu klassischem bzw. agilem Projektvorgehen?",
          "Klassisch: Rechenzentrumsumzug mit festem Umfang und Termin. Agil: neue Shopping-App, deren Funktionen von noch unbekannten Kundenbedürfnissen abhängen."
        ]
      ]
    }
  },
  {
    "id": "pdca-zyklus",
    "t": "PDCA-Zyklus",
    "c": "projekt",
    "r": ["Kaizen / KVP", "CRISP DM", "Controlling"],
    "d": "Plan-Do-Check-Act: ein iterativer Regelkreis zur kontinuierlichen Verbesserung. Plan (Ziel und Maßnahme festlegen), Do (im kleinen Rahmen umsetzen), Check (Ergebnis überprüfen) und Act (bei Erfolg standardisieren, sonst anpassen und erneut durchlaufen) – eng mit dem Kaizen-Gedanken verbunden.",
    "x": "Ein Onlineshop will die Retourenquote bei Schuhen senken (Plan) und testet dafür in einer Produktkategorie eine verbesserte Größenberatung (Do). Nach einigen Wochen wird die Retourenquote mit der Ausgangslage verglichen (Check); bei Erfolg wird die Beratung auf alle Kategorien ausgerollt, sonst angepasst und erneut getestet (Act).",
    "n": [
      [
        "Auf wen geht der PDCA-Zyklus zurück?",
        "Er wird meist W. Edwards Deming zugeschrieben und daher auch Deming-Kreis genannt; er baut auf Arbeiten von Walter Shewhart auf. Deming selbst bevorzugte später die Bezeichnung PDSA mit „Study“ statt „Check“."
      ],
      [
        "Wie grenzt sich PDCA von DMAIC ab?",
        "PDCA ist ein einfacher, universeller Verbesserungskreislauf für viele kleine Schritte. DMAIC (Define, Measure, Analyze, Improve, Control) aus Six Sigma ist stärker daten- und statistikgetrieben und wird eher für komplexe Probleme mit messbaren Prozessabweichungen eingesetzt."
      ]
    ],
    "p": {
      "a": "Iterativer Regelkreis der kontinuierlichen Verbesserung: Plan (Ziel, Maßnahme), Do (klein umsetzen), Check (prüfen), Act (standardisieren oder anpassen und neu durchlaufen).",
      "n": [
        [
          "Auf wen geht der PDCA-Zyklus zurück?",
          "Meist W. Edwards Deming zugeschrieben („Deming-Kreis“), aufbauend auf Walter Shewhart.",
          [
            [
              "Welche Bezeichnung bevorzugte Deming später für den PDCA-Zyklus?",
              "PDSA – „Study“ statt „Check“."
            ]
          ]
        ],
        [
          "Wie grenzt sich PDCA von DMAIC ab?",
          "PDCA: einfacher, universeller Kreislauf für kleine Schritte. DMAIC (Six Sigma): daten- und statistikgetrieben, für komplexe Probleme mit messbaren Prozessabweichungen."
        ],
        [
          "Wie hängen PDCA-Zyklus und Kaizen zusammen?",
          "PDCA ist das methodische Werkzeug, mit dem die kleinen Kaizen-Verbesserungen geplant, getestet und standardisiert werden."
        ]
      ]
    }
  },
  {
    "id": "prozess-vs-projekt",
    "t": "Prozess vs. Projekt",
    "c": "projekt",
    "f": 1,
    "d": "Ein Prozess ist eine Folge wiederkehrender, standardisierter Tätigkeiten, die aus definierten Inputs mithilfe von Ressourcen einen definierten Output für einen Kunden erzeugen, z. B. eine Bestellabwicklung; Prozesse werden häufig in Kern-, Unterstützungs- und Führungsprozesse unterteilt und mit Notationen wie BPMN modelliert. Ein Projekt ist dagegen einmalig, zeitlich begrenzt und verfolgt ein konkretes, neuartiges Ziel mit eigenem Budget und eigenen Ressourcen, z. B. die Einführung eines neuen Onlineshops; die zentralen, oft gegenläufigen Stellgrößen eines Projekts fasst das Projektdreieck aus Zeit, Kosten und Leistung zusammen.",
    "n": [
      [
        "Was ist das magische Dreieck im Projektmanagement?",
        "Zeit, Kosten und Leistung bzw. Qualität hängen voneinander ab – ändert man eine Größe, verschieben sich die anderen."
      ],
      [
        "Was ist Prozessmanagement?",
        "Die Gestaltung, Steuerung und laufende Verbesserung wiederkehrender Abläufe, z. B. mit BPMN-Modellierung und Kennzahlen."
      ]
    ],
    "kp": [
      "Prozess: wiederkehrende, standardisierte Tätigkeiten",
      "Prozess wandelt definierte Inputs in Output für Kunden um",
      "Projekt: einmalig, befristet, mit neuartigem Ziel",
      "Projekt hat eigenes Budget und eigene Ressourcen",
      "Projektdreieck: Zeit, Kosten, Leistung"
    ],
    "p": {
      "a": "Prozess: wiederkehrende, standardisierte Tätigkeiten, die aus Inputs einen Output für Kunden erzeugen. Projekt: einmalig, befristet, neuartiges Ziel mit eigenem Budget und Ressourcen.",
      "n": [
        [
          "Was ist das magische Dreieck im Projektmanagement?",
          "Zeit, Kosten und Leistung bzw. Qualität hängen voneinander ab – ändert man eine Größe, verschieben sich die anderen."
        ],
        [
          "Was ist Prozessmanagement?",
          "Gestaltung, Steuerung und laufende Verbesserung wiederkehrender Abläufe, z. B. mit BPMN-Modellierung und Kennzahlen."
        ],
        [
          "Welche Beispiele aus dem Onlinehandel zeigen Prozess und Projekt?",
          "Prozess: tägliche Bestellabwicklung. Projekt: Umzug des Shops auf ein neues Shopsystem bis zu einem festen Termin mit festem Budget."
        ]
      ]
    },
    "r": [
      "Schnittstellenmanagement (Abteilungen)",
      "Business Process Model and Notation (BPMN)",
      "Klassisches vs. Agiles Projektvorgehen",
      "PDCA-Zyklus"
    ],
    "x": "Die tägliche Bestellabwicklung eines Onlineshops ist ein Prozess. Der Umzug des Shops auf ein neues Shopsystem bis zum 1. März mit 80.000 € Budget ist ein Projekt."
  },
  {
    "id": "scrum",
    "t": "Scrum",
    "c": "projekt",
    "r": ["Agilität", "Kanban", "Klassisches vs. Agiles Projektvorgehen", "Magisches Dreieck des Projektmanagements"],
    "d": "Ein agiles Rahmenwerk (Scrum Guide 2020) mit drei Verantwortlichkeiten – Product Owner, Scrum Master und Developers –, festen Zeitboxen (Sprints von höchstens einem Monat) und fünf Events: Sprint, Sprint Planning, Daily Scrum, Sprint Review und Sprint Retrospective. Artefakte sind Product Backlog, Sprint Backlog und Inkrement, jeweils mit einem Commitment: Produktziel, Sprint-Ziel und Definition of Done. Aus dem priorisierten Product Backlog wählt das Scrum Team im Sprint Planning die Arbeit für den Sprint und legt ein Sprint-Ziel fest.",
    "x": "Ein Entwicklungsteam arbeitet in zweiwöchigen Sprints, trifft sich jeden Morgen zum 15-minütigen Daily Scrum und präsentiert am Ende jedes Sprints der Product Ownerin und den Stakeholdern ein nutzbares Inkrement im Sprint Review.",
    "n": [
      [
        "Was ist die Definition of Done?",
        "Eine gemeinsame, verbindliche Beschreibung der Qualitätskriterien, die ein Inkrement erfüllen muss, um als fertig zu gelten. Sie schafft Transparenz und verhindert, dass halbfertige Arbeit im Sprint Review präsentiert wird."
      ],
      [
        "Wo liegen die Grenzen von Scrum?",
        "Scrum eignet sich vor allem für komplexe Produktentwicklung mit unsicheren Anforderungen, weniger für Routine- oder stark unterbrechungsgetriebene Arbeit, für die Kanban oft besser passt. Bei mehreren Teams an einem Produkt sind zusätzliche Skalierungsansätze wie Nexus, LeSS oder SAFe nötig."
      ]
    ],
    "p": {
      "a": "Agiles Rahmenwerk (Scrum Guide 2020): Product Owner, Scrum Master, Developers; Sprints von max. einem Monat; Events Planning, Daily, Review, Retro; Artefakte Product/Sprint Backlog, Inkrement.",
      "n": [
        [
          "Was ist die Definition of Done in Scrum?",
          "Gemeinsame, verbindliche Qualitätskriterien, die ein Inkrement erfüllen muss, um als fertig zu gelten.",
          [
            [
              "Wozu dient die Definition of Done im Sprint Review?",
              "Sie schafft Transparenz und verhindert, dass halbfertige Arbeit präsentiert wird."
            ]
          ]
        ],
        [
          "Wo liegen die Grenzen von Scrum?",
          "Geeignet für komplexe Produktentwicklung mit unsicheren Anforderungen, weniger für Routine- oder unterbrechungsgetriebene Arbeit – dort passt oft Kanban.",
          [
            [
              "Was braucht man, wenn mehrere Scrum-Teams an einem Produkt arbeiten?",
              "Skalierungsansätze wie Nexus, LeSS oder SAFe."
            ]
          ]
        ],
        [
          "Was geschieht im Sprint Planning bei Scrum?",
          "Das Scrum Team wählt aus dem priorisierten Product Backlog die Arbeit für den Sprint und legt ein Sprint-Ziel fest."
        ]
      ]
    }
  },
  {
    "id": "effizienz-vs-effektivit-t",
    "t": "Effizienz vs. Effektivität",
    "c": "projekt",
    "r": ["Kaizen / KVP", "Leadership vs. Management", "Balanced Scorecard"],
    "d": "Effektivität bedeutet, die richtigen Dinge zu tun – also das gesetzte Ziel tatsächlich zu erreichen. Effizienz bedeutet dagegen, die Dinge richtig zu tun – also ein Ziel mit einem möglichst günstigen Verhältnis von Ergebnis zu eingesetzten Ressourcen (Zeit, Kosten, Material) zu erreichen; ein Projekt kann effektiv, aber ineffizient sein, wenn das Ziel erreicht wird, dabei aber unnötig viele Ressourcen verbraucht werden.",
    "x": "Ein Entwicklungsteam setzt eine neue Wunschlistenfunktion für einen Onlineshop termingerecht und unter Budget um (effizient), die von Kundinnen und Kunden aber kaum genutzt wird (nicht effektiv). Umgekehrt erreicht ein anderes Team das Ziel einer höheren Conversion-Rate, benötigt dafür aber doppelt so viel Budget wie geplant (effektiv, aber ineffizient).",
    "n": [
      [
        "Was hat im Zweifel Vorrang?",
        "Nach Peter Drucker die Effektivität: Es nützt wenig, die falschen Dinge sehr effizient zu tun. Erst wenn klar ist, dass das Ziel richtig gewählt ist, lohnt die Optimierung der Effizienz."
      ],
      [
        "Wie lassen sich beide Größen messen?",
        "Effektivität über den Zielerreichungsgrad, also das Verhältnis von erreichtem zu geplantem Ergebnis. Effizienz über das Verhältnis von Output zu Input, z. B. als Produktivität oder Wirtschaftlichkeit."
      ]
    ],
    "p": {
      "a": "Effektivität: die richtigen Dinge tun, also das Ziel erreichen. Effizienz: die Dinge richtig tun, also mit günstigem Verhältnis von Ergebnis zu Ressourceneinsatz.",
      "n": [
        [
          "Was hat bei Effizienz vs. Effektivität im Zweifel Vorrang?",
          "Nach Peter Drucker die Effektivität: Die falschen Dinge effizient zu tun, nützt wenig. Erst bei richtigem Ziel lohnt Effizienzoptimierung."
        ],
        [
          "Wie lassen sich Effizienz und Effektivität messen?",
          "Effektivität: Zielerreichungsgrad (erreichtes zu geplantem Ergebnis). Effizienz: Output zu Input, z. B. Produktivität oder Wirtschaftlichkeit."
        ],
        [
          "Kann ein Projekt effizient, aber nicht effektiv sein?",
          "Ja: z. B. eine Wunschlistenfunktion termin- und budgetgerecht umgesetzt, die aber kaum genutzt wird."
        ]
      ]
    }
  },
  {
    "id": "schnittstellenmanagement-abteilungen-",
    "t": "Schnittstellenmanagement (Abteilungen)",
    "c": "projekt",
    "f": 1,
    "d": "Schnittstellen entstehen überall dort, wo Arbeit von einer Abteilung an eine andere übergeben wird (z. B. Vertrieb → Einkauf → Lager → Buchhaltung). Typische Probleme: Informationsverlust, Wartezeiten, unklare Verantwortung, Silodenken, Medienbrüche. Lösungsansätze: prozessorientierte statt rein funktionaler Organisation, klare Verantwortlichkeiten (z. B. RACI-Matrix), integrierte IT-Systeme (ERP, Warenwirtschaft), definierte Übergaben und SLAs, cross-funktionale Teams, regelmäßige Abstimmungsroutinen.",
    "x": "Verkauft der Vertrieb Ware, die laut Warenwirtschaft nicht mehr auf Lager ist, liegt ein Schnittstellenproblem vor. Ein gemeinsames ERP-System mit Echtzeitbestand und einem klaren Prozess für Lieferterminzusagen löst es.",
    "n": [
      [
        "Was ist eine RACI-Matrix?",
        "Eine Tabelle, die je Aufgabe festlegt, wer verantwortlich ist (Responsible), wer entscheidet (Accountable), wer konsultiert (Consulted) und wer informiert wird (Informed)."
      ],
      [
        "Gib ein Beispiel aus dem Handel.",
        "Marketing plant eine Aktion, ohne den Einkauf einzubinden – die Ware fehlt. Lösung: gemeinsamer Aktionskalender und definierte Freigaben."
      ]
    ],
    "kp": [
      "Schnittstellen entstehen bei Übergaben zwischen Abteilungen",
      "Probleme: Informationsverlust, Wartezeiten, unklare Verantwortung",
      "Lösung: prozessorientierte Organisation, klare Verantwortlichkeiten",
      "Hilfsmittel: integrierte IT-Systeme, SLAs, Abstimmungsroutinen"
    ],
    "p": {
      "a": "Steuerung der Übergaben zwischen Abteilungen, wo Informationsverlust, Wartezeiten, unklare Verantwortung, Silodenken und Medienbrüche drohen.",
      "n": [
        [
          "Welche Lösungsansätze gibt es im Schnittstellenmanagement?",
          "Prozess- statt Funktionsorientierung, klare Verantwortlichkeiten (RACI), integrierte IT (ERP), definierte Übergaben/SLAs, cross-funktionale Teams."
        ],
        [
          "Was ist eine RACI-Matrix?",
          "Tabelle, die je Aufgabe festlegt: Responsible (führt aus), Accountable (entscheidet), Consulted (wird konsultiert), Informed (wird informiert)."
        ],
        [
          "Welches typische Schnittstellenproblem gibt es im Handel?",
          "Marketing plant eine Aktion ohne den Einkauf – die Ware fehlt. Lösung: gemeinsamer Aktionskalender und definierte Freigaben."
        ]
      ]
    },
    "r": [
      "Prozess vs. Projekt",
      "Warenwirtschaftssystem",
      "Business Process Model and Notation (BPMN)"
    ]
  },
  {
    "id": "magisches-dreieck-projektmanagement",
    "t": "Magisches Dreieck des Projektmanagements",
    "c": "projekt",
    "f": 2,
    "d": "Das magische Dreieck beschreibt die drei konkurrierenden Zielgrößen jedes Projekts: Leistung bzw. Qualität (Umfang und Güte des Ergebnisses), Zeit (Termine) und Kosten (Budget). „Magisch“ heißt es, weil sich nicht alle drei gleichzeitig optimieren lassen: Wer mehr Leistung in kürzerer Zeit will, braucht mehr Budget; wer Kosten kürzt, muss bei Umfang oder Termin nachgeben. Projektmanagement bedeutet deshalb, die Zielgrößen zu Projektbeginn mit dem Auftraggeber zu priorisieren und Änderungen (Change Requests) immer in ihrer Wirkung auf die anderen Ecken zu bewerten. Erweiterungen trennen Umfang und Qualität zum „Teufelsquadrat“ (Sneed) oder ergänzen Kundenzufriedenheit und Risiko. In agilen Projekten wird die Logik umgedreht: Zeit (Sprints) und Kosten (Team) sind fest, der Leistungsumfang ist variabel und wird nach Wert priorisiert.",
    "k": "Leistung/Qualität, Zeit und Kosten konkurrieren: Ändert man eine Ecke, verschieben sich die anderen – im agilen Vorgehen sind Zeit und Kosten fest, der Umfang variabel.",
    "x": "Beim Relaunch eines Onlineshops soll der Go-live vor dem Weihnachtsgeschäft liegen (Zeit fest). Als der Kunde zusätzlich eine App-Anbindung wünscht, gibt es nur zwei Wege: mehr Budget für zusätzliche Entwickler oder die App in eine zweite Projektphase verschieben (Umfang reduzieren).",
    "tip": "Nicht nur die drei Ecken aufzählen, sondern an einem Change Request durchspielen, was die Änderung einer Größe für die anderen bedeutet – und den Bogen zum agilen Vorgehen schlagen.",
    "n": [
      [
        "Wie verändert sich das magische Dreieck im agilen Projekt?",
        "Es wird umgedreht: Zeit und Kosten sind durch Sprints und festes Team vorgegeben, der Leistungsumfang ist variabel und wird über das priorisierte Backlog gesteuert."
      ],
      [
        "Was ist das Teufelsquadrat nach Sneed?",
        "Eine Erweiterung, die Quantität (Umfang) und Qualität getrennt betrachtet; die Fläche des Quadrats steht für die begrenzte Produktivität des Teams."
      ]
    ],
    "kp": [
      "Drei Zielgrößen: Leistung/Qualität, Zeit und Kosten",
      "Nicht alle drei lassen sich gleichzeitig optimieren",
      "Änderungen immer in ihrer Wirkung auf die anderen Ecken bewerten",
      "Agil: Zeit und Kosten fest, Umfang variabel"
    ],
    "p": {
      "a": "Leistung/Qualität, Zeit und Kosten eines Projekts konkurrieren; verändert man eine Größe, verschieben sich die anderen. Projektleitung heißt, sie zu priorisieren.",
      "n": [
        [
          "Wie verändert sich das magische Dreieck im agilen Projekt?",
          "Umgedreht: Zeit und Kosten sind durch Sprints und Team fest, der Leistungsumfang ist variabel und wird über das Backlog gesteuert."
        ],
        [
          "Wie geht man mit einem Change Request im magischen Dreieck um?",
          "Wirkung auf Termin und Budget bewerten und mit dem Auftraggeber entscheiden: mehr Budget, späterer Termin oder Umfang an anderer Stelle kürzen."
        ],
        [
          "Was ist das Teufelsquadrat als Erweiterung des magischen Dreiecks?",
          "Sneed trennt Umfang und Qualität; die Fläche steht für die begrenzte Produktivität des Teams."
        ]
      ]
    },
    "r": [
      "Klassisches vs. Agiles Projektvorgehen",
      "Scrum",
      "Prozess vs. Projekt",
      "Budgetierung",
      "Netzplantechnik & kritischer Pfad"
    ]
  },
  {
    "id": "netzplantechnik-kritischer-pfad",
    "t": "Netzplantechnik & kritischer Pfad",
    "c": "projekt",
    "d": "Ein Netzplan stellt die Vorgänge eines Projekts mit Dauer und Abhängigkeiten grafisch dar, in der Praxis meist als Vorgangsknotennetz. In der Vorwärtsrechnung ermittelt man für jeden Vorgang den frühesten Anfang (FAZ) und das früheste Ende (FEZ = FAZ + Dauer); das größte FEZ ist die Projektdauer. In der Rückwärtsrechnung folgen spätestes Ende (SEZ) und spätester Anfang (SAZ = SEZ − Dauer). Der Gesamtpuffer (SAZ − FAZ) zeigt, wie weit sich ein Vorgang verschieben darf, ohne das Projektende zu gefährden; der freie Puffer (FAZ des Nachfolgers − eigenes FEZ), wie weit, ohne den Nachfolger zu verschieben. Der kritische Pfad ist die Kette der Vorgänge ohne Puffer: Jede Verzögerung dort verlängert das ganze Projekt. Deshalb konzentriert sich die Steuerung auf diese Vorgänge, und eine Verkürzung des Projekts gelingt nur dort (z. B. durch zusätzliche Ressourcen oder Parallelisieren).",
    "k": "Der Netzplan berechnet aus Dauern und Abhängigkeiten früheste und späteste Termine; Vorgänge ohne Puffer bilden den kritischen Pfad, der die Projektdauer bestimmt.",
    "x": "Shop-Relaunch: Konzept (5 Tage) → danach parallel Design (10 Tage) und Backend (15 Tage) → Test (5 Tage), der beide braucht. Projektdauer 25 Tage; kritischer Pfad Konzept–Backend–Test. Das Design hat 5 Tage Puffer – eine Verzögerung um 3 Tage ist unkritisch, beim Backend verschiebt jeder Tag den Go-live.",
    "n": [
      [
        "Was unterscheidet Gesamtpuffer und freien Puffer?",
        "Der Gesamtpuffer gibt an, wie weit sich ein Vorgang verschieben darf, ohne das Projektende zu gefährden; der freie Puffer, wie weit, ohne den frühesten Beginn des Nachfolgers zu verschieben."
      ],
      [
        "Wie verkürzt man ein Projekt mit Netzplan?",
        "Nur durch Verkürzung von Vorgängen auf dem kritischen Pfad, etwa mit zusätzlichen Ressourcen oder durch Parallelisieren. Dabei kann ein anderer Pfad kritisch werden."
      ]
    ],
    "p": {
      "a": "Grafische Darstellung der Vorgänge mit Dauer und Abhängigkeiten; Vorwärts- und Rückwärtsrechnung liefern Termine und Puffer, der kritische Pfad hat keinen Puffer.",
      "n": [
        [
          "Was ist der kritische Pfad im Netzplan?",
          "Die Kette der Vorgänge ohne Puffer; jede Verzögerung dort verlängert das gesamte Projekt.",
          [
            [
              "Wie verkürzt man ein Projekt über den kritischen Pfad?",
              "Vorgänge auf dem kritischen Pfad beschleunigen, etwa durch mehr Ressourcen oder Parallelisieren; dann kann ein anderer Pfad kritisch werden."
            ]
          ]
        ],
        [
          "Wie berechnet man im Netzplan den Gesamtpuffer?",
          "Spätester Anfang minus frühester Anfang (SAZ − FAZ) bzw. SEZ − FEZ."
        ]
      ]
    },
    "r": [
      "Magisches Dreieck des Projektmanagements",
      "Klassisches vs. Agiles Projektvorgehen",
      "Business Process Model and Notation (BPMN)"
    ]
  },
  {
    "id": "stakeholderanalyse",
    "t": "Stakeholderanalyse",
    "c": "projekt",
    "d": "Die Stakeholderanalyse ermittelt alle Personen und Gruppen, die ein Projekt oder eine Entscheidung beeinflussen können oder davon betroffen sind – intern (Geschäftsführung, Fachabteilungen, Betriebsrat, Mitarbeitende) und extern (Kunden, Lieferanten, Behörden, Öffentlichkeit). Sie läuft in drei Schritten: identifizieren, bewerten (Einfluss bzw. Macht, Interesse bzw. Betroffenheit, Haltung zum Projekt) und Maßnahmen ableiten. Häufig wird eine Macht-Interesse-Matrix genutzt: hohe Macht und hohes Interesse – eng einbinden; hohe Macht, geringes Interesse – zufriedenstellen; geringe Macht, hohes Interesse – regelmäßig informieren; geringe Macht und geringes Interesse – beobachten. Ergebnis ist ein Kommunikationsplan. Die Analyse muss im Projektverlauf aktualisiert werden, weil sich Haltungen ändern; früh erkannte Widerstände lassen sich besser bearbeiten als spät auftretende.",
    "k": "Stakeholder identifizieren, nach Macht, Interesse und Haltung bewerten und daraus Einbindung und Kommunikation ableiten – etwa mit der Macht-Interesse-Matrix.",
    "x": "Ein Händler führt Self-Checkout-Kassen ein. Geschäftsführung (hohe Macht, hohes Interesse) sitzt im Lenkungskreis; der Betriebsrat hat bei technischen Einrichtungen zur Leistungs- und Verhaltenskontrolle ein Mitbestimmungsrecht und wird früh eingebunden; Kassenkräfte (hohes Interesse) werden regelmäßig informiert und geschult; Stammkunden werden über Befragungen beobachtet.",
    "n": [
      [
        "Warum gehört der Betriebsrat in fast jede Stakeholderanalyse?",
        "Weil er bei vielen betrieblichen Veränderungen Mitbestimmungs- oder Informationsrechte hat, etwa bei technischen Einrichtungen zur Leistungs- oder Verhaltenskontrolle. Wer ihn spät einbindet, riskiert Verzögerungen."
      ],
      [
        "Wie geht man mit Stakeholdern um, die viel Macht, aber wenig Interesse haben?",
        "Zufriedenstellen: knapp und gezielt informieren, nicht mit Details belasten, aber so einbinden, dass sie nicht plötzlich zu Gegnern werden."
      ]
    ],
    "p": {
      "a": "Erfasst alle Personen und Gruppen, die ein Projekt beeinflussen oder davon betroffen sind, bewertet Macht, Interesse und Haltung und leitet Einbindung und Kommunikation ab.",
      "n": [
        [
          "Wie ist die Macht-Interesse-Matrix der Stakeholderanalyse aufgebaut?",
          "Hohe Macht/hohes Interesse: eng einbinden; hohe Macht/wenig Interesse: zufriedenstellen; wenig Macht/hohes Interesse: informieren; sonst beobachten."
        ],
        [
          "Warum muss die Stakeholderanalyse im Projekt aktualisiert werden?",
          "Haltungen und Einfluss ändern sich im Verlauf; früh erkannte Widerstände lassen sich leichter bearbeiten."
        ]
      ]
    },
    "r": [
      "Change Management",
      "Betriebsrat und Mitbestimmung (BetrVG)",
      "Schnittstellenmanagement (Abteilungen)",
      "Magisches Dreieck des Projektmanagements"
    ]
  }
]);
