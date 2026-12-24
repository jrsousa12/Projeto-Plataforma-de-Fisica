"""Resultado (app-resultado.js): joga uma rodada cronometrada e confere a tela final: % de acerto, bolinhas das 10
perguntas, desempenho por área, revisão só das erradas, botão Refazer e o ranking do cronometrado."""
import os,re
from playwright.sync_api import sync_playwright
from navegador import abrir
with sync_playwright() as p:
    b=abrir(p)
    pg=b.new_page(viewport={'width':800,'height':1000}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8123/index.html?q=mec'); pg.wait_for_timeout(500)
    pg.click('#go2'); pg.wait_for_timeout(300); n=0
    while pg.locator('#end:not(.hidden)').count()==0 and n<40:
        n+=1
        if pg.locator('#num').count(): pg.fill('#num','1'); pg.click('#nsend')
        else: pg.locator('#opts .opt').nth(0).click()
        pg.wait_for_timeout(100)
        if pg.locator('#next:not(.hidden)').count(): pg.click('#next'); pg.wait_for_timeout(120)
    pg.wait_for_timeout(900)
    ok=pg.locator('#rdots .rd.ok').count(); bad=pg.locator('#rdots .rd.bad').count()
    print('certas',ok,'erradas',bad,'|',pg.inner_text('#rpct'),'|',pg.inner_text('#s1'))
    assert ok+bad==10, 'deveria ter 10 bolinhas'
    assert pg.inner_text('#s1')=='%d de 10'%ok, 'contagem de acertos diferente das bolinhas'
    assert re.match(r'\d+% de acerto',pg.inner_text('#rpct')) and pg.inner_text('#rtitle'), 'nota/medalha vazia'
    assert pg.locator('#areas .ab').count()>=1, 'desempenho por área vazio'
    assert pg.locator('#rev .rv').count()==bad, 'revisão deveria listar só as erradas'
    assert pg.locator('#redo').is_hidden()==(bad==0), 'botão Refazer errado'
    assert pg.locator('#rank2 li').count()==1, 'cronometrado não entrou no ranking'
    # visual novo: faixas, comemorações, botões e selo novo (rodadas montadas pelo modo #debug)
    pg.close(); ctx = b.new_context(viewport={'width': 400, 'height': 820}); pg = ctx.new_page()
    pg.on('pageerror', lambda e: errs.append(str(e)))
    EMO = re.compile('[\U0001F300-\U0001FAFF\u2300-\u23FF\u2600-\u27BF]')
    def rodada(certas, total, cheia=True):
        pg.goto('about:blank'); pg.goto('http://localhost:8123/index.html?q=mec#debug'); pg.wait_for_timeout(500)
        pg.evaluate("window.__end=[];window.__perf=0;const e=FX.end,f=FX.perfeito;FX.end=function(p){__end.push(p);return e.apply(this,arguments)};FX.perfeito=function(){__perf++;return f&&f.apply(this,arguments)};0")
        pg.click('#go'); pg.wait_for_timeout(300)
        pg.evaluate("a=>__qz('order=Q.map(function(d,k){return k}).filter(function(k){return !Q[k].g}).slice(0,'+a[0]+');i=0;res=[];score=0;'+a[1]+'show()')", [total, '' if cheia else 'isFull=false;'])
        for k in range(total):
            alvo = "perm.indexOf(Q[order[i]].a)" if k < certas else "perm.findIndex(function(o){return o!==Q[order[i]].a})"
            pg.locator('#opts .opt').nth(pg.evaluate("c=>__qz(c)", alvo)).click(); pg.wait_for_timeout(120)
            pg.click('#next'); pg.wait_for_timeout(150)
        pg.wait_for_timeout(900)
        assert pg.locator('#end').is_visible()
        assert not EMO.search(pg.inner_text('#end')), 'emoji no resultado'
        return pg.evaluate("[window.__end,window.__perf]")
    fim, perf = rodada(3, 3)
    assert 'perfeito' in pg.get_attribute('#end', 'class') and pg.inner_text('#rtitle') == 'Perfeito!' and perf == 1, (fim, perf)
    assert pg.locator('#rbadge svg.ic').count() == 1, 'ilustração da faixa'
    assert pg.locator('#rselo').is_visible() and 'novo selo' in pg.inner_text('#rselo').lower() and pg.locator('#rselo .selo.nv1').count() == 1
    assert pg.locator('#redo').is_hidden() and 'alt' not in (pg.get_attribute('#again', 'class') or ''), 'sem erros: Jogar de novo é o principal'
    assert pg.locator('#rtodas').is_hidden() or not pg.evaluate("document.getElementById('rtodas').open")
    fim, perf = rodada(6, 7)
    assert perf == 0 and abs(fim[0] - 6 / 7) < 1e-6 and 'perfeito' not in pg.get_attribute('#end', 'class'), (fim, perf)
    assert not pg.locator('#rselo').is_visible()
    fim, perf = rodada(2, 4)
    assert pg.locator('#redo').is_visible() and pg.inner_text('#redo') == 'Revisar meus 2 erros' and 'alt' not in pg.get_attribute('#redo', 'class')
    assert 'alt' in pg.get_attribute('#again', 'class'), 'com erros, Jogar de novo é secundário'
    assert pg.locator('#rtodas').is_visible() and not pg.evaluate("document.getElementById('rtodas').open"), 'Ver as questões fechado'
    assert pg.inner_text('#s1') == '2 de 4' and pg.locator('#rn2').is_visible() and pg.inner_text('#rn3') == '2', 'três números'
    # revisão (só os erros) não é rodada completa: acertar tudo nela não vale selo
    n0 = pg.evaluate("JSON.parse(localStorage.getItem('eletriz:selos')).mec.n")
    rodada(1, 1, cheia=False)
    assert pg.evaluate("JSON.parse(localStorage.getItem('eletriz:selos')).mec.n") == n0 and not pg.locator('#rselo').is_visible(), 'revisão de 1 questão contou como perfeita'
    print('erros',errs); assert not errs; b.close()
