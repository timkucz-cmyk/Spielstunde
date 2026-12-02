SPIELSTUNDE.spiel({
  id: "nawi5",
  titel: "Die naturwissenschaftlichen 5",
  rubrik: "wissen",
  herkunft: "folien",
  dauer: 10,
  material: "Zettel und Stift je Team",
  regeln: [
    "Fünf Fragen aus Mathe, Physik, Chemie, Bio und Erdkunde.",
    "Alle Teams schreiben ihre Antwort auf einen Zettel.",
    "30 Sekunden je Frage – 2 Punkte je richtige Antwort."
  ],
  mechanik: "zettel",
  punkte: 2,
  zeit: 30,
  saetze: {
    "5-6": [
      // Satz A
      [
        { f: "Wie viel Grad hat ein rechter Winkel?", a: "90°" },
        { f: "Wie nennt man Tiere, die nur Pflanzen fressen?", a: "Pflanzenfresser", info: "Fachwort: Herbivoren" },
        { f: "Bei wie viel Grad Celsius kocht Wasser (auf Meereshöhe)?", a: "Bei 100 °C" },
        { f: "Wie heißt der größte Planet unseres Sonnensystems?", a: "Jupiter" },
        { f: "Welches Gas aus der Luft brauchen wir zum Atmen?", a: "Sauerstoff" }
      ],
      // Satz B
      [
        { f: "Wie viele Millimeter sind ein Zentimeter?", a: "10 mm" },
        { f: "Wie viele Beine haben Insekten?", a: "Sechs" },
        { f: "Welches Metall wird von einem Magneten angezogen: Eisen, Kupfer oder Aluminium?", a: "Eisen" },
        { f: "Nenne die vier Haupthimmelsrichtungen.", a: "Norden, Osten, Süden, Westen" },
        { f: "Was wird aus einer Kaulquappe?", a: "Ein Frosch (oder eine Kröte)" }
      ],
      // Satz C
      [
        { f: "Wie heißt ein Viereck mit vier gleich langen Seiten und vier rechten Winkeln?", a: "Quadrat" },
        { f: "Welches Organ pumpt das Blut durch unseren Körper?", a: "Das Herz" },
        { f: "Wie heißt der Stern, um den die Erde kreist?", a: "Die Sonne" },
        { f: "Auf welchem Kontinent liegt Ägypten?", a: "Afrika" },
        { f: "In welchen drei Zuständen kann Wasser vorkommen?", a: "Fest, flüssig, gasförmig", info: "Eis, Wasser, Wasserdampf – die drei Aggregatzustände." }
      ]
    ],
    "7-10": [
      // Satz A (Tims Originalfragen, Niveau Kl. 9/10)
      [
        { f: "Was ist schwerer: 1 kg Federn oder 1 kg Eisen?", a: "Keins – beide haben die gleiche Masse", info: "1 kg ist 1 kg. Federn haben nur ein größeres Volumen." },
        { f: "Was entsteht bei der vollständigen Verbrennung von Alkanen?", a: "Kohlenstoffdioxid und Wasser" },
        { f: "Wie nennt man die Energie, die ein Körper aufgrund seiner Höhe besitzt?", a: "Lageenergie (potenzielle Energie)", info: "E = m · g · h" },
        { f: "Welche Nullstellen hat f(x) = x² − 81?", a: "x = 9 und x = −9" },
        { f: "Nenne drei SI-Basiseinheiten.", a: "Z. B. Meter, Kilogramm, Sekunde", info: "Alle sieben: Meter, Kilogramm, Sekunde, Ampere, Kelvin, Mol, Candela." }
      ],
      // Satz B
      [
        { f: "Wie lautet der Satz des Pythagoras?", a: "a² + b² = c²", info: "Gilt im rechtwinkligen Dreieck, c ist die Hypotenuse." },
        { f: "Welches chemische Zeichen hat Natrium?", a: "Na" },
        { f: "In welcher Einheit misst man den elektrischen Widerstand?", a: "Ohm (Ω)" },
        { f: "Welche Zellbestandteile nennt man die „Kraftwerke der Zelle“?", a: "Die Mitochondrien" },
        { f: "Welche Linie teilt die Erde in Nord- und Südhalbkugel?", a: "Der Äquator" }
      ],
      // Satz C
      [
        { f: "Wie berechnet man den Flächeninhalt eines Kreises mit Radius r?", a: "A = π · r²" },
        { f: "Wie schnell ist Licht im Vakuum ungefähr?", a: "Rund 300 000 km/s" },
        { f: "Welchen pH-Wert hat reines Wasser?", a: "7 (neutral)" },
        { f: "Wie heißt der Vorgang, bei dem Pflanzen aus Licht, Wasser und Kohlenstoffdioxid Zucker herstellen?", a: "Fotosynthese" },
        { f: "Wie viele Bit hat ein Byte?", a: "Acht" }
      ]
    ],
    "11-13": [
      // Satz A
      [
        { f: "Wie lautet die Ableitung von f(x) = sin(x)?", a: "f′(x) = cos(x)" },
        { f: "Wie heißt die Einheit der Kraft – und wie setzt sie sich aus Basiseinheiten zusammen?", a: "Newton: 1 N = 1 kg · m/s²" },
        { f: "Wie viele Teilchen enthält ein Mol ungefähr?", a: "Etwa 6,022 · 10²³", info: "Avogadro-Konstante" },
        { f: "Nenne die vier Basen der DNA.", a: "Adenin, Thymin, Guanin, Cytosin" },
        { f: "Wie heißt die Theorie, nach der sich die Kontinente auf großen Platten bewegen?", a: "Plattentektonik", info: "Vorläufer: Alfred Wegeners Kontinentaldrift." }
      ],
      // Satz B
      [
        { f: "Wie lautet eine Stammfunktion von f(x) = 1/x (für x > 0)?", a: "F(x) = ln(x)", info: "Allgemein: ln|x| + C" },
        { f: "Wie lautet Einsteins berühmteste Formel?", a: "E = m · c²" },
        { f: "Welches Element hat die Ordnungszahl 1?", a: "Wasserstoff" },
        { f: "Wie viele Chromosomen hat eine menschliche Körperzelle?", a: "46 (23 Paare)" },
        { f: "Wie schreibt man die Dezimalzahl 10 im Binärsystem?", a: "1010", info: "8 + 2 = 10" }
      ],
      // Satz C
      [
        { f: "Wie groß ist die Wahrscheinlichkeit, mit zwei Würfeln die Augensumme 7 zu werfen?", a: "1/6", info: "6 von 36 Möglichkeiten." },
        { f: "Wie groß ist die Fallbeschleunigung auf der Erde (gerundet)?", a: "g ≈ 9,81 m/s²" },
        { f: "Welche Bindungsart hält Natrium und Chlor im Kochsalz zusammen?", a: "Ionenbindung" },
        { f: "In welchem Zellorganell findet die Fotosynthese statt?", a: "In den Chloroplasten" },
        { f: "Welche Meeresströmung sorgt für das milde Klima in Nordwesteuropa?", a: "Der Golfstrom", info: "Genauer: seine Fortsetzung, der Nordatlantikstrom." }
      ]
    ]
  }
});
