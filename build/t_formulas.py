"""Fichas de fórmulas (app-formulas.js + formulas-<quiz>.js): conferência do conteúdo (temas, letras com unidade,
tamanhos, fonte confiável), botão Fórmulas, ficha por tema e as fórmulas no Lembrar do tema.
Rodar: cd build && python3 t_formulas.py"""
import glob, json, os, subprocess, sys
from playwright.sync_api import sync_playwright
from navegador import abrir, B

ERR = []
def ck(c, m):
    if not c: ERR.append(m); print('FALHOU:', m)
RAIZ = os.path.dirname(os.path.abspath(__file__)) + '/..'
FONTES = ('https://www.todamateria.com.br/', 'https://www.infoescola.com/', 'https://www.if.usp.br/', 'https://fep.if.usp.br/')
LIM = {'nome': 50, 'eq': 90, 'uso': 200, 'nota': 220}

def erros_ficha(F, areas):
    e = []
    for a, T in F.items():
        if a not in areas: e.append('tema %s não existe no assunto' % a); continue
        if not str(T.get('fonte', '')).startswith(FONTES): e.append('%s: fonte fora da lista confiável' % a)
        if not T.get('f') and not T.get('nota'): e.append('%s: sem fórmula nem nota' % a)
        if len(T.get('nota', '')) > LIM['nota']: e.append('%s: nota longa' % a)
        for f in T.get('f', []):
            for c in ('nome', 'eq', 'uso'):
                if not f.get(c): e.append('%s: fórmula sem %s' % (a, c))
                elif len(f[c]) > LIM[c]: e.append('%s: %s longo (%d)' % (a, c, len(f[c])))
            L = f.get('letras') or []
            if not L: e.append('%s: %s sem letras' % (a, f.get('nome')))
            for l in L:
                if len(l) != 3 or not all(str(x).strip() for x in l): e.append('%s: letra incompleta %r (símbolo, o que é, unidade)' % (a, l))
    for a in areas:
        if a not in F: e.append('tema %s sem ficha' % a)
    return e

# 0) conteúdo de todos os formulas-*.js
for arq in sorted(glob.glob(RAIZ + '/formulas-*.js')):
    q = os.path.basename(arq)[9:-3]
    js = ('const w={};w.window=w;const vm=require("vm"),fs=require("fs");vm.createContext(w);'
          'for(const f of process.argv.slice(1))vm.runInContext(fs.readFileSync(f,"utf8"),w);'
          'console.log(JSON.stringify({F:w.FORMULAS[%r],A:w.QUIZZES[%r].areas}))' % (q, q))
    d = json.loads(subprocess.check_output(['node', '-e', js, RAIZ + '/quiz-%s.js' % q, arq], text=True))
    ee = erros_ficha(d['F'], d['A'])
    ck(not ee, '%s: %s' % (os.path.basename(arq), ee[:4]))
# a conferência recusa conteúdo ruim
ruim = {'zz': {'fonte': 'https://x.com', 'f': [{'nome': 'A', 'eq': 'a = b', 'uso': 'x', 'letras': [['a', 'coisa', '']]}]}}
r = erros_ficha(ruim, {'zz': 'Z', 'yy': 'Y'})
ck(len(r) == 3, 'conferência pega fonte, unidade vazia e tema sem ficha: %r' % r)

with sync_playwright() as p:
    b = abrir(p); errs = []
    def novo(url):
        pg = b.new_page(viewport={'width': 400, 'height': 820})
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(B + url); pg.wait_for_timeout(700); return pg
    pg = novo('index.html?q=edin')
    bt = pg.locator('#formopen')
    ck(bt.is_visible(), 'edin: botão Fórmulas aparece')
    bt.click(); pg.wait_for_timeout(150)
    ck(pg.locator('#licao .fo-tema').count() == 10, 'ficha com os 10 temas: %d' % pg.locator('#licao .fo-tema').count())
    t = pg.locator('#licao').inner_text()
    ck('U = R · i' in t and '3,6 × 10' in t and 'Fonte: todamateria.com.br' in t, 'ficha mostra fórmulas e fonte')
    ck(pg.locator('#licao .fo-eq sub').count() >= 1, 'índices viram subscrito')
    pg.keyboard.press('Escape'); pg.wait_for_timeout(250)
    ck(not pg.locator('#licao').is_visible() and pg.evaluate('document.activeElement && document.activeElement.id') == 'formopen', 'Esc fecha e o foco volta a Fórmulas')
    # Lembrar do tema: resumo e fórmulas (rm: só nota)
    pg.locator('#licopen').click(); pg.locator('#licao .tema-item[data-a="pe"]').click(); pg.wait_for_timeout(100)
    ck('Resumo e fórmulas' in pg.locator('#temalembrar').inner_text(), 'Lembrar anuncia resumo e fórmulas')
    pg.locator('#temalembrar').click(); pg.wait_for_timeout(100)
    t = pg.locator('#licao').inner_text()
    ck('Resumo' in t and 'P = U · i' in t and pg.locator('#licao .fo-card').count() == 3, 'Lembrar mostra resumo e as 3 fórmulas de potência')
    pg.locator('#licvolta').click(); pg.locator('#licvolta').click(); pg.wait_for_timeout(80)
    pg.locator('#licao .tema-item[data-a="rm"]').click(); pg.locator('#temalembrar').click(); pg.wait_for_timeout(100)
    ck('por partes' in pg.locator('#licao').inner_text(), 'tema sem fórmula nova mostra a nota')
    pg.close()
    # assunto sem ficha: botão escondido; Lembrar continua apagado sem lição
    pg = novo('index.html?q=mec')
    ck(not pg.locator('#formopen').is_visible(), 'mec: sem ficha, botão escondido')
    pg.locator('#licopen').click(); pg.locator('#licao .tema-item').first.click(); pg.wait_for_timeout(100)
    ck(pg.locator('#temalembrar').is_disabled(), 'mec: Lembrar apagado')
    ck(not errs, 'sem erro na página: %s' % errs[:2])
    b.close()

print('OK' if not ERR else 'FALHAS: %d' % len(ERR)); sys.exit(1 if ERR else 0)
