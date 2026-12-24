from playwright.sync_api import sync_playwright
from navegador import abrir
with sync_playwright() as p:
    b=abrir(p)
    pg=b.new_page(viewport={'width':400,'height':820}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    def st(): return pg.evaluate('()=>[document.documentElement.className,document.documentElement.getAttribute("data-theme"),document.documentElement.getAttribute("data-pal")]')
    pg.goto('http://localhost:8123/index.html'); pg.wait_for_timeout(400)
    print('landing antes',st(),'nav visível',pg.locator('#navb').is_visible())
    pg.click('#bnav [data-aba=perfil]'); pg.click('#fz'); pg.click('#th'); print('landing depois',st())
    pg.click('#bnav [data-aba=inicio]'); pg.click('[data-q=fluidos]'); pg.wait_for_timeout(500)
    print('apos boot',st(),'voltar visível',pg.locator('#back').is_visible(),'início oculto',not pg.locator('#homebtn').is_visible())
    pg.click('#bnav [data-aba=perfil]'); pg.click('#fz'); pg.click('#th'); print('no quiz',st()); pg.click('#bnav [data-aba=inicio]')
    pg.click('#textopen'); pg.wait_for_timeout(200)
    assert pg.locator('#textos').is_visible() and not pg.locator('#home').is_visible()
    assert pg.locator('#txtfiltros [aria-pressed=true]').get_attribute('data-quiz')=='fluidos'
    assert pg.locator('#txtresultados .txt-vazio').is_visible()
    pg.fill('#txtbusca','pressão'); pg.click('#txtfiltros [data-quiz=todos]')
    assert pg.locator('#txtresultados .txt-vazio').is_visible()
    pg.click('#back'); pg.wait_for_timeout(200)
    assert pg.locator('#home').is_visible()
    pg.screenshot(path='/tmp/home_back.png')
    pg.click('#go'); pg.wait_for_timeout(300); print('em jogo: início visível',pg.locator('#homebtn').is_visible())
    assert pg.locator('#homebtn').is_visible()
    pg.click('#back'); pg.wait_for_timeout(200); print('modal sair:',pg.locator('#exitq:not(.hidden)').count())
    assert pg.locator('#exitq:not(.hidden)').count()==1
    pg.goto('about:blank'); pg.goto('http://localhost:8123/index.html?q=eletro'); pg.wait_for_timeout(400)
    print('reabrir persiste',st())
    pg.click('#back'); pg.wait_for_timeout(500)
    print('voltar -> landing:',pg.locator('#landing').is_visible(),pg.url)
    # paletas removidas: quem tinha 'floresta' abre na identidade única, sem erro
    pg2=b.new_page(); pg2.on('pageerror',lambda e:errs.append(str(e)))
    pg2.add_init_script("localStorage.setItem('eletriz:pal',JSON.stringify('floresta'))")
    pg2.goto('http://localhost:8123/index.html'); pg2.wait_for_timeout(500)
    assert pg2.evaluate("document.documentElement.hasAttribute('data-pal')") is False
    assert pg2.query_selector('#pal') is None
    assert pg2.evaluate("localStorage.getItem('eletriz:pal')") is None
    import glob,os
    raiz=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    for f in glob.glob(raiz+'/*.css')+glob.glob(raiz+'/*.js')+glob.glob(raiz+'/*.html'):
        assert 'data-pal' not in open(f,encoding='utf-8').read(), f
    print('erros',errs); assert not errs; b.close()
