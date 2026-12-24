/* =========================================================
   Spielstunde - Stirnraten: Inhalt der beiden QR-Codes
   Start:    stirn.html#CODE.STUFE.KATEGORIE.ZEIT.RUNDEN.Team~Team~…
             (Stufe und Kategorie als Nummer; Kategorien deshalb nur hinten anhaengen)
   Ergebnis: STIRN.CODE.TEAM.PUNKTE.PRUEFZAHL
   CODE gehoert zu genau einem Spiel, damit nichts doppelt zaehlt.
   ========================================================= */
(function () {
  "use strict";
  var S = window.SPIELSTUNDE, ONLINE = "https://timkucz-cmyk.github.io/Spielstunde/";

  function pruef(t) { for (var i = 0, s = 7; i < t.length; i++) s = (s * 31 + t.charCodeAt(i)) % 9973; return s; }
  function basis() { return /^https?:$/.test(location.protocol) ? location.origin + location.pathname.replace(/[^\/]*$/, "") : ONLINE; }

  function link(p) {
    var kopf = basis() + "stirn.html#" + [p.code, S.STUFEN.map(function (s) { return s.id; }).indexOf(p.stufe), p.kat, p.zeit, p.runden].join(".") + ".";
    // Namen kuerzen, bis alles in den Code passt; notfalls nur "Team 1" ...
    for (var n = 14; n > 0; n--) {
      var t = kopf + p.teams.map(function (x) { return encodeURIComponent(x.replace(/[.~%]/g, " ").slice(0, n)).replace(/'/g, "%27"); }).join("~");
      if (t.length <= 210) return t;
    }
    return kopf + p.teams.map(function () { return ""; }).join("~");
  }
  function linkLesen(hash) {
    var a = String(hash || "").replace(/^#/, "").split("."), st = S.STUFEN[+a[1]], kats = S.spiele.stirnraten.kategorien;
    if (a.length !== 6 || !/^[a-z0-9]{5}$/.test(a[0]) || !st || !kats[+a[2]] || !kats[+a[2]][st.id] || !(+a[3] > 0) || !(+a[4] > 0)) return null;
    try {
      return { code: a[0], stufe: st.id, kat: +a[2], zeit: +a[3], runden: +a[4],
        teams: a[5].split("~").map(function (x, i) { return decodeURIComponent(x) || "Team " + (i + 1); }) };
    } catch (e) { return null; }
  }
  function ergebnis(code, team, n) { var t = ["STIRN", code, team, n].join("."); return t + "." + pruef(t); }
  function ergebnisLesen(text) {
    var m = /^(STIRN\.([a-z0-9]{5})\.(\d+)\.(\d+))\.(\d+)$/.exec(String(text));
    return m && +m[5] === pruef(m[1]) ? { code: m[2], team: +m[3], n: +m[4] } : null;
  }
  function neuerCode() {
    for (var c = "", z = "abcdefghjkmnpqrstuvwxyz23456789"; c.length < 5;) c += z.charAt(Math.floor(Math.random() * z.length));
    return c;
  }
  S.stirn = { link: link, linkLesen: linkLesen, ergebnis: ergebnis, ergebnisLesen: ergebnisLesen, neuerCode: neuerCode };
})();
