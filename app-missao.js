/* Missão do dia (cartão #missao no alto da tela do assunto): 8 questões, 6 do tema do dia + até 2 de revisão.
   Tema do dia = o 1º tema (ordem dos Temas) ainda não dominado; todos dominados → o de menor acerto.
   Dificuldade (q.n: 1 fácil, 2 média, 3 difícil) segue uma curva que sobe e desce; "Aprendendo" usa só fácil e média,
   "Dominado" começa um degrau acima. Revisão = questões de outros temas vencidas na revisão espaçada (app-espacada.js)
   e, faltando, já erradas (maior Perfil.peso primeiro). "Revisão de hoje" = rodada só com as vencidas (até 10).
   Feita guardada em <prefixo>missao = {dia, feita}. script.js chama Missao.terminou(order) ao fim de cada rodada. */
(function () {
  "use strict";
  var TAM = 8, MAX_REV = 2, POS_REV = [2, 5];
  var CURVA = [1, 2, 2, 3, 2, 3, 2, 1], REFORCO = [1, 1, 2, 1, 2, 1, 2, 1];
  var at = null, lista = null; /* at = {el, quizId, prefixo, iniciar, areas}; lista = a rodada da missão em andamento */

  function nivelQ(q) { return q.n === 1 || q.n === 3 ? q.n : 2; }
  function curva(k) {
    if (k === "aprendendo") return REFORCO;
    if (k === "dominado") return CURVA.map(function (n) { return Math.min(3, n + 1); });
    return CURVA;
  }
  function embaralhar(a, rand) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rand() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  /* escolhe, entre os índices livres, o mais perto do nível pedido: nunca vista → já errada → só acertos */
  function melhor(livres, alvo, banco, perfil, rand) {
    function chave(i) {
      var e = perfil[banco[i].id], d = Math.abs(nivelQ(banco[i]) - alvo);
      return [d > 1 ? 1 : 0, !e || !e[0] ? 0 : e[1] < e[0] ? 1 : 2, d, e ? e[2] || 0 : 0];
    }
    return embaralhar(livres, rand).sort(function (a, b) {
      var x = chave(a), y = chave(b);
      for (var k = 0; k < x.length; k++) if (x[k] !== y[k]) return x[k] - y[k];
      return 0;
    })[0];
  }
  function temaDoDia(temas, dominio) {
    var D = temas.map(function (a) { return { a: a, d: dominio(a) }; }).filter(function (x) { return x.d.n > 0; });
    if (!D.length) return null;
    var aberto = D.filter(function (x) { return x.d.k !== "dominado"; })[0];
    if (aberto) return aberto;
    return D.slice().sort(function (x, y) { return (x.d.p || 0) - (y.d.p || 0); })[0];
  }
  /* o = {banco, perfil, temas (ordem), dominio(área) → {n,k,p}, peso(id) → número, vencidas (ids, opcional), rand} → {tema, lista, rev} */
  function planejar(o) {
    var rand = o.rand || Math.random, T = temaDoDia(o.temas, o.dominio);
    if (!T) return null;
    var doTema = [], outros = [];
    o.banco.forEach(function (q, i) {
      if (q.t === T.a) { if (T.d.k !== "aprendendo" || nivelQ(q) < 3) doTema.push(i); } /* reforço: sem as difíceis */
      else { var e = o.perfil[q.id]; if (e && e[0] && e[1] < e[0]) outros.push(i); }
    });
    var pos = {};
    o.banco.forEach(function (q, i) { pos[q.id] = i; });
    var venc = (o.vencidas || []).map(function (id) { return pos[id]; }).filter(function (i) { return i != null && o.banco[i].t !== T.a; });
    var rev = venc.concat(outros.filter(function (i) { return venc.indexOf(i) < 0; })
      .sort(function (a, b) { return o.peso(o.banco[b].id) - o.peso(o.banco[a].id); })).slice(0, MAX_REV);
    var C = curva(T.d.k), out = [], r = 0;
    for (var s = 0; s < TAM; s++) {
      if (POS_REV.indexOf(s) >= 0 && r < rev.length) { out.push(rev[r++]); continue; }
      if (!doTema.length) continue;
      var i = melhor(doTema, C[s], o.banco, o.perfil, rand);
      doTema.splice(doTema.indexOf(i), 1); out.push(i);
    }
    return { tema: T.a, lista: out, rev: r };
  }

  function hoje() { var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function estado() {
    try { var v = JSON.parse(localStorage.getItem(at.prefixo + "missao")); return v && v.dia === hoje() ? v : { dia: hoje(), feita: false }; } catch (e) { return { dia: hoje(), feita: false }; }
  }
  function plano() {
    var P = window.Perfil ? Perfil.ler() : {};
    return planejar({
      banco: (window.BANKS || {})[at.quizId] || [], perfil: P, temas: Object.keys(at.areas || {}),
      dominio: function (a) { return Tema.dominio(at.quizId, a); },
      peso: function (id) { return window.Perfil ? Perfil.peso(id, P) : 1; },
      vencidas: window.Espacada ? vencidasIds() : []
    });
  }
  function vencidasIds() {
    var B = (window.BANKS || {})[at.quizId] || [];
    return Espacada.doAssunto(B).map(function (i) { return B[i].id; });
  }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function ic(n) { return window.Icone ? Icone(n) + " " : ""; }

  function pintar() {
    if (!at || !at.el) return;
    var p = plano(), E = estado(), el = at.el, R = window.Espacada ? Espacada.doAssunto((window.BANKS || {})[at.quizId] || [], 10) : [];
    el.hidden = !p && !R.length;
    var rv = R.length ? '<div class="mis-rev"><span>' + ic("revisar") + "Revisão de hoje: " + R.length + (R.length === 1 ? " questão" : " questões") +
      '</span><button type="button" class="btn alt" id="revir">Revisar</button></div>' : "";
    if (!p) { el.innerHTML = rv; ligarRev(R); return; }
    var nome = esc((at.areas || {})[p.tema] || p.tema), n = p.lista.length, L = licaoNova(p.tema);
    el.innerHTML = E.feita ?
      '<div class="mis-txt"><b>' + ic("certo") + 'Missão de hoje feita</b><small>Amanhã tem outra. Quer mais agora?</small></div>' +
      '<button type="button" class="btn alt" id="misir">Fazer outra</button>' :
      '<div class="mis-txt"><b>' + ic("alvo") + 'Missão de hoje</b><small>' + nome + " · " + (L ? "Lição + " : "") + n + " questões" +
      (p.rev ? " · revisão de " + p.rev : "") + '</small></div><button type="button" class="btn" id="misir">Começar missão</button>';
    el.innerHTML += rv; ligarRev(R);
    el.querySelector("#misir").onclick = function () {
      var q = plano();
      if (!q || !q.lista.length) return;
      var l = licaoNova(q.tema), U = window.Licao && Licao.ui;
      if (!l) { lista = q.lista; at.iniciar(lista); return; }
      /* ao fechar, o foco volta ao botão da missão (redesenhado: procurado na hora) */
      Licao.focoAoFechar({ focus: function () { var b = at.el.querySelector("#misir"); if (b) b.focus(); } });
      U.mostrar(); U.abrir(l, U.fechar, function () { lista = q.lista; at.iniciar(lista); }); /* tema novo: lição antes */
    };
  }
  /* lição do tema ainda não feita (app-licao.js); sem lição ou já feita: null, e a missão vai direto às questões */
  function licaoNova(tema) {
    var l = window.Licao && Licao.de ? Licao.de(at.quizId, tema) : null;
    return l && Licao.feitas(at.prefixo).indexOf(tema) < 0 ? l : null;
  }
  function ligarRev(R) {
    var b = at.el.querySelector("#revir");
    if (b) b.onclick = function () { at.iniciar(R.slice()); };
  }
  function terminou(order) {
    if (!at) return;
    if (!lista || order !== lista) { pintar(); return; } /* outra rodada: só atualiza a revisão de hoje */
    lista = null;
    try { localStorage.setItem(at.prefixo + "missao", JSON.stringify({ dia: hoje(), feita: true })); } catch (e) {}
    pintar();
  }
  function montar(el, quizId, prefixo, iniciar, areas) {
    at = { el: el, quizId: quizId, prefixo: prefixo, iniciar: iniciar, areas: areas }; lista = null;
    if (window.Espacada) Espacada.semear(prefixo); /* caderno de erros entra na fila uma vez */
    pintar();
  }
  /* tema da missão de hoje (a missão extra, app-reforco.js, evita repeti-lo) */
  function temaHoje() { var p = at && plano(); return p ? p.tema : null; }
  window.Missao = { montar: montar, planejar: planejar, terminou: terminou, redesenhar: pintar, temaHoje: temaHoje };
})();
