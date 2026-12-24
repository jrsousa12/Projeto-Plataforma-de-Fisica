/* Selos de conquista por assunto: contagem de rodadas perfeitas (100%), níveis e montagem do desenho.
   Guardado em eletriz:selos = {<quiz>: {n, d: {<nível>: data}}, _retro: já mostrou o painel retroativo}.
   Na primeira leitura sem a chave, conta as rodadas 100% do histórico (<prefixo>hist, s >= n). Peças: selos.js. */
(function () {
  var K = "eletriz:selos",
    NIVEIS = [
      { n: 1, nome: "Bronze" },
      { n: 10, nome: "Prata" },
      { n: 25, nome: "Ouro" },
      { n: 50, nome: "Cristal" },
      { n: 100, nome: "Lendário" },
    ];
  function lista() {
    return window.QuizLista ? QuizLista.lista : [];
  }
  function ler(k) {
    try {
      return JSON.parse(localStorage.getItem(k));
    } catch (e) {
      return null;
    }
  }
  function gravar(e) {
    try {
      localStorage.setItem(K, JSON.stringify(e));
    } catch (x) {}
  }
  function dia(t) {
    var d = new Date(t);
    return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  }
  /* rodadas perfeitas já guardadas no histórico (recompensa retroativa) */
  function retroativo() {
    var e = { _retro: true };
    lista().forEach(function (q) {
      var h = ler(q.prefixo + "hist"),
        p = (Array.isArray(h) ? h : [])
          .filter(function (r) {
            return r && r.n > 0 && +r.s >= r.n;
          })
          .sort(function (a, b) {
            return (+a.d || 0) - (+b.d || 0);
          }),
        d = {};
      NIVEIS.forEach(function (v, k) {
        if (p.length >= v.n) {
          d[k + 1] = dia(+p[v.n - 1].d || Date.now());
          e._retro = false;
        }
      });
      e[q.id] = { n: p.length, d: d };
    });
    return e;
  }
  function estado() {
    var e = ler(K);
    if (!e || typeof e !== "object") {
      e = retroativo();
      gravar(e);
    }
    lista().forEach(function (q) {
      if (!e[q.id] || typeof e[q.id] !== "object") e[q.id] = { n: 0, d: {} };
      if (!e[q.id].d) e[q.id].d = {};
    });
    return e;
  }
  /* fim de rodada: soma a perfeita e devolve os níveis ganhos agora (ex.: [2]) */
  function registrar(quiz, perfeita) {
    if (!perfeita || !quiz) return [];
    var e = estado(),
      s = e[quiz] || (e[quiz] = { n: 0, d: {} }),
      novos = [];
    s.n = (+s.n || 0) + 1;
    NIVEIS.forEach(function (v, k) {
      if (s.n >= v.n && !s.d[k + 1]) {
        s.d[k + 1] = dia(Date.now());
        novos.push(k + 1);
      }
    });
    gravar(e);
    return novos;
  }
  /* cada desenho ganha ids próprios: um selo escondido (display:none) com os mesmos ids apagaria as cores do visível */
  var conta = 0;
  function unico(s) {
    var u = "u" + ++conta;
    return s.replace(/(id="|url\(#|href="#)(m\d-|c[a-z]+-)/g, "$1" + u + "$2");
  }
  /* desenho: centro do assunto por baixo, moldura do nível por cima e camadas de movimento (CSS) */
  function svg(quiz, nivel, apagado) {
    var S = window.SELOS;
    if (!S || !S.moldura[nivel - 1]) return "";
    var c = S.centro[quiz] || "",
      cam = "";
    if (nivel >= 5) cam += '<span class="raios"></span>';
    if (nivel >= 4) cam += '<span class="aura"></span>';
    var est = nivel >= 5 ? '<span class="estrelas"><i></i><i></i><i></i><i></i><i></i></span>' : "",
      bri = nivel >= 3 ? '<span class="brilho"></span>' : "";
    return (
      '<span class="selo nv' + nivel + (apagado ? " apagado" : "") + '" aria-hidden="true">' + (apagado ? "" : cam) +
      '<svg viewBox="0 0 400 400" focusable="false">' + unico(c + S.moldura[nivel - 1]) + "</svg>" + (apagado ? "" : bri + est) + "</span>"
    );
  }
  /* nuvem: junta os selos daqui e de lá; fica o maior número de perfeitas por assunto e a data mais antiga de cada nível */
  function juntar(A, B) {
    var r = {};
    [A || {}, B || {}].forEach(function (S) {
      Object.keys(S).forEach(function (q) {
        var x = S[q];
        if (!/^[a-z]{1,12}$/.test(q) || !x || typeof x !== "object") return;
        var e = r[q] || (r[q] = { n: 0, d: {} });
        e.n = Math.max(e.n, Math.min(99999, Math.max(0, Math.round(+x.n) || 0)));
        Object.keys(x.d || {}).forEach(function (k) {
          var v = x.d[k];
          if (/^[1-5]$/.test(k) && /^\d{4}-\d\d-\d\d$/.test(v) && (!e.d[k] || v < e.d[k])) e.d[k] = v;
        });
      });
    });
    return r;
  }
  window.Selos = { NIVEIS: NIVEIS, estado: estado, registrar: registrar, svg: svg, gravar: gravar, juntar: juntar };
})();
