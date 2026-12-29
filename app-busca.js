/* Busca "O que você quer rever?" (botão #buscaopen em "Para estudar"): procura uma palavra nos temas, nas lições
   (licao-<quiz>.js), nas fórmulas (formulas-<quiz>.js) e nos textos para ler (#ler). Usa o painel #licao (Licao.ui).
   Tocar num resultado abre a página do tema, a lição, o "Lembrar" do tema ou o texto. Sem acento e sem maiúscula. */
(function () {
  "use strict";
  var at = null; /* {botao, quizId, areas, termo} */
  var MAX = 12;
  function norm(t) { return String(t == null ? "" : t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\[\[|\]\]/g, "").toLowerCase(); }
  function U() { return Licao.ui; }
  function licoes() { return (window.LICOES || {})[at.quizId] || []; }
  function formulas() { return (window.FORMULAS || {})[at.quizId] || {}; }
  function nomeArea(a) { return (at.areas || {})[a] || a; }

  /* lista de itens procuráveis: {tipo, titulo, texto, abrir} */
  function indice() {
    var I = [], F = formulas();
    Object.keys(at.areas || {}).forEach(function (a) {
      I.push({ tipo: "Tema", titulo: nomeArea(a), texto: nomeArea(a), abrir: function () { Tema.pagina(a); } });
    });
    licoes().forEach(function (l) {
      var partes = (l.resumo || []).slice();
      l.telas.forEach(function (t) { partes.push(t.texto, t.titulo, t.enunciado, t.erro, t.certo, t.q, (t.passos || []).join(" ")); });
      I.push({ tipo: "Lição", titulo: l.titulo, texto: partes.join(" "), abrir: function () { U().abrir(l, mostrar); } });
    });
    Object.keys(F).forEach(function (a) {
      if (a === "_sem") return;
      (F[a].f || []).forEach(function (f) {
        I.push({ tipo: "Fórmula", titulo: f.nome + " (" + nomeArea(a) + ")", texto: [f.eq, f.uso].concat(f.letras.map(function (l) { return l.join(" "); })).join(" "),
          abrir: function () { Tema.lembrar(a); } });
      });
    });
    var ler = document.getElementById("ler");
    if (ler && !ler.hidden) Array.prototype.forEach.call(ler.querySelectorAll(":scope > details.rs"), function (d) {
      var s = d.querySelector("summary");
      I.push({ tipo: "Texto", titulo: s ? s.textContent.replace(/\s*\(\d+ min\)\s*$/, "") : "Texto", texto: d.textContent, abrir: function () { abrirTexto(ler, d); } });
    });
    return I;
  }
  function abrirTexto(ler, d) {
    U().sair();
    ler.open = true; d.open = true;
    var s = d.querySelector("summary");
    if (s) { s.focus(); if (s.scrollIntoView) s.scrollIntoView({ block: "start" }); }
  }
  /* trecho do texto em volta da palavra achada */
  var SUP = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "−": "⁻", "-": "⁻" };
  function plano(t) {
    return String(t).replace(/<sup>(.*?)<\/sup>/g, function (m, x) { return x.split("").map(function (c) { return SUP[c] || c; }).join(""); })
      .replace(/<[^>]+>/g, "").replace(/\[\[|\]\]/g, "").replace(/\s+/g, " ").trim();
  }
  function trecho(texto, q) {
    var limpo = plano(texto), i = norm(limpo).indexOf(q);
    if (i < 0) return limpo.length > 100 ? limpo.slice(0, 100) + "…" : limpo; /* achou só no título */
    var ini = Math.max(0, i - 40), fim = Math.min(limpo.length, i + q.length + 60);
    return (ini ? "…" : "") + limpo.slice(ini, fim) + (fim < limpo.length ? "…" : "");
  }
  /* todas as palavras da busca precisam aparecer; título que contém a busca vem antes */
  function procurar(termo) {
    var q = norm(termo).trim(), P = q.split(/\s+/).filter(Boolean);
    if (q.length < 2) return [];
    return indice().map(function (it) {
      var t = norm(it.titulo + " " + it.texto);
      if (!P.every(function (p) { return t.indexOf(p) >= 0; })) return null;
      return { it: it, nota: (norm(it.titulo).indexOf(q) >= 0 ? 0 : 2) + (it.tipo === "Tema" ? 0 : 1) };
    }).filter(Boolean).sort(function (a, b) { return a.nota - b.nota; }).slice(0, MAX).map(function (r) { return r.it; });
  }

  function resultados(lista) {
    var box = document.getElementById("buscares"), esc = U().esc, q = norm(at.termo).trim();
    if (q.length < 2) { box.innerHTML = '<p class="busca-dica">Digite pelo menos 2 letras. Exemplos: corrente, potência, resistor.</p>'; return; }
    if (!lista.length) { box.innerHTML = '<p class="busca-dica">Nada encontrado. Tente outra palavra.</p>'; return; }
    box.innerHTML = lista.map(function (it, i) {
      return '<button type="button" class="btn alt lic-item busca-item" data-i="' + i + '"><span><em class="busca-tipo">' + esc(it.tipo) + "</em> " + esc(it.titulo) +
        "</span>" + (it.tipo === "Tema" ? "" : "<small>" + esc(trecho(it.texto, q.split(/\s+/)[0])) + "</small>") + "</button>";
    }).join("");
    box.querySelectorAll(".busca-item").forEach(function (b) { b.onclick = function () { lista[+b.getAttribute("data-i")].abrir(); }; });
  }

  function mostrar() {
    var u = U(), p = u.painel();
    p.innerHTML = '<div class="lic-topo"><b>O que você quer rever?</b><button type="button" class="btn alt" id="licfechar" aria-label="Fechar">' + u.ic("fechar") +
      '</button></div><div class="busca"><label class="nl" for="buscatxt">Busque um tema, uma palavra ou uma fórmula</label>' +
      '<input type="search" id="buscatxt" autocomplete="off" placeholder="Ex.: corrente"><div id="buscares" aria-live="polite"></div></div>';
    Licao.focoAoFechar(at.botao);
    u.mostrar();
    document.getElementById("licfechar").onclick = u.fechar;
    var inp = document.getElementById("buscatxt");
    inp.value = at.termo || "";
    inp.oninput = function () { at.termo = inp.value; resultados(procurar(inp.value)); };
    resultados(procurar(inp.value));
    inp.focus();
  }

  function montar(botao, quizId, areas) {
    at = { botao: botao, quizId: quizId, areas: areas, termo: "" };
    if (!botao) return;
    botao.hidden = !window.Tema;
    botao.onclick = mostrar;
  }
  window.Busca = { montar: montar, procurar: function (t) { return procurar(t).map(function (it) { return it.tipo + ": " + it.titulo; }); } };
})();
