from playwright.sync_api import sync_playwright
from navegador import abrir, B

with sync_playwright() as p:
    browser = abrir(p)
    page = browser.new_page(viewport={"width": 420, "height": 850})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))

    def alterar(seletor, valor):
        page.locator(seletor).evaluate(
            "(el, novo) => { el.value = novo; el.dispatchEvent(new Event('input', { bubbles: true })); }",
            str(valor),
        )

    page.goto(B + "index.html")
    page.wait_for_timeout(300)
    page.click('[data-q="onda"]')
    page.wait_for_selector("#home:not(.hidden)")

    page.click("#labopen")
    page.wait_for_timeout(100)
    assert page.locator("#lab").is_visible()
    assert page.locator("#lab h1").inner_text() == "LAB de Física"
    assert page.locator(".lab-area-botao").count() == 7
    assert [botao.get_attribute("id") for botao in page.locator(".lab-area-botao").all()] == [
        "lab-area-eletro", "lab-area-fluidos", "lab-area-termo", "lab-area-onda",
        "lab-area-optica", "lab-area-mec", "lab-area-edin",
    ]
    assert page.locator("#lab-area-onda").get_attribute("aria-selected") == "true"
    assert page.locator("#lab-onda").evaluate("(canvas) => canvas.getBoundingClientRect().width > 0")

    page.locator("#lab-onda-aba-figuras").click()
    page.wait_for_selector("#lab .lab-cena-opcao")
    assert page.locator("#lab .lab-cena-opcao").count() == 7
    assert page.locator("#lab .fig svg").count() == 1
    page.locator("#lab .lab-cena-opcao").last.click()

    page.locator("#lab-onda-aba-meios").click()
    assert page.locator("#lab canvas[data-meio]").count() == 3
    page.locator("#lab-freq-meios").evaluate(
        "(input) => { input.value = '800'; input.dispatchEvent(new Event('input', { bubbles: true })); }"
    )
    assert page.locator("#lab-freq-meios-valor").inner_text() == "800"

    page.locator("#lab-onda-aba-ressonancia").click()
    page.locator('[data-modo="2"]').click()
    assert page.locator("#lab-nos").inner_text() == "3"
    assert page.locator("#lab-antinodos").inner_text() == "2"

    page.locator("#lab-onda-aba-fenomenos").click()
    page.locator('[data-cenario="trovao"]').click()
    assert "trovão" in page.locator("#lab-fen-texto").inner_text().lower()
    page.locator("#lab-fen-play").click()

    page.locator("#lab-onda-aba-microfone").click()
    assert "não é gravado nem enviado" in page.locator("#lab .lab-explica").inner_text()
    assert page.locator("#lab-mic-iniciar").is_visible()

    for tema in ("eletro", "fluidos", "termo", "optica", "mec", "edin"):
        page.locator("#lab-area-" + tema).click()
        page.locator("#lab-aba-experimento").click()
        assert page.locator("#lab-painel .lab-cartao").is_visible(), "Sem experimento para " + tema
        if tema == "eletro":
            alterar("#lab-distancia", 0.25)
            assert page.locator("#lab-forca-valor").inner_text() == "0,863"
        elif tema == "fluidos":
            alterar("#lab-profundidade", 10)
            assert page.locator("#lab-pressao").inner_text() == "98,0 kPa"
        elif tema == "termo":
            page.locator("#lab-material").select_option("800")
            assert page.locator("#lab-temperatura-final").inner_text() == "32,5 °C"
        elif tema == "optica":
            alterar("#lab-angulo-luz", 50)
            assert page.locator("#lab-ref-resultado").inner_text() == "Reflexão total interna"
        elif tema == "mec":
            alterar("#lab-angulo-lancamento", 30)
            assert page.locator("#lab-alcance").inner_text() == "35,3 m"
        else:
            alterar("#lab-resistencia", 40)
            assert page.locator("#lab-corrente").inner_text() == "0,30 A"

        page.locator("#lab-aba-animacoes").click()
        page.wait_for_function(
            "() => { const el = document.querySelector('#lab-cenas-total'); return el && el.textContent !== 'Carregando animações…'; }"
        )
        assert page.locator("#lab .lab-cena-opcao").count() > 0, "Sem animações para " + tema
        page.locator("#lab .lab-cena-opcao").first.click()
        assert page.locator("#lab .fig svg").count() == 1

    # Diário de sons (app-lab-diario.js): aba do LAB de Ondulatória; fica só no aparelho
    page.click("#lab-area-onda")
    page.click("#lab-onda-aba-diario")
    page.fill("#lab-dsom", "buzina de moto")
    page.select_option("#lab-dalt", "Agudo")
    page.click("#lab-dform button[type=submit]")
    assert "Registro salvo." in page.inner_text("#lab-dmsg")
    assert page.locator("#lab .lab-reg").count() == 1
    assert "buzina de moto" in page.evaluate("localStorage.getItem('onda:diario')")

    # Voltar ao assunto, abrir os Textos explicativos e de novo o Laboratório (botões da tela do assunto)
    page.click("#back")
    page.wait_for_selector("#home:not(.hidden)")
    page.click("#textopen")
    page.wait_for_timeout(100)
    assert page.locator("#textos").is_visible()
    page.click("#back")
    page.wait_for_selector("#home:not(.hidden)")
    page.click("#labopen")
    page.wait_for_timeout(100)
    assert page.locator("#lab").is_visible()
    assert not errors, "Erros JavaScript: " + "; ".join(errors)
    browser.close()
