/* =========================================================
   Spielstunde - Zeichenflaeche (Stift, Finger, Maus)
   S.zeichenflaeche(opts) -> Element mit Werkzeugleiste + Canvas
   S.zeichnenOeffnen()    -> Vollbild-Zeichenflaeche als Overlay
   Striche werden relativ (0..1) gespeichert, damit Groessenwechsel nichts verzerren.
   ========================================================= */
(function () {
  "use strict";
  var S = window.SPIELSTUNDE, h = S.h;

  var FARBEN = ["#111111", "#e53935", "#1e63d6", "#1f9d4a", "#f59e0b", "#8e44ad"];
  var DICKEN = [{ n: "fein", w: 0.004 }, { n: "mittel", w: 0.009 }, { n: "dick", w: 0.02 }];

  function zeichenflaeche(opts) {
    opts = opts || {};
    var zustand = { farbe: FARBEN[0], dicke: 1, radierer: false };
    var striche = [], aktiv = null;

    var canvas = h("canvas", { class: "zf-canvas" });
    var ctx = canvas.getContext("2d");
    var rahmen = h("div", { class: "zf-rahmen" }, [canvas]);

    function groesse() {
      var r = rahmen.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
      if (!r.width || !r.height) return;
      canvas.width = Math.round(r.width * dpr); canvas.height = Math.round(r.height * dpr);
      canvas.style.width = r.width + "px"; canvas.style.height = r.height + "px";
      allesZeichnen();
    }
    function basis() { return Math.min(canvas.width, canvas.height); }

    function strichZeichnen(s) {
      var W = canvas.width, H = canvas.height, b = basis();
      ctx.save();
      ctx.globalCompositeOperation = s.radierer ? "destination-out" : "source-over";
      ctx.strokeStyle = s.farbe; ctx.fillStyle = s.farbe;
      ctx.lineCap = "round"; ctx.lineJoin = "round";
      var p = s.punkte;
      if (p.length === 1) {
        ctx.beginPath(); ctx.arc(p[0][0] * W, p[0][1] * H, s.w * b * (s.radierer ? 3 : 1) / 2, 0, 7); ctx.fill();
      } else {
        for (var i = 1; i < p.length; i++) {
          ctx.beginPath();
          ctx.lineWidth = s.w * b * (s.radierer ? 3 : 1) * (0.6 + 0.8 * (p[i][2] || 0.5));
          ctx.moveTo(p[i - 1][0] * W, p[i - 1][1] * H);
          ctx.lineTo(p[i][0] * W, p[i][1] * H);
          ctx.stroke();
        }
      }
      ctx.restore();
    }
    function allesZeichnen() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      striche.forEach(strichZeichnen);
    }

    function punkt(e) {
      var r = canvas.getBoundingClientRect();
      var druck = e.pointerType === "pen" && e.pressure ? e.pressure : 0.5;
      return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, druck];
    }
    canvas.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      aktiv = { farbe: zustand.farbe, w: DICKEN[zustand.dicke].w, radierer: zustand.radierer, punkte: [punkt(e)] };
      striche.push(aktiv); strichZeichnen(aktiv);
    });
    canvas.addEventListener("pointermove", function (e) {
      if (!aktiv) return;
      var ev = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      if (!ev.length) ev = [e];
      ev.forEach(function (x) { aktiv.punkte.push(punkt(x)); });
      // nur das neue Stueck zeichnen
      var p = aktiv.punkte, teil = { farbe: aktiv.farbe, w: aktiv.w, radierer: aktiv.radierer, punkte: p.slice(Math.max(0, p.length - ev.length - 1)) };
      strichZeichnen(teil);
    });
    ["pointerup", "pointercancel"].forEach(function (n) {
      canvas.addEventListener(n, function () { aktiv = null; });
    });

    function leeren() { striche = []; allesZeichnen(); }
    function zurueck() { striche.pop(); allesZeichnen(); }

    var farbKnoepfe = FARBEN.map(function (f) {
      var b = h("button", { class: "zf-farbe", style: { background: f }, title: "Farbe", onclick: function () {
        zustand.farbe = f; zustand.radierer = false; markieren();
      } });
      b._farbe = f; return b;
    });
    var dickeKnoepfe = DICKEN.map(function (d, i) {
      var b = h("button", { class: "zf-dicke", title: d.n, onclick: function () { zustand.dicke = i; markieren(); } },
        [h("i", { style: { width: (6 + i * 7) + "px", height: (6 + i * 7) + "px" } })]);
      return b;
    });
    var radierer = h("button", { class: "btn btn-leise zf-btn", text: "Radierer", onclick: function () { zustand.radierer = !zustand.radierer; markieren(); } });
    function markieren() {
      farbKnoepfe.forEach(function (b) { b.classList.toggle("an", !zustand.radierer && b._farbe === zustand.farbe); });
      dickeKnoepfe.forEach(function (b, i) { b.classList.toggle("an", i === zustand.dicke); });
      radierer.classList.toggle("an", zustand.radierer);
    }
    markieren();

    var leiste = h("div", { class: "zf-leiste" }, [
      h("div", { class: "zf-gruppe" }, farbKnoepfe),
      h("div", { class: "zf-gruppe" }, dickeKnoepfe),
      radierer,
      h("button", { class: "btn btn-leise zf-btn", text: "↶ Zurück", onclick: zurueck }),
      h("button", { class: "btn btn-leise zf-btn", text: "Leeren", onclick: leeren })
    ].concat(opts.extra || []));

    var wurzel = h("div", { class: "zeichenflaeche" + (opts.vollbild ? " vollbild" : "") }, [leiste, rahmen]);
    if (opts.hoehe) rahmen.style.height = opts.hoehe;

    var ro = window.ResizeObserver ? new ResizeObserver(groesse) : null;
    if (ro) ro.observe(rahmen); else window.addEventListener("resize", groesse);
    setTimeout(groesse, 0);

    wurzel.leeren = leeren;
    return wurzel;
  }

  /* ---------- Vollbild-Overlay fuer alle Spiele ---------- */
  function zeichnenOeffnen() {
    var alt = document.getElementById("zeichenOverlay");
    if (alt) { alt.remove(); }
    var ov = h("div", { class: "zeichen-overlay", id: "zeichenOverlay" });
    var zu = h("button", { class: "btn btn-primaer zf-btn", text: "Fertig", onclick: function () { ov.remove(); } });
    ov.appendChild(zeichenflaeche({ vollbild: true, extra: [h("span", { class: "zf-luecke" }), zu] }));
    document.body.appendChild(ov);
  }

  S.zeichenflaeche = zeichenflaeche;
  S.zeichnenOeffnen = zeichnenOeffnen;
})();
