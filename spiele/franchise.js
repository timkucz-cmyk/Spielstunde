// Franchise: Film-/Serien-/Spiele-Welten als Kinder-Wachsmalzeichnung (KI; aus "The Game 2" + neu mit ChatGPT)
(function () {
  var M = "medien/franchise/";
  var F = {
    hp:        { bild: M + "harry-potter.jpg", a: "Harry Potter", info: "Buch- und Filmreihe nach J. K. Rowling." },
    hdr:       { bild: M + "herr-der-ringe.jpg", a: "Der Herr der Ringe", info: "Fantasy-Roman von J. R. R. Tolkien, verfilmt von Peter Jackson." },
    sw:        { bild: M + "star-wars.jpg", a: "Star Wars", info: "Filmreihe, 1977 von George Lucas gestartet." },
    minecraft: { bild: M + "minecraft.jpg", a: "Minecraft", info: "Klötzchen-Spiel von Mojang." },
    jurassic:  { bild: M + "jurassic-park.jpg", a: "Jurassic Park", info: "Dinosaurier-Film von Steven Spielberg (1993)." },
    angry:     { bild: M + "angry-birds.jpg", a: "Angry Birds", info: "Handyspiel: Vögel gegen Schweine, per Schleuder." },
    amongus:   { bild: M + "among-us.jpg", a: "Among Us", info: "Online-Spiel: Wer ist der Verräter im Raumschiff?" },
    asterix:   { bild: M + "asterix-und-obelix.jpg", a: "Asterix und Obelix", info: "Comicreihe von Goscinny und Uderzo." },
    benjamin:  { bild: M + "benjamin-bluemchen.jpg", a: "Benjamin Blümchen", info: "Hörspielreihe über einen sprechenden Elefanten." },
    bibi:      { bild: M + "bibi-blocksberg.jpg", a: "Bibi Blocksberg", info: "Hörspielreihe über eine kleine Hexe." },
    jimknopf:  { bild: M + "jim-knopf.jpg", a: "Jim Knopf und Lukas der Lokomotivführer", info: "Kinderbuch von Michael Ende." },
    pacman:    { bild: M + "pac-man.jpg", a: "Pac-Man", info: "Arcade-Spiel von 1980." },
    pumuckl:   { bild: M + "pumuckl.jpg", a: "Pumuckl", info: "Kobold-Geschichten von Ellis Kaut." },
    tetris:    { bild: M + "tetris.jpg", a: "Tetris", info: "Puzzlespiel aus der Sowjetunion (1984)." },
    titanic:   { bild: M + "titanic.jpg", a: "Titanic", info: "Film von James Cameron (1997)." },
    wickie:    { bild: M + "wickie.jpg", a: "Wickie und die starken Männer", info: "Zeichentrickserie über einen Wikingerjungen." },
    fortnite:  { bild: M + "fortnite.jpg", a: "Fortnite", info: "Battle-Royale-Spiel von Epic Games." },
    maja:      { bild: M + "biene-maja.jpg", a: "Die Biene Maja", info: "Nach dem Kinderbuch von Waldemar Bonsels (1912)." },
    bond:      { bild: M + "james-bond.jpg", a: "James Bond", info: "Agentenfilmreihe nach Ian Fleming." },
    got:       { bild: M + "game-of-thrones.jpg", a: "Game of Thrones", info: "Fantasyserie nach George R. R. Martin." },
    panem:     { bild: M + "die-tribute-von-panem.jpg", a: "Die Tribute von Panem", info: "Buch- und Filmreihe nach Suzanne Collins." },
    breaking:  { bild: M + "breaking-bad.jpg", a: "Breaking Bad", info: "US-Fernsehserie (2008–2013)." }
  };

  SPIELSTUNDE.spiel({
    id: "franchise",
    titel: "Franchise",
    rubrik: "bilder",
    herkunft: "folien",
    dauer: 10,
    material: "",
    regeln: [
      "Wer antworten will, steht auf.",
      "3 Sekunden für die Antwort.",
      "Richtig: 3 Punkte – falsch: für dieses Bild gesperrt."
    ],
    mechanik: "buzzer",
    punkte: 3,
    antwortzeit: 3,
    saetze: {
      "5-6": [
        [F.hp, F.minecraft, F.maja, F.angry, F.asterix, F.tetris],
        [F.sw, F.benjamin, F.amongus, F.jimknopf, F.pacman, F.jurassic],
        [F.hdr, F.bibi, F.pumuckl, F.fortnite, F.wickie, F.titanic]
      ],
      "7-10": [
        [F.hp, F.fortnite, F.tetris, F.bond, F.asterix, F.jurassic],
        [F.sw, F.minecraft, F.amongus, F.titanic, F.wickie, F.panem],
        [F.hdr, F.angry, F.pacman, F.got, F.bibi, F.jimknopf]
      ],
      "11-13": [
        [F.hdr, F.breaking, F.tetris, F.benjamin, F.amongus, F.bond, F.wickie, F.titanic],
        [F.hp, F.got, F.pacman, F.pumuckl, F.fortnite, F.jurassic, F.asterix],
        [F.sw, F.panem, F.minecraft, F.bibi, F.angry, F.jimknopf, F.maja]
      ]
    }
  });
})();
