/* Aba "Osciloscópio" do laboratório de ondas: a onda no espaço, o que um ponto fixo sente no tempo e o som. */
window.LabOndas.aba({
  id: "osc",
  nome: "Osciloscópio",
  ordem: 1,
  montar: function (area, L) {
    "use strict";
    var V = 340,
      st = { f: 440, a: 0.7, t: 0, tocando: false };
    var br = function (n, k) {
      return n.toFixed(k).replace(".", ",");
    };
    area.innerHTML =
      '<p class="lab-txt">Mude a <b>frequência</b> e a <b>amplitude</b> e veja a onda mudar. Em cima, a onda no espaço; embaixo, o que o ponto laranja sente com o passar do tempo (em câmera lenta).</p>' +
      '<canvas class="lab-cv" id="lab-osc1" aria-label="Onda viajando no espaço"></canvas>' +
      '<p class="lab-leg">Onda no espaço: o ponto laranja não viaja com a onda, só sobe e desce.</p>' +
      '<canvas class="lab-cv baixo" id="lab-osc2" aria-label="Traço do osciloscópio"></canvas>' +
      '<p class="lab-leg">Osciloscópio: a posição do ponto laranja ao longo do tempo.</p>' +
      '<div class="lab-ctl"><label for="lab-f">Frequência: <b id="lab-fv"></b></label>' +
      '<input type="range" id="lab-f" min="200" max="1000" step="10" value="' + st.f + '">' +
      '<label for="lab-a">Amplitude: <b id="lab-av"></b></label>' +
      '<input type="range" id="lab-a" min="10" max="100" step="5" value="' + st.a * 100 + '"></div>' +
      '<div class="lab-val" role="status" aria-live="polite">' +
      '<div><span>Comprimento de onda (λ = v / f)</span><b id="lab-lam"></b></div>' +
      '<div><span>Período (T = 1 / f)</span><b id="lab-per"></b></div>' +
      "<div><span>Velocidade no ar (v)</span><b>340 m/s</b></div></div>" +
      '<div class="lab-bts"><button type="button" class="btn" id="lab-play">▶ Tocar som</button>' +
      '<label class="lab-mudo"><input type="checkbox" id="lab-mudo"> Silenciar</label></div>' +
      '<p class="lab-aviso">🔊 Use fone ou caixa em volume confortável. O volume aqui vai no máximo a 30%; a amplitude também muda o volume que se ouve.</p>';

    var $ = function (id) {
      return area.querySelector("#" + id);
    };
    var c1 = L.canvas($("lab-osc1")),
      c2 = L.canvas($("lab-osc2"));
    function valores() {
      $("lab-fv").textContent = st.f + " Hz";
      $("lab-av").textContent = Math.round(st.a * 100) + "%";
      $("lab-lam").textContent = br(V / st.f, 2) + " m";
      $("lab-per").textContent = br(1000 / st.f, 2) + " ms";
    }
    function desenhar() {
      var P = L.paleta(),
        g = c1.ctx,
        W = c1.W,
        H = c1.H;
      if (!W || !H) return;
      var ondas = st.f / 200, /* quantas ondas cabem na tela (escala da tela, não do mundo real) */
        lam = W / ondas,
        fv = st.f / 200, /* frequência em câmera lenta, só para o olho acompanhar */
        A = st.a * (H / 2 - 10),
        y = function (x, t) {
          return H / 2 - A * Math.sin((2 * Math.PI * x) / lam - 2 * Math.PI * fv * t);
        };
      g.clearRect(0, 0, W, H);
      L.eixo(c1, P, H / 2);
      g.beginPath();
      for (var x = 0; x <= W; x += 1.5) x ? g.lineTo(x, y(x, st.t)) : g.moveTo(x, y(x, st.t));
      g.strokeStyle = P.onda;
      g.lineWidth = 2.5;
      g.stroke();
      g.beginPath();
      g.arc(W / 2, y(W / 2, st.t), 6, 0, 2 * Math.PI);
      g.fillStyle = P.ponto;
      g.fill();
      /* traço do osciloscópio: os últimos 2 s (câmera lenta) do ponto do meio */
      var h = c2.ctx,
        W2 = c2.W,
        H2 = c2.H,
        A2 = st.a * (H2 / 2 - 6);
      if (!W2 || !H2) return;
      h.clearRect(0, 0, W2, H2);
      L.eixo(c2, P, H2 / 2);
      h.beginPath();
      for (var k = 0; k <= W2; k += 2) {
        var yy = H2 / 2 + (A2 / A) * (y(W / 2, st.t - ((W2 - k) / W2) * 2) - H / 2);
        k ? h.lineTo(k, yy) : h.moveTo(k, yy);
      }
      h.strokeStyle = P.ponto;
      h.lineWidth = 2.5;
      h.stroke();
    }
    $("lab-f").oninput = function () {
      st.f = +this.value;
      valores();
      desenhar();
      if (st.tocando) L.som.frequencia(st.f);
    };
    $("lab-a").oninput = function () {
      st.a = this.value / 100;
      valores();
      desenhar();
      L.som.amplitude(st.a);
    };
    $("lab-mudo").onchange = function () {
      L.som.silenciar(this.checked);
    };
    $("lab-play").onclick = function () {
      var b = this;
      if (st.tocando) {
        L.som.parar();
        st.tocando = false;
        b.textContent = "▶ Tocar som";
        return;
      }
      if (!L.som.existe()) return void (b.textContent = "Este navegador não toca som");
      L.som.ligar().then(function (ok) {
        if (!ok) return void (b.textContent = "Som bloqueado: toque de novo");
        L.som.silenciar($("lab-mudo").checked);
        L.som.amplitude(st.a);
        L.som.tocar(st.f);
        st.tocando = true;
        b.textContent = "⏸ Parar som";
      });
    };
    valores();
    var parar = L.laco(function (dt) {
      st.t += dt;
      desenhar();
    });
    var solta = L.aoRedimensionar(function () {
      c1.ajustar();
      c2.ajustar();
      desenhar();
    });
    return function () {
      parar();
      solta();
    };
  },
});
