/* =========================================================
   Spielstunde - Startseite: Stufe, Satz, Spielauswahl, Teams
   ========================================================= */
(function () {
  "use strict";
  var S = window.SPIELSTUNDE, el = S.el, h = S.h;

  var TEAMNAMEN = ["Füchse", "Raketen", "Kraken", "Blitze", "Pinguine", "Drachen", "Kometen", "Waschbären",
    "Tornados", "Lamas", "Nashörner", "Erdmännchen", "Haie", "Eulen", "Vulkane", "Wikinger", "Ninjas", "Faultiere",
    "Kakteen", "Meteore", "Bisons", "Otter", "Gorillas", "Flamingos"];

  var z = S.laden() || {};
  var neu = {
    stufe: "7-10", satz: 0, auswahl: [], teamAnzahl: 4, quelle: "nummern", anzahlSuS: 24, nummernG: {},
    teams: [], phase: "start", filter: "alle", theme: "stadion"
  };
  Object.keys(neu).forEach(function (k) { if (z[k] === undefined) z[k] = neu[k]; });
  S.zustand = z;

  var klassen = [], klassenGewaehlt = {}, fehlend = {}, tauschAuswahl = null;

  function sichern() { S.speichern(S.zustand); }

  /* ---------- Design: fest "stadion" (keine Auswahl mehr) ---------- */
  var THEME = "stadion";
  z.theme = THEME;
  (z.teams || []).forEach(function (tm, i) { tm.farbe = S.teamFarbe(i, THEME); });

  /* ---------- 1 Stufe ---------- */
  function renderStufen() {
    var box = el("stufenWahl"); box.innerHTML = "";
    S.STUFEN.forEach(function (s) {
      box.appendChild(h("button", {
        class: "stufe-btn" + (z.stufe === s.id ? " aktiv" : ""),
        onclick: function () { z.stufe = s.id; sichern(); renderAlles(); }
      }, [h("span", { class: "stufe-zahl", text: s.kurz }), h("span", { class: "stufe-titel", text: s.titel })]));
    });
  }

  /* ---------- 2 Satz ---------- */
  function renderSatz() {
    var box = el("satzWahl"); box.innerHTML = "";
    S.SATZNAMEN.forEach(function (n, i) {
      box.appendChild(h("button", {
        class: "seg-btn" + (z.satz === i ? " aktiv" : ""),
        text: "Satz " + n + (i === 0 ? " · 1. Turnier" : i === 1 ? " · 2. Turnier" : " · 3. Turnier"),
        onclick: function () { z.satz = i; sichern(); renderAlles(); }
      }));
    });
  }

  /* ---------- 3 Spiele ---------- */
  function renderFilter() {
    var box = el("rubrikFilter"); box.innerHTML = "";
    var rub = [["alle", "Alle", "✨"]].concat(Object.keys(S.RUBRIKEN).map(function (k) { return [k, S.RUBRIKEN[k].titel, S.RUBRIKEN[k].icon]; }));
    rub.push(["folien", "Aus meinen Folien", "📎"]);
    rub.forEach(function (r) {
      box.appendChild(h("button", {
        class: "chip" + (z.filter === r[0] ? " aktiv" : ""),
        onclick: function () { z.filter = r[0]; sichern(); renderFilter(); renderRaster(); }
      }, [r[2] + " " + r[1]]));
    });
  }

  function satzInfo(def) {
    if (def.kategorien) return def.kategorien.filter(function (k) {
      // Buchstabenrunde: ab = Stufenindex; Stirnraten: eine Liste je Stufe
      return def.mechanik === "buchstaben" ? (k.ab || 0) <= S.STUFEN.map(function (s) { return s.id; }).indexOf(z.stufe) : k[z.stufe];
    }).length + " Kategorien";
    if (!def.saetze) return "ohne Fragen";
    var n = S.anzahlSaetze(def, z.stufe);
    if (!n) return "keine Fragen für diese Stufe";
    var r = S.satzFuer(def, z.stufe, z.satz);
    var buchst = S.SATZNAMEN[r.index] || "?";
    return n + (n === 1 ? " Satz" : " Sätze") + (r.index !== z.satz ? " · nimmt " + buchst : "");
  }

  function renderRaster() {
    var box = el("spielRaster"); box.innerHTML = "";
    S.reihenfolge.forEach(function (id) {
      var def = S.spiele[id];
      if (z.filter === "folien" && def.herkunft !== "folien") return;
      if (z.filter !== "alle" && z.filter !== "folien" && def.rubrik !== z.filter) return;
      var pos = z.auswahl.indexOf(id);
      var rub = S.RUBRIKEN[def.rubrik] || { icon: "🎲", titel: "" };
      var kachel = h("button", {
        class: "spiel-kachel rubrik-" + def.rubrik + (pos >= 0 ? " gewaehlt" : ""),
        title: (def.regeln || []).join("\n"),
        onclick: function () {
          var i = z.auswahl.indexOf(id);
          if (i >= 0) z.auswahl.splice(i, 1); else z.auswahl.push(id);
          sichern(); renderRaster(); renderAuswahl(); renderZusammenfassung();
        }
      }, [
        pos >= 0 ? h("span", { class: "kachel-nr", text: String(pos + 1) }) : null,
        h("span", { class: "kachel-icon", text: rub.icon }),
        h("span", { class: "kachel-titel", text: def.titel }),
        h("span", { class: "kachel-meta" }, [
          h("span", { text: "≈ " + (def.dauer || 10) + " min" }),
          h("span", { text: satzInfo(def) })
        ]),
        def.material ? h("span", { class: "kachel-material", title: "Material außer dem Beamer", text: "🧰 " + def.material }) : null,
        def.herkunft === "folien" ? h("span", { class: "kachel-badge", text: "aus deinen Folien" }) : h("span", { class: "kachel-badge neu", text: "neu" })
      ]);
      box.appendChild(kachel);
    });
  }

  function renderAuswahl() {
    var box = el("auswahlLeiste"); box.innerHTML = "";
    if (!z.auswahl.length) { box.appendChild(h("p", { class: "notiz", text: "Noch kein Spiel gewählt – Kacheln antippen, die Reihenfolge ergibt sich aus der Klickfolge." })); return; }
    z.auswahl.forEach(function (id, i) {
      var def = S.spiele[id]; if (!def) return;
      box.appendChild(h("span", { class: "auswahl-pille" }, [
        h("b", { text: (i + 1) + "." }), " " + def.titel,
        h("button", { class: "mini", title: "früher", text: "◀", onclick: function () { schiebe(i, -1); } }),
        h("button", { class: "mini", title: "später", text: "▶", onclick: function () { schiebe(i, 1); } }),
        h("button", { class: "mini", title: "entfernen", text: "✕", onclick: function () { z.auswahl.splice(i, 1); sichern(); renderAlles(); } })
      ]));
    });
  }
  function schiebe(i, d) {
    var j = i + d; if (j < 0 || j >= z.auswahl.length) return;
    var t = z.auswahl[i]; z.auswahl[i] = z.auswahl[j]; z.auswahl[j] = t;
    sichern(); renderRaster(); renderAuswahl();
  }
  el("zufallBtn").addEventListener("click", function () {
    var pool = S.reihenfolge.filter(function (id) {
      var d = S.spiele[id];
      return !d.saetze || S.anzahlSaetze(d, z.stufe) > 0;
    });
    // je Rubrik hoechstens zwei, damit es abwechslungsreich bleibt
    var proRubrik = {}, wahl = [];
    S.mischen(pool).forEach(function (id) {
      var r = S.spiele[id].rubrik;
      if (wahl.length < 6 && (proRubrik[r] || 0) < 2) { wahl.push(id); proRubrik[r] = (proRubrik[r] || 0) + 1; }
    });
    z.auswahl = wahl; sichern(); renderAlles();
  });
  el("leerenBtn").addEventListener("click", function () { z.auswahl = []; sichern(); renderAlles(); });

  /* ---------- 4 Teams ---------- */
  function teamNamenZiehen(n) { return S.mischen(TEAMNAMEN).slice(0, n); }

  function teamsGrundgeruest() {
    var n = z.teamAnzahl, alt = z.teams || [], namen = teamNamenZiehen(n);
    var t = [];
    for (var i = 0; i < n; i++) {
      t.push({
        name: (alt[i] && alt[i].name) || namen[i],
        farbe: S.teamFarbe(i, z.theme),
        punkte: 0, mitglieder: (alt[i] && alt[i].mitglieder) || [], quelle: z.quelle
      });
    }
    z.teams = t;
  }

  function renderTeamAnzahl() { el("teamAnzahl").textContent = z.teamAnzahl; }
  el("teamMinus").addEventListener("click", function () { if (z.teamAnzahl > 2) { z.teamAnzahl--; teamsNachAnzahl(); } });
  el("teamPlus").addEventListener("click", function () { if (z.teamAnzahl < 8) { z.teamAnzahl++; teamsNachAnzahl(); } });
  function teamsNachAnzahl() {
    z.teams = (z.teams || []).slice(0, z.teamAnzahl).map(function (t) { t.mitglieder = []; return t; });
    teamsGrundgeruest(); el("auslosenHinweis").textContent = "";
    sichern(); renderTeamAnzahl(); renderTeams(); renderZusammenfassung();
  }

  function renderQuelle() {
    document.querySelectorAll("#quelleWahl .seg-btn").forEach(function (b) {
      b.classList.toggle("aktiv", b.getAttribute("data-quelle") === z.quelle);
    });
    el("quelleNummern").hidden = z.quelle !== "nummern";
    el("quelleKlasse").hidden = z.quelle !== "klasse";
    el("auslosenBtn").hidden = z.quelle === "ohne";
  }
  document.querySelectorAll("#quelleWahl .seg-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      z.quelle = b.getAttribute("data-quelle");
      z.teams.forEach(function (t) { t.mitglieder = []; t.quelle = z.quelle; });
      el("auslosenHinweis").textContent = "";
      sichern(); renderQuelle(); renderTeams();
    });
  });

  /* Nummern */
  function renderNummern() {
    var box = el("nummernRaster"); box.innerHTML = "";
    for (var i = 1; i <= z.anzahlSuS; i++) {
      (function (nr) {
        var g = z.nummernG[nr] || "";
        box.appendChild(h("button", {
          class: "nummer g-" + (g || "x"),
          title: "Geschlecht antippen",
          onclick: function () {
            var reihe = ["", "m", "w"], k = (reihe.indexOf(z.nummernG[nr] || "") + 1) % 3;
            if (reihe[k]) z.nummernG[nr] = reihe[k]; else delete z.nummernG[nr];
            sichern(); renderNummern();
          }
        }, [h("b", { text: String(nr) }), g ? h("small", { text: g }) : null]));
      })(i);
    }
  }
  el("anzahlSuS").addEventListener("input", function () {
    var v = parseInt(this.value, 10);
    if (v >= 2 && v <= 40) { z.anzahlSuS = v; sichern(); renderNummern(); }
  });

  /* Klassenordner */
  el("ordnerBtn").addEventListener("click", function () { el("ordnerInput").click(); });
  el("ordnerInput").addEventListener("change", function (e) {
    var dateien = e.target.files;
    if (!dateien || !dateien.length) return;
    S.teams.ordnerLesen(dateien).then(function (liste) {
      klassen = liste.filter(function (k) { return k.personen.length; });
      klassenGewaehlt = {}; fehlend = {};
      el("ordnerStatus").textContent = klassen.length + " Klassen gefunden. Klasse antippen:";
      renderKlassen();
    });
  });
  function renderKlassen() {
    var box = el("klassenChips"); box.innerHTML = "";
    klassen.forEach(function (k) {
      box.appendChild(h("button", {
        class: "chip" + (klassenGewaehlt[k.id] ? " aktiv" : ""),
        onclick: function () { klassenGewaehlt[k.id] = !klassenGewaehlt[k.id]; renderKlassen(); }
      }, [k.id + " (" + k.personen.length + ")"]));
    });
    var personen = aktuellePersonenKlasse(true);
    el("anwesenheit").hidden = !personen.length;
    var pr = el("personenRaster"); pr.innerHTML = "";
    personen.forEach(function (p) {
      pr.appendChild(h("button", {
        class: "nummer person" + (fehlend[p.id] ? " fehlt" : ""),
        onclick: function () { fehlend[p.id] = !fehlend[p.id]; renderKlassen(); }
      }, [p.label]));
    });
  }
  function aktuellePersonenKlasse(mitFehlenden) {
    var p = [];
    klassen.forEach(function (k) { if (klassenGewaehlt[k.id]) p = p.concat(k.personen); });
    return mitFehlenden ? p : p.filter(function (x) { return !fehlend[x.id]; });
  }

  /* Auslosen */
  el("auslosenBtn").addEventListener("click", function () {
    var personen;
    if (z.quelle === "nummern") {
      personen = [];
      for (var i = 1; i <= z.anzahlSuS; i++) personen.push({ id: "n" + i, label: String(i), geschlecht: z.nummernG[i] || null, nr: i });
    } else {
      personen = aktuellePersonenKlasse(false);
      if (!personen.length) { el("auslosenHinweis").textContent = "Erst Klassenordner wählen und eine Klasse antippen."; return; }
    }
    if (personen.length < z.teamAnzahl) { el("auslosenHinweis").textContent = "Weniger Personen als Teams."; return; }
    var erg = S.teams.auslosen(personen, z.teamAnzahl);
    teamsGrundgeruest();
    erg.gruppen.forEach(function (g, i) {
      if (z.quelle === "nummern") g.sort(function (a, b) { return a.nr - b.nr; });
      z.teams[i].mitglieder = g.map(function (p) { return { label: p.label, g: p.geschlecht || "" }; });
      z.teams[i].quelle = z.quelle;
    });
    el("auslosenHinweis").textContent = !erg.mitGeschlecht ? "" :
      erg.einzeln === 0 ? "✅ Kein Geschlecht ist allein in einem Team." :
      "⚠️ " + erg.einzeln + "× ließ sich ein allein vertretenes Geschlecht nicht vermeiden.";
    S.ding(); sichern(); renderTeams(true); renderZusammenfassung();
  });
  el("namenBtn").addEventListener("click", function () {
    var namen = teamNamenZiehen(z.teams.length);
    z.teams.forEach(function (t, i) { t.name = namen[i]; });
    sichern(); renderTeams();
  });

  function renderTeams(animiert) {
    if (!z.teams || z.teams.length !== z.teamAnzahl) teamsGrundgeruest();
    var box = el("teamKarten"); box.innerHTML = "";
    z.teams.forEach(function (t, ti) {
      var liste = h("div", { class: "team-mitglieder" });
      (t.mitglieder || []).forEach(function (m, mi) {
        var gewaehlt = tauschAuswahl && tauschAuswahl[0] === ti && tauschAuswahl[1] === mi;
        liste.appendChild(h("button", {
          class: "mitglied" + (gewaehlt ? " tausch" : "") + (m.g ? " g-" + m.g : ""),
          title: "Antippen, dann eine zweite Person antippen: tauschen",
          style: animiert ? { animationDelay: (mi * 90 + ti * 40) + "ms" } : null,
          onclick: function () { tausche(ti, mi); }
        }, [t.quelle === "nummern" ? "Nr. " + m.label : m.label]));
      });
      box.appendChild(h("div", { class: "team-karte" + (animiert ? " neu-gelost" : ""), style: { "--team": t.farbe } }, [
        h("input", {
          class: "team-name", value: t.name, "aria-label": "Teamname",
          oninput: function () { t.name = this.value; sichern(); }
        }),
        liste,
        !(t.mitglieder || []).length ? h("p", { class: "notiz", text: z.quelle === "ohne" ? "Teams bilden sich selbst." : "Noch nicht ausgelost." }) : null
      ]));
    });
  }
  function tausche(ti, mi) {
    if (!tauschAuswahl) { tauschAuswahl = [ti, mi]; renderTeams(); return; }
    var a = tauschAuswahl; tauschAuswahl = null;
    if (a[0] !== ti || a[1] !== mi) {
      var x = z.teams[a[0]].mitglieder[a[1]];
      z.teams[a[0]].mitglieder[a[1]] = z.teams[ti].mitglieder[mi];
      z.teams[ti].mitglieder[mi] = x;
      sichern();
    }
    renderTeams();
  }

  /* ---------- Zusammenfassung + Start ---------- */
  function renderZusammenfassung() {
    var min = z.auswahl.reduce(function (s, id) { return s + ((S.spiele[id] && S.spiele[id].dauer) || 10); }, 0);
    var stufe = S.STUFEN.filter(function (s) { return s.id === z.stufe; })[0];
    el("zusammenfassung").innerHTML =
      "<b>" + z.auswahl.length + " Spiele</b> · ca. " + min + " min · " + S.esc(stufe ? stufe.titel : "") +
      " · Satz " + S.SATZNAMEN[z.satz] + " · " + z.teamAnzahl + " Teams";
    // Material ausser dem Beamer fuer die gewaehlten Spiele
    var mat = z.auswahl.filter(function (id) { return S.spiele[id] && S.spiele[id].material; });
    if (mat.length) {
      el("zusammenfassung").innerHTML += '<div class="material-liste">🧰 <b>Zusätzlich zum Beamer:</b> ' +
        mat.map(function (id) { var d = S.spiele[id]; return "<span><i>" + S.esc(d.titel) + ":</i> " + S.esc(d.material) + "</span>"; }).join(" · ") +
        "</div>";
    }
    el("startBtn").disabled = !z.auswahl.length;
    // feste Fussleiste waechst mit der Materialliste: Platz unten freihalten
    var fuss = document.querySelector(".start-fuss"), haupt = document.querySelector(".start-main");
    if (fuss && haupt) haupt.style.paddingBottom = Math.max(140, fuss.offsetHeight + 30) + "px";
  }

  el("startBtn").addEventListener("click", function () {
    if (!z.auswahl.length) return;
    if (!z.teams || z.teams.length !== z.teamAnzahl) teamsGrundgeruest();
    S.turnier.neu();
  });

  /* ---------- Fortsetzen ---------- */
  function renderFortsetzen() {
    el("fortsetzenHinweis").hidden = !(z.phase === "turnier" && z.lauf);
  }
  el("fortsetzenBtn").addEventListener("click", function () { S.turnier.zeigen(); });
  el("verwerfenBtn").addEventListener("click", function () {
    z.phase = "start"; z.lauf = null; z.teams.forEach(function (t) { t.punkte = 0; });
    sichern(); renderFortsetzen();
  });

  function renderAlles() {
    renderStufen(); renderSatz(); renderFilter(); renderRaster(); renderAuswahl();
    renderTeamAnzahl(); renderQuelle(); renderNummern(); renderTeams(); renderZusammenfassung(); renderFortsetzen();
  }

  S.start = {
    zeigen: function () {
      el("turnier").hidden = true; el("startseite").hidden = false;
      document.body.classList.remove("im-turnier");
      renderAlles(); window.scrollTo(0, 0);
    }
  };

  el("anzahlSuS").value = z.anzahlSuS;
  renderAlles();
  if (z.phase === "turnier" && z.lauf && location.hash === "#turnier") S.turnier.zeigen();
})();
