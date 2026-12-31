"""Missão do dia (app-missao.js): escolha do tema, curva de dificuldade, revisão e o cartão na tela do assunto.
Rodar: cd build && python3 t_missao.py"""
import re, sys
from playwright.sync_api import sync_playwright
from navegador import abrir, B

ERR = []
def ck(c, m):
    if not c: ERR.append(m); print('FALHOU:', m)

# banco de teste: tema a com 10 questões (3 fáceis, 4 médias, 3 difíceis), tema b com 3 (b1 já errada)
BANCO = [{'id': 'a%d' % i, 't': 'a', 'n': n} for i, n in enumerate([1, 1, 1, 2, 2, 2, 2, 3, 3, 3])] + \
        [{'id': 'b0', 't': 'b', 'n': 1}, {'id': 'b1', 't': 'b', 'n': 2}, {'id': 'b2', 't': 'b', 'n': 2}]
PLANO = '''o => { var D = o.D; return Missao.planejar({ banco: o.banco, perfil: o.perfil, temas: o.temas,
  dominio: function (a) { return D[a]; }, peso: function (id) { return (o.pesos || {})[id] || 1; }, rand: Math.random }); }'''

with sync_playwright() as p:
    b = abrir(p); errs = []
    pg = b.new_page(viewport={'width': 400, 'height': 820})
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(B + 'index.html?q=edin'); pg.wait_for_timeout(700)
    def plano(perfil, D, temas=('a', 'b'), pesos=None):
        return pg.evaluate(PLANO, {'banco': BANCO, 'perfil': perfil, 'temas': list(temas), 'D': D, 'pesos': pesos})
    niv = lambda r: [BANCO[i]['n'] if BANCO[i]['t'] == 'a' else 'R' for i in r['lista']]
    com = {'n': 10, 'k': 'comeco', 'p': None}; bcom = {'n': 3, 'k': 'comeco', 'p': None}
    # 1) tema do dia = 1º não dominado; 8 questões; revisão da b1 (errada) na 3ª posição; curva 1 2 R 3 2 3 2 1
    r = plano({'b1': [2, 0, 1]}, {'a': com, 'b': bcom})
    ck(r['tema'] == 'a' and len(r['lista']) == 8 and r['rev'] == 1, 'tema a, 8 questões, 1 revisão: %r' % r)
    ck(niv(r) == [1, 2, 'R', 3, 2, 3, 2, 1], 'curva com revisão: %r' % niv(r))
    ck(BANCO[r['lista'][2]]['id'] == 'b1', 'revisão é a questão errada de outro tema')
    ck(len(set(r['lista'])) == 8, 'sem questão repetida')
    # 2) sem erros: as 8 do tema, curva completa
    r = plano({}, {'a': com, 'b': bcom})
    ck(r['rev'] == 0 and niv(r) == [1, 2, 2, 3, 2, 3, 2, 1], 'sem revisão, curva completa: %r' % niv(r))
    # 3) Aprendendo: só fácil e média
    r = plano({}, {'a': {'n': 10, 'k': 'aprendendo', 'p': 40}, 'b': bcom})
    ck(3 not in niv(r), 'Aprendendo não tem difícil: %r' % niv(r))
    # 4) Dominado em todos: vai para o de menor acerto, curva um degrau acima
    r = plano({}, {'a': {'n': 10, 'k': 'dominado', 'p': 95}, 'b': {'n': 3, 'k': 'dominado', 'p': 85}})
    ck(r['tema'] == 'b', 'todos dominados: menor acerto (b)')
    r = plano({}, {'a': {'n': 10, 'k': 'dominado', 'p': 85}, 'b': {'n': 3, 'k': 'dominado', 'p': 95}})
    ck(niv(r)[0] == 2 and niv(r).count(3) >= 3, 'Dominado começa um degrau acima: %r' % niv(r))
    # 5) a já dominado, b não: tema b
    r = plano({}, {'a': {'n': 10, 'k': 'dominado', 'p': 90}, 'b': bcom})
    ck(r['tema'] == 'b' and len(r['lista']) == 3, 'pula o tema dominado e usa o que há: %r' % r)
    # 6) nunca vista antes da já acertada (mesmo nível)
    perf = {'a0': [3, 3, 1], 'a1': [3, 3, 1]}
    r = plano(perf, {'a': com, 'b': bcom})
    ck(BANCO[r['lista'][0]]['id'] == 'a2', 'nunca vista vem primeiro: %r' % BANCO[r['lista'][0]]['id'])
    # 7) revisão por peso: a de maior peso entra primeiro; no máximo 2
    D2 = {'a': {'n': 3, 'k': 'comeco', 'p': None}, 'b': {'n': 10, 'k': 'comeco', 'p': None}}
    r = plano({'a0': [2, 1, 1], 'a1': [2, 0, 1], 'a2': [2, 1, 1]}, D2, temas=('b', 'a'), pesos={'a1': 3, 'a2': 2, 'a0': 1})
    ck(r['rev'] == 2 and [BANCO[i]['id'] for i in r['lista'] if BANCO[i]['t'] == 'a'] == ['a1', 'a2'], 'revisão pelo peso, até 2: %r' % r)
    # 8) nenhum tema com questões: sem missão
    ck(plano({}, {'a': {'n': 0}, 'b': {'n': 0}}) is None, 'sem questões, sem missão')

    # cartão na tela do assunto (Eletrodinâmica, aluno novo)
    pg.evaluate('localStorage.removeItem("eletriz:perfil"); localStorage.removeItem(QUIZZES.edin.prefix + "missao"); Missao.redesenhar()')
    c = pg.locator('#missao')
    ck(c.is_visible() and 'Missão de hoje' in c.inner_text() and re.search(r'Corrente elétrica · (Lição \+ )?\d+ questões', c.inner_text()), 'cartão: %r' % c.inner_text())
    pg.evaluate('localStorage.removeItem(QUIZZES.edin.prefix + "licoes"); Missao.redesenhar()')
    tema = pg.evaluate('Missao.temaHoje()')
    ck(re.search(r'Lição \+ \d+ questões', c.inner_text()), 'tema novo: lição + questões: %r' % c.inner_text())
    pg.locator('#misir').click(); pg.wait_for_timeout(400)
    ck(pg.locator('#licao').is_visible() and not pg.locator('#quiz').is_visible(), 'tema novo: Começar missão abre a lição')
    pg.click('#licfechar'); pg.wait_for_timeout(300)
    ck(not pg.locator('#licao').is_visible() and not pg.locator('#quiz').is_visible() and 'Lição +' in c.inner_text(),
       'fechar a lição no meio não começa a missão')
    ck(pg.evaluate('document.activeElement.id') == 'misir', 'fechar a lição da missão devolve o foco ao Começar missão: %r' % pg.evaluate('document.activeElement.id'))
    # "Concluir lição": o cartão se atualiza e o foco volta ao botão
    def ate_o_fim():
        for _ in range(60):
            if pg.locator('#licconcluir').count(): return
            px = pg.locator('#licprox')
            if px.count() and px.is_enabled(): px.click()
            else: pg.locator('.lic-alt:not([disabled])').first.click()
            pg.wait_for_timeout(60)
    pg.locator('#misir').click(); pg.wait_for_timeout(300); ate_o_fim()
    pg.click('#licconcluir'); pg.wait_for_timeout(500)
    ck('Lição +' not in c.inner_text(), 'depois de Concluir lição o cartão atualiza: %r' % c.inner_text())
    ck(pg.evaluate('document.activeElement.id') == 'misir', 'Concluir lição: foco no Começar missão: %r' % pg.evaluate('document.activeElement.id'))
    pg.evaluate('localStorage.removeItem(QUIZZES.edin.prefix + "licoes"); Missao.redesenhar()')
    pg.locator('#misir').click(); pg.wait_for_timeout(300)
    for _ in range(60):
        if pg.locator('#licquestoes').count(): break
        px = pg.locator('#licprox')
        if px.count() and px.is_enabled(): px.click()
        else: pg.locator('.lic-alt:not([disabled])').first.click()
        pg.wait_for_timeout(60)
    ck(pg.locator('#licquestoes').count() == 1 and 'Começar as questões' in pg.inner_text('#licquestoes'), 'fim da lição: Começar as questões')
    pg.click('#licquestoes'); pg.wait_for_timeout(500)
    ck(pg.locator('#quiz').is_visible() and not pg.locator('#licao').is_visible(), 'Começar as questões abre a rodada da missão')
    ck(tema in (pg.evaluate('JSON.parse(localStorage.getItem(QUIZZES.edin.prefix + "licoes"))') or []), 'lição do tema marcada como feita')
    # o destino do foco da missão não "vaza" para a próxima lição aberta pelo Temas
    pg.evaluate('history.back()'); pg.wait_for_timeout(500)  # sai da rodada sem recarregar a página
    if pg.locator('#exleave').is_visible(): pg.click('#exleave'); pg.wait_for_timeout(500)
    ck(pg.locator('#home').is_visible(), 'voltou para a tela do assunto')
    pg.click('#licopen'); pg.wait_for_timeout(200); pg.click('#licfechar'); pg.wait_for_timeout(400)
    ck(pg.evaluate('document.activeElement.id') == 'licopen', 'Temas: o foco volta ao botão Temas: %r' % pg.evaluate('document.activeElement.id'))
    # fim da rodada: só a da missão marca feita
    pg.evaluate('''() => { var el = document.getElementById("missao");
      Missao.montar(el, "edin", QUIZZES.edin.prefix, function (l) { window.__L = l; }, QUIZZES.edin.areas); }''')
    ck('Lição +' not in c.inner_text() and re.search(r'· \d+ questões', c.inner_text()), 'lição feita: só as questões: %r' % c.inner_text())
    pg.evaluate('document.getElementById("misir").click()')
    ck(pg.evaluate('Array.isArray(window.__L)'), 'lição feita: direto às questões')
    pg.evaluate('Missao.terminou([1, 2, 3])')
    ck('Missão de hoje' in c.inner_text() and 'feita' not in c.inner_text(), 'outra rodada não marca a missão')
    pg.evaluate('Missao.terminou(window.__L)')
    ck('Missão de hoje feita' in c.inner_text() and 'Fazer outra' in c.inner_text(), 'fim da missão marca feita: %r' % c.inner_text())
    ck(pg.evaluate('JSON.parse(localStorage.getItem(QUIZZES.edin.prefix + "missao")).feita') is True, 'feita fica guardada')
    pg.evaluate('localStorage.setItem(QUIZZES.edin.prefix + "missao", JSON.stringify({dia: "2000-1-1", feita: true})); Missao.redesenhar()')
    ck('feita' not in c.inner_text(), 'outro dia, missão nova')
    # tema do dia sem lição: direto às questões
    pg.evaluate('window.__L = null; window.__bk = LICOES.edin; LICOES.edin = []; localStorage.removeItem(QUIZZES.edin.prefix + "licoes"); Missao.redesenhar()')
    ck('Lição +' not in c.inner_text(), 'tema sem lição: cartão só com questões: %r' % c.inner_text())
    pg.evaluate('document.getElementById("misir").click(); LICOES.edin = window.__bk')
    ck(pg.evaluate('Array.isArray(window.__L)') and not pg.locator('#licao').is_visible(), 'tema sem lição: direto às questões')
    ck(not errs, 'sem erro na página: %s' % errs[:2])
    b.close()

print('OK' if not ERR else 'FALHAS: %d' % len(ERR)); sys.exit(1 if ERR else 0)
