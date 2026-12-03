/* Zoom-Bild - neu: Foto startet stark vergroessert und zoomt schrittweise heraus.
   Fotos: medien/zoom/ (frei lizenziert, Wikimedia Commons, geholt mit werkzeug/zoom_fotos.py; Nachweise in quellen.json).
   x, y = Zoompunkt in Prozent der Bildbreite/-hoehe. Saetze gelten fuer alle Stufen. */
(function () {
  var A = [
    { bild: "medien/zoom/strawberry.jpg", a: "Erdbeere", x: 28, y: 57, info: "Foto: „Strawberries.JPG“ · CC BY-SA 2.0 · Wikimedia Commons" },
    { bild: "medien/zoom/grevy-s-zebra.jpg", a: "Zebra", x: 55, y: 45, info: "Foto: Rainbirder · CC BY-SA 2.0 · Wikimedia Commons" },
    { bild: "medien/zoom/pineapple.jpg", a: "Ananas", x: 50, y: 58, info: "Foto: Markus Leupold-Löwenthal · CC BY-SA 3.0 · Wikimedia Commons" },
    { bild: "medien/zoom/tennis-ball.jpg", a: "Tennisball", x: 52, y: 47, info: "Foto: Christian \"VisualBeo\" Horvat · CC BY-SA 3.0 · Wikimedia Commons" },
    { bild: "medien/zoom/domesticated-hedgehog.jpg", a: "Igel", x: 65, y: 35, info: "Foto: pixabay.com · CC0 · Wikimedia Commons" },
    { bild: "medien/zoom/broccoli.jpg", a: "Brokkoli", x: 50, y: 48, info: "Foto: Rasbak · CC BY-SA 3.0 · Wikimedia Commons" }
  ];
  var B = [
    { bild: "medien/zoom/indian-peafowl.jpg", a: "Pfau", x: 17, y: 40, info: "Foto: Praveenp · CC BY-SA 4.0 · Wikimedia Commons" },
    { bild: "medien/zoom/kiwifruit.jpg", a: "Kiwi", x: 50, y: 70, info: "Foto: Luc Viatour · CC BY-SA 2.5 · Wikimedia Commons" },
    { bild: "medien/zoom/golf-ball.jpg", a: "Golfball", x: 70, y: 32, info: "Foto: Lotus Head · CC BY-SA 3.0 · Wikimedia Commons" },
    { bild: "medien/zoom/giraffe.jpg", a: "Giraffe", x: 60, y: 42, info: "Foto: John Walker · Public domain · Wikimedia Commons" },
    { bild: "medien/zoom/common-sunflower.jpg", a: "Sonnenblume", x: 45, y: 36, info: "Foto: Jon Sullivan · Public domain · Wikimedia Commons" },
    { bild: "medien/zoom/pretzel.jpg", a: "Brezel", x: 60, y: 75, info: "Foto: LenaRaisch · CC BY-SA 4.0 · Wikimedia Commons" }
  ];
  var C = [
    { bild: "medien/zoom/eiffel-tower.jpg", a: "Eiffelturm", x: 50, y: 50, info: "Foto: Benh LIEU SONG · Public domain · Wikimedia Commons" },
    { bild: "medien/zoom/ball-association-football.jpg", a: "Fußball", x: 45, y: 40, info: "Foto: Tim Reckmann · CC BY 2.0 · Wikimedia Commons" },
    { bild: "medien/zoom/leopard.jpg", a: "Leopard", x: 45, y: 35, info: "Foto: Sumeet Moghe · CC BY-SA 4.0 · Wikimedia Commons" },
    { bild: "medien/zoom/watermelon.jpg", a: "Wassermelone", x: 40, y: 55, info: "Foto: Kumon · CC BY 2.0 · Wikimedia Commons" },
    { bild: "medien/zoom/helix-pomatia.jpg", a: "Weinbergschnecke", x: 30, y: 38, info: "Foto: Waugsberg · CC BY-SA 3.0 · Wikimedia Commons" },
    { bild: "medien/zoom/honeycomb.jpg", a: "Honigwabe (Bienenwaben)", x: 30, y: 30, info: "Foto: Merdal · CC BY-SA 3.0 · Wikimedia Commons" }
  ];

  SPIELSTUNDE.spiel({
    id: "zoom",
    titel: "Zoom-Bild",
    rubrik: "bilder",
    herkunft: "neu",
    dauer: 8,
    material: "",
    regeln: [
      "Ein Foto, ganz nah herangezoomt – was ist das?",
      "Wer es weiß, steht auf. Falsch: Team für dieses Bild raus.",
      "Je früher, desto mehr: 5 · 4 · 3 · 2 · 1 Punkte."
    ],
    mechanik: "zoom",
    wort: "Bild",
    zoomStufen: [14, 8, 4, 2, 1],
    zoomPunkte: [5, 4, 3, 2, 1],
    saetze: { "alle": [A, B, C] }
  });
})();
