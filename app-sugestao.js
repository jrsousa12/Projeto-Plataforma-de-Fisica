/* Cartão abaixo dos anéis na tela inicial: "Continuar de onde parou" (rodada guardada em <prefixo>sess)
   ou "Sugestão do dia": erros no assunto com mais erros → assunto ainda não começado → quanto falta para a meta.
   Retomar: guarda "qz-continuar" e, já no assunto, toca sozinho em "Voltar ao quiz atual" (#retq). */
(function () {
  var L = window.QuizLista ? QuizLista.lista : [],
    NOH = !/^https?:$/.test(location.protocol) || window !== window.top;
  function ler(k) {
    try {
      return JSON.parse(localStorage.getItem(k));
    } catch (e) {
      return null;
    }
  }
  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function abrir(id, hash) {
    if (NOH && window.QuizEscolha) {
      QuizEscolha.abrir(id);
      if (hash && window.Abas) setTimeout(function () { Abas.ir(hash); }, 400);
    } else location.href = "?q=" + id + (hash ? "#" + hash : "");
  }
  /* já no assunto: retoma a rodada pedida pelo cartão */
  function retomarSePedido() {
    var id = sessionStorage.getItem("qz-continuar"),
      n = 0;
    if (!id) return;
    (function tenta() {
      var b = document.getElementById("retq");
      if (Abas.quiz && Abas.quiz.id === id && b && !b.classList.contains("hidden")) {
        sessionStorage.removeItem("qz-continuar");
        b.click();
      } else if (++n < 40) setTimeout(tenta, 100);
      else {
        /* a rodada guardada não pôde ser retomada (perguntas mudaram): apaga para o cartão não insistir */
        sessionStorage.removeItem("qz-continuar");
        var q = (window.QuizLista ? QuizLista.lista : []).filter(function (x) { return x.id === id; })[0];
        if (q) try { localStorage.removeItem(q.prefixo + "sess"); } catch (e) {}
      }
    })();
  }
  function sessao() {
    for (var i = 0; i < L.length; i++) {
      var S = ler(L[i].prefixo + "sess");
      if (S && S.v === 2 && /^(estudo|tempo|simulado)$/.test(S.m) && Array.isArray(S.ids) && Array.isArray(S.r) && S.ids.length && Date.now() - S.at < 432e5)
        return { q: L[i], n: Math.min(S.r.length + 1, S.ids.length), de: S.ids.length };
    }
    return null;
  }
  function sugestao() {
    var mais = null, k;
    L.forEach(function (q) {
      var b = ler(q.prefixo + "book"),
        n = b && typeof b === "object" ? Object.keys(b).length : 0;
      if (n && (!mais || n > mais.n)) mais = { q: q, n: n };
    });
    if (mais)
      return { t: "Revise seus erros", s: mais.n + (mais.n === 1 ? " erro guardado" : " erros guardados") + " em " + mais.q.nome + ".", ic: "revisar", id: mais.q.id, h: "revisar", bt: "Revisar agora" };
    var P = ler("eletriz:perfil") || {},
      novo = L.filter(function (q) {
        for (k in P) if (k.charAt(0) === q.letra) return false;
        return true;
      })[0];
    if (novo) return { t: "Comece por " + novo.nome, s: "Você ainda não respondeu nada deste assunto. Comece pela missão de hoje.", ic: novo.id, id: novo.id, bt: "Começar" };
    var h = window.Meta && Meta.hoje ? Meta.hoje() : { n: 0, goal: 10 };
    if (h.n < h.goal) {
      var f = h.goal - h.n;
      return { t: "Faltam " + f + (f === 1 ? " questão" : " questões") + " para a meta de hoje", s: "Uma rodada rápida resolve.", ic: "alvo", id: L[0].id, bt: "Jogar" };
    }
    return { t: "Meta de hoje cumprida", s: "Quer mais? Escolha um assunto abaixo.", ic: "certo" };
  }
  function desenhar() {
    var el = document.getElementById("sugestao");
    if (!el) return;
    var S = sessao(), c;
    if (S) c = { t: "Continuar de onde parou", s: S.q.nome + " · pergunta " + S.n + " de " + S.de, ic: S.q.id, id: S.q.id, bt: "Continuar", cont: true };
    else c = sugestao();
    el.innerHTML =
      '<div class="sgic">' + Icone(c.ic) + '</div><div class="sgtx"><small>' + (S ? "Rodada guardada" : "Sugestão do dia") + "</small><b>" + esc(c.t) + "</b><span>" + esc(c.s) + "</span></div>" +
      (c.id ? '<button type="button" class="btn">' + esc(c.bt) + "</button>" : "");
    var b = el.querySelector("button");
    if (b)
      b.onclick = function () {
        if (c.cont) sessionStorage.setItem("qz-continuar", c.id);
        abrir(c.id, c.h);
      };
  }
  window.Sugestao = { desenhar: desenhar, retomarSePedido: retomarSePedido };
  desenhar();
})();
