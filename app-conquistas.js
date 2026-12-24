/* Conquistas no Perfil (#pconq): coleção de selos por assunto (ganho colorido; o resto em silhueta; o próximo com
   "N de M perfeitas"); tocar abre o selo grande (#selog). Painel retroativo (#selret): na primeira abertura com selos
   já merecidos, mostra um de cada vez e grava _retro. Dados: Selos.estado() (app-selos.js). */
(function () {
  if (!window.Selos) return;
  var L = window.QuizLista ? QuizLista.lista : [];
  function $(i) {
    return document.getElementById(i);
  }
  function nome(q) {
    var x = L.filter(function (y) {
      return y.id === q;
    })[0];
    return x ? x.nome : q;
  }
  function data(d) {
    var p = String(d || "").split("-");
    return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : "";
  }
  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function total(e) {
    var n = 0;
    L.forEach(function (q) {
      n += Object.keys((e[q.id] || {}).d || {}).length;
    });
    return n;
  }
  function colecao() {
    var el = $("pconq");
    if (!el) return;
    var e = Selos.estado();
    if (!total(e)) {
      el.className = "vazio";
      el.innerHTML = Icone("trofeu") + "<p>Seus selos aparecem aqui quando você fechar uma rodada sem erros.</p>";
      return;
    }
    el.className = "conq";
    el.innerHTML = L.map(function (q) {
      var s = e[q.id] || { n: 0, d: {} },
        prox = 0;
      var bs = Selos.NIVEIS.map(function (v, k) {
        var nv = k + 1,
          ganho = !!s.d[nv];
        if (!ganho && !prox) prox = nv;
        return '<button type="button" data-q="' + q.id + '" data-nv="' + nv + '" aria-label="' + esc(v.nome + " em " + q.nome + (ganho ? ", ganho" : ", ainda não")) + '">' + Selos.svg(q.id, nv, !ganho) + "</button>";
      }).join("");
      var falta = !prox ? "Coleção completa!" : prox === 1 ? "Feche uma rodada sem erros para ganhar o Bronze" : s.n + " de " + Selos.NIVEIS[prox - 1].n + " perfeitas para o " + Selos.NIVEIS[prox - 1].nome;
      return '<div class="cq" data-q="' + q.id + '"><b>' + Icone(q.id) + " " + esc(q.nome) + "</b><div class=\"cqs\">" + bs + "</div><small>" + esc(falta) + "</small></div>";
    }).join("");
    el.querySelectorAll("button[data-nv]").forEach(function (b) {
      b.onclick = function () {
        grande(b.getAttribute("data-q"), +b.getAttribute("data-nv"));
      };
    });
  }
  /* selo grande: nome, data em que foi ganho ou o que falta */
  var origem = null;
  function fechaGrande() {
    var g = $("selog");
    g.hidden = true;
    document.removeEventListener("keydown", teclas);
    [].forEach.call(document.querySelectorAll("main,.bnav"), function (e) {
      e.inert = false;
    });
    if (origem) origem.focus();
  }
  /* janela de verdade: Escape fecha, Tab não sai dela */
  function teclas(ev) {
    var g = $("selog");
    if (ev.key === "Escape") fechaGrande();
    else if (ev.key === "Tab") {
      var bs = g.querySelectorAll("button");
      if (bs.length === 1) {
        ev.preventDefault();
        bs[0].focus();
      }
    }
  }
  function grande(q, nv) {
    origem = document.activeElement;
    var g = $("selog"),
      s = Selos.estado()[q] || { n: 0, d: {} },
      v = Selos.NIVEIS[nv - 1],
      ganho = s.d[nv];
    g.innerHTML =
      '<div class="sgc" role="document">' + Selos.svg(q, nv, !ganho) + "<b>" + esc(v.nome + " em " + nome(q)) + "</b><p>" +
      (ganho ? "Ganho em " + data(ganho) + "." : "Faltam " + (v.n - s.n) + (v.n - s.n === 1 ? " rodada perfeita." : " rodadas perfeitas.")) +
      '</p><button type="button" class="btn">Fechar</button></div>';
    g.hidden = false;
    [].forEach.call(document.querySelectorAll("main,.bnav"), function (e) {
      e.inert = true;
    });
    g.querySelector(".btn").onclick = fechaGrande;
    g.onclick = function (ev) {
      if (ev.target === g) fechaGrande();
    };
    document.addEventListener("keydown", teclas);
    g.querySelector(".btn").focus();
  }
  /* recompensa retroativa: um selo de cada vez */
  function retro() {
    var e = Selos.estado(),
      fila = [];
    if (e._retro !== false || /[?&]q=/.test(location.search)) return; /* só na tela inicial */
    L.forEach(function (q) {
      Object.keys((e[q.id] || {}).d || {}).sort().forEach(function (nv) {
        fila.push([q.id, +nv]);
      });
    });
    var p = $("selret"),
      k = 0;
    if (!p || !fila.length) {
      e._retro = true;
      Selos.gravar(e);
      return;
    }
    function passo() {
      var it = fila[k],
        v = Selos.NIVEIS[it[1] - 1];
      p.innerHTML =
        "<small>Surpresa</small><b>Você já tinha conquistado estes selos!</b>" + Selos.svg(it[0], it[1]) +
        "<p>" + esc(v.nome + " em " + nome(it[0])) + "</p><span>" + (k + 1) + " de " + fila.length + '</span><button type="button" class="btn">' +
        (k < fila.length - 1 ? "Próximo" : "Fechar") + "</button>";
      p.querySelector(".btn").focus();
      p.querySelector(".btn").onclick = function () {
        if (++k < fila.length) passo();
        else {
          p.classList.remove("on");
          colecao();
        }
      };
    }
    e._retro = true; /* mostrado uma vez: recarregar no meio não repete */
    Selos.gravar(e);
    p.classList.add("on");
    passo();
  }
  window.Conquistas = { desenhar: colecao, total: function () { return total(Selos.estado()); } };
  colecao();
  if (window.Abas && Abas.aoMostrar) Abas.aoMostrar("perfil", colecao);
  setTimeout(retro, 300);
})();
