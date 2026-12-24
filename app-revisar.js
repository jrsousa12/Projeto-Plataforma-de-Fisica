/* Aba Revisar: caderno de erros e cartões, de todos os assuntos ou de um só.
   As contagens vêm do que está guardado (<prefixo>book); perguntas e ações precisam do assunto aberto
   (ganchos em Abas.quiz). Sem o assunto aberto, uma ação abre o assunto já na aba Revisar. */
(function () {
  var $ = function (i) {
      return document.getElementById(i);
    },
    L = window.QuizLista ? QuizLista.lista : [],
    NOH = !/^(https?|file):$/.test(location.protocol),
    sel = null,
    CURTO = { fluidos: "Fluidos", onda: "Som", optica: "Óptica", mec: "Mecânica" }; /* nomes curtos no filtro */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function erros(q) {
    try {
      var o = JSON.parse(localStorage.getItem(q.prefixo + "book"));
      return o && typeof o === "object" ? Object.keys(o).length : 0;
    } catch (e) {
      return 0;
    }
  }
  function nErros(n) {
    return n + (n === 1 ? " erro" : " erros");
  }
  function badge() {
    var n = L.reduce(function (s, q) {
        return s + erros(q);
      }, 0),
      g = $("bdg");
    if (!g) return;
    g.textContent = n > 99 ? "99+" : String(n);
    g.hidden = !n;
  }
  function aberto(id) {
    return window.Abas && Abas.quiz && Abas.quiz.id === id;
  }
  /* abre o assunto e volta para esta aba */
  function abrirAssunto(id) {
    if (!NOH) {
      location.href = location.pathname + "?q=" + id + "#revisar";
    } else if (!Abas.quiz && window.QuizEscolha) {
      Abas.depois = "revisar";
      QuizEscolha.abrir(id);
    } else {
      $("revbody").insertAdjacentHTML("beforeend", '<p class="msg neu">Para revisar outro assunto, volte ao Início e escolha-o.</p>');
    }
  }
  function filtro() {
    var h = '<div class="rvfil" role="group" aria-label="Assunto">';
    [{ id: "todos", nome: "Todos" }].concat(L).forEach(function (q) {
      var on = (sel || "todos") === q.id;
      h +=
        '<button type="button" data-rq="' + q.id + '" aria-pressed="' + on + '"' + (q.id !== "todos" ? ' style="--cq:var(--c-' + q.id + ')"' : "") + ">" + esc(CURTO[q.id] || q.nome) + "</button>";
    });
    return h + "</div>";
  }
  function todos() {
    var com = L.filter(function (q) {
      return erros(q) > 0;
    });
    if (!com.length) return '<div class="vazio"><span data-ic="ok"></span><p>Nenhum erro guardado. Por enquanto, tudo em equilíbrio.</p></div>';
    return (
      '<div class="rvlista">' +
      com
        .map(function (q) {
          return '<button type="button" class="rvq" data-rq="' + q.id + '" style="--cq:var(--c-' + q.id + ')"><b>' + esc(q.nome) + "</b><span>" + nErros(erros(q)) + "</span></button>";
        })
        .join("") +
      "</div>"
    );
  }
  function assunto(q) {
    var n = erros(q),
      ab = aberto(q.id),
      h = '<div class="rvcard"><h3><span data-ic="caderno"></span> Caderno de erros</h3>';
    if (n) {
      h +=
        "<p>" + nErros(n) + ' para revisar. Cada pergunta sai do caderno depois de 2 acertos seguidos.</p><button type="button" class="btn" id="rvtreino">Refazer meus erros</button><button type="button" class="btn alt" id="rvcad">Abrir caderno</button>';
      if (ab && Abas.quiz.recentes) {
        var r = Abas.quiz.recentes(5);
        if (r.length)
          h +=
            '<h4>Erros recentes</h4><ol class="rvrec">' +
            r
              .map(function (t) {
                var tx = String(t).replace(/<[^>]*>/g, " ");
                return "<li>" + esc(tx.length > 90 ? tx.slice(0, 88) + "…" : tx) + "</li>";
              })
              .join("") +
            "</ol>";
      }
    } else h += '<p>Nenhum erro guardado neste assunto. Tudo em equilíbrio.</p><button type="button" class="btn alt" id="rvcad">Abrir caderno</button>';
    h += '</div><div class="rvcard"><h3><span data-ic="cartoes"></span> Cartões de revisão</h3><p>Conceitos e curiosidades para relembrar em poucos minutos.</p><button type="button" class="btn alt" id="rvcart">Ver os cartões</button></div>';
    return h;
  }
  function acao(id, fn) {
    var b = $(id);
    if (!b) return;
    b.onclick = function () {
      if (!aberto(sel)) return abrirAssunto(sel);
      fn();
    };
  }
  function desenhar() {
    if (sel === null && window.Abas && Abas.quiz) sel = Abas.quiz.id;
    var q = L.filter(function (x) {
      return x.id === sel;
    })[0];
    $("revbody").innerHTML = filtro() + (q ? assunto(q) : todos());
    if (window.Icone) Icone.preencher($("revbody"));
    var on = $("revbody").querySelector('.rvfil [aria-pressed="true"]');
    if (on && on.scrollIntoView) on.scrollIntoView({ block: "nearest", inline: "center" });
    $("revbody")
      .querySelectorAll("[data-rq]")
      .forEach(function (b) {
        b.onclick = function () {
          var v = b.getAttribute("data-rq");
          sel = v === "todos" ? "todos" : v;
          desenhar();
        };
      });
    acao("rvtreino", function () {
      Abas.quiz.treinarErros();
    });
    acao("rvcad", function () {
      Abas.quiz.ir("caderno");
    });
    acao("rvcart", function () {
      Abas.quiz.ir("cartoes");
    });
    badge();
  }
  if (window.Abas) Abas.aoMostrar("revisar", desenhar);
  badge();
  window.addEventListener("storage", badge);
  window.RevisarBadge = badge; /* o caderno chama ao mudar */
})();
