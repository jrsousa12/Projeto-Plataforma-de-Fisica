/* Aviso de versão nova (igual ao app de Matemática). O sw.js baixa a versão nova sozinho; quando ela assume,
aparece uma faixa fixa "Versão nova (1.0.3) pronta" com o botão Atualizar (recarrega a página), que só some no
toque. Depois de atualizar, avisa uma vez: "App atualizado para a versão 1.0.3". Na primeira instalação só guarda.
Procura versão nova ao voltar para o app e quando a internet volta. O Perfil mostra "Versão do app: X" (#pversao).
O número vem do VERSAO do sw.js (gerado por build/versao.py). */
(function () {
  var CHAVE = "eletriz:versao";
  var sw = "serviceWorker" in navigator && /^https?:$/.test(location.protocol) ? navigator.serviceWorker : null;

  /* Pergunta ao service worker que está no controle qual é a versão dele. */
  function perguntar() {
    var c = sw && sw.controller;
    if (!c || typeof MessageChannel === "undefined") return Promise.resolve(null);
    return new Promise(function (ok) {
      var canal = new MessageChannel();
      var limite = setTimeout(function () { ok(null); }, 2000);
      canal.port1.onmessage = function (e) { clearTimeout(limite); ok(e.data ? String(e.data) : null); };
      c.postMessage("versao", [canal.port2]);
    });
  }

  function faixa(v) {
    var velha = document.getElementById("faixaver");
    if (velha) velha.remove(); /* chegou outra versão: troca o número */
    var el = document.createElement("div");
    el.id = "faixaver";
    el.className = "faixaver";
    el.setAttribute("role", "status");
    el.innerHTML =
      "<p><b>Versão nova" + (v ? " (" + v + ")" : "") + " pronta.</b> Termine o que está fazendo e toque em Atualizar.</p>" +
      '<button type="button" class="btn">Atualizar</button>';
    el.querySelector("button").addEventListener("click", function () { Versao.recarregar(); });
    document.body.appendChild(el);
  }

  /* Aviso curto que some sozinho (o app não tem um toast comum). */
  function avisar(t) {
    var el = document.createElement("div");
    el.className = "avisover";
    el.setAttribute("role", "status");
    el.textContent = t;
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 5000);
  }

  function mostrarNoPerfil(v) {
    var p = document.getElementById("pversao");
    if (p && v) { p.textContent = "Versão do app: " + v; p.hidden = false; }
  }

  /* Guarda a versão em uso; se mudou desde a última vez, avisa. Na primeira vez só guarda. */
  function conferir(v) {
    if (!v) return;
    mostrarNoPerfil(v);
    var antes = null;
    try { antes = localStorage.getItem(CHAVE); localStorage.setItem(CHAVE, v); } catch (e) {}
    if (antes && antes !== v) avisar("App atualizado para a versão " + v + ".");
  }

  window.Versao = { perguntar: perguntar, faixa: faixa, conferir: conferir, recarregar: function () { location.reload(); } };
  if (!sw) return;

  /* Já havia versão no controle? Então a troca é versão nova; se não, foi a instalação (só guarda). */
  var tinha = !!sw.controller;
  sw.addEventListener("controllerchange", function () {
    var nova = tinha;
    tinha = true;
    perguntar().then(function (v) { if (nova) { faixa(v); mostrarNoPerfil(v); } else conferir(v); });
  });
  window.addEventListener("load", function () {
    perguntar().then(conferir);
    sw.ready.then(function (reg) {
      var procurar = function () { reg.update().catch(function () {}); };
      document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") procurar(); });
      window.addEventListener("online", procurar);
    }).catch(function () {});
  });
})();
