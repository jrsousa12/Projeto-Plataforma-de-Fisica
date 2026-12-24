/* Aba Perfil: apelido e resumo, conquistas (selos chegam na fase 5), preferências, conta e nuvem, fontes consultadas.
   Funciona sem assunto aberto: usa só o que está guardado (eletriz:nick, eletriz:meta) e a nuvem (nuvem.js). */
(function () {
  var $ = function (i) {
      return document.getElementById(i);
    },
    K = "eletriz:nick";
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function lerNick() {
    try {
      return JSON.parse(localStorage.getItem(K)) || "";
    } catch (e) {
      return "";
    }
  }
  function topo() {
    var n = lerNick(),
      w = window.Meta && Meta.semana ? Meta.semana() : 0;
    $("pnome").textContent = n || "Seu perfil";
    var sl = window.Conquistas ? Conquistas.total() : 0;
    $("presumo").textContent =
      (sl ? sl + (sl === 1 ? " selo · " : " selos · ") : "") +
      (w ? "Meta cumprida em " + w + (w === 1 ? " dia" : " dias") + " dos últimos 7." : "Responda algumas questões e sua sequência aparece aqui.");
  }
  /* conta na nuvem: entrar com o código do professor, sincronizar, sair */
  function conta() {
    var N = window.Nuvem,
      el = $("pconta");
    if (!N || !N.ativo()) {
      el.innerHTML =
        '<p class="msg neu">Seu histórico fica guardado neste aparelho. Para levar a outro aparelho, use o caderno de erros (levar por código).</p>';
      return;
    }
    if (N.logado()) {
      var u = N.ultima();
      el.innerHTML =
        '<p class="msg ok">Conectado com o código <b>' +
        esc(N.codigo()) +
        "</b>." +
        (u ? " Última sincronização: " + new Date(u).toLocaleString("pt-BR") + "." : "") +
        '</p><button class="btn alt" id="nsinc">Sincronizar agora</button><button class="btn alt" id="nsair">Sair da conta</button>';
    } else
      el.innerHTML =
        '<p class="msg neu">Entre com o código que o professor entregou para guardar seu histórico na nuvem e usá-lo em qualquer aparelho.</p><label class="nl" for="ncod">Seu código</label><input id="ncod" class="fld" autocomplete="off" autocapitalize="characters" maxlength="12" placeholder="Ex.: K7M2-QX9P"><button class="btn" id="nent">Entrar</button>';
    el.insertAdjacentHTML("beforeend", '<p class="msg neu" id="nmsg" style="display:none"></p>');
    var nm = function (t, ok) {
      var m = $("nmsg");
      if (!m) return;
      m.textContent = t;
      m.className = "msg " + (ok ? "ok" : "no");
      m.style.display = "block";
    };
    if ($("nent"))
      $("nent").onclick = function () {
        nm("Entrando…", true);
        N.entrar($("ncod").value)
          .then(function () {
            conta();
            nm("Conectado! Seu histórico está sincronizado.", true);
          })
          .catch(function (e) {
            nm(e.message, false);
          });
      };
    if ($("nsinc"))
      $("nsinc").onclick = function () {
        nm("Sincronizando…", true);
        N.sincronizar().then(function (r) {
          if (r) {
            conta();
            nm("Sincronizado.", true);
          } else nm("Não foi possível sincronizar agora.", false);
        });
      };
    if ($("nsair"))
      $("nsair").onclick = function () {
        N.sair();
        conta();
      };
  }
  /* apelido: guardado ao sair do campo (o quiz lê de eletriz:nick) */
  var nk = $("nick");
  if (nk) {
    if (!nk.value) nk.value = lerNick();
    nk.addEventListener("change", function () {
      try {
        localStorage.setItem(K, JSON.stringify(nk.value.trim()));
      } catch (e) {}
      topo();
    });
  }
  if (window.Abas)
    Abas.aoMostrar("perfil", function () {
      topo();
      conta();
    });
})();
