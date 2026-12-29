"""Revisão espaçada (app-espacada.js): etapas 1 → 3 → 7 → 21 dias, vencidas, caderno de erros
e a "Revisão de hoje" + revisões vencidas na missão (app-missao.js).
Rodar: cd build && python3 t_espacada.py"""
import sys
from playwright.sync_api import sync_playwright
from navegador import abrir, B

ERR = []
def ck(c, m):
    if not c: ERR.append(m); print('FALHOU:', m)

with sync_playwright() as p:
    b = abrir(p); errs = []
    pg = b.new_page(viewport={'width': 400, 'height': 820})
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(B + 'index.html?q=edin'); pg.wait_for_timeout(700)
    R = lambda f, ok, dia: pg.evaluate('a => Espacada.resposta(a[0], "x", a[1], a[2])', [f, ok, dia])
    # datas
    ck(pg.evaluate('Espacada.somar("2026-12-30", 3)') == '2027-01-02', 'soma dias na virada do ano')
    ck(pg.evaluate('Espacada.somar("2027-02-27", 1)') == '2027-02-28', 'soma dias em fevereiro')
    # etapas
    f = R({}, False, '2027-01-10')
    ck(f == {'x': [1, '2027-01-11']}, 'errou: volta em 1 dia: %r' % f)
    ck(R(dict(f), True, '2027-01-10') == f, 'acerto antes do dia não muda nada')
    f = R(f, True, '2027-01-11'); ck(f == {'x': [3, '2027-01-14']}, 'acertou no dia: 3 dias: %r' % f)
    f = R(f, True, '2027-01-15'); ck(f == {'x': [7, '2027-01-22']}, 'acertou atrasado: 7 dias contados de hoje: %r' % f)
    f = R(f, True, '2027-01-22'); ck(f == {'x': [21, '2027-02-12']}, '21 dias: %r' % f)
    g = R(dict(f), False, '2027-01-30'); ck(g == {'x': [1, '2027-01-31']}, 'errou no meio: recomeça em 1 dia')
    f = R(f, True, '2027-02-12'); ck(f == {}, 'acertou na de 21: sai da fila')
    ck(R({}, True, '2027-01-10') == {}, 'acerto fora da fila não entra')
    # vencidas: mais atrasada primeiro; empate, etapa maior
    v = pg.evaluate('''Espacada.vencidas({a: [1, "2027-01-05"], b: [7, "2027-01-03"], c: [3, "2027-01-05"], d: [1, "2027-01-09"]},
                       ["a", "b", "c", "d", "e"], "2027-01-05")''')
    ck(v == ['b', 'c', 'a'], 'vencidas em ordem: %r' % v)

    # caderno de erros entra vencido hoje (uma vez) e aparece em "Revisão de hoje"
    ids = pg.evaluate('BANKS.edin.filter(q => !q.g).map(q => q.id)')
    pre = pg.evaluate('QUIZZES.edin.prefix')
    pg.evaluate('''a => { localStorage.removeItem("eletriz:revisao"); localStorage.removeItem("eletriz:perfil");
      localStorage.removeItem(a.pre + "revsem"); localStorage.removeItem(a.pre + "missao");
      var b = {}; b[a.i[0]] = 1; b[a.i[1]] = 1; b[a.i[2]] = 1; localStorage.setItem(a.pre + "book", JSON.stringify(b)); }''', {'pre': pre, 'i': ids})
    pg.reload(); pg.wait_for_timeout(700)
    fila = pg.evaluate('Espacada.ler()')
    ck(len(fila) == 3 and all(fila[i][0] == 1 for i in ids[:3]), 'caderno entrou na fila: %r' % fila)
    c = pg.locator('#missao')
    ck('Revisão de hoje: 3 questões' in c.inner_text(), 'cartão mostra a revisão de hoje: %r' % c.inner_text())
    pg.evaluate('a => { localStorage.setItem(a.pre + "book", JSON.stringify({})); }', {'pre': pre})
    pg.evaluate('Espacada.semear(QUIZZES.edin.prefix)')
    ck(len(pg.evaluate('Espacada.ler()')) == 3, 'semear só uma vez')
    # a missão usa as vencidas de outros temas como revisão
    plano = pg.evaluate('''() => { var B = BANKS.edin, f = Espacada.ler();
      var venc = Object.keys(f); var P = Missao.planejar({ banco: B, perfil: {}, temas: Object.keys(QUIZZES.edin.areas),
        dominio: function (a) { return Tema.dominio("edin", a); }, peso: function () { return 1; }, vencidas: venc });
      return { tema: P.tema, rev: P.lista.filter(function (i) { return B[i].t !== P.tema; }).map(function (i) { return B[i].id; }), venc: venc }; }''')
    fora = [i for i in plano['venc'] if pg.evaluate('id => BANKS.edin.filter(q => q.id === id)[0].t', i) != plano['tema']]
    ck(plano['rev'] == fora[:2], 'missão revisa as vencidas de outros temas: %r' % plano)
    # Revisar abre a rodada com as vencidas; acertar todas tira da lista de hoje
    pg.locator('#revir').click(); pg.wait_for_timeout(300)
    ck(pg.locator('#quiz').is_visible(), 'Revisar abre a rodada')
    pg.evaluate('a => a.forEach(function (id) { Perfil.registrar(id, true, 0); })', ids[:3])
    fila = pg.evaluate('Espacada.ler()')
    ck(all(fila[i][0] == 3 for i in ids[:3]), 'acertou: passou para 3 dias: %r' % fila)
    pg.evaluate('Missao.redesenhar()')
    ck('Revisão de hoje' not in c.inner_text(), 'sem vencidas, a linha some')
    # erro registrado entra na fila
    pg.evaluate('id => Perfil.registrar(id, false, 1)', ids[5])
    ck(pg.evaluate('id => Espacada.ler()[id][0]', ids[5]) == 1, 'erro numa resposta entra na fila')
    ck(not errs, 'sem erro na página: %s' % errs[:2])
    b.close()

print('OK' if not ERR else 'FALHAS: %d' % len(ERR)); sys.exit(1 if ERR else 0)
