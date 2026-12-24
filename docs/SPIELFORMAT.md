# Spielformat – so wird ein Spiel angelegt

Jedes Spiel ist **eine Datei** `spiele/<id>.js` und wird in `index.html` per `<script>` eingebunden
(danach `?v=` hochzählen). Keine Module, kein Build: die Seite läuft per
Doppelklick (file://) und über GitHub Pages.

```js
SPIELSTUNDE.spiel({
  id: "leichte5",                 // = Dateiname, nur a–z, 0–9
  titel: "Die leichten 5",
  rubrik: "wissen",               // wissen | bilder | musik | kreativ | bewegung | party
  herkunft: "folien",             // "folien" = aus Tims Präsentationen, "neu" = neu entwickelt
  dauer: 10,                      // Minuten, grob
  material: "Zettel und Stift je Team",   // "" wenn nichts
  regeln: [                       // 2–4 kurze Zeilen, keine Textblöcke
    "Alle Teams schreiben ihre Antwort auf einen Zettel.",
    "30 Sekunden je Frage.",
    "2 Punkte je richtige Antwort."
  ],
  mechanik: "zettel",             // siehe unten
  punkte: 2,                      // je nach Mechanik
  saetze: {                       // drei Altersstufen, je bis zu 3 Sätze (A, B, C)
    "5-6":   [ [/* Satz A */], [/* Satz B */], [/* Satz C */] ],
    "7-10":  [ [], [], [] ],
    "11-13": [ [], [], [] ]
  }
});
```

Spiele ohne Inhalt (Partyspiele) lassen `saetze` weg.
Ein Satz darf in mehreren Altersstufen vorkommen (Variable vorher definieren und wiederverwenden).

## Mechaniken und ihre Einträge

| mechanik | Ablauf am Beamer | Eintrag im Satz | weitere Felder |
|---|---|---|---|
| `zettel` | Frage zeigen → Timer → Auflösung → Lehrkraft tippt die Teams an, die richtig lagen | `{f:"Frage", a:"Antwort", info:"kurze Erklärung (optional)", bild:"medien/… (optional)"}` | `punkte`, `zeit` (Sekunden, Standard 30) |
| `buzzer` | Hinweis zeigen (Text, Emoji, Bild, vorgelesen) → wer zuerst aufsteht, antwortet → richtig: Punkte, falsch: Team für diesen Eintrag gesperrt | `{f:"Hinweistext", emoji:"🦁👑", bild:"medien/…", sprich:"Text, den der Browser vorliest", a:"Lösung", info:""}` (alle außer `a` optional) | `punkte` oder `punkteWahl:[{t:"Titel",p:2},{t:"Interpret",p:2},{t:"Beides",p:5}]`, `antwortzeit` (Sek.) |
| `begriffe` | Ein Team ist dran, Timer läuft, Begriffskarten nacheinander, „geschafft“ / „weiter“ | `"Begriff"` (String) | `zeit` (Sek.), `jeBegriffe` (so viele Begriffe = 1 Punkt), `modi:["Erklären","Zeichnen","Pantomime"]` |
| `stirn` | Wer bin ich: eine Person je Team rät, Name groß für die Klasse, Timer | `{n:"Name", info:"wer das ist, 3–6 Wörter"}` | `zeit`, `punkte` |
| `wahl` | Drei Aussagen, Teams stimmen ab (A/B/C), Auflösung | `{thema:"", aussagen:["…","…","…"], luege:1 /* Index 0–2 */, info:"Auflösung kurz"}` | `punkte` je richtiges Team |
| `auftrag` | Hol mir etwas: Auftrag groß, erstes Team mit Beweis bekommt Punkte | `{t:"einen linken Schuh", p:2}` (`p` optional, Standard `punkte`) | `punkte` |
| `platzierung` | Disziplinen nacheinander, Lehrkraft klickt die Teams in Zielreihenfolge | `{t:"Sprint", info:"kurze Regel"}` | `punkteReihe:[5,3,1]` |
| `duell` | Zwei Teams schicken je eine Person, best of 3, Sieger bekommt Punkte | `{t:"Video / Runde", url:"https://…"}` | `punkte` |
| `frei` | Nur Regeln + Punkteleiste, optional Link | – | `link:{t:"Geoguessr öffnen", url:"…"}` |
| `schaetzen` | Reihum wählt ein Team eine Rubrik → Frage → Tipps je Team eintragen (oder von Hand) → nächster Tipp punktet | `{r:"physik", f:"Frage", a:368, e:"m", info:""}` (`a` als Zahl) | `rubriken:{physik:{t:"Physik & Technik", i:"⚡"}, …}`, `punkte` (am nächsten), `punkteExakt` (genau), `zeit` |
| `vergleich` | Höher oder tiefer: zwei Karten, alle Teams stimmen A/B ab, Auflösung zeigt beide Werte | `{f:"Was ist höher?", o:[["Eiffelturm","330 m"],["Kölner Dom","157 m"]], r:0, info:""}` | `punkte` |
| `zoom` | Bild startet stark vergrößert, „Rauszoomen“ in Stufen; je früher erkannt, desto mehr Punkte; falsch = gesperrt | `{bild:"medien/…", a:"Lösung", x:40, y:55, info:"Bildnachweis"}` (`x`,`y` = Zoompunkt in %) | `zoomStufen:[14,8,4,2,1]`, `zoomPunkte:[5,4,3,2,1]` |
| `gruppenstirn` | Stirnraten: Spielleitung wählt Kategorie, Runden und Zeit → jedes Team scannt den Startcode und spielt am eigenen Gerät (`stirn.html`) → Ergebniscode je Team einscannen oder Zahl eintippen | statt `saetze`: `kategorien` mit `id, t, i, tipp` und je Stufe einer Begriffsliste (nur hinten anhängen, der Code enthält die Nummer; fehlt die Liste einer Stufe, ist die Kategorie dort nicht wählbar) | `jeBegriffe` |
| `buchstaben` | Buchstabenrunde: Spielleitung wählt Kategorie und Zeit → App lost den Buchstaben → reihum je Team ein Begriff, sonst raus → Punkte nach Reihenfolge des Ausscheidens (`js/buchstaben.js`) | statt `saetze`: `kategorien` mit `t, i`, optional `ab` (0/1/2 = ab Stufe) und `ohne` (ungeeignete Buchstaben) | `punkteReihe:[5,3,1]` (letztes, vorletztes, drittletztes Team) |

Punkte anpassen: Die Lehrkraft kann im Turnier `punkte`, `punkteExakt`, `punkteWahl[].p`, `jeBegriffe` (+ `punkteJe`, Standard 1),
`punkteReihe` und `zoomPunkte` ändern (`js/turnier.js`, `punktFelder`). Neue Mechaniken lesen Punktwerte deshalb immer aus `def`;
ist ein Wert angepasst, setzt die App `def.punkteFest` (dann gilt `def.punkte` auch vor `p` im Eintrag).
`begriffe` bekommt in `ctx.reserve` die Einträge der anderen Sätze der Stufe und nutzt sie, wenn der Satz aufgebraucht ist.

Tabu: `begriffe` mit Einträgen `{b:"Begriff", tabu:["…","…","…","…"]}` – die verbotenen Wörter erscheinen rot unter dem Begriff.

## Altersstufen
- `5-6`: Unterstufe – kindgerecht, keine Anspielungen, Figuren aus Kinderbüchern/-serien, einfache Wörter.
- `7-10`: Mittelstufe – Social Media, Serien, Games, Schulwissen bis Klasse 8.
- `11-13`: Oberstufe – mehr Allgemeinbildung, Politik, Popkultur der 2000er–2020er.

## Inhaltliche Regeln
- Sätze A, B, C einer Stufe **ohne Wiederholung** (Turnier mehrfach im Jahr mit derselben Klasse).
- Antworten eindeutig und kurz; strittige Fragen weglassen. Fakten nur, wenn sicher (Stand 2026).
- Keine echten Schülernamen, keine Lehrkräfte außer „Herr Eichhorn“ (Tim).
- Keine Liedtexte (Urheberrecht): Songs nur über Titel/Interpret, Inhalt höchstens frei nacherzählt.
- Sichtbare Texte mit Umlauten und deutschen Anführungszeichen „…“. Code-Kommentare ohne Umlaute.
