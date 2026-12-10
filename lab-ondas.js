/* Laboratório de ondas (quiz Ondas; trazido do app Ondulatória): painel com abas e peças comuns.
   Cada aba fica em lab-<aba>.js e se registra com LabOndas.aba({ id, nome, ordem, montar }).
   montar(area, L) desenha a aba e devolve uma função que a desliga (para sons, laços e microfone). */
(function () {
  "use strict";
  var L = (window.LabOndas = window.LabOndas || { abas: [] });
  if (window.QUIZZES && window.QUIZZES.onda) window.QUIZZES.onda.lab = true; /* mostra o botão no quiz Ondas */

  L.aba = function (a) {
    L.abas.push(a);
    L.abas.sort(function (x, y) {
      return x.ordem - y.ordem;
    });
  };

  /* Cores do tema atual (estilo-lab.css), para o desenho acompanhar o claro/escuro. */
  L.paleta = function () {
    var cs = getComputedStyle(document.documentElement);
    var v = function (n, d) {
      return cs.getPropertyValue(n).trim() || d;
    };
    return {
      onda: v("--lab-onda", "#0891b2"),
      suave: v("--lab-suave", "rgba(8,145,178,.35)"),
      ponto: v("--lab-ponto", "#ea580c"),
      ventre: v("--lab-ventre", "#dc2626"),
      grade: v("--line", "#e4e4e7"),
      texto: v("--muted", "#71717a"),
      fundo: v("--surface", "#fff"),
      meio: { ar: v("--lab-ar", "#0ea5e9"), agua: v("--lab-agua", "#2563eb"), aco: v("--lab-aco", "#64748b") },
    };
  };

  /* Canvas nítido em telas de alta densidade: c.ajustar() relê o tamanho; c.ctx, c.W e c.H para desenhar. */
  L.canvas = function (el) {
    var c = { el: el, ctx: el.getContext("2d"), W: 0, H: 0 };
    c.ajustar = function () {
      var d = window.devicePixelRatio || 1,
        r = el.getBoundingClientRect();
      c.W = r.width;
      c.H = r.height;
      el.width = Math.round(c.W * d);
      el.height = Math.round(c.H * d);
      c.ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    c.ajustar();
    return c;
  };

  /* Linha horizontal do meio (eixo) de um canvas. */
  L.eixo = function (c, P, y) {
    var g = c.ctx;
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(c.W, y);
    g.strokeStyle = P.grade;
    g.lineWidth = 1;
    g.stroke();
  };

  /* Laço de animação: quadro(dt) a cada tela; com "reduzir movimento" desenha só uma vez. Devolve a função que para. */
  L.laco = function (quadro) {
    var raf = 0,
      t0 = performance.now(),
      quieto = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    function passo(agora) {
      var dt = Math.min(0.05, (agora - t0) / 1000);
      t0 = agora;
      quadro(document.hidden ? 0 : dt);
      raf = requestAnimationFrame(passo);
    }
    quadro(0);
    if (!quieto) raf = requestAnimationFrame(passo);
    return function () {
      cancelAnimationFrame(raf);
    };
  };

  /* Redesenha ao mudar o tamanho da janela; devolve a função que desliga. */
  L.aoRedimensionar = function (fn) {
    window.addEventListener("resize", fn);
    return function () {
      window.removeEventListener("resize", fn);
    };
  };

  var desligar = null,
    vigia = 0;
  function fechar() {
    if (desligar) {
      try {
        desligar();
      } catch (e) {}
      desligar = null;
    }
    if (L.som) L.som.parar();
    clearInterval(vigia);
  }
  L.fechar = fechar;

  /* Abre o laboratório dentro de "corpo" (a tela #lab). Fecha sozinho quando a tela some (Voltar, menu etc.). */
  L.abrir = function (corpo) {
    fechar();
    corpo.innerHTML =
      '<div class="seg lab-abas" role="tablist" aria-label="Experimentos">' +
      L.abas
        .map(function (a) {
          return '<button type="button" role="tab" data-aba="' + a.id + '">' + a.nome + "</button>";
        })
        .join("") +
      '</div><div class="lab-area" role="tabpanel"></div>';
    var area = corpo.querySelector(".lab-area");
    function trocar(id) {
      if (desligar) {
        try {
          desligar();
        } catch (e) {}
        desligar = null;
      }
      if (L.som) L.som.parar();
      corpo.querySelectorAll("[data-aba]").forEach(function (b) {
        var on = b.getAttribute("data-aba") === id;
        b.className = on ? "on" : "";
        b.setAttribute("aria-selected", on ? "true" : "false");
      });
      area.innerHTML = "";
      var a = L.abas.filter(function (x) {
        return x.id === id;
      })[0];
      desligar = a.montar(area, L) || null;
    }
    corpo.querySelectorAll("[data-aba]").forEach(function (b) {
      b.onclick = function () {
        trocar(b.getAttribute("data-aba"));
      };
    });
    trocar(L.abas[0].id);
    vigia = setInterval(function () {
      if (!corpo.isConnected || corpo.closest(".hidden")) fechar();
    }, 400);
  };
})();
