var filaCatalogoLab = Promise.resolve(),
  catalogosLab = {};

window.AppLabExperimentos.figuras = function (area, idArea) {
  var quiz = window.QuizLista.por(idArea),
    prefixo = "figuras-animq-" + idArea,
    arquivos = quiz ? quiz.arquivos.filter(function (nome) {
      return nome.indexOf(prefixo) === 0 && /\.js$/.test(nome);
    }) : [],
    montado = true,
    cenas = {},
    atual = null;
  area.innerHTML =
    '<section class="lab-cartao"><h3 class="lab-titulo">Animações existentes</h3>' +
    '<p class="lab-explica">Selecione uma animação para abrir a explicação visual. Ela continua disponível nas questões originais.</p>' +
    '<div class="lab-controles"><label for="lab-filtro-cenas">Buscar por assunto ou descrição</label>' +
    '<input class="lab-busca" type="search" id="lab-filtro-cenas" autocomplete="off"></div>' +
    '<p class="lab-status" id="lab-cenas-total" aria-live="polite">Carregando animações…</p>' +
    '<div class="lab-lista-cenas" id="lab-lista-cenas" role="group" aria-label="Animações disponíveis"></div>' +
    '<div id="lab-cena-conteudo"></div></section>';

  var busca = area.querySelector("#lab-filtro-cenas"),
    total = area.querySelector("#lab-cenas-total"),
    lista = area.querySelector("#lab-lista-cenas"),
    conteudo = area.querySelector("#lab-cena-conteudo");

  function carregarArquivo(nome) {
    return new Promise(function (resolver, rejeitar) {
      var script = document.createElement("script");
      script.src = nome;
      script.async = false;
      script.onload = resolver;
      script.onerror = function () {
        script.remove();
        rejeitar(new Error("Não foi possível carregar " + nome));
      };
      document.head.appendChild(script);
    });
  }

  function catalogar() {
    if (catalogosLab[idArea]) return Promise.resolve(catalogosLab[idArea]);
    if (!arquivos.length) return Promise.reject(new Error("Nenhuma animação cadastrada para " + idArea));
    var tarefa = filaCatalogoLab.then(function () {
      if (catalogosLab[idArea]) return catalogosLab[idArea];
      var N = window.AN,
        mapa = window.ANIM;
      if (!N || !mapa || typeof N.reg !== "function") {
        throw new Error("O mecanismo de animações não foi inicializado.");
      }
      var registradas = {},
        originais = {},
        registrarOriginal = N.reg,
        capOriginal = N._cap;
      N.reg = function (chave, cena) {
        if (!Object.prototype.hasOwnProperty.call(originais, chave)) {
          originais[chave] = {
            existe: Object.prototype.hasOwnProperty.call(mapa, chave),
            valor: mapa[chave],
          };
        }
        registradas[chave] = cena;
        return registrarOriginal.call(N, chave, cena);
      };
      function restaurar() {
        N.reg = registrarOriginal;
        N._cap = capOriginal;
        Object.keys(originais).forEach(function (chave) {
          if (originais[chave].existe) mapa[chave] = originais[chave].valor;
          else delete mapa[chave];
        });
      }
      var carregamento = arquivos.reduce(function (promessa, nome) {
        return promessa.then(function () { return carregarArquivo(nome); });
      }, Promise.resolve());
      return carregamento.then(function () {
        catalogosLab[idArea] = registradas;
        return registradas;
      }).finally(restaurar);
    });
    filaCatalogoLab = tarefa.catch(function () {});
    return tarefa;
  }

  function descricao(cena) {
    return String(cena.a || "").replace(/^(Animação|Resolução animada|Simulação):\s*/i, "").replace(/\s+/g, " ");
  }

  function mostrarCena(chave, botao) {
    atual = chave;
    lista.querySelectorAll("button").forEach(function (item) {
      var ativo = item === botao;
      item.classList.toggle("ativo", ativo);
      item.setAttribute("aria-pressed", ativo ? "true" : "false");
    });
    conteudo.innerHTML = "";
    window.AppAnimacao.montar(conteudo, cenas[chave], function (texto) {
      return String(texto).replace(/[&<>"']/g, function (caractere) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[caractere];
      });
    });
    var pausar = conteudo.querySelector(".anp");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches && pausar) pausar.click();
  }

  function filtrar() {
    var termo = busca.value.trim().toLocaleLowerCase("pt-BR"),
      visiveis = [];
    lista.querySelectorAll("button").forEach(function (botao) {
      var aparece = !termo || botao.dataset.busca.indexOf(termo) >= 0;
      botao.hidden = !aparece;
      if (aparece) visiveis.push(botao);
    });
    total.textContent = termo
      ? visiveis.length + " de " + lista.children.length + " animações"
      : lista.children.length + " animações disponíveis";
    if (visiveis.length && !visiveis.some(function (botao) { return botao.dataset.chave === atual; })) {
      mostrarCena(visiveis[0].dataset.chave, visiveis[0]);
    } else if (!visiveis.length) {
      atual = null;
      conteudo.innerHTML = "";
    }
    if (!visiveis.length) total.textContent = "Nenhuma animação corresponde à busca.";
  }

  function montarLista(registradas) {
    cenas = registradas;
    Object.keys(cenas).filter(function (chave) {
      return !/^calc_/.test(chave);
    }).sort().forEach(function (chave, indice) {
      var botao = document.createElement("button"),
        texto = descricao(cenas[chave]),
        resumo = texto.length > 130 ? texto.slice(0, 127) + "…" : texto;
      botao.type = "button";
      botao.className = "lab-cena-opcao" + (indice === 0 ? " ativo" : "");
      botao.dataset.chave = chave;
      botao.dataset.busca = (chave + " " + texto).toLocaleLowerCase("pt-BR");
      botao.setAttribute("aria-pressed", indice === 0 ? "true" : "false");
      botao.title = texto;
      botao.textContent = resumo || chave;
      botao.addEventListener("click", function () { mostrarCena(chave, botao); });
      lista.appendChild(botao);
    });
    if (!lista.children.length) {
      total.textContent = "Ainda não há animações reutilizáveis nesta área.";
      return;
    }
    mostrarCena(lista.firstElementChild.dataset.chave, lista.firstElementChild);
    filtrar();
  }

  busca.addEventListener("input", filtrar);
  catalogar().then(function (registradas) {
    if (montado) montarLista(registradas);
  }).catch(function (erro) {
    if (!montado) return;
    total.textContent = "Não foi possível carregar as animações. Verifique a conexão e tente novamente.";
    total.setAttribute("role", "alert");
    console.error("Falha ao carregar o catálogo do LAB.", erro);
  });

  return function () {
    montado = false;
    conteudo.innerHTML = "";
  };
};
