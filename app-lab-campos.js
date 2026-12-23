/* Campos elétricos e magnéticos em loop: simulação de linhas de campo
   com partículas carregadas em movimento. O aluno pode ajustar cargas
   e ver as linhas de campo se atualizarem em tempo real. */
window.AppLabExperimentos = window.AppLabExperimentos || {};
window.AppLabExperimentos.campos = function (area) {
  "use strict";
  var canvas = document.createElement("canvas"),
    ctx = canvas.getContext("2d"),
    largura = 0,
    altura = 0,
    cargas = [],
    animando = true,
    tempo = 0;

  area.innerHTML =
    '<section class="lab-cartao"><h3 class="lab-titulo">Campos Elétricos e Magnéticos</h3>' +
    '<p class="lab-explica">Adicione cargas positivas e negativas. As linhas de campo se atualizam em tempo real mostrando a interação entre elas.</p>' +
    '<div class="lab-controles">' +
    '<button type="button" class="btn" id="camp-add-pos">+ Carga +</button>' +
    '<button type="button" class="btn" id="circ-add-neg">- Carga -</button>' +
    '<button type="button" class="btn alt" id="circ-limpar-campos">Limpar tudo</button>' +
    '<label class="nl" for="circ-carga-valor">Magnitude: </label>' +
    '<input class="fld" id="circ-carga-valor" type="range" min="1" max="10" step="1" value="3">' +
    '</div>' +
    '<div class="lab-canvas-canvas" id="circ-campos-container"></div>' +
    '<p class="lab-aviso">Clique no canvas para adicionar uma carga na posição clicada.</p></section>';

  var container = area.querySelector("#circ-campos-container");
  container.appendChild(canvas);

  function redimensionar() {
    var r = container.getBoundingClientRect();
    largura = r.width;
    altura = r.height;
    canvas.width = largura;
    canvas.height = altura;
    desenhar();
  }

  window.addEventListener("resize", redimensionar);
  redimensionar();

  function adicionarCarga(x, y, tipo) {
    cargas.push({
      x: x,
      y: y,
      tipo: tipo,
      magnitude: parseFloat(document.getElementById("circ-carga-valor").value) || 3,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
    });
    desenhar();
  }

  function desenhar() {
    ctx.clearRect(0, 0, largura, altura);

    // Desenhar cargas
    cargas.forEach(function (c) {
      ctx.fillStyle = c.tipo === "+" ? "#f59e0b" : "#ef4444";
      ctx.beginPath();
      ctx.arc(c.x, c.y, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#333";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = "#fff";
      ctx.font = "14px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(c.tipo, c.x, c.y);
    });

    // Desenhar linhas de campo simplificadas (vectores de campo)
    ctx.strokeStyle = "#2563eb";
    ctx.lineWidth = 2;
    var passo = 40;
    for (var x = 30; x < largura; x += passo) {
      for (var y = 30; y < altura; y += passo) {
        var fx = 0,
          fy = 0;
        cargas.forEach(function (c) {
          var dx = x - c.x,
            dy = y - c.y,
            d2 = dx * dx + dy * dy + 100;
          var d = Math.sqrt(d2);
          var f = c.tipo === "+" ? c.magnitude : -c.magnitude;
          fx += (f * dx) / (d2 * d);
          fy += (f * dy) / (d2 * d);
        });
        var m = Math.sqrt(fx * fx + fy * fy);
        if (m > 0) {
          fx /= m;
          fy /= m;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + fx * 15, y + fy * 15);
          ctx.stroke();
          // Seta
          ctx.beginPath();
          ctx.moveTo(x + fx * 15, y + fy * 15);
          ctx.lineTo(x + fx * 12 - fy * 4, y + fy * 12 + fx * 4);
          ctx.lineTo(x + fx * 12 + fy * 4, y + fy * 12 - fx * 4);
          ctx.fill();
        }
      }
    }
  }

  function atualizar() {
    tempo += 0.05;
    cargas.forEach(function (c) {
      c.x += c.vx;
      c.y += c.vy;
      // Rebater nas bordas
      if (c.x < 40 || c.x > largura - 40) c.vx *= -1;
      if (c.y < 40 || c.y > altura - 40) c.vy *= -1;
      // Manter dentro dos limites
      c.x = Math.max(40, Math.min(largura - 40, c.x));
      c.y = Math.max(40, Math.min(altura - 40, c.y));
    });
    desenhar();
    if (animando) requestAnimationFrame(atualizar);
  }

  canvas.addEventListener("mousedown", function (e) {
    var r = canvas.getBoundingClientRect();
    var x = e.clientX - r.left;
    var y = e.clientY - r.top;
    adicionarCarga(x, y, Math.random() > 0.5 ? "+" : "-");
  });

  document.getElementById("circ-add-pos").onclick = function () {
    adicionarCarga(largura / 3, altura / 2, "+");
  };

  document.getElementById("circ-add-neg").onclick = function () {
    adicionarCarga(largura * 0.67, altura / 2, "-");
  };

  document.getElementById("circ-limpar-campos").onclick = function () {
    cargas = [];
    desenhar();
  };

  // Iniciar animação
  atualizar();

  return function () {
    window.removeEventListener("resize", redimensionar);
    animando = false;
  };
};
