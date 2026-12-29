"""Ajuda no erro (app-ajuda.js): no modo estudo, o 1º erro mostra o motivo e "Tentar de novo"/"Ver resolução"
sem revelar a certa; a 2ª tentativa não conta de novo; outros modos e numéricas ficam como antes.
Rodar: cd build && python3 t_ajuda.py"""
import json, sys
from playwright.sync_api import sync_playwright
from navegador import abrir, B

ERR = []
def ck(c, m):
    if not c: ERR.append(m); print('FALHOU:', m)

with sync_playwright() as p:
    b = abrir(p, ajuda=True); errs = []
    def nova(modo='#go'):
        pg = b.new_page(viewport={'width': 400, 'height': 820})
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(B + 'index.html?q=mec#debug'); pg.wait_for_timeout(500)
        pg.evaluate('localStorage.removeItem("eletriz:perfil"); localStorage.removeItem("eletriz:revisao")')
        pg.click(modo); pg.wait_for_timeout(300)
        return pg
    def rodada(pg, n=3):
        ids = pg.evaluate("__qz('Q.map(function(d,j){return d.g?-1:j}).filter(function(j){return j>=0}).slice(0,%d)')" % n)
        pg.evaluate("__qz('order=[%s];i=0;res=[];score=0;show()')" % ','.join(map(str, ids))); pg.wait_for_timeout(200)
    def errada(pg): return pg.evaluate("__qz('perm.findIndex(function(o){return o!==Q[order[i]].a})')")
    def certa(pg): return pg.evaluate("__qz('perm.indexOf(Q[order[i]].a)')")
    def tent(pg): return sum(v[0] for v in json.loads(pg.evaluate('localStorage.getItem("eletriz:perfil")') or '{}').values())
    op = lambda pg, k: pg.locator('#opts .opt').nth(k)

    # 1) estudo: 1º erro → motivo, sem revelar a certa; Tentar de novo; 2ª certa não conta
    pg = nova(); rodada(pg)
    k = errada(pg); motivo = pg.evaluate("__qz('Q[order[i]].x[perm[%d]]')" % k)
    op(pg, k).click(); pg.wait_for_timeout(300)
    t = pg.inner_text('#fb')
    ck('Quase! Pense de novo' in t and motivo[:20] in t, '1º erro mostra o motivo: %r' % t[:120])
    ck('Resposta certa' not in t and pg.locator('#opts .opt.right').count() == 0, 'não revela a certa')
    ck(pg.locator('#next').is_hidden() and pg.locator('#ajtentar').is_visible() and pg.locator('#ajver').is_visible(), 'botões Tentar de novo e Ver resolução')
    ck(tent(pg) == 1 and pg.evaluate("__qz('res.length')") == 1, '1ª tentativa registrada uma vez')
    pg.click('#ajtentar'); pg.wait_for_timeout(300)
    ck(op(pg, k).is_disabled() and 'wrong' in (op(pg, k).get_attribute('class') or ''), 'a errada fica riscada')
    ck(not op(pg, certa(pg)).is_disabled(), 'as outras voltam a valer')
    op(pg, certa(pg)).click(); pg.wait_for_timeout(300)
    t = pg.inner_text('#fb')
    ck('Acertou na 2ª tentativa' in t and pg.locator('#next').is_visible(), '2ª certa: %r' % t[:80])
    ck(tent(pg) == 1 and pg.evaluate("__qz('score')") == 0 and pg.evaluate("__qz('res.length')") == 1, '2ª tentativa não conta de novo')
    # 2) Ver resolução: mostra a certa e a explicação
    pg.click('#next'); pg.wait_for_timeout(300)
    op(pg, errada(pg)).click(); pg.wait_for_timeout(300)
    pg.click('#ajver'); pg.wait_for_timeout(300)
    t = pg.inner_text('#fb')
    ck('Não foi dessa vez' in t and 'Resposta certa' in t and pg.locator('#opts .opt.right').count() == 1, 'Ver resolução mostra tudo: %r' % t[:80])
    ck(pg.locator('#next').is_visible(), 'depois da resolução, segue para a próxima')
    # 3) errar também na 2ª: mostra a resolução completa
    pg.click('#next'); pg.wait_for_timeout(300)
    E = pg.evaluate("__qz('perm.map(function(o,j){return o!==Q[order[i]].a?j:-1}).filter(function(j){return j>=0})')")
    op(pg, E[0]).click(); pg.wait_for_timeout(300); pg.click('#ajtentar'); pg.wait_for_timeout(200)
    op(pg, E[1]).click(); pg.wait_for_timeout(300)
    t = pg.inner_text('#fb')
    ck('Não foi dessa vez' in t and 'Resposta certa' in t, '2ª errada mostra a resolução: %r' % t[:80])
    ck(tent(pg) == 3, 'cada questão conta uma vez só: %d' % tent(pg))
    pg.close()
    # 4) cronometrado: sem ajuda, como antes
    pg = nova('#go'); pg.evaluate("__qz('mode=\"tempo\"')"); rodada(pg, 1)
    op(pg, errada(pg)).click(); pg.wait_for_timeout(300)
    ck('Não foi dessa vez' in pg.inner_text('#fb') and pg.locator('#ajtentar').count() == 0, 'cronometrado fica como antes')
    pg.close()
    ck(not errs, 'sem erro na página: %s' % errs[:2])
    b.close()

print('OK' if not ERR else 'FALHAS: %d' % len(ERR)); sys.exit(1 if ERR else 0)
