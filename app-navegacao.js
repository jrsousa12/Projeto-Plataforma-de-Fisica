/* Navegação entre as 3 abas principais do app: Quiz, Laboratório e Textos.
   Gerencia a troca de telas, estado da aba ativa e persistência no hash da URL.
   Recebe em "c" o que precisa do script.js (funções para mostrar/esconder telas). */
window.AppNav = function (c) {
  "use strict";
  var $ = c.$;
  var tabs = c.tabs || ["quiz", "lab", "textos"];
  var curTab = c.initialTab || "quiz";
  var NOH = !/^(https?|file):$/.test(location.protocol);

  function setTab(tab, rep) {
    if (!tabs.includes(tab)) return;
    if (curTab !== tab) {
      curTab = tab;
      if (!rep) {
        if (!NOH) {
          try {
            location.replace("#" + tab);
          } catch (e) { /* ignore */ }
        }
      }
    }
    // Esconde todas as telas de conteúdo
    tabs.forEach(function (t) {
      var el = $(t);
      if (el) el.classList.add("hidden");
    });
    // Mostra a tela da aba atual
    var el = $(curTab);
    if (el) el.classList.remove("hidden");
    // Atualiza botões de navegação se existirem
    updateTabsUI();
  }

  function updateTabsUI() {
    // Atualiza classes ativas nos botões de navegação, se existirem
    tabs.forEach(function (t) {
      var btn = $(t + "-btn");
      if (btn) {
        btn.classList.toggle("on", t === curTab);
        btn.setAttribute("aria-pressed", t === curTab ? "true" : "false");
      }
    });
  }

  function getCurrentTab() {
    return curTab;
  }

  // Inicializa: mostra a aba atual
  function init() {
    setTab(curTab, true);
  }

  return {
    setTab: setTab,
    getCurrentTab: getCurrentTab,
    init: init,
  };
};
