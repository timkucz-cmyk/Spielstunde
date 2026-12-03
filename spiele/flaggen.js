/* Flaggen - neu: Land an der Flagge erkennen.
   Bilder: medien/flaggen/<code>.svg, gezeichnet von werkzeug/flaggen.py (keine Bildrechte noetig). */
(function () {
  var N = {
    de: "Deutschland", fr: "Frankreich", it: "Italien", jp: "Japan", gb: "Großbritannien (Vereinigtes Königreich)",
    us: "USA", ch: "Schweiz", es: "Spanien", at: "Österreich", nl: "Niederlande", se: "Schweden", br: "Brasilien",
    cn: "China", tr: "Türkei", ca: "Kanada", gr: "Griechenland", dk: "Dänemark", pl: "Polen", ua: "Ukraine",
    ie: "Irland", be: "Belgien", eu: "Europäische Union", au: "Australien", "in": "Indien",
    no: "Norwegen", fi: "Finnland", ru: "Russland", ar: "Argentinien", kr: "Südkorea", cz: "Tschechien",
    jm: "Jamaika", za: "Südafrika", hu: "Ungarn", is: "Island", co: "Kolumbien", cl: "Chile", vn: "Vietnam",
    il: "Israel", ng: "Nigeria", cu: "Kuba", ro: "Rumänien", bg: "Bulgarien", id: "Indonesien", th: "Thailand",
    nz: "Neuseeland", lu: "Luxemburg", ee: "Estland", pa: "Panama", lt: "Litauen", bd: "Bangladesch", gh: "Ghana",
    pk: "Pakistan", tn: "Tunesien", lv: "Lettland", ci: "Elfenbeinküste", ma: "Marokko", dz: "Algerien",
    so: "Somalia", ba: "Bosnien und Herzegowina", sn: "Senegal", ml: "Mali", la: "Laos",
    ae: "Vereinigte Arabische Emirate", jo: "Jordanien"
  };
  var INFO = {
    es: "Hier ohne Wappen gezeigt", br: "Vereinfacht – ohne Sterne und Schriftband", ar: "Sonne vereinfacht",
    eu: "Kein Land – 12 Sterne für Vollkommenheit", "in": "Das Rad heißt Ashoka-Chakra",
    id: "Fast gleich: Monaco", ro: "Fast gleich: Tschad", ie: "Nicht verwechseln: Elfenbeinküste (umgekehrt)",
    ci: "Nicht verwechseln: Irland (umgekehrt)", lu: "Ähnlich: Niederlande (dunkleres Blau)", nl: "Ähnlich: Luxemburg (helleres Blau)",
    au: "Kreuz des Südens + Commonwealth-Stern", nz: "Kreuz des Südens in Rot", ml: "Senegal hat zusätzlich einen grünen Stern",
    sn: "Mali hat dieselben Farben ohne Stern", za: "Seit 1994", ca: "Ahornblatt"
  };
  function f(codes) {
    return codes.map(function (c) { return { bild: "medien/flaggen/" + c + ".svg", a: N[c], info: INFO[c] || "" }; });
  }

  SPIELSTUNDE.spiel({
    id: "flaggen",
    titel: "Flaggen",
    rubrik: "bilder",
    herkunft: "neu",
    dauer: 8,
    material: "",
    regeln: [
      "Welches Land gehört zur Flagge?",
      "Wer es weiß, steht auf – 3 Sekunden. Falsch: Team für diese Flagge raus.",
      "Richtig: 2 Punkte."
    ],
    mechanik: "buzzer",
    wort: "Flagge",
    antwortzeit: 3,
    punkte: 2,
    saetze: {
      "5-6": [
        f(["de", "fr", "it", "jp", "gb", "us", "ch", "es"]),
        f(["at", "nl", "se", "br", "cn", "tr", "ca", "gr"]),
        f(["dk", "pl", "ua", "ie", "be", "eu", "au", "in"])
      ],
      "7-10": [
        f(["no", "fi", "ru", "ar", "kr", "cz", "jm", "za"]),
        f(["hu", "is", "co", "cl", "vn", "il", "ng", "cu"]),
        f(["ro", "bg", "id", "th", "nz", "lu", "ee", "pa"])
      ],
      "11-13": [
        f(["kr", "za", "lt", "bd", "gh", "pk", "tn", "jm"]),
        f(["nz", "cu", "lv", "ci", "ma", "dz", "so", "ba"]),
        f(["is", "il", "ee", "sn", "ml", "la", "ae", "jo"])
      ]
    }
  });
})();
