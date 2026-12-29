/* Figura estática de gráfico (quadro 320 × 140) montada a partir dos dados de figuras-grafico-dados.js.
   Usa as peças do kit (N.escala, N.eixos, N.traco, N.tracejado). Cria FIG["graf_<id>"].
   Os dados são gravados por build/grafico.py. */
(function () {
  "use strict";
  var N = window.AN, COR = { acc: "var(--acc)", neg: "var(--neg)" };
  var X0 = 48, Y0 = 118, W = 236, H = 92;

  /* número com vírgula decimal, até 2 casas */
  function num(v) {
    return String(Math.round(v * 100) / 100).replace(".", ",");
  }
  /* curva por pontos [[x,y],...] já na escala */
  function caminho(pts, gx, gy) {
    return pts.map(function (p, i) {
      return (i ? "L" : "M") + Math.round(gx(p[0]) * 10) / 10 + " " + Math.round(gy(p[1]) * 10) / 10;
    }).join(" ");
  }

  function desenhar(d) {
    var E = N.escala(X0, Y0, W, H, d.x[1], d.y[1]), gx = E.gx, gy = E.gy, s = "";
    s += N.eixos(X0, Y0, W, H, { xl: d.x[0], yl: d.y[0], xe: num(d.x[1]), ye: num(d.y[1]) });
    (d.curvas || []).forEach(function (c, k) {
      var cor = COR[c.cor] || COR.acc, dd = caminho(c.pontos, gx, gy), ult = c.pontos[c.pontos.length - 1];
      if (k === 0 && d.area)
        s += '<path d="' + dd + " L" + gx(ult[0]) + " " + Y0 + " L" + gx(c.pontos[0][0]) + " " + Y0 + ' Z" fill="' + cor + '" fill-opacity=".22" stroke="none"/>';
      s += '<path d="' + dd + '" fill="none" stroke="' + cor + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>';
    });
    (d.marcas || []).forEach(function (m) {
      var x = gx(m[0]), y = gy(m[1]);
      /* valores das guias só onde não caem sobre o "0" nem sobre o valor da ponta do eixo */
      if (d.guias) s += N.tracejado(X0, y, x, y) + N.tracejado(x, y, x, Y0) +
        (m[1] && m[1] !== d.y[1] ? N.t(X0 - 4, y + 4, num(m[1]), { s: 10, a: "end" }) : "") +
        (m[0] && m[0] !== d.x[1] ? N.t(x, Y0 + 13, num(m[0]), { s: 10 }) : "");
      s += '<circle cx="' + x + '" cy="' + y + '" r="4.5" fill="var(--neg)"/>';
    });
    return s;
  }

  window.Grafico = { desenhar: desenhar };
  window.FIG = window.FIG || {};
  (window.GRAF || []).forEach(function (d) {
    window.FIG[d.key] = { a: d.alt, s: desenhar(d) };
  });
})();
