/* Abas do topo: Quiz, Laboratório e Textos.
   - Antes de escolher o quiz (tela inicial): Laboratório e Textos abrem o primeiro quiz já na aba pedida
     (o script.js lê window.__abaInicial ou o #lab / #textos do endereço).
   - Depois (ligar(), chamado pelo script.js): cada aba toca o botão equivalente da barra de baixo,
     com o mesmo comportamento (inclusive o aviso "sair do quiz?").
   - A aba acesa acompanha a tela aberta: #lab → Laboratório, #textos → Textos, o resto → Quiz.
   As abas não escondem telas: quem mostra e esconde cada tela continua sendo o script.js. */
window.AppAbas = (function () {
  "use strict";
  var ABAS = ["quiz", "lab", "textos"],
    BOTAO = { quiz: "homebtn", lab: "labopen", textos: "textopen" },
    ligado = false;
  function el(i) {
    return document.getElementById(i);
  }
  function visivel(i) {
    var e = el(i);
    return !!e && !e.classList.contains("hidden");
  }
  function atual() {
    return visivel("lab") ? "lab" : visivel("textos") ? "textos" : "quiz";
  }
  function marcar() {
    var a = atual();
    ABAS.forEach(function (t) {
      var b = el("tab-" + t);
      if (!b) return;
      b.classList.toggle("on", t === a);
      b.setAttribute("aria-pressed", t === a ? "true" : "false");
    });
  }
  function naInicial(t) {
    if (t === "quiz") return;
    window.__abaInicial = t;
    try {
      history.replaceState(null, "", "#" + t);
    } catch (e) {}
    var c = document.querySelector("#landing [data-q]");
    if (c) c.click();
  }
  function tocar(t) {
    if (!ligado) return naInicial(t);
    var b = el(BOTAO[t]);
    if (b) b.click();
    window.scrollTo(0, 0);
  }
  ABAS.forEach(function (t) {
    var b = el("tab-" + t);
    if (b)
      b.onclick = function () {
        tocar(t);
      };
  });
  /* acompanha a troca de telas (o script.js mexe na classe "hidden" de #lab e #textos) */
  if (window.MutationObserver)
    ["lab", "textos"].forEach(function (i) {
      var e = el(i);
      if (e) new MutationObserver(marcar).observe(e, { attributes: true, attributeFilter: ["class"] });
    });
  marcar();
  return {
    ligar: function () {
      ligado = true;
      marcar();
    },
    marcar: marcar,
    tocar: tocar,
  };
})();
