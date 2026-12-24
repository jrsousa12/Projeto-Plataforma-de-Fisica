window.AppLabExperimentos.mecanica = function (area) {
  area.innerHTML =
    '<section class="lab-cartao"><h3 class="lab-titulo">Lançamento oblíquo</h3>' +
    '<p class="lab-explica">Ajuste a velocidade inicial e o ângulo. Sem resistência do ar, a trajetória é parabólica.</p>' +
    '<div class="lab-controles">' +
    '<label for="lab-velocidade-inicial">Velocidade inicial: <strong><span id="lab-velocidade-valor"></span> m/s</strong></label>' +
    '<input class="lab-controle" id="lab-velocidade-inicial" type="range" min="5" max="30" step="1" value="20">' +
    '<label for="lab-angulo-lancamento">Ângulo: <strong><span id="lab-lancamento-angulo-valor"></span>°</strong></label>' +
    '<input class="lab-controle" id="lab-angulo-lancamento" type="range" min="5" max="85" step="1" value="45"></div>' +
    '<svg class="lab-svg" viewBox="0 0 300 170" role="img" aria-label="Trajetória do lançamento oblíquo">' +
    '<line x1="20" y1="145" x2="285" y2="145" stroke="var(--line)" stroke-width="2"/>' +
    '<path id="lab-trajetoria" d="" fill="none" stroke="var(--acc)" stroke-width="3"/>' +
    '<circle id="lab-projetil" cx="20" cy="145" r="5" fill="var(--spark)"/></svg>' +
    '<div class="lab-leitura"><div><span>Alcance</span><strong id="lab-alcance"></strong></div>' +
    '<div><span>Altura máxima</span><strong id="lab-altura-maxima"></strong></div>' +
    '<div><span>Tempo no ar</span><strong id="lab-tempo-voo"></strong></div></div>' +
    '<p class="lab-aviso">Modelo ideal: g = 9,8 m/s², lançamento e queda na mesma altura, sem resistência do ar.</p></section>';
  var velocidade = area.querySelector("#lab-velocidade-inicial"),
    angulo = area.querySelector("#lab-angulo-lancamento"),
    trajetoria = area.querySelector("#lab-trajetoria"),
    projetil = area.querySelector("#lab-projetil");
  function atualizar() {
    var v = Number(velocidade.value),
      graus = Number(angulo.value),
      rad = graus * Math.PI / 180,
      vx = v * Math.cos(rad),
      vy = v * Math.sin(rad),
      tempo = 2 * vy / 9.8,
      alcance = vx * tempo,
      altura = vy * vy / (2 * 9.8),
      pontos = [];
    for (var i = 0; i <= 30; i++) {
      var t = tempo * i / 30,
        x = 20 + 260 * i / 30,
        y = 145 - Math.max(0, vy * t - 4.9 * t * t) / altura * 110;
      pontos.push((i === 0 ? "M " : "L ") + x.toFixed(1) + " " + y.toFixed(1));
    }
    area.querySelector("#lab-velocidade-valor").textContent = v;
    area.querySelector("#lab-lancamento-angulo-valor").textContent = graus;
    area.querySelector("#lab-alcance").textContent = window.AppLabUtil.formatar(alcance, 1) + " m";
    area.querySelector("#lab-altura-maxima").textContent = window.AppLabUtil.formatar(altura, 1) + " m";
    area.querySelector("#lab-tempo-voo").textContent = window.AppLabUtil.formatar(tempo, 2) + " s";
    trajetoria.setAttribute("d", pontos.join(" "));
    projetil.setAttribute("cx", "280");
    projetil.setAttribute("cy", "145");
  }
  [velocidade, angulo].forEach(function (controle) { controle.addEventListener("input", atualizar); });
  atualizar();
};
