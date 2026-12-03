/* Schaetzen - neu: Rubriken reihum waehlen, wer am naechsten liegt, punktet */
(function () {
  var R = {
    physik:   { t: "Physik & Technik", i: "⚡" },
    natur:    { t: "Erde & Natur", i: "🌍" },
    kultur:   { t: "Kultur & Geschichte", i: "🏛️" },
    film:     { t: "Film & Serien", i: "🎬" },
    musik:    { t: "Musik", i: "🎵" },
    personen: { t: "Personen", i: "👤" },
    sport:    { t: "Sport", i: "⚽" }
  };
  // Eintrag: { r: Rubrik, f: Frage, a: Zahl (Number), e: Einheit (kurz, "" wenn keine), info: kurze Einordnung (optional) }

  /* ---------- Klasse 5-6 ---------- */
  var A56 = [
    { r: "physik", f: "Wie viele Minuten braucht das Licht von der Sonne bis zur Erde?", a: 8, e: "min", info: "Genauer: etwa 8 Minuten und 20 Sekunden." },
    { r: "physik", f: "Wie hoch ist der Berliner Fernsehturm in Metern?", a: 368, e: "m", info: "Höchstes Bauwerk Deutschlands." },
    { r: "natur", f: "Wie viele Monate ist eine Elefantenmutter schwanger?", a: 22, e: "Monate", info: "Fast zwei Jahre – Rekord bei Landtieren." },
    { r: "natur", f: "Wie hoch ist der Mount Everest in Metern?", a: 8849, e: "m", info: "Höchster Berg der Erde." },
    { r: "kultur", f: "Wie hoch ist der Eiffelturm in Paris (mit Antenne) in Metern?", a: 330, e: "m", info: "Seit einer neuen Antenne 2022: 330 m." },
    { r: "kultur", f: "Wie viele Felder hat ein Schachbrett?", a: 64, e: "Felder", info: "8 · 8 = 64" },
    { r: "film", f: "In welchem Jahr kam „Die Eiskönigin“ (Frozen) ins Kino?", a: 2013, e: "", info: "Teil 2 folgte 2019." },
    { r: "film", f: "Wie viele Finger hat Micky Maus an einer Hand?", a: 4, e: "Finger", info: "Drei Finger und ein Daumen." },
    { r: "musik", f: "Wie viele Tasten hat ein Klavier?", a: 88, e: "Tasten", info: "52 weiße und 36 schwarze." },
    { r: "musik", f: "In welchem Jahr wurde Wolfgang Amadeus Mozart geboren?", a: 1756, e: "", info: "In Salzburg." },
    { r: "personen", f: "In welchem Jahr wurde Albert Einstein geboren?", a: 1879, e: "", info: "In Ulm." },
    { r: "personen", f: "Wie groß war der größte Mensch, der je gemessen wurde, in Zentimetern?", a: 272, e: "cm", info: "Robert Wadlow aus den USA: 2,72 m." },
    { r: "sport", f: "Wie breit ist ein Fußballtor in Metern?", a: 7.32, e: "m", info: "7,32 m breit und 2,44 m hoch." },
    { r: "sport", f: "Wie viele Löcher hat ein normaler Golfplatz?", a: 18, e: "Löcher" }
  ];
  var B56 = [
    { r: "physik", f: "Wie weit ist der Mond von der Erde entfernt in Kilometern?", a: 384400, e: "km", info: "Im Mittel – fast 10-mal um die Erde." },
    { r: "physik", f: "Wie viele Sekunden hat ein Tag?", a: 86400, e: "s", info: "24 · 60 · 60 = 86 400" },
    { r: "natur", f: "Wie viele Tage dauert es, bis aus einem Hühnerei ein Küken schlüpft?", a: 21, e: "Tage", info: "Genau drei Wochen." },
    { r: "natur", f: "Wie viele Herzen hat ein Oktopus?", a: 3, e: "Herzen", info: "Ein Hauptherz und zwei Kiemenherzen." },
    { r: "kultur", f: "In welchem Jahr wurde der LEGO-Stein zum Patent angemeldet?", a: 1958, e: "", info: "Er passt bis heute auf neue Steine." },
    { r: "kultur", f: "Vor etwa wie vielen Jahren wurden die großen Pyramiden von Gizeh gebaut?", a: 4500, e: "Jahre", info: "Rund 2500 Jahre vor Christus." },
    { r: "film", f: "In welchem Jahr kam der erste „Toy Story“-Film ins Kino?", a: 1995, e: "", info: "Erster ganz am Computer gemachter Kinofilm." },
    { r: "film", f: "In welchem Jahr kam „Der König der Löwen“ als Zeichentrickfilm ins Kino?", a: 1994, e: "" },
    { r: "musik", f: "Wie viele Saiten hat eine große Konzertharfe?", a: 47, e: "Saiten", info: "Eine Gitarre hat nur 6." },
    { r: "musik", f: "Wie alt war Mozart, als er seine ersten kleinen Musikstücke komponierte?", a: 5, e: "Jahre", info: "Ein echtes Wunderkind." },
    { r: "personen", f: "Wie alt wurde der älteste Mensch, dessen Alter sicher belegt ist?", a: 122, e: "Jahre", info: "Jeanne Calment aus Frankreich (1875–1997)." },
    { r: "personen", f: "In welchem Jahr wurde Astrid Lindgren geboren, die Erfinderin von Pippi Langstrumpf?", a: 1907, e: "", info: "In Schweden." },
    { r: "sport", f: "Wie hoch hängt ein Basketballkorb in Metern?", a: 3.05, e: "m", info: "Genau 10 Fuß = 3,05 m." },
    { r: "sport", f: "Wie viele Spielerinnen oder Spieler eines Volleyballteams stehen gleichzeitig auf dem Feld?", a: 6, e: "" }
  ];
  var C56 = [
    { r: "physik", f: "Wie heiß ist es an der Oberfläche der Sonne in Grad Celsius?", a: 5500, e: "°C", info: "Etwa 5500 °C – innen sind es Millionen Grad." },
    { r: "physik", f: "Wie viele Erdkugeln würden ungefähr in die Sonne passen?", a: 1300000, e: "", info: "Etwa 1,3 Millionen." },
    { r: "natur", f: "Wie hoch ist der höchste Baum der Welt (ein Küstenmammutbaum in den USA) in Metern?", a: 116, e: "m", info: "Er heißt „Hyperion“." },
    { r: "natur", f: "Wie hoch ist der Bungsberg, der höchste Berg Schleswig-Holsteins, in Metern?", a: 168, e: "m", info: "Die Zugspitze hat 2962 m." },
    { r: "kultur", f: "Wie viele Felder hat ein Monopoly-Spielbrett?", a: 40, e: "Felder", info: "Mit Los, Gefängnis und Frei Parken." },
    { r: "kultur", f: "Wie hoch ist der Kölner Dom in Metern?", a: 157, e: "m", info: "Seine Türme sind 157 m hoch." },
    { r: "film", f: "In welchem Jahr kam „Findet Nemo“ ins Kino?", a: 2003, e: "", info: "„Findet Dorie“ folgte 2016." },
    { r: "film", f: "In welchem Jahr lief die erste „Sendung mit der Maus“ im Fernsehen?", a: 1971, e: "" },
    { r: "musik", f: "Wie viele Löcher hat eine Blockflöte (vorne und hinten zusammen)?", a: 8, e: "Löcher", info: "Sieben vorne, eins hinten für den Daumen." },
    { r: "musik", f: "Wie viele Sinfonien hat Ludwig van Beethoven komponiert?", a: 9, e: "", info: "Die letzte enthält die „Ode an die Freude“." },
    { r: "personen", f: "Wie alt war Neil Armstrong, als er als erster Mensch den Mond betrat?", a: 38, e: "Jahre", info: "Mondlandung am 20. Juli 1969." },
    { r: "personen", f: "In welchem Jahr kam Christoph Kolumbus in Amerika an?", a: 1492, e: "" },
    { r: "sport", f: "Wie lang ist ein Schwimmbecken bei Olympischen Spielen in Metern?", a: 50, e: "m" },
    { r: "sport", f: "Wie groß ist ein Tischtennisball (Durchmesser) in Millimetern?", a: 40, e: "mm", info: "Er wiegt nur 2,7 g." }
  ];

  /* ---------- Klasse 7-10 ---------- */
  var A710 = [
    { r: "physik", f: "Wie schnell ist der Schall in der Luft in Metern pro Sekunde?", a: 343, e: "m/s", info: "Bei 20 °C – rund 1235 km/h." },
    { r: "physik", f: "Wie hoch ist der Burj Khalifa in Dubai in Metern?", a: 828, e: "m", info: "Höchstes Gebäude der Welt." },
    { r: "natur", f: "Wie tief ist die tiefste Stelle im Meer (Marianengraben) in Metern?", a: 11000, e: "m", info: "Etwa 11 000 m – tiefer als der Everest hoch ist." },
    { r: "natur", f: "Wie viele Staaten gibt es in Afrika?", a: 54, e: "", info: "Mehr als auf jedem anderen Kontinent." },
    { r: "kultur", f: "Wie hoch ist die Freiheitsstatue in New York samt Sockel in Metern?", a: 93, e: "m", info: "Die Figur allein misst etwa 46 m." },
    { r: "kultur", f: "Wie viele Jahre dauerte der „Hundertjährige Krieg“ zwischen England und Frankreich?", a: 116, e: "Jahre", info: "Von 1337 bis 1453." },
    { r: "film", f: "In welchem Jahr startete die Serie „Die Simpsons“?", a: 1989, e: "", info: "Längste Zeichentrickserie der USA." },
    { r: "film", f: "Wie viele Staffeln hat „Stranger Things“?", a: 5, e: "Staffeln", info: "Die fünfte und letzte Staffel erschien 2025." },
    { r: "musik", f: "In welchem Jahr gewann Lena mit „Satellite“ den Eurovision Song Contest?", a: 2010, e: "", info: "In Oslo." },
    { r: "musik", f: "In welchem Jahr erschien „Gangnam Style“ von PSY?", a: 2012, e: "", info: "Erstes YouTube-Video mit 1 Milliarde Aufrufen." },
    { r: "personen", f: "Wie alt wurde Wolfgang Amadeus Mozart?", a: 35, e: "Jahre", info: "1756–1791" },
    { r: "personen", f: "In welchem Jahr wurde Taylor Swift geboren?", a: 1989, e: "", info: "Ihr Album „1989“ ist nach ihrem Geburtsjahr benannt." },
    { r: "sport", f: "Wie lautet Usain Bolts Weltrekord über 100 Meter in Sekunden?", a: 9.58, e: "s", info: "9,58 s, aufgestellt 2009 in Berlin." },
    { r: "sport", f: "Wie lang ist ein Fußballfeld in einem großen Stadion in Metern?", a: 105, e: "m", info: "Standardmaß: 105 m · 68 m." }
  ];
  var B710 = [
    { r: "physik", f: "Wie schnell ist das Licht in Kilometern pro Sekunde?", a: 300000, e: "km/s", info: "Genau 299 792,458 km/s." },
    { r: "physik", f: "In welchem Jahr wurde das erste iPhone vorgestellt?", a: 2007, e: "", info: "Von Steve Jobs." },
    { r: "natur", f: "Wie viel Prozent der Erdoberfläche sind mit Wasser bedeckt?", a: 71, e: "%", info: "Gut zwei Drittel." },
    { r: "natur", f: "Wie hoch ist der Brocken, der höchste Berg im Harz, in Metern?", a: 1141, e: "m" },
    { r: "kultur", f: "Wie hoch ist die Cheops-Pyramide heute in Metern?", a: 139, e: "m", info: "Früher etwa 147 m – die Spitze fehlt." },
    { r: "kultur", f: "In welchem Jahr sank die Titanic?", a: 1912, e: "", info: "Auf ihrer ersten Fahrt." },
    { r: "film", f: "In welchem Jahr kam der erste „Iron Man“-Film ins Kino?", a: 2008, e: "", info: "Start des Marvel Cinematic Universe." },
    { r: "film", f: "Wie viele Filme gehören zur „Star Wars“-Skywalker-Saga (Episoden)?", a: 9, e: "Filme", info: "Episode I bis IX." },
    { r: "musik", f: "In welchem Jahr erschien „Despacito“ von Luis Fonsi?", a: 2017, e: "" },
    { r: "musik", f: "Wie viele Mitglieder hat die K-Pop-Band BTS?", a: 7, e: "" },
    { r: "personen", f: "Wie alt wurde Queen Elizabeth II.?", a: 96, e: "Jahre", info: "1926–2022" },
    { r: "personen", f: "In welchem Jahr wurde der YouTuber MrBeast geboren?", a: 1998, e: "" },
    { r: "sport", f: "Wie hoch hängt das Volleyballnetz bei den Männern in Metern?", a: 2.43, e: "m", info: "Bei den Frauen 2,24 m." },
    { r: "sport", f: "Wie viele Minuten reine Spielzeit hat ein NBA-Basketballspiel?", a: 48, e: "min", info: "4 Viertel à 12 Minuten." }
  ];
  var C710 = [
    { r: "physik", f: "Welche Spannung in Volt liefert eine normale Steckdose in Deutschland?", a: 230, e: "V" },
    { r: "physik", f: "Wie lang ist der Erdumfang am Äquator in Kilometern?", a: 40075, e: "km", info: "Rund 40 000 km." },
    { r: "natur", f: "Wie hoch ist der höchste Wasserfall der Welt (Salto Ángel) in Metern?", a: 979, e: "m", info: "In Venezuela." },
    { r: "natur", f: "Wie viele Beine hat ein Hummer (Scheren mitgezählt)?", a: 10, e: "Beine", info: "Er gehört zu den Zehnfußkrebsen." },
    { r: "kultur", f: "In welchem Jahr v. Chr. wurde Rom der Sage nach gegründet?", a: 753, e: "v. Chr.", info: "Merkspruch: „7-5-3, Rom kroch aus dem Ei.“" },
    { r: "kultur", f: "In welchem Jahr erschien „Minecraft“ in der fertigen Vollversion?", a: 2011, e: "" },
    { r: "film", f: "Wie viele Infinity-Steine gibt es im Marvel-Universum?", a: 6, e: "" },
    { r: "film", f: "In welchem Jahr lief „SpongeBob Schwammkopf“ zum ersten Mal im Fernsehen?", a: 1999, e: "", info: "In den USA." },
    { r: "musik", f: "In welchem Jahr erschien Michael Jacksons Album „Thriller“?", a: 1982, e: "", info: "Meistverkauftes Album aller Zeiten." },
    { r: "musik", f: "In welchem Jahr erschien „Blinding Lights“ von The Weeknd?", a: 2019, e: "" },
    { r: "personen", f: "In welchem Jahr wurde Lionel Messi geboren?", a: 1987, e: "", info: "In Rosario, Argentinien." },
    { r: "personen", f: "In welchem Jahr veröffentlichte Albert Einstein die Formel E = mc²?", a: 1905, e: "", info: "Sein „Wunderjahr“." },
    { r: "sport", f: "Wie schwer ist die Kugel beim Kugelstoßen der Männer in Kilogramm?", a: 7.26, e: "kg", info: "Bei den Frauen 4 kg." },
    { r: "sport", f: "Wie viele Punkte kann man beim Darts mit drei Pfeilen höchstens werfen?", a: 180, e: "Punkte", info: "Dreimal die Triple-20." }
  ];

  /* ---------- Klasse 11-13 ---------- */
  var A1113 = [
    { r: "physik", f: "Wie weit ist die Erde von der Sonne entfernt in Millionen Kilometern?", a: 150, e: "Mio. km", info: "Eine „Astronomische Einheit“." },
    { r: "physik", f: "Wie viel Grad Celsius beträgt der absolute Nullpunkt?", a: -273.15, e: "°C", info: "0 Kelvin = −273,15 °C" },
    { r: "natur", f: "Wie alt ist die Erde in Milliarden Jahren?", a: 4.6, e: "Mrd. Jahre", info: "Etwa 4,6 Milliarden Jahre." },
    { r: "natur", f: "Wie viele Chromosomen hat eine menschliche Körperzelle?", a: 46, e: "", info: "23 Paare." },
    { r: "kultur", f: "Wie viele Sitze hat der Deutsche Bundestag seit der Wahl 2025?", a: 630, e: "Sitze", info: "Durch die Wahlrechtsreform fest begrenzt." },
    { r: "kultur", f: "In welchem Jahr wurde der Euro als Bargeld eingeführt?", a: 2002, e: "", info: "Als Buchgeld schon 1999." },
    { r: "film", f: "Wie viele Folgen hat die Serie „Friends“ insgesamt?", a: 236, e: "Folgen", info: "10 Staffeln, 1994–2004." },
    { r: "film", f: "Wie viele Oscars gewann der Film „Titanic“?", a: 11, e: "Oscars", info: "Rekord, gemeinsam mit zwei anderen Filmen." },
    { r: "musik", f: "Wie viele Sekunden dauert „Bohemian Rhapsody“ von Queen?", a: 355, e: "s", info: "5:55 Minuten – ohne klassischen Refrain." },
    { r: "musik", f: "In welchem Jahr gewann ABBA mit „Waterloo“ den Eurovision Song Contest?", a: 1974, e: "" },
    { r: "personen", f: "Wie alt war Barack Obama bei seinem Amtsantritt als US-Präsident?", a: 47, e: "Jahre", info: "Amtsantritt im Januar 2009." },
    { r: "personen", f: "Wie viele Jahre war Angela Merkel Bundeskanzlerin?", a: 16, e: "Jahre", info: "2005–2021" },
    { r: "sport", f: "Wie weit ist der Weltrekord im Weitsprung der Männer in Metern?", a: 8.95, e: "m", info: "Mike Powell, 1991 – bis heute ungebrochen." },
    { r: "sport", f: "Wie viele Grand-Slam-Titel im Einzel gewann Steffi Graf?", a: 22, e: "Titel" }
  ];
  var B1113 = [
    { r: "physik", f: "Wie groß ist die Fallbeschleunigung auf dem Mond in m/s²?", a: 1.62, e: "m/s²", info: "Etwa ein Sechstel der Erde (9,81)." },
    { r: "physik", f: "Wie viele Sekunden braucht das Licht vom Mond zur Erde?", a: 1.3, e: "s", info: "Etwa 1,3 Sekunden." },
    { r: "natur", f: "Wie alt ist das Universum in Milliarden Jahren?", a: 13.8, e: "Mrd. Jahre", info: "Etwa dreimal so alt wie die Erde." },
    { r: "natur", f: "Wie viel Prozent der Luft sind Sauerstoff?", a: 21, e: "%", info: "Der Großteil (78 %) ist Stickstoff." },
    { r: "kultur", f: "In welchem Jahr veröffentlichte Martin Luther seine 95 Thesen?", a: 1517, e: "", info: "Beginn der Reformation." },
    { r: "kultur", f: "Wie viele Mitgliedstaaten haben die Vereinten Nationen?", a: 193, e: "Staaten" },
    { r: "film", f: "Wie viele Staffeln hat „Game of Thrones“?", a: 8, e: "Staffeln", info: "2011–2019" },
    { r: "film", f: "In welchem Jahr kam „Der Herr der Ringe: Die Gefährten“ ins Kino?", a: 2001, e: "" },
    { r: "musik", f: "In welchem Jahr erschien Nirvanas Album „Nevermind“?", a: 1991, e: "", info: "Mit „Smells Like Teen Spirit“." },
    { r: "musik", f: "Wie alt wurde Amy Winehouse?", a: 27, e: "Jahre", info: "Wie Jimi Hendrix, Janis Joplin und Kurt Cobain." },
    { r: "personen", f: "Wie alt war Mark Zuckerberg, als er Facebook gründete?", a: 19, e: "Jahre", info: "Im Februar 2004 als Harvard-Student." },
    { r: "personen", f: "Wie alt wurde Stephen Hawking?", a: 76, e: "Jahre", info: "1942–2018" },
    { r: "sport", f: "Wie hoch ist der Weltrekord im Hochsprung der Männer in Metern?", a: 2.45, e: "m", info: "Javier Sotomayor, 1993." },
    { r: "sport", f: "Wie viele olympische Goldmedaillen gewann Michael Phelps?", a: 23, e: "Medaillen", info: "Rekord aller Zeiten." }
  ];
  var C1113 = [
    { r: "physik", f: "Wie viel wiegt ein Liter Luft in Gramm?", a: 1.2, e: "g", info: "Bei 20 °C auf Meereshöhe." },
    { r: "physik", f: "In welcher Höhe in Kilometern beginnt nach üblicher Festlegung der Weltraum?", a: 100, e: "km", info: "Die sogenannte Kármán-Linie." },
    { r: "natur", f: "Wie hoch ist der Kilimandscharo in Metern?", a: 5895, e: "m", info: "Höchster Berg Afrikas." },
    { r: "natur", f: "Wie tief ist der Baikalsee an seiner tiefsten Stelle in Metern?", a: 1642, e: "m", info: "Tiefster See der Erde." },
    { r: "kultur", f: "In welchem Jahr ging Wikipedia online?", a: 2001, e: "" },
    { r: "kultur", f: "Wie hoch ist der Uhrturm „Big Ben“ in London in Metern?", a: 96, e: "m", info: "Offiziell „Elizabeth Tower“." },
    { r: "film", f: "In wie vielen James-Bond-Filmen spielte Daniel Craig die Hauptrolle?", a: 5, e: "Filme", info: "Von „Casino Royale“ bis „Keine Zeit zu sterben“." },
    { r: "film", f: "Wie viele Staffeln hat die US-Serie „The Office“?", a: 9, e: "Staffeln", info: "2005–2013" },
    { r: "musik", f: "In welchem Jahr erschien „Lose Yourself“ von Eminem?", a: 2002, e: "", info: "Erster Rap-Song mit einem Oscar." },
    { r: "musik", f: "In welchem Jahr wurde Spotify gegründet?", a: 2006, e: "", info: "In Stockholm." },
    { r: "personen", f: "In welchem Jahr wurde Johann Wolfgang von Goethe geboren?", a: 1749, e: "", info: "In Frankfurt am Main." },
    { r: "personen", f: "Wie viele verschiedene Personen waren bisher Bundeskanzler (Stand 2026)?", a: 10, e: "", info: "Von Adenauer bis Merz." },
    { r: "sport", f: "Wie viele Kilometer fährt man beim Ironman-Triathlon mit dem Rad?", a: 180, e: "km", info: "Dazu 3,8 km Schwimmen und ein Marathon." },
    { r: "sport", f: "Wie viele Formel-1-Weltmeistertitel gewann Michael Schumacher?", a: 7, e: "Titel" }
  ];

  SPIELSTUNDE.spiel({
    id: "schaetzen", titel: "Schätzen", rubrik: "wissen", herkunft: "neu", dauer: 15,
    material: "Zettel und Stift je Team",
    regeln: [
      "Reihum wählt ein Team die Rubrik.",
      "Alle Teams schreiben eine Zahl auf – 30 Sekunden.",
      "Wer am nächsten dran ist: 3 Punkte, genau getroffen: 5."
    ],
    mechanik: "schaetzen", rubriken: R, punkte: 3, punkteExakt: 5, zeit: 30,
    saetze: { "5-6": [A56, B56, C56], "7-10": [A710, B710, C710], "11-13": [A1113, B1113, C1113] }
  });
})();
