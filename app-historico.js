/* Tela de histórico e desempenho: resumo geral, lista de rodadas e botões abrir/voltar/limpar.
   Recebe do quiz (script.js) o código do quiz (id) e só o que nunca muda durante o jogo; a gravação de cada rodada (histAdd) continua no script.js. */
window.AppHistorico = function (c) {
  "use strict";
  var $ = c.$,
    id = c.id,
    QZ = c.QZ,
    ST = c.ST,
    TN = c.TN,
    esc = c.esc,
    perfilUI = c.perfilUI,
    goHome = c.goHome,
    openOnly = c.openOnly,
    graf = c.graf;
  function renderHist() {
    var h = ST.get("hist", []);
    var t = {},
      o = "",
      ln = "";
    h.forEach(function (x) {
      Object.keys(x.a).forEach(function (k) {
        t[k] = t[k] || [0, 0];
        t[k][0] += x.a[k][0];
        t[k][1] += x.a[k][1];
      });
    });
    Object.keys(TN).forEach(function (k) {
      if (t[k]) {
        var p = Math.round((100 * t[k][0]) / t[k][1]);
        ln += '<p style="margin:8px 0 0"><b>' + TN[k] + "</b>: " + p + "% (" + t[k][0] + " de " + t[k][1] + ")</p>";
      }
    });
    if (h.length) {
      o +=
        graf(h, t) +
        '<details class="sum" style="margin-top:12px"><summary>Ver os números</summary>' +
        ln +
        '<p style="margin:10px 0 4px"><b>Últimas rodadas</b></p><ol style="padding-left:22px;margin:0">' +
        h
          .slice(-8)
          .reverse()
          .map(function (x) {
            return (
              "<li>" +
              new Date(x.d).toLocaleDateString("pt-BR") +
              ": " +
              String(x.s).replace(".", ",") +
              " de " +
              x.n +
              "</li>"
            );
          })
          .join("") +
        "</ol></details>";
    }
    $("histbody").innerHTML =
      '<div class="htabs" role="tablist" aria-label="Seções do desempenho"><button type="button" class="chip2 lv htab on" role="tab" aria-selected="true" data-p="1">' +
      esc(QZ.nome) +
      '</button><button type="button" class="chip2 lv htab" role="tab" aria-selected="false" data-p="2">Treino</button></div><div class="hp" id="hp1">' +
      (o || "<p>Ainda não há dados. Termine um quiz para ver sua evolução por área.</p>") +
      '</div><div class="hp hidden" id="hp2"></div>';
    $("histbody")
      .querySelectorAll(".htab")
      .forEach(function (b) {
        b.onclick = function () {
          var p = b.getAttribute("data-p");
          $("histbody")
            .querySelectorAll(".htab")
            .forEach(function (x) {
              var on = x === b;
              x.classList.toggle("on", on);
              x.setAttribute("aria-selected", on ? "true" : "false");
            });
          ["hp1", "hp2"].forEach(function (k) {
            $(k).classList.toggle("hidden", k !== "hp" + p);
          });
        };
      });
    perfilUI();
  }
  $("hopen").onclick = function () {
    openOnly("hist");
    renderHist();
  };
  $("hback").onclick = goHome;
  $("hclear").onclick = function () {
    ST.del("hist");
    renderHist();
  };
  return { renderHist: renderHist };
};
