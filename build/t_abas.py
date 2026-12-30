"""Barra com 4 abas (app-abas.js) e aba Perfil (app-perfil-aba.js): funciona na tela de escolha e dentro de um
assunto, no site e no arquivo único em prévia sem endereço; sai o Menu; botão voltar respeita as abas."""
import html, os, time
from playwright.sync_api import sync_playwright
from navegador import abrir, B

ABAS = ['inicio', 'revisar', 'desempenho', 'perfil']
UNICO = os.path.abspath('saida/quiz-arquivo-unico.html')


def barra(f):
    return [b.get_attribute('data-aba') for b in f.locator('#bnav button[data-aba]').all() if b.is_visible()]


def perfil_ok(f, onde):
    f.locator('#bnav [data-aba=perfil]').click(); time.sleep(0.35)
    assert f.locator('#perfil').is_visible(), onde + ': Perfil não abriu'
    for i in ('#nick', '#snd', '#fz', '#th', '#fonte', '#perfil [data-g="20"]'):
        assert f.locator(i).is_visible(), (onde, i)


with sync_playwright() as p:
    b = abrir(p); errs = []
    def nova(**kw):
        pg = b.new_page(viewport={'width': 400, 'height': 820}, **kw)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        return pg
    # 1) tela de escolha, no site
    pg = nova(); pg.goto(B + 'index.html'); pg.wait_for_timeout(500)
    assert barra(pg) == ABAS, barra(pg)
    assert pg.locator('#mnu').count() == 0, 'o Menu deveria ter saído'
    assert pg.locator('#bnav [data-aba=inicio]').get_attribute('aria-current') == 'page'
    perfil_ok(pg, 'escolha')
    assert pg.locator('#bnav [data-aba=perfil]').get_attribute('aria-current') == 'page'
    pg.fill('#nick', 'Onda Curiosa'); pg.locator('#nick').blur()
    assert pg.evaluate("JSON.parse(localStorage.getItem('eletriz:nick'))") == 'Onda Curiosa'
    pg.click('#th'); assert pg.evaluate("document.documentElement.dataset.theme") in ('dark', 'light')
    pg.click('#perfil [data-g="20"]'); assert pg.evaluate("JSON.parse(localStorage.getItem('eletriz:meta')).goal") == 20
    pg.go_back(); pg.wait_for_timeout(300)
    assert pg.locator('#landing').is_visible() and not pg.locator('#perfil').is_visible(), 'voltar deveria ir à escolha'
    h0 = pg.evaluate('history.length')
    for _ in range(3): pg.locator('#bnav [data-aba=inicio]').click(); pg.wait_for_timeout(80)
    assert pg.evaluate('history.length') == h0, 'tocar Início no Início enche o histórico'
    for a in ('revisar', 'desempenho'):
        pg.locator('#bnav [data-aba=%s]' % a).click(); pg.wait_for_timeout(250)
        assert pg.locator('#bnav [data-aba=%s]' % a).get_attribute('aria-current') == 'page', a
    pg.close()
    # 2) dentro de um assunto
    pg = nova(); pg.goto(B + 'index.html?q=termo'); pg.wait_for_timeout(600)
    assert barra(pg) == ABAS and pg.locator('#home').is_visible()
    perfil_ok(pg, 'assunto')
    pg.locator('#bnav [data-aba=inicio]').click(); pg.wait_for_timeout(300)
    assert pg.locator('#home').is_visible() and not pg.locator('#perfil').is_visible()
    pg.locator('#bnav [data-aba=perfil]').click(); pg.wait_for_timeout(250)
    pg.go_back(); pg.wait_for_timeout(300)
    assert pg.locator('#home').is_visible(), 'voltar do Perfil deveria ir ao assunto'
    pg.click('#go'); pg.wait_for_timeout(400)
    assert barra(pg) == [], 'a barra deveria sumir durante a rodada'
    pg.go_back(); pg.wait_for_timeout(300)
    assert pg.locator('#exitq').is_visible(), 'voltar na rodada deveria perguntar "Sair do quiz?"'
    pg.close()
    # 3) arquivo único numa prévia sem endereço (iframe com sandbox, como no claude.ai)
    s = open(UNICO, encoding='utf-8').read()
    w = os.path.abspath('wrap_abas.html')
    open(w, 'w', encoding='utf-8').write('<!doctype html><iframe id="f" style="width:400px;height:820px" sandbox="allow-scripts allow-modals" srcdoc="' + html.escape(s, quote=True) + '"></iframe>')
    pg = nova(); pg.goto('file://' + w); pg.wait_for_timeout(1200)
    f = pg.frame_locator('#f')
    assert barra(f) == ABAS, barra(f)
    perfil_ok(f, 'prévia')
    f.locator('#bnav [data-aba=inicio]').click(); pg.wait_for_timeout(250)
    f.locator('#sugestao button').click(); pg.wait_for_timeout(800)
    assert f.locator('#home').is_visible() and 'Eletrostática' in f.locator('.hero h1').inner_text(), 'Sugestão na prévia abre o assunto sem recarregar'
    perfil_ok(f, 'prévia no assunto')
    pg.close(); os.remove(w)
    # 4) transições: aba esmaece; ir mais fundo desliza da direita; voltar desliza da esquerda
    cls = lambda pg, s: pg.get_attribute(s, 'class') or ''
    pg = nova(); pg.goto(B + 'index.html'); pg.wait_for_timeout(400)
    pg.click('#bnav [data-aba=revisar]'); pg.wait_for_timeout(80)
    assert 'tr-aba' in cls(pg, '#revisar'), cls(pg, '#revisar')
    pg.goto(B + 'index.html?q=termo'); pg.wait_for_timeout(600)
    pg.click('#prof summary'); pg.click('#sopen'); pg.wait_for_timeout(80)  # lista fica em Para o professor
    assert 'tr-fundo' in cls(pg, '#sheet'), cls(pg, '#sheet')
    pg.go_back(); pg.wait_for_timeout(200)
    assert 'tr-volta' in cls(pg, '#home'), cls(pg, '#home')
    pg.click('#go'); pg.wait_for_timeout(80)
    assert 'tr-fundo' in cls(pg, '#quiz'), cls(pg, '#quiz')
    pg.close()
    pg = nova(reduced_motion='reduce'); pg.goto(B + 'index.html'); pg.wait_for_timeout(400)
    pg.click('#bnav [data-aba=perfil]'); pg.wait_for_timeout(80)
    assert pg.evaluate("getComputedStyle(document.getElementById('perfil')).animationName") == 'none'
    pg.close()
    print('erros', errs); assert not errs; b.close()
