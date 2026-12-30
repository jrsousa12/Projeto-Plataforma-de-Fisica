"""Acolhida (app-acolhida.js): boas-vindas na primeira vez (apelido e meta, uma vez só), aviso sem internet e
abertura com o nome do app que não bloqueia toques."""
from playwright.sync_api import sync_playwright
from navegador import abrir, B

with sync_playwright() as p:
    b = abrir(p); errs = []
    ctx = b.new_context(viewport={'width': 400, 'height': 820}); pg = ctx.new_page()
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(B + 'index.html'); pg.wait_for_timeout(100)
    # nome do app (pedido do dono, 30/12/2026): só "Física"
    assert pg.title() == 'Física' and pg.inner_text('.hero h1').strip() == 'Física', (pg.title(), pg.inner_text('.hero h1'))
    import json as _j; _m = _j.load(open('../manifest.webmanifest', encoding='utf-8'))
    assert _m['name'] == 'Física' and _m['short_name'] == 'Física', _m['name']
    # abertura: não intercepta toques e some sozinha
    ab = pg.evaluate("(()=>{const a=document.getElementById('abertura');return a?getComputedStyle(a).pointerEvents:'falta'})()")
    assert ab == 'none', ('abertura', ab)
    pg.wait_for_timeout(1500)
    assert not pg.locator('#abertura').is_visible(), 'abertura some'
    # boas-vindas
    assert pg.locator('#bemvindo').is_visible(), 'boas-vindas no aparelho novo'
    assert not pg.locator('#landing > .cnt').is_visible(), 'sem "Escolha o quiz" em cima das boas-vindas'
    assert 'Que bom ter você aqui. Vamos colocar a física em movimento?' in pg.inner_text('#bemvindo')
    pg.fill('#bvnick', 'Ana'); pg.click('#bemvindo [data-meta="20"]'); pg.click('#bvok'); pg.wait_for_timeout(300)
    assert not pg.locator('#bemvindo').is_visible()
    assert pg.locator('#landing > .cnt').is_visible(), '"Escolha o quiz" volta depois de Começar'
    v = pg.evaluate("[localStorage.getItem('eletriz:nick'),JSON.parse(localStorage.getItem('eletriz:meta')).goal,localStorage.getItem('eletriz:bemvindo')]")
    assert v[0] in ('Ana', '"Ana"') and v[1] == 20 and v[2], v
    pg.goto('about:blank'); pg.goto(B + 'index.html'); pg.wait_for_timeout(600)
    assert not pg.locator('#bemvindo').is_visible(), 'boas-vindas só uma vez'
    # quem já usa o app não vê
    c2 = b.new_context(viewport={'width': 400, 'height': 820}); p2 = c2.new_page()
    p2.on('pageerror', lambda e: errs.append(str(e)))
    p2.goto(B + 'index.html'); p2.evaluate("localStorage.setItem('mec:hist','[{\"d\":1,\"s\":3,\"n\":10,\"a\":{}}]')")
    p2.goto('about:blank'); p2.goto(B + 'index.html'); p2.wait_for_timeout(600)
    assert not p2.locator('#bemvindo').is_visible(), 'quem tem histórico não vê boas-vindas'
    # quem só tem caderno (sem rodada completa) também não vê
    c4 = b.new_context(viewport={'width': 400, 'height': 820}); p4 = c4.new_page()
    p4.goto(B + 'index.html'); p4.evaluate("localStorage.setItem('mec:book','{\"x1\":{\"w\":1,\"r\":0}}')")
    p4.goto('about:blank'); p4.goto(B + 'index.html'); p4.wait_for_timeout(600)
    assert not p4.locator('#bemvindo').is_visible(), 'quem tem caderno não vê boas-vindas'
    # sem internet
    c2.set_offline(True); p2.evaluate("dispatchEvent(new Event('offline'))"); p2.wait_for_timeout(200)
    st = p2.evaluate("(()=>{const o=document.getElementById('offline'),r=o.getBoundingClientRect();return [getComputedStyle(o).pointerEvents,r.top>innerHeight/2,r.height]})()")
    assert st[0] == 'none' and st[1] and st[2] < 60, ('aviso sem internet atrapalha', st)
    assert p2.locator('#offline').is_visible() and 'Sem internet, mas tudo continua funcionando.' in p2.inner_text('#offline')
    c2.set_offline(False); p2.evaluate("dispatchEvent(new Event('online'))"); p2.wait_for_timeout(200)
    assert not p2.locator('#offline').is_visible()
    # reduzir movimento: abertura some também
    c3 = b.new_context(viewport={'width': 400, 'height': 820}, reduced_motion='reduce'); p3 = c3.new_page()
    p3.goto(B + 'index.html'); p3.wait_for_timeout(1500)
    assert not p3.locator('#abertura').is_visible(), 'abertura com reduzir movimento'
    print('erros', errs); assert not errs; b.close()
