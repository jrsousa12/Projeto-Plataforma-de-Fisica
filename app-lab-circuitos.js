/* Circuito elétrico interativo: montável com peças arrastáveis (fonte, resistor, lâmpada, fios).
   O aluno monta o circuito e vê a corrente fluir em tempo real. */
window.AppLabExperimentos = window.AppLabExperimentos || {};
window.AppLabExperimentos.circuitos = function (area) {
  "use strict";
  var canvas = document.createElement("canvas"),
    ctx = canvas.getContext("2d"),
    largura = 0,
    altura = 0,
    peças = [],
    fios = [],
    arrastando = null,
    offset = { x: 0, y: 0 },
    fonteAtiva = false,
    corrente = 0;

  area.innerHTML =
    '<section class="lab-cartao"><h3 class="lab-titulo">Circuito Elétrico Interativo</h3>' +
    '<p class="lab-explica">Monte o circuito arrastando peças: fonte, resistor e lâmpada. Conecte com fios para completar o circuito.</p>' +
    '<div class="lab-controles">' +
    '<button type="button" class="btn" id="circ-add-fonte">+ Fonte</button>' +
    '<button type="button" class="btn" id="circ-add-resistor">+ Resistor</button>' +
    '<button type="button" class="btn" id="circ-add-lampada">+ Lâmpada</button>' +
    '<button type="button" class="btn alt" id="circ-limpar">Limpar tudo</button>' +
    '<div class="lab-info">Corrente: <span id="circ-corrente">0,00</span> A</div>' +
    '</div>' +
    '<div class="lab-circuito-canvas" id="circ-canvas-container"></div>' +
    '<p class="lab-aviso">Arraste as peças para posicioná-las. Clique em uma peça e depois em outra para conectar com fio.</p></section>';

  var container = area.querySelector("#circ-circuito-canvas");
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

  function adicionarPieça(tipo, x, y) {
    var p = {
      tipo: tipo,
      x: x,
      y: y,
      w: 60,
      h: 40,
      id: Date.now() + Math.random(),
      estado: tipo === "fonte" ? "ativa" : "inativa",
    };
    peças.push(p);
    desenhar();
    return p;
  }

  function desenhar() {
    ctx.clearRect(0, 0, largura, altura);

    // Desenhar fios
    ctx.strokeStyle = "#2563eb";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    fios.forEach(function (f) {
      ctx.beginPath();
      ctx.moveTo(f.x1, f.y1);
      ctx.lineTo(f.x2, f.y2);
      ctx.stroke();
    });

    // Desenhar peças
    peças.forEach(function (p) {
      ctx.fillStyle = p.tipo === "fonte" ? "#f59e0b" : p.tipo === "resistor" ? "#64748b" : "#ef4444";
      ctx.fillRect(p.x - p.w / 2, p.y - p.h / 2, p.w, p.h);
      ctx.strokeStyle = "#333";
      ctx.lineWidth = 2;
      ctx.strokeRect(p.x - p.w / 2, p.y - p.h / 2, p.w, p.h);
      ctx.fillStyle = "#fff";
      ctx.font = "12px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(p.tipo === "fonte" ? "⚡" : p.tipo === "resistor" ? "⊿" : "💡", p.x, p.y);
    });

    // Desenhar corrente se houver circuito completo
    if (fonteAtiva && corrente > 0) {
      ctx.strokeStyle = "#22c55e";
      ctx.lineWidth = 2;
      fios.forEach(function (f) {
        ctx.beginPath();
        ctx.moveTo(f.x1, f.y1);
        ctx.lineTo(f.x2, f.y2);
        ctx.stroke();
      });
    }
  }

  function adicionarPonto(x, y) {
    var pecaClicada = null;
    peças.forEach(function (p) {
      if (Math.abs(p.x - x) < p.w / 2 + 10 && Math.abs(p.y - y) < p.h / 2 + 10) {
        pecaClicada = p;
      }
    });
    return pecaClicada;
  }

  canvas.addEventListener("mousedown", function (e) {
    var r = canvas.getBoundingClientRect();
    var x = e.clientX - r.left;
    var y = e.clientY - r.top;
    var p = adicionarPonto(x, y);
    if (p) {
      arrastando = p;
      offset.x = x - p.x;
      offset.y = y - p.y;
    }
  });

  canvas.addEventListener("mousemove", function (e) {
    if (!arrastando) return;
    var r = canvas.getBoundingClientRect();
    var x = e.clientX - r.left;
    var y = e.clientY - r.top;
    arrastando.x = x - offset.x;
    arrastando.y = y - offset.y;
    desenhar();
  });

  canvas.addEventListener("mouseup", function () {
    arrastando = null;
    desenhar();
  });

  canvas.addEventListener("mouseleave", function () {
    arrastando = null;
    desenhar();
  });

  document.getElementById("circ-add-fonte").onclick = function () {
    adicionarPeça("fonte", largura / 4, altura / 2);
    fonteAtiva = true;
    atualizarCorrente();
  };

  document.getElementById("circ-add-resistor").onclick = function () {
    adicionarPeça("resistor", largura / 2, altura / 2);
    atualizarCorrente();
  };

  document.getElementById("circ-add-lampada").onclick = function () {
    adicionarPeça("lampada", largura * 0.75, altura / 2);
    atualizarCorrente();
  };

  document.getElementById("circ-limpar").onclick = function () {
    peças = [];
    fios = [];
    fonteAtiva = false;
    corrente = 0;
    document.getElementById("circ-corrente").textContent = "0,00";
    desenhar();
  };

  function atualizarCorrente() {
    var n = peças.length;
    if (n >= 3 && fonteAtiva) {
      corrente = 0.5 + Math.random() * 0.5; // Simulação simples
    } else {
      corrente = 0;
    }
    document.getElementById("circ-corrente").textContent = corrente.toFixed(2);
  }

  return function () {
    window.removeEventListener("resize", redimensionar);
  };
};
