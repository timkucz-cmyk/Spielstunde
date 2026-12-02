/* Aushalten - nicht lachen - aus "The Game 2". 7-10/11-13 Satz A = Tims Videos */
(function () {
  function yt(q) { return "https://www.youtube.com/results?search_query=" + encodeURIComponent(q); }
  var tims = [
    { t: "Video 1 aus deiner Präsentation", url: "https://www.youtube.com/watch?v=m2gjPjLjuiw" },
    { t: "Video 2 aus deiner Präsentation", url: "https://www.youtube.com/watch?v=s9dV89pbhqc&list=PLpVfpRwcRE8PCynh4i_u2WHGTPRBmjqv4&index=2" },
    { t: "YouTube-Suche: Circus HalliGalli Aushalten", url: yt("Circus HalliGalli Aushalten") }
  ];
  var tiere = [
    { t: "YouTube-Suche: lustige Tiervideos", url: yt("lustige Tiervideos try not to laugh") },
    { t: "YouTube-Suche: lustige Katzen", url: yt("funny cats compilation") },
    { t: "YouTube-Suche: lustige Hunde", url: yt("funny dogs compilation") }
  ];
  var fails = [
    { t: "YouTube-Suche: Try not to laugh", url: yt("try not to laugh challenge clean") },
    { t: "YouTube-Suche: Fails für die ganze Familie", url: yt("funny fails compilation family friendly") },
    { t: "YouTube-Suche: Film-Pannen", url: yt("movie bloopers funny") }
  ];
  SPIELSTUNDE.spiel({
    id: "aushalten",
    titel: "Aushalten – nicht lachen",
    rubrik: "party",
    herkunft: "folien",
    dauer: 10,
    material: "Lautsprecher, Videos vorher prüfen",
    regeln: [
      "Duell: Zwei Teams schicken je einen Champion nach vorn.",
      "Video läuft – wer zuerst lacht, verliert die Runde. Best of 3.",
      "Herr Eichhorn oder der Videobeweis entscheiden."
    ],
    mechanik: "duell",
    punkte: 3,
    saetze: { "5-6": [tiere, fails], "7-10": [tims, fails, tiere], "11-13": [tims, fails, tiere] }
  });
})();
