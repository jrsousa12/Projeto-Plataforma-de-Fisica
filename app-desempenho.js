/* Aba Desempenho: quadro "Esta semana" (um anel por dia), acerto por assunto em barras na cor de cada assunto
   e últimas rodadas de todos os quizzes. Lê só o que está guardado: <prefixo>hist, eletriz:perfil e eletriz:meta.
   Tocar uma barra abre o detalhe por área do assunto (tela #hist do script.js). */
(function () {
  var $ = function (i) {
      return document.getElementById(i);
    },
    L = window.QuizLista ? QuizLista.lista : [],
    NOH = !/^(https?|file):$/.test(location.protocol),
    DIAS = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
  function rd(k, d) {
    try {
      var v = JSON.parse(localStorage.getItem(k));
      return v === null ? d : v;
    } catch (e) {
      return d;
    }
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function dia(t) {
    var x = new Date(t);
    return x.getFullYear() + "-" + (x.getMonth() + 1) + "-" + x.getDate();
  }
  /* rodadas de todos os quizzes, com o assunto */
  function rodadas() {
    var r = [];
    L.forEach(function (q) {
      var h = rd(q.prefixo + "hist", []);
      if (Array.isArray(h))
        h.forEach(function (x) {
          if (!x || !x.d) return;
          var ac = 0;
          if (x.a)
            Object.keys(x.a).forEach(function (k) {
              ac += +x.a[k][0] || 0;
            });
          r.push({ q: q, d: x.d, n: +x.n || 0, ac: ac, s: x.s });
        });
    });
    return r.sort(function (a, b) {
      return b.d - a.d;
    });
  }
  function anel(f, cor) {
    var c = 2 * Math.PI * 15,
      v = Math.max(0, Math.min(1, f));
    return (
      '<svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" fill="none" stroke="rgb(255 255 255 / .14)" stroke-width="5"/><circle cx="18" cy="18" r="15" fill="none" stroke="' +
      cor +
      '" stroke-width="5" stroke-linecap="round" stroke-dasharray="' +
      (c * v).toFixed(1) +
      " " +
      c.toFixed(1) +
      '" transform="rotate(-90 18 18)"/></svg>'
    );
  }
  function sequencia() {
    var m = rd("eletriz:meta", null),
      met = m && Array.isArray(m.met) ? m.met : [],
      d = new Date(),
      n = 0;
    if (met.indexOf(dia(d)) < 0) d.setDate(d.getDate() - 1);
    while (met.indexOf(dia(d)) >= 0) {
      n++;
      d.setDate(d.getDate() - 1);
    }
    return n;
  }
  function semana(R) {
    var meta = (window.Meta && Meta.get().goal) || 10,
      por = {},
      tq = 0,
      ta = 0,
      h = "";
    R.forEach(function (r) {
      var k = dia(r.d);
      por[k] = por[k] || [0, 0];
      por[k][0] += r.n;
      por[k][1] += r.ac;
    });
    for (var i = 6; i >= 0; i--) {
      var x = new Date();
      x.setDate(x.getDate() - i);
      var v = por[dia(x)] || [0, 0];
      tq += v[0];
      ta += v[1];
      h +=
        '<div class="dia' + (i === 0 ? " hoje" : "") + '" data-n="' + v[0] + '">' + anel(v[0] / meta, "var(--roxo)") + "<small>" + DIAS[x.getDay()] + "</small></div>";
    }
    var sq = sequencia();
    return (
      '<div class="dquadro"><h3>Esta semana</h3><div class="dsem">' +
      h +
      '</div><div class="dnums"><div><b id="dsq">' +
      tq +
      "</b><small>questões</small></div><div><b id=\"dsp\">" +
      (tq ? Math.round((100 * ta) / tq) + "%" : "–") +
      "</b><small>de acerto</small></div><div><b>" +
      sq +
      "</b><small>" +
      (sq === 1 ? "dia seguido" : "dias seguidos") +
      "</small></div></div></div>"
    );
  }
  function barras() {
    var P = window.Perfil && Perfil.ler ? Perfil.ler() : {},
      h = "";
    L.forEach(function (q) {
      var t = 0,
        a = 0;
      Object.keys(P).forEach(function (k) {
        if (k.charAt(0) === q.letra && /^\d/.test(k.slice(1)) && P[k] && P[k][0]) {
          t += P[k][0];
          a += P[k][1];
        }
      });
      if (!t) return;
      var pc = Math.round((100 * a) / t);
      h +=
        '<button type="button" class="dbar" data-q="' + q.id + '" style="--cq:var(--c-' + q.id + ')"><span><b>' + esc(q.nome) + "</b><em>" + pc + '%</em></span><span class="dtr"><i style="width:' + pc + '%"></i></span></button>';
    });
    return h ? '<h3 class="dtit">Acerto por assunto</h3><p class="dleg">Toque num assunto para ver o acerto por área.</p>' + h : "";
  }
  function ultimas(R) {
    if (!R.length) return "";
    return (
      '<h3 class="dtit">Últimas rodadas</h3><ol class="dult">' +
      R.slice(0, 5)
        .map(function (r) {
          return (
            '<li style="--cq:var(--c-' + r.q.id + ')"><b>' + esc(r.q.nome) + "</b><span>" + new Date(+r.d).toLocaleDateString("pt-BR") + " · " + esc(String(r.s).replace(".", ",")) + " de " + r.n + "</span></li>"
          );
        })
        .join("") +
      "</ol>"
    );
  }
  function abrirAreas(id) {
    if (window.Abas && Abas.quiz && Abas.quiz.id === id) return Abas.quiz.abrirHist();
    if (!NOH) location.href = location.pathname + "?q=" + id + "#areas";
    else if (!(window.Abas && Abas.quiz) && window.QuizEscolha) {
      Abas.depois = "areas";
      QuizEscolha.abrir(id);
    }
  }
  /* Textos lidos do assunto aberto (app-leitura.js guarda em <prefixo>lidos) */
  function lidos() {
    var id = window.Abas && Abas.quiz && Abas.quiz.id,
      qz = id && window.QUIZZES && QUIZZES[id],
      m = qz && qz.leitura ? (qz.leitura.match(/<details class='rs'>/g) || []).length : 0,
      li = window.QuizLista && QuizLista.lista.filter(function (q) { return q.id === id; })[0];
    if (!m || !li || !window.Leitura) return "";
    return '<p class="dlidos">Textos lidos: ' + Leitura.lidas(li.prefixo).length + " de " + m + "</p>";
  }
  function desenhar() {
    var R = rodadas(),
      br = barras(),
      li = lidos();
    $("desbody").innerHTML =
      (R.length || br
        ? semana(R) + br + ultimas(R)
        : '<div class="vazio"><span data-ic="grafico"></span><p>Termine uma rodada e sua evolução aparece aqui.</p></div>') + li;
    if (window.Icone) Icone.preencher($("desbody"));
    $("desbody")
      .querySelectorAll(".dbar")
      .forEach(function (b) {
        b.onclick = function () {
          abrirAreas(b.getAttribute("data-q"));
        };
      });
  }
  if (window.Abas) Abas.aoMostrar("desempenho", desenhar);
})();
