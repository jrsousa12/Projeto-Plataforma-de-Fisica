"""Identidade do visual premium (estilo-tokens.css): cores da marca, cor de cada assunto, fontes e contraste
no modo claro, no escuro forçado e no escuro que segue o sistema."""
import re
from playwright.sync_api import sync_playwright
from navegador import abrir, B

ASSUNTOS = {'eletro': '#e5a400', 'fluidos': '#0ea5e9', 'termo': '#f97316', 'onda': '#8b5cf6',
            'optica': '#14b8a6', 'mec': '#ef4444', 'edin': '#2563eb'}


def lum(rgb):
    c = [int(x) / 255 for x in re.findall(r'[\d.]+', rgb)[:3]]
    c = [x / 12.92 if x <= 0.03928 else ((x + 0.055) / 1.055) ** 2.4 for x in c]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]


def contraste(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)


with sync_playwright() as p:
    b = abrir(p); errs = []
    for nome, tema, esquema in (('claro', 'light', 'light'), ('escuro', 'dark', 'light'), ('sistema escuro', None, 'dark')):
        pg = b.new_page(color_scheme=esquema); pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.add_init_script("localStorage.setItem('tema'," + ("'%s'" % tema if tema else "''") + ")")
        pg.goto(B + 'index.html'); pg.wait_for_timeout(500)
        if tema: pg.evaluate("document.documentElement.setAttribute('data-theme','%s')" % tema)
        else: pg.evaluate("document.documentElement.removeAttribute('data-theme')")
        v = lambda n: pg.evaluate(f"getComputedStyle(document.documentElement).getPropertyValue('{n}').trim()").lower()
        escuro = esquema == 'dark' or tema == 'dark'
        print(nome, '--bg', v('--bg'), '--ink', v('--ink'))
        assert v('--pri') == '#5b4cf0' and v('--ouro') == '#fbbf24' and v('--menta') == '#34d399' and v('--roxo') == '#8b7cff'
        assert v('--bg') == ('#0e0c22' if escuro else '#f5f4fa'), nome
        assert v('--ink') == ('#eceaff' if escuro else '#17153b'), nome
        assert v('--assunto') == '#5b4cf0', 'fora de um quiz, --assunto é a cor da marca'
        for q, cor in ASSUNTOS.items():
            pg.evaluate("document.documentElement.dataset.quiz='%s'" % q)
            assert v('--assunto') == cor and v('--c-' + q) == cor, (q, v('--assunto'))
            fundo = pg.evaluate("getComputedStyle(document.body).backgroundColor")
            for var in ('--ink', '--acc'):
                cor_txt = pg.evaluate(f"(()=>{{const d=document.createElement('i');d.style.color='var({var})';document.body.append(d);const c=getComputedStyle(d).color;d.remove();return c}})()")
                assert contraste(cor_txt, fundo) >= 4.5, (nome, q, var, cor_txt, fundo)
            # contorno do foco do teclado visível (3:1 sobre o cartão)
            foco = pg.evaluate("(()=>{const b=document.createElement('button');b.className='opt';b.textContent='x';document.querySelector('main').append(b);b.focus({focusVisible:true});const c=getComputedStyle(b).outlineColor;b.remove();return c})()")
            card = pg.evaluate("(()=>{const d=document.createElement('i');d.style.color='var(--card)';document.body.append(d);const c=getComputedStyle(d).color;d.remove();return c})()")
            assert contraste(foco, card) >= 3, (nome, q, 'foco', foco, card)
        pg.evaluate("delete document.documentElement.dataset.quiz")
        corpo = pg.evaluate("getComputedStyle(document.body).fontFamily")
        titulo = pg.evaluate("getComputedStyle(document.querySelector('h1')).fontFamily")
        assert corpo.startswith('"Atkinson'), corpo
        assert titulo.startswith('"Plus Jakarta'), titulo
        pg.close()
    # a pergunta deixa a Georgia
    pg = b.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(B + 'index.html?q=termo'); pg.wait_for_timeout(500); pg.locator('#go').click(); pg.wait_for_timeout(500)
    fq = pg.evaluate("getComputedStyle(document.querySelector('#q')).fontFamily")
    print('pergunta:', fq); assert 'Georgia' not in fq and fq.startswith('"Atkinson')
    print('erros', errs); assert not errs; b.close()
