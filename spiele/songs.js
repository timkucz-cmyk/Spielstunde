/* Songs erraten - aus "Quiz" (Spiel 4) und "The Game 2" (Spiel 5)
   Abspielen ueber Tims Spotify; der Knopf oeffnet die Spotify-Suche zum Lied.
   Eintrag: f = Kategorie (sichtbar), a = Loesung, suche = Spotify-Suchbegriff (optional) */
(function () {
  function k(kat, liste) {
    return liste.map(function (x) { return { f: kat, a: x[0] + " – " + x[1], suche: x[2] || (x[0] + " " + x[1]) }; });
  }
  var weihnachtenKids = k("🎄 Weihnachtslieder", [
    ["In der Weihnachtsbäckerei", "Rolf Zuckowski"], ["Jingle Bells", "Weihnachtslied"], ["Last Christmas", "Wham!"],
    ["Feliz Navidad", "José Feliciano"], ["Schneeflöckchen, Weißröckchen", "Weihnachtslied"], ["Rudolph the Red-Nosed Reindeer", "Weihnachtslied"],
    ["Kling, Glöckchen, klingelingeling", "Weihnachtslied"], ["Santa Claus Is Coming to Town", "Weihnachtslied"], ["Oh Tannenbaum", "Weihnachtslied"],
    ["Morgen kommt der Weihnachtsmann", "Weihnachtslied"]
  ]);
  var weihnachten1 = k("🎄 Weihnachtslieder", [
    ["Last Christmas", "Wham!"], ["All I Want for Christmas Is You", "Mariah Carey"], ["Feliz Navidad", "José Feliciano"],
    ["Jingle Bell Rock", "Bobby Helms"], ["Rockin' Around the Christmas Tree", "Brenda Lee"]
  ]);
  var weihnachten2 = k("🎄 Weihnachtslieder", [
    ["Driving Home for Christmas", "Chris Rea"], ["Santa Tell Me", "Ariana Grande"], ["Do They Know It's Christmas?", "Band Aid"],
    ["Thank God It's Christmas", "Queen"], ["Mistletoe", "Justin Bieber"]
  ]);
  var serien1 = k("📺 Serien-Titelsongs", [
    ["Stranger Things (Titelmusik)", "Kyle Dixon & Michael Stein", "Stranger Things main theme"],
    ["Game of Thrones (Titelmusik)", "Ramin Djawadi", "Game of Thrones main title"],
    ["Die Simpsons (Titelmusik)", "Danny Elfman", "The Simpsons main title theme"],
    ["Friends – I'll Be There for You", "The Rembrandts"],
    ["Wednesday – Goo Goo Muck", "The Cramps"]
  ]);
  var serien2 = k("📺 Serien-Titelsongs", [
    ["Pokémon (Titellied)", "Pokémon", "Pokemon Titellied deutsch"],
    ["SpongeBob Schwammkopf (Titellied)", "SpongeBob", "SpongeBob Titelsong deutsch"],
    ["Biene Maja", "Karel Gott"],
    ["Die Schlümpfe (Titellied)", "Die Schlümpfe", "Die Schlümpfe Titellied"],
    ["Pippi Langstrumpf", "Pippi Langstrumpf", "Hey Pippi Langstrumpf"]
  ]);
  var serien3 = k("📺 Serien-Titelsongs", [
    ["Breaking Bad (Titelmusik)", "Dave Porter", "Breaking Bad main title theme"],
    ["The Office (Titelmusik)", "Jay Ferguson", "The Office theme"],
    ["How I Met Your Mother – Hey Beautiful", "The Solids"],
    ["The Big Bang Theory – Big Bang Theory Theme", "Barenaked Ladies"],
    ["Haus des Geldes – Bella Ciao", "Manu Pilas", "Bella Ciao Haus des Geldes"]
  ]);
  var hits2010 = k("🔥 Hits der 2010er", [
    ["Uptown Funk", "Mark Ronson ft. Bruno Mars"], ["Shape of You", "Ed Sheeran"], ["Happy", "Pharrell Williams"],
    ["Despacito", "Luis Fonsi ft. Daddy Yankee"], ["Blinding Lights", "The Weeknd"]
  ]);
  var genz = k("📱 Gen Z", [
    ["Flowers", "Miley Cyrus"], ["As It Was", "Harry Styles"], ["Bad Guy", "Billie Eilish"], ["Levitating", "Dua Lipa"],
    ["drivers license", "Olivia Rodrigo"], ["Espresso", "Sabrina Carpenter"], ["Die With A Smile", "Lady Gaga & Bruno Mars"],
    ["APT.", "ROSÉ & Bruno Mars"], ["Birds of a Feather", "Billie Eilish"], ["Calm Down", "Rema & Selena Gomez"]
  ]);
  var neunziger = k("📼 Back to the 90s", [
    ["Wannabe", "Spice Girls"], ["...Baby One More Time", "Britney Spears"], ["Blue (Da Ba Dee)", "Eiffel 65"],
    ["Mambo No. 5", "Lou Bega"], ["Barbie Girl", "Aqua"]
  ]);
  var kids1 = k("🎬 Film und Kinderhits", [
    ["Lass jetzt los", "Willemijn Verkaik (Die Eiskönigin)"], ["Hakuna Matata", "Der König der Löwen"], ["Probier's mal mit Gemütlichkeit", "Das Dschungelbuch"],
    ["Wir reden nicht über Bruno", "Encanto"], ["Can't Stop the Feeling!", "Justin Timberlake"], ["Happy", "Pharrell Williams"],
    ["Baby Shark", "Pinkfong"], ["Ein Hoch auf uns", "Andreas Bourani"], ["Shake It Off", "Taylor Swift"], ["Roar", "Katy Perry"]
  ]);
  var kids2 = k("📻 Charts zum Mitsingen", [
    ["Gangnam Style", "PSY"], ["Lieblingsmensch", "Namika"], ["Atemlos durch die Nacht", "Helene Fischer"], ["Cordula Grün", "Josh."],
    ["99 Luftballons", "Nena"], ["Major Tom (völlig losgelöst)", "Peter Schilling"], ["Applaus, Applaus", "Sportfreunde Stiller"],
    ["Despacito", "Luis Fonsi ft. Daddy Yankee"], ["Firework", "Katy Perry"], ["Waka Waka", "Shakira"]
  ]);
  var klassiker = k("🎸 Klassiker", [
    ["Smells Like Teen Spirit", "Nirvana"], ["Wonderwall", "Oasis"], ["Mr. Brightside", "The Killers"], ["Crazy in Love", "Beyoncé ft. Jay-Z"],
    ["Hey Ya!", "OutKast"], ["Seven Nation Army", "The White Stripes"], ["Umbrella", "Rihanna ft. Jay-Z"], ["Rolling in the Deep", "Adele"],
    ["Bohemian Rhapsody", "Queen"], ["Billie Jean", "Michael Jackson"]
  ]);
  var deutsch = k("🇩🇪 Deutschpop und Deutschrap", [
    ["Palmen aus Plastik", "Bonez MC & RAF Camora"], ["Roller", "Apache 207"], ["Chöre", "Mark Forster"], ["Haus am See", "Peter Fox"],
    ["Tage wie diese", "Die Toten Hosen"], ["Vom selben Stern", "Ich + Ich"], ["Auf uns", "Andreas Bourani"], ["Bauch und Kopf", "Mark Forster"],
    ["Wolke 7", "Max Herre ft. Philipp Poisel"], ["Ohne mein Team", "Bonez MC & RAF Camora"]
  ]);

  SPIELSTUNDE.spiel({
    id: "songs",
    titel: "Songs erraten",
    rubrik: "musik",
    herkunft: "folien",
    dauer: 15,
    material: "Spotify am Lehrerrechner",
    regeln: [
      "Ein Lied läuft an – wer es erkennt, steht auf.",
      "Wer zuerst steht, hat 3 Sekunden. Falsch: Team für dieses Lied raus.",
      "Titel 2 · Interpret 2 · beides 5 Punkte."
    ],
    mechanik: "buzzer",
    spotify: true,
    wort: "Song",
    antwortzeit: 3,
    punkteWahl: [{ t: "Titel", p: 2 }, { t: "Interpret", p: 2 }, { t: "Beides", p: 5 }],
    saetze: {
      "5-6": [kids1, kids2.slice(0, 5).concat(serien2), weihnachtenKids],
      "7-10": [hits2010.concat(serien1), genz, neunziger.concat(weihnachten1)],
      "11-13": [klassiker, deutsch, serien3.concat(weihnachten2)]
    }
  });
})();
