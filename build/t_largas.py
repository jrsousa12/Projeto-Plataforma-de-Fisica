"""Telas largas (estilo-largas.css): tablet com barra embaixo e assuntos em 3 colunas; computador com barra
em coluna à esquerda, Início em duas colunas, pergunta em coluna central e painel de retorno como cartão."""
from playwright.sync_api import sync_playwright
from navegador import abrir, B

def colunas(pg):
    xs = pg.evaluate("[...document.querySelectorAll('#landing .tcard')].map(e=>Math.round(e.getBoundingClientRect().left))")
    return len(set(xs))

with sync_playwright() as p:
    b = abrir(p); errs = []
    # tablet
    pg = b.new_page(viewport={'width': 820, 'height': 1180})
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(B + 'index.html'); pg.wait_for_timeout(500)
    r = pg.evaluate("(()=>{const r=document.getElementById('bnav').getBoundingClientRect();return [r.top,r.width]})()")
    assert r[0] > 1000 and r[1] > 700, ('tablet: barra embaixo', r)
    assert colunas(pg) == 3, ('tablet: 3 colunas', colunas(pg))
    pg.close()
    # computador
    pg = b.new_page(viewport={'width': 1366, 'height': 768})
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(B + 'index.html'); pg.wait_for_timeout(500)
    r = pg.evaluate("(()=>{const r=document.getElementById('bnav').getBoundingClientRect();return [r.left,r.top,r.height,r.width]})()")
    assert r[0] == 0 and r[1] == 0 and r[2] == 768 and r[3] < 140, ('computador: barra à esquerda', r)
    a = pg.evaluate("document.getElementById('aneis').getBoundingClientRect().right")
    c = pg.evaluate("document.querySelector('#landing .tcard').getBoundingClientRect().left")
    assert a <= c, ('Início em duas colunas: anéis à esquerda dos assuntos', a, c)
    assert colunas(pg) == 3, ('computador: 3 colunas', colunas(pg))
    pg.set_viewport_size({'width': 1100, 'height': 768}); pg.wait_for_timeout(200)
    x = pg.evaluate("document.getElementById('landing').getBoundingClientRect().left")
    assert x >= 104, ('barra lateral cobre o Início', x)
    pg.set_viewport_size({'width': 1366, 'height': 768})
    # pergunta
    pg.evaluate("localStorage.removeItem('eletro:sess')"); pg.goto('about:blank'); pg.goto(B + 'index.html?q=eletro'); pg.wait_for_timeout(500)
    try: pg.wait_for_selector('#go', state='visible', timeout=10000)
    except Exception: raise AssertionError(('#go não apareceu', pg.url, pg.evaluate("[...document.querySelectorAll('main>section:not(.hidden)')].map(s=>s.id)")))
    pg.click('#go'); pg.wait_for_timeout(400)
    assert not pg.locator('#bnav').is_visible(), 'barra some na rodada'
    assert pg.evaluate("parseFloat(getComputedStyle(document.querySelector('.topbar')).paddingLeft)") < 60, 'topo com folga da barra na rodada'
    w = pg.evaluate("document.getElementById('q').getBoundingClientRect().width")
    assert w <= 760, ('pergunta em coluna central', w)
    pg.locator('#opts .opt').first.click(); pg.wait_for_timeout(500)
    st = pg.evaluate("(()=>{const p=document.getElementById('painel'),o=document.getElementById('opts');return [getComputedStyle(p).position,p.getBoundingClientRect().top>=o.getBoundingClientRect().bottom-1,p.offsetHeight>0]})()")
    assert st[0] != 'fixed' and st[1] and st[2], ('painel como cartão abaixo das alternativas', st)
    pg.click('#next'); pg.wait_for_timeout(400)
    assert pg.evaluate("document.getElementById('painel').offsetHeight") == 0 or not pg.locator('#painel').is_visible(), 'painel some ao seguir'
    print('erros', errs); assert not errs; b.close()
