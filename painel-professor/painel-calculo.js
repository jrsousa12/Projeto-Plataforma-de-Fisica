/* Painel do professor: contas a partir dos dados que cada aluno guarda na nuvem (funções puras).
   dados = { perfil: {id: [tentativas, acertos, último uso, {alternativa: vezes}?]}, q: {prefixo: {book, hist: [{d,a,s,n}]}} } */
(function () {
  "use strict";
  var DIA = 864e5;
  function pc(a, n) {
    return n ? Math.round((100 * a) / n) : null;
  }
  function quizDe(id, quizzes) {
    var l = String(id).charAt(0);
    for (var i = 0; i < quizzes.length; i++) if (quizzes[i].letra === l) return quizzes[i].id;
    return null;
  }
  function soma(alvo, chave, n, a) {
    var e = alvo[chave] || (alvo[chave] = { resp: 0, acertos: 0, pc: null });
    e.resp += n;
    e.acertos += a;
    e.pc = pc(e.acertos, e.resp);
  }
  function resumoAluno(dados, quizzes, agora) {
    var P = (dados && dados.perfil) || {},
      Q = (dados && dados.q) || {},
      r = { resp: 0, acertos: 0, pc: null, ultima: 0, porQuiz: {}, semanas: [], atencao: false };
    Object.keys(P).forEach(function (id) {
      var e = P[id];
      if (!Array.isArray(e) || !e[0]) return;
      r.resp += e[0];
      r.acertos += e[1] || 0;
      if (e[2] > r.ultima) r.ultima = e[2];
      var qz = quizDe(id, quizzes);
      if (qz) soma(r.porQuiz, qz, e[0], e[1] || 0);
    });
    var ini = agora - 8 * 7 * DIA;
    for (var s = 0; s < 8; s++) r.semanas.push({ inicio: ini + s * 7 * DIA, rodadas: 0 });
    Object.keys(Q).forEach(function (p) {
      ((Q[p] && Q[p].hist) || []).forEach(function (h) {
        if (!h || !h.d) return;
        if (h.d > r.ultima) r.ultima = h.d;
        var k = Math.floor((h.d - ini) / (7 * DIA));
        if (k >= 0 && k < 8) r.semanas[k].rodadas++;
      });
    });
    r.pc = pc(r.acertos, r.resp);
    r.atencao = r.resp > 0 && (r.pc < 50 || agora - r.ultima > 7 * DIA);
    return r;
  }
  function resumoTurma(codigos, alunosPorCodigo, quizzes, agora) {
    var t = { linhas: [], porQuiz: {}, atencao: [] };
    codigos.forEach(function (c) {
      var a = alunosPorCodigo[c];
      if (!a) return t.linhas.push({ codigo: c, entrou: false, resumo: null });
      var r = resumoAluno(a.dados, quizzes, agora);
      t.linhas.push({ codigo: c, entrou: true, resumo: r });
      if (r.atencao) t.atencao.push(c);
      Object.keys(r.porQuiz).forEach(function (q) {
        soma(t.porQuiz, q, r.porQuiz[q].resp, r.porQuiz[q].acertos);
      });
    });
    return t;
  }
  /* certaDe(id) devolve o índice da alternativa certa (para não contá-la como "errada mais escolhida") */
  function maisErradas(listaDados, n, certaDe) {
    var T = {};
    (listaDados || []).forEach(function (d) {
      var P = (d && d.perfil) || {};
      Object.keys(P).forEach(function (id) {
        var e = P[id];
        if (!Array.isArray(e) || !e[0]) return;
        var t = T[id] || (T[id] = { id: id, tent: 0, erros: 0, letras: {} });
        t.tent += e[0];
        t.erros += e[0] - (e[1] || 0);
        var m = e[3] || {};
        Object.keys(m).forEach(function (l) {
          t.letras[l] = (t.letras[l] || 0) + m[l];
        });
      });
    });
    return Object.keys(T)
      .map(function (id) {
        var t = T[id],
          certa = certaDe ? certaDe(id) : undefined,
          melhor = null,
          max = 0;
        Object.keys(t.letras).forEach(function (l) {
          if (+l !== certa && t.letras[l] > max) (max = t.letras[l]), (melhor = +l);
        });
        return { id: id, tent: t.tent, erros: t.erros, letraMaisEscolhida: melhor };
      })
      .filter(function (t) {
        return t.erros > 0;
      })
      .sort(function (a, b) {
        return b.erros - a.erros || b.erros / b.tent - a.erros / a.tent;
      })
      .slice(0, n || 10);
  }
  function data(ms) {
    if (!ms) return "";
    var d = new Date(ms);
    return ("0" + d.getDate()).slice(-2) + "/" + ("0" + (d.getMonth() + 1)).slice(-2) + "/" + d.getFullYear();
  }
  function situacao(l) {
    if (!l.entrou) return "Ainda não entrou";
    return l.resumo.atencao ? "Precisa de atenção" : "Em dia";
  }
  function csvTurma(nomeTurma, turma, quizzes) {
    var cab = ["Código", "Situação", "Respondidas", "% acertos", "Última atividade"].concat(
      quizzes.map(function (q) {
        return q.nome;
      }),
    );
    var L = [cab.join(";")];
    turma.linhas.forEach(function (l) {
      var r = l.resumo,
        c = [l.codigo, situacao(l)];
      if (!r) c = c.concat(["", "", ""], quizzes.map(function () { return ""; }));
      else
        c = c.concat(
          [r.resp, r.pc === null ? "" : r.pc, data(r.ultima)],
          quizzes.map(function (q) {
            var e = r.porQuiz[q.id];
            return e ? e.pc : "";
          }),
        );
      L.push(c.join(";"));
    });
    return "\uFEFF" + L.join("\r\n");
  }
  window.PainelCalculo = {
    resumoAluno: resumoAluno,
    resumoTurma: resumoTurma,
    maisErradas: maisErradas,
    csvTurma: csvTurma,
    quizDe: quizDe,
    situacao: situacao,
    data: data,
  };
})();
