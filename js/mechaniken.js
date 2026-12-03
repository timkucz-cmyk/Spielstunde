/* =========================================================
   Spielstunde - Mechaniken (Spielablaeufe am Beamer)
   Jede Mechanik bekommt ctx = {def, eintraege, box, gz, teams, punkte, sichern, neuZeichnen}
   gz = dauerhafter Zustand dieses Spiels im laufenden Turnier.
   Formate der Eintraege: docs/SPIELFORMAT.md
   ========================================================= */
(function () {
  "use strict";
  var S = window.SPIELSTUNDE, h = S.h, el = S.el;
  var M = {};
  var aktiveTimer = [], aktivesAudio = null;

  /* ---------- Allgemeine Bausteine ---------- */
  M.stopp = function () {
    aktiveTimer.forEach(function (t) { clearInterval(t); });
    aktiveTimer = [];
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    if (aktivesAudio) { try { aktivesAudio.stop(); } catch (e) { /* schon aus */ } aktivesAudio = null; }
  };

  /* Countdown-Uhr. onEnde wird einmal aufgerufen. */
  function uhr(sek, opts) {
    opts = opts || {};
    var rest = sek, laeuft = false, id = null;
    var anzeige = h("span", { class: "uhr-zeit", text: S.fmt(rest) });
    var startBtn = h("button", { class: "btn btn-sekundaer", text: opts.startText || "▶ Start" });
    var box = h("div", { class: "uhr" + (opts.gross ? " gross" : "") }, [anzeige, startBtn,
      h("button", { class: "btn btn-leise", text: "↺", title: "zurücksetzen", onclick: function () { stop(); rest = sek; zeige(); } })]);
    function zeige() {
      anzeige.textContent = S.fmt(rest);
      box.classList.toggle("knapp", rest <= 5 && rest > 0 && laeuft);
      box.classList.toggle("abgelaufen", rest <= 0);
    }
    function stop() { laeuft = false; if (id) clearInterval(id); id = null; startBtn.textContent = opts.startText || "▶ Start"; zeige(); }
    function start() {
      if (rest <= 0) rest = sek;
      laeuft = true; startBtn.textContent = "❚❚ Pause";
      var ende = Date.now() + rest * 1000;
      id = setInterval(function () {
        rest = (ende - Date.now()) / 1000;
        if (rest <= 3.05 && rest > 0 && Math.abs(rest - Math.round(rest)) < 0.06) S.ton(660, 0.08);
        if (rest <= 0) { rest = 0; stop(); S.gong(); if (opts.onEnde) opts.onEnde(); }
        zeige();
      }, 100);
      aktiveTimer.push(id);
      if (opts.onStart) opts.onStart();
    }
    startBtn.addEventListener("click", function () { if (laeuft) stop(); else start(); });
    zeige();
    box.start = start; box.stop = stop;
    return box;
  }

  /* Bild anzeigen; fehlt es (z. B. online bei medien_lokal/), auf den OneDrive-Ordner verweisen */
  function bildElement(pfad, def) {
    var img = h("img", { class: "eintrag-bild", src: pfad, alt: "", onclick: function () {
      el("bildGross").src = pfad; el("bildOverlay").hidden = false;
    } });
    img.addEventListener("error", function () {
      var teile = pfad.split("/"), ordner = teile[teile.length - 2], datei = teile[teile.length - 1];
      var od = def && def.onedrive, url = typeof od === "string" ? od : (od && od[ordner]);
      if (url) {
        img.replaceWith(h("div", { class: "bild-onedrive" }, [
          h("div", { class: "bild-onedrive-nr", text: "Bild " + datei.replace(/\.\w+$/, "") }),
          h("div", { class: "bild-onedrive-ort", text: "OneDrive-Ordner „" + ordner + "“" }),
          h("a", { class: "btn btn-primaer", href: url, target: "spielstunde_onedrive", rel: "noopener", text: "📁 In OneDrive öffnen" }),
          h("div", { class: "bild-onedrive-tipp", text: "Ordner bleibt im Tab offen – dort mit → weiterblättern." })
        ]));
        return;
      }
      img.replaceWith(h("div", { class: "bild-fehlt", text: "Bild fehlt: " + pfad + (pfad.indexOf("medien_lokal") === 0 ? " (liegt nur lokal, siehe README)" : "") }));
    });
    return img;
  }

  /* Hinweis eines Eintrags: Emoji, Bild, Text, Vorlesen */
  function medium(e, def) {
    var kinder = [];
    if (e.emoji) kinder.push(h("div", { class: "eintrag-emoji", text: e.emoji }));
    if (e.bild) kinder.push(bildElement(e.bild, def));
    if (e.f) kinder.push(h("div", { class: "eintrag-frage", text: e.f }));
    if (e.sprich) {
      kinder.push(h("div", { class: "knopf-reihe mitte" }, [
        h("button", { class: "btn btn-sekundaer", text: "🔊 Vorlesen", onclick: function () {
          if (!S.vorlesen(e.sprich)) alert("Dieser Browser kann nicht vorlesen.");
        } }),
        h("button", { class: "btn btn-leise", text: "Text zeigen", onclick: function () {
          this.replaceWith(h("div", { class: "eintrag-text", text: e.sprich }));
        } })
      ]));
    }
    return h("div", { class: "eintrag-medium" }, kinder);
  }

  function fortschritt(i, n, wort) {
    var punkte = [];
    for (var k = 0; k < n; k++) punkte.push(h("i", { class: k < i ? "fertig" : k === i ? "jetzt" : "" }));
    return h("div", { class: "fortschritt" }, [h("span", { text: (wort || "Runde") + " " + Math.min(i + 1, n) + " / " + n }), h("span", { class: "punkte-pfad" }, punkte)]);
  }

  function nav(ctx, n, wort) {
    var gz = ctx.gz;
    return h("div", { class: "knopf-reihe nav" }, [
      h("button", { class: "btn btn-leise", text: "◀ Zurück", disabled: gz.i <= 0, onclick: function () {
        gz.i--; gz.aufgedeckt = false; ctx.sichern(); ctx.neuZeichnen();
      } }),
      gz.i < n - 1
        ? h("button", { class: "btn btn-primaer", text: (wort || "Weiter") + " ▶", onclick: function () {
            gz.i++; gz.aufgedeckt = false; ctx.sichern(); ctx.neuZeichnen();
          } })
        : h("span", { class: "notiz", text: "Letzte Runde – oben „Spiel beenden“." })
    ]);
  }

  function leer(ctx) {
    ctx.box.appendChild(h("div", { class: "leer-hinweis" }, [
      h("p", { text: "Für diese Altersstufe gibt es noch keine Einträge. Punkte über die Punkteleiste oben vergeben." })
    ]));
  }

  function teamName(ctx, i) { return ctx.teams[i] ? ctx.teams[i].name : "?"; }

  /* ---------- zettel: alle Teams schreiben auf ---------- */
  M.zettel = function (ctx) {
    var gz = ctx.gz, E = ctx.eintraege, p = ctx.def.punkte || 2;
    if (!E.length) return leer(ctx);
    gz.i = gz.i || 0; gz.richtig = gz.richtig || {};
    var e = E[gz.i], schon = gz.richtig[gz.i] = gz.richtig[gz.i] || [];

    ctx.box.appendChild(fortschritt(gz.i, E.length, "Frage"));
    ctx.box.appendChild(h("div", { class: "eintrag-karte" }, [medium(e, ctx.def)]));
    var unten = h("div", { class: "eintrag-unten" });
    unten.appendChild(h("div", { class: "knopf-reihe mitte" }, [
      uhr(ctx.def.zeit || 30),
      !gz.aufgedeckt ? h("button", { class: "btn btn-primaer", text: "Auflösen", onclick: function () { gz.aufgedeckt = true; ctx.sichern(); ctx.neuZeichnen(); } }) : null
    ]));
    if (gz.aufgedeckt) {
      unten.appendChild(h("div", { class: "loesung" }, [h("b", { text: e.a }), e.info ? h("span", { text: e.info }) : null]));
      var reihe = h("div", { class: "team-knoepfe" }, [h("span", { class: "notiz", text: "Richtig (+" + p + "):" })]);
      ctx.teams.forEach(function (t, ti) {
        var an = schon.indexOf(ti) >= 0;
        reihe.appendChild(h("button", {
          class: "team-btn" + (an ? " an" : ""), style: { "--team": t.farbe },
          onclick: function () {
            if (an) { schon.splice(schon.indexOf(ti), 1); ctx.punkte(ti, -p, "zurück"); }
            else { schon.push(ti); ctx.punkte(ti, p); }
            ctx.sichern(); ctx.neuZeichnen();
          }
        }, [(an ? "✓ " : "") + t.name]));
      });
      unten.appendChild(reihe);
    }
    ctx.box.appendChild(unten);
    ctx.box.appendChild(nav(ctx, E.length, "Nächste Frage"));
  };

  /* ---------- buzzer: wer zuerst aufsteht ---------- */
  M.buzzer = function (ctx) {
    var gz = ctx.gz, E = ctx.eintraege, def = ctx.def;
    if (!E.length) return leer(ctx);
    gz.i = gz.i || 0; gz.gesperrt = gz.gesperrt || {}; gz.vergeben = gz.vergeben || {};
    var e = E[gz.i];
    var gesperrt = gz.gesperrt[gz.i] = gz.gesperrt[gz.i] || [];
    var vergeben = gz.vergeben[gz.i] = gz.vergeben[gz.i] || [];
    var wahl = def.punkteWahl || [{ t: "richtig", p: def.punkte || 3 }];

    ctx.box.appendChild(fortschritt(gz.i, E.length, def.wort || "Runde"));
    var karte = h("div", { class: "eintrag-karte" }, [medium(e, def)]);
    if (def.spotify) {
      karte.appendChild(h("div", { class: "knopf-reihe mitte" }, [
        h("a", { class: "btn btn-sekundaer", target: "_blank", rel: "noopener",
          href: "https://open.spotify.com/search/" + encodeURIComponent(e.suche || e.a), text: "🎧 In Spotify öffnen" })
      ]));
    }
    if (def.rueckwaerts) karte.appendChild(rueckwaertsPlayer(gz));
    ctx.box.appendChild(karte);

    var unten = h("div", { class: "eintrag-unten" });
    unten.appendChild(h("div", { class: "knopf-reihe mitte" }, [
      uhr(def.antwortzeit || 3, { startText: "⏱ " + (def.antwortzeit || 3) + " s Antwortzeit" }),
      !gz.aufgedeckt ? h("button", { class: "btn btn-primaer", text: "Auflösen", onclick: function () { gz.aufgedeckt = true; ctx.sichern(); ctx.neuZeichnen(); } }) : null
    ]));
    if (gz.aufgedeckt) unten.appendChild(h("div", { class: "loesung" }, [h("b", { text: e.a }), e.info ? h("span", { text: e.info }) : null]));

    var tabelle = h("div", { class: "buzzer-teams" });
    ctx.teams.forEach(function (t, ti) {
      var gesp = gesperrt.indexOf(ti) >= 0;
      var hat = vergeben.filter(function (v) { return v.team === ti; });
      var zeile = h("div", { class: "buzzer-zeile" + (gesp ? " gesperrt" : "") + (hat.length ? " punktet" : ""), style: { "--team": t.farbe } }, [
        h("span", { class: "buzzer-name", text: t.name + (hat.length ? "  ✓ +" + hat.reduce(function (s, v) { return s + v.p; }, 0) : "") + (gesp ? "  🔒" : "") })
      ]);
      var kn = h("span", { class: "buzzer-knoepfe" });
      if (!gesp) wahl.forEach(function (w) {
        kn.appendChild(h("button", { class: "btn btn-ok", text: (wahl.length > 1 ? w.t + " " : "✓ ") + "+" + w.p, onclick: function () {
          vergeben.push({ team: ti, p: w.p }); ctx.punkte(ti, w.p, w.t); ctx.sichern(); ctx.neuZeichnen();
        } }));
      });
      kn.appendChild(h("button", { class: "btn btn-leise", text: gesp ? "entsperren" : "✗ falsch", onclick: function () {
        if (gesp) gesperrt.splice(gesperrt.indexOf(ti), 1); else { gesperrt.push(ti); S.ton(180, 0.3, "sawtooth"); }
        ctx.sichern(); ctx.neuZeichnen();
      } }));
      zeile.appendChild(kn);
      tabelle.appendChild(zeile);
    });
    unten.appendChild(tabelle);
    ctx.box.appendChild(unten);
    ctx.box.appendChild(nav(ctx, E.length));
  };

  /* Songs rueckwaerts: lokale Audiodatei rueckwaerts abspielen (WebAudio) */
  var rueckPuffer = { vor: null, rueck: null, name: "" };
  function rueckwaertsPlayer() {
    var status = h("span", { class: "notiz", text: rueckPuffer.name ? "Geladen: " + rueckPuffer.name : "Audiodatei (mp3, m4a, wav) vom Rechner wählen" });
    var input = h("input", { type: "file", accept: "audio/*", hidden: true });
    input.addEventListener("change", function () {
      var f = input.files[0]; if (!f) return;
      status.textContent = "Lade …";
      var ac = new (window.AudioContext || window.webkitAudioContext)();
      f.arrayBuffer().then(function (buf) { return ac.decodeAudioData(buf); }).then(function (ab) {
        var rev = ac.createBuffer(ab.numberOfChannels, ab.length, ab.sampleRate);
        for (var c = 0; c < ab.numberOfChannels; c++) {
          var d = ab.getChannelData(c).slice(); d.reverse(); rev.copyToChannel(d, c);
        }
        rueckPuffer = { vor: ab, rueck: rev, name: f.name, ac: ac };
        status.textContent = "Geladen: " + f.name;
      }).catch(function () { status.textContent = "Datei ließ sich nicht lesen."; });
    });
    function spiele(puffer) {
      if (!puffer) { status.textContent = "Erst eine Audiodatei wählen."; return; }
      M.stopp();
      var src = rueckPuffer.ac.createBufferSource(); src.buffer = puffer;
      src.connect(rueckPuffer.ac.destination); src.start(); aktivesAudio = src;
    }
    return h("div", { class: "knopf-reihe mitte" }, [
      input,
      h("button", { class: "btn btn-leise", text: "📂 Audiodatei", onclick: function () { input.click(); } }),
      h("button", { class: "btn btn-sekundaer", text: "⏪ Rückwärts", onclick: function () { spiele(rueckPuffer.rueck); } }),
      h("button", { class: "btn btn-leise", text: "▶ Vorwärts", onclick: function () { spiele(rueckPuffer.vor); } }),
      h("button", { class: "btn btn-leise", text: "■", onclick: function () { M.stopp(); } }),
      status
    ]);
  }

  /* ---------- begriffe: Activity, Montagsmaler ---------- */
  M.begriffe = function (ctx) {
    var gz = ctx.gz, E = ctx.eintraege, def = ctx.def;
    if (!E.length) return leer(ctx);
    var modi = def.modi || ["Erklären"], je = def.jeBegriffe || 1;
    if (!gz.ordnung || gz.ordnung.length !== E.length) { gz.ordnung = S.mischen(E.map(function (x, i) { return i; })); gz.pos = 0; }
    gz.team = gz.team || 0; gz.modus = gz.modus || 0; gz.ergebnisse = gz.ergebnisse || [];
    gz.anzeige = gz.anzeige || "offen";
    var runde = null;

    function begriff() {
      var e = E[gz.ordnung[gz.pos % E.length]];
      return typeof e === "string" ? e : (e.b || e.t || "");
    }

    var t = ctx.teams[gz.team % ctx.teams.length];
    var wahlTeam = h("div", { class: "knopf-reihe" }, [h("span", { class: "notiz", text: "Dran:" })].concat(ctx.teams.map(function (tt, i) {
      return h("button", { class: "team-btn" + (i === gz.team ? " an" : ""), style: { "--team": tt.farbe }, text: tt.name,
        onclick: function () { gz.team = i; ctx.sichern(); ctx.neuZeichnen(); } });
    })));
    var wahlModus = modi.length > 1 ? h("div", { class: "knopf-reihe" }, [h("span", { class: "notiz", text: "Modus:" })].concat(modi.map(function (m, i) {
      return h("button", { class: "chip" + (i === gz.modus ? " aktiv" : ""), text: m, onclick: function () { gz.modus = i; ctx.sichern(); ctx.neuZeichnen(); } });
    }))) : null;
    var wahlAnzeige = h("div", { class: "knopf-reihe" }, [h("span", { class: "notiz", text: "Begriff:" }),
      h("button", { class: "chip" + (gz.anzeige === "offen" ? " aktiv" : ""), text: "am Beamer zeigen", onclick: function () { gz.anzeige = "offen"; ctx.sichern(); ctx.neuZeichnen(); } }),
      h("button", { class: "chip" + (gz.anzeige === "spicken" ? " aktiv" : ""), text: "nur beim Gedrückthalten", onclick: function () { gz.anzeige = "spicken"; ctx.sichern(); ctx.neuZeichnen(); } })
    ]);
    // Zeichnen am Tablet: bei Montagsmaler (def.zeichnen) oder im Modus "Zeichnen"
    var kannZeichnen = def.zeichnen || /zeichn/i.test(modi[gz.modus % modi.length]);
    var aufTablet = kannZeichnen && gz.zeichnen === "tablet";
    var wahlZeichnen = kannZeichnen ? h("div", { class: "knopf-reihe" }, [h("span", { class: "notiz", text: "Gezeichnet wird:" }),
      h("button", { class: "chip" + (!aufTablet ? " aktiv" : ""), text: "an der Tafel", onclick: function () { gz.zeichnen = "tafel"; ctx.sichern(); ctx.neuZeichnen(); } }),
      h("button", { class: "chip" + (aufTablet ? " aktiv" : ""), text: "✏ hier auf dem Tablet", onclick: function () { gz.zeichnen = "tablet"; gz.anzeige = "spicken"; ctx.sichern(); ctx.neuZeichnen(); } })
    ]) : null;
    ctx.box.appendChild(h("div", { class: "einstell-zeilen" }, [wahlTeam, wahlModus, wahlAnzeige, wahlZeichnen]));

    var flaeche = aufTablet ? S.zeichenflaeche({ hoehe: "62vh" }) : null;
    var karte = h("div", { class: "begriff-karte" + (gz.anzeige === "spicken" ? " spicken" : "") + (aufTablet ? " kompakt" : "") });
    var zaehler = h("div", { class: "begriff-zaehler", text: "" });
    var aktionen = h("div", { class: "knopf-reihe mitte" });
    var stopuhr = uhr(def.zeit || 90, {
      gross: true, startText: "▶ Runde starten",
      onStart: function () { if (!runde) { runde = { n: 0 }; zeigeBegriff(); } },
      onEnde: function () { rundeEnde(); }
    });

    function zeigeBegriff() {
      karte.innerHTML = "";
      if (flaeche) flaeche.leeren();
      karte.appendChild(h("div", { class: "begriff-modus", text: modi[gz.modus % modi.length] }));
      karte.appendChild(h("div", { class: "begriff-text", text: begriff() }));
      if (gz.anzeige === "spicken") karte.appendChild(h("div", { class: "spick-hinweis", text: "gedrückt halten zum Ansehen" }));
      zaehler.textContent = runde ? "Geschafft: " + runde.n : "";
      aktionen.innerHTML = "";
      aktionen.appendChild(h("button", { class: "btn btn-ok btn-gross", text: "✓ Geschafft", onclick: function () {
        if (!runde) return; runde.n++; gz.pos++; S.ton(880, 0.1, "triangle"); ctx.sichern(); zeigeBegriff();
      } }));
      aktionen.appendChild(h("button", { class: "btn btn-leise btn-gross", text: "⤼ Weiter", onclick: function () {
        if (!runde) return; gz.pos++; ctx.sichern(); zeigeBegriff();
      } }));
      aktionen.appendChild(h("button", { class: "btn btn-leise", text: "Runde beenden", onclick: function () { stopuhr.stop(); rundeEnde(); } }));
    }
    function rundeEnde() {
      if (!runde) return;
      var p = Math.floor(runde.n / je);
      gz.ergebnisse.push({ team: gz.team, modus: modi[gz.modus % modi.length], n: runde.n, p: p });
      if (p) ctx.punkte(gz.team, p, def.titel);
      runde = null;
      gz.team = (gz.team + 1) % ctx.teams.length;
      if (gz.team === 0 && modi.length > 1) gz.modus = (gz.modus + 1) % modi.length;
      ctx.sichern(); ctx.neuZeichnen();
    }
    karte.addEventListener("pointerdown", function () { karte.classList.add("zeigt"); });
    ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) { karte.addEventListener(ev, function () { karte.classList.remove("zeigt"); }); });

    karte.appendChild(h("div", { class: "begriff-bereit" }, [
      h("div", { class: "begriff-modus", text: modi[gz.modus % modi.length] }),
      h("div", { class: "begriff-text klein", text: "Team " + t.name + " ist dran" }),
      h("div", { class: "notiz", text: (je > 1 ? je + " Begriffe = 1 Punkt" : "1 Begriff = 1 Punkt") + " · " + S.fmt(def.zeit || 90) })
    ]));
    ctx.box.appendChild(h("div", { class: "begriff-buehne" + (aufTablet ? " mit-zeichnen" : "") }, aufTablet
      ? [h("div", { class: "begriff-oben" }, [stopuhr, karte, zaehler]), aktionen, flaeche]
      : [stopuhr, karte, zaehler, aktionen]));

    if (gz.ergebnisse.length) {
      ctx.box.appendChild(h("div", { class: "ergebnis-liste" }, gz.ergebnisse.slice(-8).map(function (r) {
        return h("span", { class: "ergebnis", text: teamName(ctx, r.team) + " · " + r.modus + ": " + r.n + " → +" + r.p });
      })));
    }
    if (gz.pos >= E.length) ctx.box.appendChild(h("p", { class: "notiz", text: "Alle Begriffe dieses Satzes waren schon dran – es geht von vorn los." }));
  };

  /* ---------- stirn: Wer bin ich? ---------- */
  M.stirn = function (ctx) {
    var gz = ctx.gz, E = ctx.eintraege, def = ctx.def, p = def.punkte || 5;
    if (!E.length) return leer(ctx);
    gz.i = gz.i || 0; gz.team = gz.team || 0; gz.ergebnisse = gz.ergebnisse || [];
    var e = E[gz.i % E.length], t = ctx.teams[gz.team % ctx.teams.length];
    var sichtbar = false;

    ctx.box.appendChild(h("div", { class: "einstell-zeilen" }, [
      h("div", { class: "knopf-reihe" }, [h("span", { class: "notiz", text: "Dran:" })].concat(ctx.teams.map(function (tt, i) {
        return h("button", { class: "team-btn" + (i === gz.team ? " an" : ""), style: { "--team": tt.farbe }, text: tt.name,
          onclick: function () { gz.team = i; ctx.sichern(); ctx.neuZeichnen(); } });
      })))
    ]));
    var karte = h("div", { class: "begriff-karte" }, [
      h("div", { class: "begriff-bereit" }, [
        h("div", { class: "begriff-modus", text: "Ratende Person: Rücken zum Beamer!" }),
        h("div", { class: "begriff-text klein", text: "Team " + t.name })
      ])
    ]);
    function aufdecken() {
      if (sichtbar) return; sichtbar = true;
      karte.innerHTML = "";
      karte.appendChild(h("div", { class: "begriff-text", text: e.n }));
      if (e.info) karte.appendChild(h("div", { class: "begriff-info", text: e.info }));
    }
    function ende(erraten) {
      gz.ergebnisse.push({ team: gz.team, n: e.n, ok: erraten });
      if (erraten) ctx.punkte(gz.team, p, e.n);
      gz.i++; gz.team = (gz.team + 1) % ctx.teams.length;
      ctx.sichern(); ctx.neuZeichnen();
    }
    var stopuhr = uhr(def.zeit || 60, { gross: true, startText: "▶ Name zeigen + Start", onStart: aufdecken });
    ctx.box.appendChild(h("div", { class: "begriff-buehne" }, [stopuhr, karte,
      h("div", { class: "knopf-reihe mitte" }, [
        h("button", { class: "btn btn-ok btn-gross", text: "✓ Erraten (+" + p + ")", onclick: function () { ende(true); } }),
        h("button", { class: "btn btn-leise btn-gross", text: "✗ Nicht geschafft", onclick: function () { ende(false); } })
      ])
    ]));
    if (gz.ergebnisse.length) ctx.box.appendChild(h("div", { class: "ergebnis-liste" }, gz.ergebnisse.slice(-8).map(function (r) {
      return h("span", { class: "ergebnis", text: teamName(ctx, r.team) + ": " + r.n + (r.ok ? " ✓" : " ✗") });
    })));
    ctx.box.appendChild(h("p", { class: "notiz", text: "Name " + ((gz.i % E.length) + 1) + " von " + E.length }));
  };

  /* ---------- wahl: Zwei Wahrheiten, eine Luege ---------- */
  M.wahl = function (ctx) {
    var gz = ctx.gz, E = ctx.eintraege, p = ctx.def.punkte || 2;
    if (!E.length) return leer(ctx);
    gz.i = gz.i || 0; gz.stimmen = gz.stimmen || {}; gz.fertig = gz.fertig || {};
    var e = E[gz.i], st = gz.stimmen[gz.i] = gz.stimmen[gz.i] || {}, auf = !!gz.fertig[gz.i];
    var B = ["A", "B", "C"];
    ctx.box.appendChild(fortschritt(gz.i, E.length));
    if (e.thema) ctx.box.appendChild(h("p", { class: "wahl-thema", text: e.thema }));
    ctx.box.appendChild(h("div", { class: "wahl-karten" }, e.aussagen.map(function (a, k) {
      var luege = auf && k === e.luege;
      return h("div", { class: "wahl-karte" + (auf ? (luege ? " luege" : " wahr") : "") }, [
        h("span", { class: "wahl-buchstabe", text: B[k] }), h("span", { text: a }),
        auf ? h("span", { class: "wahl-stempel", text: luege ? "Lüge!" : "wahr" }) : null
      ]);
    })));
    if (auf && e.info) ctx.box.appendChild(h("div", { class: "loesung" }, [h("span", { text: e.info })]));
    var tab = h("div", { class: "buzzer-teams" });
    ctx.teams.forEach(function (t, ti) {
      var z = h("div", { class: "buzzer-zeile" + (auf && st[ti] === e.luege ? " punktet" : ""), style: { "--team": t.farbe } }, [h("span", { class: "buzzer-name", text: t.name })]);
      var kn = h("span", { class: "buzzer-knoepfe" });
      B.forEach(function (b, k) {
        kn.appendChild(h("button", { class: "chip" + (st[ti] === k ? " aktiv" : ""), text: b, disabled: auf, onclick: function () {
          st[ti] = k; ctx.sichern(); ctx.neuZeichnen();
        } }));
      });
      z.appendChild(kn); tab.appendChild(z);
    });
    ctx.box.appendChild(tab);
    if (!auf) ctx.box.appendChild(h("div", { class: "knopf-reihe mitte" }, [h("button", { class: "btn btn-primaer", text: "Auflösen", onclick: function () {
      gz.fertig[gz.i] = true;
      Object.keys(st).forEach(function (ti) { if (st[ti] === e.luege) ctx.punkte(+ti, p, "Lüge gefunden"); });
      ctx.sichern(); ctx.neuZeichnen();
    } })]));
    ctx.box.appendChild(nav(ctx, E.length));
  };

  /* ---------- auftrag: Hol mir ... ---------- */
  M.auftrag = function (ctx) {
    var gz = ctx.gz, E = ctx.eintraege, def = ctx.def;
    if (!E.length) return leer(ctx);
    gz.i = gz.i || 0; gz.sieger = gz.sieger || {};
    var e = E[gz.i], p = e.p || def.punkte || 2, sieger = gz.sieger[gz.i];
    ctx.box.appendChild(fortschritt(gz.i, E.length, "Auftrag"));
    ctx.box.appendChild(h("div", { class: "auftrag-karte" }, [
      h("div", { class: "auftrag-vor", text: def.vorsatz || "Hol mir …" }),
      h("div", { class: "auftrag-text", text: e.t }),
      h("div", { class: "auftrag-punkte", text: "+" + p })
    ]));
    var reihe = h("div", { class: "team-knoepfe mitte" }, [h("span", { class: "notiz", text: "Zuerst da:" })]);
    ctx.teams.forEach(function (t, ti) {
      reihe.appendChild(h("button", { class: "team-btn" + (sieger === ti ? " an" : ""), style: { "--team": t.farbe }, text: (sieger === ti ? "✓ " : "") + t.name,
        onclick: function () {
          if (sieger === ti) { delete gz.sieger[gz.i]; ctx.punkte(ti, -p, "zurück"); }
          else { if (sieger != null) ctx.punkte(sieger, -p, "zurück"); gz.sieger[gz.i] = ti; ctx.punkte(ti, p, e.t); }
          ctx.sichern(); ctx.neuZeichnen();
        } }));
    });
    ctx.box.appendChild(reihe);
    ctx.box.appendChild(nav(ctx, E.length, "Nächster Auftrag"));
  };

  /* ---------- platzierung: Partyspiele, Olympia ---------- */
  M.platzierung = function (ctx) {
    var gz = ctx.gz, def = ctx.def;
    var E = ctx.eintraege.length ? ctx.eintraege : (def.runden || [{ t: def.titel }]);
    var reihe = def.punkteReihe || [5, 3, 1];
    gz.i = gz.i || 0; gz.ziel = gz.ziel || {};
    var e = E[gz.i], ziel = gz.ziel[gz.i] = gz.ziel[gz.i] || [];
    if (E.length > 1) ctx.box.appendChild(fortschritt(gz.i, E.length, def.wort || "Disziplin"));
    ctx.box.appendChild(h("div", { class: "auftrag-karte" }, [
      h("div", { class: "auftrag-text", text: e.t }),
      e.info ? h("div", { class: "auftrag-vor", text: e.info }) : null
    ]));
    ctx.box.appendChild(h("p", { class: "notiz mitte", text: "Teams in der Reihenfolge antippen, in der sie fertig werden: " + reihe.map(function (p, k) { return (k + 1) + ". +" + p; }).join(" · ") }));
    var box = h("div", { class: "team-knoepfe mitte gross" });
    ctx.teams.forEach(function (t, ti) {
      var platz = ziel.indexOf(ti);
      box.appendChild(h("button", { class: "team-btn gross" + (platz >= 0 ? " an" : ""), style: { "--team": t.farbe }, disabled: platz >= 0,
        onclick: function () {
          var k = ziel.length; ziel.push(ti);
          var p = reihe[k] || 0; if (p) ctx.punkte(ti, p, e.t + " Platz " + (k + 1));
          ctx.sichern(); ctx.neuZeichnen();
        } }, [platz >= 0 ? h("b", { text: (platz + 1) + ". " }) : null, t.name, platz >= 0 && reihe[platz] ? h("small", { text: " +" + reihe[platz] }) : null]));
    });
    ctx.box.appendChild(box);
    if (ziel.length) ctx.box.appendChild(h("div", { class: "knopf-reihe mitte" }, [h("button", { class: "btn btn-leise", text: "↺ Reihenfolge zurücksetzen", onclick: function () {
      ziel.forEach(function (ti, k) { if (reihe[k]) ctx.punkte(ti, -reihe[k], "zurück"); });
      gz.ziel[gz.i] = []; ctx.sichern(); ctx.neuZeichnen();
    } })]));
    if (def.link) ctx.box.appendChild(h("div", { class: "knopf-reihe mitte" }, [h("a", { class: "btn btn-sekundaer", href: def.link.url, target: "_blank", rel: "noopener", text: "🔗 " + def.link.t })]));
    if (E.length > 1) ctx.box.appendChild(nav(ctx, E.length));
  };

  /* ---------- duell: Aushalten - nicht lachen ---------- */
  M.duell = function (ctx) {
    var gz = ctx.gz, def = ctx.def, E = ctx.eintraege.length ? ctx.eintraege : [{ t: "Duell" }], p = def.punkte || 3;
    gz.i = gz.i || 0; gz.paar = gz.paar || {}; gz.stand = gz.stand || {};
    var paar = gz.paar[gz.i] = gz.paar[gz.i] || [0, 1 % ctx.teams.length];
    var stand = gz.stand[gz.i] = gz.stand[gz.i] || [0, 0];
    var e = E[gz.i];
    var fertig = stand[0] >= 2 || stand[1] >= 2;
    ctx.box.appendChild(fortschritt(gz.i, E.length, "Duell"));
    function waehler(seite) {
      return h("div", { class: "knopf-reihe mitte" }, ctx.teams.map(function (t, ti) {
        return h("button", { class: "team-btn" + (paar[seite] === ti ? " an" : ""), style: { "--team": t.farbe }, text: t.name, disabled: fertig || paar[1 - seite] === ti,
          onclick: function () { paar[seite] = ti; ctx.sichern(); ctx.neuZeichnen(); } });
      }));
    }
    var A = ctx.teams[paar[0]], B = ctx.teams[paar[1]];
    ctx.box.appendChild(h("div", { class: "duell" }, [
      h("div", { class: "duell-seite", style: { "--team": A.farbe } }, [waehler(0), h("div", { class: "duell-name", text: A.name }), h("div", { class: "duell-stand", text: String(stand[0]) }),
        h("button", { class: "btn btn-ok", disabled: fertig, text: "Punkt", onclick: function () { treffer(0); } })]),
      h("div", { class: "duell-vs", text: "VS" }),
      h("div", { class: "duell-seite", style: { "--team": B.farbe } }, [waehler(1), h("div", { class: "duell-name", text: B.name }), h("div", { class: "duell-stand", text: String(stand[1]) }),
        h("button", { class: "btn btn-ok", disabled: fertig, text: "Punkt", onclick: function () { treffer(1); } })])
    ]));
    function treffer(s) {
      stand[s]++;
      if (stand[s] >= 2) ctx.punkte(paar[s], p, "Duell gewonnen");
      ctx.sichern(); ctx.neuZeichnen();
    }
    ctx.box.appendChild(h("p", { class: "notiz mitte", text: fertig ? "🏆 Sieg für " + ctx.teams[paar[stand[0] >= 2 ? 0 : 1]].name + " (+" + p + ")" : "Best of 3 – wer zuerst 2 Runden gewinnt, holt +" + p + "." }));
    if (e.url) ctx.box.appendChild(h("div", { class: "knopf-reihe mitte" }, [h("a", { class: "btn btn-sekundaer", href: e.url, target: "_blank", rel: "noopener", text: "▶ " + e.t })]));
    if (fertig) ctx.box.appendChild(h("div", { class: "knopf-reihe mitte" }, [h("button", { class: "btn btn-leise", text: "↺ Duell zurücksetzen", onclick: function () {
      var s = stand[0] >= 2 ? 0 : 1; ctx.punkte(paar[s], -p, "zurück"); gz.stand[gz.i] = [0, 0]; ctx.sichern(); ctx.neuZeichnen();
    } })]));
    ctx.box.appendChild(nav(ctx, E.length, "Nächstes Duell"));
  };

  /* ---------- frei: nur Regeln, Punkte per Leiste ---------- */
  M.frei = function (ctx) {
    var def = ctx.def;
    var k = [h("p", { text: "Punkte über die Punkteleiste oben vergeben (+1 / +5 / −1)." })];
    if (def.link) k.push(h("a", { class: "btn btn-sekundaer", href: def.link.url, target: "_blank", rel: "noopener", text: "🔗 " + def.link.t }));
    ctx.box.appendChild(h("div", { class: "leer-hinweis" }, k));
  };

  S.mechaniken = M;
})();
