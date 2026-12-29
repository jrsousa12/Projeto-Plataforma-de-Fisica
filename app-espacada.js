/* Revisão espaçada: fila eletriz:revisao = {id: [etapa, próxima "AAAA-MM-DD"]}, etapas 1 → 3 → 7 → 21 dias.
   Errou: entra (ou volta) com 1 dia. Acertou no dia marcado ou depois: avança; acertou na de 21: sai da fila.
   Acerto antes do dia não muda nada. Perfil.registrar (perfil.js) chama Espacada.registrar a cada resposta.
   Quem já usava o app: o caderno de erros (<prefixo>book) entra vencido hoje, uma vez por assunto (<prefixo>revsem). */
(function () {
  "use strict";
  var K = "eletriz:revisao", ETAPAS = [1, 3, 7, 21];
  function dois(n) { return (n < 10 ? "0" : "") + n; }
  function texto(d) { return d.getFullYear() + "-" + dois(d.getMonth() + 1) + "-" + dois(d.getDate()); }
  function hoje() { return texto(new Date()); }
  function somar(dia, n) { var p = dia.split("-"), d = new Date(+p[0], +p[1] - 1, +p[2]); d.setDate(d.getDate() + n); return texto(d); }
  function ler() { try { var v = JSON.parse(localStorage.getItem(K)); return v && typeof v === "object" ? v : {}; } catch (e) { return {}; } }
  function gravar(f) { try { localStorage.setItem(K, JSON.stringify(f)); } catch (e) {} }

  /* conta pura: muda a fila f conforme a resposta; devolve f */
  function resposta(f, id, ok, dia) {
    var e = f[id];
    if (!ok) { f[id] = [1, somar(dia, 1)]; return f; }
    if (!e || e[1] > dia) return f;
    var i = ETAPAS.indexOf(e[0]);
    if (i < 0 || i === ETAPAS.length - 1) delete f[id];
    else f[id] = [ETAPAS[i + 1], somar(dia, ETAPAS[i + 1])];
    return f;
  }
  /* ids (da lista dada) já no dia de voltar: os mais atrasados primeiro; empate, a etapa maior */
  function vencidas(f, ids, dia) {
    return ids.filter(function (id) { return f[id] && f[id][1] <= dia; }).sort(function (a, b) {
      return f[a][1] < f[b][1] ? -1 : f[a][1] > f[b][1] ? 1 : f[b][0] - f[a][0];
    });
  }
  function registrar(id, ok) { if (id) gravar(resposta(ler(), id, ok, hoje())); }
  function semear(prefixo) {
    try {
      if (localStorage.getItem(prefixo + "revsem")) return;
      var b = JSON.parse(localStorage.getItem(prefixo + "book")) || {}, f = ler(), d = hoje();
      Object.keys(b).forEach(function (id) { if (!f[id]) f[id] = [1, d]; });
      gravar(f); localStorage.setItem(prefixo + "revsem", "1");
    } catch (e) {}
  }
  /* índices do banco do assunto já vencidos hoje (no máximo n) */
  function doAssunto(banco, n) {
    var f = ler(), pos = {};
    banco.forEach(function (q, i) { if (!q.g) pos[q.id] = i; });
    return vencidas(f, Object.keys(pos), hoje()).slice(0, n || 1e9).map(function (id) { return pos[id]; });
  }
  window.Espacada = { ETAPAS: ETAPAS, resposta: resposta, vencidas: vencidas, registrar: registrar, semear: semear,
    doAssunto: doAssunto, ler: ler, hoje: hoje, somar: somar };
})();
