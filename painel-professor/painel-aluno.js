/* Painel do professor: tela de um aluno (acertos por assunto, assuntos fracos, rodadas por semana). */
(function () {
  "use strict";
  function mostrar(P, i, codigo) {
    return P.dados().then(function (E) {
      var a = E.alunos[codigo],
        h = '<p><a class="lnk" href="#turma/' + i + '">' + P.ic("voltar") + " Turma</a></p>";
      if (!a) return P.tela(h + '<div class="card"><h2>' + P.esc(codigo) + '</h2><p class="muted">Este aluno ainda não entrou com o código.</p></div>');
      var C = window.PainelCalculo,
        r = C.resumoAluno(a.dados, P.quizzes, P.agora()),
        fracos = [],
        bar = "";
      P.quizzes.forEach(function (q) {
        var e = r.porQuiz[q.id];
        if (!e) return;
        if (e.pc < 60) fracos.push(q.nome + " (" + e.pc + "%)");
        bar += '<div class="assunto"><b>' + P.esc(q.nome) + '</b><span class="barra"><i style="width:' + e.pc + '%"></i></span><span>' + e.pc + "% de " + e.resp + "</span></div>";
      });
      var max = Math.max.apply(null, r.semanas.map(function (s) { return s.rodadas; }).concat([1]));
      h += '<div class="card"><h2>' + P.esc(codigo) + (r.atencao ? ' <span class="selo">atenção</span>' : "") + "</h2>";
      h += "<p>" + r.resp + " respostas · " + (r.pc === null ? "sem acertos ainda" : r.pc + "% de acertos") + " · última vez: " + (r.ultima ? C.data(r.ultima) : "—") + "</p></div>";
      h += '<div class="card"><h3>Acertos por assunto</h3>' + (bar || '<p class="muted">Ainda sem respostas.</p>') + "</div>";
      h += '<div class="card"><h3>Precisa reforçar</h3>' + (fracos.length ? "<p>" + P.esc(fracos.join(" · ")) + "</p>" : '<p class="muted">Nenhum assunto abaixo de 60%.</p>') + "</div>";
      h += '<div class="card"><h3>Rodadas por semana (últimas 8)</h3><div class="semanas" aria-label="rodadas por semana">' +
        r.semanas.map(function (s) {
          return '<div title="' + C.data(s.inicio) + ": " + s.rodadas + ' rodadas" style="height:' + Math.round((100 * s.rodadas) / max) + '%"></div>';
        }).join("") + "</div></div>";
      P.tela(h);
    }, P.falha);
  }
  window.PainelAluno = { mostrar: mostrar };
})();
