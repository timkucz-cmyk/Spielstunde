// Sprichwoerter: KI-Bilder woertlich bebildert (aus "The Game 2" + neu mit ChatGPT erzeugt)
(function () {
  var M = "medien/sprichwoerter/";
  var S = {
    alteliebe:  { bild: M + "alte-liebe-rostet-nicht.jpg", a: "Alte Liebe rostet nicht", info: "Eine frühere Liebe oder Freundschaft hält auch nach langer Zeit." },
    auge:       { bild: M + "auge-um-auge-zahn-um-zahn.jpg", a: "Auge um Auge, Zahn um Zahn", info: "Wer Schaden anrichtet, soll Gleiches zurückbekommen." },
    luegen:     { bild: M + "luegen-haben-kurze-beine.jpg", a: "Lügen haben kurze Beine", info: "Lügen kommen schnell heraus." },
    schoenheit: { bild: M + "schoenheit-liegt-im-auge-des-betrachters.jpg", a: "Schönheit liegt im Auge des Betrachters", info: "Was schön ist, empfindet jeder anders." },
    angriff:    { bild: M + "angriff-ist-die-beste-verteidigung.jpg", a: "Angriff ist die beste Verteidigung", info: "Wer zuerst handelt, muss sich nicht verteidigen." },
    wald:       { bild: M + "den-wald-vor-lauter-baeumen-nicht-sehen.jpg", a: "Den Wald vor lauter Bäumen nicht sehen", info: "Vor lauter Einzelheiten das Offensichtliche übersehen." },
    grube:      { bild: M + "wer-anderen-eine-grube-graebt.jpg", a: "Wer anderen eine Grube gräbt, fällt selbst hinein", info: "Wer anderen schaden will, schadet sich oft selbst." },
    apfel:      { bild: M + "der-apfel-faellt-nicht-weit-vom-stamm.jpg", a: "Der Apfel fällt nicht weit vom Stamm", info: "Kinder ähneln ihren Eltern." },
    morgen:     { bild: M + "morgenstund-hat-gold-im-mund.jpg", a: "Morgenstund hat Gold im Mund", info: "Wer früh aufsteht, schafft viel." },
    koeche:     { bild: M + "viele-koeche-verderben-den-brei.jpg", a: "Viele Köche verderben den Brei", info: "Reden zu viele mit, wird das Ergebnis schlecht." },
    eulen:      { bild: M + "eulen-nach-athen-tragen.jpg", a: "Eulen nach Athen tragen", info: "Etwas Überflüssiges tun – in Athen gab es schon genug Eulen." },
    tomaten:    { bild: M + "tomaten-auf-den-augen-haben.jpg", a: "Tomaten auf den Augen haben", info: "Etwas Offensichtliches nicht bemerken." },
    bahnhof:    { bild: M + "ich-verstehe-nur-bahnhof.jpg", a: "Ich verstehe nur Bahnhof", info: "Ich verstehe gar nichts." },
    nagel:      { bild: M + "den-nagel-auf-den-kopf-treffen.jpg", a: "Den Nagel auf den Kopf treffen", info: "Genau das Richtige sagen." },
    kanonen:    { bild: M + "mit-kanonen-auf-spatzen-schiessen.jpg", a: "Mit Kanonen auf Spatzen schießen", info: "Mit viel zu großem Aufwand gegen eine Kleinigkeit vorgehen." },
    glashaus:   { bild: M + "wer-im-glashaus-sitzt.jpg", a: "Wer im Glashaus sitzt, sollte nicht mit Steinen werfen", info: "Kritisiere andere nicht für Fehler, die du selbst hast." },
    vogel:      { bild: M + "der-fruehe-vogel-faengt-den-wurm.jpg", a: "Der frühe Vogel fängt den Wurm", info: "Wer früh dran ist, hat Vorteile." },
    katze:      { bild: M + "die-katze-im-sack-kaufen.jpg", a: "Die Katze im Sack kaufen", info: "Etwas ungeprüft kaufen oder annehmen." },
    schwein:    { bild: M + "schwein-haben.jpg", a: "Schwein haben", info: "Glück haben." },
    haar:       { bild: M + "ein-haar-in-der-suppe-finden.jpg", a: "Ein Haar in der Suppe finden", info: "An allem etwas auszusetzen haben." },
    fliegen:    { bild: M + "zwei-fliegen-mit-einer-klappe.jpg", a: "Zwei Fliegen mit einer Klappe schlagen", info: "Zwei Dinge auf einmal erledigen." },
    kopfsand:   { bild: M + "den-kopf-in-den-sand-stecken.jpg", a: "Den Kopf in den Sand stecken", info: "Probleme nicht wahrhaben wollen." },
    perlen:     { bild: M + "perlen-vor-die-saeue-werfen.jpg", a: "Perlen vor die Säue werfen", info: "Etwas Wertvolles jemandem geben, der es nicht zu schätzen weiß." },
    blume:      { bild: M + "etwas-durch-die-blume-sagen.jpg", a: "Etwas durch die Blume sagen", info: "Etwas vorsichtig, nur andeutungsweise sagen." },
    frosch:     { bild: M + "einen-frosch-im-hals-haben.jpg", a: "Einen Frosch im Hals haben", info: "Heiser sein." },
    wolke:      { bild: M + "auf-wolke-sieben-schweben.jpg", a: "Auf Wolke sieben schweben", info: "Überglücklich, meist verliebt sein." },
    hunde:      { bild: M + "hunde-die-bellen-beissen-nicht.jpg", a: "Hunde, die bellen, beißen nicht", info: "Wer laut droht, tut meist nichts." },
    baer:       { bild: M + "jemandem-einen-baeren-aufbinden.jpg", a: "Jemandem einen Bären aufbinden", info: "Jemandem eine Lüge erzählen." }
  };

  SPIELSTUNDE.spiel({
    id: "sprichwoerter",
    titel: "Sprichwörter",
    rubrik: "bilder",
    herkunft: "folien",
    dauer: 10,
    material: "",
    regeln: [
      "Wer antworten will, steht auf.",
      "3 Sekunden für die Antwort.",
      "Richtig: 3 Punkte – falsch: für dieses Bild gesperrt."
    ],
    mechanik: "buzzer",
    punkte: 3,
    antwortzeit: 3,
    saetze: {
      "5-6": [
        [S.luegen, S.apfel, S.tomaten, S.schwein, S.frosch, S.fliegen],
        [S.wald, S.bahnhof, S.vogel, S.haar, S.wolke, S.baer],
        [S.grube, S.koeche, S.alteliebe, S.kopfsand, S.hunde, S.morgen]
      ],
      "7-10": [
        [S.alteliebe, S.wald, S.tomaten, S.glashaus, S.schwein, S.fliegen, S.auge, S.baer],
        [S.luegen, S.apfel, S.bahnhof, S.kanonen, S.haar, S.kopfsand, S.schoenheit, S.morgen],
        [S.grube, S.koeche, S.nagel, S.vogel, S.katze, S.blume, S.angriff, S.wolke]
      ],
      "11-13": [
        [S.alteliebe, S.eulen, S.wald, S.kanonen, S.tomaten, S.katze, S.fliegen, S.angriff],
        [S.auge, S.perlen, S.grube, S.glashaus, S.bahnhof, S.blume, S.vogel, S.baer],
        [S.schoenheit, S.luegen, S.apfel, S.koeche, S.nagel, S.haar, S.kopfsand, S.morgen]
      ]
    }
  });
})();
