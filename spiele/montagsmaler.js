/* Montagsmaler - aus "Quiz" (Spiel 2) */
SPIELSTUNDE.spiel({
  id: "montagsmaler",
  titel: "Montagsmaler",
  rubrik: "kreativ",
  herkunft: "folien",
  dauer: 15,
  material: "Tafel und Kreide – oder Tablet am Beamer",
  regeln: [
    "Eine Person zeichnet an der Tafel oder auf dem Tablet – ohne Buchstaben und Zahlen.",
    "Nur das eigene Team rät, 60 Sekunden.",
    "Jeder erratene Begriff: 1 Punkt."
  ],
  mechanik: "begriffe",
  zeichnen: true,
  zeit: 60,
  jeBegriffe: 1,
  modi: ["Zeichnen"],
  saetze: {
    "5-6": [
      [
        "Haus", "Sonne", "Katze", "Schiff", "Baum", "Auto", "Blume", "Fisch", "Schneemann", "Apfel",
        "Brille", "Regenschirm", "Schmetterling", "Krone", "Burg", "Eis", "Flugzeug", "Pilz", "Banane", "Giraffe",
        "Elefant", "Schlange", "Regenbogen", "Zahnbürste", "Torte", "Tisch", "Lampe", "Hase", "Maus", "Frosch",
        "Schildkröte", "Kirsche", "Karotte", "Traktor", "Feuerwehrauto", "Boot", "Schaukel", "Sandburg", "Luftballon", "Hexe",
        "Pirat", "Roboter", "Gespenst", "Kürbis", "Tannenbaum", "Osterei", "Socke", "Handschuh", "Bleistift", "Schere",
        "Buch", "Fernseher", "Telefon", "Tür", "Fenster", "Treppe", "Zaun", "Brot", "Eule", "Nest"
      ],
      [
        "Hund", "Ball", "Mond", "Kerze", "Bett", "Brücke", "Schnecke", "Gitarre", "Leiter", "Stern",
        "Ente", "Tasse", "Zug", "Kaktus", "Igel", "Drachen", "Schlüssel", "Wolke", "Affe", "Löwe",
        "Krokodil", "Pinguin", "Wal", "Hai", "Krake", "Marienkäfer", "Raupe", "Ameise", "Zitrone", "Ananas",
        "Weintrauben", "Tomate", "Brezel", "Pizza", "Pommes", "Lolli", "Hubschrauber", "Motorrad", "Polizeiauto", "Bagger",
        "U-Boot", "Ritter", "Prinzessin", "Einhorn", "Meerjungfrau", "Clown", "Schneeflocke", "Blitz", "Vulkan", "Berg",
        "Kirche", "Mütze", "Kleid", "Rucksack", "Trommel", "Geige", "Kamera", "Teddybär", "Puppe", "Zahn"
      ],
      [
        "Pferd", "Herz", "Uhr", "Rakete", "Biene", "Hut", "Zelt", "Erdbeere", "Fahrrad", "Insel",
        "Schaf", "Löffel", "Glocke", "Spinne", "Leuchtturm", "Geschenk", "Kuh", "Anker", "Hahn", "Schwein",
        "Ziege", "Esel", "Bär", "Fuchs", "Eichhörnchen", "Papagei", "Storch", "Delfin", "Qualle", "Seestern",
        "Krebs", "Muschel", "Melone", "Gurke", "Ei", "Käse", "Muffin", "Kinderwagen", "Roller", "Laterne",
        "Wecker", "Besen", "Eimer", "Schaufel", "Gabel", "Teller", "Badewanne", "Sofa", "Kamm", "Spiegel",
        "Regenwurm", "Iglu", "Windmühle", "Sonnenblume", "Palme", "Hammer", "Säge", "Würfel", "Schatzkiste", "Fernglas"
      ]
    ],
    "7-10": [
      [
        "Handyakku", "Schulranzen", "Lagerfeuer", "Achterbahn", "Wasserfall", "Fußballtor", "Eiffelturm", "Vampir", "Hängematte", "Stoppschild",
        "Pizzaofen", "Unterwasser", "Gewitter", "Drohne", "Skateboard", "Sanduhr", "Zahnspange", "Kopfhörer", "Selfie", "Spielkonsole",
        "Popcorn", "Zombie", "Mumie", "Werwolf", "Superheld", "Ninja", "Astronaut", "Feuerwerk", "Snowboard", "Trampolin",
        "Rollschuh", "Basketballkorb", "Boxhandschuh", "Zahnarzt", "Krankenwagen", "Smartwatch", "Ladekabel", "Emoji", "Sonnenuntergang", "Lawine",
        "Mondlandung", "Satellit", "Teleskop", "Einkaufswagen", "Rolltreppe", "Fahrstuhl", "Tankstelle", "Baustelle", "Zebrastreifen", "Bushaltestelle",
        "Tafel", "Taschenrechner", "Lineal", "Radiergummi", "Spitzer", "Gameboy", "Laptop", "Tastatur", "Mauszeiger", "Ladebalken"
      ],
      [
        "Tornado", "Mikroskop", "Taucher", "Wüste", "Leuchtrakete", "Pyramide", "Ritterrüstung", "Schneeballschlacht", "Kassenbon", "Reißverschluss",
        "Hochhaus", "Seifenblase", "Fallschirm", "Dinosaurier", "Weltkugel", "Kompass", "Kühlschrank", "Bumerang", "Döner", "Burger",
        "Hotdog", "Sushi", "Spaghetti", "Pfannkuchen", "Milchshake", "Zuckerwatte", "Lebkuchenhaus", "Schneekugel", "Adventskranz", "Osterhase",
        "Geisterbahn", "Riesenrad", "Karussell", "Autoscooter", "Minigolf", "Bowling", "Angler", "Surfer", "Segelboot", "Kanu",
        "Wasserrutsche", "Sprungturm", "Schwimmflügel", "Liegestuhl", "Wohnwagen", "Bergsteiger", "Seilbahn", "Schlitten", "Eishockey", "Eisbär",
        "Polarlicht", "Iglu", "Kaugummi", "Strohhalm", "Zahnpasta", "Föhn", "Pflaster", "Thermometer", "Rollstuhl", "Gipsbein"
      ],
      [
        "Freiheitsstatue", "Strandkorb", "Würfel", "Bügeleisen", "Vogelnest", "Schatzkiste", "Zirkuszelt", "Ampel", "Gießkanne", "Hammer",
        "Ufo", "Kran", "Waschbär", "Zauberstab", "Schornstein", "Erdbeben", "Gefängnis", "Raupe", "Zeitmaschine", "Geheimagent",
        "Detektiv", "Lupe", "Fingerabdruck", "Fußspur", "Schatzkarte", "Piratenschiff", "Flaschenpost", "Leuchtturm", "Schiffbruch", "Haifischflosse",
        "Korallenriff", "Seepferdchen", "Elektroauto", "Windrad", "Solaranlage", "Staudamm", "Bohrmaschine", "Werkzeugkasten", "Schraubenzieher", "Klebeband",
        "Wäscheleine", "Staubsauger", "Mikrowelle", "Toaster", "Waschmaschine", "Hausschuh", "Bademantel", "Kronleuchter", "Mausefalle", "Vogelscheuche",
        "Briefkasten", "Dartscheibe", "Kartenhaus", "Marionette", "Schachbrett", "Wetterhahn", "Rettungsring", "Sprechblase", "Zauberhut", "Hufeisen"
      ]
    ],
    "11-13": [
      [
        "Inflation", "Demokratie", "Wahlurne", "Börsencrash", "Burnout", "Photosynthese", "Schwerkraft", "Gewaltenteilung", "Lampenfieber", "Fernweh",
        "Ohrwurm", "Zeitreise", "Prokrastination", "Schwarzes Loch", "Datenschutz", "Gänsehaut", "Kaffeeklatsch", "Hamsterrad", "Klimawandel", "Bürokratie",
        "Wahlkampf", "Pressefreiheit", "Shitstorm", "Influencer", "Homeoffice", "Midlife-Crisis", "Liebeskummer", "Heimweh", "Schadenfreude", "Ironie",
        "Déjà-vu", "Zeitdruck", "Leistungsdruck", "Evolution", "Urknall", "Magnetfeld", "Treibhauseffekt", "Kernfusion", "Lichtgeschwindigkeit", "Doppelhelix",
        "Zellteilung", "Nahrungskette", "Wasserkreislauf", "Börse", "Schuldenberg", "Steuererklärung", "Mietvertrag", "Führerschein", "Abiball", "Abschlussfahrt",
        "Klausurenphase", "Nachsitzen", "Spickzettel", "Gruppenarbeit", "Elternabend", "Fake News", "Ohnmacht", "Lampenschirm", "Jetlag", "Sonnenbrand"
      ],
      [
        "Brainstorming", "Mondfinsternis", "Teufelskreis", "Wolkenkratzer", "Lebenslauf", "Klimaanlage", "Bundesadler", "Eisberg", "Stromkreis", "Kettenreaktion",
        "Stammbaum", "Morgenmuffel", "Glühbirne", "Atomkern", "Höhenangst", "Feierabend", "Sackgasse", "Wackelpudding", "Kapitalismus", "Monarchie",
        "Diktatur", "Revolution", "Mauerfall", "Wiedervereinigung", "Kalter Krieg", "Völkerwanderung", "Industrialisierung", "Fließband", "Künstliche Intelligenz", "Algorithmus",
        "Passwort", "Firewall", "Hackerangriff", "Impfung", "Quarantäne", "Placebo", "Allergie", "Muskelkater", "Winterschlaf", "Frühlingsgefühle",
        "Bauchgefühl", "Kopfkino", "Luftschloss", "Achillesferse", "Trojanisches Pferd", "Damoklesschwert", "Büchse der Pandora", "Sisyphusarbeit", "Wendepunkt", "Kompromiss",
        "Gipfeltreffen", "Rettungsschirm", "Mondlandung", "Generationenkonflikt", "Fachkräftemangel", "Rushhour", "Pendler", "Landflucht", "Massentourismus", "Kreuzfahrt"
      ],
      [
        "Globalisierung", "Teamarbeit", "Sonnenfinsternis", "Hängebrücke", "Elfmeterschießen", "Tiefseetaucher", "Wetterbericht", "Kreuzverhör", "Zwickmühle", "Seifenoper",
        "Doppelleben", "Schneckentempo", "Zugzwang", "Geisterfahrer", "Frühjahrsputz", "Gedankenblitz", "Lügendetektor", "Rotstift", "Pubertät", "Backpacker",
        "Roadtrip", "Wohngemeinschaft", "Umzug", "Bewerbungsgespräch", "Praktikum", "Beförderung", "Kündigung", "Rente", "Streik", "Demonstration",
        "Petition", "Volksabstimmung", "Koalition", "Opposition", "Bundestag", "Grundgesetz", "Menschenrechte", "Pressekonferenz", "Talkshow", "Livestream",
        "Podcast", "Energiewende", "Mülltrennung", "Plastikmüll", "Recycling", "Artensterben", "Waldbrand", "Hitzewelle", "Dürre", "Überschwemmung",
        "Eisschmelze", "Kurzarbeit", "Lieferkette", "Gegenwind", "Sternschnuppe", "Schlaflosigkeit", "Wutanfall", "Gewissensbisse", "Rampenlicht", "Kreisverkehr"
      ]
    ]
  }
});
