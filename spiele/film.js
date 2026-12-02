SPIELSTUNDE.spiel({
  id: "film",
  titel: "Um welchen Film geht’s?",
  rubrik: "bilder",
  herkunft: "folien",
  dauer: 15,
  material: "",
  regeln: [
    "Emojis und Hinweis beschreiben einen Film – absichtlich etwas schräg.",
    "Wer den Film kennt, steht auf – das schnellste Team antwortet.",
    "Richtig: 3 Punkte. Falsch: Das Team ist für diesen Film raus."
  ],
  mechanik: "buzzer",
  punkte: 3,
  antwortzeit: 3,
  saetze: {
    "5-6": [
      // Satz A
      [
        { emoji: "🦁👑🐗", f: "Ein junger Thronfolger nimmt sich eine lange Auszeit – mit einem Erdmännchen und einem Warzenschwein.", a: "Der König der Löwen (1994)" },
        { emoji: "🐠🌊🐢", f: "Ein überbesorgter Vater durchquert den halben Ozean, nur weil sein Sohn einmal nicht gehört hat.", a: "Findet Nemo (2003)" },
        { emoji: "❄️👸⛄", f: "Eine Königin hat ein Problem mit Kälte und zieht deshalb allein in einen Palast aus Eis.", a: "Die Eiskönigin – Völlig unverfroren (2013)" },
        { emoji: "🤠🚀🧸", f: "Ein Cowboy ist eifersüchtig auf den Neuen im Kinderzimmer, der glaubt, er könne fliegen.", a: "Toy Story (1995)" },
        { emoji: "🎈🏠👴", f: "Ein älterer Herr zieht mit seinem ganzen Haus um – per Luftballon und mit einem blinden Passagier.", a: "Oben (2009)" },
        { emoji: "🟢👹🐴", f: "Einer will nur seine Ruhe im Sumpf – und bekommt stattdessen einen Esel, der nie aufhört zu reden.", a: "Shrek (2001)" },
        { emoji: "🦊🐰🚓", f: "Eine Häsin wird Polizistin und muss ausgerechnet mit einem Fuchs zusammenarbeiten.", a: "Zoomania (2016)" },
        { emoji: "🦸👨‍👩‍👧‍👦💪", f: "Eine ganz normale Familie – nur dass der Vater Autos stemmt und die Mutter sich wie Gummi dehnt.", a: "Die Unglaublichen – The Incredibles (2004)" }
      ],
      // Satz B
      [
        { emoji: "🏎️⚡🏜️", f: "Ein eingebildeter Rennwagen strandet in einem verschlafenen Ort an einer alten Landstraße.", a: "Cars (2006)" },
        { emoji: "🐀👨‍🍳🇫🇷", f: "Ein Koch in Paris wird an den Haaren gezogen – von einem Chef mit Schnurrhaaren.", a: "Ratatouille (2007)" },
        { emoji: "👹🚪👧", f: "Angestellte eines Energiewerks erschrecken Kinder – bis ein Kind sie erschreckt.", a: "Die Monster AG (2001)" },
        { emoji: "😀😢😡🧠", f: "Fünf Gefühle streiten sich am Steuerpult im Kopf eines Mädchens.", a: "Alles steht Kopf (2015)" },
        { emoji: "🌊🛶🐔", f: "Eine Häuptlingstochter segelt los, um einem Halbgott sein Diebesgut abzuluchsen – mit einem sehr dummen Huhn an Bord.", a: "Vaiana (2016)" },
        { emoji: "👱‍♀️🏰🍳", f: "Eine junge Frau mit extrem langen Haaren verteidigt sich am liebsten mit einer Bratpfanne.", a: "Rapunzel – Neu verföhnt (2010)" },
        { emoji: "🦁🦓🦒🦛", f: "Vier Zootiere aus New York landen aus Versehen in der Wildnis – und finden das gar nicht gut.", a: "Madagascar (2005)" },
        { emoji: "🦹🍌🌙", f: "Ein Superschurke will den Mond stehlen, adoptiert aber nebenbei drei Mädchen.", a: "Ich – Einfach unverbesserlich (2010)" }
      ],
      // Satz C
      [
        { emoji: "🏠🦋🕯️", f: "In einem magischen Haus hat jeder eine Superkraft – nur eine nicht. Und über Bruno spricht man nicht.", a: "Encanto (2021)" },
        { emoji: "💀🎸🌼", f: "Ein Junge will unbedingt Musiker werden und landet dafür im Reich der Toten.", a: "Coco – Lebendiger als das Leben! (2017)" },
        { emoji: "🐉🧒🔥", f: "Ein Wikingerjunge soll Drachen bekämpfen – und freundet sich stattdessen mit einem an.", a: "Drachenzähmen leicht gemacht (2010)" },
        { emoji: "🌹🏰🕰️", f: "Eine Leseratte zieht in ein Schloss mit sprechenden Möbeln und einem schlecht gelaunten Hausherrn.", a: "Die Schöne und das Biest (1991)" },
        { emoji: "🧞🪔🐒", f: "Ein Straßenjunge reibt an einer alten Lampe – und hat plötzlich drei Wünsche frei.", a: "Aladdin (1992)" },
        { emoji: "🐻🧥🍊", f: "Ein höflicher Bär aus Peru reist nach London und liebt Orangenmarmelade.", a: "Paddington (2014)" },
        { emoji: "🤖🌱🌍", f: "Ein kleiner Müllroboter räumt jahrhundertelang allein die Erde auf – bis er sich verliebt.", a: "WALL·E (2008)" },
        { emoji: "🐶🐱🏙️", f: "Was machen Haustiere, wenn ihre Menschen zur Arbeit gehen? Party!", a: "Pets (2016)" }
      ]
    ],
    "7-10": [
      // Satz A
      [
        { emoji: "🏫👨‍🏫💰", f: "„Chantal, heul leise!“", a: "Fack ju Göhte (2013)", info: "Filmzitat" },
        { emoji: "💍🌋🧙", f: "Ein kleiner Mann mit großen Füßen wandert sehr, sehr weit – nur um ein Schmuckstück wegzuwerfen.", a: "Der Herr der Ringe (2001–2003)" },
        { emoji: "⚡🦉🧙", f: "Ein Junge wohnt unter der Treppe, bis ihm eine Eule Post von einer ungewöhnlichen Schule bringt.", a: "Harry Potter und der Stein der Weisen (2001)" },
        { emoji: "🧤💎⏳", f: "Die halbe Welt ist weg – also bauen ein paar Leute eine Zeitmaschine, um Steine einzusammeln.", a: "Avengers: Endgame (2019)" },
        { emoji: "🕷️🕷️🕷️🪄", f: "Ein Teenager bittet einen Zauberer, dass alle sein Geheimnis vergessen – plötzlich gibt es ihn dreimal.", a: "Spider-Man: No Way Home (2021)" },
        { emoji: "💗👠🏖️", f: "Eine Puppe bekommt plötzlich Plattfüße und reist deshalb in die echte Welt.", a: "Barbie (2023)" },
        { emoji: "🐉👧🛁", f: "Ein Mädchen jobbt in einem Badehaus für Geister, weil sich ihre Eltern in Schweine verwandelt haben.", a: "Chihiros Reise ins Zauberland (2001)" },
        { emoji: "🏹🔥🎤", f: "Eine junge Frau meldet sich freiwillig für eine Fernsehshow, bei der am Ende nur eine Person übrig bleibt.", a: "Die Tribute von Panem (2012)" }
      ],
      // Satz B
      [
        { emoji: "⏳🐺🦅", f: "Ein Gefangener bricht aus, und alle glauben, er sei hinter einem Schüler her – dabei ist er sein Pate.", a: "Harry Potter und der Gefangene von Askaban (2004)" },
        { emoji: "🦾🔥🏜️", f: "Ein Milliardär baut sich in einer Höhle aus Schrott einen Anzug – und danach einen deutlich besseren.", a: "Iron Man (2008)" },
        { emoji: "🐆👑🌍", f: "Der König eines geheimen Hightech-Landes in Afrika muss um seinen Thron kämpfen.", a: "Black Panther (2018)" },
        { emoji: "🦘🥊📚", f: "Ein Kleinkünstler bekommt einen neuen Mitbewohner: ein Beuteltier mit sehr klaren politischen Meinungen.", a: "Die Känguru-Chroniken (2020)" },
        { emoji: "🔵🌳🪶", f: "Ein Soldat steuert aus der Ferne einen großen blauen Körper – und wechselt dann die Seiten.", a: "Avatar – Aufbruch nach Pandora (2009)" },
        { emoji: "🧒🏠🎄", f: "Eine Familie fliegt in den Urlaub und vergisst nur eine Kleinigkeit: ihren Sohn.", a: "Kevin – Allein zu Haus (1990)" },
        { emoji: "🍫🎩🟠", f: "Ein junger Mann will Schokolade verkaufen, wird aber vom Schokoladenkartell daran gehindert.", a: "Wonka (2023)" },
        { emoji: "🏴‍☠️⚓💀", f: "Ein Pirat, der immer leicht schwankt, will sein Schiff zurück – leider ist die Besatzung verflucht.", a: "Fluch der Karibik (2003)" }
      ],
      // Satz C
      [
        { emoji: "🌳🦝🚀", f: "Ein Waschbär, ein Baum und ein Typ mit Walkman retten das Universum.", a: "Guardians of the Galaxy (2014)" },
        { emoji: "🏜️🪱👑", f: "Ein junger Adliger zieht auf einen Wüstenplaneten, auf dem riesige Würmer leben.", a: "Dune (2021)" },
        { emoji: "🍄🔧🐢", f: "Ein Klempner aus Brooklyn fällt durch ein Rohr und landet in einem Pilz-Königreich.", a: "Der Super Mario Bros. Film (2023)" },
        { emoji: "⛏️🟩🐔", f: "Vier Leute landen in einer Welt aus Würfeln und brauchen dringend eine Werkbank.", a: "Ein Minecraft Film (2025)" },
        { emoji: "🎮🌴🦏", f: "Vier Schüler beim Nachsitzen werden in ein Videospiel gesaugt – und stecken plötzlich in ganz anderen Körpern.", a: "Jumanji: Willkommen im Dschungel (2017)" },
        { emoji: "🧛✨🐺", f: "Ein Mädchen verliebt sich in einen Mitschüler, der in der Sonne glitzert.", a: "Twilight – Biss zum Morgengrauen (2008)" },
        { emoji: "🦖🧬🚙", f: "Ein Milliardär eröffnet einen Freizeitpark mit Tieren, die eigentlich ausgestorben sind. Was soll schon schiefgehen?", a: "Jurassic Park (1993)" },
        { emoji: "🟢🎄🎁", f: "Ein grünes Wesen hasst Weihnachten so sehr, dass es einer ganzen Stadt die Geschenke klaut.", a: "Der Grinch (2000 / 2018)", info: "Realfilm 2000, Animationsfilm 2018 – beides zählt." }
      ]
    ],
    "11-13": [
      // Satz A
      [
        { emoji: "🦇🃏🔥", f: "Ein Milliardär im Fledermauskostüm bekommt Ärger mit einem Mann, der einfach nur Chaos will.", a: "The Dark Knight (2008)" },
        { emoji: "💊🕶️💻", f: "Ein Programmierer nimmt die falsche Pille und wacht in einer Wanne voller Schleim auf.", a: "Matrix (1999)" },
        { emoji: "🚢🧊🚪", f: "Auf der Tür wäre eigentlich Platz für zwei gewesen.", a: "Titanic (1997)" },
        { emoji: "🏃🍫🪶", f: "„Das Leben ist wie eine Schachtel Pralinen.“", a: "Forrest Gump (1994)", info: "Filmzitat" },
        { emoji: "🌀💤🏙️", f: "Ein Dieb klaut keine Dinge, sondern Ideen – und am Ende dreht sich ein Kreisel.", a: "Inception (2010)" },
        { emoji: "💣🔬🎩", f: "Ein Physiker baut in der Wüste von New Mexico etwas sehr, sehr Lautes.", a: "Oppenheimer (2023)" },
        { emoji: "🚗⚡🕰️", f: "Ein Teenager reist in die Vergangenheit und muss dafür sorgen, dass sich seine Eltern verlieben.", a: "Zurück in die Zukunft (1985)" },
        { emoji: "🧑‍🦽🤝🇫🇷", f: "Ein reicher Mann im Rollstuhl stellt einen Pfleger ein, der eigentlich nur einen Stempel fürs Arbeitsamt wollte.", a: "Ziemlich beste Freunde (2011)" }
      ],
      // Satz B
      [
        { emoji: "🌌⚔️🤖", f: "„Möge die Macht mit dir sein.“", a: "Star Wars – Krieg der Sterne (1977)", info: "Filmzitat – auch jeder andere „Star Wars“-Film zählt." },
        { emoji: "🦈🏖️🚤", f: "Ein Badeort will die Sommersaison nicht absagen, obwohl im Wasser ein Problem schwimmt.", a: "Der weiße Hai (1975)" },
        { emoji: "🚀🌽🕳️", f: "Ein Farmer fliegt durch ein Wurmloch – und als er zurückkommt, ist seine Tochter älter als er.", a: "Interstellar (2014)" },
        { emoji: "🐴🍊🤵", f: "Ein Familienunternehmen in New York macht Angebote, die man nicht ablehnen kann.", a: "Der Pate (1972)" },
        { emoji: "🎧📝🇩🇪", f: "Ein Stasi-Offizier hört eine Künstlerwohnung ab und wird dabei langsam weich.", a: "Das Leben der Anderen (2006)" },
        { emoji: "🥒📺🇩🇪", f: "Ein Sohn tut so, als gäbe es die DDR noch, damit sich seine Mutter nicht aufregt.", a: "Good Bye, Lenin! (2003)" },
        { emoji: "🏠🍑🪜", f: "Eine arme Familie schleicht sich nach und nach als Personal in eine reiche Villa ein.", a: "Parasite (2019)" },
        { emoji: "📚🪑🎓", f: "Ein Englischlehrer lässt seine Schüler auf die Tische steigen.", a: "Der Club der toten Dichter (1989)" }
      ],
      // Satz C
      [
        { emoji: "📺🏝️👋", f: "Ein Versicherungsangestellter merkt langsam, dass sein ganzes Leben im Fernsehen läuft.", a: "Die Truman Show (1998)" },
        { emoji: "⚔️🏛️🐯", f: "Ein römischer General wird zum Sklaven und kämpft sich in der Arena nach oben.", a: "Gladiator (2000)" },
        { emoji: "🃏🤡🪜", f: "Ein erfolgloser Komiker tanzt eine sehr lange Treppe hinunter.", a: "Joker (2019)" },
        { emoji: "🏃‍♀️💰⏱️", f: "Eine Frau hat 20 Minuten, um 100 000 Mark zu besorgen – und versucht es dreimal.", a: "Lola rennt (1998)" },
        { emoji: "💃🎶🏝️", f: "Eine junge Frau lädt drei Männer zu ihrer Hochzeit ein, weil einer davon ihr Vater sein könnte.", a: "Mamma Mia! (2008)" },
        { emoji: "💻👍🎓", f: "Ein Harvard-Student wird abserviert und gründet aus Frust ein soziales Netzwerk.", a: "The Social Network (2010)" },
        { emoji: "🔨🧱🏦", f: "Ein Bankier gräbt sich mit einem kleinen Hammer jahrzehntelang durch eine Gefängnismauer.", a: "Die Verurteilten (1994)" },
        { emoji: "🚪❄️🦁", f: "Vier Geschwister steigen in einen Kleiderschrank und landen in einem verschneiten Land mit einem sprechenden Löwen.", a: "Die Chroniken von Narnia: Der König von Narnia (2005)" }
      ]
    ]
  }
});
