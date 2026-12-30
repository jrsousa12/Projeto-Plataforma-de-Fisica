"""Painel de retorno que sobe de baixo (app-painel.js + app-retorno.js): verde no acerto, vermelho no erro com a
resposta certa; Continuar sempre visível e com o foco; não rola sozinho no fim da animação; fecha ao seguir; nunca abre no simulado nem fica no resultado."""
from playwright.sync_api import sync_playwright
from navegador import abrir, B, parada

with sync_playwright() as p:
    b = abrir(p); errs = []
    pg = b.new_page(viewport={'width': 400, 'height': 740})
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    qz = lambda c: pg.evaluate("c=>__qz(c)", c)
    def dentro(sel):
        r = pg.evaluate(f"(()=>{{const r=document.querySelector('{sel}').getBoundingClientRect();return [r.top,r.bottom]}})()")
        return r[0] >= 0 and r[1] <= 740, r
    pg.goto(B + 'index.html?q=mec#debug'); pg.wait_for_timeout(500); pg.click('#go'); pg.wait_for_timeout(300)
    ix = qz('Q.findIndex(function(d){return d.an&&!d.g&&ANIM[d.an]})')
    mc = qz('Q.findIndex(function(d,k){return !d.g&&!d.an})')
    qz('order=[%d,%d];i=0;res=[];show()' % (ix, mc)); pg.wait_for_timeout(200)
    parada(pg)  # o Modo estudo fica mais abaixo: espera a tela parar antes de clicar
    assert not pg.locator('#painel.on').count(), 'painel aberto antes de responder'
    # erro numa questão com animação (explicação longa)
    k = qz('perm.findIndex(function(o){return o!==Q[order[i]].a})')
    certa = qz('Q[order[i]].o[Q[order[i]].a]')
    pg.locator('#opts .opt').nth(k).click(); pg.wait_for_timeout(500)
    assert pg.locator('#painel.on.no').count() == 1, 'painel vermelho'
    t = pg.inner_text('#painel')
    assert 'Resposta certa:' in t and pg.locator('#painel .fb svg.ic').count() >= 1, t[:120]
    assert pg.evaluate("document.querySelector('#painel .fb').innerText.indexOf('Resposta certa:')>=0")
    ok, r = dentro('#next'); assert ok, ('Continuar fora da tela', r)
    assert pg.evaluate("document.activeElement.id") == 'next', 'foco no Continuar'
    assert pg.evaluate("(()=>{const e=document.getElementById('painel');return e.scrollHeight>e.clientHeight||getComputedStyle(e).overflowY!=='visible'})()"), 'painel deveria rolar por dentro'
    assert pg.evaluate("document.body.classList.contains('painel-on')")
    # fim da animação não rola o painel (o Continuar já está à vista): o aluno continua onde estava lendo
    pg.evaluate("document.getElementById('painel').scrollTop=120"); pg.wait_for_timeout(10500)
    assert pg.evaluate("document.getElementById('painel').scrollTop") == 120, 'painel pulou no fim da animação'
    pg.evaluate("window.scrollTo(0,document.documentElement.scrollHeight)"); pg.wait_for_timeout(100)
    cob = pg.evaluate("[document.querySelector('#opts .opt:last-child').getBoundingClientRect().bottom,document.getElementById('painel').getBoundingClientRect().top]")
    assert cob[0] <= cob[1] + 1, ('painel cobre as alternativas', cob)
    pg.click('#next'); pg.wait_for_timeout(450)
    assert not pg.locator('#painel.on').count() and not pg.evaluate("document.body.classList.contains('painel-on')"), 'painel fechou'
    # acerto: verde; última pergunta → resultado sem painel
    a = qz('perm.indexOf(Q[order[i]].a)')
    pg.locator('#opts .opt').nth(a).click(); pg.wait_for_timeout(300)
    assert pg.locator('#painel.on.ok').count() == 1 and 'Correto' in pg.inner_text('#painel'), 'painel verde'
    assert pg.inner_text('#next') == 'Ver resultado'
    def lum(c):
        v = [int(x) / 255 for x in c[c.index('(') + 1:c.index(')')].split(',')[:3]]
        v = [x / 12.92 if x <= 0.03928 else ((x + 0.055) / 1.055) ** 2.4 for x in v]
        return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]
    fg, bg = pg.evaluate("(()=>{const s=getComputedStyle(document.getElementById('next'));return [s.color,s.backgroundColor]})()")
    L = sorted([lum(fg), lum(bg)]); assert (L[1] + .05) / (L[0] + .05) >= 4.5, ('contraste do Continuar verde', fg, bg)
    pg.click('#next'); pg.wait_for_timeout(600)
    assert pg.locator('#end').is_visible() and not pg.locator('#painel.on').count(), 'painel preso no resultado'
    # simulado: o painel nunca abre
    pg.goto('about:blank'); pg.goto(B + 'index.html?q=mec#debug'); pg.wait_for_timeout(500); pg.click('#mopen'); pg.wait_for_timeout(300)
    if pg.locator('#mgo').count() and pg.locator('#mgo').is_visible(): pg.click('#mgo'); pg.wait_for_timeout(300)
    for _ in range(2):
        if pg.locator('#num').is_visible(): pg.fill('#num', '1'); pg.click('#nsend')
        else: pg.locator('#opts .opt').nth(0).click()
        pg.wait_for_timeout(250)
        assert not pg.locator('#painel.on').count(), 'painel abriu no simulado'
    # cronometrado: segundos na barra; vermelha só nos últimos 5 s; tempo esgotado → painel vermelho com a certa
    ctx2 = b.new_context(viewport={'width': 400, 'height': 740}); pg2 = ctx2.new_page(); pg2.clock.install()
    pg2.on('pageerror', lambda e: errs.append(str(e)))
    pg2.goto(B + 'index.html?q=termo#debug'); pg2.clock.run_for(800)
    pg2.evaluate("__qz(\"order=[Q.findIndex(function(d){return !d.g&&!d.c})].concat(order.slice(1))\")")
    pg2.click('#go2'); pg2.clock.run_for(400)
    pg2.evaluate("__qz(\"i=0;res=[];show()\")"); pg2.clock.run_for(300)
    n = int(pg2.inner_text('#tseg')); assert 10 <= n <= 60, n
    assert pg2.evaluate("getComputedStyle(document.querySelector('#tbar i')).backgroundColor") == pg2.evaluate("(()=>{const d=document.createElement('i');d.style.color='var(--assunto)';document.body.append(d);const c=getComputedStyle(d).color;d.remove();return c})()"), 'barra na cor do assunto'
    pg2.clock.run_for((n - 7) * 1000); assert 'low' not in pg2.get_attribute('#tbar', 'class'), 'vermelha cedo demais'
    pg2.clock.run_for(2600); assert 'low' in pg2.get_attribute('#tbar', 'class') and int(pg2.inner_text('#tseg')) <= 5, pg2.inner_text('#tseg')
    pg2.clock.run_for(6000)
    assert pg2.locator('#painel.on.no').count() == 1 and 'Tempo esgotado' in pg2.inner_text('#painel') and 'Resposta certa:' in pg2.inner_text('#painel'), pg2.inner_text('#painel')[:120]
    # "Sair do quiz?" como painel de baixo
    pg2.click('#next'); pg2.clock.run_for(400); pg2.click('#back'); pg2.clock.run_for(400)
    assert pg2.locator('#exitq').is_visible() and pg2.get_attribute('#exitq', 'role') == 'alertdialog'
    st = pg2.evaluate("(()=>{const s=getComputedStyle(document.getElementById('exitq'));return s.position+' '+s.bottom})()"); assert st == 'fixed 0px', st  # (o relógio falso congela a animação de subida)
    assert pg2.evaluate("parseFloat(getComputedStyle(document.getElementById('exitq')).borderTopLeftRadius)") >= 16
    ctx2.close()
    # figuras em moldura arredondada
    pg.goto('about:blank'); pg.goto(B + 'index.html?q=eletro#debug'); pg.wait_for_timeout(500)
    assert pg.evaluate("(()=>{const f=document.getElementById('fig');return parseFloat(getComputedStyle(f).borderTopLeftRadius)})()") >= 16, 'moldura da figura'
    print('erros', errs); assert not errs; b.close()
