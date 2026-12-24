/* =========================================================
   Spielstunde - QR-Codes erzeugen und lesen, Kamera
   Encoder und Leser stammen unveraendert aus der Spielesammlung
   (Abschnitte "LIVE-QUIZ: QR-Code" und "QR-Leser"): Stufe M,
   Versionen 1 bis 10, hoechstens 213 Bytes. Fehler dort beheben
   und hierher uebernehmen.
   ========================================================= */
(function () {
"use strict";

var QR_ECC_M    = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26];
var QR_BLOECKE_M = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5];

function qrRohModule(ver){
  var r = (16 * ver + 128) * ver + 64;
  if(ver >= 2){
    var na = Math.floor(ver / 7) + 2;
    r -= (25 * na - 10) * na - 55;
    if(ver >= 7) r -= 36;
  }
  return r;
}

function qrDatenBytes(ver){
  return Math.floor(qrRohModule(ver) / 8) - QR_ECC_M[ver] * QR_BLOECKE_M[ver];
}

function qrMal(x, y){
  var z = 0;
  for(var i = 7; i >= 0; i--){
    z = (z << 1) ^ ((z >>> 7) * 0x11D);
    z ^= ((y >>> i) & 1) * x;
  }
  return z;
}

function qrTeiler(grad){
  var r = [], i, j, wurzel = 1;
  for(i = 0; i < grad - 1; i++) r.push(0);
  r.push(1);
  for(i = 0; i < grad; i++){
    for(j = 0; j < r.length; j++){
      r[j] = qrMal(r[j], wurzel);
      if(j + 1 < r.length) r[j] ^= r[j + 1];
    }
    wurzel = qrMal(wurzel, 2);
  }
  return r;
}

function qrRest(daten, teiler){
  var r = [], i, j;
  for(i = 0; i < teiler.length; i++) r.push(0);
  for(i = 0; i < daten.length; i++){
    var faktor = daten[i] ^ r.shift();
    r.push(0);
    for(j = 0; j < teiler.length; j++) r[j] ^= qrMal(teiler[j], faktor);
  }
  return r;
}

function qrUtf8(s){
  var b = [], i, c;
  for(i = 0; i < s.length; i++){
    c = s.charCodeAt(i);
    if(c < 0x80) b.push(c);
    else if(c < 0x800) b.push(0xC0 | (c >> 6), 0x80 | (c & 63));
    else b.push(0xE0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
  }
  return b;
}

/* Raster mit allen Funktionsmustern (Finder, Taktlinien, Ausrichtung,
   Format mit Maske 0, Version). fkt markiert, was keine Daten traegt;
   das braucht auch der Leser. */
function qrGeruest(ver){
  var i, j, x, y;
  var n = ver * 4 + 17, mod = [], fkt = [];
  for(y = 0; y < n; y++){
    mod.push([]); fkt.push([]);
    for(x = 0; x < n; x++){ mod[y].push(false); fkt[y].push(false); }
  }
  function setze(px, py, dunkel){ mod[py][px] = dunkel; fkt[py][px] = true; }

  for(i = 0; i < n; i++){ setze(6, i, i % 2 === 0); setze(i, 6, i % 2 === 0); }

  function finder(cx, cy){
    for(var dy = -4; dy <= 4; dy++) for(var dx = -4; dx <= 4; dx++){
      var d = Math.max(Math.abs(dx), Math.abs(dy)), px = cx + dx, py = cy + dy;
      if(px >= 0 && px < n && py >= 0 && py < n) setze(px, py, d !== 2 && d !== 4);
    }
  }
  finder(3, 3); finder(n - 4, 3); finder(3, n - 4);

  var pos = [];
  if(ver > 1){
    var na = Math.floor(ver / 7) + 2;
    var schritt = Math.ceil((ver * 4 + 4) / (na * 2 - 2)) * 2;
    pos = [6];
    for(var p = n - 7; pos.length < na; p -= schritt) pos.splice(1, 0, p);
  }
  for(i = 0; i < pos.length; i++) for(j = 0; j < pos.length; j++){
    if((i === 0 && j === 0) || (i === 0 && j === pos.length - 1) || (i === pos.length - 1 && j === 0)) continue;
    for(var ay = -2; ay <= 2; ay++) for(var ax = -2; ax <= 2; ax++){
      setze(pos[i] + ax, pos[j] + ay, Math.max(Math.abs(ax), Math.abs(ay)) !== 1);
    }
  }

  function formatBits(maske){
    var d = (0 << 3) | maske, r = d;   /* Stufe M hat die Kennung 00 */
    for(var q = 0; q < 10; q++) r = (r << 1) ^ ((r >>> 9) * 0x537);
    var b = ((d << 10) | r) ^ 0x5412;
    function bit(q){ return ((b >>> q) & 1) !== 0; }
    for(q = 0; q <= 5; q++) setze(8, q, bit(q));
    setze(8, 7, bit(6)); setze(8, 8, bit(7)); setze(7, 8, bit(8));
    for(q = 9; q < 15; q++) setze(14 - q, 8, bit(q));
    for(q = 0; q < 8; q++) setze(n - 1 - q, 8, bit(q));
    for(q = 8; q < 15; q++) setze(8, n - 15 + q, bit(q));
    setze(8, n - 8, true);
  }
  formatBits(0);

  if(ver >= 7){
    var vr = ver;
    for(i = 0; i < 12; i++) vr = (vr << 1) ^ ((vr >>> 11) * 0x1F25);
    var vb = (ver << 12) | vr;
    for(i = 0; i < 18; i++){
      var vbit = ((vb >>> i) & 1) !== 0, va = n - 11 + i % 3, vc = Math.floor(i / 3);
      setze(va, vc, vbit); setze(vc, va, vbit);
    }
  }
  return {n:n, mod:mod, fkt:fkt, formatBits:formatBits};
}

function qrMatrix(text){
  var bytes = qrUtf8(text), ver, i, j, x, y;
  for(ver = 1; ver <= 10; ver++){
    if(4 + (ver < 10 ? 8 : 16) + 8 * bytes.length <= qrDatenBytes(ver) * 8) break;
  }
  if(ver > 10) return null;

  /* Bitstrom: Modus, Laenge, Daten, Terminator, Fuellbytes */
  var bits = [];
  function schreibe(wert, n){ for(var k = n - 1; k >= 0; k--) bits.push((wert >>> k) & 1); }
  schreibe(4, 4);
  schreibe(bytes.length, ver < 10 ? 8 : 16);
  for(i = 0; i < bytes.length; i++) schreibe(bytes[i], 8);
  var kap = qrDatenBytes(ver) * 8;
  schreibe(0, Math.min(4, kap - bits.length));
  while(bits.length % 8) bits.push(0);
  for(var pad = 0xEC; bits.length < kap; pad ^= 0xEC ^ 0x11) schreibe(pad, 8);
  var daten = [];
  for(i = 0; i < bits.length; i += 8){
    var w = 0;
    for(j = 0; j < 8; j++) w = (w << 1) | bits[i + j];
    daten.push(w);
  }

  /* Bloecke mit Fehlerkorrektur, dann spaltenweise verschraenkt */
  var nb = QR_BLOECKE_M[ver], eccLen = QR_ECC_M[ver];
  var roh = Math.floor(qrRohModule(ver) / 8);
  var kurz = nb - roh % nb, kurzLen = Math.floor(roh / nb);
  var teiler = qrTeiler(eccLen), bloecke = [], k = 0;
  for(i = 0; i < nb; i++){
    var dat = daten.slice(k, k + kurzLen - eccLen + (i < kurz ? 0 : 1));
    k += dat.length;
    var ecc = qrRest(dat, teiler);
    if(i < kurz) dat.push(0);
    bloecke.push(dat.concat(ecc));
  }
  var cw = [];
  for(i = 0; i < bloecke[0].length; i++){
    for(j = 0; j < bloecke.length; j++){
      if(i !== kurzLen - eccLen || j >= kurz) cw.push(bloecke[j][i]);
    }
  }

  /* Raster und Funktionsmuster */
  var g = qrGeruest(ver), n = g.n, mod = g.mod, fkt = g.fkt, formatBits = g.formatBits;

  /* Daten im Zickzack von rechts unten */
  var bi = 0;
  for(var rechts = n - 1; rechts >= 1; rechts -= 2){
    if(rechts === 6) rechts = 5;
    for(var v = 0; v < n; v++) for(j = 0; j < 2; j++){
      x = rechts - j;
      var hoch = ((rechts + 1) & 2) === 0;
      y = hoch ? n - 1 - v : v;
      if(!fkt[y][x] && bi < cw.length * 8){
        mod[y][x] = ((cw[bi >>> 3] >>> (7 - (bi & 7))) & 1) !== 0;
        bi++;
      }
    }
  }

  function maskiere(m){
    for(var my = 0; my < n; my++) for(var mx = 0; mx < n; mx++){
      if(fkt[my][mx]) continue;
      var t;
      switch(m){
        case 0: t = (mx + my) % 2 === 0; break;
        case 1: t = my % 2 === 0; break;
        case 2: t = mx % 3 === 0; break;
        case 3: t = (mx + my) % 3 === 0; break;
        case 4: t = (Math.floor(mx / 3) + Math.floor(my / 2)) % 2 === 0; break;
        case 5: t = mx * my % 2 + mx * my % 3 === 0; break;
        case 6: t = (mx * my % 2 + mx * my % 3) % 2 === 0; break;
        default: t = ((mx + my) % 2 + mx * my % 3) % 2 === 0;
      }
      if(t) mod[my][mx] = !mod[my][mx];
    }
  }

  function strafe(){
    var s = 0, a, b, lauf, dunkel = 0, zeile, spalte;
    for(a = 0; a < n; a++){
      zeile = ""; spalte = "";
      for(b = 0; b < n; b++){
        zeile += mod[a][b] ? "1" : "0";
        spalte += mod[b][a] ? "1" : "0";
        if(mod[a][b]) dunkel++;
      }
      var linien = [zeile, spalte];
      for(var l = 0; l < 2; l++){
        var t = linien[l];
        lauf = 1;
        for(b = 1; b <= n; b++){
          if(b < n && t.charAt(b) === t.charAt(b - 1)) lauf++;
          else { if(lauf >= 5) s += lauf - 2; lauf = 1; }
        }
        var gerahmt = "0000" + t + "0000", suche = 0, fund;
        while((fund = gerahmt.indexOf("1011101", suche)) >= 0){
          if(gerahmt.substr(fund - 4, 4) === "0000" || gerahmt.substr(fund + 7, 4) === "0000") s += 40;
          suche = fund + 1;
        }
      }
    }
    for(a = 0; a < n - 1; a++) for(b = 0; b < n - 1; b++){
      var c = mod[a][b];
      if(c === mod[a][b + 1] && c === mod[a + 1][b] && c === mod[a + 1][b + 1]) s += 3;
    }
    s += (Math.ceil(Math.abs(dunkel * 20 - n * n * 10) / (n * n)) - 1) * 10;
    return s;
  }

  var beste = 0, besteStrafe = 1e9;
  for(var m = 0; m < 8; m++){
    maskiere(m); formatBits(m);
    var st = strafe();
    if(st < besteStrafe){ besteStrafe = st; beste = m; }
    maskiere(m);
  }
  maskiere(beste); formatBits(beste);
  return mod;
}

/* Als SVG mit vier Modulen Ruhezone; die Farbe kommt von aussen. */
function qrSvg(text, label){
  var m = qrMatrix(text);
  if(!m) return "";
  var n = m.length, d = "", x, y;
  for(y = 0; y < n; y++) for(x = 0; x < n; x++){
    if(m[y][x]) d += "M" + (x + 4) + " " + (y + 4) + "h1v1h-1z";
  }
  return '<svg viewBox="0 0 ' + (n + 8) + ' ' + (n + 8) + '" xmlns="http://www.w3.org/2000/svg" ' +
    'shape-rendering="crispEdges" aria-label="' + (label || "QR-Code zum Mitspielen") + '">' +
    '<rect width="100%" height="100%" fill="#fff"/>' +
    '<path d="' + d + '" fill="#000"/></svg>';
}


/* -----------------------------------------------------------------------
   QR-Leser
   Gegenstueck zum Encoder oben, nur fuer die eigenen Codes: Stufe M,
   Versionen 1 bis 10, Byte-Modus. Liest ein Kamerabild und findet auch
   mehrere Codes darin.

   Ablauf
     Graustufen, dann Schwelle je 8x8-Block aus dem Mittel der Nachbar-
     bloecke (wie jsQR), damit ungleich helle Tablets gehen.
     Findermuster zeilenweise ueber das Verhaeltnis 1:1:3:1:1 suchen,
     senkrecht und waagerecht gegenpruefen.
     Je drei Finder mit rechtem Winkel sind ein Kandidat. Die Ecke
     gegenueber der laengsten Seite ist oben links.
     Bei Version 2+ das Ausrichtungsmuster unten rechts suchen, dann
     perspektivisch entzerren und die Modulmitten abtasten.
     Format lesen, Maske abziehen, Zickzack wie beim Schreiben,
     Bloecke entflechten, Reed-Solomon korrigieren, Bytes lesen.
   ----------------------------------------------------------------------- */

var QR_EXP = [], QR_LOG = [];
(function(){
  var x = 1, i;
  for(i = 0; i < 255; i++){ QR_EXP[i] = x; QR_LOG[x] = i; x = qrMal(x, 2); }
  for(i = 255; i < 512; i++) QR_EXP[i] = QR_EXP[i - 255];
})();

function qrGfMal(a, b){ return (a && b) ? QR_EXP[QR_LOG[a] + QR_LOG[b]] : 0; }
function qrGfDurch(a, b){ return a ? QR_EXP[(QR_LOG[a] + 255 - QR_LOG[b]) % 255] : 0; }
function qrGfPot(a, k){ return k === 0 ? 1 : (a ? QR_EXP[(QR_LOG[a] * k) % 255] : 0); }

function qrSyndrome(block, nsym){
  var S = [], j, i;
  for(j = 0; j < nsym; j++){
    var s = 0, a = QR_EXP[j];
    for(i = 0; i < block.length; i++) s = qrGfMal(s, a) ^ block[i];
    S.push(s);
  }
  return S;
}

/* Berlekamp-Massey fuer das Fehlerortpolynom, Chien-Suche fuer die
   Stellen, die Fehlerwerte dann aus dem kleinen Gleichungssystem der
   Syndrome. Aendert block an Ort und Stelle; false, wenn zu viele Fehler. */
function qrKorrigiere(block, nsym){
  var S = qrSyndrome(block, nsym), i, j, k;
  if(!S.some(function(s){ return s; })) return true;

  var C = [1], B = [1], L = 0, m = 1, b = 1;
  for(var r = 0; r < nsym; r++){
    var d = S[r];
    for(i = 1; i <= L; i++) d ^= qrGfMal(C[i] || 0, S[r - i]);
    if(d === 0){ m++; continue; }
    var T = C.slice(), f = qrGfDurch(d, b);
    for(i = 0; i < B.length; i++) C[i + m] = (C[i + m] || 0) ^ qrGfMal(f, B[i]);
    for(i = 0; i < C.length; i++) C[i] = C[i] || 0;
    if(2 * L <= r){ L = r + 1 - L; B = T; b = d; m = 1; }
    else m++;
  }
  if(2 * L > nsym) return false;

  var stellen = [], X = [], len = block.length;
  for(var p = 0; p < len; p++){
    var e = len - 1 - p, xinv = QR_EXP[(255 - e) % 255], v = 0, pw = 1;
    for(i = 0; i <= L; i++){ v ^= qrGfMal(C[i] || 0, pw); pw = qrGfMal(pw, xinv); }
    if(v === 0){ stellen.push(p); X.push(QR_EXP[e]); }
  }
  if(stellen.length !== L) return false;

  var M = [];
  for(j = 0; j < L; j++){
    var zeile = [];
    for(k = 0; k < L; k++) zeile.push(qrGfPot(X[k], j));
    zeile.push(S[j]);
    M.push(zeile);
  }
  for(var c = 0; c < L; c++){
    var piv = c;
    while(piv < L && !M[piv][c]) piv++;
    if(piv === L) return false;
    var tmp = M[c]; M[c] = M[piv]; M[piv] = tmp;
    var inv = qrGfDurch(1, M[c][c]);
    for(k = c; k <= L; k++) M[c][k] = qrGfMal(M[c][k], inv);
    for(j = 0; j < L; j++){
      if(j === c || !M[j][c]) continue;
      var fa = M[j][c];
      for(k = c; k <= L; k++) M[j][k] ^= qrGfMal(fa, M[c][k]);
    }
  }
  for(k = 0; k < L; k++) block[stellen[k]] ^= M[k][L];
  return !qrSyndrome(block, nsym).some(function(s){ return s; });
}

/* Aus dem abgetasteten Raster (bits[y][x], true = dunkel) den Text. */
function qrRasterLesen(bits, ver){
  var g = qrGeruest(ver), n = g.n, fkt = g.fkt, i, j, q, x, y;

  /* Formatinformation: beide Kopien lesen, naechstes gueltiges Wort */
  var f1 = 0, f2 = 0;
  function b(px, py){ return bits[py][px] ? 1 : 0; }
  for(q = 0; q <= 5; q++) f1 |= b(8, q) << q;
  f1 |= b(8, 7) << 6; f1 |= b(8, 8) << 7; f1 |= b(7, 8) << 8;
  for(q = 9; q < 15; q++) f1 |= b(14 - q, 8) << q;
  for(q = 0; q < 8; q++) f2 |= b(n - 1 - q, 8) << q;
  for(q = 8; q < 15; q++) f2 |= b(8, n - 15 + q) << q;
  function abstand(a, c){ var z = a ^ c, k = 0; while(z){ k += z & 1; z >>>= 1; } return k; }
  var beste = -1, besterAbstand = 99;
  for(var dw = 0; dw < 32; dw++){
    var rr = dw;
    for(q = 0; q < 10; q++) rr = (rr << 1) ^ ((rr >>> 9) * 0x537);
    var wort = ((dw << 10) | rr) ^ 0x5412;
    var ab = Math.min(abstand(wort, f1), abstand(wort, f2));
    if(ab < besterAbstand){ besterAbstand = ab; beste = dw; }
  }
  if(besterAbstand > 3 || (beste >> 3) !== 0) return null;
  var maske = beste & 7;

  function maskiert(mx, my){
    switch(maske){
      case 0: return (mx + my) % 2 === 0;
      case 1: return my % 2 === 0;
      case 2: return mx % 3 === 0;
      case 3: return (mx + my) % 3 === 0;
      case 4: return (Math.floor(mx / 3) + Math.floor(my / 2)) % 2 === 0;
      case 5: return mx * my % 2 + mx * my % 3 === 0;
      case 6: return (mx * my % 2 + mx * my % 3) % 2 === 0;
      default: return ((mx + my) % 2 + mx * my % 3) % 2 === 0;
    }
  }

  var roh = Math.floor(qrRohModule(ver) / 8), cw = [], akt = 0, zahl = 0;
  for(var rechts = n - 1; rechts >= 1; rechts -= 2){
    if(rechts === 6) rechts = 5;
    for(var v = 0; v < n; v++) for(j = 0; j < 2; j++){
      x = rechts - j;
      y = ((rechts + 1) & 2) === 0 ? n - 1 - v : v;
      if(fkt[y][x] || cw.length >= roh) continue;
      akt = (akt << 1) | ((bits[y][x] !== maskiert(x, y)) ? 1 : 0);
      if(++zahl === 8){ cw.push(akt); akt = 0; zahl = 0; }
    }
  }
  if(cw.length < roh) return null;

  /* Entflechten wie beim Schreiben, kurze Bloecke haben eine Luecke */
  var nb = QR_BLOECKE_M[ver], eccLen = QR_ECC_M[ver];
  var kurz = nb - roh % nb, kurzLen = Math.floor(roh / nb), bloecke = [], k = 0;
  for(j = 0; j < nb; j++) bloecke.push([]);
  for(i = 0; i <= kurzLen; i++){
    for(j = 0; j < nb; j++){
      if(i !== kurzLen - eccLen || j >= kurz) bloecke[j][i] = cw[k++];
    }
  }
  var daten = [];
  for(j = 0; j < nb; j++){
    var bl = bloecke[j];
    if(j < kurz) bl.splice(kurzLen - eccLen, 1);
    bl = bl.slice(0, j < kurz ? kurzLen : kurzLen + 1);
    if(!qrKorrigiere(bl, eccLen)) return null;
    daten = daten.concat(bl.slice(0, bl.length - eccLen));
  }

  var pos = 0;
  function lies(nb2){
    var w = 0;
    for(var t = 0; t < nb2; t++){
      var by = daten[pos >>> 3];
      if(by === undefined) return -1;
      w = (w << 1) | ((by >>> (7 - (pos & 7))) & 1);
      pos++;
    }
    return w;
  }
  if(lies(4) !== 4) return null;
  var laenge = lies(ver < 10 ? 8 : 16), bytes = [];
  if(laenge < 0) return null;
  for(i = 0; i < laenge; i++){
    var by2 = lies(8);
    if(by2 < 0) return null;
    bytes.push(by2);
  }
  try{ return new TextDecoder("utf-8", {fatal:true}).decode(new Uint8Array(bytes)); }
  catch(err){ return null; }
}

/* Schwelle je 8x8-Block wie jsQR: kontrastarme Bloecke gelten als hell,
   ausser die Nachbarn sagen etwas anderes (Inneres der Finder). */
function qrBinaer(grau, w, h){
  var B = 8, bw = Math.ceil(w / B), bh = Math.ceil(h / B), mittel = new Float32Array(bw * bh);
  var bx, by, x, y;
  for(by = 0; by < bh; by++) for(bx = 0; bx < bw; bx++){
    var summe = 0, min = 255, max = 0, anz = 0;
    for(y = by * B; y < Math.min(h, by * B + B); y++) for(x = bx * B; x < Math.min(w, bx * B + B); x++){
      var g = grau[y * w + x];
      summe += g; anz++;
      if(g < min) min = g;
      if(g > max) max = g;
    }
    var avg = summe / anz;
    if(max - min <= 24){
      avg = min / 2;
      if(by > 0 && bx > 0){
        var nachbar = (mittel[(by - 1) * bw + bx] + 2 * mittel[by * bw + bx - 1] + mittel[(by - 1) * bw + bx - 1]) / 4;
        if(min < nachbar) avg = nachbar;
      }
    }
    mittel[by * bw + bx] = avg;
  }
  var bin = new Uint8Array(w * h);
  for(by = 0; by < bh; by++) for(bx = 0; bx < bw; bx++){
    var s2 = 0, n2 = 0;
    for(var dy = -2; dy <= 2; dy++) for(var dx = -2; dx <= 2; dx++){
      var cx = Math.min(bw - 1, Math.max(0, bx + dx)), cy = Math.min(bh - 1, Math.max(0, by + dy));
      s2 += mittel[cy * bw + cx]; n2++;
    }
    var schwelle = s2 / n2;
    for(y = by * B; y < Math.min(h, by * B + B); y++) for(x = bx * B; x < Math.min(w, bx * B + B); x++){
      bin[y * w + x] = grau[y * w + x] <= schwelle ? 1 : 0;
    }
  }
  return bin;
}

/* Zweiter Durchgang: Mittel ueber ein grosses Fenster (Summentabelle).
   Faengt grosse Module ab, bei denen die Blockschwelle im schwarzen Kern
   der Finder einreisst. */
function qrBinaerMittel(grau, w, h){
  var S = new Float64Array((w + 1) * (h + 1)), x, y;
  for(y = 0; y < h; y++){
    var zeile = 0;
    for(x = 0; x < w; x++){
      zeile += grau[y * w + x];
      S[(y + 1) * (w + 1) + x + 1] = S[y * (w + 1) + x + 1] + zeile;
    }
  }
  var r = Math.max(15, Math.round(Math.min(w, h) / 10)), bin = new Uint8Array(w * h);
  for(y = 0; y < h; y++){
    var y0 = Math.max(0, y - r), y1 = Math.min(h, y + r + 1);
    for(x = 0; x < w; x++){
      var x0 = Math.max(0, x - r), x1 = Math.min(w, x + r + 1);
      var summe = S[y1 * (w + 1) + x1] - S[y0 * (w + 1) + x1] - S[y1 * (w + 1) + x0] + S[y0 * (w + 1) + x0];
      bin[y * w + x] = grau[y * w + x] * 100 * (y1 - y0) * (x1 - x0) < summe * 88 ? 1 : 0;
    }
  }
  return bin;
}

function qrMuster(c){
  var summe = c[0] + c[1] + c[2] + c[3] + c[4];
  if(summe < 7 || !c[0] || !c[1] || !c[2] || !c[3] || !c[4]) return false;
  var ms = summe / 7, t = ms / 2;
  return Math.abs(ms - c[0]) < t && Math.abs(ms - c[1]) < t && Math.abs(3 * ms - c[2]) < 3 * t &&
         Math.abs(ms - c[3]) < t && Math.abs(ms - c[4]) < t;
}

/* Von der Mitte aus in eine Richtung (dx, dy) die fuenf Laeufe zaehlen
   und die neue Mitte entlang dieser Linie liefern, sonst NaN. */
function qrGegenpruefen(bin, w, h, cx, cy, dx, dy, maxZahl, gesamt){
  var c = [0, 0, 0, 0, 0], x = cx, y = cy;
  function dunkel(px, py){ return bin[py * w + px] === 1; }
  function drin(px, py){ return px >= 0 && py >= 0 && px < w && py < h; }
  while(drin(x, y) && dunkel(x, y)){ c[2]++; x -= dx; y -= dy; }
  if(!drin(x, y)) return NaN;
  while(drin(x, y) && !dunkel(x, y) && c[1] <= maxZahl){ c[1]++; x -= dx; y -= dy; }
  if(!drin(x, y) || c[1] > maxZahl) return NaN;
  while(drin(x, y) && dunkel(x, y) && c[0] <= maxZahl){ c[0]++; x -= dx; y -= dy; }
  if(c[0] > maxZahl) return NaN;
  x = cx + dx; y = cy + dy;
  while(drin(x, y) && dunkel(x, y)){ c[2]++; x += dx; y += dy; }
  if(!drin(x, y)) return NaN;
  while(drin(x, y) && !dunkel(x, y) && c[3] <= maxZahl){ c[3]++; x += dx; y += dy; }
  if(!drin(x, y) || c[3] > maxZahl) return NaN;
  while(drin(x, y) && dunkel(x, y) && c[4] <= maxZahl){ c[4]++; x += dx; y += dy; }
  if(c[4] > maxZahl) return NaN;
  var summe = c[0] + c[1] + c[2] + c[3] + c[4];
  if(5 * Math.abs(summe - gesamt) >= 2 * gesamt || !qrMuster(c)) return NaN;
  var ende = dx ? x : y;
  return {mitte:ende - (dx || dy) * (c[4] + c[3] + c[2] / 2), ms:summe / 7};
}

function qrFinderSuchen(bin, w, h){
  var liste = [];
  function pruefen(c, y, xEnde){
    var gesamt = c[0] + c[1] + c[2] + c[3] + c[4];
    var cx = Math.round(xEnde - c[4] - c[3] - c[2] / 2);
    var sv = qrGegenpruefen(bin, w, h, cx, y, 0, 1, c[2] * 2, gesamt);
    if(!sv || isNaN(sv.mitte)) return false;
    var cy = Math.round(sv.mitte);
    var sh = qrGegenpruefen(bin, w, h, cx, cy, 1, 0, c[2] * 2, gesamt);
    if(!sh || isNaN(sh.mitte)) return false;
    var mx = sh.mitte, my = sv.mitte, ms = (sv.ms + sh.ms) / 2;
    for(var i = 0; i < liste.length; i++){
      var f = liste[i];
      if(Math.abs(f.x - mx) <= f.ms * 1.5 && Math.abs(f.y - my) <= f.ms * 1.5 && Math.abs(f.ms - ms) <= Math.max(1, f.ms * 0.4)){
        f.x = (f.x * f.n + mx) / (f.n + 1);
        f.y = (f.y * f.n + my) / (f.n + 1);
        f.ms = (f.ms * f.n + ms) / (f.n + 1);
        f.n++;
        return true;
      }
    }
    liste.push({x:mx, y:my, ms:ms, n:1});
    return true;
  }
  for(var y = 0; y < h; y++){
    var c = [0, 0, 0, 0, 0], st = 0;
    for(var x = 0; x <= w; x++){
      var d = x < w && bin[y * w + x] === 1;
      if(d){
        if(st & 1) st++;
        c[st]++;
      } else if(!(st & 1)){
        if(st === 4){
          if(qrMuster(c)) pruefen(c, y, x);
          c = [c[2], c[3], c[4], 1, 0]; st = 3;
        } else { st++; c[st]++; }
      } else c[st]++;
    }
  }
  return liste.filter(function(f){ return f.n >= 2; })
    .sort(function(a, b){ return b.n - a.n; }).slice(0, 24);
}

/* Homographie aus vier Punktpaaren (Modul -> Bild), Gauss mit Pivot. */
function qrHomographie(von, nach){
  var A = [], i, j, k;
  for(i = 0; i < 4; i++){
    var u = von[i][0], v = von[i][1], x = nach[i][0], y = nach[i][1];
    A.push([u, v, 1, 0, 0, 0, -u * x, -v * x, x]);
    A.push([0, 0, 0, u, v, 1, -u * y, -v * y, y]);
  }
  for(i = 0; i < 8; i++){
    var p = i;
    for(j = i + 1; j < 8; j++) if(Math.abs(A[j][i]) > Math.abs(A[p][i])) p = j;
    if(Math.abs(A[p][i]) < 1e-9) return null;
    var t = A[i]; A[i] = A[p]; A[p] = t;
    for(j = 0; j < 8; j++){
      if(j === i) continue;
      var f = A[j][i] / A[i][i];
      for(k = i; k < 9; k++) A[j][k] -= f * A[i][k];
    }
  }
  var hh = [];
  for(i = 0; i < 8; i++) hh.push(A[i][8] / A[i][i]);
  return function(u, v){
    var z = hh[6] * u + hh[7] * v + 1;
    return [(hh[0] * u + hh[1] * v + hh[2]) / z, (hh[3] * u + hh[4] * v + hh[5]) / z];
  };
}

function qrAbtasten(bin, w, h, H, n){
  var bits = [];
  for(var y = 0; y < n; y++){
    var zeile = [];
    for(var x = 0; x < n; x++){
      var p = H(x + 0.5, y + 0.5), px = Math.round(p[0]), py = Math.round(p[1]);
      if(px < 0 || py < 0 || px >= w || py >= h) return null;
      zeile.push(bin[py * w + px] === 1);
    }
    bits.push(zeile);
  }
  return bits;
}

/* Ausrichtungsmuster unten rechts: um die Schaetzung herum die Stelle
   suchen, an der die 5x5-Schablone (dunkel, hell, dunkler Punkt) am
   besten passt. ux, uy sind die Modulvektoren im Bild. */
function qrAusrichtungSuchen(bin, w, h, ziel, ux, uy, ms){
  var r = Math.ceil(ms * 4), beste = null, bestePunkte = -1;
  for(var oy = -r; oy <= r; oy++) for(var ox = -r; ox <= r; ox++){
    var cx = ziel[0] + ox, cy = ziel[1] + oy, punkte = 0;
    for(var j = -2; j <= 2; j++) for(var i = -2; i <= 2; i++){
      var px = Math.round(cx + i * ux[0] + j * uy[0]), py = Math.round(cy + i * ux[1] + j * uy[1]);
      if(px < 0 || py < 0 || px >= w || py >= h) continue;
      var soll = Math.max(Math.abs(i), Math.abs(j)) !== 1;
      if((bin[py * w + px] === 1) === soll) punkte++;
    }
    if(punkte > bestePunkte || (punkte === bestePunkte && ox * ox + oy * oy < beste.d)){
      bestePunkte = punkte; beste = {x:cx, y:cy, d:ox * ox + oy * oy};
    }
  }
  return bestePunkte >= 23 ? [beste.x, beste.y] : null;
}

function qrDreieckLesen(bin, w, h, tl, tr, bl){
  var ms = (tl.ms + tr.ms + bl.ms) / 3;
  var l1 = Math.hypot(tr.x - tl.x, tr.y - tl.y), l2 = Math.hypot(bl.x - tl.x, bl.y - tl.y);
  var d0 = Math.round(((l1 + l2) / 2 / ms + 7 - 17) / 4) * 4 + 17;
  var versuche = [d0, d0 + 4, d0 - 4];
  for(var vi = 0; vi < versuche.length; vi++){
    var d = versuche[vi], ver = (d - 17) / 4;
    if(ver < 1 || ver > 10) continue;
    var br = [tr.x + bl.x - tl.x, tr.y + bl.y - tl.y];
    var von = [[3.5, 3.5], [d - 3.5, 3.5], [3.5, d - 3.5], [d - 3.5, d - 3.5]];
    var nach = [[tl.x, tl.y], [tr.x, tr.y], [bl.x, bl.y], br];
    var Haff = qrHomographie(von, nach);
    if(!Haff) continue;
    var kandidaten = [];
    if(ver >= 2){
      var ziel = Haff(d - 6.5, d - 6.5);
      var ux = [(tr.x - tl.x) / (d - 7), (tr.y - tl.y) / (d - 7)], uy = [(bl.x - tl.x) / (d - 7), (bl.y - tl.y) / (d - 7)];
      var al = qrAusrichtungSuchen(bin, w, h, ziel, ux, uy, ms);
      if(al){
        var Hal = qrHomographie([[3.5, 3.5], [d - 3.5, 3.5], [3.5, d - 3.5], [d - 6.5, d - 6.5]],
                                [[tl.x, tl.y], [tr.x, tr.y], [bl.x, bl.y], al]);
        if(Hal) kandidaten.push(Hal);
      }
    }
    kandidaten.push(Haff);
    for(var k = 0; k < kandidaten.length; k++){
      var bits = qrAbtasten(bin, w, h, kandidaten[k], d);
      if(!bits) continue;
      var text = qrRasterLesen(bits, ver);
      if(text !== null) return text;
    }
  }
  return null;
}

/* Alle Codes im Bild, mit zwei Schwellverfahren. rgba ist ImageData.data. */
function qrLesen(rgba, w, h){
  var grau = new Uint8Array(w * h), i;
  for(i = 0; i < w * h; i++) grau[i] = (rgba[4 * i] * 77 + rgba[4 * i + 1] * 150 + rgba[4 * i + 2] * 29) >> 8;
  var texte = [];
  [qrBinaer, qrBinaerMittel].forEach(function(verfahren){
    qrCodesImBild(verfahren(grau, w, h), w, h).forEach(function(t){
      if(texte.indexOf(t) < 0) texte.push(t);
    });
  });
  return texte;
}

function qrCodesImBild(bin, w, h){
  var f = qrFinderSuchen(bin, w, h), dreiecke = [], a, b, c, i;
  for(a = 0; a < f.length; a++) for(b = a + 1; b < f.length; b++) for(c = b + 1; c < f.length; c++){
    var P = [f[a], f[b], f[c]];
    var msMin = Math.min(P[0].ms, P[1].ms, P[2].ms), msMax = Math.max(P[0].ms, P[1].ms, P[2].ms);
    if(msMax > msMin * 1.6) continue;
    var d01 = Math.hypot(P[0].x - P[1].x, P[0].y - P[1].y);
    var d12 = Math.hypot(P[1].x - P[2].x, P[1].y - P[2].y);
    var d02 = Math.hypot(P[0].x - P[2].x, P[0].y - P[2].y);
    var ecke, p1, p2, hyp, s1, s2;
    if(d12 >= d01 && d12 >= d02){ ecke = P[0]; p1 = P[1]; p2 = P[2]; hyp = d12; s1 = d01; s2 = d02; }
    else if(d02 >= d01){ ecke = P[1]; p1 = P[0]; p2 = P[2]; hyp = d02; s1 = d01; s2 = d12; }
    else { ecke = P[2]; p1 = P[0]; p2 = P[1]; hyp = d01; s1 = d02; s2 = d12; }
    if(Math.max(s1, s2) > Math.min(s1, s2) * 1.5) continue;
    var winkel = Math.abs(hyp * hyp - s1 * s1 - s2 * s2) / (s1 * s1 + s2 * s2);
    if(winkel > 0.35) continue;
    var ms = (P[0].ms + P[1].ms + P[2].ms) / 3, module = (s1 + s2) / 2 / ms + 7;
    if(module < 15 || module > 62) continue;
    var kreuz = (p1.x - ecke.x) * (p2.y - ecke.y) - (p1.y - ecke.y) * (p2.x - ecke.x);
    dreiecke.push({tl:ecke, tr:kreuz > 0 ? p1 : p2, bl:kreuz > 0 ? p2 : p1,
                   guete:winkel + Math.abs(s1 - s2) / (s1 + s2)});
  }
  dreiecke.sort(function(x, y){ return x.guete - y.guete; });
  var texte = [], benutzt = [];
  for(i = 0; i < dreiecke.length && i < 60; i++){
    var t = dreiecke[i];
    if(benutzt.indexOf(t.tl) >= 0 || benutzt.indexOf(t.tr) >= 0 || benutzt.indexOf(t.bl) >= 0) continue;
    var text = qrDreieckLesen(bin, w, h, t.tl, t.tr, t.bl);
    if(text !== null){
      benutzt.push(t.tl, t.tr, t.bl);
      if(texte.indexOf(text) < 0) texte.push(text);
    }
  }
  return texte;
}


/* ---------- Kamera ----------
   kamera(video, nimm, status) startet sofort und liefert { stopp, wechseln }.
   nimm(text) kommt fuer jeden erkannten Code, auch mehrfach. */
function kamera(video, nimm, status){
  var strom = null, uhr = null, lauf = 0, hinten = true, detektor = null, leinwand = document.createElement("canvas");
  function aus(){
    lauf++; clearTimeout(uhr);
    if(strom) strom.getTracks().forEach(function(t){ t.stop(); });
    strom = null; video.srcObject = null;
  }
  function schritt(nr){
    if(nr !== lauf || !strom) return;
    function weiter(){ if(nr === lauf) uhr = setTimeout(function(){ schritt(nr); }, 90); }
    if(video.readyState < 2 || !video.videoWidth){ weiter(); return; }
    if(detektor){
      detektor.detect(video).then(function(c){ if(nr === lauf) c.forEach(function(x){ nimm(x.rawValue); }); }, function(){}).then(weiter);
      return;
    }
    var f = Math.min(1, 1600 / video.videoWidth), w = Math.round(video.videoWidth * f), h = Math.round(video.videoHeight * f);
    leinwand.width = w; leinwand.height = h;
    var c = leinwand.getContext("2d", {willReadFrequently:true});
    c.drawImage(video, 0, 0, w, h);
    try{ qrLesen(c.getImageData(0, 0, w, h).data, w, h).forEach(nimm); }catch(err){}
    weiter();
  }
  function an(){
    aus();
    var nr = lauf, md = navigator.mediaDevices;
    if(!md || !md.getUserMedia){ status("Hier gibt der Browser keine Kamera frei. Online öffnen oder die Punkte von Hand eintragen."); return; }
    status("Kamera wird gestartet …");
    md.getUserMedia({audio:false, video:{width:{ideal:1920}, height:{ideal:1080}, facingMode:{ideal:hinten ? "environment" : "user"}}}).then(function(s){
      if(nr !== lauf){ s.getTracks().forEach(function(t){ t.stop(); }); return; }
      strom = s; video.srcObject = s;
      video.play().catch(function(){});
      status("Code vor die Kamera halten.");
      var B = window.BarcodeDetector;
      (B ? B.getSupportedFormats().then(function(f){ detektor = f.indexOf("qr_code") >= 0 ? new B({formats:["qr_code"]}) : null; }, function(){}) : Promise.resolve())
        .then(function(){ schritt(nr); });
    }, function(err){
      if(nr !== lauf) return;
      status(err && err.name === "NotAllowedError" ? "Die Kamera ist nicht erlaubt. In den Browser-Einstellungen freigeben oder die Punkte von Hand eintragen."
        : "Keine freie Kamera gefunden. Punkte von Hand eintragen.");
    });
  }
  an();
  return { stopp:aus, wechseln:function(){ hinten = !hinten; an(); } };
}

window.SPIELSTUNDE.qr = { svg:qrSvg, matrix:qrMatrix, lesen:qrLesen, kamera:kamera };
})();
