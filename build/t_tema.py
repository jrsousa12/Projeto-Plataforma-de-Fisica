"""Página do tema (app-tema.js): níveis de domínio, lista de temas, Aprender, Lembrar e Treinar.
Rodar: cd build && python3 t_tema.py"""
import sys
from playwright.sync_api import sync_playwright
from navegador import abrir, B

ERR = []
def ck(c, m):
    if not c: ERR.append(m); print('FALHOU:', m)

with sync_playwright() as p:
    b = abrir(p); errs = []
    def novo(url, perfil=None, sem_licao=None):
        pg = b.new_page(viewport={'width': 400, 'height': 820})
        pg.on('pageerror', lambda e: errs.append(str(e)))
        if sem_licao:  # todo assunto já tem lições: simula um assunto sem elas (arquivo vazio)
            pg.route('**/licao-%s.js' % sem_licao, lambda r: r.fulfill(body='/* sem lições (teste) */', content_type='text/javascript'))
        pg.goto(B + url); pg.wait_for_timeout(600)
        if perfil is not None:
            pg.evaluate('P => { localStorage.setItem("eletriz:perfil", JSON.stringify(P)); Tema.redesenhar(); }', perfil)
        return pg
    # níveis (conta pura)
    pg = novo('index.html?q=edin')
    N = lambda r, a: pg.evaluate('a => Tema.nivel(a[0], a[1]).t', [r, a])
    ck(N(0, 0) == 'Começando' and N(4, 4) == 'Começando', 'menos de 5 respostas = Começando')
    ck(N(10, 5) == 'Aprendendo' and N(10, 6) == 'Quase lá' and N(10, 8) == 'Dominado', 'limites 60% e 80%')
    # domínio calculado das respostas guardadas: 10 respostas no tema cr, 8 certas
    ids = pg.evaluate('BANKS.edin.filter(q => q.t === "cr").map(q => q.id)')
    ck(len(ids) >= 2, 'edin tem questões de cr')
    perfil = {ids[0]: [6, 5, 1], ids[1]: [4, 3, 1]}
    pg.close(); pg = novo('index.html?q=edin', perfil)
    bt = pg.locator('#licopen')
    ck(bt.is_visible() and 'Temas' in bt.inner_text() and '1 de 10 dominados' in bt.inner_text(), 'botão Temas: %r' % bt.inner_text())
    bt.click(); pg.wait_for_timeout(120)
    ck(pg.locator('#licao .tema-item').count() == 10, 'lista com os 10 temas')
    ck('Dominado' in pg.locator('#licao .tema-item[data-a="cr"]').inner_text(), 'cr aparece Dominado')
    ck('Começando' in pg.locator('#licao .tema-item[data-a="ge"]').inner_text(), 'ge aparece Começando')
    pg.locator('#licao .tema-item[data-a="cr"]').click(); pg.wait_for_timeout(100)
    dom = pg.locator('#licao .tema-dom').inner_text()
    ck('Dominado' in dom and '80% de acerto em 10 respostas' in dom, 'página mostra o domínio: %r' % dom)
    ck(not pg.locator('#temaaprender').is_disabled() and not pg.locator('#temalembrar').is_disabled(), 'Aprender e Lembrar ligados')
    # Lembrar: ficha com o resumo e volta ao tema
    pg.locator('#temalembrar').click(); pg.wait_for_timeout(100)
    ck(pg.locator('#licao .tema-ficha li').count() >= 3, 'Lembrar mostra o resumo')
    pg.locator('#licvolta').click(); pg.wait_for_timeout(80)
    ck(pg.locator('#temaaprender').is_visible(), 'Voltar da ficha leva ao tema')
    # Aprender abre a lição; Voltar da lição leva ao tema
    pg.locator('#temaaprender').click(); pg.wait_for_timeout(100)
    ck(pg.locator('#licao .lic-barra').count() == 1, 'Aprender abre a lição')
    pg.locator('#licvolta').click(); pg.wait_for_timeout(80)
    ck(pg.locator('#temaaprender').is_visible(), 'Voltar da lição leva ao tema')
    # Treinar abre a rodada de 5 questões
    pg.locator('#tematreinar').click(); pg.wait_for_timeout(400)
    ck(not pg.locator('#licao').is_visible() and pg.locator('#quiz').is_visible(), 'Treinar abre a rodada')
    pg.close()
    # Começando com algumas respostas: diz quantas faltam
    pg = novo('index.html?q=edin', {ids[0]: [2, 1, 1]})
    pg.locator('#licopen').click(); pg.locator('#licao .tema-item[data-a="cr"]').click(); pg.wait_for_timeout(100)
    ck('respondeu 2 de 5' in pg.locator('#licao .tema-dom').inner_text(), 'Começando diz quantas respondeu')
    pg.close()
    # assunto sem lições: Temas aparece; Aprender apagado; Lembrar só com as fórmulas (app-formulas.js); Treinar ligado
    pg = novo('index.html?q=onda', sem_licao='onda')
    ck(pg.locator('#licopen').is_visible(), 'onda: botão Temas aparece')
    pg.locator('#licopen').click(); pg.locator('#licao .tema-item').first.click(); pg.wait_for_timeout(100)
    ck(pg.locator('#temaaprender').is_disabled() and not pg.locator('#temalembrar').is_disabled(), 'onda: Aprender apagado, Lembrar ligado pelas fórmulas')
    ck(not pg.locator('#tematreinar').is_disabled(), 'onda: Treinar ligado')
    pg.keyboard.press('Escape'); pg.wait_for_timeout(200)
    ck(not pg.locator('#licao').is_visible() and pg.evaluate('document.activeElement && document.activeElement.id') == 'licopen', 'Esc fecha e devolve o foco')
    ck(not errs, 'sem erro na página: %s' % errs[:2])
    b.close()

print('OK' if not ERR else 'FALHAS: %d' % len(ERR)); sys.exit(1 if ERR else 0)
