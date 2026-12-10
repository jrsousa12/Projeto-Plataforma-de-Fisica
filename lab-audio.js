/* Som do laboratório de ondas: um tom puro (senoide) e, na aba "Meu som", o microfone.
   Volume máximo limitado a 30% por segurança; nada do microfone é gravado nem sai do aparelho. */
(function () {
  "use strict";
  var L = (window.LabOndas = window.LabOndas || { abas: [] });
  var ctx = null,
    geral = null,
    osc = null,
    ganho = null,
    mic = null,
    VOL = 0.3,
    amp = 1,
    mudo = false;

  function preparar() {
    if (ctx) return true;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    try {
      ctx = new AC();
      geral = ctx.createGain();
      geral.gain.value = 0;
      geral.connect(ctx.destination);
      return true;
    } catch (e) {
      return false;
    }
  }
  function aplicarVolume() {
    if (geral) geral.gain.setTargetAtTime(mudo ? 0 : VOL * amp, ctx.currentTime, 0.03);
  }

  L.som = {
    existe: function () {
      return !!(window.AudioContext || window.webkitAudioContext);
    },
    /* Liga (ou destrava) o áudio; o navegador só deixa depois de um toque do aluno. Devolve uma Promise<bool>. */
    ligar: function () {
      if (!preparar()) return Promise.resolve(false);
      if (ctx.state !== "suspended") return Promise.resolve(true);
      return ctx.resume().then(
        function () {
          return true;
        },
        function () {
          return false;
        }
      );
    },
    tocar: function (f) {
      if (!preparar()) return false;
      if (!osc) {
        osc = ctx.createOscillator();
        ganho = ctx.createGain();
        ganho.gain.value = 0;
        osc.type = "sine";
        osc.connect(ganho);
        ganho.connect(geral);
        osc.start();
      }
      osc.frequency.setTargetAtTime(f, ctx.currentTime, 0.02);
      ganho.gain.setTargetAtTime(1, ctx.currentTime, 0.03);
      aplicarVolume();
      return true;
    },
    frequencia: function (f) {
      if (osc) osc.frequency.setTargetAtTime(f, ctx.currentTime, 0.02);
    },
    /* a: 0,1 a 1 (a amplitude da onda muda o volume que se ouve) */
    amplitude: function (a) {
      amp = Math.max(0.1, Math.min(1, Number(a) || 1));
      aplicarVolume();
    },
    silenciar: function (m) {
      mudo = !!m;
      aplicarVolume();
    },
    /* Microfone: devolve uma Promise com o analisador (para ler a onda), ou falha se o aluno negar. */
    microfone: function () {
      if (mic) return Promise.resolve(mic.analisador);
      if (!preparar() || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia)
        return Promise.reject(new Error("sem microfone"));
      return L.som
        .ligar()
        .then(function () {
          return navigator.mediaDevices.getUserMedia({
            audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
          });
        })
        .then(function (fluxo) {
          var an = ctx.createAnalyser();
          an.fftSize = 2048;
          an.smoothingTimeConstant = 0.1;
          ctx.createMediaStreamSource(fluxo).connect(an);
          mic = { fluxo: fluxo, analisador: an };
          return an;
        });
    },
    taxa: function () {
      return ctx ? ctx.sampleRate : 44100;
    },
    /* Para o tom e desliga o microfone (ao trocar de aba ou sair do laboratório). */
    parar: function () {
      if (ganho) ganho.gain.setTargetAtTime(0, ctx.currentTime, 0.03);
      if (mic) {
        mic.fluxo.getTracks().forEach(function (t) {
          t.stop();
        });
        mic = null;
      }
    },
  };
})();
