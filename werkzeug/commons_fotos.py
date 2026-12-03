"""Portraetfotos frei lizenzierter Bilder von Wikimedia Commons holen.

Fuer jede Person wird das Hauptbild aus Wikidata (Eigenschaft P18) geladen,
dazu Urheber und Lizenz. Ergebnis: medien_lokal/facemorph/quellen/<slug>.jpg
und quellen.json (Bildnachweise). Nur fuer den lokalen Gebrauch (Recht am eigenen Bild).

Aufruf:  python werkzeug/commons_fotos.py "Billie Eilish" "Ariana Grande" ...
         python werkzeug/commons_fotos.py --paare werkzeug/facemorph_paare.json
"""
import json, re, sys, time, unicodedata, urllib.parse, urllib.request, html
from pathlib import Path

WURZEL = Path(__file__).resolve().parent.parent
ZIEL = WURZEL / "medien_lokal" / "facemorph" / "quellen"
UA = {"User-Agent": "Spielstunde-FaceMorph/1.0 (Schulprojekt; python-urllib)"}
FREI = re.compile(r"^(CC0|CC BY|CC-BY|Public domain|PD|Attribution)", re.I)


def holen(url):
    for versuch in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code == 429 and versuch < 3:
                time.sleep(5 * (versuch + 1)); continue
            raise


def api(url, **p):
    return json.loads(holen(url + "?" + urllib.parse.urlencode(dict(p, format="json"))))


def slug(name):
    s = unicodedata.normalize("NFKD", name).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")


def text(s):
    return html.unescape(re.sub(r"<[^>]+>", "", s or "")).strip()


def bild_fuer(name, datei=None):
    """Liefert (Dateiname auf Commons) fuer die Person, ueber de/en-Wikipedia -> Wikidata P18."""
    if datei:
        return datei
    for wiki in ("dewiki", "enwiki"):
        d = api("https://www.wikidata.org/w/api.php", action="wbgetentities", sites=wiki, titles=name,
                props="claims", normalize=1)
        for ent in d.get("entities", {}).values():
            p18 = ent.get("claims", {}).get("P18")
            if p18:
                return p18[0]["mainsnak"]["datavalue"]["value"]
    return None


def laden(name, datei=None, breite=1200):
    ZIEL.mkdir(parents=True, exist_ok=True)
    s = slug(name)
    datei = bild_fuer(name, datei)
    if not datei:
        return {"name": name, "fehler": "kein Wikidata-Bild"}
    d = api("https://commons.wikimedia.org/w/api.php", action="query", titles="File:" + datei,
            prop="imageinfo", iiprop="url|extmetadata", iiurlwidth=breite)
    info = next(iter(d["query"]["pages"].values()))["imageinfo"][0]
    meta = info.get("extmetadata", {})
    lizenz = text(meta.get("LicenseShortName", {}).get("value"))
    if not FREI.match(lizenz):
        return {"name": name, "fehler": "Lizenz nicht frei: " + lizenz}
    pfad = ZIEL / (s + ".jpg")
    pfad.write_bytes(holen(info.get("thumburl") or info["url"]))
    time.sleep(3)
    return {
        "name": name, "datei": pfad.name, "commons": datei,
        "urheber": text(meta.get("Artist", {}).get("value")) or "unbekannt",
        "lizenz": lizenz, "quelle": info.get("descriptionurl"),
    }


def main(args):
    namen, fest = [], {}
    if args and args[0] == "--paare":
        cfg = json.loads(Path(args[1]).read_text(encoding="utf-8"))
        fest = cfg.get("dateien", {})
        for satz in cfg["saetze"].values():
            for a, b in satz:
                for n in (a, b):
                    if n not in namen: namen.append(n)
    else:
        namen = args
    jf = ZIEL / "quellen.json"
    alt = json.loads(jf.read_text(encoding="utf-8")) if jf.exists() else {}
    for n in namen:
        if n in alt and "fehler" not in alt[n] and n not in fest and (ZIEL / alt[n]["datei"]).exists():
            continue
        try:
            alt[n] = laden(n, fest.get(n))
        except Exception as e:  # Netz o. ae.
            alt[n] = {"name": n, "fehler": str(e)}
        print(n, "->", alt[n].get("datei") or alt[n]["fehler"])
        jf.write_text(json.dumps(alt, ensure_ascii=False, indent=1), encoding="utf-8")


if __name__ == "__main__":
    main(sys.argv[1:])
