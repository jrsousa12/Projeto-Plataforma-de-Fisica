/* Véspera da prova: a tela do cartão #vespera (contas em app-vespera.js).
   Estados: "Prova chegando?" (marcar) → "Prova em DD/MM" (longe) → 3 passos (véspera, faltando 3 dias ou menos).
   script.js chama Vespera.montar ao abrir o assunto e Vespera.terminou(order) ao fim de cada rodada. */
(function () {
  "use strict";
  var V = window.Vespera, at = null;

  function hoje() { return Espacada.hoje(); }
  function chave() { return at.prefixo + "prova"; }
  function ler() {
    try { var v = JSON.parse(localStorage.getItem(chave())); return v && /^\d{4}-\d{2}-\d{2}$/.test(v.data) && Array.isArray(v.temas) ? v : null; } catch (e) { return null; }
  }
  function gravar(p) { try { if (p) localStorage.setItem(chave(), JSON.stringify(p)); else localStorage.removeItem(chave()); } catch (e) {} }
  function ic(n) { return window.Icone ? Icone(n) + " " : ""; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function nome(a) { return esc((at.areas || {})[a] || a); }
  function ddmm(d) { var p = d.split("-"); return p[2] + "/" + p[1]; }
  function banco() { return (window.BANKS || {})[at.quizId] || []; }
  function listaTreino(p) {
    return V.treino({ banco: banco(), perfil: window.Perfil ? Perfil.ler() : {}, fila: Espacada.ler(), temas: p.temas, hoje: hoje(),
      dominio: function (a) { return window.Tema ? Tema.dominio(at.quizId, a) : { resp: 0, p: null }; } });
  }
  function ids(lista) { var b = banco(); return lista.map(function (i) { return (b[i] || {}).id; }).join(","); }
  function listaSimu(p) { return V.simulado({ banco: banco(), temas: p.temas }); }
  /* foco no botão principal depois de repintar (o innerHTML apagou o que tinha o foco) */
  function focar(sel) { var b = at.el.querySelector(sel); if (b) b.focus(); }
  function marcar(passo) { var p = ler(); if (!p) return; p.feitos = p.feitos || {}; p.feitos[passo] = true; gravar(p); }

  function form(p) {
    var el = at.el, temas = Object.keys(at.areas || {});
    el.innerHTML = '<div class="mis-txt vsp-form"><b>' + ic("relogio") + 'Quando é a prova?</b><label class="vsp-data">Data <input type="date" id="vspdata" min="' +
      hoje() + '" value="' + (p ? p.data : "") + '"></label><small>Temas que caem na prova:</small><div class="vsp-temas">' +
      temas.map(function (a) {
        return '<label class="vsp-tema"><input type="checkbox" value="' + esc(a) + '"' + (!p || p.temas.indexOf(a) >= 0 ? " checked" : "") + "> " + nome(a) + "</label>";
      }).join("") + '</div><small class="vsp-aviso" id="vspaviso" role="alert"></small><div class="vsp-bts"><button type="button" class="btn" id="vspsalvar">Salvar</button>' +
      '<button type="button" class="btn alt" id="vspcancelar">Cancelar</button>' + (p ? '<button type="button" class="btn alt" id="vspapagar">Apagar prova</button>' : "") + "</div></div>";
    el.querySelector("#vspcancelar").onclick = function () { pintar(); focar("#vspalterar, #vspmarcar"); };
    if (p) el.querySelector("#vspapagar").onclick = function () { gravar(null); pintar(); focar("#vspmarcar"); };
    el.querySelector("#vspsalvar").onclick = function () {
      var d = el.querySelector("#vspdata").value, av = el.querySelector("#vspaviso"),
        T = Array.prototype.filter.call(el.querySelectorAll(".vsp-tema input"), function (c) { return c.checked; }).map(function (c) { return c.value; });
      if (!d || V.faltam(hoje(), d) < 0) { av.textContent = "Escolha uma data de hoje em diante."; return; }
      if (!T.length) { av.textContent = "Marque pelo menos um tema."; return; }
      gravar({ data: d, temas: T, feitos: p && p.data === d ? p.feitos || {} : {} });
      pintar(); focar("#vspalterar");
    };
    el.querySelector("#vspdata").focus();
  }
  function ficha(p) {
    var U = Licao.ui, pn = U.painel(), L = (window.LICOES || {})[at.quizId] || [];
    pn.innerHTML = '<div class="lic-topo"><b>Ficha-resumo da prova</b><button type="button" class="btn alt" id="licfechar" aria-label="Fechar">' + U.ic("fechar") +
      '</button></div><div class="lic-tela lic-fim tema-ficha">' + p.temas.map(function (a) {
        var l = L.filter(function (x) { return x.area === a; })[0], fo = window.Formulas ? Formulas.html(at.quizId, a) : "";
        return "<h3>" + U.ic("caderno") + nome(a) + "</h3>" + (l ? "<ul>" + l.resumo.map(function (s) { return "<li>" + U.txt(s) + "</li>"; }).join("") + "</ul>" : "") +
          fo + (!l && !fo ? "<p>Sem resumo neste tema.</p>" : "");
      }).join("") + "</div>";
    pn.querySelector("#licfechar").onclick = U.fechar;
    marcar("ficha"); pintar();
    Licao.focoAoFechar(at.el.querySelector("#vspficha")); /* o botão novo, depois de repintar */
    pn.scrollTop = 0; U.mostrar(); U.focar();
  }
  function rodar(passo, lista, modo) {
    var p = ler();
    if (!p || !lista.length) return;
    /* guardada com a prova: a rodada pode ser retomada depois de recarregar a página */
    p.rodada = { passo: passo, ids: ids(lista) }; gravar(p);
    at.iniciar(lista, modo);
  }
  function passo(id, n, texto, feito, vazio) {
    return '<button type="button" class="btn alt vsp-passo' + (feito ? " feito" : "") + '" id="' + id + '"' + (vazio ? " disabled" : "") + ">" +
      ic(feito ? "certo" : "alvo") + n + ". " + texto + "</button>";
  }
  function pintar() {
    if (!at || !at.el) return;
    var el = at.el, p = ler(), f = V.fase(p, hoje());
    el.hidden = false;
    if (p && f === "marcar") { gravar(null); p = null; } /* a prova já passou */
    if (!p) {
      el.innerHTML = '<div class="mis-txt"><b>' + ic("relogio") + 'Prova chegando?</b><small>Marque a data e os temas que caem</small></div>' +
        '<button type="button" class="btn alt" id="vspmarcar">Marcar prova</button>';
      el.querySelector("#vspmarcar").onclick = function () { form(null); };
      return;
    }
    var n = V.faltam(hoje(), p.data), F = p.feitos || {};
    if (f === "longe") {
      el.innerHTML = '<div class="mis-txt"><b>' + ic("relogio") + "Prova em " + ddmm(p.data) + " — faltam " + n + " dias</b><small>Os passos da véspera aparecem " +
        V.PERTO + ' dias antes</small></div><button type="button" class="btn alt" id="vspalterar">Alterar</button>';
    } else {
      var tr = listaTreino(p), si = listaSimu(p), tudo = F.ficha && F.treino && F.simulado;
      el.innerHTML = '<div class="mis-txt"><b>' + ic("alvo") + (n === 0 ? "A prova é hoje!" : "Véspera da prova: " + (n === 1 ? "falta 1 dia" : "faltam " + n + " dias")) +
        "</b><small>" + (tudo ? "Tudo pronto. Boa prova!" : "Três passos para chegar bem na prova") + '</small></div><div class="vsp-passos">' +
        passo("vspficha", 1, "Ficha-resumo", F.ficha) + passo("vsptreino", 2, "Treinar os erros", F.treino, !tr.length) +
        passo("vspsimu", 3, "Simulado curto (" + si.length + " questões, " + 2 * si.length + " min)", F.simulado, !si.length) +
        '</div><button type="button" class="btn alt vsp-alt" id="vspalterar">Alterar</button>';
      /* a prova pode ter sido apagada em outra aba: repinta em vez de quebrar */
      var se = function (f) { return function () { var q = ler(); if (q) f(q); else pintar(); }; };
      el.querySelector("#vspficha").onclick = se(ficha);
      el.querySelector("#vsptreino").onclick = se(function (q) { rodar("treino", listaTreino(q), "estudo"); });
      el.querySelector("#vspsimu").onclick = se(function (q) { rodar("simulado", listaSimu(q), "simulado"); });
    }
    el.querySelector("#vspalterar").onclick = function () { form(ler()); };
  }
  /* res = respostas da rodada (script.js); tempo esgotado sem nenhuma resposta não conta como feito */
  function terminou(order, res) {
    if (!at) return;
    var p = ler(), r = p && p.rodada;
    if (r && order && ids(order) === r.ids) {
      delete p.rodada; gravar(p);
      if (!res || res.some(function (x) { return !x.nr; })) marcar(r.passo);
    }
    pintar();
  }
  function montar(el, quizId, prefixo, iniciar, areas) {
    at = { el: el, quizId: quizId, prefixo: prefixo, iniciar: iniciar, areas: areas };
    pintar();
  }
  V.montar = montar; V.terminou = terminou; V.redesenhar = pintar;
})();
