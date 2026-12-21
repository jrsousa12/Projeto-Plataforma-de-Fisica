window.AppLabExperimentos.osciloscopio = function (area) {
  var reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    estado = { frequencia: 440, amplitude: 0.7, tempo: 0, ultimo: performance.now(), raf: null, tocando: false },
    html =
      '<section class="lab-cartao"><h2 class="lab-titulo">Osciloscópio</h2>' +
      '<p class="lab-explica">Ajuste a frequência e a amplitude. A onda de baixo mostra o que um ponto fixo sente ao longo do tempo.</p>' +
      '<div class="lab-canvas-caixa"><canvas class="lab-canvas" id="lab-onda" aria-label="Onda viajando no espaço"></canvas></div>' +
      '<p class="lab-explica">O ponto laranja sobe e desce, mas não viaja com a onda.</p>' +
      '<div class="lab-canvas-caixa"><canvas class="lab-canvas lab-canvas-baixo" id="lab-traco" aria-label="Traço do osciloscópio"></canvas></div>' +
      '<div class="lab-controles"><label for="lab-frequencia">Frequência: <strong><span id="lab-freq-valor">440</span> Hz</strong></label>' +
      '<input class="lab-controle" id="lab-frequencia" type="range" min="200" max="1000" step="10" value="440">' +
      '<label for="lab-amplitude">Amplitude: <strong><span id="lab-amp-valor">70</span>%</strong></label>' +
      '<input class="lab-controle" id="lab-amplitude" type="range" min="10" max="100" step="5" value="70"></div>' +
      '<div class="lab-leitura" aria-live="polite"><div><span>Comprimento de onda</span><strong id="lab-lambda">--</strong><span>m</span></div>' +
      '<div><span>Período</span><strong id="lab-periodo">--</strong><span>s</span></div><div><span>Velocidade do som</span><strong>340</strong><span>m/s</span></div></div>' +
      '<div class="lab-botoes"><button type="button" class="lab-controle" id="lab-tocar">▶ Tocar som</button>' +
      '<label class="lab-controle"><input type="checkbox" id="lab-mudo"> Silenciar</label></div>' +
      '<p class="lab-aviso">🔊 Use fones em volume confortável. O som gerado é limitado a 30% do volume máximo.</p>' +
      '<p class="lab-status" id="lab-audio-status" aria-live="polite"></p></section>';
  area.innerHTML = html;

  var onda = area.querySelector("#lab-onda"),
    traco = area.querySelector("#lab-traco"),
    ctxOnda = onda.getContext("2d"),
    ctxTraco = traco.getContext("2d"),
    larguraOnda = 0,
    alturaOnda = 0,
    larguraTraco = 0,
    alturaTraco = 0,
    frequencia = area.querySelector("#lab-frequencia"),
    amplitude = area.querySelector("#lab-amplitude"),
    botaoSom = area.querySelector("#lab-tocar"),
    status = area.querySelector("#lab-audio-status"),
    montado = true;

  function redimensionar() {
    var dpr = window.devicePixelRatio || 1,
      r1 = onda.getBoundingClientRect(),
      r2 = traco.getBoundingClientRect();
    larguraOnda = r1.width;
    alturaOnda = r1.height;
    larguraTraco = r2.width;
    alturaTraco = r2.height;
    onda.width = larguraOnda * dpr;
    onda.height = alturaOnda * dpr;
    traco.width = larguraTraco * dpr;
    traco.height = alturaTraco * dpr;
    ctxOnda.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctxTraco.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function atualizarValores() {
    var f = estado.frequencia;
    area.querySelector("#lab-freq-valor").textContent = f;
    area.querySelector("#lab-amp-valor").textContent = Math.round(estado.amplitude * 100);
    area.querySelector("#lab-lambda").textContent = (340 / f).toFixed(2);
    area.querySelector("#lab-periodo").textContent = (1 / f).toFixed(4);
  }

  function desenhar() {
    var p = window.AppLabUtil.paleta();
    if (!larguraOnda || !alturaOnda) return;
    ctxOnda.clearRect(0, 0, larguraOnda, alturaOnda);
    ctxOnda.strokeStyle = p.grade;
    ctxOnda.beginPath();
    ctxOnda.moveTo(0, alturaOnda / 2);
    ctxOnda.lineTo(larguraOnda, alturaOnda / 2);
    ctxOnda.stroke();
    var ondas = estado.frequencia / 200,
      lambdaPx = larguraOnda / ondas,
      fVisual = estado.frequencia / 200,
      a = estado.amplitude * (alturaOnda / 2 - 12);
    ctxOnda.beginPath();
    ctxOnda.strokeStyle = p.onda;
    ctxOnda.lineWidth = 2.5;
    for (var x = 0; x <= larguraOnda; x += 1.5) {
      var y = alturaOnda / 2 - a * Math.sin(2 * Math.PI * x / lambdaPx - 2 * Math.PI * fVisual * estado.tempo);
      if (x === 0) ctxOnda.moveTo(x, y);
      else ctxOnda.lineTo(x, y);
    }
    ctxOnda.stroke();
    var xm = larguraOnda / 2,
      ym = alturaOnda / 2 - a * Math.sin(2 * Math.PI * xm / lambdaPx - 2 * Math.PI * fVisual * estado.tempo);
    ctxOnda.beginPath();
    ctxOnda.arc(xm, ym, 6, 0, Math.PI * 2);
    ctxOnda.fillStyle = p.ponto;
    ctxOnda.fill();

    if (!larguraTraco || !alturaTraco) return;
    ctxTraco.clearRect(0, 0, larguraTraco, alturaTraco);
    ctxTraco.strokeStyle = p.grade;
    ctxTraco.beginPath();
    ctxTraco.moveTo(0, alturaTraco / 2);
    ctxTraco.lineTo(larguraTraco, alturaTraco / 2);
    ctxTraco.stroke();
    ctxTraco.beginPath();
    ctxTraco.strokeStyle = p.ponto;
    ctxTraco.lineWidth = 2.5;
    var amplitudeTraco = estado.amplitude * (alturaTraco / 2 - 8),
      fase = Math.PI * ondas;
    for (var i = 0; i <= larguraTraco; i += 2) {
      var tempoPassado = (larguraTraco - i) / larguraTraco * 2,
        yt = alturaTraco / 2 - amplitudeTraco * Math.sin(fase - 2 * Math.PI * fVisual * (estado.tempo - tempoPassado));
      if (i === 0) ctxTraco.moveTo(i, yt);
      else ctxTraco.lineTo(i, yt);
    }
    ctxTraco.stroke();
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
  function aoFrequencia() {
    estado.frequencia = Number(frequencia.value);
    atualizarValores();
    desenhar();
    if (estado.tocando) window.AppLabAudio.tocarFrequencia(estado.frequencia);
  }
  function aoAmplitude() {
    estado.amplitude = Number(amplitude.value) / 100;
    atualizarValores();
    desenhar();
    window.AppLabAudio.ajustarVolume(estado.amplitude);
  }
  async function alternarSom() {
    if (estado.tocando) {
      window.AppLabAudio.pararTom();
      estado.tocando = false;
      botaoSom.textContent = "▶ Tocar som";
      status.textContent = "Som interrompido.";
      return;
    }
    try {
      if (!await window.AppLabAudio.desbloquear()) {
        throw new Error("Este navegador não conseguiu iniciar o áudio.");
      }
      if (!montado) return;
      if (!window.AppLabAudio.tocarFrequencia(estado.frequencia)) throw new Error("Este navegador não conseguiu iniciar o áudio.");
      window.AppLabAudio.ajustarVolume(estado.amplitude);
      window.AppLabAudio.silenciar(area.querySelector("#lab-mudo").checked);
      estado.tocando = true;
      botaoSom.textContent = "⏸ Parar som";
      status.textContent = "Som ativo. O volume está limitado.";
    } catch (erro) {
      if (!montado) return;
      status.textContent = "Não foi possível iniciar o áudio. Verifique as permissões e tente novamente.";
      console.error("Falha ao iniciar o áudio do LAB.", erro);
    }
  }
  function aoSilenciar() { window.AppLabAudio.silenciar(area.querySelector("#lab-mudo").checked); }

  frequencia.addEventListener("input", aoFrequencia);
  amplitude.addEventListener("input", aoAmplitude);
  botaoSom.addEventListener("click", alternarSom);
  area.querySelector("#lab-mudo").addEventListener("change", aoSilenciar);
  window.addEventListener("resize", aoRedimensionar);
  document.addEventListener("visibilitychange", aoVisibilidade);
  var observador = new ResizeObserver(aoRedimensionar);
  observador.observe(onda);
  observador.observe(traco);
  redimensionar();
  atualizarValores();
  desenhar();
  if (!reduzMovimento) estado.raf = requestAnimationFrame(animar);

  return function () {
    montado = false;
    if (estado.raf) cancelAnimationFrame(estado.raf);
    window.removeEventListener("resize", aoRedimensionar);
    document.removeEventListener("visibilitychange", aoVisibilidade);
    observador.disconnect();
    if (estado.tocando) window.AppLabAudio.pararTom();
  };
};
