/* Extraspiel Evolution - aus "Quiz" */
SPIELSTUNDE.spiel({
  id: "evolution",
  titel: "Evolution",
  rubrik: "bewegung",
  herkunft: "folien",
  dauer: 8,
  material: "",
  regeln: [
    "Alle starten als Amöbe. Zwei Gleiche treffen sich: Schere, Stein, Papier.",
    "Gewinner steigt auf: Amöbe → Insekt → Fisch → Vogel → Affe → Mensch.",
    "Wer Mensch ist, setzt sich. Erstes Team mit drei Menschen: 6 · zweites 4 · drittes 2 Punkte."
  ],
  mechanik: "platzierung",
  punkteReihe: [6, 4, 2],
  wort: "Runde",
  runden: [
    { t: "Runde 1", info: "Amöbe · Insekt · Fisch · Vogel · Affe · Mensch" },
    { t: "Runde 2", info: "Amöbe · Insekt · Fisch · Vogel · Affe · Mensch" }
  ]
});
