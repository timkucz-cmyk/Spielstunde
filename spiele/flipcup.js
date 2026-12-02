/* Partyspiel Flip Cup - aus "The Game 2" */
SPIELSTUNDE.spiel({
  id: "flipcup", titel: "Flip Cup", rubrik: "party", herkunft: "folien", dauer: 6,
  material: "je Team ein Plastikbecher mit etwas Wasser",
  regeln: [
    "Becher an die Tischkante, mit einem Finger hochschnippen – er muss auf dem Kopf landen.",
    "4 verschiedene Personen je Team. Alle stehen, wer es geschafft hat, setzt sich.",
    "1. Team 5 · 2. Team 3 · 3. Team 1 Punkt. Schummeln: von vorn."
  ],
  mechanik: "platzierung", punkteReihe: [5, 3, 1]
});
