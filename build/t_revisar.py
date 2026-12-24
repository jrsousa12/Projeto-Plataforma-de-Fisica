"""Aba Revisar (app-revisar.js): erros guardados de todos os assuntos, filtro por assunto, Refazer meus erros,
Abrir caderno, Cartões e Erros recentes; tela vazia sem erros; selo de contagem na barra."""
import json, re
from playwright.sync_api import sync_playwright
from navegador import abrir, B

with sync_playwright() as p:
    b = abrir(p); errs = []
    ctx = b.new_context(viewport={'width': 400, 'height': 820}); pg = ctx.new_page()
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    # sem erros guardados: tela vazia
    pg.goto(B + 'index.html'); pg.wait_for_timeout(400)
    pg.click('#bnav [data-aba=revisar]'); pg.wait_for_timeout(300)
    assert 'Nenhum erro guardado' in pg.inner_text('#revisar'), pg.inner_text('#revisar')
    assert pg.locator('#bdg').is_hidden()
    # pega ids reais das questões e grava erros: 3 em termo, 1 em mec
    pg.goto(B + 'index.html?q=termo'); pg.wait_for_timeout(600)
    ids = pg.evaluate("BANKS.termo.filter(d=>!d.g).slice(0,3).map(d=>d.id)")
    pg.goto(B + 'index.html?q=mec'); pg.wait_for_timeout(600)
    idm = pg.evaluate("BANKS.mec.filter(d=>!d.g)[0].id")
    pg.evaluate("(a)=>{localStorage.setItem('termo:book',JSON.stringify(Object.fromEntries(a[0].map(k=>[k,{w:1,r:0}]))));"
                "localStorage.setItem('mec:book',JSON.stringify({[a[1]]:{w:2,r:0}}))}", [ids, idm])
    # tela de escolha: Todos
    pg.goto(B + 'index.html'); pg.wait_for_timeout(400)
    assert pg.inner_text('#bdg') == '4', pg.inner_text('#bdg')
    pg.click('#bnav [data-aba=revisar]'); pg.wait_for_timeout(300)
    assert pg.locator('#revisar [data-rq=todos]').get_attribute('aria-pressed') == 'true'
    assert pg.evaluate("Math.min(...[...document.querySelectorAll('.rvfil button')].map(b=>b.getBoundingClientRect().height))") >= 44, 'filtro abaixo de 44 px'
    t = pg.inner_text('#revbody'); print(t.replace('\n', ' | ')[:200])
    assert 'Termologia' in t and '3 erros' in t and '1 erro' in t, t
    # tocar Termologia na lista: escolhe o assunto; ação abre o assunto já na aba Revisar
    pg.click('#revbody .rvq[data-rq=termo]'); pg.wait_for_timeout(300)
    assert pg.locator('#revisar [data-rq=termo]').get_attribute('aria-pressed') == 'true'
    pg.click('#rvtreino'); pg.wait_for_timeout(1200)
    assert 'q=termo' in pg.url, pg.url
    assert pg.locator('#revisar').is_visible() and pg.locator('#revisar [data-rq=termo]').get_attribute('aria-pressed') == 'true'
    assert pg.locator('#revbody .rvrec li').count() == 3, 'Erros recentes'
    pg.click('#rvtreino'); pg.wait_for_timeout(500)
    assert pg.locator('#quiz').is_visible() and re.search(r'de 3\b', pg.inner_text('#count'), re.I), pg.inner_text('#count')
    pg.goto(B + 'index.html'); pg.evaluate("Object.keys(localStorage).filter(k=>/sess$/.test(k)).forEach(k=>localStorage.removeItem(k))")
    pg.goto(B + 'index.html?q=termo#revisar'); pg.wait_for_timeout(700)
    pg.click('#rvcad'); pg.wait_for_timeout(300)
    assert pg.locator('#book').is_visible(), 'Abrir caderno'
    assert pg.locator('#bnav [data-aba=revisar]').get_attribute('aria-current') == 'page'
    pg.click('#bnav [data-aba=revisar]'); pg.wait_for_timeout(300)
    pg.click('#rvcart'); pg.wait_for_timeout(300)
    assert pg.locator('#cards').is_visible(), 'Cartões'
    print('erros', errs); assert not errs; b.close()
