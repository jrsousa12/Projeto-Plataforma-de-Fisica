window.AppLabExperimentos.eletro = function (area) {
  area.innerHTML =
    '<section class="lab-cartao"><h3 class="lab-titulo">Força entre cargas</h3>' +
    '<p class="lab-explica">Altere as cargas e a distância. A força cresce com as cargas e diminui com o quadrado da distância.</p>' +
    '<div class="lab-controles">' +
    '<label for="lab-q1-sinal">Sinal da carga 1</label>' +
    '<select class="lab-select" id="lab-q1-sinal" aria-label="Sinal da carga 1"><option value="1">Positiva</option><option value="-1">Negativa</option></select>' +
    '<label for="lab-q1">Módulo da carga 1: <strong id="lab-q1-valor"></strong></label>' +
    '<input class="lab-controle" id="lab-q1" type="range" min="1" max="5" step="1" value="2">' +
    '<label for="lab-q2-sinal">Sinal da carga 2</label>' +
    '<select class="lab-select" id="lab-q2-sinal" aria-label="Sinal da carga 2"><option value="1">Positiva</option><option value="-1" selected>Negativa</option></select>' +
    '<label for="lab-q2">Módulo da carga 2: <strong id="lab-q2-valor"></strong></label>' +
    '<input class="lab-controle" id="lab-q2" type="range" min="1" max="5" step="1" value="3">' +
    '<label for="lab-distancia">Distância: <strong><span id="lab-distancia-valor"></span> m</strong></label>' +
    '<input class="lab-controle" id="lab-distancia" type="range" min="0.1" max="1" step="0.05" value="0.5"></div>' +
    '<div class="lab-cena-diagrama" id="lab-cargas-diagrama" role="img">' +
    '<span class="lab-carga" id="lab-carga-1"></span><strong id="lab-forcas"></strong><span class="lab-carga" id="lab-carga-2"></span></div>' +
    '<div class="lab-leitura"><div><span>Força elétrica</span><strong id="lab-forca-valor"></strong><span>N</span></div>' +
    '<div><span>Interação</span><strong id="lab-interacao"></strong></div></div>' +
    '<p class="lab-aviso">Modelo ideal: cargas puntiformes no vácuo, com k = 8,99 × 10⁹ N·m²/C².</p></section>';

  var q1 = area.querySelector("#lab-q1"),
    q2 = area.querySelector("#lab-q2"),
    sinal1 = area.querySelector("#lab-q1-sinal"),
    sinal2 = area.querySelector("#lab-q2-sinal"),
    distancia = area.querySelector("#lab-distancia");
  function atualizar() {
    var valor1 = Number(q1.value) * Number(sinal1.value),
      valor2 = Number(q2.value) * Number(sinal2.value),
      d = Number(distancia.value),
      forca = 8.99e9 * Math.abs(valor1 * valor2) * 1e-12 / (d * d),
      atracao = valor1 * valor2 < 0;
    area.querySelector("#lab-q1-valor").textContent = Math.abs(valor1) + " µC";
    area.querySelector("#lab-q2-valor").textContent = Math.abs(valor2) + " µC";
    area.querySelector("#lab-distancia-valor").textContent = window.AppLabUtil.formatar(d, 2);
    area.querySelector("#lab-carga-1").textContent = valor1 > 0 ? "+" + Math.abs(valor1) : "−" + Math.abs(valor1);
    area.querySelector("#lab-carga-2").textContent = valor2 > 0 ? "+" + Math.abs(valor2) : "−" + Math.abs(valor2);
    area.querySelector("#lab-forcas").textContent = atracao ? "→ F₁     F₂ ←" : "← F₁     F₂ →";
    area.querySelector("#lab-cargas-diagrama").setAttribute("aria-label", atracao ? "As cargas se atraem" : "As cargas se repelem");
    area.querySelector("#lab-forca-valor").textContent = window.AppLabUtil.formatar(forca, 3);
    area.querySelector("#lab-interacao").textContent = atracao ? "Atração" : "Repulsão";
  }
  [q1, q2, sinal1, sinal2, distancia].forEach(function (controle) {
    controle.addEventListener("input", atualizar);
    controle.addEventListener("change", atualizar);
  });
  atualizar();
};
