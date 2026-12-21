window.AppLabAudio = (function () {
  var contexto = null,
    ganhoMestre = null,
    oscilador = null,
    ganhoTom = null,
    fluxoMicrofone = null,
    analisador = null,
    silenciado = false,
    volume = 0.7;

  function iniciarContexto() {
    var AudioContext = window.AudioContext || window.webkitAudioContext;
    if (contexto) return true;
    if (!AudioContext) return false;
    contexto = new AudioContext();
    ganhoMestre = contexto.createGain();
    ganhoMestre.gain.value = silenciado ? 0 : volume * 0.3;
    ganhoMestre.connect(contexto.destination);
    return true;
  }

  async function desbloquear() {
    if (!iniciarContexto()) return false;
    if (contexto.state === "suspended") await contexto.resume();
    return contexto.state === "running";
  }

  function ajustarVolume(valor) {
    volume = Math.max(0, Math.min(1, valor));
    if (ganhoMestre) ganhoMestre.gain.setTargetAtTime(silenciado ? 0 : volume * 0.3, contexto.currentTime, 0.03);
  }

  function silenciar(estado) {
    silenciado = !!estado;
    if (ganhoMestre) ganhoMestre.gain.setTargetAtTime(silenciado ? 0 : volume * 0.3, contexto.currentTime, 0.03);
  }

  function tocarFrequencia(frequencia) {
    if (!iniciarContexto()) return false;
    if (!oscilador) {
      oscilador = contexto.createOscillator();
      ganhoTom = contexto.createGain();
      oscilador.type = "sine";
      oscilador.frequency.value = frequencia;
      ganhoTom.gain.value = 0;
      oscilador.connect(ganhoTom);
      ganhoTom.connect(ganhoMestre);
      oscilador.start();
    }
    oscilador.frequency.setTargetAtTime(frequencia, contexto.currentTime, 0.02);
    ganhoTom.gain.setTargetAtTime(1, contexto.currentTime, 0.03);
    return true;
  }

  function pararTom() {
    if (ganhoTom && contexto) ganhoTom.gain.setTargetAtTime(0, contexto.currentTime, 0.03);
  }

  async function iniciarMicrofone() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error("Este navegador não permite acessar o microfone nesta página.");
    }
    if (!await desbloquear()) throw new Error("O áudio não pôde ser iniciado neste navegador.");
    var contextoAtual = contexto;
    try {
      fluxoMicrofone = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (contexto !== contextoAtual || contextoAtual.state === "closed") {
        pararMicrofone();
        throw new Error("A ativação do microfone foi interrompida.");
      }
      analisador = contextoAtual.createAnalyser();
      analisador.fftSize = 2048;
      contextoAtual.createMediaStreamSource(fluxoMicrofone).connect(analisador);
      return analisador;
    } catch (erro) {
      pararMicrofone();
      throw erro;
    }
  }

  function pararMicrofone() {
    if (fluxoMicrofone) fluxoMicrofone.getTracks().forEach(function (faixa) { faixa.stop(); });
    fluxoMicrofone = null;
    analisador = null;
  }

  function obterAnalisador() {
    return analisador;
  }

  function limpar() {
    pararTom();
    pararMicrofone();
    if (oscilador) oscilador.stop();
    oscilador = null;
    ganhoTom = null;
    if (contexto && contexto.state !== "closed") {
      contexto.close().catch(function (erro) { console.error("Não foi possível fechar o áudio do LAB.", erro); });
    }
    contexto = null;
    ganhoMestre = null;
  }

  return {
    desbloquear: desbloquear,
    ajustarVolume: ajustarVolume,
    silenciar: silenciar,
    tocarFrequencia: tocarFrequencia,
    pararTom: pararTom,
    iniciarMicrofone: iniciarMicrofone,
    pararMicrofone: pararMicrofone,
    obterAnalisador: obterAnalisador,
    limpar: limpar,
  };
})();
