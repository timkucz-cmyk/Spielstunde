SPIELSTUNDE.spiel({
  id: "wahrheiten",
  titel: "Zwei Wahrheiten, eine Lüge",
  rubrik: "wissen",
  herkunft: "folien",
  dauer: 10,
  material: "",
  regeln: [
    "Drei Aussagen – eine ist gelogen.",
    "Jedes Team zeigt auf Zuruf A, B oder C.",
    "2 Punkte für jedes Team, das die Lüge findet."
  ],
  mechanik: "wahl",
  punkte: 2,
  saetze: {
    "5-6": [
      // Satz A
      [
        { thema: "Tiere", aussagen: [
          "Ein Oktopus hat drei Herzen.",
          "Schnecken haben Zähne – sogar Tausende.",
          "Ein Strauß steckt bei Gefahr den Kopf in den Sand."
        ], luege: 2, info: "Das ist ein Mythos – Strauße laufen weg oder legen sich flach auf den Boden." },
        { thema: "Körper", aussagen: [
          "Fingernägel wachsen schneller als Haare.",
          "Babys haben mehr Knochen als Erwachsene.",
          "Der kleinste Knochen des Menschen sitzt im Ohr."
        ], luege: 0, info: "Haare wachsen etwa 1 cm im Monat, Fingernägel nur etwa 3 mm." },
        { thema: "Weltraum", aussagen: [
          "Die Sonne ist ein Stern.",
          "Auf dem Mars ist der Himmel am Tag blau – wie bei uns.",
          "Auf dem Mond bleiben Fußspuren sehr lange erhalten, weil es dort keinen Wind gibt."
        ], luege: 1, info: "Der Marshimmel ist tagsüber rötlich-orange – bläulich wird er erst beim Sonnenuntergang." },
        { thema: "Tiere", aussagen: [
          "Bei Seepferdchen bekommen die Männchen die Babys.",
          "Flamingos sind rosa, weil sie kleine Krebse und Algen fressen.",
          "Pinguine leben am Nordpol."
        ], luege: 2, info: "Pinguine leben fast nur auf der Südhalbkugel – am Nordpol gibt es keine." },
        { thema: "Essen", aussagen: [
          "Möhren waren schon immer orange.",
          "Bananen sind – botanisch gesehen – Beeren.",
          "Erdbeeren sind – botanisch gesehen – gar keine Beeren."
        ], luege: 0, info: "Früher waren Möhren meist lila oder gelb. Orange Sorten wurden erst später gezüchtet." },
        { thema: "Rekorde", aussagen: [
          "Ein Kolibri kann rückwärts fliegen.",
          "Ein Gepard schafft im Sprint über 200 km/h.",
          "Giraffen haben genauso viele Halswirbel wie Menschen: sieben."
        ], luege: 1, info: "Geparden schaffen etwa 100 km/h – das reicht trotzdem für Platz 1 an Land." }
      ],
      // Satz B
      [
        { thema: "Tiere", aussagen: [
          "Eisbären haben unter ihrem weißen Fell schwarze Haut.",
          "Fledermäuse sind blind.",
          "Ein Krake kann in Sekunden seine Farbe ändern."
        ], luege: 1, info: "Fledermäuse können sehen – im Dunkeln orientieren sie sich zusätzlich mit Ultraschall." },
        { thema: "Körper", aussagen: [
          "Menschen benutzen nur 10 Prozent ihres Gehirns.",
          "Dein Herz schlägt an einem Tag etwa 100 000-mal.",
          "Erwachsene haben 32 Zähne, wenn alle Weisheitszähne da sind."
        ], luege: 0, info: "Mythos – wir nutzen das ganze Gehirn, nur nicht alle Teile gleichzeitig." },
        { thema: "Erde", aussagen: [
          "Die Antarktis zählt als Wüste, weil es dort so wenig Niederschlag gibt.",
          "Der Mount Everest ist der höchste Berg der Erde.",
          "Der Nordpol liegt auf einem großen Kontinent."
        ], luege: 2, info: "Am Nordpol gibt es kein Land – nur Meer, das mit Eis bedeckt ist." },
        { thema: "Tiere", aussagen: [
          "Vögel stammen von Dinosauriern ab.",
          "Goldfische können sich nur drei Sekunden lang etwas merken.",
          "Schmetterlinge schmecken mit ihren Füßen."
        ], luege: 1, info: "Goldfische können sich Dinge monatelang merken." },
        { thema: "Alltag", aussagen: [
          "In einem Bleistift steckt Blei.",
          "Das deutsche Wort „Kindergarten“ benutzt man auch im Englischen.",
          "Der Eiffelturm ist im Sommer ein paar Zentimeter höher als im Winter."
        ], luege: 0, info: "In Bleistiften steckt Graphit (mit Ton gemischt) – kein Blei." },
        { thema: "Pflanzen", aussagen: [
          "Junge Sonnenblumen drehen ihren Kopf mit der Sonne.",
          "Manche Bambusarten wachsen an einem Tag über einen halben Meter.",
          "Kakteen haben keine Blüten."
        ], luege: 2, info: "Viele Kakteen blühen sogar besonders schön und bunt." }
      ],
      // Satz C
      [
        { thema: "Tiere", aussagen: [
          "Ein Igel hat ungefähr 100 Stacheln.",
          "Delfine schlafen mit einer Gehirnhälfte – die andere bleibt wach.",
          "Elefanten können sich selbst im Spiegel erkennen."
        ], luege: 0, info: "Ein Igel hat etwa 6000 bis 8000 Stacheln." },
        { thema: "Körper", aussagen: [
          "Ein Erwachsener hat über 200 Knochen.",
          "Die roten Blutkörperchen geben dem Blut seine Farbe.",
          "Die linke Lunge ist größer als die rechte."
        ], luege: 2, info: "Die rechte Lunge ist größer – links braucht das Herz Platz." },
        { thema: "Weltraum", aussagen: [
          "Auf der Venus ist es heißer als auf dem Merkur, obwohl Merkur näher an der Sonne ist.",
          "Saturn ist der einzige Planet mit Ringen.",
          "Ein Tag auf dem Jupiter dauert nur etwa 10 Stunden."
        ], luege: 1, info: "Auch Jupiter, Uranus und Neptun haben Ringe – sie sind nur viel dünner." },
        { thema: "Tiere", aussagen: [
          "Spinnen sind Insekten.",
          "Haie gibt es schon länger auf der Erde als Bäume.",
          "Katzen können Süßes nicht schmecken."
        ], luege: 0, info: "Spinnen sind Spinnentiere mit acht Beinen – Insekten haben sechs." },
        { thema: "Geschichte", aussagen: [
          "Die Pyramiden von Gizeh sind über 4000 Jahre alt.",
          "Kleopatra lebte näher an der Zeit der Mondlandung als am Bau der großen Pyramide.",
          "Ritter waren so schwer gepanzert, dass man sie mit einem Kran aufs Pferd heben musste."
        ], luege: 2, info: "Mythos – Ritter konnten in ihrer Rüstung selbst aufsteigen, laufen und sogar springen." },
        { thema: "Erfindungen", aussagen: [
          "Honig kann Tausende Jahre alt werden, ohne zu verderben.",
          "Das Fahrrad wurde erst nach dem Auto erfunden.",
          "Der Klettverschluss wurde nach dem Vorbild der Klette erfunden."
        ], luege: 1, info: "Die Laufmaschine gab es schon 1817, das erste Auto erst 1886." }
      ]
    ],
    "7-10": [
      // Satz A
      [
        { thema: "Tiere", aussagen: [
          "Oktopusse haben blaues Blut.",
          "Kamele speichern in ihren Höckern Wasser.",
          "Wombats machen würfelförmigen Kot."
        ], luege: 1, info: "In den Höckern speichern Kamele Fett, kein Wasser." },
        { thema: "Körper", aussagen: [
          "Die Magenschleimhaut erneuert sich etwa alle paar Tage.",
          "Die Hornhaut des Auges hat keine Blutgefäße.",
          "Jeder Mensch verschluckt im Schlaf durchschnittlich acht Spinnen pro Jahr."
        ], luege: 2, info: "Ein Internet-Mythos – Spinnen meiden schlafende, atmende Menschen." },
        { thema: "Geschichte", aussagen: [
          "Napoleon war für seine Zeit besonders klein.",
          "Die Universität Oxford ist älter als das Reich der Azteken.",
          "Im antiken Rom benutzte man Urin zum Wäschewaschen."
        ], luege: 0, info: "Napoleon war etwa 1,69 m groß – für damals ganz normal." },
        { thema: "Rekorde", aussagen: [
          "Vom Fuß bis zur Spitze gemessen ist der Mauna Kea auf Hawaii höher als der Mount Everest.",
          "Russland hat mehr Fläche als der Zwergplanet Pluto.",
          "Die Chinesische Mauer kann man vom Mond aus mit bloßem Auge sehen."
        ], luege: 2, info: "Die Mauer ist dafür viel zu schmal – das bestätigen Astronauten." },
        { thema: "Essen", aussagen: [
          "Erdnüsse sind keine Nüsse, sondern Hülsenfrüchte.",
          "Weiße Schokolade wird aus Kakaomasse hergestellt – nur mit mehr Milch.",
          "Ananas enthält ein Enzym, das Eiweiß zersetzt – deshalb kribbelt die Zunge."
        ], luege: 1, info: "Weiße Schokolade enthält nur Kakaobutter, keine Kakaomasse." },
        { thema: "Technik", aussagen: [
          "Das @-Zeichen wurde erst für E-Mails erfunden.",
          "Das erste YouTube-Video zeigt einen jungen Mann vor Elefanten im Zoo.",
          "Die erste SMS der Welt lautete „Merry Christmas“."
        ], luege: 0, info: "Das @ ist Jahrhunderte alt – Kaufleute nutzten es für Mengen und Preise." }
      ],
      // Satz B
      [
        { thema: "Tiere", aussagen: [
          "Krähen können sich menschliche Gesichter merken.",
          "Ein Schneckenhaus wächst mit der Schnecke mit.",
          "Stiere werden durch die rote Farbe des Tuchs wütend."
        ], luege: 2, info: "Stiere reagieren auf die Bewegung des Tuchs – Rot können sie kaum von anderen Farben unterscheiden." },
        { thema: "Körper", aussagen: [
          "Eineiige Zwillinge haben identische Fingerabdrücke.",
          "Muskeln können nur ziehen, nicht drücken.",
          "Der Oberschenkelknochen ist der längste Knochen des Menschen."
        ], luege: 0, info: "Auch eineiige Zwillinge haben unterschiedliche Fingerabdrücke." },
        { thema: "Geschichte", aussagen: [
          "Als die Pyramiden gebaut wurden, lebten noch Mammuts.",
          "Die Wikinger trugen Helme mit Hörnern.",
          "Der Hundertjährige Krieg dauerte länger als 100 Jahre."
        ], luege: 1, info: "Hörnerhelme sind eine Erfindung des 19. Jahrhunderts (Theater, Oper)." },
        { thema: "Natur", aussagen: [
          "Ein Blitz ist heißer als die Oberfläche der Sonne.",
          "Ein Blitz schlägt nie zweimal an derselben Stelle ein.",
          "Bananen sind ganz leicht radioaktiv."
        ], luege: 1, info: "Hohe Gebäude wie Kirchtürme werden oft viele Male pro Jahr getroffen." },
        { thema: "Alltag", aussagen: [
          "Mit „Handy“ meint man im Englischen kein Mobiltelefon.",
          "Die Ziffer Null kam erst im Mittelalter nach Europa.",
          "Nach internationaler Norm ist der Sonntag der erste Tag der Woche."
        ], luege: 2, info: "Nach der Norm (ISO 8601) beginnt die Woche am Montag." },
        { thema: "Weltraum", aussagen: [
          "Im Weltraum kann man Explosionen laut hören.",
          "Ein Tag auf der Venus dauert länger als ein Jahr auf der Venus.",
          "Der Planet Neptun wurde zuerst berechnet und erst danach im Fernrohr entdeckt."
        ], luege: 0, info: "Im Weltraum gibt es keine Luft, die den Schall überträgt." }
      ],
      // Satz C
      [
        { thema: "Tiere", aussagen: [
          "Nach den Gesetzen der Physik dürften Hummeln eigentlich gar nicht fliegen können.",
          "Oktopusse haben in ihren Armen mehr Nervenzellen als im Gehirn.",
          "Elefanten spüren Erschütterungen im Boden mit ihren Füßen."
        ], luege: 0, info: "Ein alter Mythos – der Hummelflug ist physikalisch längst erklärt." },
        { thema: "Körper", aussagen: [
          "Der Mensch hat mehr als fünf Sinne – zum Beispiel den Gleichgewichtssinn.",
          "Nach dem Tod wachsen Haare und Nägel noch weiter.",
          "Das Gehirn selbst kann keinen Schmerz spüren."
        ], luege: 1, info: "Die Haut zieht sich zusammen – dadurch wirken Haare und Nägel nur länger." },
        { thema: "Geschichte", aussagen: [
          "Die ersten Olympischen Spiele der Neuzeit fanden 1896 in Athen statt.",
          "Das Münchner Oktoberfest beginnt meist schon im September.",
          "Albert Einstein war in der Schule schlecht in Mathe."
        ], luege: 2, info: "Einstein war in Mathe sehr gut – der Mythos hält sich trotzdem hartnäckig." },
        { thema: "Erde", aussagen: [
          "Gut zwei Drittel der Erdoberfläche sind mit Wasser bedeckt.",
          "Australien ist breiter als der Mond.",
          "Die Sahara ist die größte Wüste der Erde."
        ], luege: 2, info: "Die größte Wüste ist die Antarktis – Wüste heißt: sehr wenig Niederschlag." },
        { thema: "Essen", aussagen: [
          "Coca-Cola war ursprünglich grün.",
          "Ketchup wurde früher als Medizin verkauft.",
          "Gummibärchen wurden in Bonn erfunden."
        ], luege: 0, info: "Cola war schon immer braun – das Gerücht ist ein Mythos." },
        { thema: "Technik", aussagen: [
          "1947 wurde ein Computerfehler tatsächlich durch eine Motte im Rechner verursacht.",
          "QR-Codes wurden für Werbung auf Plakaten erfunden.",
          "Ein heutiges Smartphone rechnet viel schneller als die Computer der ersten Mondlandung."
        ], luege: 1, info: "QR-Codes wurden 1994 in Japan erfunden, um Autoteile in Fabriken zu verfolgen." }
      ]
    ],
    "11-13": [
      // Satz A
      [
        { thema: "Geschichte", aussagen: [
          "Nintendo wurde gegründet, als es noch das Deutsche Kaiserreich gab.",
          "In Frankreich wurde die Guillotine noch 1977 für eine Hinrichtung benutzt.",
          "Marie Antoinette sagte: „Wenn sie kein Brot haben, sollen sie doch Kuchen essen.“"
        ], luege: 2, info: "Das Zitat ist nicht belegt – es wurde ihr erst später zugeschrieben. (Nintendo: gegründet 1889.)" },
        { thema: "Naturwissenschaft", aussagen: [
          "Wasser kann gleichzeitig kochen und gefrieren – am sogenannten Tripelpunkt.",
          "Glas ist eine sehr langsam fließende Flüssigkeit – deshalb sind alte Kirchenfenster unten dicker.",
          "Helium wurde zuerst auf der Sonne entdeckt und erst danach auf der Erde."
        ], luege: 1, info: "Glas fließt nicht messbar – alte Scheiben waren schon bei der Herstellung ungleich dick." },
        { thema: "Politik", aussagen: [
          "Das Grundgesetz wurde 1949 durch eine Volksabstimmung angenommen.",
          "In der Schweiz dürfen Frauen auf Bundesebene erst seit 1971 wählen.",
          "Die Europäische Union hat den Friedensnobelpreis erhalten."
        ], luege: 0, info: "Das Grundgesetz wurde von den Landtagen angenommen, nicht vom Volk. (EU-Nobelpreis: 2012.)" },
        { thema: "Körper", aussagen: [
          "Im Körper leben etwa so viele Bakterienzellen, wie er eigene Zellen hat.",
          "Die Zunge hat feste Geschmackszonen: süß vorne, bitter hinten.",
          "Magensäure hat einen pH-Wert von etwa 1 bis 2."
        ], luege: 1, info: "Die „Zungenkarte“ ist ein Mythos – alle Geschmacksrichtungen werden überall wahrgenommen." },
        { thema: "Kultur", aussagen: [
          "Die deutsche Nationalhymne ist die erste Strophe des Deutschlandlieds.",
          "Das Wort „Roboter“ stammt aus dem Tschechischen.",
          "Den Eurovision Song Contest gibt es länger als die Mondlandung."
        ], luege: 0, info: "Die Nationalhymne ist die dritte Strophe („Einigkeit und Recht und Freiheit“). ESC: seit 1956." },
        { thema: "Wirtschaft", aussagen: [
          "Nokia stellte früher Papier und Gummistiefel her.",
          "„LEGO“ kommt vom dänischen „leg godt“ – „spiel gut“.",
          "Monopoly wurde erfunden, um den Kapitalismus zu feiern."
        ], luege: 2, info: "Der Vorläufer („The Landlord’s Game“) sollte gerade zeigen, wie schädlich Monopole sind." }
      ],
      // Satz B
      [
        { thema: "Geschichte", aussagen: [
          "Kolumbus wollte beweisen, dass die Erde eine Kugel ist.",
          "In Europa endete der Zweite Weltkrieg, bevor die erste Atombombe gezündet wurde.",
          "Die alten Römer kannten bereits Beton."
        ], luege: 0, info: "Dass die Erde eine Kugel ist, war Gelehrten seit der Antike bekannt – gestritten wurde über ihre Größe." },
        { thema: "Physik", aussagen: [
          "Das Licht der Sonne braucht etwa 8 Minuten bis zur Erde.",
          "Ein Teelöffel Neutronenstern-Materie würde auf der Erde Milliarden Tonnen wiegen.",
          "Im Vakuum fallen schwere Gegenstände schneller als leichte."
        ], luege: 2, info: "Im Vakuum fallen alle Körper gleich schnell – Feder und Hammer kommen gleichzeitig an." },
        { thema: "Biologie", aussagen: [
          "Bärtierchen haben einen Aufenthalt ungeschützt im Weltall überlebt.",
          "Der Mensch stammt vom Schimpansen ab.",
          "Ein Axolotl kann ganze Gliedmaßen nachwachsen lassen."
        ], luege: 1, info: "Mensch und Schimpanse haben gemeinsame Vorfahren – der Mensch stammt nicht vom Schimpansen ab." },
        { thema: "Politik", aussagen: [
          "Im Grundgesetz steht nicht, welche Stadt Hauptstadt ist.",
          "Neuseeland führte als erstes Land landesweit das Frauenwahlrecht ein.",
          "Der Vatikan ist der kleinste Staat der Welt."
        ], luege: 0, info: "Seit 2006 steht in Artikel 22: „Die Hauptstadt der Bundesrepublik Deutschland ist Berlin.“" },
        { thema: "Kunst", aussagen: [
          "Die Mona Lisa hat keine sichtbaren Augenbrauen.",
          "Der Eiffelturm sollte ursprünglich nach 20 Jahren wieder abgebaut werden.",
          "Die Freiheitsstatue war von Anfang an grün."
        ], luege: 2, info: "Sie war kupferbraun – grün wurde sie erst durch die Patina." },
        { thema: "Mathematik", aussagen: [
          "Schon bei 23 Personen haben mit über 50 % Wahrscheinlichkeit zwei am selben Tag Geburtstag.",
          "0,999… (mit Periode) ist ein winziges bisschen kleiner als 1.",
          "Ein Blatt Papier, 42-mal gefaltet, wäre dicker als die Entfernung von der Erde zum Mond."
        ], luege: 1, info: "0,999… ist genau 1 – zum Beispiel: 3 · 0,333… = 0,999… = 3 · 1/3 = 1." }
      ],
      // Satz C
      [
        { thema: "Geschichte", aussagen: [
          "Die Berliner Mauer ist inzwischen länger weg, als sie gestanden hat.",
          "Die alten Römer rechneten schon mit der Zahl Null.",
          "Abraham Lincoln und Charles Darwin wurden am selben Tag geboren."
        ], luege: 1, info: "Römische Zahlen kennen keine Null. (Lincoln und Darwin: beide am 12. Februar 1809.)" },
        { thema: "Chemie", aussagen: [
          "Gold ist das Metall mit der höchsten Dichte.",
          "Ein Diamant kann verbrennen.",
          "Ganz reines Wasser leitet elektrischen Strom kaum."
        ], luege: 0, info: "Osmium und Iridium sind deutlich dichter als Gold." },
        { thema: "Erdkunde", aussagen: [
          "Kanada hat die längste Küstenlinie der Welt.",
          "Afrika ist größer als die USA, China und Indien zusammen.",
          "Russland hat mehr Zeitzonen als jedes andere Land."
        ], luege: 2, info: "Frankreich hat wegen seiner Überseegebiete die meisten Zeitzonen." },
        { thema: "Medien", aussagen: [
          "Der erste Tweet wurde 2006 veröffentlicht.",
          "„Die Simpsons“ laufen als Serie schon seit 1989.",
          "Micky Maus war die allererste Disney-Figur."
        ], luege: 2, info: "Vorher gab es u. a. „Oswald, den lustigen Hasen“ (1927)." },
        { thema: "Wahlrecht", aussagen: [
          "In Schleswig-Holstein darf man bei Landtagswahlen ab 16 wählen.",
          "Bei der Bundestagswahl darf man ab 16 wählen.",
          "Bei der Europawahl 2024 durften in Deutschland erstmals 16-Jährige wählen."
        ], luege: 1, info: "Für die Bundestagswahl gilt weiterhin: ab 18 (Art. 38 Grundgesetz)." },
        { thema: "Biologie", aussagen: [
          "Der rote Saft in einem Steak ist Blut.",
          "Der Sauerstoff, den Pflanzen abgeben, stammt aus dem Wasser – nicht aus dem CO₂.",
          "Der menschliche Körper besteht zu etwa 60 % aus Wasser."
        ], luege: 0, info: "Es ist Wasser mit dem roten Muskelfarbstoff Myoglobin – das Blut ist beim Schlachten längst entfernt." }
      ]
    ]
  }
});
