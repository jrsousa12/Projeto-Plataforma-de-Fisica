/* Ajuda no erro (modo estudo): no 1º erro de uma questão o painel não entrega a resposta; mostra o motivo
   da alternativa marcada (q.x) e oferece "Tentar de novo" ou "Ver resolução". Pontos, domínio, revisão e caderno
   já contaram a 1ª tentativa (script.js); a 2ª só mostra o retorno ("Acertou na 2ª tentativa!").
   Fora do modo estudo, no projetor, no tempo esgotado e nas numéricas (sem q.x) fica tudo como antes. */
(function () {
  "use strict";
  var espera = null; /* {order, i}: a questão que ganhou a 2ª tentativa */
  /* o = {ok, k, oi, d, G, mode} */
  function pode(o) {
    if (o.ok || o.k < 0 || o.G || o.mode !== "estudo" || window.__semAjuda) return false; /* __semAjuda: só nos testes antigos */
    if (window.Projetor && Projetor.on && Projetor.on()) return false;
    return !!(o.d && o.d.x && o.d.x[o.oi]);
  }
  /* a 2ª tentativa desta questão? (e encerra a espera) */
  function segunda(order, i) {
    var s = !!espera && espera.order === order && espera.i === i;
    espera = null;
    return s;
  }
  function $(id) { return document.getElementById(id); }
  /* o: o mesmo objeto do retorno; f = {tentar(), resolver()} vindos do script.js; order e i marcam a questão */
  function oferecer(o, f, order, i) {
    var fb = $("fb");
    $("hbtn").classList.add("hidden");
    $("next").classList.add("hidden");
    fb.innerHTML = '<div class="fb no aj"><b>' + (window.Icone ? Icone("dica") + " " : "") + "Quase! Pense de novo:</b><p></p>" +
      '<div class="aj-bt"><button type="button" class="btn" id="ajtentar">Tentar de novo</button>' +
      '<button type="button" class="btn alt" id="ajver">Ver resolução</button></div></div>';
    var p = fb.querySelector("p");
    if (window.Eq) Eq.set(p, o.d.x[o.oi]); else p.textContent = o.d.x[o.oi];
    $("ajtentar").onclick = function () {
      espera = { order: order, i: i };
      if (window.Painel) Painel.fechar();
      fb.innerHTML = "";
      f.tentar();
    };
    $("ajver").onclick = function () { espera = null; f.resolver(); };
    if (window.Painel) Painel.abrir(false);
    return true;
  }
  window.Ajuda = { pode: pode, segunda: segunda, oferecer: oferecer };
})();
