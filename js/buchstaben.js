/* =========================================================
   Spielstunde - Mechanik "buchstaben": Buchstabenrunde
   Spielleitung waehlt Kategorie, App lost den Buchstaben. Reihum nennt je ein Team
   einen Begriff; wem in der Zeit nichts einfaellt, der ist raus. Punkte nach
   def.punkteReihe fuer das letzte, vorletzte, drittletzte Team.
   Eigene Datei, wird nach mechaniken.js geladen.
   ========================================================= */
(function () {
  "use strict";
  var S = window.SPIELSTUNDE, h = S.h, M = S.mechaniken;
  var ALLE = "ABDEFGHKLMNPRSTW".split(""), ZEITEN = [5, 8, 10, 15, 20, 30];
  var takt = null, taste = null, losLaufen = false;

  var stoppAlt = M.stopp;
  M.stopp = function () {
    if (takt) clearInterval(takt);
    if (taste) document.removeEventListener("keydown", taste);
    takt = taste = null;
    stoppAlt();
  };

  M.buchstaben = function (ctx) {
    var gz = ctx.gz, def = ctx.def, K = def.kategorien, reihe = def.punkteReihe || [5, 3, 1], n = ctx.teams.length;
    var lauf = S.zustand.lauf, weg = lauf.buchstabenWeg = lauf.buchstabenWeg || { kat: [], bst: [] };
    gz.zeit = gz.zeit || lauf.buchstabenZeit || 10;
    if (gz.start == null) gz.start = 0;
    var starten = losLaufen; losLaufen = false;

    function neu() { ctx.sichern(); ctx.neuZeichnen(); }
    function platzPunkte(platz) { return reihe[platz - 1] || 0; }
    function moeglich(kat) { return ALLE.filter(function (b) { return (kat.ohne || "").indexOf(b) < 0; }); }
    function lose() {
      var alle = moeglich(K[gz.kat]).filter(function (b) { return b !== gz.bst; });
      var frisch = alle.filter(function (b) { return weg.bst.indexOf(b) < 0; });
      if (!frisch.length) { weg.bst = []; frisch = alle; }
      gz.bst = S.mischen(frisch)[0];
    }
    function waehle(i) {
      gz.kat = i; gz.bst = null; lose(); gz.phase = "bereit"; gz.trommel = true; neu();
    }
    function zurAuswahl() { gz.kat = null; gz.phase = null; neu(); }

    function zeitWahl() {
      return h("div", { class: "knopf-reihe" }, [h("span", { class: "notiz", text: "Zeit je Antwort:" })].concat(ZEITEN.map(function (w) {
        return h("button", { class: "chip" + (gz.zeit === w ? " aktiv" : ""), text: w + " s", onclick: function () { gz.zeit = lauf.buchstabenZeit = w; neu(); } });
      })));
    }

    /* ---------- 1. Kategorie waehlen ---------- */
    if (gz.kat == null) {
      var stufe = S.STUFEN.map(function (s) { return s.id; }).indexOf(ctx.stufe), da = [];
      K.forEach(function (k, i) { if ((k.ab || 0) <= stufe) da.push(i); });
      ctx.box.appendChild(zeitWahl());
      ctx.box.appendChild(h("div", { class: "knopf-reihe" }, [
        h("span", { class: "notiz", text: "Kategorie wählen:" }),
        h("button", { class: "btn btn-sekundaer", text: "🎲 Zufällige Kategorie", onclick: function () {
          var frisch = da.filter(function (i) { return weg.kat.indexOf(K[i].t) < 0; });
          waehle(S.mischen(frisch.length ? frisch : da)[0]);
        } })
      ]));
      ctx.box.appendChild(h("div", { class: "bst-kats" }, da.map(function (i) {
        return h("button", { class: "bst-kat" + (weg.kat.indexOf(K[i].t) >= 0 ? " weg" : ""), onclick: function () { waehle(i); } },
          [h("i", { text: K[i].i }), h("span", { text: K[i].t })]);
      })));
      return;
    }

    var kat = K[gz.kat];
    var buchstabe = h("div", { class: "bst-gross", text: gz.bst });
    ctx.box.appendChild(h("div", { class: "bst-kopf" }, [buchstabe, h("div", { class: "bst-thema", text: kat.i + " " + kat.t })]));

    /* ---------- 2. Buchstabe steht, Runde noch nicht gestartet ---------- */
    if (gz.phase === "bereit") {
      if (gz.trommel) {
        gz.trommel = false;
        var schritt = 0, liste = S.mischen(moeglich(kat));
        buchstabe.classList.add("dreht");
        takt = setInterval(function () {
          schritt++;
          if (schritt > 14) { clearInterval(takt); takt = null; buchstabe.textContent = gz.bst; buchstabe.classList.remove("dreht"); S.ding(); return; }
          buchstabe.textContent = liste[schritt % liste.length];
        }, 70);
      }
      ctx.box.appendChild(zeitWahl());
      ctx.box.appendChild(h("p", { class: "notiz mitte", text: "Es beginnt: " + ctx.teams[gz.start % n].name }));
      ctx.box.appendChild(h("div", { class: "knopf-reihe mitte" }, [
        h("button", { class: "btn btn-gross btn-primaer", text: "▶ Runde starten", onclick: function () {
          gz.phase = "laeuft"; gz.raus = []; gz.dran = gz.start % n; gz.schritte = []; gz.zahl = 0;
          if (weg.kat.indexOf(kat.t) < 0) weg.kat.push(kat.t);
          weg.bst.push(gz.bst);
          losLaufen = true; neu();
        } }),
        h("button", { class: "btn btn-sekundaer", text: "🎲 Anderer Buchstabe", onclick: function () { lose(); gz.trommel = true; neu(); } }),
        h("button", { class: "btn btn-leise", text: "◀ Andere Kategorie", onclick: zurAuswahl })
      ]));
      return;
    }

    /* ---------- 3. Runde ---------- */
    function drin() { return ctx.teams.map(function (t, i) { return i; }).filter(function (i) { return gz.raus.indexOf(i) < 0; }); }
    function naechstes(von) {
      for (var k = 1; k <= n; k++) { var i = (von + k) % n; if (gz.raus.indexOf(i) < 0) return i; }
      return von;
    }
    function merke(vergeben) { gz.schritte.push({ dran: gz.dran, raus: gz.raus.slice(), zahl: gz.zahl, vergeben: vergeben }); }
    function gibt(ti, platz, vergeben) {
      var p = platzPunkte(platz);
      if (p) { ctx.punkte(ti, p, def.titel + " Platz " + platz); vergeben.push([ti, p]); }
    }
    function gilt() { merke([]); gz.zahl++; gz.dran = naechstes(gz.dran); losLaufen = true; S.ton(880, 0.1); neu(); }
    function raus() {
      var vergeben = [], platz = drin().length;
      merke(vergeben);
      gibt(gz.dran, platz, vergeben);
      gz.raus.push(gz.dran);
      gz.dran = naechstes(gz.dran);
      if (platz <= 2) {
        if (platz === 2) { gibt(gz.dran, 1, vergeben); gz.raus.push(gz.dran); }
        gz.phase = "ende"; S.ding();
      }
      else losLaufen = true;
      neu();
    }
    function zurueck() {
      var s = gz.schritte.pop(); if (!s) return;
      s.vergeben.forEach(function (v) { ctx.punkte(v[0], -v[1], "zurück"); });
      gz.dran = s.dran; gz.raus = s.raus; gz.zahl = s.zahl; gz.phase = "laeuft"; neu();
    }
    var zurueckKnopf = h("button", { class: "btn btn-leise", text: "↶ Letzter Schritt zurück", disabled: !gz.schritte.length, onclick: zurueck });

    var tafel = h("div", { class: "bst-teams" }, ctx.teams.map(function (t, i) {
      var k = gz.raus.indexOf(i), platz = n - k, p = platzPunkte(platz), jetzt = gz.phase === "laeuft" && i === gz.dran;
      return h("div", { class: "bst-team" + (k >= 0 && !(gz.phase === "ende" && platz === 1) ? " raus" : "") + (jetzt ? " dran" : ""), style: { "--team": t.farbe } }, [
        h("b", { text: t.name }), h("span", { text: k < 0 ? (jetzt ? "ist dran" : "drin") : platz + ". Platz" + (p ? " · +" + p : "") })]);
    }));

    if (gz.phase === "ende") {
      var sieger = ctx.teams[gz.raus[gz.raus.length - 1]];
      ctx.box.appendChild(h("div", { class: "bst-dran", style: { "--team": sieger.farbe }, text: "🏆 " + sieger.name }));
      ctx.box.appendChild(h("p", { class: "notiz mitte", text: gz.zahl + (gz.zahl === 1 ? " Begriff" : " Begriffe") + " in dieser Runde" }));
      ctx.box.appendChild(tafel);
      ctx.box.appendChild(h("div", { class: "knopf-reihe mitte" }, [
        h("button", { class: "btn btn-primaer", text: "Nächste Runde ▶", onclick: function () { gz.start = (gz.start + 1) % n; zurAuswahl(); } }),
        zurueckKnopf
      ]));
      return;
    }

    var rest = gz.zeit, ende = 0;
    var zeit = h("div", { class: "bst-zeit", text: String(rest) }), balken = h("i"), hinweis = h("p", { class: "notiz mitte", text: "Leertaste = gilt" });
    var giltKnopf = h("button", { class: "btn btn-gross btn-primaer", text: "✓ Gilt, weiter", onclick: gilt });
    var pause = h("button", { class: "btn btn-sekundaer", onclick: function () { if (takt) halt(); else los(); } });
    function zeige() {
      zeit.textContent = String(Math.ceil(rest));
      balken.style.width = 100 * rest / gz.zeit + "%";
      uhrBox.classList.toggle("knapp", rest <= 3);
      pause.textContent = takt ? "❚❚ Pause" : "▶ Zeit läuft weiter";
    }
    function halt() { if (takt) clearInterval(takt); takt = null; zeige(); }
    function los() {
      ende = Date.now() + rest * 1000;
      takt = setInterval(function () {
        var alt = Math.ceil(rest);
        rest = Math.max(0, (ende - Date.now()) / 1000);
        if (Math.ceil(rest) < alt && rest > 0 && rest <= 3) S.ton(660, 0.08);
        if (rest <= 0) {
          halt(); S.gong(); pause.hidden = true;
          giltKnopf.textContent = "Zählt noch"; giltKnopf.className = "btn btn-gross btn-sekundaer";
          rausKnopf.className = "btn btn-gross btn-primaer";
          hinweis.textContent = "Zeit ist um!"; hinweis.className = "bst-um";
        } else zeige();
      }, 80);
      zeige();
    }
    var rausKnopf = h("button", { class: "btn btn-gross btn-sekundaer", text: "✗ Raus", onclick: raus });
    var uhrBox = h("div", { class: "bst-uhr" }, [zeit, h("div", { class: "bst-balken" }, [balken])]);
    ctx.box.appendChild(h("div", { class: "bst-dran", style: { "--team": ctx.teams[gz.dran].farbe }, text: ctx.teams[gz.dran].name }));
    ctx.box.appendChild(uhrBox);
    ctx.box.appendChild(hinweis);
    ctx.box.appendChild(h("div", { class: "knopf-reihe mitte" }, [giltKnopf, rausKnopf, pause, zurueckKnopf]));
    ctx.box.appendChild(tafel);
    taste = function (e) {
      if (e.code !== "Space" || e.repeat || !takt || /^(INPUT|TEXTAREA|BUTTON|A)$/.test(e.target.tagName)) return;
      e.preventDefault(); gilt();
    };
    document.addEventListener("keydown", taste);
    if (starten) los(); else zeige();
    buchstabe.parentNode.scrollIntoView();   // Uhr und Knoepfe ueber der Punkteleiste halten
  };
})();
