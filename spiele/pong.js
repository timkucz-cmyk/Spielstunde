/* Partyspiel Pong - aus "The Game 2" */
SPIELSTUNDE.spiel({
  id: "pong", titel: "Pong", rubrik: "party", herkunft: "folien", dauer: 6,
  material: "je Team ein Becher und ein Tischtennisball",
  regeln: [
    "Ball einmal auf den Tisch prellen, dann in den Becher.",
    "4 verschiedene Personen müssen treffen – wer getroffen hat, setzt sich.",
    "1. Team 5 · 2. Team 3 · 3. Team 1 Punkt. Schummeln: von vorn."
  ],
  mechanik: "platzierung", punkteReihe: [5, 3, 1]
});
