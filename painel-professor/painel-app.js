/* Painel do professor: estado, rotas (#turmas, #turma/<n>, #aluno/<n>/<código>) e tela de entrar. */
(function () {
  "use strict";
  var N = window.PainelNuvem;
  var P = (window.Painel = {
    estado: { turmas: null, alunos: null },
    quizzes: (window.QuizLista && window.QuizLista.lista) || [],
    agora: function () {
      return Date.now();
    },
    esc: function (t) {
      return String(t === undefined || t === null ? "" : t).replace(/[&<>"]/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
      });
    },
    ic: function (n) {
      return window.Icone ? window.Icone(n) : "";
    },
    tela: function (html) {
      var t = document.getElementById("tela");
      t.innerHTML = html;
      return t;
    },
    /* mensagem em português para os erros da nuvem */
    erro: function (e) {
      var m = (e && e.message) || "";
      return (
        {
          senha: "E-mail ou senha incorretos.",
          "sem internet": "Sem internet. Confira a conexão e tente de novo.",
          "sem permissão":
            "A nuvem recusou o acesso. Confira se as regras do README foram coladas no Firebase com o seu e-mail.",
          "muitas tentativas": "Muitas tentativas. Espere alguns minutos.",
          "sessão expirada": "Sua sessão expirou. Entre de novo.",
        }[m] || "Não foi possível falar com a nuvem (" + m + ")."
      );
    },
    falha: function (e) {
      if (/sess/.test((e && e.message) || "")) {
        N.sair();
        return P.rota();
      }
      P.tela('<div class="msg erro">' + P.esc(P.erro(e)) + '</div><p><button class="btn" id="denovo">Tentar de novo</button></p>');
      document.getElementById("denovo").onclick = function () {
        P.estado.alunos = P.estado.turmas = null;
        P.rota();
      };
    },
    /* baixa turmas e alunos uma vez por visita (botão Atualizar zera) */
    dados: function () {
      if (P.estado.turmas && P.estado.alunos) return Promise.resolve(P.estado);
      P.tela('<p class="muted">Carregando da nuvem…</p>');
      return Promise.all([N.lerTurmas(), N.listarAlunos()]).then(function (r) {
        P.estado.turmas = r[0];
        P.estado.alunos = r[1];
        return P.estado;
      });
    },
    ir: function (h) {
      if (location.hash === h) P.rota();
      else location.hash = h;
    },
    rota: function () {
      var sair = document.getElementById("sair");
      if (!N.configurada()) {
        if (sair) sair.classList.add("hidden");
        return P.tela(
          '<div class="card"><h2>Nuvem não configurada</h2><p>O painel lê o histórico dos alunos no Firebase. Siga o passo a passo do README (seção "Nuvem opcional") e preencha o arquivo <b>firebase-config.js</b>.</p></div>',
        );
      }
      if (!N.sessao()) {
        if (sair) sair.classList.add("hidden");
        return entrar();
      }
      if (sair) sair.classList.remove("hidden");
      var h = location.hash.replace(/^#/, "").split("/");
      if (h[0] === "turma") return window.PainelTurma.mostrar(P, +h[1]);
      if (h[0] === "aluno") return window.PainelAluno.mostrar(P, +h[1], decodeURIComponent(h[2] || ""));
      return window.PainelTurmas.mostrar(P);
    },
  });
  function entrar() {
    P.tela(
      '<form class="card" id="fent"><h2>Entrar</h2><p class="muted">Use a conta de professor criada no Firebase.</p><label for="pem">E-mail</label><input id="pem" class="fld" type="email" autocomplete="username" required><label for="psen">Senha</label><input id="psen" class="fld" type="password" autocomplete="current-password" required><button class="btn" type="submit">Entrar</button><p id="pmsg" class="msg erro hidden"></p></form>',
    );
    document.getElementById("fent").onsubmit = function (ev) {
      ev.preventDefault();
      var m = document.getElementById("pmsg");
      N.entrar(document.getElementById("pem").value.trim(), document.getElementById("psen").value).then(
        function () {
          P.ir("#turmas");
        },
        function (e) {
          m.textContent = P.erro(e);
          m.classList.remove("hidden");
        },
      );
    };
  }
  window.addEventListener("hashchange", P.rota);
  document.addEventListener("DOMContentLoaded", function () {
    var s = document.getElementById("sair");
    if (s)
      s.onclick = function () {
        N.sair();
        P.estado = { turmas: null, alunos: null };
        P.ir("#entrar");
      };
    P.rota();
  });
  if ("serviceWorker" in navigator && /^https?:/.test(location.protocol)) navigator.serviceWorker.register("sw.js").catch(function () {});
})();
