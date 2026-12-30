"""Cartão abaixo dos anéis (app-sugestao.js): "Continuar de onde parou" quando há rodada guardada (e ela retoma na
pergunta certa); senão "Sugestão do dia": erros pendentes no assunto com mais erros → assunto não começado →
"faltam N questões para a meta de hoje"."""
import datetime, json, re
from playwright.sync_api import sync_playwright
from navegador import abrir, B

hoje = datetime.date.today(); DK = '%d-%d-%d' % (hoje.year, hoje.month, hoje.day)
with sync_playwright() as p:
    b = abrir(p); errs = []
    ctx = b.new_context(viewport={'width': 400, 'height': 820}); pg = ctx.new_page()
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    card = lambda: pg.inner_text('#sugestao')
    pg.goto(B + 'index.html'); pg.evaluate("localStorage.setItem('mec:sess',JSON.stringify({v:2,m:'xyz',ids:['m001'],r:[],at:Date.now()}))")
    pg.goto('about:blank'); pg.goto(B + 'index.html'); pg.wait_for_timeout(400)
    assert 'Continuar' not in card(), 'rodada guardada inválida virou Continuar'
    pg.evaluate("localStorage.removeItem('mec:sess')")
    # aluno novo: sugere começar por um assunto
    pg.goto(B + 'index.html'); pg.wait_for_timeout(400)
    assert 'Comece' in card() and 'Eletrostática' in card(), card()
    # rodada interrompida em termo: responde 2 e sai
    pg.goto(B + 'index.html?q=termo'); pg.wait_for_timeout(600); pg.click('#go'); pg.wait_for_timeout(300)
    for _ in range(2):
        if pg.locator('#num').count(): pg.fill('#num', '1'); pg.click('#nsend')
        else: pg.locator('#opts .opt').nth(0).click()
        pg.wait_for_timeout(150); pg.click('#next'); pg.wait_for_timeout(200)
    pg.goto(B + 'index.html'); pg.wait_for_timeout(500)
    assert 'Continuar de onde parou' in card() and 'Termologia' in card() and re.search(r'pergunta 3 de 10', card(), re.I), card()
    pg.click('#sugestao button'); pg.wait_for_timeout(1200)
    assert pg.locator('#quiz').is_visible() and re.search(r'3 de 10', pg.inner_text('#count'), re.I), pg.inner_text('#count')
    # sem rodada guardada, com erros em mec: sugere revisar Mecânica
    pg.goto(B + 'index.html'); pg.evaluate("Object.keys(localStorage).filter(k=>/sess$/.test(k)).forEach(k=>localStorage.removeItem(k))")
    pg.evaluate("localStorage.setItem('mec:book',JSON.stringify({m001:{w:1,r:0},m002:{w:1,r:0},m003:{w:1,r:0},m004:{w:1,r:0}}));localStorage.setItem('termo:book','{}')")
    pg.goto('about:blank'); pg.goto(B + 'index.html'); pg.wait_for_timeout(400)
    assert 'Mecânica' in card() and '4 erros' in card(), card()
    pg.click('#sugestao button'); pg.wait_for_timeout(1200)
    assert 'q=mec' in pg.url and pg.locator('#revisar').is_visible(), pg.url
    # sem erros e com assuntos não começados: sugere um não começado (termo já tem respostas)
    pg.goto(B + 'index.html'); pg.evaluate("Object.keys(localStorage).filter(k=>/(sess|book)$/.test(k)).forEach(k=>localStorage.removeItem(k))")
    pg.goto('about:blank'); pg.goto(B + 'index.html'); pg.wait_for_timeout(400)
    assert 'Comece' in card() and 'Termologia' not in card(), card()
    assert 'missão de hoje' in card(), ('assunto novo: aponta a missão', card())
    pg.click('#sugestao button'); pg.wait_for_timeout(1200)
    assert pg.locator('#missao').is_visible() and not pg.locator('#quiz').is_visible(), 'assunto novo: abre a tela do assunto com a missão'
    pg.goto(B + 'index.html'); pg.wait_for_timeout(400)
    # tudo começado e meta de hoje não cumprida
    pg.evaluate("d=>{const P=JSON.parse(localStorage.getItem('eletriz:perfil')||'{}');for(const l of 'qftopmd')P[l+'001']=[1,1];localStorage.setItem('eletriz:perfil',JSON.stringify(P));localStorage.setItem('eletriz:meta',JSON.stringify({goal:10,day:d,n:7,ok:5,met:[]}))}", DK)
    pg.goto('about:blank'); pg.goto(B + 'index.html'); pg.wait_for_timeout(400)
    assert 'Faltam 3 questões' in card(), card()
    print('erros', errs); assert not errs; b.close()
