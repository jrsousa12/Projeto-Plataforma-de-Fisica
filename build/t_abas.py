"""Abas do topo (Quiz, Laboratório, Textos) e tela inicial: app-navegacao.js, estilo-abas.css, app-escolha.js.
Confere: a lista de assuntos aparece; as abas trocam de tela e acendem certo; o resultado final aparece
no fim da rodada; Laboratório/Textos funcionam já na tela inicial; nenhum erro no console."""
from playwright.sync_api import sync_playwright
from navegador import abrir, B

with sync_playwright() as p:
    b = abrir(p)
    pg = b.new_page(viewport={'width': 412, 'height': 900}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    acesa = lambda: [t for t in ('quiz', 'lab', 'textos') if pg.get_attribute('#tab-' + t, 'aria-pressed') == 'true']

    # 1. tela inicial: lista de assuntos visível, sem mensagem de erro falsa, aba Quiz acesa
    pg.goto(B + 'index.html'); pg.wait_for_timeout(800)
    assert pg.locator('#landing').is_visible(), 'lista de assuntos invisível (tela vazia)'
    assert pg.locator('#landing [data-q]').count() >= 7 and pg.locator('#landing [data-q]').first.is_visible()
    assert pg.locator('#landing .msg.no').count() == 0, 'mensagem de erro na tela inicial'
    assert acesa() == ['quiz'], acesa()

    # 2. Laboratório na tela inicial: abre o laboratório já na aba pedida
    pg.click('#tab-lab'); pg.wait_for_timeout(1500)
    assert pg.locator('#lab').is_visible() and pg.locator('#lab .lab-areas').count(), 'laboratório não abriu pela aba'
    assert acesa() == ['lab'], acesa()

    # 3. depois de escolhido o quiz: Textos, Quiz e de novo Laboratório
    pg.click('#tab-textos'); pg.wait_for_timeout(300)
    assert pg.locator('#textos').is_visible() and pg.locator('#lab').is_hidden() and acesa() == ['textos']
    pg.click('#tab-quiz'); pg.wait_for_timeout(300)
    assert pg.locator('#home').is_visible() and pg.locator('#textos').is_hidden() and acesa() == ['quiz']
    pg.click('#tab-lab'); pg.wait_for_timeout(300)
    assert pg.locator('#lab').is_visible() and acesa() == ['lab']
    pg.locator('#bnav [data-v="home"]').click(); pg.wait_for_timeout(300)
    assert pg.locator('#home').is_visible() and acesa() == ['quiz'], 'barra de baixo não volta ao início'

    # 4. rodada inteira: o resultado final aparece
    pg.click('#go'); pg.wait_for_timeout(300); n = 0
    while pg.locator('#end:not(.hidden)').count() == 0 and n < 30:
        n += 1
        if pg.locator('#num').is_visible(): pg.fill('#num', '1'); pg.click('#nsend')
        else: pg.locator('#opts .opt').first.click()
        pg.wait_for_timeout(120)
        if pg.locator('#next:not(.hidden)').count(): pg.click('#next'); pg.wait_for_timeout(120)
    pg.wait_for_timeout(900)
    assert pg.locator('#end').is_visible(), 'resultado final não aparece no fim da rodada'
    assert acesa() == ['quiz'], acesa()

    # 5. Textos na tela inicial (com ?q= limpo)
    pg.goto(B + 'index.html'); pg.wait_for_timeout(800)
    pg.click('#tab-textos'); pg.wait_for_timeout(1500)
    assert pg.locator('#textos').is_visible() and acesa() == ['textos'], 'Textos não abriu pela aba da tela inicial'

    assert not errs, errs
    b.close()
print('t_abas: ok')
