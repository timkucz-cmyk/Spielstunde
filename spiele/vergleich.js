/* Hoeher oder tiefer - neu: zwei Dinge vergleichen, alle Teams stimmen ab */
(function () {
  // Eintrag: { f: Frage, o: [["Ding A", "Wert A"], ["Ding B", "Wert B"]], r: Index der richtigen Option (0/1), info: optional }

  /* ---------- Klasse 5-6 ---------- */
  var A56 = [
    { f: "Welcher Vogel ist größer?", o: [["Emu", "bis etwa 1,9 m"], ["Strauß", "bis etwa 2,7 m"]], r: 1, info: "Der Strauß ist der größte Vogel der Welt." },
    { f: "Wer ist schneller?", o: [["Rennpferd", "etwa 70 km/h"], ["Gepard", "etwa 100 km/h"]], r: 1, info: "Der Gepard hält das aber nur kurz durch." },
    { f: "Was ist höher?", o: [["Freiheitsstatue (mit Sockel)", "93 m"], ["Schiefer Turm von Pisa", "etwa 56 m"]], r: 0 },
    { f: "Was wurde zuerst erfunden?", o: [["Fahrrad (Laufmaschine)", "1817"], ["Auto", "1886"]], r: 0, info: "Die Laufmaschine von Karl Drais hatte noch keine Pedale." },
    { f: "Welches Tier wird älter?", o: [["Hund", "etwa 10–13 Jahre"], ["Ara (Papagei)", "oft über 50 Jahre"]], r: 1 },
    { f: "Welcher Fluss ist länger?", o: [["Elbe", "etwa 1090 km"], ["Rhein", "etwa 1230 km"]], r: 1 },
    { f: "Wer hat mehr Beine?", o: [["Hummer", "10 Beine"], ["Spinne", "8 Beine"]], r: 0, info: "Beim Hummer zählen die Scheren mit." },
    { f: "Welches Tier ist größer?", o: [["Giraffe", "bis etwa 5,5 m"], ["Afrikanischer Elefant", "bis etwa 4 m"]], r: 0 },
    { f: "Was ist heißer?", o: [["Lava", "etwa 1100 °C"], ["Kerzenflamme (heißeste Stelle)", "etwa 1400 °C"]], r: 1, info: "Lava ist je nach Vulkan etwa 700–1200 °C heiß." },
    { f: "Welcher Film kam zuerst ins Kino?", o: [["Die Monster AG", "2001"], ["Cars", "2006"]], r: 0 },
    { f: "Welche Stadt hat mehr Einwohner?", o: [["München", "etwa 1,5 Mio."], ["Hamburg", "etwa 1,9 Mio."]], r: 1, info: "Nur Berlin ist in Deutschland größer als Hamburg." },
    { f: "Was ist schwerer?", o: [["1 Liter Milch", "etwa 1,03 kg"], ["1 Liter Wasser", "1 kg"]], r: 0, info: "Knapp – Milch enthält Eiweiß, Zucker und Mineralstoffe." }
  ];
  var B56 = [
    { f: "Welches Tier ist schwerer?", o: [["Eisbär", "bis etwa 700 kg"], ["Gorilla", "bis etwa 200 kg"]], r: 0 },
    { f: "Wer ist schneller?", o: [["Usain Bolt (Höchsttempo)", "etwa 44 km/h"], ["Hauskatze", "bis etwa 48 km/h"]], r: 1, info: "Eine Katze sprintet schneller als der schnellste Mensch." },
    { f: "Welcher Kirchturm ist höher?", o: [["Hamburger Michel", "132 m"], ["Ulmer Münster", "162 m"]], r: 1, info: "Höchster Kirchturm Deutschlands." },
    { f: "Was gab es zuerst?", o: [["Teddybär", "um 1902"], ["Barbie-Puppe", "1959"]], r: 0 },
    { f: "Wer ist länger?", o: [["Blauwal", "bis etwa 30 m"], ["Tyrannosaurus rex", "etwa 12 m"]], r: 0, info: "Der Blauwal ist das größte Tier, das je gelebt hat." },
    { f: "Wer hat mehr Zähne?", o: [["Erwachsener Mensch", "32"], ["Erwachsener Hund", "42"]], r: 1 },
    { f: "Wo ist es kälter?", o: [["Im Gefrierfach", "etwa −18 °C"], ["Am Südpol im Winter", "etwa −60 °C"]], r: 1 },
    { f: "Welche Insel ist größer?", o: [["Sylt", "etwa 99 km²"], ["Fehmarn", "etwa 185 km²"]], r: 1, info: "Fehmarn ist die größte Insel Schleswig-Holsteins." },
    { f: "Welcher Planet ist größer?", o: [["Erde", "12 742 km Durchmesser"], ["Mars", "6779 km Durchmesser"]], r: 0, info: "Der Mars ist nur etwa halb so groß." },
    { f: "Welches Spiel kam zuerst heraus?", o: [["Pokémon (erstes Spiel)", "1996"], ["Super Mario Bros.", "1985"]], r: 1 },
    { f: "Welches Land ist größer?", o: [["Frankreich", "etwa 550 000 km²"], ["Deutschland", "etwa 358 000 km²"]], r: 0 },
    { f: "Welches Tier wird älter?", o: [["Riesenschildkröte", "über 150 Jahre"], ["Elefant", "etwa 70 Jahre"]], r: 0 }
  ];
  var C56 = [
    { f: "Was ist schwerer?", o: [["Kleinwagen", "etwa 1000 kg"], ["Reitpferd", "etwa 500 kg"]], r: 0 },
    { f: "Welcher Berg ist höher?", o: [["Zugspitze", "2962 m"], ["Mont Blanc", "etwa 4800 m"]], r: 1, info: "Der Mont Blanc ist der höchste Berg der Alpen." },
    { f: "Wer ist schneller?", o: [["Windhund", "etwa 70 km/h"], ["Elefant", "etwa 25 km/h"]], r: 0 },
    { f: "Was lief zuerst im Fernsehen?", o: [["Unser Sandmännchen", "1959"], ["Sesamstraße (USA)", "1969"]], r: 0 },
    { f: "Was dauert länger?", o: [["Handballspiel", "60 min"], ["Fußballspiel", "90 min"]], r: 1, info: "Jeweils ohne Pause und Nachspielzeit." },
    { f: "Welches Tier wird größer?", o: [["Weißer Hai", "bis etwa 6 m"], ["Orca (Schwertwal)", "bis etwa 9 m"]], r: 1 },
    { f: "Wer hat mehr Knochen?", o: [["Neugeborenes Baby", "etwa 300"], ["Erwachsener", "206"]], r: 0, info: "Beim Wachsen verwachsen viele Knochen miteinander." },
    { f: "Was dauert länger?", o: [["Ein Tag auf dem Mars", "etwa 24 h 40 min"], ["Ein Tag auf der Erde", "24 h"]], r: 0 },
    { f: "Was gab es zuerst?", o: [["Playmobil", "1974"], ["Gummibärchen von Haribo", "1922"]], r: 1, info: "Damals hießen sie noch „Tanzbären“." },
    { f: "Welche Stadt hat mehr Einwohner?", o: [["Lübeck", "etwa 220 000"], ["Kiel", "etwa 250 000"]], r: 1, info: "Kiel ist die größte Stadt Schleswig-Holsteins." },
    { f: "Was ist schwerer?", o: [["Fußball", "etwa 430 g"], ["Basketball", "etwa 600 g"]], r: 1 },
    { f: "Welcher Film kam zuerst ins Kino?", o: [["Vaiana", "2016"], ["Encanto", "2021"]], r: 0 }
  ];

  /* ---------- Klasse 7-10 ---------- */
  var A710 = [
    { f: "Was ist höher?", o: [["Eiffelturm", "330 m"], ["Empire State Building (Dach)", "381 m"]], r: 1 },
    { f: "Was gab es zuerst?", o: [["YouTube", "2005"], ["Facebook", "2004"]], r: 1 },
    { f: "Was hat mehr Kalorien?", o: [["100 g Gummibärchen", "etwa 340 kcal"], ["100 g Chips", "etwa 540 kcal"]], r: 1, info: "Chips enthalten viel Fett." },
    { f: "Was ist schneller?", o: [["ICE (im Betrieb)", "300 km/h"], ["Formel-1-Auto", "etwa 350 km/h"]], r: 1 },
    { f: "Welches Land hat mehr Einwohner?", o: [["Deutschland", "etwa 83 Mio."], ["Frankreich", "etwa 68 Mio."]], r: 0 },
    { f: "Welches Spiel kam zuerst heraus?", o: [["Fortnite", "2017"], ["Among Us", "2018"]], r: 0 },
    { f: "Was ist größer?", o: [["Australien", "etwa 7,7 Mio. km²"], ["Europa", "etwa 10 Mio. km²"]], r: 1 },
    { f: "Welches Tier wird schwerer?", o: [["Grizzlybär", "bis etwa 400 kg"], ["Löwe", "bis etwa 250 kg"]], r: 0 },
    { f: "Was ist tiefer?", o: [["Ostsee (tiefste Stelle)", "459 m"], ["Nordsee (tiefste Stelle)", "etwa 725 m"]], r: 1, info: "Die tiefste Stelle der Nordsee liegt vor Norwegen." },
    { f: "Was dauert länger?", o: [["Ein Jahr auf dem Mars", "687 Tage"], ["Ein Jahr auf der Erde", "365 Tage"]], r: 0 },
    { f: "Wer ist älter?", o: [["Cristiano Ronaldo", "geb. 1985"], ["Robert Lewandowski", "geb. 1988"]], r: 0 },
    { f: "Was ist schwerer?", o: [["1 m³ Luft", "etwa 1,2 kg"], ["1 Liter Wasser", "1 kg"]], r: 0, info: "Luft ist leicht – aber ein Kubikmeter ist 1000 Liter." }
  ];
  var B710 = [
    { f: "Was gab es zuerst?", o: [["Instagram", "2010"], ["Snapchat", "2011"]], r: 0 },
    { f: "Was hat mehr Kalorien?", o: [["Big Mac", "etwa 500 kcal"], ["Tafel Milchschokolade (100 g)", "etwa 530 kcal"]], r: 1, info: "Knapp – aber die Schokolade gewinnt." },
    { f: "Welcher Berg ist höher?", o: [["Mount Everest", "8849 m"], ["K2", "8611 m"]], r: 0 },
    { f: "Wer ist schneller?", o: [["Wanderfalke im Sturzflug", "über 300 km/h"], ["Gepard", "etwa 100 km/h"]], r: 0, info: "Der Wanderfalke ist das schnellste Tier der Welt." },
    { f: "Welche Stadt hat mehr Einwohner?", o: [["Berlin", "etwa 3,7 Mio."], ["Wien", "etwa 2 Mio."]], r: 0 },
    { f: "Welches Spiel kam zuerst heraus?", o: [["Tetris", "1984"], ["Pac-Man", "1980"]], r: 1 },
    { f: "Welcher Fluss ist länger?", o: [["Rhein", "etwa 1230 km"], ["Donau", "etwa 2850 km"]], r: 1 },
    { f: "Welcher Planet ist heißer?", o: [["Merkur", "bis etwa 430 °C"], ["Venus", "etwa 460 °C"]], r: 1, info: "Venus ist weiter weg, aber ihre dichte Atmosphäre hält die Wärme." },
    { f: "Was ist schwerer?", o: [["Gehirn eines Erwachsenen", "etwa 1,4 kg"], ["Leber eines Erwachsenen", "etwa 1,5 kg"]], r: 1 },
    { f: "Welcher Film kam zuerst ins Kino?", o: [["Avengers: Endgame", "2019"], ["Spider-Man: No Way Home", "2021"]], r: 0 },
    { f: "Wer ist älter?", o: [["Billie Eilish", "geb. 2001"], ["Olivia Rodrigo", "geb. 2003"]], r: 0 },
    { f: "Welches Land ist größer?", o: [["Deutschland", "etwa 358 000 km²"], ["Japan", "etwa 378 000 km²"]], r: 1 }
  ];
  var C710 = [
    { f: "Was gab es zuerst?", o: [["WhatsApp", "2009"], ["Google", "1998"]], r: 1 },
    { f: "Was hat mehr Kalorien?", o: [["1 Banane", "etwa 100 kcal"], ["1 Apfel", "etwa 70 kcal"]], r: 0, info: "Jeweils mittelgroß." },
    { f: "Was ist höher?", o: [["Elbphilharmonie", "110 m"], ["Schiefer Turm von Pisa", "etwa 56 m"]], r: 0 },
    { f: "Was ist schneller?", o: [["Erde auf ihrer Bahn um die Sonne", "etwa 30 km/s"], ["ISS auf ihrer Bahn um die Erde", "etwa 7,7 km/s"]], r: 0 },
    { f: "Welche Stadt hat mehr Einwohner?", o: [["Istanbul", "etwa 16 Mio."], ["London", "etwa 9 Mio."]], r: 0 },
    { f: "Welche Konsole kam zuerst heraus?", o: [["Nintendo Switch", "2017"], ["PlayStation 4", "2013"]], r: 1 },
    { f: "Was ist länger?", o: [["Ärmelkanal (schmalste Stelle)", "etwa 34 km"], ["Marathon", "42,195 km"]], r: 1 },
    { f: "Wer wird älter?", o: [["Grönlandwal", "über 200 Jahre"], ["Mensch (Rekord)", "122 Jahre"]], r: 0, info: "Grönlandwale sind die langlebigsten Säugetiere." },
    { f: "Was ist schwerer?", o: [["1 Liter Gold", "etwa 19,3 kg"], ["1 Liter Blei", "etwa 11,3 kg"]], r: 0 },
    { f: "Welche Serie startete zuerst?", o: [["Wednesday", "2022"], ["Squid Game", "2021"]], r: 1 },
    { f: "Wer ist älter?", o: [["Elon Musk", "geb. 1971"], ["Jeff Bezos", "geb. 1964"]], r: 1 },
    { f: "Was ist größer?", o: [["Pluto", "etwa 2380 km Durchmesser"], ["Erdmond", "etwa 3470 km Durchmesser"]], r: 1, info: "Pluto ist kleiner als unser Mond." }
  ];

  /* ---------- Klasse 11-13 ---------- */
  var A1113 = [
    { f: "Welche Universität ist älter?", o: [["Oxford", "Lehrbetrieb ab 1096"], ["Heidelberg", "1386"]], r: 0, info: "Heidelberg ist die älteste Universität Deutschlands." },
    { f: "Welches Land hat mehr Einwohner?", o: [["Nigeria", "etwa 230 Mio."], ["Brasilien", "etwa 210 Mio."]], r: 0 },
    { f: "Was wurde zuerst gegründet?", o: [["NATO", "1949"], ["Europäische Union", "1993"]], r: 0, info: "EU durch den Vertrag von Maastricht; Vorläufer EWG 1957." },
    { f: "Was ist höher?", o: [["Shanghai Tower", "632 m"], ["Tokyo Skytree", "634 m"]], r: 1, info: "Nur 2 Meter Unterschied." },
    { f: "Welcher Film spielte weltweit mehr ein?", o: [["Avatar (2009)", "etwa 2,9 Mrd. $"], ["Avengers: Endgame", "etwa 2,8 Mrd. $"]], r: 0 },
    { f: "Was hat mehr Kalorien?", o: [["1 Liter Cola", "etwa 420 kcal"], ["1 Liter Vollmilch", "etwa 640 kcal"]], r: 1 },
    { f: "Welcher Kanal ist länger?", o: [["Panamakanal", "etwa 82 km"], ["Nord-Ostsee-Kanal", "etwa 98 km"]], r: 1, info: "Der NOK ist die meistbefahrene künstliche Seeschifffahrtsstraße der Welt." },
    { f: "Was ist schneller?", o: [["Concorde (Reisegeschwindigkeit)", "etwa 2180 km/h"], ["Schall in Luft", "etwa 1235 km/h"]], r: 0, info: "Die Concorde flog mit doppelter Schallgeschwindigkeit." },
    { f: "Welches Album erschien zuerst?", o: [["Adele – „21“", "2011"], ["Amy Winehouse – „Back to Black“", "2006"]], r: 1 },
    { f: "Was ist älter?", o: [["Grundgesetz", "1949"], ["Charta der Vereinten Nationen", "1945"]], r: 1 },
    { f: "Welcher See ist tiefer?", o: [["Bodensee", "251 m"], ["Loch Ness", "etwa 230 m"]], r: 0 },
    { f: "Wer gewann mehr Grand-Slam-Titel im Einzel?", o: [["Roger Federer", "20"], ["Rafael Nadal", "22"]], r: 1 }
  ];
  var B1113 = [
    { f: "Welche Firma ist älter?", o: [["Apple", "1976"], ["Microsoft", "1975"]], r: 1 },
    { f: "Welches Land ist größer?", o: [["Kanada", "etwa 9,98 Mio. km²"], ["USA", "etwa 9,83 Mio. km²"]], r: 0, info: "Kanada ist nach Russland das zweitgrößte Land." },
    { f: "Wo leben mehr Menschen?", o: [["Kalifornien", "etwa 39 Mio."], ["Kanada", "etwa 41 Mio."]], r: 1, info: "Knapp – Kalifornien hat fast so viele Einwohner wie ganz Kanada." },
    { f: "Welcher Film kam zuerst ins Kino?", o: [["Inception", "2010"], ["Interstellar", "2014"]], r: 0 },
    { f: "Was hat die größere Dichte?", o: [["Quecksilber", "13,5 g/cm³"], ["Blei", "11,3 g/cm³"]], r: 0, info: "Ein Bleiklotz schwimmt auf Quecksilber." },
    { f: "Wer ist älter?", o: [["Olaf Scholz", "geb. 1958"], ["Friedrich Merz", "geb. 1955"]], r: 1 },
    { f: "Was ist schneller?", o: [["Erdoberfläche am Äquator (Erddrehung)", "etwa 1670 km/h"], ["Verkehrsflugzeug (Reiseflug)", "etwa 900 km/h"]], r: 0 },
    { f: "Welche Serie hat mehr Staffeln?", o: [["How I Met Your Mother", "9"], ["The Big Bang Theory", "12"]], r: 1 },
    { f: "Was ist länger?", o: [["Erddurchmesser", "etwa 12 742 km"], ["Berlin–Peking (Luftlinie)", "etwa 7400 km"]], r: 0 },
    { f: "Was war zuerst?", o: [["Gutenbergs Buchdruck", "um 1450"], ["Kolumbus erreicht Amerika", "1492"]], r: 0 },
    { f: "Welche Stadt liegt nördlicher?", o: [["New York", "etwa 40,7° N"], ["Rom", "etwa 41,9° N"]], r: 1, info: "Europa ist durch den Golfstrom viel wärmer." },
    { f: "Was ist höher?", o: [["Gipfel des Mount Everest", "8849 m"], ["Reiseflughöhe eines Verkehrsflugzeugs", "etwa 10 000–12 000 m"]], r: 1 }
  ];
  var C1113 = [
    { f: "Was war zuerst?", o: [["Deutsche Einheit", "1990"], ["Ende der Sowjetunion", "1991"]], r: 0 },
    { f: "Welches Land hat mehr Einwohner?", o: [["Indonesien", "etwa 280 Mio."], ["Pakistan", "etwa 250 Mio."]], r: 0 },
    { f: "Welcher Berg ist höher?", o: [["Denali (Nordamerika)", "6190 m"], ["Aconcagua (Südamerika)", "6961 m"]], r: 1, info: "Der Aconcagua ist der höchste Berg außerhalb Asiens." },
    { f: "Was kam zuerst?", o: [["Edisons Glühbirne", "1879"], ["Bells Telefon", "1876"]], r: 1 },
    { f: "Welcher Song erschien zuerst?", o: [["„Umbrella“ – Rihanna", "2007"], ["„Poker Face“ – Lady Gaga", "2008"]], r: 0 },
    { f: "Was ist schwerer?", o: [["Internationale Raumstation ISS", "etwa 420 t"], ["Airbus A380 (max. Startgewicht)", "etwa 575 t"]], r: 1 },
    { f: "Was liefert mehr Energie?", o: [["1 g Fett", "etwa 9 kcal"], ["1 g Zucker", "etwa 4 kcal"]], r: 0 },
    { f: "Wer wurde zuerst Bundeskanzler?", o: [["Helmut Schmidt", "1974"], ["Willy Brandt", "1969"]], r: 1 },
    { f: "Was ist schneller?", o: [["Nervensignal (schnellste Fasern)", "bis etwa 120 m/s"], ["Schall in Luft", "etwa 343 m/s"]], r: 1 },
    { f: "Welche Serie hat mehr Folgen?", o: [["Breaking Bad", "62"], ["Game of Thrones", "73"]], r: 1 },
    { f: "Welcher Planet ist größer?", o: [["Jupiter", "etwa 140 000 km Durchmesser"], ["Saturn", "etwa 116 000 km Durchmesser"]], r: 0, info: "Ohne Ringe gemessen." },
    { f: "Welches Bündnis hat mehr Mitglieder?", o: [["NATO", "32 Staaten"], ["EU", "27 Staaten"]], r: 0 }
  ];

  SPIELSTUNDE.spiel({
    id: "vergleich", titel: "Höher oder tiefer", rubrik: "wissen", herkunft: "neu", dauer: 10,
    material: "",
    regeln: [
      "Zwei Dinge – was ist größer, älter, schwerer …?",
      "Alle Teams zeigen gleichzeitig A oder B.",
      "Richtig: 2 Punkte."
    ],
    mechanik: "vergleich", punkte: 2,
    saetze: { "5-6": [A56, B56, C56], "7-10": [A710, B710, C710], "11-13": [A1113, B1113, C1113] }
  });
})();
