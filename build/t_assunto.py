"""Tela do assunto reorganizada (app-assunto.js + index.html #home): topo na cor do assunto com ícone e % de acerto,
blocos Hoje (missão, reforço, prova), Estudar (Temas, Colinha, Busca), Praticar (3 modos, Laboratório,
"Ajustar rodada" fechado) e "Para o professor" fechado (lista, projetor) (30/12/2026); caderno/cartões/desempenho saem da tela (ficam nas abas) e uma rodada de estudo roda inteira."""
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
    assert pg.evaluate("[...document.querySelectorAll('#home > .sec')].map(e=>e.textContent.trim())") == ['Hoje', 'Estudar', 'Praticar'], 'títulos dos blocos'
    assert all(vis(s) for s in ('#go', '#go2', '#mopen')), 'três modos visíveis'
    assert pg.locator('#ajuste').count() and not pg.evaluate("document.getElementById('ajuste').open"), 'Ajustar rodada fechado'
    assert not vis('#chips'), 'áreas escondidas até abrir'
    pg.click('#ajuste summary'); pg.wait_for_timeout(150)
    assert vis('#chips') and pg.locator('#chips .chip2, #chips button').count() > 0 and vis('#lvs') and vis('#reinf')
    assert vis('#formopen') and vis('#licopen') and vis('#labopen'), 'Estudar e Laboratório à vista'
    assert pg.locator('#prof #sopen').count() == 1 and pg.locator('#prof #projb').count() == 1, 'lista e projetor em Para o professor'
    assert not pg.evaluate("document.getElementById('prof').open") and not vis('#sopen'), 'Para o professor fechado'
    assert 'Para o professor' in pg.inner_text('#prof summary')
    for s in ('#bopen', '#fopen', '#hopen'):
        assert pg.locator(s).count() == 1 and not vis(s), s + ' deveria sair da tela'
    # ordem: topo, missão, estudar, praticar, ajuste, professor
    y = lambda s: pg.evaluate(f"document.querySelector('{s}').getBoundingClientRect().top")
    assert y('#atopo') < y('#missao') < y('#licopen') < y('#go') < y('#labopen') < y('#ajuste') < y('#prof'), 'ordem da tela do assunto'
    # celular de 360 px, claro e escuro: nada rola para o lado
    for tema in ('light', 'dark'):
        p2 = ctx.new_page(); p2.set_viewport_size({'width': 360, 'height': 780})
        p2.add_init_script("localStorage.setItem('eletriz:theme',JSON.stringify('%s'))" % tema)
        p2.goto(B + 'index.html?q=mec'); p2.wait_for_timeout(600)
        assert p2.evaluate('document.documentElement.scrollWidth') <= 360, ('rolagem lateral', tema)
        dentro = p2.evaluate("(()=>{const c=document.querySelector('#prof summary .cnt').getBoundingClientRect(),d=document.getElementById('prof').getBoundingClientRect();return c.right<=d.right+0.5})()")
        assert dentro, ('texto de Para o professor vaza do bloco', tema)
        p2.close()
    # rodada de estudo inteira
    pg.click('#go'); pg.wait_for_timeout(300)
    for _ in range(10):
        if pg.locator('#num').count() and pg.locator('#num').is_visible(): pg.fill('#num', '1'); pg.click('#nsend')
        else: pg.locator('#opts .opt').nth(0).click()
        pg.wait_for_timeout(120); pg.click('#next'); pg.wait_for_timeout(150)
    assert vis('#end'), 'a rodada terminou'
    print('erros', errs); assert not errs; b.close()
