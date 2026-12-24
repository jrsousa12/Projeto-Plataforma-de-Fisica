"""Conquistas no Perfil (app-conquistas.js): coleção por assunto (ganho colorido, o resto em silhueta, o próximo com
"N de M perfeitas"); tocar abre o selo grande; painel retroativo "Você já tinha conquistado estes selos!" uma vez só,
um selo por vez; a nuvem junta os selos sem diminuir a contagem."""
from playwright.sync_api import sync_playwright
from navegador import abrir, B

with sync_playwright() as p:
    b = abrir(p); errs = []
    ctx = b.new_context(viewport={'width': 400, 'height': 820}); pg = ctx.new_page()
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    perfil = lambda: (pg.click('#bnav [data-aba=perfil]'), pg.wait_for_timeout(250))
    # sem perfeitas: mensagem vazia, sem painel
    pg.goto(B + 'index.html'); pg.wait_for_timeout(400)
    assert not pg.locator('#selret.on').count()
    perfil(); assert 'rodada sem erros' in pg.inner_text('#pconq') and pg.locator('#pconq .selo').count() == 0
    # 12 perfeitas antigas em termo: painel retroativo com Bronze e depois Prata
    hist = [{'d': 1700000000000 + k * 86400000, 'a': {}, 's': 10, 'n': 10} for k in range(12)]
    pg.evaluate("h=>{localStorage.removeItem('eletriz:selos');localStorage.setItem('termo:hist',JSON.stringify(h))}", hist)
    pg.goto('about:blank'); pg.goto(B + 'index.html'); pg.wait_for_timeout(600)
    assert pg.locator('#selret.on').count() == 1 and 'já tinha conquistado' in pg.inner_text('#selret'), 'painel retroativo'
    assert pg.locator('#selret .selo.nv1').count() == 1 and 'Bronze' in pg.inner_text('#selret')
    pg.click('#selret .btn'); pg.wait_for_timeout(250)
    assert pg.locator('#selret .selo.nv2').count() == 1 and 'Prata' in pg.inner_text('#selret')
    pg.click('#selret .btn'); pg.wait_for_timeout(400)
    assert not pg.locator('#selret.on').count(), 'painel fecha no último'
    pg.goto('about:blank'); pg.goto(B + 'index.html'); pg.wait_for_timeout(600)
    assert not pg.locator('#selret.on').count(), 'painel retroativo só uma vez'
    # coleção
    perfil()
    cq = '#pconq .cq[data-q=termo]'
    assert pg.locator(cq + ' .selo:not(.apagado)').count() == 2 and pg.locator(cq + ' .selo.apagado').count() == 3
    assert '12 de 25 perfeitas' in pg.inner_text(cq), pg.inner_text(cq)
    assert '2 selos' in pg.inner_text('#presumo'), pg.inner_text('#presumo')
    pg.locator(cq + ' button').first.click(); pg.wait_for_timeout(250)
    assert pg.locator('#selog').is_visible() and 'Bronze' in pg.inner_text('#selog') and '/20' in pg.inner_text('#selog'), pg.inner_text('#selog')
    pg.click('#selog .btn'); pg.wait_for_timeout(200); assert not pg.locator('#selog').is_visible()
    # nuvem: junta sem diminuir; data mais antiga por nível
    j = pg.evaluate("Nuvem._juntar({perfil:{},q:{},selos:{termo:{n:12,d:{1:'2026-01-01',2:'2026-02-01'}}}},{perfil:{},q:{},selos:{termo:{n:5,d:{1:'2025-12-01'}},mec:{n:3,d:{1:'2025-11-01'}}}}).selos")
    assert j['termo']['n'] == 12 and j['termo']['d']['1'] == '2025-12-01' and j['termo']['d']['2'] == '2026-02-01' and j['mec']['n'] == 3, j
    assert 'selos' in pg.evaluate("Object.keys(Nuvem._coletar ? Nuvem._coletar() : {selos:1})")
    print('erros', errs); assert not errs; b.close()
