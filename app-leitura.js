/* Textos para ler (#ler): marca "Lida", contagem "N de M lidas", e no fim de cada leitura os botões
   "Terminei de ler" e "Praticar este tema" (quiz curto só das áreas da leitura; áreas em leitura-areas.js).
   Guarda as leituras lidas em <prefixo>lidos (lista de números, 1 = primeira leitura). */
(function () {
  "use strict";
  function lidas(prefixo) {
    try {
      var v = JSON.parse(localStorage.getItem(prefixo + "lidos"));
      return Array.isArray(v) ? v.filter(function (n) { return typeof n === "number"; }) : [];
    } catch (e) {
      return [];
    }
  }
  function guardar(prefixo, lista) {
    try { localStorage.setItem(prefixo + "lidos", JSON.stringify(lista)); } catch (e) {}
  }
  function botao(cls, ic, txt) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "btn alt " + cls;
    b.innerHTML = (window.Icone ? Icone(ic) + " " : "") + txt;
    return b;
  }
  function montar(box, quizId, prefixo, praticar) {
    if (!box) return;
    var rs = Array.prototype.slice.call(box.querySelectorAll(":scope > details.rs")),
      mapa = (window.LEITURA_AREAS || {})[quizId] || [],
      topo = box.querySelector(":scope > summary");
    function pintar() {
      var L = lidas(prefixo);
      rs.forEach(function (d, i) {
        var s = d.querySelector(":scope > summary"), m = s && s.querySelector(".llida");
        if (L.indexOf(i + 1) >= 0 && s && !m) {
          m = document.createElement("span");
          m.className = "llida";
          m.innerHTML = (window.Icone ? Icone("check") + " " : "") + "Lida";
          s.appendChild(m);
        }
      });
      if (!topo) return;
      var c = topo.querySelector(".lcont");
      if (!c) { c = document.createElement("span"); c.className = "lcont"; topo.appendChild(c); }
      c.textContent = rs.filter(function (d, i) { return L.indexOf(i + 1) >= 0; }).length + " de " + rs.length + " lidas";
    }
    rs.forEach(function (d, i) {
      var velho = d.querySelector(":scope > .lrod");
      if (velho) velho.remove();
      var rod = document.createElement("div"), fim = botao("lfim", "check", "Terminei de ler"), areas = mapa[i] || [];
      rod.className = "lrod";
      fim.onclick = function () {
        var L = lidas(prefixo);
        if (L.indexOf(i + 1) < 0) guardar(prefixo, L.concat(i + 1).sort(function (a, b) { return a - b; }));
        d.open = false;
        pintar();
      };
      rod.appendChild(fim);
      if (areas.length) {
        var pra = botao("lpra", "alvo", "Praticar este tema");
        pra.onclick = function () { praticar(areas.slice()); };
        rod.appendChild(pra);
      }
      d.appendChild(rod);
    });
    pintar();
  }
  window.Leitura = { montar: montar, lidas: lidas };
})();
