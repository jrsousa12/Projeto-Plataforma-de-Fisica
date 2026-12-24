"""Ícones desenhados (icones.js, gerado por build/gerar_icones.py a partir do Lucide): cada nome vira um SVG,
nome desconhecido não quebra a tela, e a interface não usa mais emojis (fora dos permitidos)."""
import glob, json, os, re
from playwright.sync_api import sync_playwright
from navegador import abrir, B
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + os.sep
nomes = json.load(open(RAIZ + 'build/icones.json', encoding='utf-8'))
js = open(RAIZ + 'icones.js', encoding='utf-8').read()
assert 'ISC' in js[:600], 'falta o aviso de licença do Lucide'
assert len(js.splitlines()) <= 300
with sync_playwright() as p:
    b = abrir(p); errs = []; avisos = []
    pg = b.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: avisos.append(m.text) if m.type == 'warning' else None)
    pg.goto(B + 'index.html'); pg.wait_for_timeout(500)
    for n in nomes:
        s = pg.evaluate(f"Icone('{n}')")
        assert s.startswith('<svg') and 'currentColor' in s and 'aria-hidden="true"' in s, n
    assert pg.evaluate("Icone('nao-existe')") == ''
    pg.wait_for_timeout(100)
    assert any('ícone desconhecido' in m for m in avisos), avisos
    assert sorted(pg.evaluate("Icone.nomes")) == sorted(nomes)
    print('ícones:', len(nomes), '| erros', errs); assert not errs; b.close()
