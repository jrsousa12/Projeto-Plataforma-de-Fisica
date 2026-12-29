/* Glossário nas lições (app-licao.js chama Glossario.ligar a cada tela): a 1ª vez que um termo de glossario-<quiz>.js
   aparece na tela, ele fica sublinhado; ao tocar, abre uma caixa com a definição curta embaixo do texto.
   Dados: window.GLOSSARIO[quiz] = [{t: "Termo", v: ["formas no texto"], cs?: true (maiúscula conta), d: "definição", fonte}].
   Não marca dentro de botões (alternativas do exercício) nem dentro de outro termo. */
(function () {
  "use strict";
  function lista(quizId) { return (window.GLOSSARIO || {})[quizId] || []; }
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  /* uma expressão com todas as formas, das mais longas para as mais curtas ("resistência interna" antes de "resistência") */
  function montarRe(G) {
    var F = [];
    G.forEach(function (g, i) { g.v.forEach(function (v) { F.push({ v: v, i: i }); }); });
    F.sort(function (a, b) { return b.v.length - a.v.length; });
    return { F: F, re: new RegExp("(^|[^\\p{L}\\d])(" + F.map(function (f) { return escRe(f.v); }).join("|") + ")(?![\\p{L}\\d])", "giu") };
  }
  function achar(R, G, achado) {
    var b = achado.toLowerCase();
    for (var k = 0; k < R.F.length; k++) {
      var f = R.F[k];
      if (G[f.i].cs ? f.v === achado : f.v.toLowerCase() === b) return f.i;
    }
    return -1;
  }
  function textos(box) {
    var w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) { return n.parentNode.closest("button, .glo-box") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }
    }), L = [], n;
    while ((n = w.nextNode())) L.push(n);
    return L;
  }
  function ligar(box, quizId) {
    var G = lista(quizId);
    if (!box || !G.length) return 0;
    var R = montarRe(G), usados = {}, n = 0;
    textos(box).forEach(function (no) {
      var s = no.nodeValue, frag = null, ult = 0, m;
      R.re.lastIndex = 0;
      while ((m = R.re.exec(s))) {
        var i = achar(R, G, m[2]);
        if (i < 0 || usados[i]) continue;
        usados[i] = true; n++;
        frag = frag || document.createDocumentFragment();
        var ini = m.index + m[1].length;
        frag.appendChild(document.createTextNode(s.slice(ult, ini)));
        var bt = document.createElement("button");
        bt.type = "button"; bt.className = "glo"; bt.setAttribute("data-g", i); bt.setAttribute("aria-expanded", "false");
        bt.textContent = m[2];
        frag.appendChild(bt);
        ult = ini + m[2].length;
      }
      if (frag) { frag.appendChild(document.createTextNode(s.slice(ult))); no.parentNode.replaceChild(frag, no); }
    });
    box.querySelectorAll(".glo").forEach(function (bt) { bt.onclick = function () { mostrar(box, G, bt); }; });
    return n;
  }
  function mostrar(box, G, bt) {
    var aberto = bt.getAttribute("aria-expanded") === "true", c = box.querySelector(".glo-box");
    box.querySelectorAll(".glo").forEach(function (o) { o.setAttribute("aria-expanded", "false"); });
    if (aberto) { if (c) c.remove(); return; }
    var g = G[+bt.getAttribute("data-g")], u = window.Licao ? Licao.ui : null;
    if (!c) { c = document.createElement("p"); c.className = "glo-box"; c.setAttribute("role", "note"); }
    c.innerHTML = "<b>" + (u ? u.esc(g.t) : g.t) + ":</b> " + (u ? u.txt(g.d) : g.d);
    /* a caixa entra logo depois do parágrafo (ou item) onde está a palavra */
    var bloco = bt.closest("p, li, h3") || bt.parentNode;
    if (bloco.tagName === "LI") bloco.appendChild(c); else bloco.parentNode.insertBefore(c, bloco.nextSibling);
    bt.setAttribute("aria-expanded", "true");
  }
  window.Glossario = { ligar: ligar, lista: lista };
})();
