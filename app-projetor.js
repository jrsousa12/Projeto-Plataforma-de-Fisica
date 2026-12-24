/* Modo projetor (visual premium, fase 6): para usar na sala com o projetor. Liga no Perfil (#proj) ou na tela do
   assunto (#projb); chave eletriz:proj. Com ele: <html data-proj>, sempre claro, letra maior, sem anéis, apelido e
   selos (estilo-largas.css). Na pergunta, a resposta (cores, painel, som) espera o toque em "Mostrar resposta"
   (#mostrar): Painel.abrir pergunta a Projetor.segurar(ok) antes de abrir. No simulado não há retorno, nada muda. */
(function () {
  var h = document.documentElement,
    K = "eletriz:proj",
    quiz = document.getElementById("quiz"),
    pend = null,
    fila = [];
  function on() {
    try {
      return localStorage.getItem(K) === "true";
    } catch (e) {
      return false;
    }
  }
  function temaSalvo() {
    try {
      return JSON.parse(localStorage.getItem("eletriz:theme"));
    } catch (e) {
      return null;
    }
  }
  function aplicar() {
    var o = on();
    if (o) {
      h.setAttribute("data-proj", "");
      h.setAttribute("data-theme", "light");
    } else {
      h.removeAttribute("data-proj");
      var t = temaSalvo();
      if (t === "dark" || t === "light") h.setAttribute("data-theme", t);
      else h.removeAttribute("data-theme");
    }
    ["proj", "projb"].forEach(function (id) {
      var b = document.getElementById(id);
      if (b) b.setAttribute("aria-pressed", o ? "true" : "false");
    });
  }
  function ligar(v) {
    try {
      localStorage.setItem(K, v ? "true" : "false");
    } catch (e) {}
    aplicar();
  }
  /* chamado por Painel.abrir: segura o retorno até o toque; devolve true se segurou */
  function segurar(ok) {
    if (!on() || !quiz || quiz.classList.contains("mostrou")) return false;
    pend = ok;
    var m = document.getElementById("mostrar");
    if (m) {
      m.hidden = false;
      setTimeout(function () {
        m.focus();
      }, 50);
    }
    return true;
  }
  function mostrar() {
    if (pend === null) return;
    var ok = pend;
    pend = null;
    quiz.classList.add("mostrou");
    this.hidden = true;
    fila.splice(0).forEach(function (f) {
      f();
    });
    if (window.FX) FX.hit(ok);
    if (window.Painel) Painel.abrir(ok);
  }
  /* nova pergunta: tudo escondido de novo */
  /* o que o script.js deixa para depois do toque (pontos, sequência, bolinhas) */
  function depois(f) {
    fila.push(f);
  }
  function nova() {
    pend = null;
    fila.splice(0).forEach(function (f) {
      f();
    });
    if (quiz) quiz.classList.remove("mostrou");
    var m = document.getElementById("mostrar");
    if (m) m.hidden = true;
  }
  aplicar();
  ["proj", "projb"].forEach(function (id) {
    var b = document.getElementById(id);
    if (b)
      b.onclick = function () {
        ligar(!on());
      };
  });
  var m = document.getElementById("mostrar");
  if (m) m.onclick = mostrar;
  window.Projetor = { on: on, ligar: ligar, segurar: segurar, nova: nova, depois: depois, aplicar: aplicar };
})();
