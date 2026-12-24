window.AppLabExperimentos.fluidosExperimento = function (area) {
  area.innerHTML =
    '<section class="lab-cartao"><h3 class="lab-titulo">Pressão e flutuação</h3>' +
    '<p class="lab-explica">Mude a profundidade e as densidades. A pressão cresce com a profundidade; a flutuação depende da densidade do corpo em relação ao líquido.</p>' +
    '<div class="lab-controles">' +
    '<label for="lab-profundidade">Profundidade do sensor: <strong><span id="lab-profundidade-valor"></span> m</strong></label>' +
    '<input class="lab-controle" id="lab-profundidade" type="range" min="0.5" max="10" step="0.5" value="5">' +
    '<label for="lab-densidade-liquido">Densidade do líquido: <strong><span id="lab-densidade-liquido-valor"></span> kg/m³</strong></label>' +
    '<input class="lab-controle" id="lab-densidade-liquido" type="range" min="700" max="1400" step="50" value="1000">' +
    '<label for="lab-densidade-corpo">Densidade do corpo: <strong><span id="lab-densidade-corpo-valor"></span> kg/m³</strong></label>' +
    '<input class="lab-controle" id="lab-densidade-corpo" type="range" min="200" max="1600" step="50" value="800"></div>' +
    '<div class="lab-tanque" role="img" aria-label="Corpo em um líquido"><div class="lab-tanque-liquido"></div><div class="lab-tanque-objeto" id="lab-corpo-fluido">ρ</div></div>' +
    '<div class="lab-leitura"><div><span>Pressão da água</span><strong id="lab-pressao"></strong></div>' +
    '<div><span>Pressão total</span><strong id="lab-pressao-total"></strong></div>' +
    '<div><span>Empuxo em 1 L</span><strong id="lab-empuxo"></strong></div>' +
    '<div><span>Corpo</span><strong id="lab-flutuacao"></strong></div></div>' +
    '<p class="lab-aviso">Cálculo aproximado: g = 9,8 m/s², pressão atmosférica = 101,3 kPa e volume do corpo = 1 L.</p></section>';
  var profundidade = area.querySelector("#lab-profundidade"),
    liquido = area.querySelector("#lab-densidade-liquido"),
    corpo = area.querySelector("#lab-densidade-corpo"),
    desenho = area.querySelector("#lab-corpo-fluido");
  function atualizar() {
    var h = Number(profundidade.value),
      rho = Number(liquido.value),
      rhoCorpo = Number(corpo.value),
      pressao = rho * 9.8 * h / 1000,
      afunda = rhoCorpo > rho,
      submersao = Math.min(1, rhoCorpo / rho);
    area.querySelector("#lab-profundidade-valor").textContent = window.AppLabUtil.formatar(h, 1);
    area.querySelector("#lab-densidade-liquido-valor").textContent = rho;
    area.querySelector("#lab-densidade-corpo-valor").textContent = rhoCorpo;
    area.querySelector("#lab-pressao").textContent = window.AppLabUtil.formatar(pressao, 1) + " kPa";
    area.querySelector("#lab-pressao-total").textContent = window.AppLabUtil.formatar(pressao + 101.3, 1) + " kPa";
    area.querySelector("#lab-empuxo").textContent = window.AppLabUtil.formatar(rho * 9.8 / 1000, 2) + " N";
    area.querySelector("#lab-flutuacao").textContent = afunda
      ? "Afunda"
      : "Flutua · " + window.AppLabUtil.formatar(submersao * 100, 0) + "% submerso";
    desenho.style.setProperty("--submersao", window.AppLabUtil.formatar(submersao * 100, 0) + "%");
    desenho.style.top = afunda ? "82px" : window.AppLabUtil.formatar(60 - (1 - submersao) * 48, 0) + "px";
    desenho.textContent = afunda ? "↓" : "ρ";
  }
  [profundidade, liquido, corpo].forEach(function (controle) { controle.addEventListener("input", atualizar); });
  atualizar();
};
