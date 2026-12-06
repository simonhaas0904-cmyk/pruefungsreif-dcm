/* Kategorie „digital“ – 13 Karten. Format: siehe _init.js und docs/INHALTE.md */
TERMS.push(...[
  {
    "id": "ai-agents-agentic-ai",
    "t": "AI Agents / Agentic AI",
    "c": "digital",
    "f": 1,
    "d": "KI-Systeme, die eigenständig Ziele verfolgen, Zwischenschritte planen und Werkzeuge bzw. Aktionen nutzen, statt nur auf einzelne Prompts zu antworten. Im Gegensatz zu einem klassischen Chatbot kann ein Agent mehrere Schritte selbstständig ausführen, oft in einer Schleife aus Planen, Handeln und Beobachten der Ergebnisse, bis das Ziel erreicht ist.",
    "n": [
      [
        "Was ist der Unterschied zu einem Chatbot?",
        "Ein Chatbot antwortet auf Fragen; ein Agent plant mehrere Schritte und führt selbstständig Aktionen in anderen Systemen aus."
      ],
      [
        "Welche Risiken haben Agenten?",
        "Fehler pflanzen sich über mehrere Schritte fort, Zugriffsrechte müssen begrenzt werden, Verantwortung und Nachvollziehbarkeit müssen geklärt sein."
      ]
    ],
    "kp": [
      "KI-Systeme, die eigenständig Ziele verfolgen",
      "Sie planen Zwischenschritte und nutzen Werkzeuge bzw. Aktionen",
      "Ablauf als Schleife: Planen, Handeln, Beobachten",
      "Anders als Chatbot: mehrere Schritte selbstständig bis zum Ziel"
    ],
    "p": {
      "a": "KI-Systeme, die eigenständig Ziele verfolgen, Schritte planen und Werkzeuge nutzen, in einer Schleife aus Planen, Handeln, Beobachten, bis das Ziel erreicht ist.",
      "n": [
        [
          "Was unterscheidet einen AI Agent von einem Chatbot?",
          "Ein Chatbot antwortet auf Fragen; ein Agent plant mehrere Schritte und führt selbstständig Aktionen in anderen Systemen aus."
        ],
        [
          "Welche Risiken haben AI Agents?",
          "Fehler pflanzen sich über Schritte fort; Zugriffsrechte müssen begrenzt, Verantwortung und Nachvollziehbarkeit geklärt sein."
        ],
        [
          "Wie könnte ein AI Agent im Kundenservice eines Onlineshops arbeiten?",
          "Er prüft bei „Paket nicht angekommen“ selbst die Sendungsverfolgung, löst Ersatzlieferung aus und informiert den Kunden."
        ]
      ]
    },
    "r": [
      "Generative AI / Large Language Models",
      "EU AI Act",
      "KI und der Arbeitsplatz der Zukunft"
    ],
    "x": "Ein Kundenservice-Agent erhält die Nachricht „Mein Paket ist nicht angekommen“, prüft selbstständig die Sendungsverfolgung, erkennt den Verlust, löst eine Ersatzlieferung im Shop-System aus und informiert den Kunden – ohne dass ein Mensch eingreift.",
    "en": 1
  },
  {
    "id": "big-data-4vs",
    "t": "Big Data / 4Vs",
    "c": "digital",
    "r": ["Strukturierte und unstrukturierte Daten", "Predictive Analytics", "CRISP DM", "Datenschutz-Grundverordnung (DSGVO)"],
    "d": "Große, komplexe Datenmengen, ursprünglich mit drei V (Doug Laney, 2001) und heute meist mit vier V beschrieben: Volume (Menge), Velocity (Geschwindigkeit von Entstehung und Verarbeitung), Variety (Vielfalt der Formate) und Veracity (Verlässlichkeit/Qualität der Daten). Teils wird noch „Value“ als fünftes V ergänzt, das den wirtschaftlichen Nutzen der Daten betont.",
    "x": "Die Kassendaten aller Filialen einer Handelskette in Echtzeit (Velocity), aus Text-, Bild- und Transaktionsdaten (Variety), im Terabyte-Bereich (Volume) mit teils fehlerhaften Einträgen (Veracity) sind ein typisches Beispiel für Big Data im Handel.",
    "n": [
      [
        "Warum ist gerade Veracity kritisch?",
        "Große Datenmengen nützen wenig, wenn sie fehlerhaft, unvollständig oder verzerrt sind („garbage in, garbage out“). Deshalb braucht Big Data Datenbereinigung, klare Verantwortlichkeiten und Data Governance."
      ],
      [
        "Welche rechtlichen Grenzen gelten für Big Data?",
        "Sobald personenbezogene Daten verarbeitet werden, greift die DSGVO mit Rechtsgrundlage, Zweckbindung und Datenminimierung. Das steht im Spannungsfeld zum Big-Data-Ansatz, Daten möglichst umfassend und „auf Vorrat“ zu sammeln; Anonymisierung kann den Konflikt entschärfen."
      ]
    ],
    "p": {
      "a": "Große, komplexe Datenmengen, beschrieben durch Volume, Velocity, Variety und Veracity; teils ergänzt um Value als wirtschaftlichen Nutzen.",
      "n": [
        [
          "Warum ist bei Big Data gerade Veracity kritisch?",
          "Fehlerhafte, unvollständige oder verzerrte Daten entwerten jede Menge („garbage in, garbage out“).",
          [
            [
              "Wie sichert man bei Big Data die Datenqualität?",
              "Durch Datenbereinigung, klare Verantwortlichkeiten und Data Governance."
            ]
          ]
        ],
        [
          "Welche rechtlichen Grenzen gelten für Big Data?",
          "Bei personenbezogenen Daten die DSGVO: Rechtsgrundlage, Zweckbindung, Datenminimierung; Spannung zum Sammeln „auf Vorrat“."
        ],
        [
          "Wie zeigen sich die 4Vs von Big Data im Handel?",
          "Kassendaten aller Filialen in Echtzeit (Velocity), Text, Bild, Transaktionen (Variety), Terabytes (Volume), Fehleinträge (Veracity)."
        ]
      ]
    },
    "en": 1
  },
  {
    "id": "crisp-dm",
    "t": "CRISP DM",
    "c": "digital",
    "r": ["Big Data / 4Vs", "Predictive Analytics", "PDCA-Zyklus"],
    "d": "Cross-Industry Standard Process for Data Mining: ein sechsstufiges Vorgehensmodell für Data-Mining-Projekte – Business Understanding, Data Understanding, Data Preparation, Modeling, Evaluation, Deployment –, das meist iterativ durchlaufen wird, da spätere Phasen oft Anpassungen früherer Schritte erfordern.",
    "x": "Ein Modehändler will Retouren senken: Er definiert zunächst das Geschäftsziel (Business Understanding), sichtet Bestell-, Größen- und Retourendaten (Data Understanding) und bereitet sie auf (Data Preparation). Anschließend trainiert er ein Klassifikationsmodell zur Retourenwahrscheinlichkeit (Modeling), prüft es gegen das Geschäftsziel (Evaluation) und spielt im Shop Größenempfehlungen aus (Deployment).",
    "n": [
      [
        "Wie unterscheidet sich CRISP-DM vom KDD-Prozess?",
        "Der KDD-Prozess nach Fayyad et al. fokussiert die technischen Schritte von der Datenselektion über Vorverarbeitung und Transformation bis zum Data Mining und zur Interpretation. CRISP-DM ergänzt ausdrücklich das Geschäftsverständnis zu Beginn und die Überführung in den Betrieb am Ende."
      ],
      [
        "Wo liegen die Grenzen von CRISP-DM?",
        "Das Modell endet weitgehend mit dem Deployment und regelt kaum den laufenden Betrieb, etwa Monitoring, Modelldrift oder regelmäßiges Nachtrainieren. Diese Lücke adressieren neuere Ansätze wie MLOps; auch Projektmanagement und Rollen beschreibt CRISP-DM nur grob."
      ]
    ],
    "p": {
      "a": "Sechsstufiges, iteratives Vorgehensmodell für Data-Mining-Projekte: Business Understanding, Data Understanding, Data Preparation, Modeling, Evaluation, Deployment.",
      "n": [
        [
          "Wie unterscheidet sich CRISP-DM vom KDD-Prozess?",
          "KDD (Fayyad et al.) fokussiert technische Schritte von Selektion bis Interpretation; CRISP-DM ergänzt Geschäftsverständnis am Anfang und Deployment am Ende."
        ],
        [
          "Wo liegen die Grenzen von CRISP-DM?",
          "Endet mit dem Deployment: kaum Regeln für Monitoring, Modelldrift, Nachtrainieren; Projektmanagement und Rollen nur grob.",
          [
            [
              "Welcher Ansatz schließt die Betriebslücke von CRISP-DM?",
              "MLOps, das den laufenden Betrieb von Modellen inklusive Monitoring und Nachtrainieren abdeckt."
            ]
          ]
        ],
        [
          "Warum wird CRISP-DM iterativ durchlaufen?",
          "Spätere Phasen erfordern oft Anpassungen früherer, z. B. zeigt das Modeling Lücken in der Data Preparation."
        ]
      ]
    },
    "en": 1
  },
  {
    "id": "digital-twin",
    "t": "Digital Twin",
    "c": "digital",
    "r": ["Lagersysteme & Lagerorganisation", "Predictive Analytics", "Big Data / 4Vs"],
    "d": "Ein virtuelles, datenbasiertes Abbild eines physischen Objekts, Prozesses oder Systems, das in Echtzeit synchronisiert wird. Durch Sensordaten und Modelle lassen sich Veränderungen oder Optimierungspotenziale simulieren, bevor sie real umgesetzt werden – etwa bei Produktionsanlagen, Lagern oder Lieferketten.",
    "x": "Ein Logistikzentrum simuliert an seinem digitalen Zwilling verschiedene Lagerlayouts und Personaleinsatzpläne, bevor eine Änderung im echten Lager kostspielig umgesetzt wird.",
    "n": [
      [
        "Wie grenzt sich ein Digital Twin von einer klassischen Simulation ab?",
        "Eine Simulation arbeitet mit einmalig gesetzten Annahmen, ein Digital Twin ist laufend mit dem realen Objekt verbunden. Teils unterscheidet man Digital Model (kein automatischer Datenfluss), Digital Shadow (automatisch nur real → digital) und Digital Twin (beidseitig)."
      ],
      [
        "Welche Voraussetzungen und Grenzen gibt es?",
        "Nötig sind Sensorik, eine integrierte Datenbasis und valide Modelle, was hohe Investitionen und Know-how erfordert. Grenzen ergeben sich aus der Modellgenauigkeit, der Datenqualität und Fragen der IT-Sicherheit."
      ]
    ],
    "p": {
      "a": "Virtuelles, datenbasiertes Abbild eines Objekts, Prozesses oder Systems, laufend synchronisiert; Änderungen lassen sich simulieren, bevor sie real umgesetzt werden.",
      "n": [
        [
          "Wie grenzt sich ein Digital Twin von einer klassischen Simulation ab?",
          "Simulation: einmalig gesetzte Annahmen. Digital Twin: laufender Datenaustausch mit dem realen Objekt.",
          [
            [
              "Was unterscheidet Digital Model, Digital Shadow und Digital Twin?",
              "Model: kein automatischer Datenfluss. Shadow: automatisch nur real → digital. Twin: Datenfluss in beide Richtungen."
            ]
          ]
        ],
        [
          "Welche Voraussetzungen und Grenzen hat ein Digital Twin?",
          "Nötig: Sensorik, integrierte Datenbasis, valide Modelle, hohe Investitionen. Grenzen: Modellgenauigkeit, Datenqualität, IT-Sicherheit."
        ],
        [
          "Wie nutzt ein Logistikzentrum einen Digital Twin?",
          "Es testet Lagerlayouts und Personaleinsatzpläne virtuell, bevor teure Änderungen im echten Lager erfolgen."
        ]
      ]
    },
    "en": 1
  },
  {
    "id": "digitale-plattformen",
    "t": "Digitale Plattformen",
    "c": "digital",
    "d": "Technologiebasierte Infrastrukturen, die Angebot und Nachfrage verschiedener Nutzergruppen zusammenbringen und Interaktionen ermöglichen, z. B. Marktplätze, soziale Netzwerke oder Betriebssysteme mit App-Stores. Sie senken Transaktionskosten und leben von Netzwerkeffekten: direkt (mehr Nutzer derselben Gruppe, z. B. Messenger) oder indirekt (mehr Händler machen einen Marktplatz für Käufer attraktiver und umgekehrt). Abgrenzung: Diese Karte beschreibt das einzelne Plattform-Geschäftsmodell; „Plattformökonomie“ beschreibt die Wirtschaftsform und ihre Folgen.",
    "x": "Ein Online-Marktplatz für gebrauchte Kinderkleidung wird für Käufer umso attraktiver, je mehr Eltern dort verkaufen – und für Verkäufer umso attraktiver, je mehr Käufer dort suchen (indirekter Netzwerkeffekt).",
    "r": [
      "Plattformökonomie",
      "Digital Markets Act (DMA)",
      "Plattformhaftung"
    ],
    "n": [
      [
        "Was ist das Henne-Ei-Problem und wie lösen Plattformen es?",
        "Käufer kommen erst, wenn es Anbieter gibt, und umgekehrt, sodass zu Beginn keine Seite einen Anreiz hat. Lösungen sind die Subventionierung einer Marktseite (z. B. kostenlose Nutzung), anfangs eigenes Angebot oder der Start in einer kleinen Nische, um die kritische Masse zu erreichen."
      ],
      [
        "Wie verdienen Plattformen Geld?",
        "Typisch sind Provisionen pro Transaktion, Abonnement- oder Listungsgebühren und Werbeerlöse. Die Preisstruktur ist oft asymmetrisch: Eine Marktseite zahlt wenig oder nichts, die andere finanziert die Plattform."
      ]
    ],
    "p": {
      "a": "Infrastrukturen, die verschiedene Nutzergruppen zusammenbringen, Transaktionskosten senken und von direkten und indirekten Netzwerkeffekten leben.",
      "n": [
        [
          "Was unterscheidet direkte und indirekte Netzwerkeffekte digitaler Plattformen?",
          "Direkt: mehr Nutzer derselben Gruppe (Messenger). Indirekt: mehr Händler machen den Marktplatz für Käufer attraktiver und umgekehrt."
        ],
        [
          "Was ist das Henne-Ei-Problem digitaler Plattformen?",
          "Käufer kommen erst bei Anbietern und umgekehrt; anfangs hat keine Seite einen Anreiz.",
          [
            [
              "Wie lösen Plattformen das Henne-Ei-Problem?",
              "Eine Marktseite subventionieren, anfangs eigenes Angebot, Start in einer Nische, um kritische Masse zu erreichen."
            ]
          ]
        ],
        [
          "Wie verdienen digitale Plattformen Geld?",
          "Provisionen, Abo- oder Listungsgebühren, Werbung; oft asymmetrisch: Eine Seite zahlt wenig, die andere finanziert die Plattform."
        ]
      ]
    }
  },
  {
    "id": "generative-ai-large-language-models",
    "t": "Generative AI / Large Language Models",
    "c": "digital",
    "f": 2,
    "d": "KI-Modelle, die auf Basis großer Trainingsdatenmengen neue Inhalte wie Text, Bild oder Code erzeugen können. Large Language Models sind auf Sprache spezialisiert und lernen statistische Sprachmuster, wodurch sie plausibel klingende, aber auch falsche Aussagen („Halluzinationen“) produzieren können.",
    "n": [
      [
        "Was sind Halluzinationen?",
        "Plausibel klingende, aber falsche Ausgaben, weil das Modell wahrscheinliche Wortfolgen erzeugt statt Fakten nachzuschlagen."
      ],
      [
        "Wie setzt man GenAI im Unternehmen sinnvoll ein?",
        "Mit klarem Use Case, eigenen Daten (z. B. per Retrieval), menschlicher Kontrolle, Datenschutz- und AI-Act-Konformität."
      ]
    ],
    "kp": [
      "Generative KI erzeugt neue Inhalte wie Text, Bild, Code",
      "Grundlage sind große Trainingsdatenmengen",
      "LLMs sind auf Sprache spezialisiert, lernen Sprachmuster",
      "Gefahr: plausible, aber falsche Aussagen („Halluzinationen“)"
    ],
    "p": {
      "a": "KI-Modelle, die aus großen Trainingsdaten neue Inhalte wie Text, Bild oder Code erzeugen; LLMs lernen statistische Sprachmuster und können halluzinieren.",
      "n": [
        [
          "Was sind Halluzinationen bei Large Language Models?",
          "Plausibel klingende, aber falsche Ausgaben, weil das Modell wahrscheinliche Wortfolgen erzeugt statt Fakten nachzuschlagen."
        ],
        [
          "Wie setzt man Generative AI im Unternehmen sinnvoll ein?",
          "Klarer Use Case, eigene Daten (z. B. per Retrieval), menschliche Kontrolle, Datenschutz- und AI-Act-Konformität.",
          [
            [
              "Wie hilft Retrieval gegen Halluzinationen?",
              "Das Modell bekommt passende Unternehmensdokumente als Grundlage und antwortet auf deren Basis statt nur aus Trainingsmustern."
            ]
          ]
        ],
        [
          "Wie nutzt ein Onlineshop Generative AI für Produkttexte?",
          "Das Modell entwirft Beschreibungen, Redakteure prüfen stichprobenartig, weil es Eigenschaften erfinden kann."
        ]
      ]
    },
    "r": [
      "AI Agents / Agentic AI",
      "EU AI Act",
      "KI und der Arbeitsplatz der Zukunft"
    ],
    "x": "Ein Onlineshop lässt Produktbeschreibungen für 5.000 Artikel von einem Sprachmodell entwerfen. Redakteure prüfen die Texte stichprobenartig, weil das Modell gelegentlich Eigenschaften erfindet, die das Produkt nicht hat.",
    "en": 1
  },
  {
    "id": "plattform-konomie",
    "chk": "2026-12",
    "w": "Plattformarbeitsrichtlinie (EU) 2024/2831: Umsetzungsfrist 02.12.2026 – vor der Prüfung prüfen, ob das deutsche Umsetzungsgesetz inzwischen beschlossen ist.",
    "t": "Plattformökonomie",
    "c": "digital",
    "d": "Die Plattformökonomie beschreibt die gesamtwirtschaftliche Seite: Wertschöpfung verlagert sich von linearen „Pipeline“-Modellen (herstellen und verkaufen) zu Plattformen, die den Austausch zwischen Dritten orchestrieren und dafür kaum eigene Vermögenswerte brauchen. Durch Netzwerkeffekte und geringe Grenzkosten entstehen oft „Winner takes all“-Märkte mit wenigen sehr großen Anbietern (Gatekeeper); deshalb reguliert die EU sie mit dem Digital Markets Act. Auch die Arbeitswelt verändert sich (Gig Economy, Plattformarbeit). Abgrenzung: „Digitale Plattformen“ beschreibt das einzelne Geschäftsmodell.",
    "x": "Ein Fahrdienst-Vermittler besitzt selbst keine Fahrzeuge, sondern verbindet Fahrer und Fahrgäste über eine digitale Plattform und verdient an jeder vermittelten Fahrt – der Wert entsteht im Netzwerk, nicht im Eigentum an Fahrzeugen.",
    "r": [
      "Digitale Plattformen",
      "Digital Markets Act (DMA)",
      "Netzwerkeffekt"
    ],
    "n": [
      [
        "Führt die Plattformökonomie zwangsläufig zu „Winner takes all“?",
        "Nein, Konzentration wird gebremst, wenn Nutzer leicht mehrere Plattformen parallel nutzen können (Multi-Homing), wenn sich Angebote differenzieren oder Märkte lokal geprägt sind. Netzwerkeffekte können zudem an Grenzen stoßen, etwa wenn zu viele Anbieter die Qualität für Nachfrager senken."
      ],
      [
        "Welche Kritik gibt es an der Plattformarbeit?",
        "Plattformbeschäftigte sind oft formal selbstständig, ohne Verhandlungsmacht und Absicherung (Scheinselbstständigkeit). Die RL (EU) 2024/2831 vermutet bei Steuerung und Kontrolle ein Arbeitsverhältnis, das die Plattform widerlegen muss, und regelt algorithmisches Management. Frist 02.12.2026, deutsches Gesetz offen."
      ]
    ],
    "p": {
      "a": "Gesamtwirtschaftliche Verlagerung von linearen Pipeline-Modellen zu Plattformen, die Austausch orchestrieren; Netzwerkeffekte führen oft zu Gatekeepern, reguliert per DMA.",
      "n": [
        [
          "Führt die Plattformökonomie zwangsläufig zu „Winner takes all“?",
          "Nein: Multi-Homing, differenzierte Angebote oder lokale Märkte bremsen Konzentration; Netzwerkeffekte stoßen an Grenzen."
        ],
        [
          "Welche Kritik gibt es an der Plattformarbeit?",
          "Oft formal selbstständig, wenig Verhandlungsmacht, keine soziale Absicherung: Risiko der Scheinselbstständigkeit.",
          [
            [
              "Wie hat die EU auf die Probleme der Plattformarbeit reagiert?",
              "Plattformarbeitsrichtlinie (EU) 2024/2831: widerlegbare Vermutung eines Arbeitsverhältnisses, Regeln zum algorithmischen Management; Umsetzung bis 02.12.2026."
            ]
          ]
        ],
        [
          "Warum brauchen Plattformunternehmen kaum eigene Vermögenswerte?",
          "Der Wert entsteht im Netzwerk, nicht im Eigentum, z. B. vermittelt ein Fahrdienst Fahrten ohne eigene Fahrzeuge."
        ]
      ]
    }
  },
  {
    "id": "predictive-analytics",
    "t": "Predictive Analytics",
    "c": "digital",
    "r": ["Methoden zur Bedarfsermittlung", "Big Data / 4Vs", "Churn Rate", "Preisdifferenzierung & Dynamic Pricing"],
    "d": "Der Einsatz statistischer Verfahren und maschinellen Lernens, um auf Basis historischer Daten zukünftige Entwicklungen vorherzusagen, z. B. Regressions- oder Klassifikationsmodelle. Im Handel etwa für Nachfrageprognosen, Churn-Prediction oder vorausschauende Wartung (Predictive Maintenance).",
    "x": "Ein Onlinehändler sagt anhand vergangener Bestellmuster voraus, welche Kunden in den nächsten drei Monaten wahrscheinlich abwandern, und spielt ihnen gezielt Bindungsangebote aus, bevor sie kündigen.",
    "n": [
      [
        "Wie grenzt sich Predictive Analytics von anderen Analytics-Stufen ab?",
        "Descriptive Analytics beschreibt, was passiert ist, Diagnostic Analytics erklärt, warum es passiert ist. Predictive Analytics prognostiziert, was passieren wird, und Prescriptive Analytics leitet daraus konkrete Handlungsempfehlungen ab."
      ],
      [
        "Wo liegen die Grenzen von Prognosemodellen?",
        "Sie unterstellen, dass sich Muster aus der Vergangenheit fortsetzen, und versagen bei Strukturbrüchen wie plötzlichen Nachfrageschocks. Hinzu kommen Datenqualität, Überanpassung (Overfitting), schwer erklärbare Modelle und Datenschutzgrenzen, etwa für automatisierte Einzelentscheidungen nach Art. 22 DSGVO."
      ]
    ],
    "p": {
      "a": "Vorhersage künftiger Entwicklungen aus historischen Daten mit Statistik und Machine Learning, z. B. Nachfrageprognose, Churn-Prediction, Predictive Maintenance.",
      "n": [
        [
          "Wie grenzt sich Predictive Analytics von anderen Analytics-Stufen ab?",
          "Descriptive: was passiert ist; Diagnostic: warum; Predictive: was passieren wird; Prescriptive: was zu tun ist."
        ],
        [
          "Wo liegen die Grenzen von Predictive Analytics?",
          "Unterstellt fortgesetzte Muster, versagt bei Strukturbrüchen; dazu Datenqualität, Overfitting, schwer erklärbare Modelle.",
          [
            [
              "Welche Datenschutzgrenze gilt für Predictive Analytics?",
              "Art. 22 DSGVO beschränkt automatisierte Einzelentscheidungen."
            ]
          ]
        ],
        [
          "Wie nutzt ein Onlinehändler Churn-Prediction?",
          "Er sagt aus Bestellmustern voraus, wer abwandern wird, und spielt diesen Kunden vorher gezielte Bindungsangebote aus."
        ]
      ]
    },
    "en": 1
  },
  {
    "id": "strukturierte-und-unstrukturierte-daten",
    "t": "Strukturierte und unstrukturierte Daten",
    "c": "digital",
    "r": ["Big Data / 4Vs", "Generative AI / Large Language Models"],
    "d": "Strukturierte Daten liegen in festem, tabellarischem Format vor und lassen sich klassisch mit relationalen Datenbanken auswerten. Unstrukturierte Daten wie Texte, Bilder oder Videos haben kein festes Schema und erfordern spezialisierte Verfahren wie Natural Language Processing oder Bilderkennung, oft KI-gestützt.",
    "x": "Ein Onlineshop speichert Bestellungen mit Kunden-ID, Artikel, Preis und Datum in Tabellen, die sich direkt per SQL auswerten lassen (strukturiert). Freitext-Bewertungen und Kundenfotos sind dagegen unstrukturiert; erst eine KI-gestützte Textanalyse zeigt z. B., dass sich viele negative Bewertungen eines Artikels auf die Passform beziehen.",
    "n": [
      [
        "Was sind semistrukturierte Daten?",
        "Daten ohne starres Tabellenschema, die aber durch Markierungen oder Schlüssel eine gewisse Struktur haben, z. B. JSON- oder XML-Dateien. Auch E-Mails mit strukturierten Metadaten und unstrukturiertem Text gelten oft als Beispiel."
      ],
      [
        "Wie unterscheiden sich Data Warehouse und Data Lake?",
        "Ein Data Warehouse speichert aufbereitete, überwiegend strukturierte Daten nach festem Schema, das schon beim Laden gilt (Schema-on-Write). Ein Data Lake speichert Rohdaten aller Formate und legt die Struktur erst bei der Auswertung fest (Schema-on-Read)."
      ]
    ],
    "p": {
      "a": "Strukturiert: festes Tabellenformat, per SQL in relationalen Datenbanken auswertbar. Unstrukturiert: Text, Bild, Video ohne Schema, auswertbar mit NLP oder Bilderkennung.",
      "n": [
        [
          "Was sind semistrukturierte Daten?",
          "Ohne starres Tabellenschema, aber mit Markierungen oder Schlüsseln, z. B. JSON, XML; oft auch E-Mails mit Metadaten und Freitext."
        ],
        [
          "Wie unterscheiden sich Data Warehouse und Data Lake?",
          "Warehouse: aufbereitete, strukturierte Daten, Schema beim Laden (Schema-on-Write). Lake: Rohdaten aller Formate, Schema bei Auswertung (Schema-on-Read)."
        ],
        [
          "Welchen Nutzen bringt die Auswertung unstrukturierter Daten im Onlineshop?",
          "KI-Textanalyse von Bewertungen zeigt etwa, dass sich negative Kritik eines Artikels auf die Passform bezieht."
        ]
      ]
    }
  },
  {
    "id": "blockchain",
    "t": "Blockchain",
    "c": "digital",
    "f": 2,
    "d": "Eine dezentrale, verteilte Datenbank (Distributed Ledger), in der Transaktionen in Blöcken gespeichert und über kryptografische Hashwerte miteinander verkettet werden. Dadurch sind Einträge praktisch unveränderbar und ohne zentrale Instanz überprüfbar; Konsensmechanismen (Proof of Work, Proof of Stake) legen fest, wer neue Blöcke hinzufügen darf. Anwendungen: Kryptowährungen, Smart Contracts (selbstausführende Verträge), Lieferketten-Tracking, digitaler Produktpass, Tokenisierung von Wertpapieren. Nachteile: Energieverbrauch (bei PoW), begrenzte Skalierbarkeit, Regulierung (EU-MiCA-Verordnung), oft fehlender Mehrwert gegenüber einer normalen Datenbank.",
    "x": "Ein Lebensmittelhändler dokumentiert die Herkunft von Bio-Kaffee auf einer Blockchain – vom Bauern über den Röster bis ins Regal. Kunden können per QR-Code nachvollziehen, dass die Angaben nachträglich nicht verändert wurden.",
    "n": [
      [
        "Wann lohnt sich eine Blockchain wirklich?",
        "Wenn mehrere Parteien, die einander nicht vertrauen, ohne zentrale Instanz gemeinsame, manipulationssichere Daten brauchen – sonst reicht meist eine normale Datenbank."
      ],
      [
        "Was ist ein Smart Contract?",
        "Ein Programm auf der Blockchain, das automatisch ausgeführt wird, wenn festgelegte Bedingungen erfüllt sind."
      ]
    ],
    "kp": [
      "Dezentrale, verteilte Datenbank (Distributed Ledger)",
      "Transaktionen in Blöcken, per Hashwerte verkettet",
      "Einträge praktisch unveränderbar, ohne Zentralinstanz prüfbar",
      "Konsensmechanismus legt fest, wer Blöcke hinzufügen darf",
      "Nachteile: Energieverbrauch, Skalierbarkeit, Regulierung"
    ],
    "p": {
      "a": "Dezentrale, verteilte Datenbank (Distributed Ledger), deren Blöcke per Hash verkettet sind; Einträge sind praktisch unveränderbar und ohne zentrale Instanz prüfbar.",
      "n": [
        [
          "Wann lohnt sich eine Blockchain wirklich?",
          "Wenn mehrere Parteien, die einander nicht vertrauen, ohne zentrale Instanz gemeinsame, manipulationssichere Daten brauchen; sonst reicht eine Datenbank."
        ],
        [
          "Was ist ein Smart Contract auf der Blockchain?",
          "Ein Programm auf der Blockchain, das automatisch ausgeführt wird, wenn festgelegte Bedingungen erfüllt sind."
        ],
        [
          "Welche Nachteile hat die Blockchain?",
          "Energieverbrauch (bei Proof of Work), begrenzte Skalierbarkeit, Regulierung (MiCA), oft kein Mehrwert gegenüber normaler Datenbank."
        ]
      ]
    },
    "r": [
      "Digitale Plattformen",
      "Big Data / 4Vs"
    ]
  },
  {
    "id": "cloud-computing-iaas-paas-saas-",
    "chk": "2026-12",
    "t": "Cloud Computing (IaaS, PaaS, SaaS)",
    "c": "digital",
    "f": 2,
    "d": "Die Bereitstellung von IT-Ressourcen (Rechenleistung, Speicher, Software) über das Internet nach Bedarf. Servicemodelle: IaaS (Infrastruktur, z. B. virtuelle Server), PaaS (Plattform zum Entwickeln und Betreiben eigener Anwendungen), SaaS (fertige Software, z. B. CRM oder Microsoft 365). Bereitstellungsmodelle: Public, Private, Hybrid und Multi-Cloud. Vorteile: Skalierbarkeit, Pay-per-Use (OPEX statt CAPEX), schnelle Innovation, kein eigener Betrieb. Risiken: Vendor Lock-in, Abhängigkeit von US-Hyperscalern (Datensouveränität, CLOUD Act), DSGVO-Konformität, laufende Kosten bei schlechter Steuerung.",
    "x": "Ein Onlinehändler bucht für die Black-Week-Woche automatisch zusätzliche Server in der Cloud und gibt sie danach wieder ab – im eigenen Rechenzentrum müsste er diese Kapazität das ganze Jahr vorhalten.",
    "n": [
      [
        "Was ist der Unterschied zwischen IaaS und SaaS?",
        "Bei IaaS mietet man Infrastruktur und betreibt die Software selbst; bei SaaS nutzt man fertige Software, der Anbieter betreibt alles."
      ],
      [
        "Was ist das Problem mit dem US CLOUD Act?",
        "US-Behörden können unter Umständen Zugriff auf Daten verlangen, die US-Anbieter auch in Europa speichern – ein Thema für Datensouveränität und DSGVO."
      ],
      [
        "Wie geht die EU gegen den Vendor Lock-in in der Cloud vor?",
        "Mit dem Data Act, der seit 12.09.2025 gilt: Cloud-Anbieter müssen den Wechsel zu einem anderen Anbieter ermöglichen, Kündigungs- und Übertragungsfristen einhalten und Wechselentgelte schrittweise abschaffen – ab 12.01.2027 dürfen sie dafür gar nichts mehr berechnen."
      ]
    ],
    "kp": [
      "IT-Ressourcen nach Bedarf über das Internet bereitgestellt",
      "IaaS: Infrastruktur, PaaS: Plattform, SaaS: fertige Software",
      "Bereitstellung: Public, Private, Hybrid, Multi-Cloud",
      "Vorteile: Skalierbarkeit, Pay-per-Use (OPEX statt CAPEX)",
      "Risiken: Vendor Lock-in, Datensouveränität, DSGVO"
    ],
    "p": {
      "a": "IT-Ressourcen nach Bedarf über das Internet: IaaS (Infrastruktur), PaaS (Entwicklungsplattform), SaaS (fertige Software); als Public, Private, Hybrid oder Multi-Cloud.",
      "n": [
        [
          "Was ist der Unterschied zwischen IaaS und SaaS?",
          "IaaS: Infrastruktur mieten, Software selbst betreiben. SaaS: fertige Software nutzen, der Anbieter betreibt alles."
        ],
        [
          "Welche Vor- und Nachteile hat Cloud Computing?",
          "Vorteile: Skalierbarkeit, Pay-per-Use (OPEX statt CAPEX), kein eigener Betrieb. Risiken: Vendor Lock-in, Datensouveränität, DSGVO, Kostenkontrolle.",
          [
            [
              "Was ist das Problem mit dem US CLOUD Act?",
              "US-Behörden können unter Umständen Zugriff auf Daten verlangen, die US-Anbieter auch in Europa speichern."
            ]
          ]
        ],
        [
          "Warum lohnt sich die Cloud für Onlinehändler in der Black Week?",
          "Zusatzserver werden nur für die Spitze gebucht und wieder abgegeben, statt ganzjährig im eigenen Rechenzentrum vorgehalten."
        ]
      ]
    },
    "r": [
      "Datenschutz-Grundverordnung (DSGVO)",
      "Digitale Plattformen",
      "Make or Buy"
    ],
    "en": 1
  },
  {
    "id": "ki-und-der-arbeitsplatz-der-zukunft",
    "chk": "2026-12",
    "t": "KI und der Arbeitsplatz der Zukunft",
    "c": "digital",
    "f": 1,
    "d": "KI wird in den nächsten 10 Jahren vor allem Routine-Wissensarbeit (Texte, Recherche, Auswertungen, Kundenservice, Programmierung) automatisieren oder stark beschleunigen. Wahrscheinlicher als reiner Jobverlust ist eine Verschiebung von Tätigkeiten innerhalb der Berufe (Augmentierung), mit neuen Rollen (z. B. KI-Governance, Prompt-/Agent-Design) und wachsender Bedeutung von Urteilsvermögen, Kommunikation und Fachwissen. Herausforderungen: Weiterbildung und Reskilling, Einstiegsjobs für Berufsanfänger, Datenschutz, Mitbestimmung des Betriebsrats, Regulierung durch den AI Act. Chance für Deutschland: Produktivitätsgewinne gegen den Fachkräftemangel.",
    "x": "In einer Versicherung beantwortet ein KI-Assistent Standardanfragen und fasst Schadenmeldungen zusammen. Die Sachbearbeiterinnen prüfen nur noch Grenzfälle und führen komplexe Kundengespräche; zugleich entstehen neue Rollen, etwa KI-Produktverantwortliche, die Qualität und Regeln des Assistenten überwachen.",
    "n": [
      [
        "Welche Berufe sind am stärksten betroffen?",
        "Tätigkeiten mit viel standardisierter Wissensarbeit (Sachbearbeitung, Kundenservice, Übersetzung, einfache Programmierung) – eher einzelne Aufgaben als ganze Berufe."
      ],
      [
        "Was sollten Unternehmen jetzt tun?",
        "Use Cases identifizieren, Mitarbeitende weiterbilden, Governance aufsetzen, Betriebsrat einbinden."
      ],
      [
        "Welche Regeln gelten für KI am Arbeitsplatz?",
        "Der AI Act verbietet Emotionserkennung am Arbeitsplatz seit 02.02.2025; KI für Recruiting oder Leistungsbewertung ist Hochrisiko-KI (Pflichten ab 02.12.2027). Der Betriebsrat bestimmt mit, wenn KI Verhalten oder Leistung überwachen kann (§ 87 Abs. 1 Nr. 6 BetrVG), und ist bei der Planung zu unterrichten (§ 90 BetrVG)."
      ]
    ],
    "kp": [
      "KI automatisiert vor allem Routine-Wissensarbeit",
      "Eher Verschiebung der Tätigkeiten (Augmentierung) als Jobverlust",
      "Neue Rollen; Urteilsvermögen und Fachwissen gewinnen an Bedeutung",
      "Herausforderungen: Reskilling, Einstiegsjobs, Regulierung (AI Act)",
      "Chance: Produktivitätsgewinne gegen den Fachkräftemangel"
    ],
    "p": {
      "a": "KI automatisiert oder beschleunigt vor allem Routine-Wissensarbeit; wahrscheinlicher als Jobverlust ist eine Verschiebung von Tätigkeiten (Augmentierung) mit neuen Rollen.",
      "n": [
        [
          "Welche Tätigkeiten sind durch KI am stärksten betroffen?",
          "Standardisierte Wissensarbeit: Sachbearbeitung, Kundenservice, Übersetzung, einfache Programmierung; eher Aufgaben als ganze Berufe."
        ],
        [
          "Was sollten Unternehmen beim Einsatz von KI am Arbeitsplatz jetzt tun?",
          "Use Cases identifizieren, Mitarbeitende weiterbilden, Governance aufsetzen, Betriebsrat einbinden."
        ],
        [
          "Welche Chance bietet KI am Arbeitsplatz für Deutschland?",
          "Produktivitätsgewinne gegen den Fachkräftemangel; wichtiger werden Urteilsvermögen, Kommunikation und Fachwissen."
        ]
      ]
    },
    "r": [
      "Generative AI / Large Language Models",
      "AI Agents / Agentic AI",
      "EU AI Act",
      "Change Management",
      "Betriebsrat und Mitbestimmung (BetrVG)"
    ],
    "tip": "Gute Struktur für die offene Frage „Was macht KI mit dem Arbeitsplatz in 10 Jahren?“: 1) was automatisiert wird, 2) was neu entsteht, 3) was das für Unternehmen bedeutet (Weiterbildung, Governance), 4) ein konkretes Beispiel aus dem eigenen Unternehmen."
  },
  {
    "id": "e-commerce-kpis",
    "t": "E-Commerce-KPIs und Geschäftsmodelle",
    "c": "digital",
    "d": "Wichtige Kennzahlen im Onlinehandel: Conversion Rate = Bestellungen / Besuche; durchschnittlicher Warenkorb (Average Order Value, AOV) = Umsatz / Bestellungen; Retourenquote = zurückgesandte / verkaufte Artikel (in der Mode häufig 40 % und mehr); Kundenakquisitionskosten (CAC) = Marketingkosten / Neukunden; Customer Lifetime Value (CLV) = Deckungsbeitrag, den ein Kunde über die gesamte Beziehung bringt. Faustregel: Das Verhältnis von CLV zu CAC sollte mindestens 3 : 1 betragen. Der Umsatz lässt sich zerlegen in Besuche × Conversion Rate × AOV. Geschäftsmodelle: B2C- und B2B-Onlineshop, Marktplatz (Provision statt eigenem Lager), Direct-to-Consumer (Hersteller verkauft direkt), Abo-Modelle und Dropshipping; über die Kanäle hinweg Omnichannel.",
    "k": "Kern-KPIs sind Conversion Rate, durchschnittlicher Warenkorb (AOV), Retourenquote, Kundenakquisitionskosten (CAC) und Customer Lifetime Value (CLV); Umsatz = Besuche × Conversion Rate × AOV.",
    "x": "Ein Shop hat 200.000 Besuche im Monat, eine Conversion Rate von 2 % und einen AOV von 60 €: 4.000 Bestellungen, 240.000 € Umsatz. Steigt die Conversion Rate durch einen schnelleren Checkout auf 2,5 %, wächst der Umsatz bei gleichem Traffic auf 300.000 €.",
    "n": [
      [
        "Warum ist die Retourenquote so wichtig?",
        "Retouren verursachen Versand-, Prüf- und Wertverlustkosten und können den Deckungsbeitrag einer Bestellung komplett aufzehren."
      ],
      [
        "Was ist der Unterschied zwischen Onlineshop und Marktplatz?",
        "Der Shop verkauft eigene Ware auf eigenes Risiko, der Marktplatz vermittelt Ware Dritter und verdient an Provisionen und Gebühren."
      ]
    ],
    "p": {
      "a": "Kern-KPIs: Conversion Rate, Ø-Warenkorb (AOV), Retourenquote, CAC und CLV. Umsatz = Besuche × Conversion Rate × AOV.",
      "n": [
        [
          "Warum ist die Retourenquote im E-Commerce so wichtig?",
          "Retouren verursachen Versand-, Prüf- und Wertverlustkosten und können den Deckungsbeitrag einer Bestellung komplett aufzehren."
        ],
        [
          "Welches Verhältnis von CLV zu CAC gilt im E-Commerce als gesund?",
          "Faustregel: mindestens 3 : 1.",
          [
            [
              "Wie berechnet man CAC und CLV?",
              "CAC = Marketingkosten / Neukunden; CLV = Deckungsbeitrag eines Kunden über die gesamte Kundenbeziehung."
            ]
          ]
        ],
        [
          "Was unterscheidet einen Onlineshop von einem Marktplatz?",
          "Shop: eigene Ware auf eigenes Risiko. Marktplatz: vermittelt Ware Dritter, verdient an Provisionen und Gebühren."
        ]
      ]
    },
    "r": [
      "Customer Lifetime Value",
      "Conversion Rate Optimization (CRO)",
      "Omnichannel / Unified Commerce",
      "Digitale Plattformen"
    ],
    "w": "Die Retourenquote schwankt stark nach Branche und Quelle; als Größenordnung verwenden."
  }
]);
