window.AppLabExperimentos.meios = function (area) {
  var meios = [
      { nome: "Ar", velocidade: 340, estado: "Gás", classe: "lab-ar", cor: "--lab-ar" },
      { nome: "Água", velocidade: 1500, estado: "Líquido", classe: "lab-agua", cor: "--lab-agua" },
      { nome: "Aço", velocidade: 5000, estado: "Sólido", classe: "lab-aco", cor: "--lab-aco" },
    ],
    frequencia = 440,
    temporizador = null;
  area.innerHTML =
    '<section class="lab-cartao"><h2 class="lab-titulo">Propagação em diferentes meios</h2>' +
    '<p class="lab-explica">O som viaja mais rápido em sólidos. Para a mesma frequência, o comprimento de onda cresce com a velocidade.</p>' +
    '<div class="lab-meios">' + meios.map(function (meio, i) {
      return '<div class="lab-meio"><h3 class="' + meio.classe + '">' + meio.nome + ' — ' + meio.estado + '</h3>' +
        '<p>Velocidade aproximada: ' + meio.velocidade.toLocaleString("pt-BR") + ' m/s · λ = <strong id="lab-lambda-' + i + '">--</strong> m</p>' +
        '<div class="lab-canvas-caixa"><canvas class="lab-canvas lab-canvas-baixo" data-meio="' + i + '" aria-label="Onda no ' + meio.nome + '"></canvas></div></div>';
    }).join("") + '</div>' +
    '<div class="lab-controles"><label for="lab-freq-meios">Frequência: <strong><span id="lab-freq-meios-valor">440</span> Hz</strong></label>' +
    '<input class="lab-controle" id="lab-freq-meios" type="range" min="200" max="1000" step="10" value="440"></div>' +
    '<h3>Distância percorrida em 1 segundo</h3><div class="lab-meios">' + meios.map(function (meio, i) {
      return '<div><p>' + meio.nome + ' <strong>' + meio.velocidade.toLocaleString("pt-BR") + ' m</strong></p>' +
        '<div class="lab-barra" role="img" aria-label="' + meio.nome + ': ' + meio.velocidade + ' metros em um segundo">' +
        '<span id="lab-barra-' + i + '" style="width:0;background:var(' + meio.cor + ')"></span></div></div>';
    }).join("") + '</div>' +
    '<div class="lab-botoes"><button class="lab-controle" id="lab-animar-barra" type="button">▶ Animar 1 segundo</button></div>' +
    '<p class="lab-aviso">As barras comparam as distâncias aproximadas: 340 m no ar, 1.500 m na água e 5.000 m no aço.</p></section>';

  var canvases = Array.prototype.map.call(area.querySelectorAll("canvas[data-meio]"), function (canvas) {
    return { elemento: canvas, contexto: canvas.getContext("2d"), largura: 0, altura: 0 };
  });
  function redimensionar() {
    var dpr = window.devicePixelRatio || 1;
    canvases.forEach(function (c) {
      var r = c.elemento.getBoundingClientRect();
      c.largura = r.width;
      c.altura = r.height;
      c.elemento.width = c.largura * dpr;
      c.elemento.height = c.altura * dpr;
      c.contexto.setTransform(dpr, 0, 0, dpr, 0, 0);
    });
  }
  function desenhar() {
    var p = window.AppLabUtil.paleta(),
      escala = ((canvases[0].largura || 300) / 3) / (340 / 440);
    canvases.forEach(function (c, i) {
      if (!c.largura || !c.altura) return;
      var ctx = c.contexto,
        meio = meios[i],
        lambda = meio.velocidade / frequencia * escala,
        amplitude = c.altura * 0.32;
      ctx.clearRect(0, 0, c.largura, c.altura);
      ctx.strokeStyle = p.grade;
      ctx.beginPath();
      ctx.moveTo(0, c.altura / 2);
      ctx.lineTo(c.largura, c.altura / 2);
      ctx.stroke();
      ctx.strokeStyle = p[meio.classe === "lab-ar" ? "ar" : meio.classe === "lab-agua" ? "agua" : "aco"];
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (var x = 0; x <= c.largura; x += 1.5) {
        var y = c.altura / 2 - amplitude * Math.sin(2 * Math.PI * x / lambda);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      area.querySelector("#lab-lambda-" + i).textContent = (meio.velocidade / frequencia).toFixed(2);
    });
    area.querySelector("#lab-freq-meios-valor").textContent = frequencia;
  }
  function aoRedimensionar() { redimensionar(); desenhar(); }
  function aoMudarFrequencia(evento) { frequencia = Number(evento.target.value); desenhar(); }
  function resetarBarras() {
    meios.forEach(function (_, i) {
      var barra = area.querySelector("#lab-barra-" + i);
      barra.style.transition = "none";
      barra.style.width = "0%";
    });
    void area.offsetWidth;
    meios.forEach(function (_, i) {
      area.querySelector("#lab-barra-" + i).style.transition = "width 1000ms linear";
    });
  }
  function animarBarras() {
    if (temporizador) clearTimeout(temporizador);
    resetarBarras();
    temporizador = setTimeout(function () {
      var maximo = Math.max.apply(null, meios.map(function (meio) { return meio.velocidade; }));
      meios.forEach(function (meio, i) {
        area.querySelector("#lab-barra-" + i).style.width = (meio.velocidade / maximo * 100) + "%";
      });
      temporizador = null;
    }, 30);
  }
  area.querySelector("#lab-freq-meios").addEventListener("input", aoMudarFrequencia);
  area.querySelector("#lab-animar-barra").addEventListener("click", animarBarras);
  window.addEventListener("resize", aoRedimensionar);
  var observador = new ResizeObserver(aoRedimensionar);
  canvases.forEach(function (c) { observador.observe(c.elemento); });
  redimensionar();
  desenhar();
  resetarBarras();

  return function () {
    window.removeEventListener("resize", aoRedimensionar);
    observador.disconnect();
    if (temporizador) clearTimeout(temporizador);
  };
};
