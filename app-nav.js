/* Seleção de áreas na tela do assunto ("Selecionar todas"). A barra de baixo fica em app-abas.js. */
(function () {
  var $ = function (i) {
    return document.getElementById(i);
  };
  if (!$("allareas")) return; /* página sem a tela do assunto (ex.: testes): nada a fazer */
  function upd() {
    var chips = document.querySelectorAll(".chip2[data-a]"),
      all = document.querySelectorAll(".chip2[data-a].on").length === chips.length;
    if ($("allareas").disabled !== all) $("allareas").disabled = all;
  }
  $("allareas").onclick = function () {
    document.querySelectorAll(".chip2[data-a]:not(.on)").forEach(function (c) {
      c.click();
    });
    upd();
  };
  var ch = $("chips");
  if (ch) new MutationObserver(upd).observe(ch, { subtree: true, attributes: true, attributeFilter: ["class"], childList: true });
  upd();
})();
