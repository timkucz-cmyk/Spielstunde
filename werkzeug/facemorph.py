"""FaceMorph lokal: zwei Gesichter zu einem verschmelzen (klassisches Morphing, keine KI-Bilderzeugung).

Ablauf: 478 Gesichtspunkte je Foto (MediaPipe Face Landmarker) -> beide Fotos an den Augen
ausrichten -> Punkte mitteln -> Delaunay-Dreiecke verzerren und ueberblenden -> ovale Vignette.

Aufruf:
  python werkzeug/facemorph.py a.jpg b.jpg ziel.jpg [--anteil 0.5]
  python werkzeug/facemorph.py --paare werkzeug/facemorph_paare.json   (alle Saetze)

Fotos fuer --paare kommen aus medien_lokal/facemorph/quellen/ (siehe commons_fotos.py),
Ergebnisse nach medien_lokal/facemorph/<Satz>/01.jpg ... (nur Nummern, damit die Loesung
beim Durchblaettern in OneDrive nicht im Dateinamen steht).
"""
import json, sys
from pathlib import Path

import cv2
import numpy as np
import mediapipe as mp
from mediapipe.tasks.python import vision, BaseOptions
from scipy.spatial import Delaunay

WURZEL = Path(__file__).resolve().parent.parent
MODELL = Path(__file__).resolve().parent / "modelle" / "face_landmarker.task"
MODELL_URL = "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/latest/face_landmarker.task"
FM = WURZEL / "medien_lokal" / "facemorph"
B, H = 800, 1000                       # Ausgabegroesse
AUGE_L, AUGE_R = (0.375 * B, 0.43 * H), (0.625 * B, 0.43 * H)
HINTERGRUND = (43, 26, 14)             # BGR, Nachtblau wie Stadion-Design

_landmarker = None


def landmarker():
    global _landmarker
    if _landmarker is None:
        if not MODELL.exists():
            import urllib.request
            MODELL.parent.mkdir(parents=True, exist_ok=True)
            urllib.request.urlretrieve(MODELL_URL, MODELL)
        opt = vision.FaceLandmarkerOptions(base_options=BaseOptions(model_asset_path=str(MODELL)), num_faces=4)
        _landmarker = vision.FaceLandmarker.create_from_options(opt)
    return _landmarker


def punkte(bild):
    """478 Punkte (Pixel) des groessten Gesichts."""
    rgb = cv2.cvtColor(bild, cv2.COLOR_BGR2RGB)
    res = landmarker().detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=np.ascontiguousarray(rgb)))
    if not res.face_landmarks:
        raise ValueError("kein Gesicht gefunden")
    h, w = bild.shape[:2]
    kandidaten = [np.array([[p.x * w, p.y * h] for p in f], np.float32) for f in res.face_landmarks]
    return max(kandidaten, key=lambda p: np.ptp(p[:, 0]) * np.ptp(p[:, 1]))


def ausrichten(bild, p):
    """Aehnlichkeitstransformation: Augenmitten auf feste Positionen."""
    l = p[[33, 133, 159, 145]].mean(0)       # Auge links im Bild
    r = p[[362, 263, 386, 374]].mean(0)      # Auge rechts im Bild
    src_v, dst_v = r - l, np.subtract(AUGE_R, AUGE_L)
    s = np.linalg.norm(dst_v) / np.linalg.norm(src_v)
    a = np.arctan2(dst_v[1], dst_v[0]) - np.arctan2(src_v[1], src_v[0])
    c, si = s * np.cos(a), s * np.sin(a)
    M = np.array([[c, -si, 0], [si, c, 0]], np.float32)
    M[:, 2] = np.array(AUGE_L) - M[:, :2] @ l
    neu = cv2.warpAffine(bild, M, (B, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    return neu, p @ M[:, :2].T + M[:, 2]


def rand():
    xs, ys = [0, B / 2, B - 1], [0, H / 3, 2 * H / 3, H - 1]
    return np.array([(x, y) for x in xs for y in ys if x in (0, B - 1) or y in (0, H - 1)], np.float32)


def dreieck(src, dst, t_src, t_dst):
    r1 = cv2.boundingRect(np.float32([t_src])); r2 = cv2.boundingRect(np.float32([t_dst]))
    if r2[2] == 0 or r2[3] == 0:
        return
    t1 = np.float32([(x - r1[0], y - r1[1]) for x, y in t_src])
    t2 = np.float32([(x - r2[0], y - r2[1]) for x, y in t_dst])
    stueck = src[r1[1]:r1[1] + r1[3], r1[0]:r1[0] + r1[2]]
    if stueck.size == 0:
        return
    M = cv2.getAffineTransform(t1, t2)
    warp = cv2.warpAffine(stueck, M, (r2[2], r2[3]), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT_101)
    maske = np.zeros((r2[3], r2[2], 1), np.float32)
    cv2.fillConvexPoly(maske, np.int32(t2), (1.0,), cv2.LINE_AA)
    ziel = dst[r2[1]:r2[1] + r2[3], r2[0]:r2[0] + r2[2]]
    ziel[:] = ziel * (1 - maske) + warp * maske


def farbe_angleichen(quelle, vorbild, p):
    """Mittelwert/Streuung im Gesicht (LAB) von quelle an vorbild angleichen - weniger Flecken."""
    maske = np.zeros(quelle.shape[:2], np.uint8)
    cv2.fillConvexPoly(maske, cv2.convexHull(np.int32(p)), 255)
    q = cv2.cvtColor(quelle, cv2.COLOR_BGR2LAB).astype(np.float32)
    v = cv2.cvtColor(vorbild, cv2.COLOR_BGR2LAB).astype(np.float32)
    m = maske > 0
    for k in range(3):
        qm, qs = q[..., k][m].mean(), q[..., k][m].std() + 1e-6
        vm, vs = v[..., k][m].mean(), v[..., k][m].std() + 1e-6
        q[..., k] = (q[..., k] - qm) * (0.5 + 0.5 * vs / qs) + (qm + vm) / 2
    return cv2.cvtColor(np.clip(q, 0, 255).astype(np.uint8), cv2.COLOR_LAB2BGR)


def morph(pfad_a, pfad_b, ziel, anteil=0.5):
    a, b = cv2.imread(str(pfad_a)), cv2.imread(str(pfad_b))
    if a is None or b is None:
        raise ValueError("Bild nicht lesbar")
    a, pa = ausrichten(a, punkte(a))
    b, pb = ausrichten(b, punkte(b))
    a_f = farbe_angleichen(a, b, pa).astype(np.float32)
    b_f = farbe_angleichen(b, a, pb).astype(np.float32)
    pa, pb = np.vstack([pa, rand()]), np.vstack([pb, rand()])
    pm = (1 - anteil) * pa + anteil * pb
    tri = Delaunay(pm).simplices
    wa, wb = np.zeros_like(a_f), np.zeros_like(b_f)
    for t in tri:
        dreieck(a_f, wa, pa[t], pm[t])
        dreieck(b_f, wb, pb[t], pm[t])
    erg = (1 - anteil) * wa + anteil * wb
    # ovale Vignette um das Gesicht: Hintergrund und Haar-Geister ausblenden
    mitte = pm[:478].mean(0)
    breite, hoehe = np.ptp(pm[:478, 0]), np.ptp(pm[:478, 1])
    vign = np.zeros((H, B), np.float32)
    cv2.ellipse(vign, (int(mitte[0]), int(mitte[1] - 0.06 * hoehe)), (int(0.78 * breite), int(0.80 * hoehe)), 0, 0, 360, 1.0, -1)
    vign = cv2.GaussianBlur(vign, (0, 0), 45)[..., None]
    erg = erg * vign + np.array(HINTERGRUND, np.float32) * (1 - vign)
    Path(ziel).parent.mkdir(parents=True, exist_ok=True)
    cv2.imwrite(str(ziel), np.clip(erg, 0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 90])


def alle(paare_json):
    cfg = json.loads(Path(paare_json).read_text(encoding="utf-8"))
    quellen = json.loads((FM / "quellen" / "quellen.json").read_text(encoding="utf-8"))
    anteile = cfg.get("anteile", {})
    for satz, paare in cfg["saetze"].items():
        for i, (na, nb) in enumerate(paare, 1):
            ziel = FM / satz / f"{i:02d}.jpg"
            try:
                morph(FM / "quellen" / quellen[na]["datei"], FM / "quellen" / quellen[nb]["datei"], ziel,
                      anteile.get(f"{na} + {nb}", 0.5))
                print(satz, i, "ok", na, "+", nb)
            except Exception as e:
                print(satz, i, "FEHLER", na, "+", nb, "-", e)


if __name__ == "__main__":
    args = sys.argv[1:]
    if args and args[0] == "--paare":
        alle(args[1])
    elif len(args) >= 3:
        anteil = float(args[args.index("--anteil") + 1]) if "--anteil" in args else 0.5
        morph(args[0], args[1], args[2], anteil)
    else:
        print(__doc__)
