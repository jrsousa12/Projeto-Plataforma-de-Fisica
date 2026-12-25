/* Painel do professor: códigos dos alunos (mesmo formato do editor: 8 letras e números, XXXX-XXXX). */
(function () {
  "use strict";
  var A = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
  function um() {
    var b = new Uint8Array(8),
      s = "";
    crypto.getRandomValues(b);
    for (var i = 0; i < 8; i++) {
      s += A.charAt(b[i] % A.length);
      if (i === 3) s += "-";
    }
    return s;
  }
  window.PainelCodigos = {
    /* n códigos novos (1 a 60), sem repetir entre si nem os já existentes */
    gerar: function (n, existentes) {
      n = Math.max(1, Math.min(60, +n || 1));
      var ja = {},
        L = [];
      (existentes || []).forEach(function (c) {
        ja[c] = 1;
      });
      while (L.length < n) {
        var c = um();
        if (!ja[c]) (ja[c] = 1), L.push(c);
      }
      return L;
    },
  };
})();
