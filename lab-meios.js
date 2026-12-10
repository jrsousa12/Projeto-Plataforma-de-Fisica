/* Aba "Meios" do laboratório de ondas: mesma frequência no ar, na água e no aço (λ = v / f) e corrida de 1 segundo.
   Velocidades aproximadas, como nos livros: ar ≈ 340 m/s (20 °C: 343), água ≈ 1 500 m/s (20 °C: 1 482),
   aço ≈ 5 000 m/s (as tabelas trazem de 5 000 a 6 000, conforme o aço). Conferido em Toda Matéria e InfoEscola. */
window.LabOndas.aba({
  id: "meios",
  nome: "Meios",
  ordem: 2,
  montar: function (area, L) {
    "use strict";
    var M = [
        { id: "ar", nome: "Ar", tipo: "gás", v: 340 },
        { id: "agua", nome: "Água", tipo: "líquido", v: 1500 },
        { id: "aco", nome: "Aço", tipo: "sólido", v: 5000 },
      ],
      f = 440,
      espera = 0;
    var mil = function (n) {
      return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    };
    area.innerHTML =
      '<p class="lab-txt">O som anda mais rápido nos sólidos. Com a <b>mesma frequência</b>, quanto maior a velocidade, maior o comprimento de onda (λ = v / f). Os três desenhos estão na mesma escala.</p>' +
      M.map(function (m) {
        return (
          '<div class="lab-meio"><div class="lab-meio-t"><b class="lab-cor-' + m.id + '">' + m.nome + "</b><span>" +
          m.tipo + " · v ≈ " + mil(m.v) + ' m/s</span><span>λ = <b id="lab-lam-' + m.id + '"></b></span></div>' +
          '<canvas class="lab-cv fino" id="lab-cv-' + m.id + '" aria-label="Onda no meio: ' + m.nome + '"></canvas></div>'
        );
      }).join("") +
      '<div class="lab-ctl"><label for="lab-fm">Frequência: <b id="lab-fmv"></b></label>' +
      '<input type="range" id="lab-fm" min="200" max="1000" step="10" value="' + f + '"></div>' +
      '<h4 class="lab-sub">Quanto o som anda em 1 segundo</h4>' +
      M.map(function (m) {
        return (
          '<div class="lab-barra"><span class="lab-cor-' + m.id + '">' + m.nome + '</span><div class="lab-trilho"><i id="lab-b-' + m.id +
          '" class="lab-' + m.id + '"></i></div><span>' + mil(m.v) + " m</span></div>"
        );
      }).join("") +
      '<div class="lab-bts"><button type="button" class="btn" id="lab-corre">▶ Soltar o som por 1 segundo</button></div>' +
      '<p class="lab-aviso">Valores aproximados: a velocidade muda com a temperatura (no ar) e com o tipo de material (no aço, as tabelas trazem de 5.000 a 6.000 m/s).</p>';

    var $ = function (id) {
      return area.querySelector("#" + id);
    };
    var cv = {};
    M.forEach(function (m) {
      cv[m.id] = L.canvas($("lab-cv-" + m.id));
    });
    function valores() {
      $("lab-fmv").textContent = f + " Hz";
      M.forEach(function (m) {
        $("lab-lam-" + m.id).textContent = (m.v / f).toFixed(2).replace(".", ",") + " m";
      });
    }
    function desenhar() {
      var P = L.paleta(),
        pxm = (cv.ar.W || 300) / 3 / (340 / 440); /* escala única: a 440 Hz, a onda no ar ocupa 1/3 da largura */
      M.forEach(function (m) {
        var c = cv[m.id],
          g = c.ctx,
          lam = (m.v / f) * pxm,
          A = c.H * 0.32;
        if (!c.W || !c.H) return;
        g.clearRect(0, 0, c.W, c.H);
        L.eixo(c, P, c.H / 2);
        g.beginPath();
        for (var x = 0; x <= c.W; x += 1.5) {
          var y = c.H / 2 - A * Math.sin((2 * Math.PI * x) / lam);
          x ? g.lineTo(x, y) : g.moveTo(x, y);
        }
        g.strokeStyle = P.meio[m.id];
        g.lineWidth = 2.5;
        g.stroke();
      });
    }
    function zerar() {
      M.forEach(function (m) {
        var b = $("lab-b-" + m.id);
        b.style.transition = "none";
        b.style.width = "0";
      });
      void area.offsetWidth;
    }
    $("lab-fm").oninput = function () {
      f = +this.value;
      valores();
      desenhar();
    };
    $("lab-corre").onclick = function () {
      clearTimeout(espera);
      zerar();
      espera = setTimeout(function () {
        M.forEach(function (m) {
          var b = $("lab-b-" + m.id);
          b.style.transition = "width 1s linear"; /* velocidade constante, como o som */
          b.style.width = (m.v / 5000) * 100 + "%";
        });
      }, 30);
    };
    valores();
    desenhar();
    var solta = L.aoRedimensionar(function () {
      M.forEach(function (m) {
        cv[m.id].ajustar();
      });
      desenhar();
    });
    return function () {
      clearTimeout(espera);
      solta();
    };
  },
});
