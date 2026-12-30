/* Lista única dos quizzes. Para acrescentar um quiz, inclua uma linha aqui (veja "Acrescentar um quiz" no README.md).
   id: nome curto usado no endereço (?q=id) e em window.QUIZZES/BANKS
   nome: nome mostrado ao aluno
   prefixo: início das chaves salvas no aparelho (não mude depois de publicado: o progresso dos alunos fica nelas)
   letra: primeira letra dos ids das perguntas (q001, f001...)
   arquivos: o que o quiz carrega, em ordem (banco, configuração, figuras e animações) */
(function (root) {
  "use strict";
  var L = [
    {
      id: "eletro",
      nome: "Eletrostática",
      prefixo: "eletriz:",
      letra: "q",
      arquivos: [
        "perguntas-eletro.js",
        "quiz-eletro.js", "formulas-eletro.js", "licao-eletro.js", "glossario-eletro.js",
        "figuras.js",
        "figuras-anim.js",
        "figuras-anim-pecas.js",
        "figuras-anim-kit.js",
        "figuras-grafico-dados.js",
        "figuras-grafico.js",
        "figuras-anim-passos.js",
        "figuras-animq-eletro.js",
        "figuras-animq-eletro2.js",
        "figuras-animq-eletro3.js",
        "figuras-animq-eletro4.js",
        "figuras-animq-auto-dados.js",
        "figuras-animq-auto.js",
        "figuras-animq-conceito.js",
        "figuras-fenomeno-base.js",
        "figuras-fenomeno-eletro.js",
        "app-lab-circuitos.js",
        "app-lab-campos.js"
      ],
    },
    {
      id: "fluidos",
      nome: "Mecânica dos Fluidos",
      prefixo: "fluidos:",
      letra: "f",
      arquivos: [
        "perguntas-fluidos.js",
        "quiz-fluidos.js", "formulas-fluidos.js", "licao-fluidos.js", "glossario-fluidos.js",
        "figuras-fluidos.js",
        "figuras-anim.js",
        "figuras-anim-pecas.js",
        "figuras-anim-kit.js",
        "figuras-grafico-dados.js",
        "figuras-grafico.js",
        "figuras-anim-passos.js",
        "figuras-animq-fluidos.js",
        "figuras-animq-fluidos2.js",
        "figuras-animq-auto-dados.js",
        "figuras-animq-auto.js",
        "figuras-animq-conceito.js",
        "figuras-fenomeno-base.js",
        "figuras-fenomeno-mfluidos.js",
      ],
    },
    {
      id: "termo",
      nome: "Termologia",
      prefixo: "termo:",
      letra: "t",
      arquivos: [
        "perguntas-termo.js",
        "quiz-termo.js", "formulas-termo.js", "licao-termo.js", "glossario-termo.js",
        "figuras-termo.js",
        "figuras-anim.js",
        "figuras-anim-pecas.js",
        "figuras-anim-kit.js",
        "figuras-grafico-dados.js",
        "figuras-grafico.js",
        "figuras-anim-passos.js",
        "figuras-animq-termo.js",
        "figuras-animq-termo2.js",
        "figuras-animq-termo3.js",
        "figuras-animq-auto-dados.js",
        "figuras-animq-auto.js",
        "figuras-animq-conceito.js",
        "figuras-fenomeno-base.js",
        "figuras-fenomeno-termo.js",
      ],
    },
    {
      id: "onda",
      nome: "Ondulatória: Som",
      prefixo: "onda:",
      letra: "o",
      arquivos: [
        "perguntas-onda.js",
        "quiz-onda.js", "formulas-onda.js", "licao-onda.js", "glossario-onda.js",
        "leitura-onda.js",
        "figuras-anim.js",
        "figuras-anim-pecas.js",
        "figuras-anim-kit.js",
        "figuras-grafico-dados.js",
        "figuras-grafico.js",
        "figuras-anim-passos.js",
        "figuras-animq-onda.js",
        "figuras-animq-auto-dados.js",
        "figuras-animq-auto.js",
        "figuras-animq-conceito.js",
        "figuras-fenomeno-base.js",
        "figuras-fenomeno-onda.js",
      ],
    },
    {
      id: "optica",
      nome: "Óptica Geométrica",
      prefixo: "optica:",
      letra: "p",
      arquivos: [
        "perguntas-optica.js",
        "quiz-optica.js", "formulas-optica.js", "licao-optica.js", "glossario-optica.js",
        "figuras-anim.js",
        "figuras-anim-pecas.js",
        "figuras-anim-kit.js",
        "figuras-grafico-dados.js",
        "figuras-grafico.js",
        "figuras-anim-passos.js",
        "figuras-animq-optica.js",
        "figuras-animq-auto-dados.js",
        "figuras-animq-auto.js",
        "figuras-animq-conceito.js",
        "figuras-fenomeno-base.js",
        "figuras-fenomeno-optica.js",
      ],
    },
    {
      id: "mec",
      nome: "Mecânica: Cinemática e Dinâmica",
      prefixo: "mec:",
      letra: "m",
      arquivos: [
        "perguntas-mec.js",
        "quiz-mec.js", "formulas-mec.js", "licao-mec.js", "glossario-mec.js",
        "figuras-anim.js",
        "figuras-anim-pecas.js",
        "figuras-anim-kit.js",
        "figuras-grafico-dados.js",
        "figuras-grafico.js",
        "figuras-anim-passos.js",
        "figuras-animq-mec.js",
        "figuras-animq-auto-dados.js",
        "figuras-animq-auto.js",
        "figuras-animq-conceito.js",
        "figuras-fenomeno-mec.js",
      ],
    },
    {
      id: "edin",
      nome: "Eletrodinâmica",
      prefixo: "edin:",
      letra: "d",
      arquivos: [
        "perguntas-edin.js",
        "quiz-edin.js",
        "licao-edin.js", "formulas-edin.js", "glossario-edin.js",
        "figuras-anim.js",
        "figuras-anim-pecas.js",
        "figuras-anim-kit.js",
        "figuras-grafico-dados.js",
        "figuras-grafico.js",
        "figuras-anim-passos.js",
        "figuras-animq-edin.js",
        "figuras-animq-auto-dados.js",
        "figuras-animq-auto.js",
        "figuras-animq-conceito.js",
        "figuras-fenomeno-base.js",
        "figuras-fenomeno-eletro.js",
      ],
    },
  ];
  var Q = {
    lista: L,
    ids: function () {
      return L.map(function (q) {
        return q.id;
      });
    },
    por: function (id) {
      for (var i = 0; i < L.length; i++) if (L[i].id === id) return L[i];
      return null;
    },
    prefixos: function () {
      return L.map(function (q) {
        return q.prefixo;
      });
    },
    /* todos os arquivos dos quizzes, sem repetir */
    todosArquivos: function () {
      var v = {},
        r = [];
      L.forEach(function (q) {
        q.arquivos.forEach(function (f) {
          if (!v[f]) {
            v[f] = 1;
            r.push(f);
          }
        });
      });
      return r;
    },
    /* carrega uma lista de scripts; devolve uma Promise.
       Baixa todos ao mesmo tempo, mas executa na ordem da lista (async = false). */
    carregar: function (arqs) {
      return Promise.all(
        arqs.map(function (f) {
          return new Promise(function (ok, err) {
            var s = document.createElement("script");
            s.src = f;
            s.async = false;
            s.onload = ok;
            s.onerror = function () {
              err(new Error(f));
            };
            document.head.appendChild(s);
          });
        })
      );
    },
  };
  if (typeof module !== "undefined" && module.exports) module.exports = Q;
  else root.QuizLista = Q;
})(typeof self !== "undefined" ? self : this);
