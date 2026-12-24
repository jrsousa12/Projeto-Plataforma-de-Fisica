/* Quadro escuro com 3 anéis na tela inicial (dados reais deste aparelho):
   Meta (questões hoje ÷ meta, roxo), Acertos (% de hoje, dourado), Sequência (dias seguidos cumprindo a meta, volta de 7, verde-menta).
   Tocar abre a aba Desempenho. Meta.ui() chama Aneis.desenhar() quando a meta muda. */
(function () {
  var el = document.getElementById("aneis");
  if (!el) return;
  function dia(d) {
    return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  }
  function sequencia(met) {
    var d = new Date(),
      n = 0;
    if (met.indexOf(dia(d)) < 0) d.setDate(d.getDate() - 1);
    while (met.indexOf(dia(d)) >= 0) {
      n++;
      d.setDate(d.getDate() - 1);
    }
    return n;
  }
  function anel(nome, v, cor, grande, legenda) {
    var c = 2 * Math.PI * 42,
      f = Math.max(0, Math.min(1, v));
    return (
      '<button type="button" class="anel" data-anel="' + nome + '" data-v="' + Math.round(f * 1000) / 1000 + '"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="ab" cx="50" cy="50" r="42"/><circle class="af" cx="50" cy="50" r="42" style="stroke:var(--' + cor + ')" stroke-dasharray="' + (c * f).toFixed(1) + " " + c.toFixed(1) + '" transform="rotate(-90 50 50)"/></svg><b>' + grande + "</b><small>" + legenda + "</small></button>"
    );
  }
  function desenhar() {
    if (!window.Meta || !Meta.hoje) return;
    var h = Meta.hoje(),
      s = sequencia(h.met || []),
      pc = h.n ? Math.round((100 * h.ok) / h.n) : null;
    el.innerHTML =
      anel("meta", h.n / h.goal, "roxo", h.n + " de " + h.goal, h.n >= h.goal ? "meta cumprida" : "questões hoje") +
      anel("acertos", pc === null ? 0 : pc / 100, "ouro", pc === null ? "–" : pc + "%", "acertos hoje") +
      anel("seq", Math.min(7, s) / 7, "menta", s + (s === 1 ? " dia" : " dias"), "seguidos na meta");
    el.querySelectorAll(".anel").forEach(function (b) {
      b.onclick = function () {
        if (window.Abas) Abas.ir("desempenho");
      };
    });
  }
  window.Aneis = { desenhar: desenhar };
  desenhar();
})();
