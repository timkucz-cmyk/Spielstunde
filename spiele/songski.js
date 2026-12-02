/* Songs erraten (KI) - aus "The Game 2" (Spiel 2)
   Tims Original: Liedtext von KI uebersetzt und ohne Musik vorgelesen.
   Liedtexte werden hier aus Urheberrechtsgruenden NICHT hinterlegt; stattdessen liest
   der Browser den woertlich ins Deutsche uebersetzten Titel in Amtsdeutsch vor. */
(function () {
  var vorsaetze = [
    "Amtliche Mitteilung. Gesucht wird ein Lied mit dem Titel: ",
    "Achtung, Durchsage. Das folgende Musikstück trägt den Namen: ",
    "Laut Aktenvermerk lautet der Titel des gesuchten Liedes: ",
    "Bekanntmachung der Musikbehörde. Titel in deutscher Übersetzung: "
  ];
  function amt(liste) {
    return liste.map(function (x, i) {
      return { sprich: vorsaetze[i % vorsaetze.length] + x[0] + ".", f: "🔊 Lied " + (i + 1), a: x[1] + " – " + x[2], info: "„" + x[0] + "“" };
    });
  }
  SPIELSTUNDE.spiel({
    id: "songski",
    titel: "Songs erraten (KI)",
    rubrik: "musik",
    herkunft: "folien",
    dauer: 10,
    material: "Lautsprecher",
    regeln: [
      "Der Computer liest den Liedtitel – wörtlich ins Deutsche übersetzt.",
      "Wer eine Lösung hat, steht auf und hat 3 Sekunden.",
      "Titel 2 · Interpret 2 · beides 5 Punkte."
    ],
    mechanik: "buzzer",
    wort: "Lied",
    antwortzeit: 3,
    punkteWahl: [{ t: "Titel", p: 2 }, { t: "Interpret", p: 2 }, { t: "Beides", p: 5 }],
    saetze: {
      "5-6": [
        amt([["Glücklich", "Happy", "Pharrell Williams"], ["Baby-Hai", "Baby Shark", "Pinkfong"], ["Brüllen", "Roar", "Katy Perry"],
             ["Schüttel es ab", "Shake It Off", "Taylor Swift"], ["Wir reden nicht über Bruno", "We Don't Talk About Bruno", "Encanto"], ["Feuerwerk", "Firework", "Katy Perry"]]),
        amt([["Kann das Gefühl nicht stoppen", "Can't Stop the Feeling!", "Justin Timberlake"], ["Lass es los", "Let It Go", "Die Eiskönigin"], ["Keine Sorgen", "Hakuna Matata", "Der König der Löwen"],
             ["Blau, da ba di", "Blue (Da Ba Dee)", "Eiffel 65"], ["Puppenmädchen", "Barbie Girl", "Aqua"], ["Klingelglocken", "Jingle Bells", "Weihnachtslied"]]),
        amt([["Letztes Weihnachten", "Last Christmas", "Wham!"], ["Weihnachtsmann, sag es mir", "Santa Tell Me", "Ariana Grande"], ["Unterwegs nach Hause zu Weihnachten", "Driving Home for Christmas", "Chris Rea"],
             ["Das Auge des Tigers", "Eye of the Tiger", "Survivor"], ["Wir sind die Champions", "We Are the Champions", "Queen"], ["Unter dem Meer", "Under the Sea", "Arielle, die Meerjungfrau"]])
      ],
      "7-10": [
        amt([["Ein schlechter Kerl", "Bad Guy", "Billie Eilish"], ["Die Form von dir", "Shape of You", "Ed Sheeran"], ["Blendende Lichter", "Blinding Lights", "The Weeknd"],
             ["Blumen", "Flowers", "Miley Cyrus"], ["So, wie es war", "As It Was", "Harry Styles"], ["Schwebend", "Levitating", "Dua Lipa"]]),
        amt([["Führerschein", "drivers license", "Olivia Rodrigo"], ["Oberstadt-Funk", "Uptown Funk", "Mark Ronson ft. Bruno Mars"], ["Vögel einer Feder", "Birds of a Feather", "Billie Eilish"],
             ["Sterben mit einem Lächeln", "Die With A Smile", "Lady Gaga & Bruno Mars"], ["Beruhige dich", "Calm Down", "Rema & Selena Gomez"], ["Regenschirm", "Umbrella", "Rihanna"]]),
        amt([["Alles, was ich zu Weihnachten will, bist du", "All I Want for Christmas Is You", "Mariah Carey"], ["Wollen sein", "Wannabe", "Spice Girls"], ["Weine mir einen Fluss", "Cry Me a River", "Justin Timberlake"],
             ["Tanzaffe", "Dance Monkey", "Tones and I"], ["Nähte", "Stitches", "Shawn Mendes"], ["Entschuldigung", "Sorry", "Justin Bieber"]])
      ],
      "11-13": [
        amt([["Riecht wie Teenager-Geist", "Smells Like Teen Spirit", "Nirvana"], ["Wunderwand", "Wonderwall", "Oasis"], ["Herr Hellseite", "Mr. Brightside", "The Killers"],
             ["Verrückt in Liebe", "Crazy in Love", "Beyoncé"], ["Sieben-Nationen-Armee", "Seven Nation Army", "The White Stripes"], ["Rollend in der Tiefe", "Rolling in the Deep", "Adele"]]),
        amt([["Böhmische Rhapsodie", "Bohemian Rhapsody", "Queen"], ["Gib niemals auf", "Never Gonna Give You Up", "Rick Astley"], ["Kirschen-Wein", "Cherry Wine", "Hozier"],
             ["Nimm mich mit zur Kirche", "Take Me to Church", "Hozier"], ["Jemand, den ich früher kannte", "Somebody That I Used to Know", "Gotye"], ["Ruf mich vielleicht an", "Call Me Maybe", "Carly Rae Jepsen"]]),
        amt([["Fahrend nach Hause zu Weihnachten", "Driving Home for Christmas", "Chris Rea"], ["Hotel Kalifornien", "Hotel California", "Eagles"], ["Süße Träume", "Sweet Dreams (Are Made of This)", "Eurythmics"],
             ["Glück haben", "Get Lucky", "Daft Punk"], ["Treppe zum Himmel", "Stairway to Heaven", "Led Zeppelin"], ["Sonntag, blutiger Sonntag", "Sunday Bloody Sunday", "U2"]])
      ]
    }
  });
})();
