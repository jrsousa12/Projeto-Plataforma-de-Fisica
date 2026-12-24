"""Efeitos (fx.js): botão de som (#snd) persiste preferência, responder com som ligado e movimento reduzido não geram erros."""
from playwright.sync_api import sync_playwright
from navegador import abrir, B

with sync_playwright() as p:
    b = abrir(p)
    errs = []
    ctx = b.new_context(viewport={"width": 400, "height": 820})
    pg = ctx.new_page()
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" and "favicon" not in m.text else None)

    pg.goto(B + "index.html?q=eletro")
    pg.wait_for_timeout(500)
    # o botão de som fica no Perfil (barra de baixo); o som já vem ligado (fx.js)
    pg.click("#bnav [data-aba=perfil]")
    pg.wait_for_timeout(150)
    assert pg.locator("#snd").is_visible(), "#snd deveria estar visível no Perfil"
    pg.click("#snd")
    pg.wait_for_timeout(150)
    assert pg.evaluate("localStorage.getItem('eletriz:snd')") == "false", "preferência de som (desligar) não foi salva"
    pg.click("#snd")
    pg.wait_for_timeout(150)
    assert pg.evaluate("localStorage.getItem('eletriz:snd')") == "true", "preferência de som (ligar) não foi salva"
    pg.click("#bnav [data-aba=inicio]")
    pg.wait_for_timeout(300)

    # Jogar 2 questões com som ligado
    pg.click("#go")
    pg.wait_for_timeout(300)
    for _ in range(2):
        if pg.locator("#num").count():
            pg.locator("#num").fill("1")
            pg.locator("#nsend").click()
        else:
            pg.locator("#opts .opt").first.click()
        pg.wait_for_timeout(120)
        if pg.locator("#next:not(.hidden)").count():
            pg.locator("#next").click()
            pg.wait_for_timeout(120)

    # Movimento reduzido
    ctx2 = b.new_context(viewport={"width": 400, "height": 820}, reduced_motion="reduce")
    pg2 = ctx2.new_page()
    pg2.on("pageerror", lambda e: errs.append(str(e)))
    pg2.goto(B + "index.html?q=eletro")
    pg2.wait_for_timeout(400)
    pg2.click("#go")
    pg2.wait_for_timeout(200)
    if pg2.locator("#opts .opt").count():
        pg2.locator("#opts .opt").first.click()

    b.close()
    assert not errs, f"erros={errs}"
    print("OK: fx.js som, persistência e movimento reduzido sem erros.")
