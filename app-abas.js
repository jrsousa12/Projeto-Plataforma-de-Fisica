/* Barra de baixo com 4 abas: Início, Revisar, Desempenho e Perfil.
   Vale na tela de escolha e dentro de um assunto. As telas globais (Revisar, Desempenho, Perfil) leem só o que está
   guardado neste aparelho; quando um assunto está aberto, o script.js entrega ganchos em Abas.ligar({...}). */
(function () {
  var SEC = { revisar: "revisar", desempenho: "desemp", perfil: "perfil" },
    NOH = !/^(https?|file):$/.test(location.protocol),
    inicial = location.hash.slice(1),
    fns = {},
    atual = "inicio",
    $ = function (i) {
      return document.getElementById(i);
    };
  function secoes() {
    return document.querySelectorAll("main > section");
  }
  /* mostra só a tela global da aba (sem mexer no endereço) */
  function mostrar(aba) {
    if (aba === "inicio") {
      if (A.quiz) return A.quiz.goHome();
      secoes().forEach(function (s) {
        s.classList.toggle("hidden", s.id !== "landing");
      });
    } else {
      secoes().forEach(function (s) {
        s.classList.toggle("hidden", s.id !== SEC[aba]);
      });
      ["bar", "dots", "exitq"].forEach(function (i) {
        if ($(i)) $(i).classList.add("hidden");
      });
      if (fns[aba])
        fns[aba].forEach(function (f) {
          try {
            f();
          } catch (e) {
            console.warn(e);
          }
        });
    }
    atual = aba;
    marcar();
    window.scrollTo(0, 0);
  }
  /* qual aba acender, olhando a tela visível */
  var DONO = { landing: "inicio", home: "inicio", book: "revisar", cards: "revisar", revisar: "revisar", hist: "desempenho", desemp: "desempenho", perfil: "perfil" };
  function marcar() {
    if (window.RevisarBadge) window.RevisarBadge();
    var vis = null;
    secoes().forEach(function (s) {
      if (!vis && !s.classList.contains("hidden") && s.offsetParent !== null) vis = s.id;
    });
    var on = DONO[vis] || (vis ? "" : atual);
    document.querySelectorAll("#bnav button[data-aba]").forEach(function (b) {
      var sim = b.getAttribute("data-aba") === on;
      b.classList.toggle("on", sim);
      if (sim) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
  }
  /* toque numa aba: dentro do assunto, a navegação do app (app-telas.js) cuida do endereço e do "sair do quiz?" */
  function ir(aba) {
    if (A.quiz && A.quiz.ir) return A.quiz.ir(aba === "inicio" ? "inicio" : aba);
    if (aba === atual && aba !== "inicio") return;
    mostrar(aba);
    if (!NOH) {
      try {
        if (aba === "inicio") {
          if (location.hash) history.pushState(null, "", location.pathname + location.search);
        }
        else location.hash = aba;
      } catch (e) {}
    }
  }
  window.addEventListener("hashchange", function () {
    if (A.quiz) return;
    var v = location.hash.slice(1);
    mostrar(SEC[v] ? v : "inicio");
  });
  window.addEventListener("popstate", function () {
    if (!A.quiz && !location.hash) mostrar("inicio");
  });
  document.querySelectorAll("#bnav button[data-aba]").forEach(function (b) {
    b.onclick = function () {
      ir(b.getAttribute("data-aba"));
    };
  });
  var A = (window.Abas = {
    quiz: null,
    mostrar: mostrar,
    ir: ir,
    marcar: marcar,
    atual: function () {
      return atual;
    },
    aoMostrar: function (aba, fn) {
      (fns[aba] = fns[aba] || []).push(fn);
    },
    /* chamado pelo script.js quando o assunto abre; reabre a aba pedida no endereço (?q=termo#revisar) */
    depois: "",
    ligar: function (q) {
      A.quiz = q;
      var v = A.depois || inicial;
      if ((SEC[v] || v === "areas") && q.ir && !(q.rodando && q.rodando())) q.ir(v);
      inicial = A.depois = "";
      marcar();
      if (window.Assunto) Assunto.desenhar(q);
      if (window.Sugestao) Sugestao.retomarSePedido();
    },
  });
  /* transições: tela que entra esmaece (troca de aba) ou desliza (mais fundo pela direita, voltando pela esquerda) */
  var FUNDO = { landing: 0, home: 1, book: 2, cards: 2, sheet: 2, hist: 2, fontes: 2, lab: 2, quiz: 3, end: 3 },
    ABA = { revisar: 1, desemp: 1, perfil: 1 },
    TR = ["tr-fundo", "tr-volta", "tr-aba"],
    ultima = null;
  try {
    ultima = sessionStorage.getItem("qz-tr") ? "landing" : null; /* veio da escolha (o site recarrega ao abrir o assunto) */
    sessionStorage.removeItem("qz-tr");
  } catch (e) {}
  function entrou(s) {
    var de = ultima,
      c = "tr-aba";
    if (de === s.id) return; /* a mesma tela saiu e voltou no mesmo passo: mantém a transição */
    if (de && !ABA[de] && !ABA[s.id] && FUNDO[de] !== undefined && FUNDO[s.id] !== undefined && FUNDO[de] !== FUNDO[s.id])
      c = FUNDO[s.id] > FUNDO[de] ? "tr-fundo" : "tr-volta";
    ultima = s.id;
    s.classList.remove.apply(s.classList, TR);
    void s.offsetWidth;
    s.classList.add(c);
  }
  /* um observador só: os registros chegam na ordem em que as telas saem e entram */
  var obs = new MutationObserver(function (ms) {
    ms.forEach(function (m) {
      var s = m.target,
        era = /\bhidden\b/.test(m.oldValue || ""),
        agora = s.classList.contains("hidden");
      if (era && !agora) entrou(s);
      else if (!era && agora) ultima = s.id;
    });
    marcar();
  });
  document.querySelectorAll("main > section").forEach(function (s) {
    obs.observe(s, { attributes: true, attributeFilter: ["class"], attributeOldValue: true });
  });
  document.addEventListener("DOMContentLoaded", function () {
    if (!document.body.classList.contains("pre")) return;
    if (SEC[inicial] && !/[?&]q=/.test(location.search)) mostrar(inicial);
    else marcar();
  });
})();
