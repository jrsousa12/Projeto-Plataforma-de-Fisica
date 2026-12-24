window.AppLabExperimentos.paineis = function (area, idArea) {
  var experimentos = {
      eletro: { iniciar: function (painel) { return window.AppLabExperimentos.eletro(painel); } },
      fluidos: { iniciar: function (painel) { return window.AppLabExperimentos.fluidosExperimento(painel); } },
      termo: { iniciar: function (painel) { return window.AppLabExperimentos.termo(painel); } },
      optica: { iniciar: function (painel) { return window.AppLabExperimentos.optica(painel); } },
      mec: { iniciar: function (painel) { return window.AppLabExperimentos.mecanica(painel); } },
      edin: { iniciar: function (painel) { return window.AppLabExperimentos.eletrodinamica(painel); } },
    },
    experimento = experimentos[idArea],
    limpezaAtiva = null;
  if (!experimento) throw new Error("Experimento interativo não cadastrado para " + idArea);

  area.innerHTML =
    '<div class="lab-abas" role="tablist" aria-label="Experimento e animações">' +
    '<button type="button" class="lab-aba" id="lab-aba-experimento" role="tab" aria-controls="lab-painel" aria-selected="false">Experimento interativo</button>' +
    '<button type="button" class="lab-aba" id="lab-aba-animacoes" role="tab" aria-controls="lab-painel" aria-selected="false">Animações existentes</button></div>' +
    '<div class="lab-conteudo" id="lab-painel" role="tabpanel" tabindex="0"></div>';
  var painel = area.querySelector("#lab-painel"),
    abas = [
      { botao: area.querySelector("#lab-aba-experimento"), iniciar: experimento.iniciar },
      { botao: area.querySelector("#lab-aba-animacoes"), iniciar: function (alvo) {
        return window.AppLabExperimentos.figuras(alvo, idArea);
      } },
    ];

  function selecionar(indice) {
    if (limpezaAtiva) limpezaAtiva();
    limpezaAtiva = null;
    painel.innerHTML = "";
    abas.forEach(function (aba, i) {
      var ativo = i === indice;
      aba.botao.classList.toggle("ativo", ativo);
      aba.botao.setAttribute("aria-selected", String(ativo));
    });
    limpezaAtiva = abas[indice].iniciar(painel);
  }
  abas.forEach(function (aba, indice) {
    aba.botao.addEventListener("click", function () { selecionar(indice); });
  });
  selecionar(0);

  return function () {
    if (limpezaAtiva) limpezaAtiva();
    limpezaAtiva = null;
  };
};
