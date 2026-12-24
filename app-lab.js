window.AppLabExperimentos = window.AppLabExperimentos || {}; /* os painéis podem chegar antes (arquivo único) */
window.AppLabUtil = {
  paleta: function () {
    var css = getComputedStyle(document.documentElement);
    function cor(nome, padrao) {
      return css.getPropertyValue(nome).trim() || padrao;
    }
    return {
      onda: cor("--acc", "#2563eb"),
      ponto: cor("--spark", "#f59e0b"),
      fundo: cor("--bg", "#ffffff"),
      texto: cor("--ink", "#172033"),
      fraco: cor("--muted", "#667085"),
      grade: cor("--line", "#d0d5dd"),
      ar: cor("--lab-ar", "#22c55e"),
      agua: cor("--lab-agua", "#38bdf8"),
      aco: cor("--lab-aco", "#f97316"),
    };
  },
  formatar: function (valor, casas) {
    return Number(valor).toLocaleString("pt-BR", {
      minimumFractionDigits: casas,
      maximumFractionDigits: casas,
    });
  },
};

window.AppLab = (function () {
  var montarAtivo = null,
    icones = {
      eletro: "⚡",
      fluidos: "💧",
      termo: "🔥",
      onda: "🔊",
      optica: "🔦",
      mec: "🚀",
      edin: "🔌",
    };

  function encerrarArea() {
    if (montarAtivo) montarAtivo();
    montarAtivo = null;
    window.AppLabAudio.pararTom();
    window.AppLabAudio.pararMicrofone();
    window.AppLabAudio.limpar();
  }

  function renderizar(idInicial) {
    encerrarArea();
    var raiz = document.getElementById("lab"),
      areas = window.QuizLista.lista,
      inicial = window.QuizLista.por(idInicial) ? idInicial : areas[0].id;
    raiz.innerHTML =
      '<header class="lab-cabecalho"><h1>LAB de Física</h1>' +
      '<p>Escolha uma área para explorar suas animações e experimentos.</p></header>' +
      '<div class="lab-areas" role="tablist" aria-label="Áreas do laboratório"></div>' +
      '<h2 class="lab-area-titulo" id="lab-area-titulo"></h2>' +
      '<div class="lab-area-conteudo" id="lab-area-conteudo" role="tabpanel"></div>';

    var botoes = raiz.querySelector(".lab-areas"),
      titulo = raiz.querySelector("#lab-area-titulo"),
      conteudo = raiz.querySelector("#lab-area-conteudo");
    areas.forEach(function (quiz) {
      var botao = document.createElement("button"),
        icone = document.createElement("span"),
        nome = document.createElement("span");
      botao.type = "button";
      botao.className = "lab-area-botao";
      botao.id = "lab-area-" + quiz.id;
      botao.setAttribute("role", "tab");
      botao.setAttribute("aria-controls", "lab-area-conteudo");
      botao.setAttribute("aria-selected", "false");
      icone.className = "lab-area-icone";
      icone.setAttribute("aria-hidden", "true");
      icone.textContent = icones[quiz.id] || "🧪";
      nome.textContent = quiz.nome;
      botao.appendChild(icone);
      botao.appendChild(nome);
      botao.addEventListener("click", function () { selecionarArea(quiz.id); });
      botoes.appendChild(botao);
    });

    function selecionarArea(id) {
      encerrarArea();
      Array.prototype.forEach.call(botoes.children, function (botao) {
        var ativo = botao.id === "lab-area-" + id;
        botao.classList.toggle("ativo", ativo);
        botao.setAttribute("aria-selected", ativo ? "true" : "false");
      });
      conteudo.innerHTML = "";
      var quiz = window.QuizLista.por(id),
        iniciar = id === "onda"
          ? window.AppLabExperimentos.onda
        : function (painel) { return window.AppLabExperimentos.paineis(painel, id); };
      if (typeof iniciar !== "function") {
        throw new Error("O LAB desta área não foi carregado: " + id);
      }
      titulo.textContent = quiz.nome;
      montarAtivo = iniciar(conteudo);
    }

    selecionarArea(inicial);
  }

  function limpar() {
    encerrarArea();
  }

  return { render: renderizar, cleanup: limpar };
})();
