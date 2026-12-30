/* Véspera da prova (item 8 do "App de estudo"): cartão #vespera na tela do assunto.
   O aluno marca a data e os temas da prova; faltando 3 dias ou menos, o cartão mostra 3 passos:
   ficha-resumo (resumo + fórmulas dos temas), treino dos erros (até 10) e simulado curto (10, 2 min cada).
   Guardado em <prefixo>prova = {data: "AAAA-MM-DD", temas: [áreas], feitos: {ficha, treino, simulado}}.
   Contas puras aqui; a tela fica em app-vespera-tela.js. */
(function () {
  "use strict";
  var MAX = 10, PERTO = 3, ALVO = [1, 1, 1, 2, 2, 2, 2, 3, 3, 3];

  function dia(s) { var p = s.split("-"); return Date.UTC(+p[0], +p[1] - 1, +p[2]); }
  /* dias de hoje até a data (negativo se já passou) */
  function faltam(hoje, data) { return Math.round((dia(data) - dia(hoje)) / 864e5); }
  function fase(prova, hoje) {
    if (!prova || !prova.data) return "marcar";
    var n = faltam(hoje, prova.data);
    return n < 0 ? "marcar" : n > PERTO ? "longe" : "vespera";
  }
  function nivelQ(q) { return q.n === 1 || q.n === 3 ? q.n : 2; }
  function naProva(o) {
    var out = [];
    o.banco.forEach(function (q, i) { if (o.temas.indexOf(q.t) >= 0) out.push(i); });
    return out;
  }
  /* o = {banco, perfil, fila, temas, hoje, dominio(área) → {resp, p}, rand?} → índices (até 10)
     ordem: vencidas na revisão espaçada, erradas, nunca vistas (tema de menor acerto antes), as demais */
  function treino(o) {
    var rand = o.rand || Math.random, pT = {};
    o.temas.forEach(function (a) { var d = o.dominio(a) || {}; pT[a] = d.p == null ? 0 : d.p; });
    function grupo(q) {
      var v = (o.fila || {})[q.id], e = (o.perfil || {})[q.id];
      if (v && v[1] <= o.hoje) return 0;
      if (e && e[0] && e[1] < e[0]) return 1;
      return !e || !e[0] ? 2 : 3;
    }
    return naProva(o).map(function (i) {
      var q = o.banco[i], g = grupo(q);
      return { i: i, c: [g, g === 0 ? dia(o.fila[q.id][1]) : 0, pT[q.t], rand()] };
    }).sort(function (x, y) {
      for (var k = 0; k < x.c.length; k++) if (x.c[k] !== y.c[k]) return x.c[k] - y.c[k];
      return 0;
    }).slice(0, MAX).map(function (x) { return x.i; });
  }
  /* o = {banco, temas, rand?} → índices (até 10), do fácil ao difícil */
  function simulado(o) {
    var rand = o.rand || Math.random, livres = naProva(o), out = [];
    ALVO.forEach(function (alvo) {
      if (!livres.length) return;
      var i = livres.map(function (i) { return { i: i, d: Math.abs(nivelQ(o.banco[i]) - alvo), r: rand() }; })
        .sort(function (x, y) { return x.d - y.d || x.r - y.r; })[0].i;
      livres.splice(livres.indexOf(i), 1); out.push(i);
    });
    return out.sort(function (a, b) { return nivelQ(o.banco[a]) - nivelQ(o.banco[b]); });
  }
  window.Vespera = { faltam: faltam, fase: fase, treino: treino, simulado: simulado, PERTO: PERTO };
})();
