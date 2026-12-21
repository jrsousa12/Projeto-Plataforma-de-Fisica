from playwright.sync_api import sync_playwright
from navegador import abrir
with sync_playwright() as p:
    b=abrir(p)
    pg=b.new_page(viewport={'width':400,'height':820}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    def st(): return pg.evaluate('()=>[document.documentElement.className,document.documentElement.getAttribute("data-theme"),document.documentElement.getAttribute("data-pal")]')
    pg.goto('http://localhost:8123/index.html'); pg.wait_for_timeout(400)
    nav_vis=pg.locator('#navb').is_visible()
    print('landing antes',st(),'nav visível',nav_vis)
    assert pg.locator('#landing').is_visible() and not nav_vis, f'landing={pg.locator("#landing").is_visible()} nav_vis={nav_vis}'
    pg.evaluate("document.getElementById('mnu').getAttribute('aria-expanded')==='false'&&document.getElementById('mnu').click()"); pg.click('#fz'); pg.click('#th'); pg.click('#pal'); st_land=st(); print('landing depois',st_land)
    pg.click('[data-q=fluidos]'); pg.wait_for_timeout(500)
    assert st()==st_land and pg.locator('#back').is_visible() and not pg.locator('#homebtn').is_visible()
    print('apos boot',st(),'voltar visível',pg.locator('#back').is_visible(),'início oculto',not pg.locator('#homebtn').is_visible())
    pg.click('#textopen'); pg.wait_for_timeout(200)
    assert pg.locator('#textos').is_visible() and not pg.locator('#home').is_visible()
    assert pg.locator('#txtfiltros [aria-pressed=true]').get_attribute('data-quiz')=='fluidos'
    assert pg.locator('#txtresultados .txt-vazio').is_visible()
    pg.fill('#txtbusca','pressão'); pg.click('#txtfiltros [data-quiz=todos]')
    assert pg.locator('#txtresultados .txt-vazio').is_visible()
    pg.locator('#bnav [data-v=textos]').click(); pg.wait_for_timeout(100)
    assert pg.locator('#textos').is_visible()
    pg.click('#back'); pg.wait_for_timeout(200)
    assert pg.locator('#home').is_visible()
    pg.evaluate("document.getElementById('mnu').getAttribute('aria-expanded')==='false'&&document.getElementById('mnu').click()"); pg.click('#fz'); pg.click('#th'); pg.click('#pal'); st_quiz=st(); print('no quiz',st_quiz)
    pg.screenshot(path='/tmp/home_back.png')
    pg.click('#go'); pg.wait_for_timeout(300); print('em jogo: início visível',pg.locator('#homebtn').is_visible())
    assert pg.locator('#homebtn').is_visible()
    pg.click('#back'); pg.wait_for_timeout(200); print('modal sair:',pg.locator('#exitq:not(.hidden)').count())
    assert pg.locator('#exitq:not(.hidden)').count()==1
    pg.goto('about:blank'); pg.goto('http://localhost:8123/index.html?q=eletro'); pg.wait_for_timeout(400)
    print('reabrir persiste',st()); assert st()==st_quiz
    pg.click('#back'); pg.wait_for_timeout(500)
    print('voltar -> landing:',pg.locator('#landing').is_visible(),pg.url)
    assert pg.locator('#landing').is_visible()
    print('erros',errs); b.close()
    assert not errs, f'erros={errs}'
