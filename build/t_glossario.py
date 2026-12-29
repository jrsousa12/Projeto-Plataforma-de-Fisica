"""Glossário nas lições (app-glossario.js + glossario-<quiz>.js): conferência do conteúdo (fonte confiável, definição curta,
termo presente em alguma lição) e, no navegador, o sublinhado, a caixa com a definição e as regras (1ª vez por tela,
maiúscula em "Ohm", nada dentro das alternativas). Rodar: cd build && python3 t_glossario.py"""
import glob, json, os, re, subprocess, sys
from playwright.sync_api import sync_playwright
from navegador import abrir, B

ERR = []
def ck(c, m):
    if not c: ERR.append(m); print('FALHOU:', m)
RAIZ = os.path.dirname(os.path.abspath(__file__)) + '/..'
FONTES = ('https://www.todamateria.com.br/', 'https://www.infoescola.com/', 'https://www.if.usp.br/', 'https://fep.if.usp.br/')

def erros_glossario(G, texto):
    e, vistos = [], set()
    for g in G:
        if not str(g.get('fonte', '')).startswith(FONTES): e.append('%s: fonte fora da lista confiável' % g.get('t'))
        if not g.get('d') or len(g['d']) > 220: e.append('%s: definição vazia ou longa' % g.get('t'))
        if not g.get('v'): e.append('%s: sem formas no texto' % g.get('t'))
        for v in g.get('v', []):
            if v.lower() in vistos: e.append('forma repetida: %s' % v)
            vistos.add(v.lower())
        if not any(re.search(r'(?<!\w)' + re.escape(v) + r'(?!\w)', texto, 0 if g.get('cs') else re.I) for v in g.get('v', [])):
            e.append('%s: não aparece em nenhuma lição' % g.get('t'))
    return e

# 0) conteúdo de todos os glossario-*.js
for arq in sorted(glob.glob(RAIZ + '/glossario-*.js')):
    q = os.path.basename(arq)[10:-3]
    js = ('const w={};w.window=w;const vm=require("vm"),fs=require("fs");vm.createContext(w);'
          'for(const f of process.argv.slice(1))vm.runInContext(fs.readFileSync(f,"utf8"),w);'
          'console.log(JSON.stringify({G:w.GLOSSARIO[%r],L:w.LICOES[%r]}))' % (q, q))
    d = json.loads(subprocess.check_output(['node', '-e', js, RAIZ + '/licao-%s.js' % q, arq], text=True))
    ee = erros_glossario(d['G'], re.sub(r'\[\[|\]\]', '', json.dumps(d['L'], ensure_ascii=False)))
    ck(not ee, '%s: %s' % (os.path.basename(arq), ee[:4]))
ruim = [{'t': 'X', 'v': ['palavra que não existe'], 'd': '', 'fonte': 'https://x.com'}]
ck(len(erros_glossario(ruim, 'texto')) == 3, 'conferência pega fonte, definição vazia e termo ausente')

with sync_playwright() as p:
    b = abrir(p); errs = []
    pg = b.new_page(viewport={'width': 400, 'height': 820})
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(B + 'index.html?q=edin'); pg.wait_for_timeout(700)
    def licao(a):
        pg.locator('#licopen').click(); pg.locator('#licao .tema-item[data-a="%s"]' % a).click(); pg.locator('#temaaprender').click(); pg.wait_for_timeout(100)
    def glos(): return pg.locator('#licao .lic-tela .glo').all_inner_texts()
    licao('cr')
    g = glos()
    ck('elétrons livres' in g and 'corrente elétrica' in g, 'tela 1 sublinha elétrons livres e corrente elétrica: %s' % g)
    ck(len(g) == len({x.lower() for x in g}), 'cada termo só uma vez por tela: %s' % g)
    bt = pg.locator('#licao .glo', has_text='elétrons livres')
    bt.click(); pg.wait_for_timeout(60)
    box = pg.locator('#licao .glo-box')
    ck(box.is_visible() and 'Elétrons livres:' in box.inner_text() and bt.get_attribute('aria-expanded') == 'true', 'tocar abre a definição')
    bt.click(); pg.wait_for_timeout(60)
    ck(pg.locator('#licao .glo-box').count() == 0 and bt.get_attribute('aria-expanded') == 'false', 'tocar de novo fecha')
    # coulomb com potência de 10 em <sup>
    pg.locator('#licprox').click(); pg.wait_for_timeout(60)
    pg.locator('#licao .glo', has_text='coulomb').first.click(); pg.wait_for_timeout(60)
    ck(pg.locator('#licao .glo-box sup').count() == 1, 'definição do coulomb mostra 10 elevado a −19')
    # exercício guiado: nada sublinhado dentro das alternativas
    for _ in range(6): pg.locator('#licprox').click() if pg.locator('#licprox').is_enabled() else None
    ck(pg.locator('#licao .lic-alt .glo').count() == 0, 'nada sublinhado dentro das alternativas')
    pg.keyboard.press('Escape'); pg.wait_for_timeout(250)
    # "1ª lei de Ohm" (nome do cientista) não vira a unidade ohm
    licao('ro'); pg.locator('#licprox').click(); pg.wait_for_timeout(60)
    t = pg.locator('#licao .lic-tela').inner_html()
    ck('lei de Ohm' in pg.locator('#licao .lic-tela').inner_text() and '>Ohm</button>' not in t, '"Ohm" do nome do cientista fica sem sublinhado')
    ck('ôhmicos' in glos(), 'ôhmicos sublinhado: %s' % glos())
    pg.keyboard.press('Escape'); pg.wait_for_timeout(250)
    # gerador: "resistência interna" ganha da "resistência" sozinha
    licao('ge')
    achou = False
    for _ in range(8):
        if 'resistência interna' in glos(): achou = True; break
        if not pg.locator('#licprox').count() or not pg.locator('#licprox').is_enabled(): break
        pg.locator('#licprox').click(); pg.wait_for_timeout(50)
    ck(achou, 'resistência interna sublinhada como um termo só')
    ck(not errs, 'sem erro na página: %s' % errs[:2])
    b.close()

print('OK' if not ERR else 'FALHAS: %d' % len(ERR)); sys.exit(1 if ERR else 0)
