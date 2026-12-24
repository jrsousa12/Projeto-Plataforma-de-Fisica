"""Aba Desempenho (app-desempenho.js): quadro "Esta semana" com um anel por dia, acerto por assunto em barras na cor
de cada assunto (tocar abre o detalhe por área), últimas rodadas de todos os quizzes; tela vazia sem dados."""
import json, time
from playwright.sync_api import sync_playwright
from navegador import abrir, B

agora = int(time.time() * 1000); ontem = agora - 864e5
DADOS = {
    'termo:hist': [{'d': agora - 60000, 'a': {'x': [7, 10]}, 's': 7, 'n': 10}, {'d': agora, 'a': {'x': [9, 10]}, 's': 9, 'n': 10}],
    'mec:hist': [{'d': ontem, 'a': {'y': [5, 10]}, 's': '<img src=x onerror="window.__x=1">', 'n': 10}],
    'eletriz:perfil': {'t001': [4, 3], 't002': [4, 3], 'm001': [2, 1]},
}

with sync_playwright() as p:
    b = abrir(p); errs = []
    ctx = b.new_context(viewport={'width': 400, 'height': 820}); pg = ctx.new_page()
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    pg.goto(B + 'index.html'); pg.wait_for_timeout(300)
    pg.click('#bnav [data-aba=desempenho]'); pg.wait_for_timeout(300)
    assert 'Termine uma rodada' in pg.inner_text('#desemp'), pg.inner_text('#desemp')
    pg.evaluate("d=>{for(const k in d) localStorage.setItem(k, JSON.stringify(d[k]))}", DADOS)
    pg.goto('about:blank'); pg.goto(B + 'index.html#desempenho'); pg.wait_for_timeout(500)
    assert pg.locator('#desemp').is_visible(), 'endereço #desempenho na escolha'
    assert pg.locator('#desemp .dsem .dia').count() == 7
    assert pg.locator('#desemp .dsem .dia.hoje').get_attribute('data-n') == '20'
    assert pg.inner_text('#dsq') == '30' and pg.inner_text('#dsp') == '70%', (pg.inner_text('#dsq'), pg.inner_text('#dsp'))
    cor = lambda q: pg.evaluate(f"getComputedStyle(document.querySelector('.dbar[data-q={q}] i')).backgroundColor")
    ref = lambda q: pg.evaluate(f"(()=>{{const d=document.createElement('i');d.style.color='var(--c-{q})';document.body.append(d);const c=getComputedStyle(d).color;d.remove();return c}})()")
    assert cor('termo') == ref('termo') and cor('mec') == ref('mec'), (cor('termo'), ref('termo'))
    assert '75%' in pg.inner_text('.dbar[data-q=termo]') and '50%' in pg.inner_text('.dbar[data-q=mec]')
    assert pg.locator('#desemp .dult li').count() == 3
    pg.wait_for_timeout(200); assert pg.locator('#desemp .dult img').count() == 0 and not pg.evaluate('window.__x'), 'nota vinda da nuvem entrou como HTML'
    assert 'Termologia' in pg.inner_text('#desemp .dult li >> nth=0')
    pg.click('.dbar[data-q=termo]'); pg.wait_for_timeout(1200)
    assert 'q=termo' in pg.url and pg.locator('#hist').is_visible(), pg.url
    assert pg.locator('#bnav [data-aba=desempenho]').get_attribute('aria-current') == 'page'
    assert 'Todos os quizzes' not in pg.inner_text('#hist')
    pg.click('#bnav [data-aba=desempenho]'); pg.wait_for_timeout(300)
    assert pg.locator('#desemp').is_visible()
    print('erros', errs); assert not errs; b.close()
