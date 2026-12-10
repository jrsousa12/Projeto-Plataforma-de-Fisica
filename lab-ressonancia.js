/* Aba "Ressonância" do laboratório de ondas: ondas estacionárias numa corda presa nas duas pontas (como no violão).
   Harmônico n: L = n · λ / 2, n + 1 nós, n ventres e f = n · f1. (No app era um tubo fechado nas duas pontas;
   a corda é o caso dos livros do ensino médio e tem a mesma matemática.) */
window.LabOndas.aba({
  id: "res",
  nome: "Ressonância",
  ordem: 3,
  montar: function (area, L) {
    "use strict";
    var st = { n: 1, t: 0 },
      FR = ["L = λ / 2", "L = λ", "L = 3λ / 2", "L = 2λ"];
    area.innerHTML =
      '<p class="lab-txt">Uma corda presa nas duas pontas só vibra de certos jeitos, as <b>ondas estacionárias</b>. Os pontos que <b>não se mexem</b> são os <b>nós</b>; os que <b>vibram mais</b> são os <b>ventres</b>.</p>' +
      '<canvas class="lab-cv alto" id="lab-cvr" aria-label="Onda estacionária numa corda"></canvas>' +
      '<p class="lab-leg"><span class="lab-cor-no">● nó</span> &nbsp; <span class="lab-cor-ventre">● ventre</span> &nbsp; a linha tracejada mostra até onde cada ponto chega.</p>' +
      '<p class="lab-leg">Escolha o harmônico (n):</p><div class="seg lab-modos" role="group" aria-label="Harmônico">' +
      [1, 2, 3, 4]
        .map(function (n) {
          return '<button type="button" data-n="' + n + '" aria-label="' + n + 'º harmônico">' + n + "º</button>";
        })
        .join("") +
      "</div>" +
      '<div class="lab-val" role="status" aria-live="polite">' +
      '<div><span>Tamanho da corda</span><b id="lab-rl"></b></div>' +
      '<div><span>Nós</span><b id="lab-rn"></b></div>' +
      '<div><span>Ventres</span><b id="lab-rv"></b></div>' +
      '<div><span>Frequência</span><b id="lab-rf"></b></div></div>' +
      '<p class="lab-aviso">🎸 Cada harmônico tem uma frequência: f = n · f₁. Ao apertar a corda no braço do violão, o músico muda o tamanho L e, com isso, a nota.</p>';

    var $ = function (id) {
      return area.querySelector("#" + id);
    };
    var c = L.canvas($("lab-cvr"));
    function valores() {
      var n = st.n;
      $("lab-rl").textContent = FR[n - 1];
      $("lab-rn").textContent = n + 1;
      $("lab-rv").textContent = n;
      $("lab-rf").textContent = n === 1 ? "f₁ (fundamental)" : n + " · f₁";
      area.querySelectorAll("[data-n]").forEach(function (b) {
        b.className = +b.getAttribute("data-n") === n ? "on" : "";
      });
    }
    function ponto(g, x, y, r, cor) {
      g.beginPath();
      g.arc(x, y, r, 0, 2 * Math.PI);
      g.fillStyle = cor;
      g.fill();
    }
    function desenhar() {
      var P = L.paleta(),
        g = c.ctx,
        W = c.W,
        H = c.H,
        n = st.n;
      if (!W || !H) return;
      var m = 24,
        larg = W - 2 * m,
        cy = H / 2,
        A = H / 2 - 16,
        cosw = Math.cos(2 * Math.PI * 0.8 * st.t),
        xs = function (r) {
          return m + r * larg;
        };
      g.clearRect(0, 0, W, H);
      g.fillStyle = P.texto; /* os dois suportes da corda */
      g.fillRect(m - 6, cy - A, 6, 2 * A);
      g.fillRect(W - m, cy - A, 6, 2 * A);
      g.setLineDash([4, 4]);
      g.strokeStyle = P.suave;
      g.lineWidth = 1;
      [1, -1].forEach(function (s) {
        g.beginPath();
        for (var i = 0; i <= 200; i++) {
          var y = cy - s * A * Math.sin((n * Math.PI * i) / 200);
          i ? g.lineTo(xs(i / 200), y) : g.moveTo(xs(0), y);
        }
        g.stroke();
      });
      g.setLineDash([]);
      g.beginPath();
      for (var i = 0; i <= 200; i++) {
        var y = cy - A * Math.sin((n * Math.PI * i) / 200) * cosw;
        i ? g.lineTo(xs(i / 200), y) : g.moveTo(xs(0), y);
      }
      g.strokeStyle = P.onda;
      g.lineWidth = 2.5;
      g.stroke();
      for (var k = 0; k <= n; k++) ponto(g, xs(k / n), cy, 5, P.ponto);
      for (k = 0; k < n; k++) ponto(g, xs((k + 0.5) / n), cy - A * cosw, 4, P.ventre);
    }
    area.querySelectorAll("[data-n]").forEach(function (b) {
      b.onclick = function () {
        st.n = +b.getAttribute("data-n");
        valores();
        desenhar();
      };
    });
    valores();
    var parar = L.laco(function (dt) {
      st.t += dt;
      desenhar();
    });
    var solta = L.aoRedimensionar(function () {
      c.ajustar();
      desenhar();
    });
    return function () {
      parar();
      solta();
    };
  },
});
