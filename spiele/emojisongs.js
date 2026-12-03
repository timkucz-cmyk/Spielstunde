/* Emoji-Songs - neu: Liedtitel als Emoji-Folge */
(function () {
  // [Emojis, Titel, Interpret, Spotify-Suche (optional)]
  function k(liste) { return liste.map(function (x) { return { emoji: x[0], a: x[1] + " – " + x[2], suche: x[3] || (x[1] + " " + x[2]) }; }); }

  // Klasse 5-6: Kinderlieder, Disney und Film, Partyhits
  var A56 = k([
    ["❓⛄🔨", "Willst du einen Schneemann bauen?", "Die Eiskönigin", "Willst du einen Schneemann bauen"],
    ["⬇️🌊🐠", "Unter dem Meer", "Arielle, die Meerjungfrau", "Unter dem Meer Arielle"],
    ["🦉⚡🧙", "Hedwig's Theme (Harry Potter)", "John Williams", "Hedwig's Theme John Williams"],
    ["👵🐔🏍️", "Meine Oma fährt im Hühnerstall Motorrad", "Kinderlied", "Meine Oma fährt im Hühnerstall Motorrad"],
    ["🐒🐒🏃🌲", "Die Affen rasen durch den Wald", "Kinderlied", "Die Affen rasen durch den Wald"],
    ["💚💚💚👕", "Grün, grün, grün sind alle meine Kleider", "Kinderlied", "Grün grün grün sind alle meine Kleider"],
    ["🥇✨", "Golden", "HUNTR/X (KPop Demon Hunters)", "Golden HUNTR/X"],
    ["🍋🌳", "Lemon Tree", "Fool's Garden"],
    ["🔥👷", "Firework", "Katy Perry"],
    ["👏👏", "Applaus, Applaus", "Sportfreunde Stiller"]
  ]);
  var B56 = k([
    ["♾️⭕🦁", "Der ewige Kreis", "Der König der Löwen", "Der ewige Kreis König der Löwen"],
    ["⭐⚔️🚀", "Star Wars (Titelmusik)", "John Williams", "Star Wars Main Title John Williams"],
    ["🧙‍♀️🧹", "Bibi Blocksberg (Titellied)", "Bibi Blocksberg", "Bibi Blocksberg Lied"],
    ["🐦💍💒", "Ein Vogel wollte Hochzeit machen", "Kinderlied", "Ein Vogel wollte Hochzeit machen"],
    ["🐝🐝🐝", "Summ, summ, summ", "Kinderlied", "Summ summ summ Bienchen summ herum"],
    ["🔴🐴", "Das rote Pferd", "Markus Becker"],
    ["✈️🎶", "Fliegerlied (So ein schöner Tag)", "Tim Toupet", "Fliegerlied So ein schöner Tag"],
    ["💛🚢", "Yellow Submarine", "The Beatles"],
    ["💃🐒", "Dance Monkey", "Tones and I"],
    ["🎂🌊", "Cake by the Ocean", "DNCE"]
  ]);
  var C56 = k([
    ["🏮🏮", "Laterne, Laterne", "Kinderlied", "Laterne Laterne Sonne Mond und Sterne"],
    ["😍🎂👶", "Wie schön, dass du geboren bist", "Rolf Zuckowski"],
    ["👻🚫", "Ghostbusters", "Ray Parker Jr."],
    ["🧱👀🐛", "Auf der Mauer, auf der Lauer", "Kinderlied", "Auf der Mauer auf der Lauer"],
    ["🙋⏰👑", "Ich will jetzt gleich König sein", "Der König der Löwen", "Ich will jetzt gleich König sein"],
    ["☠️⛵🏝️", "He's a Pirate (Fluch der Karibik)", "Klaus Badelt", "He's a Pirate Klaus Badelt"],
    ["🐦🐤🦜🦅✅", "Alle Vögel sind schon da", "Kinderlied", "Alle Vögel sind schon da"],
    ["🤏💚🌵", "Mein kleiner grüner Kaktus", "Comedian Harmonists"],
    ["⭐📛", "Ein Stern (… der deinen Namen trägt)", "DJ Ötzi & Nik P.", "Ein Stern der deinen Namen trägt DJ Ötzi"],
    ["🥤💥", "Soda Pop", "Saja Boys (KPop Demon Hunters)", "Soda Pop Saja Boys"]
  ]);

  // Klasse 7-10: aktuelle Hits, TikTok, Deutschrap und Deutschpop
  var A710 = k([
    ["🍉🍬", "Watermelon Sugar", "Harry Styles"],
    ["🔥🌊", "Heat Waves", "Glass Animals"],
    ["🏃⬆️⛰️", "Running Up That Hill", "Kate Bush"],
    ["🌊👀", "Ocean Eyes", "Billie Eilish"],
    ["⭐👦", "Starboy", "The Weeknd ft. Daft Punk", "Starboy The Weeknd"],
    ["☁️4️⃣", "Wolke 4", "Philipp Dittberner & Marv", "Wolke 4 Philipp Dittberner"],
    ["🔮💗", "Zukunft Pink", "Peter Fox ft. Inéz", "Zukunft Pink Peter Fox"],
    ["👨‍🚀🌊", "Astronaut in the Ocean", "Masked Wolf"],
    ["🍀👶", "Good Luck, Babe!", "Chappell Roan"],
    ["2️⃣🍬", "Too Sweet", "Hozier"]
  ]);
  var B710 = k([
    ["☄️🌌", "Komet", "Udo Lindenberg & Apache 207", "Komet Udo Lindenberg Apache 207"],
    ["🏭👶", "Industry Baby", "Lil Nas X & Jack Harlow", "Industry Baby Lil Nas X"],
    ["🧥🌦️", "Sweater Weather", "The Neighbourhood"],
    ["📻☢️", "Radioactive", "Imagine Dragons"],
    ["🔢⭐⭐", "Counting Stars", "OneRepublic"],
    ["🥇✨", "Golden", "HUNTR/X (KPop Demon Hunters)", "Golden HUNTR/X"],
    ["🎨🏙️🔴", "Paint The Town Red", "Doja Cat"],
    ["🤐💃", "Shut Up and Dance", "Walk the Moon"],
    ["🧨💥", "Dynamite", "BTS"],
    ["2️⃣0️⃣0️⃣🏎️", "200 km/h", "Apache 207"]
  ]);
  var C710 = k([
    ["🐒🐘🦁", "Animals", "Martin Garrix"],
    ["🐋⛵", "Wellerman", "Nathan Evans"],
    ["⏰👤⬆️", "Wake Me Up", "Avicii"],
    ["🌃🔄", "Night Changes", "One Direction"],
    ["🧠❤️", "Head & Heart", "Joel Corry ft. MNEK", "Head & Heart Joel Corry"],
    ["☔☂️", "Umbrella", "Rihanna ft. Jay-Z", "Umbrella Rihanna"],
    ["☀️🌸", "Sunflower", "Post Malone & Swae Lee", "Sunflower Post Malone"],
    ["1️⃣9️⃣4️⃣🌍", "194 Länder", "Mark Forster"],
    ["🖼️🖼️🧠", "Bilder im Kopf", "Sido"],
    ["🥤💥", "Soda Pop", "Saja Boys (KPop Demon Hunters)", "Soda Pop Saja Boys"]
  ]);

  // Klasse 11-13: Hits 2000er bis 2020er und Klassiker
  var A1113 = k([
    ["🃏😐", "Poker Face", "Lady Gaga"],
    ["👁️🐯", "Eye of the Tiger", "Survivor"],
    ["💧🚽", "Waterloo", "ABBA"],
    ["🕐🕑🕒", "Clocks", "Coldplay"],
    ["🛣️🔥", "Highway to Hell", "AC/DC"],
    ["😇⭕", "Halo", "Beyoncé"],
    ["⬛➡️🔵", "Schwarz zu blau", "Peter Fox"],
    ["🌍🦁🐘", "Africa", "Toto"],
    ["🏃🚗🚗", "Chasing Cars", "Snow Patrol"],
    ["💜☁️☁️", "Lila Wolken", "Marteria, Yasha & Miss Platnum", "Lila Wolken Marteria"]
  ]);
  var B1113 = k([
    ["💃👑", "Dancing Queen", "ABBA"],
    ["🧟😱", "Thriller", "Michael Jackson"],
    ["☠️🧪", "Toxic", "Britney Spears"],
    ["🌌⭐⭐⭐", "A Sky Full of Stars", "Coldplay"],
    ["🍬💤", "Sweet Dreams (Are Made of This)", "Eurythmics", "Sweet Dreams Eurythmics"],
    ["💾😢", "Save Your Tears", "The Weeknd"],
    ["➡️🌧️🌀", "Durch den Monsun", "Tokio Hotel"],
    ["🌑🐴", "Dark Horse", "Katy Perry ft. Juicy J", "Dark Horse Katy Perry"],
    ["🙋➡️⛪", "Take Me to Church", "Hozier"],
    ["👨‍🚀🚀", "Astronaut", "Sido ft. Andreas Bourani", "Astronaut Sido Andreas Bourani"]
  ]);
  var C1113 = k([
    ["💎💎", "Diamonds", "Rihanna"],
    ["🚀👨", "Rocket Man", "Elton John"],
    ["🎨⬛", "Paint It Black", "The Rolling Stones"],
    ["👋👋", "Bye Bye", "Cro"],
    ["💜🌧️", "Purple Rain", "Prince"],
    ["🍬🍭", "Sugar", "Maroon 5"],
    ["🏨🌴☀️", "Hotel California", "Eagles"],
    ["😱➡️❤️", "Schrei nach Liebe", "Die Ärzte"],
    ["⏰🔄", "Zeit, dass sich was dreht", "Herbert Grönemeyer", "Zeit dass sich was dreht Grönemeyer"],
    ["9️⃣9️⃣🎈", "99 Luftballons", "Nena"]
  ]);

  SPIELSTUNDE.spiel({
    id: "emojisongs", titel: "Emoji-Songs", rubrik: "musik", herkunft: "neu", dauer: 10,
    material: "",
    regeln: [
      "Die Emojis ergeben einen Liedtitel.",
      "Wer ihn erkennt, steht auf – 3 Sekunden. Falsch: Team für dieses Lied raus.",
      "Titel 2 · Interpret 2 · beides 5 Punkte – danach läuft das Lied an."
    ],
    mechanik: "buzzer", spotify: true, wort: "Song", antwortzeit: 3,
    punkteWahl: [{ t: "Titel", p: 2 }, { t: "Interpret", p: 2 }, { t: "Beides", p: 5 }],
    saetze: { "5-6": [A56, B56, C56], "7-10": [A710, B710, C710], "11-13": [A1113, B1113, C1113] }
  });
})();
