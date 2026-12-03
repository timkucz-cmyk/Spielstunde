/* FaceMorph - aus "Quiz": zwei Promi-Gesichter zu einem verschmolzen.
   Bilder realer Personen liegen NUR in medien_lokal/facemorph/<Satz>/ (nicht im Repo, nicht auf Pages).
   Satz A = Tims Bilder aus der PPT. Weitere Saetze: werkzeug/facemorph.py (lokales Morphing,
   Fotos frei lizenziert von Wikimedia Commons, Paare in werkzeug/facemorph_paare.json).
   Online (GitHub Pages) fehlen die Bilder: dann erscheint ein Knopf zum OneDrive-Ordner
   (nur mit Tims Anmeldung erreichbar). Links unten in ONEDRIVE eintragen - eine Adresse fuer den
   Ordner facemorph oder je Satzordner eine eigene. */
(function () {
  var M = "medien_lokal/facemorph/";
  // OneDrive-Webadresse des Ordners facemorph (Tim, 2026-12-03); je Satz der Unterordner (Pfad in id=).
  var OD = "https://onedrive.live.com/my?id=%2Fpersonal%2F4c55ce7a06a859ae%2FDocuments%2FSchule%2FVorlagen%2FKI%5FTools%2FSpielstunde%2Fmedien%5Flokal%2Ffacemorph";
  var OD_VIEW = "&viewid=1914fadc%2D518d%2D491e%2Dbb67%2D392a85d07f41";
  function od(satz) { return OD + "%2F" + satz.replace(/-/g, "%2D").replace(/_/g, "%5F") + OD_VIEW; }
  var ONEDRIVE = {
    "A": od("A"), "7-10_B": od("7-10_B"), "7-10_C": od("7-10_C"),
    "11-13_B": od("11-13_B"), "11-13_C": od("11-13_C")
  };
  var A = [
    { bild: M + "A/01.jpg", a: "Zendaya + Tom Holland" },
    { bild: M + "A/02.jpg", a: "Anya Taylor-Joy + Taylor Swift" },
    { bild: M + "A/03.jpg", a: "Benedict Cumberbatch + Tom Hiddleston" },
    { bild: M + "A/04.jpg", a: "Jason Momoa + Dwayne „The Rock“ Johnson" },
    { bild: M + "A/05.jpg", a: "Lionel Messi + Cristiano Ronaldo" }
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
    onedrive: ONEDRIVE,
    saetze: {
      "7-10": [A, [
      { bild: M + "7-10_B/01.jpg", a: "Billie Eilish + Ariana Grande", info: "Fotos: Raph_PH (CC BY 4.0) · PhilipRomano (CC BY-SA 4.0) – Wikimedia Commons" },
      { bild: M + "7-10_B/02.jpg", a: "Kylian Mbappé + Erling Haaland", info: "Fotos: Bryan Berlin (CC BY-SA 4.0) · Bryan Berlin (CC BY-SA 4.0) – Wikimedia Commons" },
      { bild: M + "7-10_B/03.jpg", a: "Ed Sheeran + Harry Styles", info: "Fotos: Harald Krichel (CC BY-SA 3.0) · Raph_PH (CC BY 2.0) – Wikimedia Commons" },
      { bild: M + "7-10_B/04.jpg", a: "Selena Gomez + Miley Cyrus", info: "Fotos: Frank Sun (CC BY-SA 4.0) · TNT Brasil (CC BY 3.0) – Wikimedia Commons" },
      { bild: M + "7-10_B/05.jpg", a: "Jamal Musiala + Florian Wirtz", info: "Fotos: Bryan Berlin (CC BY-SA 4.0) · Bryan Berlin (CC BY-SA 4.0) – Wikimedia Commons" }
    ], [
      { bild: M + "7-10_C/01.jpg", a: "Dua Lipa + Rihanna", info: "Fotos: Harald Krichel (CC BY-SA 4.0) · U.S. Embassy Bridgetown (Public domain) – Wikimedia Commons" },
      { bild: M + "7-10_C/02.jpg", a: "Jenna Ortega + Millie Bobby Brown", info: "Fotos: Irene Suwandi (CC BY 3.0) · Laviru Koruwakankanamge (CC BY-SA 4.0) – Wikimedia Commons" },
      { bild: M + "7-10_C/03.jpg", a: "Lewis Hamilton + Max Verstappen", info: "Fotos: Governo do Estado de São Paulo (CC BY 2.0) · Steffen Prößdorf (CC BY-SA 4.0) – Wikimedia Commons" },
      { bild: M + "7-10_C/04.jpg", a: "Sabrina Carpenter + Olivia Rodrigo", info: "Fotos: Raph_PH (CC BY 2.0) · Raph_PH (CC BY 4.0) – Wikimedia Commons" },
      { bild: M + "7-10_C/05.jpg", a: "Timothée Chalamet + Robert Pattinson", info: "Fotos: Harald Krichel (CC BY-SA 4.0) · Colleen Sturtevant (CC BY-SA 4.0) – Wikimedia Commons" }
    ]],
      "11-13": [A, [
      { bild: M + "11-13_B/01.jpg", a: "Olaf Scholz + Friedrich Merz", info: "Fotos: Nebojša Tejić (Public domain) · Steffen Prößdorf (CC BY-SA 4.0) – Wikimedia Commons" },
      { bild: M + "11-13_B/02.jpg", a: "Leonardo DiCaprio + Brad Pitt", info: "Fotos: Raph_PH (CC BY 4.0) · Toglenn (CC BY-SA 4.0) – Wikimedia Commons" },
      { bild: M + "11-13_B/03.jpg", a: "Angela Merkel + Ursula von der Leyen", info: "Fotos: Armin Linnartz (CC BY-SA 3.0 de) · European People's Party (CC BY 2.0) – Wikimedia Commons" },
      { bild: M + "11-13_B/04.jpg", a: "Katy Perry + Lady Gaga", info: "Fotos: Colleen Sturtevant (CC BY-SA 4.0) · Office of the Vice President of the Un… (Public domain) – Wikimedia Commons" },
      { bild: M + "11-13_B/05.jpg", a: "Elon Musk + Mark Zuckerberg", info: "Fotos: Gage Skidmore (CC BY-SA 4.0) · Jeff Sainlar (CC BY-SA 4.0) – Wikimedia Commons" }
    ], [
      { bild: M + "11-13_C/01.jpg", a: "Emma Watson + Margot Robbie", info: "Fotos: Georges Biard (CC BY-SA 3.0) · Eva Rinaldi from Sydney Australia (CC BY-SA 2.0) – Wikimedia Commons" },
      { bild: M + "11-13_C/02.jpg", a: "Keanu Reeves + Johnny Depp", info: "Fotos: Gabriel Hutchinson (CC BY-SA 4.0) · Canal22 (CC BY 3.0) – Wikimedia Commons" },
      { bild: M + "11-13_C/03.jpg", a: "Ryan Gosling + Ryan Reynolds", info: "Fotos: Raph_PH (CC BY 2.0) · Dick Thomas Johnson from Tokyo, Japan (CC BY 2.0) – Wikimedia Commons" },
      { bild: M + "11-13_C/04.jpg", a: "Roger Federer + Rafael Nadal", info: "Fotos: Tatiana from Moscow, Russia (CC BY-SA 2.0) · Barcex (CC BY-SA 4.0) – Wikimedia Commons" },
      { bild: M + "11-13_C/05.jpg", a: "Thomas Müller + Manuel Neuer", info: "Fotos: Sven Mandel (CC BY-SA 4.0) · Bryan Berlin (CC BY-SA 4.0) – Wikimedia Commons" }
    ]]
    }
  });
})();
