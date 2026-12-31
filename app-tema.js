/* Página do tema (botão "Temas" em "Para estudar"): lista as áreas do assunto com o domínio de cada uma e,
   em cada tema, três caminhos: Aprender (lição em telas, app-licao.js), Lembrar (ficha com o resumo da lição)
   e Treinar (5 questões do tema, praticar([área]) do script.js). Usa o painel #licao do app-licao.js.
   Domínio = acerto em todas as respostas do tema (eletriz:perfil, via Perfil.ler()); menos de 5 respostas = Começando. */
(function () {
  "use strict";
  var at = null; /* {botao, quizId, prefixo, praticar, areas} */
  var MIN = 5;
  function nivel(resp, ac) {
    if (!resp || resp < MIN) return { k: "comeco", t: "Começando", p: null };
    var p = Math.round((100 * ac) / resp);
    return p >= 80 ? { k: "dominado", t: "Dominado", p: p } : p >= 60 ? { k: "quase", t: "Quase lá", p: p } : { k: "aprendendo", t: "Aprendendo", p: p };
  }
  function contas(area, quizId) {
    var P = window.Perfil ? Perfil.ler() : {}, c = { n: 0, resp: 0, ac: 0 };
    ((window.BANKS || {})[quizId || at.quizId] || []).forEach(function (q) {
      if (q.t !== area) return;
      c.n++;
      var e = P[q.id];
      if (e) { c.resp += e[0] || 0; c.ac += e[1] || 0; }
    });
    return c;
  }
  function licoes() { return (window.LICOES || {})[at.quizId] || []; }
  function licaoDe(a) { return licoes().filter(function (l) { return l.area === a; })[0]; }
  /* áreas do assunto, mais a de alguma lição que ainda não tenha questões */
  function temas() {
    var L = Object.keys(at.areas || {});
    licoes().forEach(function (l) { if (L.indexOf(l.area) < 0) L.push(l.area); });
    return L;
  }
  function nome(a) { return (at.areas || {})[a] || (licaoDe(a) || {}).titulo || a; }
  function U() { return Licao.ui; }

  function pintar() {
    if (!at || !at.botao) return;
    var T = temas(), dom = T.filter(function (a) { var c = contas(a); return nivel(c.resp, c.ac).k === "dominado"; }).length;
    at.botao.hidden = !T.length;
    at.botao.innerHTML = U().ic("livro") + "Temas<small>" + dom + " de " + T.length + " dominados</small>";
  }
  function topo(titulo, voltar) {
    return '<div class="lic-topo">' + (voltar ? '<button type="button" class="btn alt" id="licvolta" aria-label="Voltar">' + U().ic("voltar") + "</button>" : "") +
      "<b>" + U().esc(titulo) + '</b><button type="button" class="btn alt" id="licfechar" aria-label="Fechar">' + U().ic("fechar") + "</button></div>";
  }
  function selo(n) { return '<span class="tema-selo tema-' + n.k + '">' + n.t + "</span>"; }

  function lista() {
    var p = U().painel(), F = Licao.feitas(at.prefixo);
    p.innerHTML = topo("Temas") + temas().map(function (a, i) {
      var c = contas(a), n = nivel(c.resp, c.ac);
      return '<button type="button" class="btn alt lic-item tema-item" data-a="' + U().esc(a) + '"><span>' + (i + 1) + ". " + U().esc(nome(a)) +
        "</span><small>" + selo(n) + (F.indexOf(a) >= 0 ? " · " + U().ic("certo") + "Lição feita" : "") + "</small></button>";
    }).join("");
    U().mostrar(); U().focar();
    document.getElementById("licfechar").onclick = U().fechar;
    p.querySelectorAll(".tema-item").forEach(function (b) { b.onclick = function () { pagina(b.getAttribute("data-a")); }; });
  }

  function pagina(a) {
    var p = U().painel(), c = contas(a), n = nivel(c.resp, c.ac), l = licaoDe(a), esc = U().esc, ic = U().ic,
      fo = window.Formulas && Formulas.tem(at.quizId, a), lem = l || fo;
    var dom = n.p == null ?
      "<span>" + (c.resp ? "Você respondeu " + c.resp + " de " + MIN + " questões para medir." : "Responda " + MIN + " questões deste tema para medir.") + "</span>" :
      "<span>" + n.p + "% de acerto em " + c.resp + " respostas</span><i style=\"width:" + n.p + '%"></i>';
    p.innerHTML = topo(nome(a), true) + '<div class="lic-tela tema-pag"><div class="tema-dom tema-' + n.k + '"><b>Domínio: ' + n.t + "</b>" + dom + "</div>" +
      '<button type="button" class="btn tema-cam" id="temaaprender"' + (l ? "" : " disabled") + ">" + ic("livro") + "<span>Aprender<small>" +
        (l ? "Lição em telas · " + esc(l.minutos || 5) + " min" : "Lição ainda não escrita") + "</small></span></button>" +
      '<button type="button" class="btn alt tema-cam" id="temalembrar"' + (lem ? "" : " disabled") + ">" + ic("caderno") + "<span>Lembrar<small>" +
        (l && fo ? "Resumo e fórmulas" : l ? "Resumo em 1 minuto" : fo ? "Fórmulas do tema" : "Sem resumo ainda") + "</small></span></button>" +
      '<button type="button" class="btn alt tema-cam" id="tematreinar"' + (c.n ? "" : " disabled") + ">" + ic("alvo") + "<span>Treinar<small>" +
        (c.n ? "5 questões deste tema" : "Ainda não há questões deste tema") + "</small></span></button>" +
      '<p class="lic-msg" aria-live="polite"></p></div>';
    U().mostrar(); U().focar();
    document.getElementById("licfechar").onclick = U().fechar;
    document.getElementById("licvolta").onclick = lista;
    var volta = function () { pagina(a); };
    if (l) document.getElementById("temaaprender").onclick = function () { U().abrir(l, volta); };
    if (lem) document.getElementById("temalembrar").onclick = function () { lembrar(a, l); };
    document.getElementById("tematreinar").onclick = function () {
      if (at.praticar([a]) === false) { var m = p.querySelector(".lic-msg"); m.className = "lic-msg lic-no"; m.textContent = "Ainda não há questões deste tema."; return; }
      U().sair();
    };
  }

  function lembrar(a, l) {
    var p = U().painel(), ic = U().ic;
    var fo = window.Formulas ? Formulas.html(at.quizId, a) : "";
    p.innerHTML = topo("Lembrar: " + nome(a), true) + '<div class="lic-tela lic-fim tema-ficha">' +
      (l ? "<h3>" + ic("caderno") + "Resumo</h3><ul>" + l.resumo.map(function (s) { return "<li>" + U().txt(s) + "</li>"; }).join("") + "</ul>" : "") +
      (fo ? "<h3>" + ic("caderno") + "Fórmulas</h3>" + fo : "") +
      '<button type="button" class="btn" id="tematreinar2">' + ic("alvo") + "Treinar agora</button></div>";
    U().mostrar(); U().focar();
    document.getElementById("licfechar").onclick = U().fechar;
    document.getElementById("licvolta").onclick = function () { pagina(a); };
    document.getElementById("tematreinar2").onclick = function () { pagina(a); document.getElementById("tematreinar").click(); };
  }

  function montar(botao, quizId, prefixo, praticar, areas) {
    at = { botao: botao, quizId: quizId, prefixo: prefixo, praticar: praticar, areas: areas };
    Licao.montar(null, quizId, prefixo, praticar, function (treino) { pintar(); if (window.Missao) Missao.redesenhar(); if (!treino && botao && !botao.hidden) botao.focus(); });
    if (botao) botao.onclick = lista;
    pintar();
  }
  /* domínio de um tema (também usado pela missão do dia, app-missao.js): {n, resp, ac, k, t, p} */
  function dominio(quizId, area) { var c = contas(area, quizId), n = nivel(c.resp, c.ac); c.k = n.k; c.t = n.t; c.p = n.p; return c; }
  window.Tema = { montar: montar, nivel: nivel, dominio: dominio,
    /* abrir direto a página ou o Lembrar de um tema (busca, app-busca.js) */
    pagina: function (a) { if (at) pagina(a); }, lembrar: function (a) { if (at) lembrar(a, licaoDe(a)); }, redesenhar: function () { if (at) montar(at.botao, at.quizId, at.prefixo, at.praticar, at.areas); } };
})();
