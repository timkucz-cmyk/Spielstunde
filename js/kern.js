/* =========================================================
   Spielstunde - Kern: Registry, Zustand, Speichern, Helfer
   Kein Modul, kein Build: laeuft per Doppelklick und auf GitHub Pages.
   ========================================================= */
(function () {
  "use strict";

  var STUFEN = [
    { id: "5-6", titel: "Klasse 5–6", kurz: "5–6" },
    { id: "7-10", titel: "Klasse 7–10", kurz: "7–10" },
    { id: "11-13", titel: "Oberstufe 11–13", kurz: "11–13" }
  ];
  var RUBRIKEN = {
    wissen:   { titel: "Wissen",   icon: "💡" },
    bilder:   { titel: "Bilder",   icon: "🖼️" },
    musik:    { titel: "Musik",    icon: "🎵" },
    kreativ:  { titel: "Kreativ",  icon: "🎭" },
    bewegung: { titel: "Bewegung", icon: "🏃" },
    party:    { titel: "Party",    icon: "🥤" }
  };
  var TEAMFARBEN = ["#e4572e", "#2e86ab", "#f2a541", "#3bb273", "#8e5bd8", "#e84393", "#17a2b8", "#7a7a7a"];
  // Designs mit eigenen Teamfarben (Stadion: Neon-Palette aus dem Feinschliff)
  var TEAMFARBEN_THEMA = {
    stadion: ["#ff3ea5", "#00e5ff", "#c6ff3d", "#ff9f1c", "#a970ff", "#ff4b4b", "#3dffb5", "#fff14d"]
  };
  function teamFarbe(i, theme) {
    var liste = TEAMFARBEN_THEMA[theme] || TEAMFARBEN;
    return liste[i % liste.length];
  }
  var SATZNAMEN = ["A", "B", "C"];

  var spiele = {};
  var reihenfolge = [];

  function spiel(def) {
    if (!def || !def.id) return;
    if (!spiele[def.id]) reihenfolge.push(def.id);
    spiele[def.id] = def;
  }

  /* Satz fuer Stufe holen; fehlt der Wunschsatz, wird reihum ausgewichen */
  function satzFuer(def, stufe, satzIndex) {
    if (!def.saetze) return { eintraege: null, index: -1 };
    var liste = def.saetze[stufe] || def.saetze.alle || null;
    if (!liste) {
      // naechstliegende Stufe nehmen
      var ids = STUFEN.map(function (s) { return s.id; });
      var i = ids.indexOf(stufe);
      var probe = [ids[i + 1], ids[i - 1], ids[i + 2], ids[i - 2]];
      for (var k = 0; k < probe.length && !liste; k++) if (probe[k] && def.saetze[probe[k]]) liste = def.saetze[probe[k]];
    }
    liste = (liste || []).filter(function (s) { return s && s.length; });
    if (!liste.length) return { eintraege: [], index: -1 };
    var idx = satzIndex % liste.length;
    return { eintraege: liste[idx], index: idx, anzahl: liste.length };
  }

  function anzahlSaetze(def, stufe) {
    if (!def.saetze) return 0;
    var liste = def.saetze[stufe] || def.saetze.alle || [];
    return liste.filter(function (s) { return s && s.length; }).length;
  }

  /* ---------- Speichern ---------- */
  var KEY = "spielstunde_v1";
  var SKEY = "spielstunde_namen_v1"; // Namen nur in sessionStorage (Datenschutz)

  function laden() {
    try {
      var z = JSON.parse(localStorage.getItem(KEY) || "null");
      if (z) {
        var namen = JSON.parse(sessionStorage.getItem(SKEY) || "null");
        if (namen && z.teams) z.teams.forEach(function (t, i) { if (namen[i]) t.mitglieder = namen[i]; });
      }
      return z;
    } catch (e) { return null; }
  }
  function speichern(z) {
    try {
      var kopie = JSON.parse(JSON.stringify(z));
      var namen = [];
      (kopie.teams || []).forEach(function (t, i) {
        namen[i] = t.mitglieder || [];
        if (t.quelle === "klasse") t.mitglieder = []; // Klarnamen nicht dauerhaft speichern
      });
      localStorage.setItem(KEY, JSON.stringify(kopie));
      sessionStorage.setItem(SKEY, JSON.stringify(namen));
    } catch (e) { /* voll oder gesperrt */ }
  }
  function loeschen() {
    localStorage.removeItem(KEY);
    sessionStorage.removeItem(SKEY);
  }

  /* ---------- Helfer ---------- */
  function el(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function h(tag, attrs, kinder) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === "class") e.className = v;
      else if (k === "html") e.innerHTML = v;
      else if (k === "text") e.textContent = v;
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), v);
      else if (k === "style" && typeof v === "object") Object.keys(v).forEach(function (s) {
        if (s.slice(0, 2) === "--") e.style.setProperty(s, v[s]); else e.style[s] = v[s];
      });
      else e.setAttribute(k, v === true ? "" : v);
    });
    (kinder || []).forEach(function (k) {
      if (k == null || k === false) return;
      e.appendChild(typeof k === "string" ? document.createTextNode(k) : k);
    });
    return e;
  }
  function mischen(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function fmt(sek) {
    sek = Math.max(0, Math.ceil(sek));
    var m = Math.floor(sek / 60), s = sek % 60;
    return m + ":" + (s < 10 ? "0" : "") + s;
  }

  var audioCtx = null;
  function ton(freq, dauer, art) {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      var o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = art || "sine"; o.frequency.value = freq || 880;
      g.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.25, audioCtx.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + (dauer || 0.25));
      o.connect(g); g.connect(audioCtx.destination);
      o.start(); o.stop(audioCtx.currentTime + (dauer || 0.25) + 0.05);
    } catch (e) { /* kein Audio */ }
  }
  function gong() { ton(523, 0.35); setTimeout(function () { ton(392, 0.6); }, 250); }
  function ding() { ton(988, 0.18, "triangle"); setTimeout(function () { ton(1319, 0.3, "triangle"); }, 120); }

  function vorlesen(text) {
    if (!("speechSynthesis" in window)) return false;
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = "de-DE"; u.rate = 0.95;
    var stimmen = window.speechSynthesis.getVoices().filter(function (v) { return /^de/i.test(v.lang); });
    if (stimmen.length) u.voice = stimmen[0];
    window.speechSynthesis.speak(u);
    return true;
  }

  window.SPIELSTUNDE = {
    STUFEN: STUFEN, RUBRIKEN: RUBRIKEN, TEAMFARBEN: TEAMFARBEN, teamFarbe: teamFarbe,SATZNAMEN: SATZNAMEN,
    spiel: spiel, spiele: spiele, reihenfolge: reihenfolge,
    satzFuer: satzFuer, anzahlSaetze: anzahlSaetze,
    laden: laden, speichern: speichern, loeschen: loeschen,
    el: el, esc: esc, h: h, mischen: mischen, fmt: fmt,
    ton: ton, gong: gong, ding: ding, vorlesen: vorlesen
  };
})();
