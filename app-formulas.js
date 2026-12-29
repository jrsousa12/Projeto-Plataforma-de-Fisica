/* Fichas de fórmulas (botão "Fórmulas" em "Para estudar"): a ficha do assunto, por tema, no painel #licao (Licao.ui).
   Dados em formulas-<quiz>.js (window.FORMULAS[quiz][área] = {fonte, nota?, f: [{nome, eq, letras, uso}]}).
   Formulas.html(quiz, área) também serve ao "Lembrar" da página do tema (app-tema.js). */
(function () {
  "use strict";
  var at = null; /* {botao, quizId, areas} */
  function dados(quizId) { return (window.FORMULAS || {})[quizId] || null; }
  function tem(quizId, area) { var D = dados(quizId); return !!(D && D[area] && (D[area].f.length || D[area].nota)); }
  /* HTML das fórmulas de um tema (sem título) */
  function html(quizId, area) {
    var D = dados(quizId), T = D && D[area], u = Licao.ui;
    if (!T) return "";
    return (T.nota ? '<p class="fo-nota">' + u.txt(T.nota) + "</p>" : "") + T.f.map(function (f) {
      return '<div class="fo-card"><b class="fo-nome">' + u.txt(f.nome) + '</b><p class="fo-eq">' + u.txt(f.eq).split(" ; ").join("<br>") + '</p><ul class="fo-letras">' +
        f.letras.map(function (l) { return "<li><b>" + u.txt(l[0]) + "</b>: " + u.txt(l[1]) + " <small>· " + u.txt(l[2]) + "</small></li>"; }).join("") +
        '</ul><p class="fo-uso">' + u.txt(f.uso) + "</p></div>";
    }).join("");
  }
  function ficha() {
    var u = Licao.ui, p = u.painel(), D = dados(at.quizId);
    var temas = Object.keys(at.areas || {}).filter(function (a) { return tem(at.quizId, a); });
    p.innerHTML = '<div class="lic-topo"><b>Fórmulas</b><button type="button" class="btn alt" id="licfechar" aria-label="Fechar">' + u.ic("fechar") +
      '</button></div><div class="lic-tela fo-ficha">' + temas.map(function (a) {
        return '<section class="fo-tema"><h3>' + u.esc(at.areas[a]) + "</h3>" + html(at.quizId, a) +
          '<p class="fo-fonte">Fonte: ' + u.esc(String(D[a].fonte || "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")) + "</p></section>";
      }).join("") + "</div>";
    Licao.focoAoFechar(at.botao);
    u.mostrar(); u.focar();
    document.getElementById("licfechar").onclick = u.fechar;
  }
  function montar(botao, quizId, areas) {
    at = { botao: botao, quizId: quizId, areas: areas };
    if (!botao) return;
    var D = dados(quizId);
    botao.hidden = !D;
    botao.onclick = ficha;
  }
  window.Formulas = { montar: montar, html: html, tem: tem };
})();
