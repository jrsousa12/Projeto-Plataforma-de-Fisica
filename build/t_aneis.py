"""Quadro de 3 anéis na tela inicial (app-aneis.js): meta do dia (roxo), acertos de hoje (dourado) e sequência de dias
cumprindo a meta (verde-menta); dia novo zera meta e acertos; tocar abre Desempenho; responder conta acerto no dia."""
import datetime, json
from playwright.sync_api import sync_playwright
from navegador import abrir, B


def dk(d):
    return '%d-%d-%d' % (d.year, d.month, d.day)


hoje = datetime.date.today(); um = datetime.timedelta(days=1)
with sync_playwright() as p:
    b = abrir(p); errs = []
    ctx = b.new_context(viewport={'width': 400, 'height': 820}); pg = ctx.new_page()
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    v = lambda a: pg.get_attribute('#aneis [data-anel=%s]' % a, 'data-v')
    t = lambda a: pg.inner_text('#aneis [data-anel=%s]' % a)
    pg.goto(B + 'index.html'); pg.wait_for_timeout(400)
    assert pg.locator('#aneis').is_visible() and pg.locator('#aneis .anel').count() == 3
    assert '0 de 10' in t('meta') and '–' in t('acertos') and '0 dias' in t('seq'), (t('meta'), t('acertos'), t('seq'))
    assert v('meta') == '0'
    m = {'goal': 10, 'day': dk(hoje), 'n': 6, 'ok': 3, 'met': [dk(hoje - um), dk(hoje - 2 * um)]}
    pg.evaluate("m=>localStorage.setItem('eletriz:meta',JSON.stringify(m))", m)
    pg.goto('about:blank'); pg.goto(B + 'index.html'); pg.wait_for_timeout(400)
    assert v('meta') == '0.6' and '6 de 10' in t('meta'), (v('meta'), t('meta'))
    assert '50%' in t('acertos') and v('acertos') == '0.5'
    assert '2 dias' in t('seq') and abs(float(v('seq')) - 2 / 7) < 0.01, (t('seq'), v('seq'))
    cor = lambda a: pg.evaluate(f"getComputedStyle(document.querySelector('#aneis [data-anel={a}] .af')).stroke")
    ref = lambda n: pg.evaluate(f"(()=>{{const d=document.createElement('i');d.style.color='var(--{n})';document.body.append(d);const c=getComputedStyle(d).color;d.remove();return c}})()")
    assert cor('meta') == ref('roxo') and cor('acertos') == ref('ouro') and cor('seq') == ref('menta')
    # dia novo: meta e acertos zeram, sequência segue
    m['day'] = dk(hoje - um)
    pg.evaluate("m=>localStorage.setItem('eletriz:meta',JSON.stringify(m))", m)
    pg.goto('about:blank'); pg.goto(B + 'index.html'); pg.wait_for_timeout(400)
    assert '0 de 10' in t('meta') and '–' in t('acertos') and '2 dias' in t('seq'), (t('meta'), t('acertos'), t('seq'))
    pg.click('#aneis [data-anel=meta]'); pg.wait_for_timeout(300)
    assert pg.locator('#desemp').is_visible(), 'tocar o quadro abre Desempenho'
    # responder conta o acerto do dia
    pg.goto(B + 'index.html?q=termo'); pg.wait_for_timeout(600); pg.click('#go'); pg.wait_for_timeout(300)
    if pg.locator('#num').count(): pg.fill('#num', '1'); pg.click('#nsend')
    else: pg.locator('#opts .opt').nth(0).click()
    pg.wait_for_timeout(200)
    mm = pg.evaluate("JSON.parse(localStorage.getItem('eletriz:meta'))")
    assert mm['n'] == 1 and mm['ok'] in (0, 1), mm
    print('erros', errs); assert not errs; b.close()
