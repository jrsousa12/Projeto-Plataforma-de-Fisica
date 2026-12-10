/* Aba "Meu som" do laboratório de ondas: o microfone desenha a onda da voz em tempo real.
   O som fica só na memória: nada é gravado nem enviado. Desliga ao trocar de aba ou sair do laboratório. */
window.LabOndas.aba({
  id: "mic",
  nome: "Meu som",
  ordem: 5,
  montar: function (area, L) {
    "use strict";
    var raf = 0,
      dados = null;
    area.innerHTML =
      '<p class="lab-txt">Use o <b>microfone</b> para ver o formato da sua voz. Fale, cante ou assobie: som agudo deixa as ondas mais juntas; som forte, mais altas.</p>' +
      '<canvas class="lab-cv alto" id="lab-mcv" aria-label="Onda captada pelo microfone"></canvas>' +
      '<p class="lab-leg">A onda do microfone, em tempo real (cerca de 0,05 s na tela).</p>' +
      '<div class="lab-bts"><button type="button" class="btn" id="lab-mon">🎤 Ligar microfone</button>' +
      '<button type="button" class="btn alt" id="lab-moff" hidden>Desligar</button></div>' +
      '<p class="lab-aviso" id="lab-mst" role="status" aria-live="polite">🔒 O navegador vai pedir licença para usar o microfone. Nada é gravado nem enviado: o som fica só na memória do aparelho.</p>';
    var $ = function (id) {
      return area.querySelector("#" + id);
    };
    var c = L.canvas($("lab-mcv"));
    function desenhar(an) {
      var P = L.paleta(),
        g = c.ctx;
      if (!dados || dados.length !== an.fftSize) dados = new Uint8Array(an.fftSize);
      an.getByteTimeDomainData(dados);
      g.clearRect(0, 0, c.W, c.H);
      L.eixo(c, P, c.H / 2);
      g.beginPath();
      for (var i = 0; i < dados.length; i++) {
        var x = (i * c.W) / dados.length,
          y = c.H / 2 - ((dados[i] - 128) / 128) * (c.H / 2);
        i ? g.lineTo(x, y) : g.moveTo(x, y);
      }
      g.strokeStyle = P.onda;
      g.lineWidth = 2;
      g.stroke();
      raf = requestAnimationFrame(function () {
        desenhar(an);
      });
    }
    function desligar(msg) {
      cancelAnimationFrame(raf);
      L.som.parar();
      $("lab-mon").hidden = false;
      $("lab-moff").hidden = true;
      if (msg) $("lab-mst").textContent = msg;
      c.ctx.clearRect(0, 0, c.W, c.H);
    }
    $("lab-mon").onclick = function () {
      $("lab-mst").textContent = "Ligando o microfone…";
      L.som.microfone().then(
        function (an) {
          $("lab-mon").hidden = true;
          $("lab-moff").hidden = false;
          $("lab-mst").textContent = "🎤 Microfone ligado. Fale, cante ou assobie para ver a onda.";
          cancelAnimationFrame(raf);
          desenhar(an);
        },
        function () {
          $("lab-mst").textContent = "Não deu para usar o microfone. Confira se o navegador tem licença para usá-lo (o cadeado ao lado do endereço).";
        }
      );
    };
    $("lab-moff").onclick = function () {
      desligar("Microfone desligado. O som nunca foi gravado.");
    };
    var solta = L.aoRedimensionar(function () {
      c.ajustar();
    });
    return function () {
      desligar();
      solta();
    };
  },
});
