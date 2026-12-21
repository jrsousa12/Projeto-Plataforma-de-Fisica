window.AppLabExperimentos.termo = function (area) {
  area.innerHTML =
    '<section class="lab-cartao"><h3 class="lab-titulo">Aquecimento de um material</h3>' +
    '<p class="lab-explica">Compare como a massa, o material e a energia fornecida alteram a temperatura.</p>' +
    '<div class="lab-controles">' +
    '<label for="lab-material">Material</label><select class="lab-select" id="lab-material">' +
    '<option value="4186">Água · 4.186 J/(kg·°C)</option><option value="800">Areia · 800 J/(kg·°C)</option>' +
    '<option value="450">Ferro · 450 J/(kg·°C)</option></select>' +
    '<label for="lab-massa-termica">Massa: <strong><span id="lab-massa-valor"></span> g</strong></label>' +
    '<input class="lab-controle" id="lab-massa-termica" type="range" min="100" max="1000" step="50" value="500">' +
    '<label for="lab-energia-termica">Energia fornecida: <strong><span id="lab-energia-valor"></span> J</strong></label>' +
    '<input class="lab-controle" id="lab-energia-termica" type="range" min="1000" max="10000" step="500" value="5000"></div>' +
    '<div class="lab-termometro" role="img" aria-label="Aumento de temperatura"><span id="lab-termometro-enchimento"></span></div>' +
    '<div class="lab-leitura"><div><span>Variação da temperatura</span><strong id="lab-delta-temperatura"></strong></div>' +
    '<div><span>Temperatura final*</span><strong id="lab-temperatura-final"></strong></div>' +
    '<div><span>Calor específico</span><strong id="lab-calor-especifico"></strong></div></div>' +
    '<p class="lab-aviso">*Modelo ideal com temperatura inicial de 20 °C, sem perdas de energia e sem mudança de estado físico.</p></section>';
  var material = area.querySelector("#lab-material"),
    massa = area.querySelector("#lab-massa-termica"),
    energia = area.querySelector("#lab-energia-termica");
  function atualizar() {
    var c = Number(material.value),
      m = Number(massa.value) / 1000,
      q = Number(energia.value),
      delta = q / (m * c),
      final = 20 + delta;
    area.querySelector("#lab-massa-valor").textContent = massa.value;
    area.querySelector("#lab-energia-valor").textContent = energia.value;
    area.querySelector("#lab-delta-temperatura").textContent = window.AppLabUtil.formatar(delta, 1) + " °C";
    area.querySelector("#lab-temperatura-final").textContent = window.AppLabUtil.formatar(final, 1) + " °C";
    area.querySelector("#lab-calor-especifico").textContent = c.toLocaleString("pt-BR") + " J/(kg·°C)";
    area.querySelector("#lab-termometro-enchimento").style.width = Math.min(100, delta / 100 * 100) + "%";
  }
  [material, massa, energia].forEach(function (controle) {
    controle.addEventListener("input", atualizar);
    controle.addEventListener("change", atualizar);
  });
  atualizar();
};
