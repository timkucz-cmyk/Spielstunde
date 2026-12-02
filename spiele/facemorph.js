/* FaceMorph - aus "Quiz": zwei Promi-Gesichter zu einem verschmolzen.
   Die Bilder zeigen echte Personen und liegen deshalb NUR lokal in medien_lokal/facemorph/
   (nicht im Git-Repo, nicht auf GitHub Pages). Weitere Saetze: eigene Morphs dort ablegen
   und hier eintragen. */
(function () {
  var tims = [
    { bild: "medien_lokal/facemorph/01.jpg", a: "Zendaya + Tom Holland" },
    { bild: "medien_lokal/facemorph/02.jpg", a: "Anya Taylor-Joy + Taylor Swift" },
    { bild: "medien_lokal/facemorph/03.jpg", a: "Benedict Cumberbatch + Tom Hiddleston" },
    { bild: "medien_lokal/facemorph/04.jpg", a: "Jason Momoa + Dwayne „The Rock“ Johnson" },
    { bild: "medien_lokal/facemorph/05.jpg", a: "Lionel Messi + Cristiano Ronaldo" }
  ];
  SPIELSTUNDE.spiel({
    id: "facemorph",
    titel: "FaceMorph – Wer ist das?",
    rubrik: "bilder",
    herkunft: "folien",
    dauer: 8,
    material: "",
    regeln: [
      "Zwei Promis wurden zu einem Gesicht verschmolzen.",
      "Wer eine Person erkennt, steht auf – 3 Sekunden.",
      "Eine Person 2 Punkte · beide 5 Punkte."
    ],
    mechanik: "buzzer",
    wort: "Gesicht",
    antwortzeit: 3,
    punkteWahl: [{ t: "eine", p: 2 }, { t: "beide", p: 5 }],
    saetze: { "7-10": [tims], "11-13": [tims] }
  });
})();
