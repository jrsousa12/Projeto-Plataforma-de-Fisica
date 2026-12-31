/* Passeio rápido na 1ª vez (aluno novo): ao abrir um assunto, 3 dicas apontam Missão de hoje, Temas e a aba Revisar.
   Aparece uma vez só (eletriz:passeio = "1" ao terminar, pular ou Esc); nunca para quem já tem respostas guardadas
   (eletriz:perfil) nem com o Modo projetor ligado. script.js chama Passeio.mostrar() ao montar a tela do assunto. */
(function () {
  "use strict";
  var K = "eletriz:passeio";
  var DICAS = [
    { alvo: "#missao", t: "Missão de hoje", d: "Comece por aqui: um pouco de lição e algumas questões, todo dia." },
    { alvo: "#licopen", t: "Temas", d: "Cada tema tem uma lição curta, um resumo para lembrar e um treino." },
    { alvo: '#bnav [data-aba="revisar"]', t: "Revisar", d: "As questões que você errou voltam aqui, nos dias certos." }
  ];
  function ler(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function temRespostas() {
    try { var p = JSON.parse(ler("eletriz:perfil") || "{}"); return !!p && Object.keys(p).length > 0; } catch (e) { return false; }
  }
  /* conta pura: o passeio ainda não foi visto, o aluno é novo e o projetor está desligado */
  function precisa() {
    if (window.__semPasseio) return false; /* testes antigos (build/navegador.py) */
    return ler(K) !== "1" && !temRespostas() && ler("eletriz:proj") !== "true" && !document.documentElement.hasAttribute("data-proj");
  }
  function visivel(el) { return !!el && !el.hidden && el.getClientRects().length > 0; }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function abrirPasseio() {
    var lista = DICAS.filter(function (x) { return visivel(document.querySelector(x.alvo)); }), k = 0, alvo = null;
    if (!lista.length) return;
    var caixa = document.createElement("div");
    caixa.id = "passeio"; caixa.className = "passeio";
    caixa.setAttribute("role", "dialog"); caixa.setAttribute("aria-label", "Dicas para começar");
    document.body.appendChild(caixa);
    function limpar() { if (alvo) alvo.classList.remove("passeio-alvo"); alvo = null; }
    /* saiu da tela do assunto (rodada, lista de assuntos, outra aba): a caixa não pode cobrir a outra tela */
    var vigia = setInterval(function () { if (!visivel(document.getElementById("home"))) fim(); }, 250);
    /* devolver: o aluno encerrou (botão ou Esc) e o foco vai para o começo do estudo */
    function fim(devolver) {
      clearInterval(vigia); limpar(); caixa.remove(); document.removeEventListener("keydown", tecla, true);
      try { localStorage.setItem(K, "1"); } catch (e) {}
      var b = devolver && (document.getElementById("misir") || document.getElementById("go"));
      if (b) b.focus();
    }
    function tecla(e) {
      var l = document.getElementById("licao");
      if (e.key !== "Escape" || (l && !l.hidden)) return; /* com a lição por cima, o Esc é só dela */
      e.preventDefault(); fim(true);
    }
    /* celular baixo: a caixa não pode cobrir o que aponta (rola a página ou sobe a caixa) */
    function ajustar() {
      caixa.classList.remove("no-alto");
      var a = alvo.getBoundingClientRect(), c = caixa.getBoundingClientRect();
      if (a.bottom + 8 <= c.top || a.top >= c.bottom) return;
      window.scrollBy(0, a.bottom + 12 - c.top);
      a = alvo.getBoundingClientRect();
      if (a.top < 0 || (a.bottom + 8 > c.top && a.top < c.bottom)) { caixa.classList.add("no-alto"); alvo.scrollIntoView({ block: "end" }); }
    }
    function ir(n) {
      k = n; limpar();
      var x = lista[k], ultima = k === lista.length - 1;
      alvo = document.querySelector(x.alvo); alvo.classList.add("passeio-alvo");
      if (alvo.scrollIntoView) alvo.scrollIntoView({ block: "center" });
      caixa.innerHTML = '<small>' + (k + 1) + " de " + lista.length + "</small><b>" + esc(x.t) + "</b><p>" + esc(x.d) + '</p><div class="passbt">' +
        '<button type="button" class="btn alt" id="passpular">Pular</button><button type="button" class="btn" id="passprox">' +
        (ultima ? "Entendi" : "Próxima") + "</button></div>";
      document.getElementById("passpular").onclick = function () { fim(true); };
      document.getElementById("passprox").onclick = function () { if (ultima) fim(true); else ir(k + 1); };
      ajustar();
      document.getElementById("passprox").focus({ preventScroll: true });
    }
    document.addEventListener("keydown", tecla, true);
    ir(0);
  }
  /* espera a tela do assunto aparecer (a missão é desenhada logo depois) */
  function mostrar() {
    if (!precisa() || document.getElementById("passeio")) return;
    setTimeout(function () { if (precisa() && !document.getElementById("passeio") && visivel(document.getElementById("home"))) abrirPasseio(); }, 500);
  }
  window.Passeio = { precisa: precisa, mostrar: mostrar };
})();
