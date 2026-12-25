/* Painel do professor: busca o texto das questões nos bancos do app (../perguntas-<quiz>.js), só dos assuntos pedidos. */
(function () {
  "use strict";
  var carregados = {};
  function banco(q) {
    var f = (q.arquivos || []).filter(function (a) {
      return /^perguntas-/.test(a);
    })[0];
    if (!f) return Promise.resolve();
    if (!carregados[f])
      carregados[f] = new Promise(function (ok) {
        var s = document.createElement("script");
        s.src = "../" + f;
        s.onload = s.onerror = function () {
          ok();
        };
        document.head.appendChild(s);
      });
    return carregados[f];
  }
  window.PainelQuestoes = {
    /* {id: {q, o, a}} das questões pedidas; id sem texto (saiu do banco) fica de fora */
    carregar: function (ids, quizzes) {
      var precisa = {};
      ids.forEach(function (id) {
        var qz = window.PainelCalculo.quizDe(id, quizzes);
        if (qz) precisa[qz] = 1;
      });
      var Q = quizzes.filter(function (q) {
        return precisa[q.id];
      });
      return Promise.all(Q.map(banco)).then(function () {
        var R = {},
          B = window.BANKS || {};
        Object.keys(B).forEach(function (k) {
          (B[k] || []).forEach(function (d) {
            if (ids.indexOf(d.id) >= 0) R[d.id] = { q: d.q, o: d.o || [], a: d.a };
          });
        });
        return R;
      });
    },
  };
})();
