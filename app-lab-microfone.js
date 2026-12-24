window.AppLabExperimentos.microfone = function (area) {
  var estado = { ativo: false, montado: true, raf: null, analisador: null };
  area.innerHTML =
    '<section class="lab-cartao"><h2 class="lab-titulo">Meu som</h2>' +
    '<p class="lab-explica">Ative o microfone para observar o formato da sua voz. O áudio é analisado na memória desta página: não é gravado nem enviado a servidores.</p>' +
    '<div class="lab-canvas-caixa"><canvas class="lab-canvas" id="lab-microfone" style="height:180px" aria-label="Osciloscópio da voz captada pelo microfone"></canvas></div>' +
    '<div class="lab-botoes"><button type="button" class="lab-controle" id="lab-mic-iniciar">'+(window.Icone ? Icone("som") : "")+' Ativar microfone</button>' +
    '<button type="button" class="lab-controle" id="lab-mic-parar" hidden>Desligar</button></div>' +
    '<p class="lab-aviso">O navegador pedirá sua permissão. Use este recurso apenas em um aparelho com microfone e desligue-o ao terminar.</p>' +
    '<p class="lab-status" id="lab-mic-status" aria-live="polite">Microfone desligado.</p></section>';
  var canvas = area.querySelector("#lab-microfone"),
    ctx = canvas.getContext("2d"),
    botaoIniciar = area.querySelector("#lab-mic-iniciar"),
    botaoParar = area.querySelector("#lab-mic-parar"),
    status = area.querySelector("#lab-mic-status"),
    largura = 0,
    altura = 0,
    dados = null;
  function redimensionar() {
    var dpr = window.devicePixelRatio || 1,
      r = canvas.getBoundingClientRect();
    largura = r.width;
    altura = r.height;
    canvas.width = largura * dpr;
    canvas.height = altura * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function desenhar() {
    if (!estado.ativo || !estado.analisador || !largura) return;
    if (!dados || dados.length !== estado.analisador.fftSize) dados = new Uint8Array(estado.analisador.fftSize);
    estado.analisador.getByteTimeDomainData(dados);
    var p = window.AppLabUtil.paleta();
    ctx.clearRect(0, 0, largura, altura);
    ctx.strokeStyle = p.grade;
    ctx.beginPath(); ctx.moveTo(0, altura / 2); ctx.lineTo(largura, altura / 2); ctx.stroke();
    ctx.strokeStyle = p.onda; ctx.lineWidth = 2; ctx.beginPath();
    for (var i = 0; i < dados.length; i++) {
      var x = i * largura / dados.length,
        y = altura / 2 - (dados[i] - 128) / 128 * (altura / 2);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    estado.raf = requestAnimationFrame(desenhar);
  }
  async function iniciar() {
    status.textContent = "Solicitando acesso ao microfone…";
    botaoIniciar.disabled = true;
    try {
      estado.analisador = await window.AppLabAudio.iniciarMicrofone();
      if (!estado.montado) {
        window.AppLabAudio.pararMicrofone();
        return;
      }
      estado.ativo = true;
      botaoIniciar.hidden = true;
      botaoIniciar.disabled = false;
      botaoParar.hidden = false;
      status.textContent = "Microfone ativo. Fale, cante ou assobie para observar a onda.";
      estado.raf = requestAnimationFrame(desenhar);
    } catch (erro) {
      if (!estado.montado) return;
      botaoIniciar.disabled = false;
      status.textContent = erro.name === "NotAllowedError"
        ? "A permissão foi negada. Autorize o microfone nas configurações do navegador para usar este experimento."
        : "Não foi possível acessar o microfone. Verifique se há um microfone conectado e tente novamente.";
      console.error("Falha ao iniciar o microfone do LAB.", erro);
    }
  }
  function parar() {
    window.AppLabAudio.pararMicrofone();
    estado.ativo = false;
    estado.analisador = null;
    if (estado.raf) cancelAnimationFrame(estado.raf);
    estado.raf = null;
    botaoIniciar.hidden = false;
    botaoParar.hidden = true;
    status.textContent = "Microfone desligado. O áudio não foi gravado.";
    ctx.clearRect(0, 0, largura, altura);
  }
  function aoRedimensionar() { redimensionar(); }
  botaoIniciar.addEventListener("click", iniciar);
  botaoParar.addEventListener("click", parar);
  window.addEventListener("resize", aoRedimensionar);
  var observador = new ResizeObserver(aoRedimensionar);
  observador.observe(canvas);
  redimensionar();

  return function () {
    estado.montado = false;
    window.AppLabAudio.pararMicrofone();
    estado.ativo = false;
    if (estado.raf) cancelAnimationFrame(estado.raf);
    window.removeEventListener("resize", aoRedimensionar);
    observador.disconnect();
  };
};
