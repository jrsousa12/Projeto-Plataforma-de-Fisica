"""Busca "O que você quer rever?" (app-busca.js): procura em temas, lições, fórmulas e textos para ler;
sem acento; cada resultado abre o lugar certo. Rodar: cd build && python3 t_busca.py"""
import sys
from playwright.sync_api import sync_playwright
from navegador import abrir, B

ERR = []
def ck(c, m):
    if not c: ERR.append(m); print('FALHOU:', m)

with sync_playwright() as p:
    b = abrir(p); errs = []
    def novo(url):
        pg = b.new_page(viewport={'width': 400, 'height': 820})
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(B + url); pg.wait_for_timeout(700); return pg
    def buscar(pg, t):
        pg.locator('#buscatxt').fill(t); pg.wait_for_timeout(80)
        return [x.strip() for x in pg.locator('#buscares .busca-item > span').all_inner_texts()]

    pg = novo('index.html?q=edin')
    bt = pg.locator('#buscaopen')
    ck(bt.is_visible(), 'edin: botão "O que você quer rever?" aparece')
    bt.click(); pg.wait_for_timeout(120)
    ck(pg.evaluate('document.activeElement.id') == 'buscatxt', 'foco vai para a caixa de busca')
    ck('2 letras' in pg.locator('#buscares').inner_text(), 'caixa vazia mostra a dica')
    r = buscar(pg, 'corrente')
    tipos = {x.split()[0].upper() for x in r}
    ck({'TEMA', 'LIÇÃO', 'FÓRMULA'} <= tipos, 'corrente acha tema, lição e fórmula: %s' % r)
    ck(r and r[0].upper().startswith('TEMA'), 'tema com o nome buscado vem primeiro: %s' % r[:2])
    ck(len(r) <= 12, 'no máximo 12 resultados')
    r = buscar(pg, 'POTENCIA')
    ck(any('Potência elétrica' in x for x in r), 'sem acento e em maiúscula acha "Potência elétrica": %s' % r)
    sm = pg.locator('#buscares').inner_text()
    ck('<sup>' not in sm and 'i²' in sm, 'trecho mostra o expoente (i²), sem etiqueta crua')
    r = buscar(pg, 'chuveiro ohm')
    ck(r and all(x.upper().startswith('LIÇÃO') for x in r), 'duas palavras: só lições com as duas: %s' % r)
    ck(not buscar(pg, 'xyzw') and 'Nada encontrado' in pg.locator('#buscares').inner_text(), 'busca sem resultado avisa')
    # lição abre e o Voltar devolve a busca com a palavra
    buscar(pg, 'corrente')
    pg.locator('#buscares .busca-item', has_text='Lição').first.click(); pg.wait_for_timeout(100)
    ck(pg.locator('#licao .lic-barra').is_visible(), 'resultado de lição abre a lição')
    pg.locator('#licvolta').click(); pg.wait_for_timeout(100)
    ck(pg.locator('#buscatxt').input_value() == 'corrente' and pg.locator('#buscares .busca-item').count() > 0, 'Voltar da lição devolve a busca com a palavra')
    # fórmula abre o Lembrar do tema; tema abre a página do tema
    pg.locator('#buscares .busca-item', has_text='Fórmula').first.click(); pg.wait_for_timeout(100)
    ck('Lembrar' in pg.locator('#licao .lic-topo b').inner_text() and pg.locator('#licao .fo-card').count() >= 1, 'resultado de fórmula abre o Lembrar do tema')
    pg.keyboard.press('Escape'); pg.wait_for_timeout(250)
    bt.click(); pg.wait_for_timeout(100); buscar(pg, 'efeito joule')
    pg.locator('#buscares .busca-item', has_text='Tema').first.click(); pg.wait_for_timeout(100)
    ck(pg.locator('#temaaprender').is_visible() and 'Efeito Joule' in pg.locator('#licao .lic-topo b').inner_text(), 'resultado de tema abre a página do tema')
    pg.keyboard.press('Escape'); pg.wait_for_timeout(250)
    bt.click(); pg.wait_for_timeout(100); pg.keyboard.press('Escape'); pg.wait_for_timeout(250)
    ck(not pg.locator('#licao').is_visible() and pg.evaluate('document.activeElement.id') == 'buscaopen', 'Esc fecha e o foco volta ao botão')
    pg.close()

    # assunto com textos para ler: o texto abre no #ler
    pg = novo('index.html?q=onda')
    pg.locator('#buscaopen').click(); pg.wait_for_timeout(100)
    r = buscar(pg, 'jogou uma pedra')
    ck(any(x.upper().startswith('TEXTO') for x in r), 'acha o texto para ler: %s' % r)
    pg.locator('#buscares .busca-item', has_text='Texto').first.click(); pg.wait_for_timeout(200)
    ck(not pg.locator('#licao').is_visible(), 'painel fecha ao abrir o texto')
    ck(pg.evaluate("document.getElementById('ler').open && document.querySelector('#ler > details.rs[open]') !== null"), 'texto abre no "Textos para ler"')
    ck(pg.evaluate("document.activeElement && document.activeElement.tagName") == 'SUMMARY', 'foco vai para o título do texto')
    ck(not errs, 'sem erro na página: %s' % errs[:2])
    b.close()

print('OK' if not ERR else 'FALHAS: %d' % len(ERR)); sys.exit(1 if ERR else 0)
