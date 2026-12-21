window.AppLabExperimentos.ressonancia = function (area) {
  var reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    estado = { modo: 1, tempo: 0, ultimo: performance.now(), raf: null };
  area.innerHTML =
    '<section class="lab-cartao"><h2 class="lab-titulo">Ressonância em tubo fechado</h2>' +
    '<p class="lab-explica">Ondas estacionárias têm <strong>nós</strong>, que não se movem, e <strong>antinós</strong>, que vibram mais.</p>' +
    '<div class="lab-canvas-caixa"><canvas class="lab-canvas" id="lab-tubo" style="height:180px" aria-label="Onda estacionária em um tubo"></canvas></div>' +
    '<p class="lab-explica">Escolha um modo de vibração:</p><div class="lab-botoes" role="group" aria-label="Modo de ressonância">' +
    [1, 2, 3].map(function (n) {
      return '<button type="button" class="lab-controle' + (n === 1 ? ' ativo' : '') + '" data-modo="' + n + '" aria-pressed="' + (n === 1) + '">' + n + "º modo</button>";
    }).join("") + '</div>' +
    '<div class="lab-leitura" aria-live="polite"><div><span>Comprimento</span><strong id="lab-comprimento">0,5λ</strong></div>' +
    '<div><span>Nós</span><strong id="lab-nos">2</strong></div><div><span>Antinós</span><strong id="lab-antinodos">1</strong></div></div>' +
    '<p class="lab-aviso">Cada modo corresponde a uma frequência de ressonância. O comprimento do tubo ajuda a definir a nota de instrumentos de sopro.</p></section>';

  var canvas = area.querySelector("#lab-tubo"),
    ctx = canvas.getContext("2d"),
    largura = 0,
    altura = 0;
  function redimensionar() {
    var dpr = window.devicePixelRatio || 1,
      r = canvas.getBoundingClientRect();
    largura = r.width;
    altura = r.height;
    canvas.width = largura * dpr;
    canvas.height = altura * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function atualizarInfo() {
    var n = estado.modo;
    area.querySelector("#lab-comprimento").textContent = n === 1 ? "0,5λ" : n === 2 ? "1λ" : "1,5λ";
    area.querySelector("#lab-nos").textContent = n + 1;
    area.querySelector("#lab-antinodos").textContent = n;
  }
  function desenhar() {
    if (!largura || !altura) return;
    var p = window.AppLabUtil.paleta(),
      margem = 30,
      larguraTubo = largura - margem * 2,
      alturaTubo = altura * 0.55,
      topo = (altura - alturaTubo) / 2,
      centro = topo + alturaTubo / 2,
      amplitude = alturaTubo / 2 - 6,
      cosseno = Math.cos(2 * Math.PI * 0.8 * estado.tempo);
    ctx.clearRect(0, 0, largura, altura);
    ctx.strokeStyle = p.grade;
    ctx.lineWidth = 2;
    ctx.strokeRect(margem, topo, larguraTubo, alturaTubo);
    ctx.beginPath();
    ctx.strokeStyle = p.onda;
    ctx.lineWidth = 2.5;
    for (var i = 0; i <= 200; i++) {
      var proporcao = i / 200,
        envelope = amplitude * Math.sin(estado.modo * Math.PI * proporcao),
        x = margem + proporcao * larguraTubo,
        y = centro - envelope * cosseno;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.globalAlpha = 0.45;
    ctx.strokeStyle = p.onda;
    [1, -1].forEach(function (sinal) {
      ctx.beginPath();
      for (var j = 0; j <= 200; j++) {
        var q = j / 200,
          px = margem + q * larguraTubo,
          py = centro - amplitude * Math.sin(estado.modo * Math.PI * q) * sinal;
        if (j === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    });
    ctx.restore();
    for (var k = 0; k <= estado.modo; k++) {
      ctx.beginPath();
      ctx.arc(margem + k / estado.modo * larguraTubo, centro, 5, 0, Math.PI * 2);
      ctx.fillStyle = p.ponto;
      ctx.fill();
    }
    for (var a = 0; a < estado.modo; a++) {
      ctx.beginPath();
      ctx.arc(margem + (a + 0.5) / estado.modo * larguraTubo, centro, 4, 0, Math.PI * 2);
      ctx.fillStyle = p.onda;
      ctx.fill();
    }
    ctx.fillStyle = p.fraco;
    ctx.font = "12px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Nó", margem, topo - 8);
    ctx.fillText("Nó", largura - margem, topo - 8);
    ctx.fillText("Antinó", largura / 2, altura - 8);
  }
  function animar(agora) {
    var dt = Math.min(0.05, (agora - estado.ultimo) / 1000);
    estado.ultimo = agora;
    if (!document.hidden && !reduzMovimento) estado.tempo += dt;
    desenhar();
    estado.raf = requestAnimationFrame(animar);
  }
  function aoRedimensionar() { redimensionar(); desenhar(); }
  function aoVisibilidade() { if (!document.hidden) estado.ultimo = performance.now(); }
  function selecionarModo(evento) {
    var botao = evento.currentTarget;
    estado.modo = Number(botao.dataset.modo);
    area.querySelectorAll("[data-modo]").forEach(function (item) {
      var ativo = item === botao;
      item.classList.toggle("ativo", ativo);
      item.setAttribute("aria-pressed", String(ativo));
    });
    atualizarInfo();
    desenhar();
  }
  area.querySelectorAll("[data-modo]").forEach(function (botao) { botao.addEventListener("click", selecionarModo); });
  window.addEventListener("resize", aoRedimensionar);
  document.addEventListener("visibilitychange", aoVisibilidade);
  var observador = new ResizeObserver(aoRedimensionar);
  observador.observe(canvas);
  redimensionar();
  atualizarInfo();
  desenhar();
  if (!reduzMovimento) estado.raf = requestAnimationFrame(animar);

  return function () {
    if (estado.raf) cancelAnimationFrame(estado.raf);
    window.removeEventListener("resize", aoRedimensionar);
    document.removeEventListener("visibilitychange", aoVisibilidade);
    observador.disconnect();
  };
};
