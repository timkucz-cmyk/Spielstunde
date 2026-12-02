SPIELSTUNDE.spiel({
  id: "holmir",
  titel: "Hol mir …!",
  rubrik: "bewegung",
  herkunft: "folien",
  dauer: 15,
  material: "",
  regeln: [
    "Ich nenne einen Auftrag – das erste Team, das es bringt oder zeigt, gewinnt.",
    "Eigene Teammitglieder und eigene Sachen zählen nicht.",
    "Schwere Aufträge: Bonuspunkte."
  ],
  mechanik: "auftrag",
  punkte: 2,
  saetze: {
    "5-6": [
      // Satz A
      [
        { t: "einen roten Stift" },
        { t: "eine Person mit Brille" },
        { t: "einen Radiergummi in Tierform" },
        { t: "eine Person, die mit der Zunge ihre Nasenspitze berühren kann", p: 3 },
        { t: "einen Schal oder eine Mütze" },
        { t: "eine Person, die das ABC rückwärts aufsagen kann", p: 5 },
        { t: "ein Buch mit einem Tier auf dem Umschlag" },
        { t: "eine Person mit Klettverschluss an den Schuhen" },
        { t: "ein Lineal, das länger als 20 cm ist" },
        { t: "eine Person, die mit geschlossenen Augen 20 Sekunden auf einem Bein steht", p: 3 },
        { t: "einen Apfel" },
        { t: "einen Zettel mit 10 verschiedenen Unterschriften", p: 3 },
        { t: "ein Taschentuch" },
        { t: "eine Person, die ein Lied pfeifen kann" },
        { t: "etwas, das glitzert" }
      ],
      // Satz B
      [
        { t: "einen Textmarker" },
        { t: "eine Person mit Locken" },
        { t: "ein Haargummi" },
        { t: "einen Sticker" },
        { t: "eine Person, die ein Rad schlagen kann", p: 3 },
        { t: "eine Brotdose mit Obst darin" },
        { t: "eine Person, die auf Englisch von 20 rückwärts bis 1 zählen kann", p: 3 },
        { t: "einen Schlüssel" },
        { t: "eine Person, die mit den Ohren wackeln kann", p: 3 },
        { t: "einen Turm aus 5 Federmäppchen" },
        { t: "eine Polonaise aus mindestens 10 Personen", p: 5 },
        { t: "eine Person mit einem grünen Pullover oder Shirt" },
        { t: "ein Spielzeug" },
        { t: "eine Person, die „Fischers Fritz fischt frische Fische“ dreimal fehlerfrei sagt" },
        { t: "eine Uhr mit Zeigern" }
      ],
      // Satz C
      [
        { t: "eine Person, deren Vorname mit T beginnt – wie bei Herrn Eichhorn" },
        { t: "eine Mandarine oder Clementine" },
        { t: "einen Pinsel" },
        { t: "eine Person, die 20 Hampelmänner am Stück schafft" },
        { t: "einen Kamm oder eine Haarbürste" },
        { t: "eine Person, die ein Tiergeräusch so gut macht, dass alle es erraten" },
        { t: "einen Wachsmalstift" },
        { t: "eine Person mit Schuhgröße 40 oder größer" },
        { t: "ein Bild von Herrn Eichhorn – in 30 Sekunden gemalt", p: 3 },
        { t: "eine Menschenkette von der Tafel bis zur Tür", p: 5 },
        { t: "eine Person, die einen Purzelbaum kann" },
        { t: "eine Mütze mit Bommel" },
        { t: "einen Gegenstand, der mit „Z“ beginnt" },
        { t: "ein Kinderlied, gesungen von mindestens 5 Personen", p: 3 },
        { t: "eine Büroklammer" }
      ]
    ],
    "7-10": [
      // Satz A (Tims Liste)
      [
        { t: "ein Zwillingspaar" },
        { t: "eine Person mit Sommersprossen" },
        { t: "einen Sonnenhut" },
        { t: "eine Person, die einen Handstand 10 Sekunden halten kann", p: 5 },
        { t: "einen linken Schuh (ohne den rechten)" },
        { t: "eine Person mit einer anderen Haarfarbe als rot, braun, blond, schwarz oder weiß" },
        { t: "jemanden mit rotem T-Shirt" },
        { t: "eine Person, die heute Geburtstag hat (nachprüfbar)" },
        { t: "eine Trinkflasche mit Tiermotiv" },
        { t: "jemanden, der eine andere Sprache als Deutsch, Französisch, Latein oder Englisch spricht" },
        { t: "ein Schlüsselband mit mindestens drei Anhängern" },
        { t: "eine Person über 1,80 m" },
        { t: "eine Sonnenbrille" },
        { t: "jemanden, der ein Instrument spielen kann (kurze Vorführung)" },
        { t: "3 Personen, die denselben TikTok-Tanz tanzen können", p: 5 }
      ],
      // Satz B (Tims Liste)
      [
        { t: "ein Pausenbrot mit Salatblatt" },
        { t: "eine Person, die ein Lied vorsingen kann" },
        { t: "ein Kuscheltier" },
        { t: "eine Person, die mit 3 Gegenständen jonglieren kann", p: 3 },
        { t: "eine Schülerpyramide aus mindestens 10 Personen", p: 5 },
        { t: "eine Person mit Zopf oder Dutt" },
        { t: "jemanden, der barfuß ist" },
        { t: "eine Person mit bemalten Fingernägeln" },
        { t: "eine Person mit zwei verschiedenen Socken" },
        { t: "eine Lehrkraft, die 10 Liegestütze macht", p: 5 },
        { t: "eine Person mit mindestens fünf Ringen" },
        { t: "eine witzige Tierimitation" },
        { t: "ein T-Shirt mit Band- oder Serienaufdruck" },
        { t: "ein Paar (Couple)" },
        { t: "ein Selfie mit einer Lehrkraft (zeigen)" }
      ],
      // Satz C (Rest von Tims Liste + 2 neue)
      [
        { t: "ein Paar Flip-Flops" },
        { t: "jemanden, der 20 Harry-Potter-Figuren aufzählen kann", p: 3 },
        { t: "jemanden, der auf Kommando weinen kann", p: 3 },
        { t: "jemanden mit einem besonderen Talent (vorführen)" },
        { t: "einen Chor aus mindestens 10 Personen", p: 5 },
        { t: "eine Person mit Haaren bis zur Hüfte" },
        { t: "jemanden, der aus dem Stand 1,50 m weit springt" },
        { t: "ein Kleidungsstück, das verkehrt herum getragen wird" },
        { t: "eine Person, die 5 Körbe hintereinander wirft", p: 3 },
        { t: "einen Witz, der Herrn Eichhorn zum Lachen bringt" },
        { t: "ein Stück Schokolade" },
        { t: "einen Ball" },
        { t: "ein Weihnachtsgedicht (mindestens 4 Verse)", p: 3 },
        { t: "eine Person, die π auf 10 Nachkommastellen aufsagen kann", p: 3 },
        { t: "einen Gegenstand, der mit „Q“ beginnt" }
      ]
    ],
    "11-13": [
      // Satz A
      [
        { t: "einen Kassenbon von heute" },
        { t: "eine Person, die alle 16 Bundesländer in 30 Sekunden aufzählt", p: 3 },
        { t: "einen grafikfähigen Taschenrechner" },
        { t: "eine Person, die „Guten Appetit“ in vier Sprachen sagen kann" },
        { t: "ein Buch, das nichts mit der Schule zu tun hat" },
        { t: "eine Person, die das Periodensystem bis Neon aufsagen kann", p: 3 },
        { t: "einen Kaffeebecher" },
        { t: "einen Zauberwürfel" },
        { t: "eine Person, die 60 Sekunden im Unterarmstütz bleibt" },
        { t: "eine Krawatte oder Fliege" },
        { t: "eine Person, die den Satz des Pythagoras an der Tafel beweist", p: 5 },
        { t: "ein USB-C-Kabel" },
        { t: "einen Kanon aus mindestens 6 Personen", p: 5 },
        { t: "einen Kugelschreiber mit Werbeaufdruck" },
        { t: "eine Person, die 10 Hauptstädte afrikanischer Länder nennt", p: 3 }
      ],
      // Satz B
      [
        { t: "einen Lippenpflegestift" },
        { t: "eine Person, die mit links schreibt (Probe an der Tafel)" },
        { t: "ein Gedicht von Goethe oder Schiller, auswendig vorgetragen (mind. 4 Verse)", p: 3 },
        { t: "einen Regenschirm" },
        { t: "ein Kartenspiel" },
        { t: "eine Person, die die Ableitung von f(x) = x · eˣ an die Tafel schreibt", p: 3 },
        { t: "ein Bus- oder Bahnticket" },
        { t: "eine Person, die 20 Länder Europas in 30 Sekunden aufzählt", p: 3 },
        { t: "einen Autoschlüssel" },
        { t: "eine Person, die einen Moonwalk kann" },
        { t: "einen Kalender oder Planer für das nächste Jahr" },
        { t: "eine Person, die das ABC in unter 5 Sekunden aufsagt", p: 3 },
        { t: "Kopfhörer mit Kabel" },
        { t: "einen Papierflieger, der mindestens 5 Meter weit fliegt", p: 3 },
        { t: "eine La-Ola-Welle mit mindestens 12 Personen", p: 3 }
      ],
      // Satz C
      [
        { t: "eine Person, die alle Planeten in der richtigen Reihenfolge nennt" },
        { t: "eine 2-Euro-Münze aus einem anderen Land als Deutschland" },
        { t: "eine Person, die 15 Liegestütze schafft", p: 3 },
        { t: "einen Füller" },
        { t: "eine Person, die die Quadratzahlen bis 20² fehlerfrei aufsagt", p: 3 },
        { t: "eine Thermoskanne" },
        { t: "eine Person, die alle Bundeskanzler:innen in der richtigen Reihenfolge nennt", p: 5 },
        { t: "einen Taschenspiegel" },
        { t: "eine Person, die einen Stift 10 Sekunden auf der Nase balanciert" },
        { t: "eine Person, die 15 Sekunden lang beatboxen kann" },
        { t: "einen Gegenstand, der älter als 30 Jahre ist (nachweisbar)", p: 3 },
        { t: "Geodreieck, Zirkel und Lineal zusammen" },
        { t: "eine Person, die ohne Uhr genau 30 Sekunden abschätzt (± 2 Sekunden)", p: 3 },
        { t: "eine Glasflasche" },
        { t: "einen Menschenknoten aus 8 Personen, der sich wieder entwirrt", p: 5 }
      ]
    ]
  }
});
