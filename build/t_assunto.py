"""Tela do assunto reorganizada (app-assunto.js + index.html #home): topo na cor do assunto com ícone e % de acerto,
"Como você quer jogar?" com 3 modos, "Ajustar rodada" fechado (áreas, níveis, reforço), "Para estudar"
(resumo, lista); caderno/cartões/desempenho saem da tela (ficam nas abas) e uma rodada de estudo roda inteira."""
import json
from playwright.sync_api import sync_playwright
from navegador import abrir, B

with sync_playwright() as p:
    b = abrir(p); errs = []
    ctx = b.new_context(viewport={'width': 400, 'height': 820}); pg = ctx.new_page()
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    vis = lambda s: pg.locator(s).first.is_visible()
    pg.goto(B + 'index.html'); pg.evaluate("localStorage.setItem('eletriz:perfil',JSON.stringify({m001:[2,1],m002:[2,2]}))")
    pg.goto(B + 'index.html?q=mec'); pg.wait_for_timeout(600)
    assert vis('#atopo') and pg.locator('#atopo svg.ic').count() >= 1, 'topo do assunto com ícone'
    assert '75%' in pg.inner_text('#atopo') and 'Mecânica' in pg.inner_text('#atopo'), pg.inner_text('#atopo')
    fundo = pg.evaluate("getComputedStyle(document.getElementById('atopo')).backgroundImage + getComputedStyle(document.getElementById('atopo')).backgroundColor")
    assert fundo and fundo != 'none' + 'rgba(0, 0, 0, 0)', fundo
    assert pg.title().startswith('Física: '), ('título da aba no assunto', pg.title())
    assert 'Como você quer jogar?' in pg.inner_text('#home')
    assert all(vis(s) for s in ('#go', '#go2', '#mopen')), 'três modos visíveis'
    assert pg.locator('#ajuste').count() and not pg.evaluate("document.getElementById('ajuste').open"), 'Ajustar rodada fechado'
    assert not vis('#chips'), 'áreas escondidas até abrir'
    pg.click('#ajuste summary'); pg.wait_for_timeout(150)
    assert vis('#chips') and pg.locator('#chips .chip2, #chips button').count() > 0 and vis('#lvs') and vis('#reinf')
    assert 'Para estudar' in pg.inner_text('#home') and vis('#formopen') and vis('#sopen')
    for s in ('#bopen', '#fopen', '#hopen'):
        assert pg.locator(s).count() == 1 and not vis(s), s + ' deveria sair da tela'
    # ordem: topo, modos, ajuste, para estudar
    y = lambda s: pg.evaluate(f"document.querySelector('{s}').getBoundingClientRect().top")
    assert y('#atopo') < y('#go') < y('#ajuste') < y('#sopen'), 'ordem da tela do assunto'
    # rodada de estudo inteira
    pg.click('#go'); pg.wait_for_timeout(300)
    for _ in range(10):
        if pg.locator('#num').count() and pg.locator('#num').is_visible(): pg.fill('#num', '1'); pg.click('#nsend')
        else: pg.locator('#opts .opt').nth(0).click()
        pg.wait_for_timeout(120); pg.click('#next'); pg.wait_for_timeout(150)
    assert vis('#end'), 'a rodada terminou'
    print('erros', errs); assert not errs; b.close()
