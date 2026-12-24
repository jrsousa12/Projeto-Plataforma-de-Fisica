"""Editor de questões (editor.html / editor.js): criar, validar, editar, duplicar, ocultar/mostrar, buscar e apagar."""
from playwright.sync_api import sync_playwright
from navegador import abrir, B

with sync_playwright() as p:
    b = abrir(p)
    ctx = b.new_context(viewport={"width": 480, "height": 860})
    errs = []
    pg = ctx.new_page()
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" and "favicon" not in m.text else None)
    pg.on("dialog", lambda d: d.accept())

    pg.goto(B + "editor.html")
    pg.wait_for_timeout(500)

    # 1) Validação de formulário vazio não salva
    pg.click("#enova")
    pg.click("#fs")
    pg.wait_for_timeout(150)
    assert pg.locator(".msg.no").is_visible(), "editor deveria barrar enunciado/alternativas vazias"

    # 2) Criar questão própria
    pg.fill("#fq", "Questão teste CRUD?")
    for i, txt in enumerate(["Opt A", "Opt B", "Opt C", "Opt D"]):
        pg.locator(".fo").nth(i).fill(txt)
    pg.locator("input[name=fa]").nth(1).check()
    pg.fill("#fe", "Explicação teste.")
    pg.click("#fs")
    pg.wait_for_timeout(250)
    assert "Questão teste CRUD?" in pg.inner_text("#v"), "questão criada não apareceu na lista"

    # 3) Busca filtra a questão criada
    pg.fill("#eb", "CRUD")
    pg.wait_for_timeout(150)
    assert pg.locator("#v tr").count() == 1, "busca deveria mostrar apenas 1 linha"

    # 4) Editar questão própria
    pg.click('[data-a="ed"]')
    pg.wait_for_timeout(150)
    pg.fill("#fq", "Questão teste EDITADA?")
    pg.click("#fs")
    pg.wait_for_timeout(250)
    pg.fill("#eb", "")
    pg.wait_for_timeout(150)
    assert "Questão teste EDITADA?" in pg.inner_text("#v"), "edição não foi salva"

    # 5) Apagar questão própria
    pg.click('[data-a="ap"]')
    pg.wait_for_timeout(250)
    assert "Questão teste EDITADA?" not in pg.inner_text("#v"), "questão apagada continuou na lista"

    # 6) Ocultar e Mostrar questão do banco oficial
    pg.fill("#eb", "")
    pg.wait_for_timeout(150)
    oc_btn = pg.locator('[data-a="oc"]').first
    assert oc_btn.inner_text().strip() == "Ocultar"
    oc_btn.click()
    pg.wait_for_timeout(200)
    assert pg.locator('[data-a="oc"]').first.inner_text().strip() == "Mostrar", "não mudou para Mostrar"
    pg.locator('[data-a="oc"]').first.click()
    pg.wait_for_timeout(200)
    assert pg.locator('[data-a="oc"]').first.inner_text().strip() == "Ocultar", "não voltou para Ocultar"

    # 7) Duplicar questão do banco oficial abre formulário preenchido com (cópia)
    pg.locator('[data-a="du"]').first.click()
    pg.wait_for_timeout(150)
    assert "(cópia)" in pg.input_value("#fq"), "duplicar deveria preencher enunciado com (cópia)"

    b.close()
    assert not errs, f"erros={errs}"
    print("OK: editor CRUD, validação, busca, ocultar/mostrar e duplicar verificados.")
