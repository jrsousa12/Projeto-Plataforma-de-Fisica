/* Painel de retorno que sobe de baixo (envolve #fb, a fonte e o #next): verde no acerto, vermelho no erro.
   app-retorno.js chama Painel.abrir(ok); show() do script.js chama Painel.nova() (fecha e faz a pergunta entrar pela direita).
   Fecha sozinho quando a tela da pergunta some (resultado, saída). */
(function () {
  var p = document.getElementById("painel"),
    quiz = document.getElementById("quiz");
  if (!p) return;
  function fechar() {
    p.classList.remove("on", "ok", "no");
    document.body.classList.remove("painel-on");
    if (quiz) quiz.style.paddingBottom = "";
  }
  function abrir(ok) {
    if (window.Projetor && Projetor.segurar(ok)) return; /* modo projetor: espera "Mostrar resposta" */
    p.classList.remove("ok", "no");
    p.classList.add("on", ok ? "ok" : "no");
    p.scrollTop = 0;
    document.body.classList.add("painel-on");
    /* folga do tamanho do painel: dá para rolar e ver todas as alternativas acima dele */
    if (quiz) quiz.style.paddingBottom = p.offsetHeight + 16 + "px";
    var n = document.getElementById("next");
    if (n)
      setTimeout(function () {
        try {
          n.focus({ preventScroll: true });
        } catch (e) {
          n.focus();
        }
      }, 50);
  }
  function nova() {
    if (window.Projetor) Projetor.nova();
    var aberto = p.classList.contains("on");
    fechar();
    if (!quiz || !aberto) return;
    quiz.classList.remove("q-entra");
    void quiz.offsetWidth;
    quiz.classList.add("q-entra");
  }
  if (quiz && window.MutationObserver)
    new MutationObserver(function () {
      if (quiz.classList.contains("hidden")) fechar();
    }).observe(quiz, { attributes: true, attributeFilter: ["class"] });
  window.Painel = { abrir: abrir, fechar: fechar, nova: nova };
})();
