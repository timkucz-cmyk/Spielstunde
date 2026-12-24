# CLAUDE.md – Spielstunde

Turnier-Web-App für Off-Topic-Spielstunden (Tim Eichhorn, LMG Uetersen). Nutzerdoku: README.md.

## Grundregeln
- **Kein Build, keine Module, keine Libraries.** Klassische `<script>`-Dateien, globales `SPIELSTUNDE`.
  Muss per Doppelklick (file://) und auf GitHub Pages laufen.
- Ein Spiel = eine Datei `spiele/<id>.js` + eine `<script>`-Zeile in `index.html`. Format: `docs/SPIELFORMAT.md`.
- Sichtbare Texte deutsch mit Umlauten und „…“, Code-Kommentare ohne Umlaute.
- Farben nur über CSS-Variablen. Einziges Design: **Stadion** in `css/themes.css` (`body[data-theme="stadion"]`, fest in `index.html`); keine Designauswahl (Tim, 2026-12-03).
- Regeln je Spiel: 2–4 kurze Zeilen, keine Textblöcke (Tim erklärt mündlich).
- Nach Änderungen `?v=` in `index.html` und `stirn.html` hochzählen.

## Datenschutz
- `classes/` (Namenstrainer) nie ins Repo; wird nur im Browser per Ordnerauswahl gelesen.
- Klarnamen nur in `sessionStorage`, nie in `localStorage`.
- Bilder realer Personen nur in `medien_lokal/` (gitignored, liegt in Tims OneDrive). Online verweist die App per Knopf auf den OneDrive-Ordner (`ONEDRIVE` in `spiele/facemorph.js`), nie Bilder realer Personen ins Repo oder auf öffentliche Links.
- FaceMorph ohne ChatGPT: `werkzeug/commons_fotos.py` (nur frei lizenzierte Commons-Fotos, Bildnachweis als `info`) + `werkzeug/facemorph.py` (lokales Morphing).
- Keine Liedtexte (Urheberrecht).

## Aufbau
| Datei | Inhalt |
|---|---|
| `js/kern.js` | Registry `SPIELSTUNDE.spiel()`, Stufen, Speichern, Helfer `h()`, Töne, Vorlesen |
| `js/teams.js` | Auslosen (Geschlechterregel aus dem Zufallsgenerator), Klassenordner lesen |
| `js/mechaniken.js` | zettel, buzzer, begriffe, stirn, wahl, auftrag, platzierung, duell, frei |
| `js/buchstaben.js` | Mechanik `buchstaben` (Buchstabenrunde), lädt nach `mechaniken.js` |
| `js/turnier.js` | Punkteleiste, Ablauf, Bühne, Punktestand, Siegerehrung |
| `js/start.js` | Startseite: Stufe, Satz, Spielauswahl, Teams |
| `js/stirncode.js`, `js/stirn.js`, `stirn.html`, `css/stirn.css` | Stirnraten: Inhalt der QR-Codes, Seite der Gruppe am eigenen Gerät |
| `js/qr.js` | QR-Codes erzeugen und lesen, Kamera (aus der Spielesammlung übernommen) |

## Veröffentlichen
GitHub-Repo `timkucz-cmyk/Spielstunde`, GitHub Pages aus `main`. Franchise-Bilder dürfen online (Tim, 2026-12-03).
Commit lokal; Push nur nach Tims Freigabe.
