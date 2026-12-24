window.AppLabExperimentos.eletrodinamica = function (area) {
  area.innerHTML =
    '<section class="lab-cartao"><h3 class="lab-titulo">Circuito elétrico simples</h3>' +
    '<p class="lab-explica">Altere a tensão da fonte e a resistência. Observe como mudam a corrente e a potência dissipada.</p>' +
    '<div class="lab-controles">' +
    '<label for="lab-tensao">Tensão: <strong><span id="lab-tensao-valor"></span> V</strong></label>' +
    '<input class="lab-controle" id="lab-tensao" type="range" min="1" max="24" step="1" value="12">' +
    '<label for="lab-resistencia">Resistência: <strong><span id="lab-resistencia-valor"></span> Ω</strong></label>' +
    '<input class="lab-controle" id="lab-resistencia" type="range" min="5" max="100" step="5" value="20"></div>' +
    '<svg class="lab-svg" viewBox="0 0 300 150" role="img" aria-label="Circuito com uma pilha, um resistor e uma lâmpada">' +
    '<path d="M 55 35 H 245 V 115 H 55 Z" fill="none" stroke="var(--line)" stroke-width="4"/>' +
    '<line x1="55" y1="62" x2="55" y2="88" stroke="var(--acc)" stroke-width="3"/>' +
    '<line x1="45" y1="68" x2="45" y2="82" stroke="var(--acc)" stroke-width="3"/>' +
    '<rect x="125" y="25" width="50" height="20" rx="4" fill="var(--bg)" stroke="var(--acc)" stroke-width="3"/>' +
    '<text x="139" y="20">R</text><circle class="lab-lampada" id="lab-lampada" cx="245" cy="75" r="15" fill="var(--spark)" stroke="var(--acc)" stroke-width="3"/>' +
    '<text x="38" y="110">V</text><text x="230" y="112">Lâmpada</text></svg>' +
    '<div class="lab-leitura"><div><span>Corrente</span><strong id="lab-corrente"></strong></div>' +
    '<div><span>Potência</span><strong id="lab-potencia"></strong></div></div>' +
    '<p class="lab-aviso">Lei de Ohm e efeito Joule em um circuito ideal: I = V/R e P = V²/R; a resistência é considerada constante.</p></section>';
  var tensao = area.querySelector("#lab-tensao"),
    resistencia = area.querySelector("#lab-resistencia"),
    lampada = area.querySelector("#lab-lampada");
  function atualizar() {
    var v = Number(tensao.value),
      r = Number(resistencia.value),
      corrente = v / r,
      potencia = v * v / r;
    area.querySelector("#lab-tensao-valor").textContent = v;
    area.querySelector("#lab-resistencia-valor").textContent = r;
    area.querySelector("#lab-corrente").textContent = window.AppLabUtil.formatar(corrente, 2) + " A";
    area.querySelector("#lab-potencia").textContent = window.AppLabUtil.formatar(potencia, 2) + " W";
    lampada.style.opacity = Math.min(1, 0.15 + potencia / 30);
  }
  [tensao, resistencia].forEach(function (controle) { controle.addEventListener("input", atualizar); });
  atualizar();
};
