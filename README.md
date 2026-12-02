# Spielstunde – Teamturnier am Beamer

Web-App für Spielstunden vor den Ferien: Mit der Klasse Spiele aus einem Pool zusammenklicken,
Altersstufe und Fragensatz wählen, Teams auslosen, dann das Turnier mit laufendem Punktestand spielen.

## Starten
- **Lokal:** `index.html` doppelklicken. Läuft ohne Internet (nur Schriften, Spotify- und Videolinks brauchen Netz).
- **Online:** über GitHub Pages (sobald das Repo veröffentlicht ist).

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

## Designs
Vier Designs (Studio, Arcade, Kreidetafel, Stadion), umschaltbar oben rechts auf der Startseite.
Favorit: **Stadion** nach dem Feinschliff (TV-Grafik mit Punkte-Bauchbinde unten, Nachtblau, weißer Akzent,
Neon-Teamfarben, Platz und Trend-Pfeile, Live-Zeile mit Uhr).
Entwürfe: Claude-Design-Leinwand „Spielstunde – 4 Designvorschläge“.

## Medien
- `medien/` – KI-Bilder (Sprichwörter, Franchise), im Repo.
- `medien_lokal/` – Bilder realer Personen (FaceMorph) oder fremde Medien. **Nicht im Repo**
  (`.gitignore`), funktionieren nur beim lokalen Start.

## Neue Spiele oder Fragen
Format und Mechaniken: [docs/SPIELFORMAT.md](docs/SPIELFORMAT.md). Ideenliste: [docs/IDEEN.md](docs/IDEEN.md).
Nach Änderungen in `index.html` die Versionsnummer `?v=…` hochzählen (Browser-Cache).
