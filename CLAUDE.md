# CLAUDE.md – Spielstunde

Turnier-Web-App für Off-Topic-Spielstunden (Tim Eichhorn, LMG Uetersen). Nutzerdoku: README.md.

## Grundregeln
- **Kein Build, keine Module, keine Libraries.** Klassische `<script>`-Dateien, globales `SPIELSTUNDE`.
  Muss per Doppelklick (file://) und auf GitHub Pages laufen.
- Ein Spiel = eine Datei `spiele/<id>.js` + eine `<script>`-Zeile in `index.html`. Format: `docs/SPIELFORMAT.md`.
- Sichtbare Texte deutsch mit Umlauten und „…“, Code-Kommentare ohne Umlaute.
- Farben nur über CSS-Variablen; die vier Designs stehen in `css/themes.css` (`body[data-theme]`).
- Regeln je Spiel: 2–4 kurze Zeilen, keine Textblöcke (Tim erklärt mündlich).
- Nach Änderungen `?v=` in `index.html` hochzählen.

## Datenschutz
- `classes/` (Namenstrainer) nie ins Repo; wird nur im Browser per Ordnerauswahl gelesen.
- Klarnamen nur in `sessionStorage`, nie in `localStorage`.
- Bilder realer Personen nur in `medien_lokal/` (gitignored).
- Keine Liedtexte (Urheberrecht).

## Aufbau
| Datei | Inhalt |
|---|---|
| `js/kern.js` | Registry `SPIELSTUNDE.spiel()`, Stufen, Speichern, Helfer `h()`, Töne, Vorlesen |
| `js/teams.js` | Auslosen (Geschlechterregel aus dem Zufallsgenerator), Klassenordner lesen |
| `js/mechaniken.js` | zettel, buzzer, begriffe, stirn, wahl, auftrag, platzierung, duell, frei |
| `js/turnier.js` | Punkteleiste, Ablauf, Bühne, Punktestand, Siegerehrung |
| `js/start.js` | Startseite: Stufe, Satz, Spielauswahl, Teams |

## Veröffentlichen
Commit lokal; Push/GitHub-Repo nur nach Tims Freigabe.
