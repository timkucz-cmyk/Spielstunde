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
      ["Haus", "Sonne", "Katze", "Schiff", "Baum", "Auto", "Blume", "Fisch", "Schneemann", "Apfel", "Brille", "Regenschirm", "Schmetterling", "Krone", "Burg", "Eis", "Flugzeug", "Pilz"],
      ["Hund", "Ball", "Mond", "Kerze", "Bett", "Brücke", "Schnecke", "Gitarre", "Leiter", "Stern", "Ente", "Tasse", "Zug", "Kaktus", "Igel", "Drachen", "Schlüssel", "Wolke"],
      ["Pferd", "Herz", "Uhr", "Rakete", "Biene", "Hut", "Zelt", "Erdbeere", "Fahrrad", "Insel", "Schaf", "Löffel", "Glocke", "Spinne", "Leuchtturm", "Geschenk", "Kuh", "Anker"]
    ],
    "7-10": [
      ["Handyakku", "Schulranzen", "Lagerfeuer", "Achterbahn", "Wasserfall", "Fußballtor", "Eiffelturm", "Vampir", "Hängematte", "Stoppschild", "Pizzaofen", "Unterwasser", "Gewitter", "Drohne", "Skateboard", "Sanduhr", "Zahnspange", "Kopfhörer"],
      ["Tornado", "Mikroskop", "Taucher", "Wüste", "Leuchtrakete", "Pyramide", "Ritterrüstung", "Schneeballschlacht", "Kassenbon", "Reißverschluss", "Hochhaus", "Seifenblase", "Fallschirm", "Dinosaurier", "Weltkugel", "Kompass", "Kühlschrank", "Bumerang"],
      ["Freiheitsstatue", "Strandkorb", "Würfel", "Bügeleisen", "Vogelnest", "Schatzkiste", "Zirkuszelt", "Ampel", "Gießkanne", "Hammer", "Ufo", "Kran", "Waschbär", "Zauberstab", "Schornstein", "Erdbeben", "Gefängnis", "Raupe"]
    ],
    "11-13": [
      ["Inflation", "Demokratie", "Wahlurne", "Börsencrash", "Burnout", "Photosynthese", "Schwerkraft", "Gewaltenteilung", "Lampenfieber", "Fernweh", "Ohrwurm", "Zeitreise", "Prokrastination", "Schwarzes Loch", "Datenschutz", "Gänsehaut", "Kaffeeklatsch", "Hamsterrad"],
      ["Brainstorming", "Mondfinsternis", "Teufelskreis", "Wolkenkratzer", "Lebenslauf", "Klimaanlage", "Bundesadler", "Eisberg", "Stromkreis", "Kettenreaktion", "Stammbaum", "Morgenmuffel", "Glühbirne", "Atomkern", "Höhenangst", "Feierabend", "Sackgasse", "Wackelpudding"],
      ["Globalisierung", "Teamarbeit", "Sonnenfinsternis", "Hängebrücke", "Elfmeterschießen", "Tiefseetaucher", "Wetterbericht", "Kreuzverhör", "Zwickmühle", "Seifenoper", "Doppelleben", "Schneckentempo", "Zugzwang", "Geisterfahrer", "Frühjahrsputz", "Gedankenblitz", "Lügendetektor", "Rotstift"]
    ]
  }
});
