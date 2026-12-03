# Spielstunde – Teamturnier am Beamer

Web-App für Spielstunden vor den Ferien: Mit der Klasse Spiele aus einem Pool zusammenklicken,
Altersstufe und Fragensatz wählen, Teams auslosen, dann das Turnier mit laufendem Punktestand spielen.

## Starten
- **Lokal:** `index.html` doppelklicken. Läuft ohne Internet (nur Schriften, Spotify- und Videolinks brauchen Netz).
- **Online:** https://timkucz-cmyk.github.io/Spielstunde/ (FaceMorph funktioniert nur lokal, siehe Medien).

## Ablauf
1. **Altersstufe:** Klasse 5–6, 7–10 oder 11–13 – die Fragen passen sich an.
2. **Fragensatz A, B oder C:** jedes Turnier mit derselben Klasse einen neuen Satz nehmen.
3. **Spiele wählen:** Kacheln antippen (Reihenfolge = Klickfolge), Filter nach Rubrik oder „Aus meinen Folien“.
4. **Teams:** Anzahl wählen, dann auslosen
   - **Nummern:** jede Person bekommt eine Nummer (z. B. in Vertretungsstunden). Geschlecht optional antippen.
   - **Klassenordner:** den Ordner `classes` des Namenstrainers wählen (wird nur im Browser gelesen).
   - In beiden Fällen gilt die Regel aus dem Zufallsgenerator: möglichst kein Geschlecht allein in einem Team.
   - Zwei Namen antippen = tauschen. Teamnamen sind editierbar.
5. **Turnier:** Punkteleiste oben (Hover: −1 / +1 / +5), Ablauf links (Spiele anspringen, überspringen),
   „Rückgängig“ nimmt die letzte Punktvergabe zurück, am Ende Siegerehrung.
   „‹ Einklappen“ blendet die Programm-Spalte aus (volle Fläche), „☰ Programm“ holt sie zurück.
6. **Zeichenfläche:** „✏ Zeichenfläche“ öffnet eine Vollbild-Fläche für Stift oder Finger (z. B. Tablet am Beamer).
   Bei Montagsmaler (und Activity-Modus „Zeichnen“): „Gezeichnet wird: hier auf dem Tablet“ – der Begriff
   erscheint dann nur beim Gedrückthalten, die Fläche wird bei jedem neuen Begriff geleert.

Der Stand wird im Browser gespeichert – nach einem Neuladen geht es weiter. Schülernamen werden
nicht dauerhaft gespeichert (nur für die laufende Browsersitzung).

## Design
Ein festes Design: **Stadion** (TV-Grafik mit Punkte-Bauchbinde unten, Nachtblau, weißer Akzent,
Neon-Teamfarben, Platz und Trend-Pfeile, Live-Zeile mit Uhr).

## Medien
- `medien/` – KI-Bilder (Sprichwörter, Franchise), im Repo und online.
- `medien_lokal/` – Bilder realer Personen (FaceMorph). **Nicht im Repo** (`.gitignore`), liegen nur in OneDrive.
  - Lokal gestartet zeigt die App die Bilder direkt.
  - Online (GitHub Pages) erscheint stattdessen „Bild 01 · OneDrive-Ordner …“ mit Knopf **In OneDrive öffnen**
    (nur mit deiner Anmeldung erreichbar). Die Ordner-Adressen stehen oben in `spiele/facemorph.js` (`ONEDRIVE`).
  - Dateinamen sind nur Nummern, damit die Lösung beim Durchblättern nicht sichtbar ist.

## FaceMorph-Sätze erzeugen (ohne App, ohne ChatGPT)
Satz A = deine Bilder aus der PPT; B und C je Stufe sind lokal gemorpht.
1. Paare in `werkzeug/facemorph_paare.json` eintragen (Satzordner → Liste von Namenspaaren).
2. `python werkzeug/commons_fotos.py --paare werkzeug/facemorph_paare.json` – lädt frei lizenzierte Porträts
   von Wikimedia Commons nach `medien_lokal/facemorph/quellen/` (Urheber/Lizenz in `quellen.json`).
   Schlechtes Foto? Unter `"dateien"` einen anderen Commons-Dateinamen für die Person eintragen.
3. `python werkzeug/facemorph.py --paare werkzeug/facemorph_paare.json` – erzeugt `medien_lokal/facemorph/<Satz>/01.jpg …`
   (Gesichtspunkte mit MediaPipe, klassisches Morphing; Modell wird beim ersten Start geladen).
4. Einträge in `spiele/facemorph.js` ergänzen (Lösung + Bildnachweis als `info`).
Voraussetzung: `pip install mediapipe opencv-python scipy`.

## Neue Spiele oder Fragen
Format und Mechaniken: [docs/SPIELFORMAT.md](docs/SPIELFORMAT.md). Ideenliste: [docs/IDEEN.md](docs/IDEEN.md).
Nach Änderungen in `index.html` die Versionsnummer `?v=…` hochzählen (Browser-Cache).
