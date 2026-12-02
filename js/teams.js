/* =========================================================
   Spielstunde - Teams auslosen
   Algorithmus aus dem Zufallsgenerator (Namenstrainer) uebernommen:
   gleich grosse Teams, kein Geschlecht allein in einem Team (so weit moeglich).
   Klassenordner "classes" wird nur im Browser gelesen, nichts wird hochgeladen.
   ========================================================= */
(function () {
  "use strict";
  var S = window.SPIELSTUNDE;

  function groessen(gesamt, anzahl) {
    anzahl = Math.max(1, Math.min(anzahl, gesamt || 1));
    var basis = Math.floor(gesamt / anzahl), rest = gesamt % anzahl, g = [];
    for (var i = 0; i < anzahl; i++) g.push(basis + (i < rest ? 1 : 0));
    return g;
  }

  function geschlecht(p) {
    var g = (p.geschlecht || "").toString().trim().toLowerCase();
    return (g && g !== "?") ? g : null;
  }

  function einfachVerteilen(personen, sizes) {
    var gem = S.mischen(personen), bins = sizes.map(function () { return []; }), bi = 0;
    gem.forEach(function (p) {
      var v = 0;
      while (bins[bi % sizes.length].length >= sizes[bi % sizes.length] && v < sizes.length) { bi++; v++; }
      bins[bi % sizes.length].push(p); bi++;
    });
    return bins;
  }

  /* Rueckgabe: {gruppen, einzeln (Anzahl allein vertretener Geschlechter), mitGeschlecht} */
  function auslosen(personen, anzahlTeams) {
    var sizes = groessen(personen.length, anzahlTeams);
    var n = sizes.length, bekannt = {}, andere = [];
    personen.forEach(function (p) {
      var g = geschlecht(p);
      if (g) (bekannt[g] = bekannt[g] || []).push(p); else andere.push(p);
    });
    var gs = Object.keys(bekannt), mitG = gs.length > 0;
    var versuche = mitG ? 200 : 1, best = null, bestScore = Infinity;

    for (var t = 0; t < versuche && bestScore > 0; t++) {
      var bins = sizes.map(function () { return []; }), frei = sizes.slice(), ok = true;
      S.mischen(gs).forEach(function (g) {
        if (!ok) return;
        var m = S.mischen(bekannt[g]), cB = m.length;
        var kand = S.mischen(frei.map(function (r, i) { return i; }).filter(function (i) { return frei[i] > 0; }));
        if (!kand.length) { ok = false; return; }
        var ziel = cB === 1 ? kand.slice(0, 1) : kand.slice(0, Math.max(1, Math.min(kand.length, Math.floor(cB / 2))));
        var per = Math.floor(cB / ziel.length), rest = cB % ziel.length;
        var alloc = ziel.map(function () { return per; });
        for (var i = 0; i < rest; i++) alloc[i % alloc.length]++;
        var idx = 0;
        ziel.forEach(function (b, gi) {
          var w = Math.min(alloc[gi], frei[b]);
          for (var c = 0; c < w; c++) { bins[b].push(m[idx]); idx++; }
          frei[b] -= w;
        });
        while (idx < m.length) {
          var fb = frei.map(function (r, i) { return i; }).filter(function (i) { return frei[i] > 0; });
          if (!fb.length) { ok = false; return; }
          var b2 = fb[Math.floor(Math.random() * fb.length)];
          bins[b2].push(m[idx]); frei[b2]--; idx++;
        }
      });
      if (!ok) continue;
      var rest2 = S.mischen(andere), bi = 0;
      for (var k = 0; k < rest2.length; k++) {
        var v = 0;
        while (frei[bi % n] <= 0 && v < n) { bi++; v++; }
        if (frei[bi % n] <= 0) { ok = false; break; }
        bins[bi % n].push(rest2[k]); frei[bi % n]--; bi++;
      }
      if (!ok) continue;
      var score = 0;
      bins.forEach(function (bin) {
        var z = {};
        bin.forEach(function (p) { var g = geschlecht(p); if (g) z[g] = (z[g] || 0) + 1; });
        Object.keys(z).forEach(function (g) { if (z[g] === 1) score++; });
      });
      if (score < bestScore) { bestScore = score; best = bins.map(function (b) { return b.slice(); }); }
    }
    return {
      gruppen: best || einfachVerteilen(personen, sizes),
      einzeln: best ? bestScore : null,
      mitGeschlecht: mitG
    };
  }

  /* ---------- Klassenordner einlesen (gleiches Layout wie Namenstrainer) ---------- */
  function ordnerLesen(dateien) {
    var proKlasse = {};
    Array.prototype.forEach.call(dateien, function (f) {
      var teile = (f.webkitRelativePath || "").split("/");
      if (teile.length === 3 && teile[2] === "students.json") proKlasse[teile[1]] = f;
    });
    var ids = Object.keys(proKlasse).sort();
    return Promise.all(ids.map(function (id) {
      return proKlasse[id].text().then(function (txt) {
        var liste = [];
        try { liste = JSON.parse(txt); } catch (e) { liste = []; }
        return {
          id: id,
          personen: liste.map(function (s, i) {
            return {
              id: id + "|" + i,
              label: (s.vorname || "?") + " " + (s.nachname ? s.nachname.charAt(0) + "." : ""),
              geschlecht: s.geschlecht || null,
              klasse: id
            };
          })
        };
      });
    }));
  }

  S.teams = { auslosen: auslosen, groessen: groessen, ordnerLesen: ordnerLesen };
})();
