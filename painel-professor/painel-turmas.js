/* Painel do professor: lista de turmas, nova turma (gera os códigos) e lista de códigos para imprimir. */
(function () {
  "use strict";
  function codigosHtml(P, t) {
    return (
      '<div class="card"><h2>Códigos · ' + P.esc(t.nome) + '</h2><p class="muted nao-imprimir">Entregue um código para cada aluno. Ele digita em Perfil → Minha conta.</p><div class="codigos">' +
      t.codigos
        .map(function (c, i) {
          return "<div><small>" + (i + 1) + "</small> <b>" + c + "</b></div>";
        })
        .join("") +
      '</div><p class="nao-imprimir"><button class="btn" id="imp">' + P.ic("imprimir") + ' Imprimir</button> <button class="lnk" id="volt">Voltar</button></p></div>'
    );
  }
  function imprimir(P, t) {
    P.tela(codigosHtml(P, t));
    document.getElementById("imp").onclick = function () {
      window.print();
    };
    document.getElementById("volt").onclick = function () {
      mostrar(P);
    };
  }
  function mostrar(P) {
    return P.dados().then(function (E) {
      var h = '<div class="card"><div class="linha"><h2 style="flex:1">Turmas</h2><button class="lnk" id="atu">Atualizar</button></div><div class="turmas">';
      if (!E.turmas.length) h += '<p class="muted">Nenhuma turma ainda. Crie a primeira abaixo.</p>';
      E.turmas.forEach(function (t, i) {
        h += '<a href="#turma/' + i + '"><span>' + P.esc(t.nome) + '</span><span class="muted">' + t.codigos.length + " alunos</span></a>";
      });
      h +=
        '</div></div><form class="card" id="fnova"><h2>Nova turma</h2><label for="tnome">Nome da turma</label><input id="tnome" class="fld" maxlength="40" required placeholder="Ex.: 1º ano A"><label for="tqtd">Quantidade de alunos</label><input id="tqtd" class="fld" type="number" min="1" max="60" value="30" required><button class="btn" type="submit">Criar e gerar códigos</button><p id="tmsg" class="msg erro hidden"></p></form>';
      P.tela(h);
      document.getElementById("atu").onclick = function () {
        P.estado.turmas = P.estado.alunos = null;
        mostrar(P);
      };
      document.getElementById("fnova").onsubmit = function (ev) {
        ev.preventDefault();
        var todos = [];
        E.turmas.forEach(function (t) {
          todos = todos.concat(t.codigos);
        });
        var t = { nome: document.getElementById("tnome").value.trim(), codigos: window.PainelCodigos.gerar(+document.getElementById("tqtd").value, todos) };
        var novas = E.turmas.concat([t]);
        window.PainelNuvem.gravarTurmas(novas).then(
          function () {
            E.turmas = novas;
            imprimir(P, t);
          },
          function (e) {
            var m = document.getElementById("tmsg");
            m.textContent = P.erro(e);
            m.classList.remove("hidden");
          },
        );
      };
    }, P.falha);
  }
  window.PainelTurmas = { mostrar: mostrar, imprimir: imprimir };
})();
