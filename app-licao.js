/* Lição em telas (botão "Lições" em "Para estudar"): lista das lições do assunto e cada lição em telas curtas
   (ideia, exemplo, atenção, guiado e fim com resumo). Dados em licao-<quiz>.js (window.LICOES[quiz]).
   Feitas guardadas em <prefixo>licoes (lista de áreas). "Praticar este tema" usa praticar([área]) do script.js. */
(function () {
  "use strict";
  var atual = null; /* {botao, quizId, prefixo, praticar} da última montagem */
  var depoisFim = null; /* a lição aberta pela missão (abrir com depois) */
  var focoFim = null; /* quem recebe o foco ao fechar (ficha de fórmulas, app-formulas.js); sem ele, o de sempre */
  function esc(t) {
    return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }
  /* texto do autor: escapa e troca [[ ]] por destaque; <sub>/<sup> simples continuam valendo */
  function txt(t) {
    return esc(t).replace(/&lt;(\/?)(sub|sup)&gt;/g, "<$1$2>").replace(/\[\[(.+?)\]\]/g, "<mark>$1</mark>");
  }
  function ic(n) { return window.Icone ? Icone(n) + " " : ""; }
  function feitas(prefixo) {
    try { var v = JSON.parse(localStorage.getItem(prefixo + "licoes")); return Array.isArray(v) ? v : []; } catch (e) { return []; }
  }
  function marcar(prefixo, area) {
    var F = feitas(prefixo);
    if (F.indexOf(area) < 0) F.push(area);
    try { localStorage.setItem(prefixo + "licoes", JSON.stringify(F)); } catch (e) {}
  }
  function lista() { return atual ? (window.LICOES || {})[atual.quizId] || [] : []; }
  function painel() {
    var p = document.getElementById("licao");
    if (!p) {
      p = document.createElement("section");
      p.id = "licao"; p.className = "licao"; p.hidden = true;
      p.setAttribute("role", "dialog"); p.setAttribute("aria-modal", "true"); p.setAttribute("aria-label", "Lição");
      p.addEventListener("keydown", function (e) { if (e.key === "Escape") fechar(); });
      document.body.appendChild(p);
      /* tecla Voltar do celular: abrir a lição guarda um passo no histórico; voltar só fecha o painel */
      window.addEventListener("popstate", function () { if (!p.hidden) esconder(); });
    }
    return p;
  }
  /* o resto da página fica inerte enquanto a lição está aberta (Tab não sai do painel) */
  function inerte(sim) {
    Array.prototype.forEach.call(document.body.children, function (el) { if (el.id !== "licao") { if (sim) el.setAttribute("inert", ""); else el.removeAttribute("inert"); } });
  }
  function mostrar() {
    var p = painel();
    if (p.hidden) { p.hidden = false; inerte(true); try { history.pushState({ licao: 1 }, "", location.href); } catch (e) {} }
  }
  function esconder() {
    painel().hidden = true; inerte(false); pintarBotao();
    var f = focoFim; focoFim = null;
    if (atual && atual.aoFechar) atual.aoFechar(!!f); /* página do tema (app-tema.js) repinta e devolve o foco */
    else if (!f && atual && atual.botao && !atual.botao.hidden) atual.botao.focus();
    if (f) f.focus();
  }
  /* sai para a rodada de treino sem voltar no histórico (a tela de baixo muda pelo endereço) */
  function sair() {
    try { if (history.state && history.state.licao) history.replaceState(null, "", location.href); } catch (e) {}
    focoFim = null; /* vai para a rodada: o destino do foco não pode "vazar" para a próxima lição */
    painel().hidden = true; inerte(false); pintarBotao(); if (atual && atual.aoFechar) atual.aoFechar(true);
  }
  function fechar() {
    if (history.state && history.state.licao) history.back(); /* o popstate esconde */
    else esconder();
  }
  /* foco no começo do conteúdo novo (o innerHTML apagou o botão que tinha o foco) */
  function focar() {
    var t = painel().querySelector(".lic-tela, .lic-topo b");
    if (t) { t.setAttribute("tabindex", "-1"); t.focus(); }
  }
  function pintarBotao() {
    if (!atual || !atual.botao) return;
    var L = lista(), F = feitas(atual.prefixo), n = L.filter(function (l) { return F.indexOf(l.area) >= 0; }).length;
    atual.botao.hidden = !L.length;
    atual.botao.innerHTML = ic("livro") + "Lições<small>" + n + " de " + L.length + " feitas</small>";
  }

  function mostrarLista() {
    var p = painel(), F = feitas(atual.prefixo);
    p.innerHTML = '<div class="lic-topo"><b>Lições</b><button type="button" class="btn alt" id="licfechar" aria-label="Fechar">' + ic("fechar") + "</button></div>" +
      lista().map(function (l, i) {
        var ok = F.indexOf(l.area) >= 0;
        return '<button type="button" class="btn alt lic-item" data-i="' + i + '"><span>' + (i + 1) + ". " + esc(l.titulo) +
          "</span><small>" + esc(l.minutos || 5) + " min" + (ok ? " · " + ic("certo") + "Feita" : "") + "</small></button>";
      }).join("");
    mostrar(); focar();
    document.getElementById("licfechar").onclick = fechar;
    p.querySelectorAll(".lic-item").forEach(function (b) { b.onclick = function () { abrir(lista()[+b.getAttribute("data-i")]); }; });
  }

  function corpo(t, l) {
    if (t.tipo === "ideia") return "<p>" + txt(t.texto) + "</p>" + (t.figura && window.FIG && FIG[t.figura] ?
      '<svg class="lic-fig" viewBox="0 0 320 140" role="img" aria-label="' + esc(FIG[t.figura].a) + '">' + FIG[t.figura].s + "</svg>" : "");
    if (t.tipo === "exemplo") return "<h3>" + txt(t.titulo) + '</h3><p class="lic-enun">' + txt(t.enunciado) + "</p><ol>" +
      t.passos.map(function (s) { return "<li" + (/^Resposta:/i.test(s) ? ' class="lic-resp"' : "") + ">" + txt(s) + "</li>"; }).join("") + "</ol>";
    if (t.tipo === "atencao") return '<h3>' + ic("dica") + 'Atenção</h3><p class="lic-erro"><b>Erro comum:</b> ' + txt(t.erro) +
      '</p><p class="lic-certo"><b>O certo:</b> ' + txt(t.certo) + "</p>";
    if (t.tipo === "guiado") return "<h3>" + ic("alvo") + "Sua vez</h3><p>" + txt(t.q) + '</p><button type="button" class="btn alt lic-dica">' +
      ic("dica") + 'Ver dica</button><p class="lic-dtxt" hidden>' + txt(t.dica) + "</p>" +
      t.o.map(function (o, i) { return '<button type="button" class="btn alt lic-alt" data-i="' + i + '">' + "ABCD"[i] + ") " + txt(o) + "</button>"; }).join("") +
      '<p class="lic-msg" aria-live="polite"></p>';
    return "<h3>" + ic("certo") + "Resumo</h3><ul>" + l.resumo.map(function (s) { return "<li>" + txt(s) + "</li>"; }).join("") + "</ul>" +
      (depoisFim ? '<button type="button" class="btn" id="licquestoes">' + ic("alvo") + "Começar as questões</button>" :
      '<button type="button" class="btn" id="licpraticar">' + ic("alvo") + "Praticar este tema</button>") + '<button type="button" class="btn alt" id="licconcluir">' +
      ic("certo") + "Concluir lição</button>";
  }

  /* depois (opcional, missão do dia): o fim troca "Praticar este tema" por "Começar as questões", que chama depois() */
  function abrir(l, voltar, depois) {
    depoisFim = depois || null;
    var volta = voltar || mostrarLista, telas = l.telas.concat([{ tipo: "fim" }]), k = 0, feito = {}, p = painel();
    function ir(n) {
      k = n;
      var t = telas[k], trava = t.tipo === "guiado" && !feito[k];
      p.innerHTML = '<div class="lic-topo"><button type="button" class="btn alt" id="licvolta" aria-label="Voltar">' + ic("voltar") + "</button><b>" + esc(l.titulo) +
        '</b><button type="button" class="btn alt" id="licfechar" aria-label="Fechar">' + ic("fechar") + '</button></div><div class="lic-barra"><span>' +
        (k + 1) + " de " + telas.length + '</span><i style="width:' + Math.round((100 * (k + 1)) / telas.length) + '%"></i></div><div class="lic-tela lic-' + t.tipo + '">' +
        corpo(t, l) + '</div><div class="lic-nav"><button type="button" class="btn alt" id="licant"' + (k ? "" : " disabled") + ">" + ic("voltar") +
        "Anterior</button>" + (k < telas.length - 1 ? '<button type="button" class="btn" id="licprox"' + (trava ? " disabled" : "") + ">Próxima</button>" : "") + "</div>";
      if (window.Glossario) Glossario.ligar(p.querySelector(".lic-tela"), atual.quizId); /* termos sublinhados: app-glossario.js */
      document.getElementById("licfechar").onclick = fechar;
      document.getElementById("licvolta").onclick = volta;
      document.getElementById("licant").onclick = function () { if (k) ir(k - 1); };
      var px = document.getElementById("licprox");
      if (px) px.onclick = function () { ir(k + 1); };
      if (t.tipo === "guiado") guiado(t, px);
      if (t.tipo === "fim") {
        document.getElementById("licconcluir").onclick = function () { marcar(atual.prefixo, l.area); volta(); pintarBotao(); };
        if (depois) document.getElementById("licquestoes").onclick = function () { marcar(atual.prefixo, l.area); sair(); depois(); };
        else document.getElementById("licpraticar").onclick = function () {
          if (atual.praticar([l.area]) === false) { /* área sem questões: avisa e fica na lição */
            p.querySelector(".lic-tela").insertAdjacentHTML("beforeend", '<p class="lic-msg lic-no">Ainda não há questões deste tema.</p>');
            this.disabled = true; return;
          }
          marcar(atual.prefixo, l.area); sair();
        };
      }
      p.scrollTop = 0; focar();
    }
    function guiado(t, px) {
      var erros = 0, msg = p.querySelector(".lic-msg");
      p.querySelector(".lic-dica").onclick = function () { p.querySelector(".lic-dtxt").hidden = false; this.hidden = true; };
      p.querySelectorAll(".lic-alt").forEach(function (b) {
        b.onclick = function () {
          var i = +b.getAttribute("data-i");
          if (i === t.a) {
            b.classList.add("lic-ok"); msg.className = "lic-msg lic-ok"; msg.innerHTML = txt(t.e); feito[k] = true; if (px) px.disabled = false;
            p.querySelectorAll(".lic-alt").forEach(function (o) { o.disabled = true; });
            return;
          }
          erros++; b.disabled = true; b.classList.add("lic-no"); msg.className = "lic-msg lic-no";
          if (erros < 2) { msg.innerHTML = txt(t.x[i]) + " Tente de novo."; return; }
          msg.innerHTML = txt(t.x[i]) + " A resposta certa é " + "ABCD"[t.a] + ") " + txt(t.o[t.a]) + ". " + txt(t.e);
          p.querySelectorAll(".lic-alt").forEach(function (o) { o.disabled = true; if (+o.getAttribute("data-i") === t.a) o.classList.add("lic-ok"); });
          feito[k] = true; if (px) px.disabled = false;
        };
      });
    }
    ir(0);
  }

  /* aoFechar (opcional): chamado ao fechar o painel; com ele, quem cuida do botão é a página do tema */
  function montar(botao, quizId, prefixo, praticar, aoFechar) {
    atual = { botao: botao, quizId: quizId, prefixo: prefixo, praticar: praticar, aoFechar: aoFechar };
    if (botao) botao.onclick = mostrarLista;
    if (!painel().hidden) { painel().hidden = true; inerte(false); }
    pintarBotao();
  }
  /* lição de um tema do assunto montado agora (null se não houver ou se o painel é de outro assunto) */
  function de(quizId, area) {
    if (!atual || atual.quizId !== quizId) return null;
    return lista().filter(function (l) { return l.area === area; })[0] || null;
  }
  window.Licao = { montar: montar, feitas: feitas, de: de, focoAoFechar: function (el) { focoFim = el || null; }, redesenhar: function () { if (atual) montar(atual.botao, atual.quizId, atual.prefixo, atual.praticar, atual.aoFechar); },
    /* peças do painel para a página do tema (app-tema.js) */
    ui: { painel: painel, mostrar: mostrar, fechar: fechar, focar: focar, sair: sair, abrir: abrir, esc: esc, txt: txt, ic: ic } };
})();
