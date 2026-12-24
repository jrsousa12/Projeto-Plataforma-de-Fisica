window.AppLabExperimentos.fenomenos = function (area) {
  var cenarios = {
      eco: {
        nome: "Eco",
        texto: "Você grita diante de um paredão. O som vai até ele, volta e só então você ouve o eco.",
        controle: { rotulo: "Distância até o paredão", min: 17, max: 340, passo: 1, valor: 170, unidade: "m" },
        duracao: function (v) { return 2 * v / 340; },
        eixo: function (v) { return { max: 2 * v, rotulo: "distância percorrida (m)" }; },
        y: function (v, t) { return 340 * t; },
        leitura: function (v, t, fim) {
          return fim ? "O eco chega em t = 2 · d / v = 2 · " + v + " / 340 = " + (2 * v / 340).toFixed(2).replace(".", ",") + " s"
            : "t = " + t.toFixed(2).replace(".", ",") + " s · o som percorreu " + Math.round(340 * t) + " m";
        },
      },
      trovao: {
        nome: "Trovão",
        texto: "O raio cai longe. A luz chega quase na hora; o som do trovão viaja a 340 m/s.",
        controle: { rotulo: "Distância do raio", min: 340, max: 3400, passo: 10, valor: 1700, unidade: "m" },
        duracao: function (v) { return v / 340; },
        eixo: function (v) { return { max: v, rotulo: "distância do som (m)" }; },
        y: function (v, t) { return 340 * t; },
        leitura: function (v, t, fim) {
          return fim ? "O trovão chega em t = d / v = " + v + " / 340 = " + (v / 340).toFixed(1).replace(".", ",") + " s"
            : "t = " + t.toFixed(1).replace(".", ",") + " s · o som está a " + Math.round(340 * t) + " m do raio";
        },
      },
      periodo: {
        nome: "Período",
        texto: "Um ponto vibra para cima e para baixo. O gráfico mostra sua posição ao longo do tempo.",
        controle: { rotulo: "Frequência", min: 0.5, max: 3, passo: 0.5, valor: 1, unidade: "Hz" },
        duracao: function () { return 3; },
        eixo: function () { return { min: -1, max: 1, rotulo: "posição" }; },
        y: function (v, t) { return Math.sin(2 * Math.PI * v * t); },
        leitura: function (v, t, fim) {
          return "f = " + String(v).replace(".", ",") + " Hz · T = 1 / f = " + (1 / v).toFixed(2).replace(".", ",") + " s" +
            (fim ? " · " + Math.round(3 * v) + " oscilações em 3 s" : "");
        },
      },
    },
    estado = { id: "eco", valor: 170, tempo: 0, inicio: 0, raf: null, rodando: false },
    reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  area.innerHTML =
    '<section class="lab-cartao"><h2 class="lab-titulo">Fenômenos em movimento</h2>' +
    '<div class="lab-botoes" role="group" aria-label="Escolha o fenômeno">' +
    Object.keys(cenarios).map(function (id, i) {
      return '<button type="button" class="lab-controle' + (i === 0 ? ' ativo' : '') + '" data-cenario="' + id + '" aria-pressed="' + (i === 0) + '">' + cenarios[id].nome + '</button>';
    }).join("") + '</div><p class="lab-explica" id="lab-fen-texto"></p>' +
    '<div class="lab-canvas-caixa"><canvas class="lab-canvas" id="lab-fen-cena" aria-label="Cena animada do fenômeno"></canvas></div>' +
    '<div class="lab-canvas-caixa"><canvas class="lab-canvas" id="lab-fen-grafico" aria-label="Gráfico do fenômeno"></canvas></div>' +
    '<p class="lab-status" id="lab-fen-leitura" aria-live="polite"></p>' +
    '<div class="lab-controles"><label for="lab-fen-valor"><span id="lab-fen-rotulo"></span>: <strong id="lab-fen-valor-txt"></strong></label>' +
    '<input class="lab-controle" type="range" id="lab-fen-valor"></div>' +
    '<div class="lab-botoes"><button type="button" class="lab-controle" id="lab-fen-play">▶ Reproduzir</button></div></section>';
  var cena = area.querySelector("#lab-fen-cena"),
    grafico = area.querySelector("#lab-fen-grafico"),
    ctxCena = cena.getContext("2d"),
    ctxGrafico = grafico.getContext("2d"),
    slider = area.querySelector("#lab-fen-valor"),
    w1 = 0, h1 = 0, w2 = 0, h2 = 0;

  function redimensionar() {
    var dpr = window.devicePixelRatio || 1,
      r1 = cena.getBoundingClientRect(),
      r2 = grafico.getBoundingClientRect();
    w1 = r1.width; h1 = r1.height; w2 = r2.width; h2 = r2.height;
    cena.width = w1 * dpr; cena.height = h1 * dpr;
    grafico.width = w2 * dpr; grafico.height = h2 * dpr;
    ctxCena.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctxGrafico.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function parar() {
    if (estado.raf) cancelAnimationFrame(estado.raf);
    estado.raf = null;
    estado.rodando = false;
    area.querySelector("#lab-fen-play").textContent = "▶ Reproduzir";
  }
  function configurar() {
    var c = cenarios[estado.id];
    area.querySelector("#lab-fen-texto").textContent = c.texto;
    area.querySelector("#lab-fen-rotulo").textContent = c.controle.rotulo;
    slider.min = c.controle.min;
    slider.max = c.controle.max;
    slider.step = c.controle.passo;
    slider.value = estado.valor;
    area.querySelector("#lab-fen-valor-txt").textContent = String(estado.valor).replace(".", ",") + " " + c.controle.unidade;
    parar();
    estado.tempo = reduzMovimento ? c.duracao(estado.valor) : 0;
    desenhar();
  }
  function desenhar() {
    if (!w1 || !w2) return;
    var p = window.AppLabUtil.paleta(),
      c = cenarios[estado.id],
      v = estado.valor,
      total = c.duracao(v),
      t = Math.min(estado.tempo, total),
      fim = t >= total - 1e-9,
      chao = h1 - 18;
    ctxCena.clearRect(0, 0, w1, h1);
    ctxCena.strokeStyle = p.grade;
    ctxCena.beginPath(); ctxCena.moveTo(0, chao); ctxCena.lineTo(w1, chao); ctxCena.stroke();
    if (estado.id === "eco" || estado.id === "trovao") {
      var xa = 34, xb = w1 - 34;
      if (estado.id === "eco") {
        ctxCena.fillStyle = p.ponto; ctxCena.beginPath(); ctxCena.arc(xa, chao - 34, 8, 0, Math.PI * 2); ctxCena.fill();
        ctxCena.strokeStyle = p.ponto; ctxCena.beginPath(); ctxCena.moveTo(xa, chao - 26); ctxCena.lineTo(xa, chao); ctxCena.stroke();
        ctxCena.fillStyle = p.fraco; ctxCena.fillRect(xb, chao - 70, 12, 70);
      } else {
        ctxCena.strokeStyle = p.ponto; ctxCena.lineWidth = 3; ctxCena.beginPath();
        ctxCena.moveTo(xa + 6, 8); ctxCena.lineTo(xa - 6, chao / 2); ctxCena.lineTo(xa + 4, chao / 2); ctxCena.lineTo(xa - 8, chao); ctxCena.stroke();
        ctxCena.beginPath(); ctxCena.arc(xb, chao - 34, 8, 0, Math.PI * 2); ctxCena.fillStyle = p.ponto; ctxCena.fill();
      }
      var distancia = 340 * t,
        posicao = estado.id === "eco" && distancia > v ? 2 * v - distancia : distancia,
        x = xa + 14 + (xb - xa - 28) * Math.min(1, posicao / v);
      ctxCena.strokeStyle = p.onda;
      for (var k = 0; k < 3; k++) {
        ctxCena.globalAlpha = 1 - k * 0.3;
        ctxCena.beginPath();
        ctxCena.arc(x - k * 7, chao - 34, 14, -Math.PI / 3, Math.PI / 3);
        ctxCena.stroke();
      }
      ctxCena.globalAlpha = 1;
      ctxCena.fillStyle = p.fraco; ctxCena.font = "12px sans-serif"; ctxCena.textAlign = "center";
      ctxCena.fillText(v + " m", (xa + xb) / 2, chao + 14);
    } else {
      var xp = w1 / 2, a = (chao - 16) / 2 - 6, yc = (chao + 8) / 2;
      ctxCena.setLineDash([4, 4]); ctxCena.strokeStyle = p.grade;
      ctxCena.beginPath(); ctxCena.moveTo(xp, yc - a); ctxCena.lineTo(xp, yc + a); ctxCena.stroke(); ctxCena.setLineDash([]);
      ctxCena.beginPath(); ctxCena.arc(xp, yc - a * c.y(v, t), 10, 0, Math.PI * 2); ctxCena.fillStyle = p.ponto; ctxCena.fill();
    }

    ctxGrafico.clearRect(0, 0, w2, h2);
    var margemE = 42, margemD = 12, margemT = 12, margemB = 24,
      larguraInt = w2 - margemE - margemD,
      alturaInt = h2 - margemT - margemB,
      eixo = c.eixo(v),
      minimo = typeof eixo.min === "number" ? eixo.min : 0,
      gx = function (tt) { return margemE + tt / total * larguraInt; },
      gy = function (valor) { return margemT + alturaInt - (valor - minimo) / (eixo.max - minimo) * alturaInt; };
    ctxGrafico.strokeStyle = p.grade; ctxGrafico.beginPath();
    ctxGrafico.moveTo(margemE, margemT); ctxGrafico.lineTo(margemE, margemT + alturaInt);
    ctxGrafico.lineTo(margemE + larguraInt, margemT + alturaInt); ctxGrafico.stroke();
    if (minimo < 0) { ctxGrafico.beginPath(); ctxGrafico.moveTo(margemE, gy(0)); ctxGrafico.lineTo(margemE + larguraInt, gy(0)); ctxGrafico.stroke(); }
    ctxGrafico.fillStyle = p.fraco; ctxGrafico.font = "11px sans-serif";
    ctxGrafico.textAlign = "left"; ctxGrafico.fillText(eixo.rotulo, margemE + 4, margemT + 10);
    ctxGrafico.textAlign = "right"; ctxGrafico.fillText(total.toFixed(total < 10 ? 2 : 1).replace(".", ",") + " s", margemE + larguraInt, h2 - 6);
    ctxGrafico.strokeStyle = p.onda; ctxGrafico.lineWidth = 2.5; ctxGrafico.beginPath();
    for (var i = 0; i <= 160; i++) {
      var instante = t * i / 160,
        px = gx(instante),
        py = gy(c.y(v, instante));
      if (i === 0) ctxGrafico.moveTo(px, py);
      else ctxGrafico.lineTo(px, py);
    }
    ctxGrafico.stroke();
    ctxGrafico.beginPath(); ctxGrafico.arc(gx(t), gy(c.y(v, t)), 5, 0, Math.PI * 2); ctxGrafico.fillStyle = p.ponto; ctxGrafico.fill();
    area.querySelector("#lab-fen-leitura").textContent = c.leitura(v, t, fim);
  }
  function quadro(agora) {
    var total = cenarios[estado.id].duracao(estado.valor),
      escala = total / Math.min(4, Math.max(2, total));
    estado.tempo = (agora - estado.inicio) / 1000 * escala;
    desenhar();
    if (estado.tempo < total) estado.raf = requestAnimationFrame(quadro);
    else parar();
  }
  function reproduzir() {
    if (estado.rodando) { parar(); return; }
    if (reduzMovimento) { estado.tempo = cenarios[estado.id].duracao(estado.valor); desenhar(); return; }
    estado.rodando = true;
    area.querySelector("#lab-fen-play").textContent = "⏸ Pausar";
    estado.inicio = performance.now();
    estado.raf = requestAnimationFrame(quadro);
  }
  function mudarValor() {
    estado.valor = Number(slider.value);
    area.querySelector("#lab-fen-valor-txt").textContent = String(estado.valor).replace(".", ",") + " " + cenarios[estado.id].controle.unidade;
    configurar();
  }
  function selecionarCenario(evento) {
    estado.id = evento.currentTarget.dataset.cenario;
    estado.valor = cenarios[estado.id].controle.valor;
    area.querySelectorAll("[data-cenario]").forEach(function (botao) {
      var ativo = botao === evento.currentTarget;
      botao.classList.toggle("ativo", ativo);
      botao.setAttribute("aria-pressed", String(ativo));
    });
    configurar();
  }
  function aoRedimensionar() { redimensionar(); desenhar(); }
  area.querySelector("#lab-fen-play").addEventListener("click", reproduzir);
  slider.addEventListener("input", mudarValor);
  area.querySelectorAll("[data-cenario]").forEach(function (botao) { botao.addEventListener("click", selecionarCenario); });
  window.addEventListener("resize", aoRedimensionar);
  var observador = new ResizeObserver(aoRedimensionar);
  observador.observe(cena); observador.observe(grafico);
  redimensionar(); configurar();
  return function () {
    parar();
    window.removeEventListener("resize", aoRedimensionar);
    observador.disconnect();
  };
};
