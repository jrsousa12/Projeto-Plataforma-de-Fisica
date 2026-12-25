/* Painel do professor: tela de uma turma (alunos, acertos por assunto, questões mais erradas, planilha). */
(function () {
  "use strict";
  var LET = "abcdefgh";
  function barras(P, porQuiz) {
    var h = "";
    P.quizzes.forEach(function (q) {
      var e = porQuiz[q.id];
      if (!e) return;
      h += '<div class="assunto"><b>' + P.esc(q.nome) + '</b><span class="barra"><i style="width:' + e.pc + '%"></i></span><span>' + e.pc + "%</span></div>";
    });
    return h || '<p class="muted">Ainda sem respostas.</p>';
  }
  function linha(P, i, l) {
    var r = l.resumo;
    if (!r) return '<tr class="fora"><td>' + l.codigo + '</td><td colspan="4">ainda não entrou</td></tr>';
    return (
      "<tr" + (r.atencao ? ' class="atencao"' : "") + '><td><a href="#aluno/' + i + "/" + encodeURIComponent(l.codigo) + '">' + l.codigo + "</a>" +
      (r.atencao ? ' <span class="selo">atenção</span>' : "") + "</td><td>" + (r.ultima ? window.PainelCalculo.data(r.ultima) : "—") + "</td><td>" + r.resp + "</td><td>" + (r.pc === null ? "—" : r.pc + "%") + "</td></tr>"
    );
  }
  /* mais erradas: lista já com o texto da questão e a alternativa errada mais marcada */
  function erradas(P, lista) {
    var alvo = document.getElementById("errs");
    if (!lista.length) return (alvo.innerHTML = '<p class="muted">Nenhum erro registrado ainda.</p>');
    var ids = lista.map(function (x) {
      return x.id;
    });
    return window.PainelQuestoes.carregar(ids, P.quizzes).then(function (T) {
      var L = window.PainelCalculo.maisErradas(P._dadosTurma, 10, function (id) {
        return T[id] ? T[id].a : undefined;
      });
      alvo.innerHTML = L.map(function (x) {
        var d = T[x.id],
          h = '<div class="questao"><p><b>' + x.id + "</b> · " + x.erros + (x.erros === 1 ? " erro em " : " erros em ") + x.tent + " respostas</p>";
        h += "<p>" + (d ? P.esc(d.q) : '<span class="muted">(questão não está mais no banco)</span>') + "</p>";
        if (d && x.letraMaisEscolhida !== null && d.o[x.letraMaisEscolhida] !== undefined)
          h += '<p class="muted">Errada mais marcada: ' + LET.charAt(x.letraMaisEscolhida) + ") " + P.esc(d.o[x.letraMaisEscolhida]) + "</p>";
        return h + "</div>";
      }).join("");
    });
  }
  function baixar(nome, texto) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([texto], { type: "text/csv;charset=utf-8" }));
    a.download = nome.replace(/[^\wÀ-ú -]+/g, "").trim() + ".csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
  function mostrar(P, i) {
    return P.dados().then(function (E) {
      var t = E.turmas[i];
      if (!t) return P.ir("#turmas");
      var C = window.PainelCalculo,
        T = C.resumoTurma(t.codigos, E.alunos, P.quizzes, P.agora());
      P._dadosTurma = t.codigos
        .filter(function (c) {
          return E.alunos[c];
        })
        .map(function (c) {
          return E.alunos[c].dados;
        });
      var h = '<p><a class="lnk" href="#turmas">' + P.ic("voltar") + " Turmas</a></p>";
      h += '<div class="card"><h2>' + P.esc(t.nome) + "</h2><p>" + t.codigos.length + " alunos · " + T.atencao.length + (T.atencao.length === 1 ? " precisa" : " precisam") + " de atenção</p>";
      h += '<div class="linha"><button class="btn" id="csv">Baixar planilha</button><button class="btn sec" id="cods">' + P.ic("imprimir") + " Códigos</button></div></div>";
      h += '<div class="card"><h3>Alunos</h3><div class="rolar"><table class="tab"><thead><tr><th>Código</th><th>Última vez</th><th>Respondidas</th><th>Acertos</th></tr></thead><tbody>';
      h += T.linhas.map(function (l) {
        return linha(P, i, l);
      }).join("");
      h += '</tbody></table></div><p class="muted">Atenção: mais de 7 dias sem estudar ou menos de 50% de acertos.</p></div>';
      h += '<div class="card"><h3>Acertos por assunto</h3>' + barras(P, T.porQuiz) + "</div>";
      h += '<div class="card"><h3>Questões mais erradas</h3><div id="errs"><p class="muted">Carregando…</p></div></div>';
      P.tela(h);
      document.getElementById("csv").onclick = function () {
        baixar(t.nome, C.csvTurma(t.nome, T, P.quizzes));
      };
      document.getElementById("cods").onclick = function () {
        window.PainelTurmas.imprimir(P, t);
      };
      return erradas(P, C.maisErradas(P._dadosTurma, 10));
    }, P.falha);
  }
  window.PainelTurma = { mostrar: mostrar };
})();
