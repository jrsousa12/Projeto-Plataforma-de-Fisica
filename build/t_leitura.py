"""Textos para ler (app-leitura.js): marca Lida e contagem guardadas no aparelho, Praticar este tema
(rodada curta só das áreas da leitura, sem mexer na seleção de áreas do aluno), linha no Desempenho,
assunto sem leituras sem nada disso, e sem a antiga biblioteca "Textos explicativos"."""
from playwright.sync_api import sync_playwright
from navegador import abrir, B

with sync_playwright() as p:
    b = abrir(p); errs = []
    pg = b.new_page(viewport={'width': 400, 'height': 820})
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(B + 'index.html?q=onda#debug'); pg.wait_for_timeout(600)
    rs = pg.locator('#ler > details.rs')
    assert rs.count() == 6 and pg.locator('#ler .lfim').count() == 6, 'seis leituras com Terminei de ler'
    assert pg.locator('#textopen').count() == 0 and pg.locator('#textos').count() == 0, 'biblioteca antiga saiu'
    pg.locator('#ler > summary').click(); pg.locator('#ler > details.rs >> nth=2 >> :scope > summary').click(); pg.wait_for_timeout(100)
    pg.locator('#ler > details.rs >> nth=2 >> .lfim').click(); pg.wait_for_timeout(100)
    assert '1 de 6' in pg.inner_text('#ler .lcont'), 'contagem'
    assert pg.locator('#ler > details.rs >> nth=2 >> .llida').count() == 1, 'marca Lida'
    pg.reload(); pg.wait_for_timeout(600)
    assert '1 de 6' in pg.inner_text('#ler .lcont'), 'lembra depois de recarregar'
    # Praticar este tema: leitura 3 = área vs
    pg.locator('#ler > summary').click(); pg.locator('#ler > details.rs >> nth=2 >> :scope > summary').click(); pg.wait_for_timeout(100)
    pg.locator('#ler > details.rs >> nth=2 >> .lpra').click(); pg.wait_for_timeout(400)
    assert pg.locator('#quiz').is_visible(), 'rodada começou'
    ts = pg.evaluate("__qz('order.map(function(k){return Q[k].t})')")
    assert 0 < len(ts) <= 5 and set(ts) == {'vs'}, ts
    assert pg.evaluate("__qz('isFull')") is False, 'treino curto não conta como rodada completa (selos e histórico)'
    pg.click('#back'); pg.wait_for_timeout(200); pg.click('#exleave'); pg.wait_for_timeout(400)
    assert pg.locator('#home').is_visible(), 'saiu da rodada para o assunto'
    assert pg.locator('#chips .chip2').count() == pg.locator('#chips .chip2.on').count(), 'seleção de áreas intacta'
    pg.click('#bnav [data-aba=desempenho]'); pg.wait_for_timeout(300)
    assert 'Textos lidos: 1 de 6' in pg.inner_text('#desbody'), 'linha no Desempenho'
    assert 'Termine uma rodada' in pg.inner_text('#desbody'), 'sem rodadas: aviso continua'
    # assunto sem leituras
    pg.goto(B + 'index.html?q=termo'); pg.wait_for_timeout(600)
    assert not pg.locator('#ler').is_visible()
    pg.click('#bnav [data-aba=desempenho]'); pg.wait_for_timeout(300)
    assert 'Textos lidos' not in pg.inner_text('#desbody')
    assert not errs, errs
    print('ok: leitura')
    b.close()
