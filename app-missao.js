/* Missão do dia (cartão #missao no alto da tela do assunto): 8 questões, 6 do tema do dia + até 2 de revisão.
   Tema do dia = o 1º tema (ordem dos Temas) ainda não dominado; todos dominados → o de menor acerto.
   Dificuldade (q.n: 1 fácil, 2 média, 3 difícil) segue uma curva que sobe e desce; "Aprendendo" usa só fácil e média,
   "Dominado" começa um degrau acima. Revisão = questões de outros temas já erradas (maior Perfil.peso primeiro).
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
  /* o = {banco, perfil, temas (ordem), dominio(área) → {n,k,p}, peso(id) → número, rand} → {tema, nome, lista, rev} */
  function planejar(o) {
    var rand = o.rand || Math.random, T = temaDoDia(o.temas, o.dominio);
    if (!T) return null;
    var doTema = [], outros = [];
    o.banco.forEach(function (q, i) {
      if (q.t === T.a) { if (T.d.k !== "aprendendo" || nivelQ(q) < 3) doTema.push(i); } /* reforço: sem as difíceis */
      else { var e = o.perfil[q.id]; if (e && e[0] && e[1] < e[0]) outros.push(i); }
    });
    var rev = outros.sort(function (a, b) { return o.peso(o.banco[b].id) - o.peso(o.banco[a].id); }).slice(0, MAX_REV);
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
      peso: function (id) { return window.Perfil ? Perfil.peso(id, P) : 1; }
    });
  }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function ic(n) { return window.Icone ? Icone(n) + " " : ""; }

  function pintar() {
    if (!at || !at.el) return;
    var p = plano(), E = estado(), el = at.el;
    el.hidden = !p;
    if (!p) return;
    var nome = esc((at.areas || {})[p.tema] || p.tema), n = p.lista.length;
    el.innerHTML = E.feita ?
      '<div class="mis-txt"><b>' + ic("certo") + 'Missão de hoje feita</b><small>Amanhã tem outra. Quer mais agora?</small></div>' +
      '<button type="button" class="btn alt" id="misir">Fazer outra</button>' :
      '<div class="mis-txt"><b>' + ic("alvo") + 'Missão de hoje</b><small>' + nome + " · " + n + " questões" +
      (p.rev ? " · revisão de " + p.rev : "") + '</small></div><button type="button" class="btn" id="misir">Começar missão</button>';
    el.querySelector("#misir").onclick = function () {
      var q = plano();
      if (!q || !q.lista.length) return;
      lista = q.lista; at.iniciar(lista);
    };
  }
  function terminou(order) {
    if (!at || !lista || order !== lista) return;
    lista = null;
    try { localStorage.setItem(at.prefixo + "missao", JSON.stringify({ dia: hoje(), feita: true })); } catch (e) {}
    pintar();
  }
  function montar(el, quizId, prefixo, iniciar, areas) {
    at = { el: el, quizId: quizId, prefixo: prefixo, iniciar: iniciar, areas: areas }; lista = null;
    pintar();
  }
  window.Missao = { montar: montar, planejar: planejar, terminou: terminou, redesenhar: pintar };
})();
