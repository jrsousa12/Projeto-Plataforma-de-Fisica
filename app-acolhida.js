/* Acolhida (visual premium, fase 6): abertura curta com o nome do app (#abertura; não bloqueia toques e some
   sozinha), boas-vindas na primeira vez (#bemvindo: apelido e meta; chave eletriz:bemvindo; não aparece para quem
   já tem apelido ou histórico) e aviso sem internet (#offline). */
(function () {
  function $(i) {
    return document.getElementById(i);
  }
  function ls(k) {
    try {
      return localStorage.getItem(k);
    } catch (e) {
      return null;
    }
  }
  function grava(k, v) {
    try {
      localStorage.setItem(k, v);
    } catch (e) {}
  }
  var inicio = !/[?&]q=/.test(location.search);
  /* abertura: só na tela inicial, uma vez por visita */
  var ab = $("abertura");
  if (ab) {
    var vista = false;
    try {
      vista = sessionStorage.getItem("qz-abertura") === "1";
      sessionStorage.setItem("qz-abertura", "1");
    } catch (e) {}
    if (!inicio || vista || matchMedia("(prefers-reduced-motion: reduce)").matches) ab.remove();
    else
      setTimeout(function () {
        ab.classList.add("sai");
        setTimeout(function () {
          ab.remove();
        }, 450);
      }, 650);
  }
  /* boas-vindas */
  function jaUsa() {
    if (ls("eletriz:bemvindo") || ls("eletriz:nick")) return true;
    try {
      for (var k = 0; k < localStorage.length; k++)
        if (/:(hist|book|sess)$|^eletriz:(perfil|meta)$/.test(localStorage.key(k))) return true;
    } catch (e) {
      return true;
    }
    return false;
  }
  var bv = $("bemvindo");
  /* o rótulo "Escolha o quiz" some enquanto as boas-vindas estão na tela */
  function rotulo(esc) { var c = document.querySelector("#landing > .cnt"); if (c) c.hidden = esc; }
  if (bv && inicio && !jaUsa()) {
    var meta = 10;
    bv.hidden = false; rotulo(true);
    bv.querySelectorAll("[data-meta]").forEach(function (b) {
      b.onclick = function () {
        meta = +b.getAttribute("data-meta");
        bv.querySelectorAll("[data-meta]").forEach(function (x) {
          x.setAttribute("aria-pressed", x === b ? "true" : "false");
        });
      };
    });
    $("bvok").onclick = function () {
      var n = ($("bvnick").value || "").trim().slice(0, 20);
      if (n) grava("eletriz:nick", JSON.stringify(n));
      if (window.Meta && Meta.goal) Meta.goal(meta);
      grava("eletriz:bemvindo", "1");
      bv.hidden = true; rotulo(false);
    };
  }
  /* sem internet */
  var of = $("offline");
  function rede() {
    if (of) of.hidden = navigator.onLine !== false;
  }
  window.addEventListener("offline", rede);
  window.addEventListener("online", rede);
  rede();
})();
