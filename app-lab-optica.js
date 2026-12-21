window.AppLabExperimentos.optica = function (area) {
  area.innerHTML =
    '<section class="lab-cartao"><h3 class="lab-titulo">Refração e reflexão total</h3>' +
    '<p class="lab-explica">A luz sai de um meio mais refringente e chega ao ar. Aumente o ângulo ou o índice para observar a mudança do raio.</p>' +
    '<div class="lab-controles">' +
    '<label for="lab-angulo-luz">Ângulo de incidência: <strong><span id="lab-angulo-valor"></span>°</strong></label>' +
    '<input class="lab-controle" id="lab-angulo-luz" type="range" min="0" max="85" step="1" value="30">' +
    '<label for="lab-indice-ref">Índice de refração do meio</label>' +
    '<input class="lab-controle" id="lab-indice-ref" type="range" min="1.1" max="2" step="0.05" value="1.5">' +
    '<strong id="lab-indice-valor"></strong></div>' +
    '<svg class="lab-svg" viewBox="0 0 300 180" role="img" aria-label="Raios de luz em uma interface entre materiais">' +
    '<line x1="20" y1="90" x2="280" y2="90" stroke="var(--lab-agua)" stroke-width="3"/>' +
    '<line x1="150" y1="15" x2="150" y2="165" stroke="var(--line)" stroke-dasharray="5 5"/>' +
    '<line id="lab-raio-incidente" x1="115" y1="29" x2="150" y2="90" stroke="var(--acc)" stroke-width="3"/>' +
    '<line id="lab-raio-refletido" x1="150" y1="90" x2="185" y2="29" stroke="var(--spark)" stroke-width="3"/>' +
    '<line id="lab-raio-refratado" x1="150" y1="90" x2="185" y2="151" stroke="var(--lab-agua)" stroke-width="3"/>' +
    '<text x="12" y="20">Meio</text><text x="12" y="112">Ar</text><text x="156" y="25">normal</text></svg>' +
    '<div class="lab-leitura"><div><span>Resultado</span><strong id="lab-ref-resultado"></strong></div>' +
    '<div><span>Ângulo crítico</span><strong id="lab-angulo-critico"></strong></div></div>' +
    '<p class="lab-aviso">Lei de Snell: n₁ sen(θ₁) = n₂ sen(θ₂). Para o ar, n₂ ≈ 1,00.</p></section>';
  var angulo = area.querySelector("#lab-angulo-luz"),
    indice = area.querySelector("#lab-indice-ref"),
    incidente = area.querySelector("#lab-raio-incidente"),
    refletido = area.querySelector("#lab-raio-refletido"),
    refratado = area.querySelector("#lab-raio-refratado");
  function linha(elemento, x1, y1, x2, y2) {
    elemento.setAttribute("x1", x1.toFixed(1));
    elemento.setAttribute("y1", y1.toFixed(1));
    elemento.setAttribute("x2", x2.toFixed(1));
    elemento.setAttribute("y2", y2.toFixed(1));
  }
  function atualizar() {
    var graus = Number(angulo.value),
      n = Number(indice.value),
      rad = graus * Math.PI / 180,
      seno = n * Math.sin(rad),
      theta = seno <= 1 ? Math.asin(seno) : null,
      critico = Math.asin(1 / n) * 180 / Math.PI;
    area.querySelector("#lab-angulo-valor").textContent = graus;
    area.querySelector("#lab-indice-valor").textContent = "Índice: " + window.AppLabUtil.formatar(n, 2);
    linha(incidente, 150 - 70 * Math.sin(rad), 90 - 70 * Math.cos(rad), 150, 90);
    linha(refletido, 150, 90, 150 + 70 * Math.sin(rad), 90 - 70 * Math.cos(rad));
    area.querySelector("#lab-angulo-critico").textContent = window.AppLabUtil.formatar(critico, 1) + "°";
    if (theta === null) {
      refratado.setAttribute("visibility", "hidden");
      area.querySelector("#lab-ref-resultado").textContent = "Reflexão total interna";
    } else {
      refratado.setAttribute("visibility", "visible");
      linha(refratado, 150, 90, 150 + 70 * Math.sin(theta), 90 + 70 * Math.cos(theta));
      area.querySelector("#lab-ref-resultado").textContent = window.AppLabUtil.formatar(theta * 180 / Math.PI, 1) + "° no ar";
    }
  }
  [angulo, indice].forEach(function (controle) { controle.addEventListener("input", atualizar); });
  atualizar();
};
