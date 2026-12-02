/* Geoguesser - aus "Quiz" (Link: WorldGuessr) */
SPIELSTUNDE.spiel({
  id: "geoguessr",
  titel: "Geoguesser",
  rubrik: "wissen",
  herkunft: "folien",
  dauer: 15,
  material: "Internet am Beamer",
  regeln: [
    "Ein Ort irgendwo auf der Welt – die Teams beraten und tippen auf der Karte.",
    "Am nächsten dran: 5 · danach 3 · 1 Punkt.",
    "Je Runde ein anderes Team am Laptop."
  ],
  mechanik: "platzierung",
  punkteReihe: [5, 3, 1],
  wort: "Runde",
  link: { t: "WorldGuessr öffnen", url: "https://www.worldguessr.com/de" },
  runden: [{ t: "Runde 1" }, { t: "Runde 2" }, { t: "Runde 3" }, { t: "Runde 4" }, { t: "Runde 5" }]
});
