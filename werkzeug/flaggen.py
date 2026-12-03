"""Flaggen als SVG zeichnen (keine Bildrechte noetig, nur Geometrie).

Aufruf:  python werkzeug/flaggen.py      -> medien/flaggen/<code>.svg
Wappen und Schrift werden weggelassen; nur Flaggen, die ohne sie eindeutig sind
(Ausnahmen mit Hinweis in spiele/flaggen.js: Spanien ohne Wappen, Brasilien/Argentinien vereinfacht).
"""
import math
from pathlib import Path

ZIEL = Path(__file__).resolve().parent.parent / "medien" / "flaggen"
BREITE = 900


def svg(w, h, inhalt):
    return ('<svg xmlns="http://www.w3.org/2000/svg" width="%d" height="%d" viewBox="0 0 %s %s">%s</svg>'
            % (BREITE, round(BREITE * h / w), fmt(w), fmt(h), "".join(inhalt)))


def fmt(z):
    return ("%.4f" % z).rstrip("0").rstrip(".")


def rect(x, y, w, h, f):
    return '<rect x="%s" y="%s" width="%s" height="%s" fill="%s"/>' % (fmt(x), fmt(y), fmt(w), fmt(h), f)


def poly(pts, f, extra=""):
    return '<polygon points="%s" fill="%s"%s/>' % (" ".join(fmt(x) + "," + fmt(y) for x, y in pts), f, extra)


def kreis(x, y, r, f):
    return '<circle cx="%s" cy="%s" r="%s" fill="%s"/>' % (fmt(x), fmt(y), fmt(r), f)


def stern_pkt(cx, cy, r, n=5, innen=0.382, winkel=-90):
    pts = []
    for k in range(2 * n):
        rr = r if k % 2 == 0 else r * innen
        a = math.radians(winkel + k * 180 / n)
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    return pts


def stern(cx, cy, r, f, n=5, innen=0.382, winkel=-90, extra=""):
    return poly(stern_pkt(cx, cy, r, n, innen, winkel), f, extra)


def quer(farben, w, h, anteile=None):
    anteile = anteile or [1] * len(farben)
    s, y, out = sum(anteile), 0, []
    for f, a in zip(farben, anteile):
        out.append(rect(0, y, w, h * a / s + 0.001, f)); y += h * a / s
    return out


def laengs(farben, w, h, anteile=None):
    anteile = anteile or [1] * len(farben)
    s, x, out = sum(anteile), 0, []
    for f, a in zip(farben, anteile):
        out.append(rect(x, 0, w * a / s + 0.001, h, f)); x += w * a / s
    return out


def nordisch(w, h, grund, kreuz, xs, ys, rand=None):
    """Skandinavisches Kreuz. xs = (links, breite), ys = (oben, hoehe); rand = (farbe, dicke)."""
    out = [rect(0, 0, w, h, grund)]
    if rand:
        f, d = rand
        out += [rect(xs[0] - d, 0, xs[1] + 2 * d, h, f), rect(0, ys[0] - d, w, ys[1] + 2 * d, f)]
    out += [rect(xs[0], 0, xs[1], h, kreuz), rect(0, ys[0], w, ys[1], kreuz)]
    return out


def union_jack(x, y, w, h):
    """Union Jack in das Rechteck (x, y, w, h); intern 60x30."""
    sx, sy = w / 60, h / 30
    return ('<g transform="translate(%s %s) scale(%s %s)">' % (fmt(x), fmt(y), fmt(sx), fmt(sy)) +
            '<clipPath id="uj_s"><path d="M0,0 v30 h60 v-30 z"/></clipPath>'
            '<clipPath id="uj_t"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z"/></clipPath>'
            '<g clip-path="url(#uj_s)"><path d="M0,0 v30 h60 v-30 z" fill="#012169"/>'
            '<path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/>'
            '<path d="M0,0 L60,30 M60,0 L0,30" clip-path="url(#uj_t)" stroke="#C8102E" stroke-width="4"/>'
            '<path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/>'
            '<path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/></g></g>')


def halbmond(cx, cy, r1, dx, r2, farbe, grund):
    return kreis(cx, cy, r1, farbe) + kreis(cx + dx, cy, r2, grund)


F = {}

# --- einfache Streifen ---
F["de"] = svg(5, 3, quer(["#000", "#DD0000", "#FFCE00"], 5, 3))
F["fr"] = svg(3, 2, laengs(["#002654", "#fff", "#CE1126"], 3, 2))
F["it"] = svg(3, 2, laengs(["#009246", "#fff", "#CE2B37"], 3, 2))
F["es"] = svg(3, 2, quer(["#AA151B", "#F1BF00", "#AA151B"], 3, 2, [1, 2, 1]))
F["at"] = svg(3, 2, quer(["#C8102E", "#fff", "#C8102E"], 3, 2))
F["nl"] = svg(3, 2, quer(["#AE1C28", "#fff", "#21468B"], 3, 2))
F["pl"] = svg(8, 5, quer(["#fff", "#DC143C"], 8, 5))
F["ua"] = svg(3, 2, quer(["#0057B7", "#FFD700"], 3, 2))
F["ie"] = svg(2, 1, laengs(["#169B62", "#fff", "#FF883E"], 2, 1))
F["be"] = svg(15, 13, laengs(["#000", "#FDDA24", "#EF3340"], 15, 13))
F["ru"] = svg(3, 2, quer(["#fff", "#0039A6", "#D52B1E"], 3, 2))
F["hu"] = svg(2, 1, quer(["#CE2939", "#fff", "#477050"], 2, 1))
F["co"] = svg(3, 2, quer(["#FCD116", "#003893", "#CE1126"], 3, 2, [2, 1, 1]))
F["ng"] = svg(2, 1, laengs(["#008751", "#fff", "#008751"], 2, 1))
F["ro"] = svg(3, 2, laengs(["#002B7F", "#FCD116", "#CE1126"], 3, 2))
F["bg"] = svg(5, 3, quer(["#fff", "#00966E", "#D62612"], 5, 3))
F["id"] = svg(3, 2, quer(["#CE1126", "#fff"], 3, 2))
F["th"] = svg(3, 2, quer(["#A51931", "#F4F5F8", "#2D2A4A", "#F4F5F8", "#A51931"], 3, 2, [1, 1, 2, 1, 1]))
F["lu"] = svg(5, 3, quer(["#EA141D", "#fff", "#51ADDA"], 5, 3))
F["ee"] = svg(11, 7, quer(["#0072CE", "#000", "#fff"], 11, 7))
F["lt"] = svg(5, 3, quer(["#FDB913", "#006A44", "#C1272D"], 5, 3))
F["lv"] = svg(2, 1, quer(["#9E3039", "#fff", "#9E3039"], 2, 1, [2, 1, 2]))
F["ci"] = svg(3, 2, laengs(["#F77F00", "#fff", "#009E60"], 3, 2))
F["ml"] = svg(3, 2, laengs(["#14B53A", "#FCD116", "#CE1126"], 3, 2))

# --- Kreuze ---
F["se"] = svg(16, 10, nordisch(16, 10, "#006AA7", "#FECC02", (5, 2), (4, 2)))
F["dk"] = svg(37, 28, nordisch(37, 28, "#C8102E", "#fff", (12, 4), (12, 4)))
F["no"] = svg(22, 16, nordisch(22, 16, "#BA0C2F", "#00205B", (7, 2), (7, 2), ("#fff", 1)))
F["fi"] = svg(18, 11, nordisch(18, 11, "#fff", "#002F6C", (5, 3), (4, 3)))
F["is"] = svg(25, 18, nordisch(25, 18, "#02529C", "#DC1E35", (8, 2), (8, 2), ("#fff", 1)))
F["ch"] = svg(32, 32, [rect(0, 0, 32, 32, "#DA291C"), rect(13, 6, 6, 20, "#fff"), rect(6, 13, 20, 6, "#fff")])
F["gb"] = svg(2, 1, [union_jack(0, 0, 2, 1)])

# --- Griechenland ---
gr = quer(["#0D5EAF", "#fff"] * 4 + ["#0D5EAF"], 27, 18)
gr += [rect(0, 0, 10, 10, "#0D5EAF"), rect(4, 0, 2, 10, "#fff"), rect(0, 4, 10, 2, "#fff")]
F["gr"] = svg(27, 18, gr)

# --- Kreise ---
F["jp"] = svg(3, 2, [rect(0, 0, 3, 2, "#fff"), kreis(1.5, 1, 0.6, "#BC002D")])
F["bd"] = svg(10, 6, [rect(0, 0, 10, 6, "#006A4E"), kreis(4.5, 3, 2, "#F42A41")])
F["la"] = svg(3, 2, quer(["#CE1126", "#002868", "#CE1126"], 3, 2, [1, 2, 1]) + [kreis(1.5, 1, 0.4, "#fff")])

# --- USA ---
us = quer(["#B22234", "#fff"] * 6 + ["#B22234"], 1.9, 1)
cw, ch = 0.76, 7 / 13
us.append(rect(0, 0, cw, ch, "#3C3B6E"))
for zeile in range(9):
    y = (zeile + 1) * ch / 10
    xs = [(2 * k + 1) * cw / 12 for k in range(6)] if zeile % 2 == 0 else [(2 * k + 2) * cw / 12 for k in range(5)]
    us += [stern(x, y, 0.0308, "#fff") for x in xs]
F["us"] = svg(1.9, 1, us)

# --- EU ---
eu = [rect(0, 0, 3, 2, "#003399")]
for k in range(12):
    a = math.radians(-90 + k * 30)
    eu.append(stern(1.5 + 2 / 3 * math.cos(a), 1 + 2 / 3 * math.sin(a), 1 / 9, "#FFCC00"))
F["eu"] = svg(3, 2, eu)

# --- China ---
cn = [rect(0, 0, 30, 20, "#EE1C25"), stern(5, 5, 3, "#FFFF00")]
for x, y in [(10, 2), (12, 4), (12, 7), (10, 9)]:
    w = math.degrees(math.atan2(5 - y, 5 - x))
    cn.append(stern(x, y, 1, "#FFFF00", winkel=w))
F["cn"] = svg(30, 20, cn)

# --- Tuerkei (Masse in Flaggenhoehe G = 1) ---
F["tr"] = svg(1.5, 1, [rect(0, 0, 1.5, 1, "#E30A17"), halbmond(0.5, 0.5, 0.25, 0.0625, 0.2, "#fff", "#E30A17"),
                       stern(0.8958, 0.5, 0.125, "#fff", winkel=180)])

# --- Indien ---
ind = quer(["#FF671F", "#fff", "#046A38"], 3, 2)
r = 0.27
ind.append('<circle cx="1.5" cy="1" r="%s" fill="none" stroke="#06038D" stroke-width="0.03"/>' % fmt(r))
ind.append(kreis(1.5, 1, 0.045, "#06038D"))
for k in range(24):
    a = math.radians(k * 15)
    ind.append('<line x1="1.5" y1="1" x2="%s" y2="%s" stroke="#06038D" stroke-width="0.012"/>'
               % (fmt(1.5 + r * math.cos(a)), fmt(1 + r * math.sin(a))))
F["in"] = svg(3, 2, ind)

# --- Australien / Neuseeland ---
au = [rect(0, 0, 2, 1, "#012169"), union_jack(0, 0, 1, 0.5), stern(0.5, 0.75, 0.15, "#fff", n=7, innen=0.4375)]
for x, y, rr, n in [(1.5, 0.8333, 0.0714, 7), (1.5, 0.1667, 0.0714, 7), (1.2667, 0.4083, 0.0714, 7),
                    (1.7333, 0.3417, 0.0714, 7), (1.5847, 0.5458, 0.0417, 5)]:
    au.append(stern(x, y, rr, "#fff", n=n, innen=0.4375 if n == 7 else 0.382))
F["au"] = svg(2, 1, au)
nz = [rect(0, 0, 2, 1, "#012169"), union_jack(0, 0, 1, 0.5)]
for x, y, rr in [(1.5, 0.8, 0.0667), (1.5, 0.2, 0.06), (1.3, 0.45, 0.055), (1.73, 0.4, 0.05)]:
    nz.append(stern(x, y, rr, "#fff"))
    nz.append(stern(x, y, rr * 0.72, "#C8102E"))
F["nz"] = svg(2, 1, nz)

# --- Kanada (Ahornblatt, 2:1:2) ---
F["ca"] = svg(2, 1, [rect(0, 0, 2, 1, "#fff"), rect(0, 0, 0.5, 1, "#D52B1E"), rect(1.5, 0, 0.5, 1, "#D52B1E"),
    '<g transform="translate(1 0.5) scale(0.000205)"><path fill="#D52B1E" d="M-90 2030l45-863a95 95 0 0 0-111-98l-859 151 116-320a65 65 0 0 0-20-73l-941-762 212-99a65 65 0 0 0 34-79l-186-572 542 115a65 65 0 0 0 73-38l105-247 423 454a65 65 0 0 0 111-57l-204-1052 327 189a65 65 0 0 0 91-27l332-652 332 652a65 65 0 0 0 91 27l327-189-204 1052a65 65 0 0 0 111 57l423-454 105 247a65 65 0 0 0 73 38l542-115-186 572a65 65 0 0 0 34 79l212 99-941 762a65 65 0 0 0-20 73l116 320-859-151a95 95 0 0 0-111 98l45 863z" transform="translate(0 -250)"/></g>'])

# --- Brasilien (vereinfacht: ohne Sterne und Schriftband-Text) ---
F["br"] = svg(20, 14, [rect(0, 0, 20, 14, "#009C3B"), poly([(1.7, 7), (10, 1.7), (18.3, 7), (10, 12.3)], "#FFDF00"),
    '<clipPath id="br_k"><circle cx="10" cy="7" r="3.5"/></clipPath>', kreis(10, 7, 3.5, "#002776"),
    '<circle cx="8" cy="13.5" r="8.2" fill="none" stroke="#fff" stroke-width="0.5" clip-path="url(#br_k)"/>'])

# --- Argentinien (Sonne vereinfacht) ---
ar = quer(["#74ACDF", "#fff", "#74ACDF"], 14, 9)
for k in range(32):
    a = math.radians(k * 360 / 32)
    lang = 1.45 if k % 2 == 0 else 1.2
    b = math.radians(360 / 32 / 2.6)
    ar.append(poly([(7 + 0.6 * math.cos(a - b), 4.5 + 0.6 * math.sin(a - b)), (7 + lang * math.cos(a), 4.5 + lang * math.sin(a)),
                    (7 + 0.6 * math.cos(a + b), 4.5 + 0.6 * math.sin(a + b))], "#F6B40E"))
ar.append(kreis(7, 4.5, 0.68, "#F6B40E"))
F["ar"] = svg(14, 9, ar)

# --- Suedkorea ---
kr = [rect(0, 0, 3, 2, "#fff")]
wk = math.degrees(math.atan2(2, 3))
kr.append('<g transform="translate(1.5 1) rotate(%s)">' % fmt(wk) +
          '<path d="M-0.5,0 A0.5,0.5 0 0 1 0.5,0 Z" fill="#CD2E3A"/><path d="M-0.5,0 A0.5,0.5 0 0 0 0.5,0 Z" fill="#0047A0"/>'
          '<circle cx="-0.25" cy="0" r="0.25" fill="#CD2E3A"/><circle cx="0.25" cy="0" r="0.25" fill="#0047A0"/></g>')


def trigramm(winkel, muster):
    # muster: Liste von 3 Balken von innen nach aussen, True = durchgehend
    out = ['<g transform="translate(1.5 1) rotate(%s)">' % fmt(winkel)]
    d, gap, lang = 1 / 12, 1 / 24, 0.5
    for i, ganz in enumerate(muster):
        x = 0.75 + i * (d + gap)
        if ganz:
            out.append(rect(x, -lang / 2, d, lang, "#000"))
        else:
            out += [rect(x, -lang / 2, d, (lang - gap) / 2, "#000"), rect(x, gap / 2, d, (lang - gap) / 2, "#000")]
    out.append("</g>")
    return "".join(out)


kr += [trigramm(180 + wk, [True, True, True]), trigramm(-wk, [False, True, False]),
       trigramm(180 - wk, [True, False, True]), trigramm(wk, [False, False, False])]
F["kr"] = svg(3, 2, kr)

# --- Tschechien, Kuba, Jordanien, Chile, Panama ---
F["cz"] = svg(3, 2, quer(["#fff", "#D7141A"], 3, 2) + [poly([(0, 0), (1.5, 1), (0, 2)], "#11457E")])
cu = quer(["#002A8F", "#fff"] * 2 + ["#002A8F"], 2, 1)
cu += [poly([(0, 0), (math.sqrt(3) / 2, 0.5), (0, 1)], "#CF142B"), stern(math.sqrt(3) / 6, 0.5, 0.1, "#fff")]
F["cu"] = svg(2, 1, cu)
F["jo"] = svg(2, 1, quer(["#000", "#fff", "#007A3D"], 2, 1) + [poly([(0, 0), (1, 0.5), (0, 1)], "#CE1126"),
                                                              stern(0.33, 0.5, 0.075, "#fff", n=7, innen=0.5)])
F["cl"] = svg(3, 2, [rect(0, 0, 3, 1, "#fff"), rect(0, 1, 3, 1, "#D52B1E"), rect(0, 0, 1, 1, "#0039A6"), stern(0.5, 0.5, 0.25, "#fff")])
F["pa"] = svg(3, 2, [rect(0, 0, 3, 2, "#fff"), rect(1.5, 0, 1.5, 1, "#D21034"), rect(0, 1, 1.5, 1, "#005293"),
                     stern(0.75, 0.5, 0.2, "#005293"), stern(2.25, 1.5, 0.2, "#D21034")])

# --- Sterne mittig ---
F["vn"] = svg(3, 2, [rect(0, 0, 3, 2, "#DA251D"), stern(1.5, 1, 0.6, "#FFFF00")])
F["so"] = svg(3, 2, [rect(0, 0, 3, 2, "#4189DD"), stern(1.5, 1, 0.4, "#fff")])
F["gh"] = svg(3, 2, quer(["#CE1126", "#FCD116", "#006B3F"], 3, 2) + [stern(1.5, 1, 0.34, "#000")])
F["sn"] = svg(3, 2, laengs(["#00853F", "#FDEF42", "#E31B23"], 3, 2) + [stern(1.5, 1, 0.3, "#00853F")])
F["ma"] = svg(3, 2, [rect(0, 0, 3, 2, "#C1272D"),
                     '<polygon points="%s" fill="none" stroke="#006233" stroke-width="0.06" stroke-linejoin="miter"/>'
                     % " ".join(fmt(x) + "," + fmt(y) for x, y in [stern_pkt(1.5, 1.05, 0.48)[i] for i in (0, 4, 8, 2, 6)])])

# --- Halbmond ---
F["dz"] = svg(3, 2, laengs(["#006633", "#fff"], 3, 2) + [halbmond(1.5, 1, 0.5, 0.125, 0.4, "#D21034", "#fff"),
                                                         stern(1.78, 1, 0.25, "#D21034", winkel=180)])
F["tn"] = svg(3, 2, [rect(0, 0, 3, 2, "#E70013"), kreis(1.5, 1, 0.5, "#fff"), halbmond(1.5, 1, 0.375, 0.094, 0.3, "#E70013", "#fff"),
                     stern(1.6, 1, 0.225, "#E70013", winkel=180)])
pk = [rect(0, 0, 3, 2, "#01411C"), rect(0, 0, 0.75, 2, "#fff")]
pk.append('<g transform="translate(1.875 1) rotate(-45)">' + kreis(0, 0, 0.6, "#fff") + kreis(0.16, 0, 0.53, "#01411C") +
          stern(0.37, 0, 0.2, "#fff", winkel=0) + "</g>")
F["pk"] = svg(3, 2, pk)

# --- Israel ---
il = [rect(0, 0, 220, 160, "#fff"), rect(0, 15, 220, 25, "#0038B8"), rect(0, 120, 220, 25, "#0038B8")]
for w in (-90, 90):
    pts = [(110 + 31 * math.cos(math.radians(w + k * 120)), 80 + 31 * math.sin(math.radians(w + k * 120))) for k in range(3)]
    il.append('<polygon points="%s" fill="none" stroke="#0038B8" stroke-width="5.5"/>' % " ".join(fmt(x) + "," + fmt(y) for x, y in pts))
F["il"] = svg(220, 160, il)

# --- Jamaika ---
F["jm"] = svg(2, 1, [rect(0, 0, 2, 1, "#009B3A"), poly([(0, 0), (1, 0.5), (0, 1)], "#000"), poly([(2, 0), (1, 0.5), (2, 1)], "#000"),
                     '<path d="M0,0 L2,1 M2,0 L0,1" stroke="#FED100" stroke-width="0.15"/>'])

# --- Suedafrika ---
W, H, xj = 3, 2, 1.2
L = math.hypot(xj, H / 2); dx, dy = xj / L, (H / 2) / L
def za_dreieck(dl):
    return [(0, dl / dx), (0, H - dl / dx), ((dx * H / 2 - dl) / dy, H / 2)]
F["za"] = svg(3, 2, [rect(0, 0, 3, 1, "#E03C31"), rect(0, 1, 3, 1, "#001489"),
    '<path d="M0,0 L%s,1 L3,1 M0,2 L%s,1" fill="none" stroke="#fff" stroke-width="%s"/>' % (fmt(xj), fmt(xj), fmt(H / 3)),
    '<path d="M0,0 L%s,1 L3,1 M0,2 L%s,1" fill="none" stroke="#007749" stroke-width="%s"/>' % (fmt(xj), fmt(xj), fmt(H / 5)),
    poly(za_dreieck(H / 10), "#FFB81C"), poly(za_dreieck(H / 10 + H / 15), "#000")])

# --- Bosnien und Herzegowina ---
ba = [rect(0, 0, 2, 1, "#002395"), poly([(0.54, 0), (1.54, 0), (1.54, 1)], "#FECB00")]
for k in range(-1, 9):
    ba.append(stern(0.39 + k * 0.125, 0.0625 + k * 0.125, 0.06, "#fff"))
F["ba"] = svg(2, 1, ['<clipPath id="ba_c"><rect width="2" height="1"/></clipPath><g clip-path="url(#ba_c)">'] + ba + ["</g>"])

# --- Vereinigte Arabische Emirate ---
F["ae"] = svg(2, 1, quer(["#00732F", "#fff", "#000"], 2, 1) + [rect(0, 0, 0.5, 1, "#FF0000")])


if __name__ == "__main__":
    ZIEL.mkdir(parents=True, exist_ok=True)
    for code, inhalt in F.items():
        (ZIEL / (code + ".svg")).write_text(inhalt, encoding="utf-8")
    print(len(F), "Flaggen ->", ZIEL)
