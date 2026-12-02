/* Olympia - aus "The Game 2". Tims Disziplinen = 7-10 und 11-13 Satz A */
(function () {
  var tims = [
    { t: "Sprint", info: "Flur oder Schulhof" },
    { t: "Dänisches Frauen- oder Männertragen", info: "eine Person trägt eine andere huckepack" },
    { t: "Ringen", info: "Hände an die Schultern – wer aus dem Kreis geschoben wird, verliert" },
    { t: "Elefantendrehen", info: "Nase halten, Arm durch, 10 Drehungen, dann zum Ziel" }
  ];
  SPIELSTUNDE.spiel({
    id: "olympia",
    titel: "Olympia",
    rubrik: "bewegung",
    herkunft: "folien",
    dauer: 20,
    material: "Platz auf dem Flur oder Schulhof",
    regeln: [
      "Jedes Team schickt je Disziplin eine andere Person.",
      "Platz 1: 5 · Platz 2: 3 · Platz 3: 1 Punkt.",
      "Schummeln: Team scheidet in der Disziplin aus."
    ],
    mechanik: "platzierung",
    punkteReihe: [5, 3, 1],
    wort: "Disziplin",
    saetze: {
      "5-6": [
        [{ t: "Eierlauf", info: "Tischtennisball auf dem Löffel, freie Hand auf dem Rücken" }, { t: "Elefantendrehen", info: "Nase halten, Arm durch, 10 Drehungen, dann zum Ziel" }, { t: "Schubkarrenrennen", info: "zu zweit, Wechsel an der Wende" }, { t: "Standweitsprung", info: "beidbeinig, ohne Anlauf" }],
        [{ t: "Sprintstaffel", info: "jede Person eine Bahn" }, { t: "Papierflieger-Weitflug", info: "ein Blatt, zwei Minuten Bauzeit" }, { t: "Zeitungslauf", info: "Zeitung vor die Brust – nicht festhalten!" }, { t: "Flamingo", info: "auf einem Bein, Augen zu – wer steht am längsten?" }],
        [{ t: "Hindernisparcours", info: "über, unter, durch – auf Zeit" }, { t: "Buch-Balance", info: "Buch auf dem Kopf zum Ziel und zurück" }, { t: "Sockenball-Weitwurf", info: "zusammengerollte Socken" }, { t: "Wandsitzen", info: "Rücken an die Wand, Knie im rechten Winkel" }]
      ],
      "7-10": [
        tims,
        [{ t: "Schubkarrenrennen", info: "zu zweit, Wechsel an der Wende" }, { t: "Standweitsprung", info: "beidbeinig, ohne Anlauf" }, { t: "Papierflieger-Weitflug", info: "ein Blatt, zwei Minuten Bauzeit" }, { t: "Planking", info: "Unterarmstütz – wer hält am längsten?" }],
        [{ t: "Hindernisstaffel", info: "über, unter, durch – auf Zeit" }, { t: "Sockenwurf", info: "zusammengerollte Socken in den Papierkorb, 5 Würfe" }, { t: "Wandsitzen", info: "Rücken an die Wand, Knie im rechten Winkel" }, { t: "Tischtennisball-Pusten", info: "Ball über den Tisch pusten, Hände auf dem Rücken" }]
      ],
      "11-13": [
        tims,
        [{ t: "Planking", info: "Unterarmstütz – wer hält am längsten?" }, { t: "Standweitsprung", info: "beidbeinig, ohne Anlauf" }, { t: "Papierflieger-Weitflug", info: "ein Blatt, zwei Minuten Bauzeit" }, { t: "Wandsitzen", info: "Rücken an die Wand, Knie im rechten Winkel" }],
        [{ t: "Liegestütze in 30 Sekunden", info: "nur saubere zählen" }, { t: "Becherturm-Staffel", info: "10 Becher stapeln und wieder abbauen" }, { t: "Tischtennisball-Pusten", info: "Ball über den Tisch pusten, Hände auf dem Rücken" }, { t: "Elefantendreh-Staffel", info: "ganzes Team nacheinander" }]
      ]
    }
  });
})();
