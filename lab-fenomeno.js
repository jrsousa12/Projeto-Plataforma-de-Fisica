/* Aba "Fenômeno" do laboratório de ondas: a cena acontece e o gráfico é desenhado ao mesmo tempo.
   Eco: t = 2·d / v (o ouvido só separa o eco do grito com 0,1 s ou mais, por isso d ≥ 17 m).
   Trovão: a luz chega quase na hora; o som leva t = d / v. Período: T = 1 / f. v = 340 m/s. */
(function () {
  "use strict";
  var V = 340;
  var br = function (n, k) {
    return (k === undefined ? String(n) : n.toFixed(k)).replace(".", ",");
  };
  var CEN = {
    eco: {
      nome: "Eco",
      texto: "Você grita diante de um paredão. O som vai até ele, volta, e só então você ouve o eco.",
      ctl: { rot: "Distância até o paredão", min: 17, max: 340, passo: 1, val: 170, un: "m" },
      dur: function (d) { return (2 * d) / V; },
      eixo: function (d) { return { max: 2 * d, rot: "distância percorrida pelo som (m)" }; },
      y: function (d, t) { return V * t; },
      ler: function (d, t, fim) {
        return fim
          ? "O eco chega em t = 2 · d / v = 2 · " + d + " / 340 = " + br((2 * d) / V, 2) + " s"
          : "t = " + br(t, 2) + " s · o som já percorreu " + Math.round(V * t) + " m";
      },
    },
    trovao: {
      nome: "Trovão",
      texto: "O raio cai longe. A luz chega quase na hora; o som do trovão vem a 340 m/s.",
      ctl: { rot: "Distância do raio", min: 340, max: 3400, passo: 10, val: 1700, un: "m" },
      dur: function (d) { return d / V; },
      eixo: function (d) { return { max: d, rot: "distância do som até o raio (m)" }; },
      y: function (d, t) { return V * t; },
      ler: function (d, t, fim) {
        return fim
          ? "O trovão chega em t = d / v = " + d + " / 340 = " + br(d / V, 1) + " s"
          : "t = " + br(t, 1) + " s · o som está a " + Math.round(V * t) + " m do raio";
      },
    },
    periodo: {
      nome: "Período",
      texto: "Um ponto vibra para cima e para baixo. O gráfico mostra a posição dele com o passar do tempo.",
      ctl: { rot: "Frequência", min: 0.5, max: 3, passo: 0.5, val: 1, un: "Hz" },
      dur: function () { return 3; },
      eixo: function () { return { max: 1, min: -1, rot: "posição" }; },
      y: function (f, t) { return Math.sin(2 * Math.PI * f * t); },
      ler: function (f, t, fim) {
        return "f = " + br(f) + " Hz · T = 1 / f = " + br(1 / f, 2) + " s" + (fim ? " · " + Math.round(3 * f) + " oscilações em 3 s" : "");
      },
    },
  };

  /* desenha a cena (pessoa e paredão, raio e pessoa, ou ponto que vibra) no instante t */
  function cena(c, P, k, v, t) {
    var g = c.ctx, W = c.W, chao = c.H - 18, xA = 34, xB = W - 34;
    var boneco = function (x) {
      g.fillStyle = g.strokeStyle = P.ponto;
      g.lineWidth = 3;
      g.beginPath(); g.arc(x, chao - 34, 8, 0, 2 * Math.PI); g.fill();
      g.beginPath(); g.moveTo(x, chao - 26); g.lineTo(x, chao); g.stroke();
    };
    g.clearRect(0, 0, W, c.H);
    L().eixo(c, P, chao);
    if (k === "periodo") {
      var A = (chao - 16) / 2 - 6, yc = (chao + 8) / 2;
      g.setLineDash([4, 4]); g.strokeStyle = P.grade; g.lineWidth = 1;
      g.beginPath(); g.moveTo(W / 2, yc - A - 4); g.lineTo(W / 2, yc + A + 4); g.stroke(); g.setLineDash([]);
      g.fillStyle = P.ponto; g.beginPath(); g.arc(W / 2, yc - A * CEN.periodo.y(v, t), 10, 0, 2 * Math.PI); g.fill();
      return;
    }
    var d = V * t, volta = k === "eco" && d > v, pos = volta ? 2 * v - d : d;
    if (k === "eco") {
      boneco(xA);
      g.fillStyle = P.texto; g.fillRect(xB, chao - 70, 12, 70);
    } else {
      g.strokeStyle = P.ponto; g.globalAlpha = t < 0.15 * CEN.trovao.dur(v) ? 1 : 0.35; g.lineWidth = 3;
      g.beginPath(); g.moveTo(xA + 6, 8); g.lineTo(xA - 6, chao / 2); g.lineTo(xA + 4, chao / 2); g.lineTo(xA - 8, chao); g.stroke();
      g.globalAlpha = 1;
      boneco(xB);
    }
    var x = xA + 14 + (xB - xA - 28) * Math.min(1, pos / v); /* frente de onda (arcos), virada quando volta */
    g.strokeStyle = P.onda; g.lineWidth = 3;
    for (var i = 0; i < 3; i++) {
      g.globalAlpha = 1 - i * 0.3;
      g.beginPath(); g.arc(x + (volta ? i * 7 : -i * 7), chao - 34, 14, -Math.PI / 3, Math.PI / 3, volta); g.stroke();
    }
    g.globalAlpha = 1;
    g.fillStyle = P.texto; g.font = "12px system-ui, sans-serif"; g.textAlign = "center";
    g.fillText(v + " m", (xA + xB) / 2, chao + 14);
  }

  /* gráfico desenhado de 0 até o instante t */
  function grafico(c, P, C, v, t, T) {
    var g = c.ctx, W = c.W, H = c.H, ml = 40, mt = 12, iw = W - ml - 12, ih = H - mt - 22;
    var e = C.eixo(v), ymin = e.min || 0;
    var gx = function (s) { return ml + (s / T) * iw; }, gy = function (y) { return mt + ih - ((y - ymin) / (e.max - ymin)) * ih; };
    g.clearRect(0, 0, W, H);
    g.strokeStyle = P.grade; g.lineWidth = 1;
    g.beginPath(); g.moveTo(ml, mt); g.lineTo(ml, mt + ih); g.lineTo(ml + iw, mt + ih); g.stroke();
    if (ymin < 0) { g.beginPath(); g.moveTo(ml, gy(0)); g.lineTo(ml + iw, gy(0)); g.stroke(); }
    g.fillStyle = P.texto; g.font = "11px system-ui, sans-serif";
    g.textAlign = "right"; g.fillText(ymin < 0 ? "" : String(e.max), ml - 4, mt + 9);
    g.fillText(br(T, T < 10 ? 2 : 1) + " s", ml + iw, H - 6);
    g.textAlign = "left"; g.fillText(e.rot, ml + 4, mt + 9); g.fillText("0", ml, H - 6);
    g.strokeStyle = P.onda; g.lineWidth = 2.5; g.lineJoin = "round";
    g.beginPath();
    for (var i = 0; i <= 160; i++) {
      var s = (t * i) / 160;
      i ? g.lineTo(gx(s), gy(C.y(v, s))) : g.moveTo(gx(s), gy(C.y(v, s)));
    }
    g.stroke();
    g.fillStyle = P.ponto; g.beginPath(); g.arc(gx(t), gy(C.y(v, t)), 5, 0, 2 * Math.PI); g.fill();
  }

  function L() {
    return window.LabOndas;
  }

  L().aba({
    id: "fen",
    nome: "Fenômeno",
    ordem: 4,
    montar: function (area, Lab) {
      var st = { k: "eco", v: CEN.eco.ctl.val, t: 0, raf: 0 },
        quieto = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      area.innerHTML =
        '<div class="seg lab-modos" role="group" aria-label="Fenômeno">' +
        Object.keys(CEN).map(function (k) {
          return '<button type="button" data-cen="' + k + '">' + CEN[k].nome + "</button>";
        }).join("") +
        '</div><p class="lab-txt" id="lab-ftx"></p>' +
        '<canvas class="lab-cv" id="lab-fc" aria-label="Cena do fenômeno"></canvas>' +
        '<canvas class="lab-cv graf" id="lab-fg" aria-label="Gráfico desenhado com o passar do tempo"></canvas>' +
        '<p class="lab-leg" id="lab-fler" role="status" aria-live="polite"></p>' +
        '<div class="lab-ctl"><label for="lab-fv"><span id="lab-frot"></span>: <b id="lab-fvt"></b></label><input type="range" id="lab-fv"></div>' +
        '<div class="lab-bts"><button type="button" class="btn" id="lab-fplay">▶ Reproduzir</button></div>';
      var $ = function (id) { return area.querySelector("#" + id); };
      var cc = Lab.canvas($("lab-fc")), cg = Lab.canvas($("lab-fg")), sl = $("lab-fv");
      function desenhar() {
        var C = CEN[st.k], T = C.dur(st.v), t = Math.min(st.t, T), P = Lab.paleta();
        if (!cc.W || !cg.W) return;
        cena(cc, P, st.k, st.v, t);
        grafico(cg, P, C, st.v, t, T);
        $("lab-fler").textContent = C.ler(st.v, t, t >= T - 1e-9);
      }
      function parar() {
        cancelAnimationFrame(st.raf);
        st.raf = 0;
        $("lab-fplay").textContent = "▶ Reproduzir";
      }
      function configurar() {
        var C = CEN[st.k];
        $("lab-ftx").textContent = C.texto;
        $("lab-frot").textContent = C.ctl.rot;
        sl.min = C.ctl.min; sl.max = C.ctl.max; sl.step = C.ctl.passo; sl.value = st.v;
        $("lab-fvt").textContent = br(st.v) + " " + C.ctl.un;
        area.querySelectorAll("[data-cen]").forEach(function (b) {
          b.className = b.getAttribute("data-cen") === st.k ? "on" : "";
        });
        parar();
        st.t = quieto ? C.dur(st.v) : 0;
        desenhar();
      }
      $("lab-fplay").onclick = function () {
        var T = CEN[st.k].dur(st.v), ini = performance.now(), esc = T / Math.min(4, Math.max(2, T)); /* 2 a 4 s na tela; o relógio mostra o tempo real */
        if (st.raf) return parar();
        if (quieto) { st.t = T; return desenhar(); }
        this.textContent = "⏸ Pausar";
        (function quadro(agora) {
          st.t = ((agora - ini) / 1000) * esc;
          desenhar();
          if (st.t < T) st.raf = requestAnimationFrame(quadro);
          else parar();
        })(ini);
      };
      sl.oninput = function () { st.v = +sl.value; configurar(); };
      area.querySelectorAll("[data-cen]").forEach(function (b) {
        b.onclick = function () { st.k = b.getAttribute("data-cen"); st.v = CEN[st.k].ctl.val; configurar(); };
      });
      configurar();
      var solta = Lab.aoRedimensionar(function () { cc.ajustar(); cg.ajustar(); desenhar(); });
      return function () { parar(); solta(); };
    },
  });
})();
