window.AppLabExperimentos.onda = function (area) {
  var opcoes = [
      ["osciloscopio", "Osciloscópio"],
      ["figuras", "Animações do quiz"],
      ["meios", "Meios"],
      ["ressonancia", "Ressonância"],
      ["fenomenos", "Fenômenos"],
      ["microfone", "Meu som"],
      ["diario", "Diário"],
    ],
    limpezaAtiva = null;
  area.innerHTML =
    '<div class="lab-abas" role="tablist" aria-label="Experimentos de Ondulatória"></div>' +
    '<div class="lab-conteudo" id="lab-onda-conteudo" role="tabpanel" tabindex="0"></div>';
  var abas = area.querySelector(".lab-abas"),
    conteudo = area.querySelector("#lab-onda-conteudo");

  function encerrarExperimento() {
    if (limpezaAtiva) limpezaAtiva();
    limpezaAtiva = null;
    window.AppLabAudio.pararTom();
    window.AppLabAudio.pararMicrofone();
  }

  function selecionar(id) {
    encerrarExperimento();
    Array.prototype.forEach.call(abas.children, function (aba) {
      var ativo = aba.id === "lab-onda-aba-" + id;
      aba.classList.toggle("ativo", ativo);
      aba.setAttribute("aria-selected", ativo ? "true" : "false");
    });
    conteudo.innerHTML = "";
    var iniciar = id === "figuras"
      ? function (painel) { return window.AppLabExperimentos.figuras(painel, "onda"); }
      : window.AppLabExperimentos[id];
    if (typeof iniciar !== "function") throw new Error("Experimento de Ondulatória não carregado: " + id);
    limpezaAtiva = iniciar(conteudo);
  }

  opcoes.forEach(function (opcao, indice) {
    var botao = document.createElement("button");
    botao.type = "button";
    botao.className = "lab-aba";
    botao.id = "lab-onda-aba-" + opcao[0];
    botao.setAttribute("role", "tab");
    botao.setAttribute("aria-controls", "lab-onda-conteudo");
    botao.setAttribute("aria-selected", indice === 0 ? "true" : "false");
    botao.textContent = opcao[1];
    botao.addEventListener("click", function () { selecionar(opcao[0]); });
    abas.appendChild(botao);
  });
  selecionar(opcoes[0][0]);

  return encerrarExperimento;
};
