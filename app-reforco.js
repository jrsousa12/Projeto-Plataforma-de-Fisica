/* Missão extra (reforço automático, item 6 do "App de estudo"): cartão #reforco, logo abaixo da missão do dia.
   Aparece quando um tema tem 5+ respostas e menos de 50% de acerto (mesma conta da página do tema, Tema.dominio).
   Tema = o de menor acerto, evitando o tema da missão do dia quando houver outro. Uma por dia por assunto.
   Começar → lição curta (resumo da lição + fórmulas do tema, com "Ver a lição completa" quando houver lição)
   → 5 questões: 4 fáceis e 1 média, primeiro as nunca vistas e as já erradas. Tema sem resumo nem fórmula vai direto às questões.
   O aluno não lê "reforço" nem "dificuldade": para ele é uma missão a mais. Feita em <prefixo>reforco = {dia, feita}.
   script.js chama Reforco.terminou(order) ao fim de cada rodada. */
(function () {
  "use strict";
  var MIN = 5, LIMITE = 50, CURVA = [1, 1, 2, 1, 1];
  var at = null, lista = null; /* at = {el, quizId, prefixo, iniciar, areas}; lista = a rodada extra em andamento */

  function nivelQ(q) { return q.n === 1 || q.n === 3 ? q.n : 2; }
  /* o = {temas, dominio(área) → {resp, p}, evitar?} → área ou null */
  function temaFraco(o) {
    var F = o.temas.map(function (a) { return { a: a, d: o.dominio(a) }; })
      .filter(function (x) { return x.d.resp >= MIN && x.d.p != null && x.d.p < LIMITE; })
      .sort(function (x, y) { return x.d.p - y.d.p; });
    var outro = F.filter(function (x) { return x.a !== o.evitar; })[0];
    return (outro || F[0] || {}).a || null;
  }
  /* o = {banco, perfil, temas, dominio, evitar?, rand?} → {tema, lista} ou null */
  function planejar(o) {
    var T = temaFraco(o), rand = o.rand || Math.random;
    if (!T) return null;
    var livres = [];
    o.banco.forEach(function (q, i) { if (q.t === T) livres.push(i); });
    function chave(i, alvo) {
      var e = o.perfil[o.banco[i].id];
      return [Math.abs(nivelQ(o.banco[i]) - alvo), !e || !e[0] ? 0 : e[1] < e[0] ? 0 : 1, e ? e[2] || 0 : 0, rand()];
    }
    var out = [];
    CURVA.forEach(function (alvo) {
      if (!livres.length) return;
      var i = livres.map(function (i) { return { i: i, c: chave(i, alvo) }; }).sort(function (x, y) {
        for (var k = 0; k < x.c.length; k++) if (x.c[k] !== y.c[k]) return x.c[k] - y.c[k];
        return 0;
      })[0].i;
      livres.splice(livres.indexOf(i), 1); out.push(i);
    });
    return { tema: T, lista: out };
  }

  function hoje() { var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function feita() {
    try { var v = JSON.parse(localStorage.getItem(at.prefixo + "reforco")); return !!(v && v.dia === hoje() && v.feita); } catch (e) { return false; }
  }
  function plano() {
    return planejar({
      banco: (window.BANKS || {})[at.quizId] || [], perfil: window.Perfil ? Perfil.ler() : {}, temas: Object.keys(at.areas || {}),
      dominio: function (a) { return Tema.dominio(at.quizId, a); }, evitar: window.Missao && Missao.temaHoje ? Missao.temaHoje() : null
    });
  }
  function U() { return Licao.ui; }
  function nome(a) { return U().esc((at.areas || {})[a] || a); }

  function pintar() {
    if (!at || !at.el) return;
    var el = at.el, ic = window.Icone ? function (n) { return Icone(n) + " "; } : function () { return ""; };
    if (feita()) {
      el.hidden = false;
      el.innerHTML = '<div class="mis-txt"><b>' + ic("certo") + "Missão extra feita</b><small>Bom trabalho! Amanhã pode aparecer outra.</small></div>";
      return;
    }
    var p = plano();
    el.hidden = !p || !p.lista.length;
    if (el.hidden) { el.innerHTML = ""; return; }
    el.innerHTML = '<div class="mis-txt"><b>' + ic("dica") + "Missão extra: " + nome(p.tema) + "</b><small>Uma revisão rápida e " +
      p.lista.length + (p.lista.length === 1 ? " questão" : " questões") + '</small></div><button type="button" class="btn" id="refir">Começar</button>';
    el.querySelector("#refir").onclick = function () { comecar(plano()); };
  }
  function questoes(p) { lista = p.lista; Licao.focoAoFechar(null); U().sair(); at.iniciar(lista); }
  function comecar(p) {
    if (!p || !p.lista.length) return;
    var L = ((window.LICOES || {})[at.quizId] || []).filter(function (l) { return l.area === p.tema; })[0];
    var fo = window.Formulas ? Formulas.html(at.quizId, p.tema) : "";
    if (!L && !fo) { lista = p.lista; at.iniciar(lista); return; } /* tema sem resumo nem fórmula: direto às questões */
    var ic = U().ic, pn = U().painel();
    function curta() {
      pn.innerHTML = '<div class="lic-topo"><b>Missão extra: ' + nome(p.tema) + '</b><button type="button" class="btn alt" id="licfechar" aria-label="Fechar">' +
        ic("fechar") + '</button></div><div class="lic-tela lic-fim tema-ficha ref-curta"><p class="ref-intro">Leia com calma e depois responda ' +
        p.lista.length + (p.lista.length === 1 ? " questão." : " questões.") + "</p>" +
        (L ? "<h3>" + ic("caderno") + "Resumo</h3><ul>" + L.resumo.map(function (s) { return "<li>" + U().txt(s) + "</li>"; }).join("") + "</ul>" : "") +
        (fo ? "<h3>" + ic("caderno") + "Fórmulas</h3>" + fo : "") +
        (L ? '<button type="button" class="btn alt" id="reflicao">' + ic("livro") + "Ver a lição completa</button>" : "") +
        '<button type="button" class="btn" id="refquest">' + ic("alvo") + "Responder as questões</button></div>";
      document.getElementById("licfechar").onclick = U().fechar;
      document.getElementById("refquest").onclick = function () { questoes(p); };
      var bl = document.getElementById("reflicao");
      if (bl) bl.onclick = function () { U().abrir(L, curta); };
      pn.scrollTop = 0; U().focar();
    }
    Licao.focoAoFechar(at.el.querySelector("#refir"));
    curta(); U().mostrar(); U().focar();
  }
  function terminou(order) {
    if (!at) return;
    if (lista && order === lista) {
      try { localStorage.setItem(at.prefixo + "reforco", JSON.stringify({ dia: hoje(), feita: true })); } catch (e) {}
    }
    if (order === lista) lista = null;
    pintar();
  }
  function montar(el, quizId, prefixo, iniciar, areas) {
    at = { el: el, quizId: quizId, prefixo: prefixo, iniciar: iniciar, areas: areas }; lista = null;
    pintar();
  }
  window.Reforco = { montar: montar, planejar: planejar, terminou: terminou, redesenhar: pintar };
})();
