"""Fotos fuer "Zoom-Bild" von Wikimedia Commons holen (Hauptbild aus Wikidata, nur freie Lizenzen).

Keine Personen - die Bilder liegen im Repo und sind online.
Aufruf:  python werkzeug/zoom_fotos.py            -> medien/zoom/<slug>.jpg + quellen.json
Schlechtes Foto? In DATEIEN einen anderen Commons-Dateinamen eintragen und erneut starten.
"""
import json, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import commons_fotos as cf  # noqa: E402

cf.ZIEL = Path(__file__).resolve().parent.parent / "medien" / "zoom"

# Wikipedia-Titel (en) -> Anzeige ueber spiele/zoom.js
DINGE = ["Strawberry", "Grévy's zebra", "Pineapple", "Tennis ball", "Domesticated hedgehog", "Broccoli",
         "Indian peafowl", "Kiwifruit", "Golf ball", "Giraffe", "Common sunflower", "Pretzel",
         "Eiffel Tower", "Ball (association football)", "Leopard", "Watermelon", "Helix pomatia", "Honeycomb"]
DATEIEN = {}  # "Titel": "Commons-Dateiname.jpg"


def main():
    jf = cf.ZIEL / "quellen.json"
    cf.ZIEL.mkdir(parents=True, exist_ok=True)
    alt = json.loads(jf.read_text(encoding="utf-8")) if jf.exists() else {}
    for n in DINGE:
        if n in alt and "fehler" not in alt[n] and n not in DATEIEN and (cf.ZIEL / alt[n]["datei"]).exists():
            continue
        try:
            alt[n] = cf.laden(n, DATEIEN.get(n), breite=1600)
        except Exception as e:
            alt[n] = {"name": n, "fehler": str(e)}
        print(n, "->", alt[n].get("datei") or alt[n]["fehler"], alt[n].get("lizenz", ""))
        jf.write_text(json.dumps(alt, ensure_ascii=False, indent=1), encoding="utf-8")


if __name__ == "__main__":
    main()
