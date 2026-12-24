/* Instalar como aplicativo (igual aos outros apps do dono): no Perfil, seção "Instalar o app".
   - Chrome/Edge/Android: guarda o pedido do navegador (beforeinstallprompt) e mostra o botão "Instalar na tela inicial".
   - Já instalado (aberto como app): só avisa.
   - iPhone/iPad: o Safari não tem botão; mostra o caminho (Compartilhar > Adicionar à Tela de Início).
   - Outros: dica do menu do navegador.
   - Tela cheia automática (fora do app instalado): entra em tela cheia no primeiro toque (eletriz:telacheia). */
(function () {
  var pedido = null,
    K = "eletriz:telacheia",
    $ = function (i) {
      return document.getElementById(i);
    };
  function ic(n) {
    return window.Icone ? Icone(n) : "";
  }
  function instalado() {
    var m = window.matchMedia;
    return !!(
      (m && (m("(display-mode: standalone)").matches || m("(display-mode: fullscreen)").matches)) ||
      navigator.standalone === true
    );
  }
  function ios() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  }
  function telaCheiaLigada() {
    try {
      return localStorage.getItem(K) === "1";
    } catch (e) {
      return false;
    }
  }
  function pedirTelaCheia() {
    try {
      var p = document.documentElement.requestFullscreen();
      if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }
  function msg(t, ok) {
    var m = $("instmsg");
    if (!m) return;
    m.textContent = t;
    m.className = "msg " + (ok ? "ok" : "no");
    m.hidden = !t;
  }
  function montar() {
    var el = $("pinst");
    if (!el) return;
    var h;
    if (instalado()) h = '<p class="msg ok">' + ic("certo") + " O app já está instalado neste aparelho.</p>";
    else if (pedido) h = '<button type="button" class="btn" id="instbtn">' + ic("instalar") + " Instalar na tela inicial</button>";
    else if (ios())
      h = '<p class="msg neu">No iPhone ou iPad: toque em <b>Compartilhar</b> e depois em <b>Adicionar à Tela de Início</b>.</p>';
    else
      h =
        '<p class="msg neu">Para instalar, abra o app no Chrome ou no Edge e use <b>Instalar app</b> no menu do navegador (os três pontinhos).</p>';
    if (document.documentElement.requestFullscreen && !instalado())
      h +=
        '<label class="instcheia"><span><b>' + ic("telacheia") + ' Tela cheia automática</b><small>Entra em tela cheia no primeiro toque</small></span>' +
        '<input type="checkbox" id="instcheia" role="switch"' + (telaCheiaLigada() ? " checked" : "") + "></label>";
    el.innerHTML = h + '<p class="msg" id="instmsg" hidden></p>';
    if ($("instbtn"))
      $("instbtn").onclick = function () {
        var p = pedido;
        if (!p) return;
        p.prompt();
        p.userChoice.then(function (r) {
          pedido = null;
          montar();
          if (r && r.outcome === "accepted") msg("App instalado! Procure o ícone na tela inicial.", true);
        });
      };
    if ($("instcheia"))
      $("instcheia").onchange = function () {
        var v = this.checked;
        try {
          localStorage.setItem(K, v ? "1" : "0");
        } catch (e) {}
        if (v && !document.fullscreenElement) pedirTelaCheia();
        else if (!v && document.fullscreenElement) document.exitFullscreen();
      };
  }
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    pedido = e;
    montar();
  });
  window.addEventListener("appinstalled", function () {
    pedido = null;
    montar();
  });
  /* o navegador só deixa entrar em tela cheia depois de um toque */
  if (telaCheiaLigada() && !instalado() && document.documentElement.requestFullscreen)
    document.addEventListener(
      "pointerdown",
      function () {
        if (!document.fullscreenElement && telaCheiaLigada()) pedirTelaCheia();
      },
      { once: true },
    );
  if (window.Abas) Abas.aoMostrar("perfil", montar);
  montar();
  window.Instalar = { montar: montar, instalado: instalado };
})();
