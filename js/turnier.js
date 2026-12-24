/* =========================================================
   Spielstunde - Turnierablauf: Punkteleiste, Ablauf, Buehne, Siegerehrung
   ========================================================= */
(function () {
  "use strict";
  var S = window.SPIELSTUNDE, el = S.el, h = S.h;

  function z() { return S.zustand; }
  function lauf() { return z().lauf; }
  function sichern() { S.speichern(z()); }

  /* ---------- Start / Anzeigen ---------- */
  function neu() {
    var zz = z();
    zz.teams.forEach(function (t) { t.punkte = 0; });
    var status = {};
    zz.auswahl.forEach(function (id) { status[id] = "offen"; });
    zz.lauf = { aktuell: 0, status: status, verlauf: [], spiel: {}, gestartet: Date.now() };
    zz.phase = "turnier";
    zz.lauf.plaetzeStart = plaetze(); zz.lauf.plaetzeVorher = zz.lauf.plaetzeStart;
    sichern(); zeigen();
  }

  function zeigen() {
    el("startseite").hidden = true; el("turnier").hidden = false;
    document.body.classList.add("im-turnier");
    if (location.hash !== "#turnier") history.replaceState(null, "", "#turnier");
    ablaufAnzeigen();
    renderLeiste(); renderAblauf(); renderBuehne();
    window.scrollTo(0, 0);
  }

  /* ---------- Programm-Spalte ein-/ausklappen ---------- */
  function ablaufAnzeigen() { el("turnierRahmen").classList.toggle("zu", !!z().ablaufZu); }
  function ablaufUmschalten(zu) { z().ablaufZu = zu; sichern(); ablaufAnzeigen(); }

  /* ---------- Live-Zeile (Stadion): Spiel x/y, Fortschritt, Uhr ---------- */
  function uhrText() {
    var d = new Date(), seit = Math.max(0, Math.round((Date.now() - (lauf().gestartet || Date.now())) / 60000));
    return { zeit: ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2), seit: "seit " + seit + " min" };
  }
  function liveZeile() {
    var u = uhrText(), n = z().auswahl.length;
    return h("div", { class: "live-zeile" }, [
      h("span", { class: "live-plakette" }, [h("b", { text: "Live" }), h("span", { text: "Spiel " + (lauf().aktuell + 1) + " / " + n })]),
      h("span", { class: "live-fortschritt" }, z().auswahl.map(function (id, i) {
        var st = lauf().status[id];
        return h("i", { class: i === lauf().aktuell ? "jetzt" : st !== "offen" ? "fertig" : "" });
      })),
      h("span", { class: "live-uhr" }, [h("b", { text: u.zeit }), h("small", { text: u.seit })])
    ]);
  }
  setInterval(function () {
    if (!lauf() || el("turnier").hidden) return;
    var u = uhrText();
    document.querySelectorAll(".live-uhr").forEach(function (x) { x.firstChild.textContent = u.zeit; x.lastChild.textContent = u.seit; });
  }, 20000);

  /* ---------- Punkte ---------- */
  function punkte(ti, p, notiz) {
    var t = z().teams[ti]; if (!t || !p) return;
    t.punkte += p;
    lauf().verlauf.push({ team: ti, p: p, notiz: notiz || "", spiel: aktuelleId() });
    sichern(); renderLeiste(ti, p);
    if (p > 0) S.ding();
  }
  function rueckgaengig() {
    var v = lauf().verlauf.pop(); if (!v) return;
    z().teams[v.team].punkte -= v.p;
    sichern(); renderLeiste(v.team, -v.p);
    if (S.mechaniken && S.mechaniken._nachRueck) S.mechaniken._nachRueck(v);
  }

  function rang() {
    var t = z().teams.map(function (x, i) { return { i: i, p: x.punkte }; });
    t.sort(function (a, b) { return b.p - a.p; });
    return t;
  }

  // Platz je Team (gleiche Punkte = gleicher Platz)
  function plaetze() {
    var r = rang(), pl = {}, letzter = null, nr = 0;
    r.forEach(function (x, k) { if (x.p !== letzter) { nr = k + 1; letzter = x.p; } pl[x.i] = nr; });
    return pl;
  }

  function renderLeiste(geaendert, diff) {
    var box = el("punkteleiste"); box.innerHTML = "";
    var r = rang(), max = r.length ? r[0].p : 0;
    var pl = plaetze(), vorher = (lauf() && lauf().plaetzeVorher) || null;
    z().teams.forEach(function (t, i) {
      var fuehrt = t.punkte === max && max > 0;
      var tr = vorher && vorher[i] ? vorher[i] - pl[i] : 0;
      var chip = h("div", { class: "team-chip" + (fuehrt ? " fuehrt" : ""), style: { "--team": t.farbe } }, [
        h("span", { class: "chip-platz" }, [
          h("b", { text: pl[i] + "." }),
          h("i", { class: tr > 0 ? "hoch" : tr < 0 ? "runter" : "gleich", text: tr > 0 ? "▲" : tr < 0 ? "▼" : "–" })
        ]),
        h("span", { class: "chip-name", text: (fuehrt ? "👑 " : "") + t.name }),
        h("span", { class: "chip-punkte", text: String(t.punkte) }),
        h("span", { class: "chip-knoepfe" }, [
          h("button", { class: "mini", text: "−1", onclick: function () { punkte(i, -1, "Hand"); } }),
          h("button", { class: "mini", text: "+1", onclick: function () { punkte(i, 1, "Hand"); } }),
          h("button", { class: "mini", text: "+5", onclick: function () { punkte(i, 5, "Hand"); } })
        ])
      ]);
      if (geaendert === i && diff) {
        chip.classList.add(diff > 0 ? "plus" : "minus");
        chip.appendChild(h("span", { class: "chip-diff", text: (diff > 0 ? "+" : "") + diff }));
      }
      box.appendChild(chip);
    });
  }

  /* ---------- Ablauf ---------- */
  function aktuelleId() { return z().auswahl[lauf().aktuell]; }

  function renderAblauf() {
    var box = el("ablaufListe"); box.innerHTML = "";
    z().auswahl.forEach(function (id, i) {
      var def = S.spiele[id]; if (!def) return;
      var st = lauf().status[id] || "offen";
      box.appendChild(h("li", {
        class: "ablauf-punkt st-" + st + (i === lauf().aktuell ? " aktuell" : ""),
        onclick: function () { lauf().aktuell = i; sichern(); renderAblauf(); renderBuehne(); }
      }, [
        h("span", { class: "ablauf-icon", text: st === "gespielt" ? "✓" : st === "uebersprungen" ? "⤼" : String(i + 1) }),
        h("span", { text: def.titel })
      ]));
    });
  }

  function weiter(status) {
    var id = aktuelleId();
    lauf().status[id] = status;
    S.mechaniken.stopp();
    // Trend-Pfeile: Vergleich mit dem Stand zu Beginn des zuletzt beendeten Spiels
    lauf().plaetzeVorher = lauf().plaetzeStart || null;
    lauf().plaetzeStart = plaetze();
    var naechster = -1;
    for (var k = 1; k <= z().auswahl.length; k++) {
      var j = (lauf().aktuell + k) % z().auswahl.length;
      if (lauf().status[z().auswahl[j]] === "offen") { naechster = j; break; }
    }
    sichern();
    if (status === "gespielt") zeigeStand("Punktestand nach „" + S.spiele[id].titel + "“", id);
    if (naechster < 0) { renderAblauf(); renderBuehne(); return; }
    lauf().aktuell = naechster; sichern();
    renderAblauf(); renderBuehne();
  }

  /* ---------- Einstellungen je Spiel: Punkte anpassen, freie Vergabe ---------- */
  var STANDARD = { zettel: 2, buzzer: 3, stirn: 5, wahl: 2, auftrag: 2, duell: 3, schaetzen: 3, vergleich: 2 };
  var PUNKTE_TEXT = { zettel: "je richtige Antwort", buzzer: "richtig", stirn: "erraten", wahl: "Lüge gefunden",
    auftrag: "je Auftrag", duell: "Duellsieg", schaetzen: "am nächsten dran", vergleich: "richtig getippt" };

  // Einstellungen bleiben ueber "Nochmal spielen" hinweg erhalten
  function einst(id) { var l = lauf(); l.einst = l.einst || {}; return (l.einst[id] = l.einst[id] || {}); }
  function anzahlPlaetze() { return Math.min(6, Math.max(3, z().teams.length)); }

  // Einstellbare Punktwerte eines Spiels: [{k, t, v, std}]
  function punktFelder(def, w) {
    var m = def.mechanik, f = [];
    function feld(k, t, std, min) { f.push({ k: k, t: t, std: std, min: min || 0, v: w[k] != null ? w[k] : std }); }
    if (m === "buzzer" && def.punkteWahl) def.punkteWahl.forEach(function (x, k) { feld("wahl" + k, x.t, x.p); });
    else if (m === "begriffe" || m === "gruppenstirn") { feld("jeBegriffe", "Je Begriffe", def.jeBegriffe || 1, 1); feld("punkteJe", "→ Punkte", def.punkteJe == null ? 1 : def.punkteJe); }
    else if (m === "platzierung" || m === "buchstaben") {
      var r = def.punkteReihe || [5, 3, 1];
      for (var k = 0; k < Math.max(r.length, anzahlPlaetze()); k++) feld("platz" + k, (k + 1) + ". Platz", r[k] || 0);
    }
    else if (m === "zoom") (def.zoomPunkte || [5, 4, 3, 2, 1]).forEach(function (p, k) { feld("zoom" + k, "Zoomstufe " + (k + 1), p); });
    else if (STANDARD[m] != null) {
      feld("punkte", PUNKTE_TEXT[m], def.punkte || STANDARD[m]);
      if (m === "schaetzen") feld("punkteExakt", "genau getroffen", def.punkteExakt || def.punkte || STANDARD[m]);
    }
    return f;
  }
  function angepasst(f) { return f.some(function (x) { return x.v !== x.std; }); }

  // Spieldefinition mit den eingestellten Werten (Prototyp = Original)
  function mitEinst(def, w) {
    var f = punktFelder(def, w || {}), v = {};
    if (!angepasst(f)) return def;
    f.forEach(function (x) { v[x.k] = x.v; });
    var d = Object.create(def);
    if (def.mechanik === "buzzer" && def.punkteWahl) d.punkteWahl = def.punkteWahl.map(function (x, k) { return { t: x.t, p: v["wahl" + k] }; });
    if (v.punkte != null) { d.punkte = v.punkte; d.punkteFest = true; }
    if (v.punkteExakt != null) d.punkteExakt = v.punkteExakt;
    if (v.jeBegriffe != null) { d.jeBegriffe = v.jeBegriffe; d.punkteJe = v.punkteJe; }
    if (v.platz0 != null) d.punkteReihe = f.map(function (x) { return x.v; });
    if (v.zoom0 != null) d.zoomPunkte = f.map(function (x) { return x.v; });
    return d;
  }
  function kurzText(f) {
    return f.map(function (x) { return x.t + " " + (x.k === "jeBegriffe" ? x.v : "+" + x.v); }).join(" · ");
  }

  function einstLeiste(id, def, gz) {
    var e = einst(id), w = e.werte = e.werte || {}, f = punktFelder(def, w), frei = def.mechanik === "frei";
    var leiste = h("div", { class: "einst-leiste" }, [
      f.length ? h("button", { class: "chip" + (e.offen ? " aktiv" : ""), text: "⚙ Punkte anpassen",
        onclick: function () { e.offen = !e.offen; sichern(); renderBuehne(); } }) : null,
      !frei ? h("button", { class: "chip" + (e.frei ? " aktiv" : ""), text: e.frei ? "✍ Freie Punktevergabe: an" : "✍ Freie Punktevergabe",
        onclick: function () { e.frei = !e.frei; sichern(); renderBuehne(); } }) : null,
      f.length && angepasst(f) && !e.frei ? h("span", { class: "einst-info", text: "Punkte: " + kurzText(f) }) : null,
      e.frei ? h("span", { class: "einst-info", text: "Die Spielknöpfe vergeben keine Punkte." }) : null
    ]);
    var box = h("div", { class: "einst" }, [leiste]);
    if (e.offen && f.length) {
      box.appendChild(h("div", { class: "einst-felder" }, f.map(function (x) {
        function setze(n) { w[x.k] = Math.max(x.min, n); sichern(); renderBuehne(); }
        return h("div", { class: "einst-feld" + (x.v !== x.std ? " geaendert" : "") }, [
          h("span", { class: "einst-name", text: x.t }),
          h("button", { class: "mini gross", text: "−", onclick: function () { setze(x.v - 1); } }),
          h("b", { class: "einst-wert", text: String(x.v) }),
          h("button", { class: "mini gross", text: "+", onclick: function () { setze(x.v + 1); } })
        ]);
      }).concat([
        h("button", { class: "btn btn-leise", text: "Standard", disabled: !angepasst(f), onclick: function () { e.werte = {}; sichern(); renderBuehne(); } }),
        h("span", { class: "notiz", text: "Gilt ab jetzt, schon vergebene Punkte bleiben." })
      ])));
    }
    if (e.frei || frei) box.appendChild(freiVergabe());
    return box;
  }

  // Freie Punktevergabe: je Team feste Schritte und eine eigene Zahl
  function freiVergabe() {
    return h("div", { class: "frei-vergabe" }, z().teams.map(function (t, ti) {
      var eingabe = h("input", { type: "number", class: "frei-zahl", placeholder: "±" });
      function eigene() { var n = parseInt(eingabe.value, 10); if (n) { punkte(ti, n, "frei"); eingabe.value = ""; } }
      eingabe.addEventListener("keydown", function (ev) { if (ev.key === "Enter") eigene(); });
      return h("div", { class: "frei-zeile", style: { "--team": t.farbe } }, [
        h("span", { class: "frei-name", text: t.name }),
        h("span", { class: "frei-punkte", text: String(t.punkte) }),
        h("span", { class: "frei-knoepfe" }, [-1, 1, 2, 3, 5, 10].map(function (n) {
          return h("button", { class: "btn " + (n < 0 ? "btn-leise" : "btn-ok"), text: (n > 0 ? "+" : "−") + Math.abs(n),
            onclick: function () { punkte(ti, n, "frei"); renderFreiPunkte(); } });
        }).concat([eingabe, h("button", { class: "btn btn-leise", text: "OK", onclick: function () { eigene(); renderFreiPunkte(); } })]))
      ]);
    }));
  }
  function renderFreiPunkte() {
    document.querySelectorAll(".frei-zeile").forEach(function (zl, ti) {
      var t = z().teams[ti]; if (t) zl.querySelector(".frei-punkte").textContent = String(t.punkte);
    });
  }

  /* ---------- Nochmal spielen: Punkte bleiben, naechster Satz ---------- */
  function nochmal(id) {
    S.mechaniken.stopp();
    var l = lauf(), i = z().auswahl.indexOf(id); if (i < 0) return;
    l.runden = l.runden || {}; l.runden[id] = (l.runden[id] || 0) + 1;
    if (l.status[id] === "gespielt") { l.plaetzeVorher = l.plaetzeStart || null; l.plaetzeStart = plaetze(); }
    l.status[id] = "offen";
    l.spiel[id] = { gestartet: true };
    l.aktuell = i;
    el("standOverlay").hidden = true;
    sichern(); renderAblauf(); renderBuehne(); renderLeiste();
  }
  function runde(id) { return ((lauf().runden || {})[id] || 0); }

  /* ---------- Buehne ---------- */
  function renderBuehne() {
    S.mechaniken.stopp();
    var box = el("buehne"); box.innerHTML = "";
    var offen = z().auswahl.filter(function (id) { return lauf().status[id] === "offen"; });
    if (!offen.length) {
      box.appendChild(h("div", { class: "buehne-ende" }, [
        h("p", { class: "kicker", text: "Alle Spiele erledigt" }),
        h("h2", { text: "Zeit für die Siegerehrung!" }),
        h("button", { class: "btn btn-gross btn-primaer", text: "🏆 Siegerehrung", onclick: siegerehrung }),
        h("p", { class: "notiz", text: "Oder ein Spiel nochmal – die Punkte bleiben:" }),
        h("div", { class: "knopf-reihe mitte" }, z().auswahl.filter(function (id) { return S.spiele[id]; }).map(function (id) {
          return h("button", { class: "btn btn-leise", text: "↻ " + S.spiele[id].titel, onclick: function () { nochmal(id); } });
        }))
      ]));
      return;
    }
    var id = aktuelleId(), def = S.spiele[id];
    if (!def) { box.textContent = "Spiel „" + id + "“ fehlt."; return; }
    var rub = S.RUBRIKEN[def.rubrik] || { icon: "🎲", titel: "" };
    var rd = runde(id), satzNr = z().satz + rd;
    var sz = S.satzFuer(def, z().stufe, satzNr);
    var reserve = [];
    for (var k = 1; k < (sz.anzahl || 0); k++) reserve = reserve.concat(S.satzFuer(def, z().stufe, satzNr + k).eintraege || []);
    var gz = lauf().spiel[id] = lauf().spiel[id] || {};
    var st = lauf().status[id];

    var kopf = h("div", { class: "spiel-kopf rubrik-" + def.rubrik }, [
      h("div", { class: "spiel-kopf-text" }, [
        h("p", { class: "kicker", text: rub.icon + " " + rub.titel + " · Spiel " + (lauf().aktuell + 1) + " von " + z().auswahl.length +
          (sz.index >= 0 ? " · Satz " + S.SATZNAMEN[sz.index] : "") + (rd ? " · Runde " + (rd + 1) : "") }),
        h("h2", { class: "spiel-titel", text: def.titel })
      ]),
      h("div", { class: "spiel-kopf-knoepfe" }, [
        st !== "offen" ? h("span", { class: "status-pille", text: st === "gespielt" ? "gespielt" : "übersprungen" }) : null,
        gz.gestartet || st !== "offen" ? h("button", { class: "btn btn-leise", text: "↻ Nochmal spielen", title: "Punkte bleiben, nächster Satz", onclick: function () { nochmal(id); } }) : null,
        st === "offen" ? h("button", { class: "btn btn-leise", text: "⤼ Überspringen", onclick: function () { weiter("uebersprungen"); } }) : null,
        h("button", { class: "btn btn-primaer", text: "✓ Spiel beenden", onclick: function () { weiter("gespielt"); } })
      ])
    ]);
    box.appendChild(liveZeile());
    box.appendChild(kopf);

    var regeln = h("div", { class: "regeln" + (gz.gestartet ? " klein" : "") }, [
      h("ul", {}, (def.regeln || []).map(function (r) { return h("li", { text: r }); })),
      def.material ? h("p", { class: "material", text: "🧰 " + def.material }) : null
    ]);
    box.appendChild(regeln);
    box.appendChild(einstLeiste(id, def, gz));

    var flaeche = h("div", { class: "spielflaeche" });
    box.appendChild(flaeche);

    if (!gz.gestartet) {
      flaeche.appendChild(h("div", { class: "los-box" }, [
        h("button", {
          class: "btn btn-gross btn-primaer", text: "Los geht’s ▶",
          onclick: function () { gz.gestartet = true; sichern(); renderBuehne(); }
        })
      ]));
      return;
    }

    var mech = S.mechaniken[def.mechanik] || S.mechaniken.frei;
    var frei = !!einst(id).frei;
    mech({
      def: mitEinst(def, einst(id).werte), eintraege: sz.eintraege || [], reserve: reserve, satzIndex: sz.index, box: flaeche,
      gz: gz, teams: z().teams, stufe: z().stufe,
      // Freie Punktevergabe: die Spielknoepfe vergeben nichts
      punkte: frei ? function () {} : punkte, sichern: sichern,
      neuZeichnen: function () { renderBuehne(); },
      nochmal: function () { nochmal(id); }
    });
  }

  /* ---------- Punktestand-Overlay ---------- */
  function zeigeStand(titel, nochmalId) {
    el("standTitel").textContent = titel || "Punktestand";
    var nb = el("standNochmal");
    nb.hidden = !nochmalId;
    nb.textContent = nochmalId ? "↻ „" + S.spiele[nochmalId].titel + "“ nochmal" : "";
    nb.onclick = nochmalId ? function () { nochmal(nochmalId); } : null;
    var box = el("standBalken"); box.innerHTML = "";
    var r = rang(), max = Math.max(1, r.length ? r[0].p : 1);
    r.forEach(function (x, platz) {
      var t = z().teams[x.i];
      var balken = h("div", { class: "balken-fuell", style: { width: "0%", background: t.farbe } });
      box.appendChild(h("div", { class: "balken-zeile" }, [
        h("span", { class: "balken-platz", text: (platz + 1) + "." }),
        h("span", { class: "balken-name", text: t.name }),
        h("div", { class: "balken-spur" }, [balken]),
        h("span", { class: "balken-wert", text: String(t.punkte) })
      ]));
      setTimeout(function () { balken.style.width = Math.max(2, 100 * Math.max(0, t.punkte) / max) + "%"; }, 60 + platz * 120);
    });
    el("standOverlay").hidden = false;
  }
  el("standBtn").addEventListener("click", function () { zeigeStand(); });
  el("standZu").addEventListener("click", function () { el("standOverlay").hidden = true; });

  /* ---------- Siegerehrung ---------- */
  function siegerehrung() {
    S.mechaniken.stopp();
    var r = rang(), pod = el("podest"); pod.innerHTML = "";
    var plaetze = [1, 0, 2]; // Anzeige 2 - 1 - 3
    plaetze.forEach(function (p, k) {
      var x = r[p]; if (!x) return;
      var t = z().teams[x.i];
      pod.appendChild(h("div", { class: "podest-platz platz-" + (p + 1), style: { "--team": t.farbe, animationDelay: (k === 1 ? 1800 : k === 0 ? 900 : 0) + "ms" } }, [
        h("div", { class: "podest-name", text: (p === 0 ? "🏆 " : "") + t.name }),
        h("div", { class: "podest-punkte", text: t.punkte + " Punkte" }),
        h("div", { class: "podest-sockel", text: String(p + 1) })
      ]));
    });
    var rest = el("restListe"); rest.innerHTML = "";
    r.slice(3).forEach(function (x, k) {
      var t = z().teams[x.i];
      rest.appendChild(h("span", { text: (k + 4) + ". " + t.name + " – " + t.punkte }));
    });
    el("siegerOverlay").hidden = false;
    S.gong();
    setTimeout(konfetti, 2000);
  }
  el("endeBtn").addEventListener("click", siegerehrung);
  el("siegerZu").addEventListener("click", function () { el("siegerOverlay").hidden = true; });
  el("neuesTurnierBtn").addEventListener("click", function () {
    el("siegerOverlay").hidden = true;
    z().phase = "start"; z().lauf = null; z().teams.forEach(function (t) { t.punkte = 0; });
    sichern(); history.replaceState(null, "", location.pathname + location.search); S.start.zeigen();
  });

  function konfetti() {
    var c = document.createElement("canvas");
    c.className = "konfetti"; document.body.appendChild(c);
    var ctx = c.getContext("2d"), W = c.width = innerWidth, H = c.height = innerHeight;
    var farben = z().teams.map(function (t) { return t.farbe; }).concat(["#ffd166", "#ffffff"]);
    var teile = [];
    for (var i = 0; i < 220; i++) teile.push({
      x: Math.random() * W, y: -Math.random() * H, vx: (Math.random() - .5) * 3, vy: 2 + Math.random() * 4,
      r: 4 + Math.random() * 6, w: Math.random() * 6, f: farben[i % farben.length], a: Math.random() * 6
    });
    var t0 = performance.now();
    (function schritt(t) {
      ctx.clearRect(0, 0, W, H);
      teile.forEach(function (p) {
        p.x += p.vx; p.y += p.vy; p.a += .1;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.f;
        ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2 * Math.abs(Math.sin(p.a + p.w))); ctx.restore();
      });
      if (t - t0 < 6000) requestAnimationFrame(schritt); else c.remove();
    })(t0);
  }

  /* ---------- Sonstiges ---------- */
  el("rueckBtn").addEventListener("click", rueckgaengig);
  el("rueckBtn2").addEventListener("click", rueckgaengig);
  el("ablaufZuBtn").addEventListener("click", function () { ablaufUmschalten(true); });
  el("ablaufAufBtn").addEventListener("click", function () { ablaufUmschalten(false); });
  el("zeichnenBtn").addEventListener("click", function () { S.zeichnenOeffnen(); });
  el("zeichnenBtn2").addEventListener("click", function () { S.zeichnenOeffnen(); });
  el("zurStartBtn").addEventListener("click", function () {
    S.mechaniken.stopp();
    history.replaceState(null, "", location.pathname + location.search);
    S.start.zeigen();
  });
  el("bildOverlay").addEventListener("click", function () { this.hidden = true; });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      ["bildOverlay", "standOverlay"].forEach(function (id) { el(id).hidden = true; });
      var zo = document.getElementById("zeichenOverlay"); if (zo) zo.remove();
    }
  });

  S.turnier = { neu: neu, zeigen: zeigen, punkte: punkte, zeigeStand: zeigeStand };
})();
