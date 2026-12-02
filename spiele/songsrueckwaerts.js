/* Songs rueckwaerts - aus "Quiz"
   Lied als Audiodatei vom Rechner waehlen, die Seite spielt es rueckwaerts (WebAudio).
   Eintraege = Vorschlaege mit markantem Refrain; die Datei muss Tim selbst bereitstellen. */
(function () {
  function v(liste) { return liste.map(function (x, i) { return { f: "🎧 Lied " + (i + 1) + " – Datei laden, dann ⏪", a: x }; }); }
  SPIELSTUNDE.spiel({
    id: "songsrueckwaerts",
    titel: "Songs rückwärts",
    rubrik: "musik",
    herkunft: "folien",
    dauer: 10,
    material: "Audiodateien der Lieder auf dem Rechner",
    regeln: [
      "Das Lied läuft rückwärts – wer es erkennt, steht auf.",
      "3 Sekunden für die Antwort, falsch: Team für dieses Lied raus.",
      "Richtiger Titel: 3 Punkte."
    ],
    mechanik: "buzzer",
    rueckwaerts: true,
    wort: "Lied",
    punkte: 3,
    saetze: {
      "5-6": [
        v(["Happy – Pharrell Williams", "Baby Shark – Pinkfong", "Lass jetzt los – Die Eiskönigin", "Jingle Bells", "Waka Waka – Shakira", "Ein Hoch auf uns – Andreas Bourani"]),
        v(["Hakuna Matata – Der König der Löwen", "Gangnam Style – PSY", "Roar – Katy Perry", "Last Christmas – Wham!", "Atemlos durch die Nacht – Helene Fischer", "99 Luftballons – Nena"]),
        v(["Shake It Off – Taylor Swift", "Can’t Stop the Feeling! – Justin Timberlake", "In der Weihnachtsbäckerei – Rolf Zuckowski", "Lieblingsmensch – Namika", "Firework – Katy Perry", "Cordula Grün – Josh."])
      ],
      "7-10": [
        v(["Bad Guy – Billie Eilish", "Shape of You – Ed Sheeran", "Despacito – Luis Fonsi", "Uptown Funk – Mark Ronson ft. Bruno Mars", "Dance Monkey – Tones and I", "Barbie Girl – Aqua"]),
        v(["Blinding Lights – The Weeknd", "Flowers – Miley Cyrus", "Espresso – Sabrina Carpenter", "Levitating – Dua Lipa", "Wannabe – Spice Girls", "All I Want for Christmas Is You – Mariah Carey"]),
        v(["As It Was – Harry Styles", "APT. – ROSÉ & Bruno Mars", "Calm Down – Rema & Selena Gomez", "Roller – Apache 207", "Mambo No. 5 – Lou Bega", "Blue (Da Ba Dee) – Eiffel 65"])
      ],
      "11-13": [
        v(["Bohemian Rhapsody – Queen", "Seven Nation Army – The White Stripes", "Billie Jean – Michael Jackson", "Mr. Brightside – The Killers", "Rolling in the Deep – Adele", "Haus am See – Peter Fox"]),
        v(["Smells Like Teen Spirit – Nirvana", "Wonderwall – Oasis", "Crazy in Love – Beyoncé", "Hey Ya! – OutKast", "Palmen aus Plastik – Bonez MC & RAF Camora", "Never Gonna Give You Up – Rick Astley"]),
        v(["Umbrella – Rihanna", "Get Lucky – Daft Punk", "Somebody That I Used to Know – Gotye", "Tage wie diese – Die Toten Hosen", "Take On Me – a-ha", "Sweet Dreams – Eurythmics"])
      ]
    }
  });
})();
