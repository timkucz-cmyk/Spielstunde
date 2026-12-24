/* =========================================================
   Spielstunde - Stirnraten am Tablet der Gruppe (stirn.html)
   Team waehlen > Runden spielen > Code mit den Punkten zeigen.
   Braucht nach dem Laden kein Netz mehr.
   ========================================================= */
(function () {
  "use strict";
  var S = window.SPIELSTUNDE, h = S.h, box = S.el("stirn"), blitz = S.el("stirnBlitz");
  var KEY = "spielstunde_stirn_v1";
  var p = null, kat = null, karten = [];
  var st = null;      // gespeichert: { code, team, runden: [n], weg: [Kartennummern] }
  var phase = "", karte = -1, log = [], bis = 0, takt = null, sperre = 0, frei = false, wach = null, blitzUhr = null;

  function sichern() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* gesperrt */ } }
  function laden() {
    try {
      var x = JSON.parse(localStorage.getItem(KEY) || "null");
      return x && x.code === p.code && p.teams[x.team] != null && Array.isArray(x.runden) && Array.isArray(x.weg) ? x : null;
    } catch (e) { return null; }
  }
  function erraten() { return log.filter(function (x) { return x.ok; }).length; }
  function summe() { return st.runden.reduce(function (a, n) { return a + n; }, 0); }
  function knopf(text, cls, fn) { return h("button", { class: "btn btn-gross " + cls, text: text, onclick: fn }); }
  function zeichne(cls, kinder) {
    box.className = "stirn-" + cls; box.innerHTML = "";
    kinder.forEach(function (k) { if (k) box.appendChild(k); });
    box.scrollTop = 0;
  }
  function kopf(text) { return h("p", { class: "kicker", text: text }); }

  /* ---------- Team waehlen ---------- */
  function teamWahl() {
    phase = "team";
    zeichne("mitte", [kopf(kat.i + " " + kat.t), h("h1", { text: "Welches Team seid ihr?" }),
      h("div", { class: "stirn-teams" }, p.teams.map(function (t, i) {
        return h("button", { class: "team-btn", style: { "--team": S.teamFarbe(i, "stadion") }, text: t, onclick: function () {
          st = { code: p.code, team: i, runden: [], weg: [] }; sichern(); bereit();
        } });
      }))]);
  }

  /* ---------- Runde ---------- */
  function bereit() {
    stopp();
    if (st.runden.length >= p.runden) { fertig(); return; }
    phase = "bereit";
    zeichne("mitte", [kopf(p.teams[st.team] + " · Runde " + (st.runden.length + 1) + " von " + p.runden + " · " + S.fmt(p.zeit)),
      h("h1", { text: kat.i + " " + kat.t }),
      h("p", { class: "stirn-tipp", text: kat.tipp + "." }),
      h("p", { class: "stirn-regel", html: "Gerät an die Stirn, Bildschirm zu den anderen.<br><b>Nach unten kippen: erraten. Nach oben kippen: weiter.</b><br>Die anderen können auch die Knöpfe antippen." }),
      knopf("Start ▶", "btn-primaer", start),
      st.runden.length ? null : h("button", { class: "btn btn-leise", text: "Anderes Team", onclick: teamWahl })]);
  }
  /* Direkt im Tipp, sonst fragt iOS nicht nach dem Lagesensor. */
  function start() {
    var D = window.DeviceOrientationEvent;
    if (D && typeof D.requestPermission === "function") {
      try { D.requestPermission().then(zaehlen, zaehlen); return; } catch (e) { /* ohne Sensor weiter */ }
    }
    zaehlen();
  }
  function zaehlen() {
    if (phase !== "bereit") return;
    phase = "zaehlen"; bis = Date.now() + 5000;
    window.addEventListener("deviceorientation", lage);
    try {
      if (navigator.wakeLock) navigator.wakeLock.request("screen").then(function (w) {
        if (phase === "zaehlen" || phase === "spiel") wach = w; else w.release();
      }, function () {});
    } catch (e) { /* nicht noetig */ }
    zeichne("mitte", [h("p", { class: "stirn-regel", text: "Gerät an die Stirn" }), h("div", { class: "stirn-zahl", id: "stirnZahl", text: "5" })]);
    clearInterval(takt); takt = setInterval(tick, 200);
  }
  function tick() {
    var rest = Math.max(0, bis - Date.now());
    if (phase === "zaehlen") {
      if (rest) { S.el("stirnZahl").textContent = Math.ceil(rest / 1000); return; }
      phase = "spiel"; log = []; frei = false; sperre = 0; bis = Date.now() + p.zeit * 1000;
      naechste();
    } else if (phase === "spiel") {
      if (!rest) { ende(); return; }
      var u = S.el("stirnUhr"); u.textContent = S.fmt(rest / 1000); u.classList.toggle("knapp", rest <= 10000);
    }
  }
  function stopp() {
    clearInterval(takt); window.removeEventListener("deviceorientation", lage);
    if (wach) { try { wach.release(); } catch (e) { /* schon frei */ } wach = null; }
  }
  function naechste() {
    function offene() { return karten.map(function (x, i) { return i; }).filter(function (i) { return st.weg.indexOf(i) < 0; }); }
    var o = offene();
    if (!o.length) { st.weg = log.map(function (x) { return x.i; }); o = offene(); }
    if (!o.length) { karte = -1; ende(); return; }
    karte = o[Math.floor(Math.random() * o.length)];
    st.weg.push(karte);
    var wort = h("div", { class: "stirn-wort", id: "stirnWort", text: karten[karte] });
    zeichne("spiel", [
      h("div", { class: "stirn-oben" }, [h("span", { class: "stirn-uhr", id: "stirnUhr", text: S.fmt((bis - Date.now()) / 1000) }), h("span", { text: erraten() + " erraten" })]),
      h("div", { class: "stirn-feld" }, [wort]),
      h("div", { class: "stirn-knoepfe" }, [knopf("Weiter", "btn-leise", function () { werten(false); }), knopf("Erraten", "btn-ok", function () { werten(true); })])
    ]);
    passen();
  }
  function passen() {
    var w = S.el("stirnWort"), g; if (!w) return;
    var f = w.parentNode;
    for (g = 190; g > 24; g -= 4) { w.style.fontSize = g + "px"; if (w.scrollWidth <= f.clientWidth && w.offsetHeight <= f.clientHeight) break; }
  }
  function werten(ok) {
    if (phase !== "spiel" || Date.now() < sperre) return;
    log.push({ i: karte, ok: ok });
    sperre = Date.now() + 900; frei = false;
    blitz.hidden = false; blitz.className = "stirn-blitz " + (ok ? "ok" : "weiter"); blitz.textContent = ok ? "Erraten!" : "Weiter";
    clearTimeout(blitzUhr); blitzUhr = setTimeout(function () { blitz.hidden = true; }, 800);
    S.ton(ok ? 988 : 330, 0.18, "triangle");
    naechste();
  }
  /* cos(beta)*cos(gamma): 0 = Schirm aufrecht, 1 = zeigt zur Decke, -1 = zum Boden.
     Gilt hochkant wie quer. Nach jeder Wertung erst wieder aufrecht halten. */
  function lage(e) {
    if (phase !== "spiel" || e.beta == null || e.gamma == null) return;
    var v = Math.cos(e.beta * Math.PI / 180) * Math.cos(e.gamma * Math.PI / 180);
    if (Math.abs(v) < 0.4) frei = true;
    else if (frei && v < -0.7) werten(true);
    else if (frei && v > 0.7) werten(false);
  }
  function ende() {
    stopp(); S.gong();
    if (karte >= 0) log.push({ i: karte, ok: false });
    phase = "auswertung";
    st.runden.push(erraten()); sichern();
    auswertung();
  }
  function auswertung() {
    var letzte = st.runden.length >= p.runden;
    zeichne("ende", [h("h1", { text: erraten() + " erraten" }),
      h("p", { class: "notiz", text: "Zusammen: " + summe() + " · Falsch gezählt? Begriff antippen." }),
      h("div", { class: "stirn-liste" }, log.map(function (x) {
        return h("button", { class: x.ok ? "ok" : "", "aria-pressed": String(x.ok), onclick: function () {
          x.ok = !x.ok; st.runden[st.runden.length - 1] = erraten(); sichern();
          var y = box.scrollTop; auswertung(); box.scrollTop = y;
        } }, [h("span", { text: x.ok ? "✓" : "–" }), h("b", { text: karten[x.i] })]);
      })),
      knopf(letzte ? "Zum Punkte-Code ▶" : "Nächste Person ▶", "btn-primaer", bereit)]);
  }

  /* ---------- Punkte zeigen ---------- */
  function fertig() {
    phase = "fertig";
    zeichne("mitte", [kopf(p.teams[st.team] + " · " + kat.t), h("h1", { text: summe() + " erraten" }),
      h("div", { class: "stirn-qr", html: S.qr.svg(S.stirn.ergebnis(p.code, st.team, summe()), "QR-Code mit den Punkten") }),
      h("p", { class: "stirn-regel", text: "Zeigt diesen Code der Spielleitung." })]);
  }

  function los() {
    stopp(); blitz.hidden = true;
    p = S.stirn.linkLesen(location.hash);
    if (!p) { zeichne("mitte", [h("h1", { text: "Stirnraten" }), h("p", { class: "stirn-regel", text: "Scannt den QR-Code am Beamer." })]); return; }
    kat = S.spiele.stirnraten.kategorien[p.kat]; karten = kat[p.stufe];
    st = laden();
    if (st) bereit(); else teamWahl();
  }
  window.addEventListener("hashchange", los);
  window.addEventListener("resize", function () { if (phase === "spiel") passen(); });
  los();
})();
