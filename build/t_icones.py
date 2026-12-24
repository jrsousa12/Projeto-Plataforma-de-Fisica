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
# a interface não usa mais emojis (as medalhas do resultado e do ranking ficam até a fase 5)
PERMITIDOS = {'app-resultado.js': set('🏆🥇🥈🥉📚')}
for f in [RAIZ + 'index.html', RAIZ + 'script.js'] + glob.glob(RAIZ + 'app-*.js'):
    achados = set(re.findall('[\U0001F300-\U0001FAFF\u2600-\u27BF]', open(f, encoding='utf-8').read())) - PERMITIDOS.get(os.path.basename(f), set())
    assert not achados, (os.path.basename(f), ''.join(sorted(achados)))
# nem nos .css (content:"…"); ficam só ✓ ✕ ✎ (sinais de texto)
for f in glob.glob(RAIZ + '*.css'):
    for m in re.finditer(r'content:"([^"]*)"', open(f, encoding='utf-8').read()):
        resto = set(re.findall('[\U0001F300-\U0001FAFF\u2300-\u23FF\u2600-\u27BF]', m.group(1))) - set('✓✕✎')
        assert not resto, (os.path.basename(f), m.group(0))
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
    assert pg.locator('svg.ic').count() > 0, 'nenhum ícone na tela inicial'
    assert pg.locator('#landing [data-q] .tic svg.ic').count() == 7, 'ícone em cada cartão de assunto'
    assert pg.locator('.hero h1 svg.ic').count() == 1, 'ícone no título'
    pg.goto(B + 'index.html?q=eletro'); pg.wait_for_timeout(500)
    assert pg.locator('.hero h1 svg.ic').count() == 1 and 'Eletrostática' in pg.inner_text('.hero h1'), 'ícone no título do assunto'
    pg.locator('#go').click(); pg.wait_for_timeout(400)
    for _ in range(12):
        if pg.locator('#end:not(.hidden)').count(): break
        if pg.locator('#num').count(): pg.locator('#num').fill('1'); pg.locator('#nsend').click()
        else: pg.locator('#opts .opt').nth(0).click()
        pg.wait_for_timeout(120)
        if pg.locator('#next:not(.hidden)').count(): pg.locator('#next').click(); pg.wait_for_timeout(120)
    pg.wait_for_timeout(800)
    assert pg.locator('#end:not(.hidden)').count() == 1, 'rodada não terminou'
    print('ícones:', len(nomes), '| erros', errs); assert not errs; b.close()
