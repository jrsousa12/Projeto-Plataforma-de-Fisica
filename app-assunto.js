/* Topo da tela do assunto: ícone e nome na cor do assunto, % de acerto no assunto (eletriz:perfil) e um anel.
   Abas.ligar chama Assunto.desenhar(quiz) quando o assunto abre. */
(function () {
  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function acerto(letra) {
    var P,
      t = 0,
      a = 0;
    try {
      P = JSON.parse(localStorage.getItem("eletriz:perfil")) || {};
    } catch (e) {
      P = {};
    }
    for (var k in P)
      if (k.charAt(0) === letra && Array.isArray(P[k])) {
        t += +P[k][0] || 0;
        a += +P[k][1] || 0;
      }
    return { t: t, pc: t ? Math.round((100 * a) / t) : null };
  }
  function desenhar(q) {
    var el = document.getElementById("atopo");
    if (!el || !q) return;
    var L = window.QuizLista ? QuizLista.lista : [],
      info = L.filter(function (x) {
        return x.id === q.id;
      })[0] || {},
      r = acerto(info.letra),
      c = 2 * Math.PI * 22,
      f = r.pc === null ? 0 : r.pc / 100;
    el.innerHTML =
      '<span class="atic">' + Icone(q.id) + '</span><div class="attx"><b>' + esc(q.nome) + "</b><small>" +
      (r.t ? r.t + (r.t === 1 ? " questão respondida" : " questões respondidas") : "Nenhuma questão respondida ainda") +
      '</small></div><div class="atanel" aria-label="Acerto no assunto"><svg viewBox="0 0 50 50" aria-hidden="true"><circle cx="25" cy="25" r="22" class="ab"/><circle cx="25" cy="25" r="22" class="af" stroke-dasharray="' +
      (c * f).toFixed(1) + " " + c.toFixed(1) + '" transform="rotate(-90 25 25)"/></svg><b>' + (r.pc === null ? "–" : r.pc + "%") + "</b></div>";
  }
  window.Assunto = { desenhar: desenhar };
})();
