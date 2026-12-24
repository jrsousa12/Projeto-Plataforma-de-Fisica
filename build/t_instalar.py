"""Instalar o app (app-instalar.js): seção no Perfil igual aos outros apps do dono: dica sem o pedido do navegador,
botão "Instalar na tela inicial" quando o navegador oferece (beforeinstallprompt), aviso depois de instalar,
chave de tela cheia guardada no aparelho."""
from playwright.sync_api import sync_playwright
from navegador import abrir, B

with sync_playwright() as p:
    b = abrir(p); errs = []
    pg = b.new_page(viewport={'width': 400, 'height': 820})
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(B + 'index.html'); pg.wait_for_timeout(500)
    pg.click('#bnav [data-aba=perfil]'); pg.wait_for_timeout(300)
    assert pg.locator('#pinst').is_visible(), 'seção Instalar o app no Perfil'
    assert pg.locator('#instbtn').count() == 0 and 'Instalar app' in pg.inner_text('#pinst'), 'sem pedido: dica do menu'
    # o navegador oferece a instalação
    pg.evaluate("""()=>{const e=new Event('beforeinstallprompt');window.__pediu=0;e.prompt=()=>{window.__pediu++};
      e.userChoice=Promise.resolve({outcome:'accepted'});window.dispatchEvent(e)}""")
    assert pg.locator('#instbtn').is_visible(), 'botão Instalar na tela inicial'
    assert pg.locator('#instbtn svg').count() == 1, 'ícone desenhado (sem emoji)'
    pg.click('#instbtn'); pg.wait_for_timeout(200)
    assert pg.evaluate('__pediu') == 1 and pg.locator('#instbtn').count() == 0
    assert 'App instalado' in pg.inner_text('#instmsg')
    # tela cheia automática: guardada no aparelho e lembrada ao voltar
    pg.check('#instcheia'); pg.wait_for_timeout(100)
    assert pg.evaluate("localStorage.getItem('eletriz:telacheia')") == '1'
    pg.reload(); pg.wait_for_timeout(500); pg.click('#bnav [data-aba=perfil]'); pg.wait_for_timeout(300)
    assert pg.locator('#instcheia').is_checked(), 'chave lembrada'
    pg.uncheck('#instcheia'); assert pg.evaluate("localStorage.getItem('eletriz:telacheia')") == '0'
    assert not errs, errs
    print('ok: instalar')
    b.close()
