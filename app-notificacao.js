/* Notificação de versão nova (opcional, desligada de início; botão #notif "Avisar versão nova" no Perfil), igual ao
app de Matemática. Sem servidor: o próprio celular mostra a notificação quando a versão nova termina de baixar
(sw.js), se o aluno ligou e o app não está na frente. No Android com Chrome e app instalado, pede ao Chrome para
procurar versão nova cerca de uma vez por dia, mesmo com o app fechado (no iPhone não existe).
O sw.js não lê o localStorage: a escolha também fica no cache "fisica-avisos" (igual ao sw.js). */
(function () {
  var CHAVE = "eletriz:notif",
    AVISOS = "fisica-avisos",
    ETIQUETA = "procurar-versao",
    UM_DIA = 24 * 60 * 60 * 1000;
  var possivel = function () {
    /* em moldura protegida (prévia do editor, página de teste) até ler "caches" dá erro: aí não há notificação */
    try { return typeof Notification !== "undefined" && "serviceWorker" in navigator && typeof caches !== "undefined"; } catch (e) { return false; }
  };
  var quer = function () {
    try { return localStorage.getItem(CHAVE) === "sim"; } catch (e) { return false; }
  };
  /* Ligado de verdade: o aluno ligou e o celular ainda permite (ele pode ter tirado a permissão depois). */
  function ligada() {
    return possivel() && quer() && Notification.permission === "granted";
  }
  function paraOServiceWorker(sim) {
    return caches
      .open(AVISOS)
      .then(function (c) { return c.put("notificar", new Response(sim ? "sim" : "nao")); })
      .catch(function () {});
  }
  function procuraDiaria(sim) {
    return navigator.serviceWorker.ready
      .then(function (reg) {
        if (!reg.periodicSync) return;
        return sim ? reg.periodicSync.register(ETIQUETA, { minInterval: UM_DIA }) : reg.periodicSync.unregister(ETIQUETA);
      })
      .catch(function () {}); /* app não instalado ou navegador sem essa função: fica só o aviso ao abrir */
  }
  /* Liga ou desliga. Ao ligar, o celular pergunta se permite notificações. Devolve (promessa) true se ficou ligado. */
  function escolher(querLigar) {
    var pedir = querLigar && possivel() ? Promise.resolve(Notification.requestPermission()) : Promise.resolve("nao");
    return pedir.then(function (r) {
      var sim = r === "granted";
      try { localStorage.setItem(CHAVE, sim ? "sim" : "nao"); } catch (e) {}
      paraOServiceWorker(sim);
      if (!/^https?:$/.test(location.protocol)) return sim;
      return Promise.race([procuraDiaria(sim), new Promise(function (ok) { setTimeout(ok, 1500); })]).then(function () {
        return sim;
      });
    });
  }
  window.Notificacao = { possivel: possivel, ligada: ligada, escolher: escolher };

  var b = document.getElementById("notif"),
    msg = document.getElementById("notifmsg");
  if (!b || !possivel()) return; /* sem notificação no aparelho: o botão fica escondido */
  b.hidden = false;
  var marcar = function (sim) { b.setAttribute("aria-pressed", sim ? "true" : "false"); };
  marcar(ligada());
  b.addEventListener("click", function () {
    var querLigar = b.getAttribute("aria-pressed") !== "true";
    escolher(querLigar).then(function (sim) {
      marcar(sim);
      if (msg) {
        msg.textContent = querLigar && !sim
          ? "O celular não deixou mostrar notificações. Libere nas configurações do celular e tente de novo."
          : sim ? "Pronto: o celular avisa quando chegar versão nova." : "";
        msg.hidden = !msg.textContent;
      }
    });
  });
})();
