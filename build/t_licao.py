# Teste da lição em telas (app-licao.js) e conferência do conteúdo (licao-*.js).
# Uso: cd build && ./run2.sh t_licao.py
import sys, json
from playwright.sync_api import sync_playwright
from navegador import abrir, B
ERR = []
def ck(c, m):
    if not c: ERR.append(m); print('FALHOU:', m)

# ---- 0) conferência do conteúdo de todos os licao-*.js (sem navegador) ----
import os, re, glob, subprocess
from urllib.parse import urlparse
RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
JS = ('const fs=require("fs"),vm=require("vm"),w={};w.window=w;vm.createContext(w);'
      'const r=f=>vm.runInContext(fs.readFileSync(f,"utf8"),w);r("figuras-grafico-dados.js");'
      'process.argv.slice(1).forEach(r);console.log(JSON.stringify({L:w.LICOES||{},G:(w.GRAF||[]).map(g=>g.key)}))')
arqs = sorted(glob.glob(os.path.join(RAIZ, 'licao-*.js')))
ck(arqs, 'existe ao menos um licao-*.js')
dados = json.loads(subprocess.run(['node', '-e', JS] + arqs, cwd=RAIZ, capture_output=True, text=True, check=True).stdout)
conf = set(json.load(open(os.path.join(RAIZ, 'build', 'fontes_confiaveis.json'), encoding='utf-8'))['dominios'])
for quiz, lics in dados['L'].items():
    areas = set(re.findall(r'"([a-z]{2})":\s*"', open(os.path.join(RAIZ, 'quiz-%s.js' % quiz), encoding='utf-8').read().split('areas:')[1].split('}')[0]))
    for l in lics:
        nome = '%s/%s' % (quiz, l.get('area'))
        ck(l.get('area') in areas, '%s: área existe no quiz' % nome)
        ck(urlparse(l.get('fonte', '')).netloc.replace('www.', '') in conf, '%s: fonte de site confiável' % nome)
        tipos = [t['tipo'] for t in l['telas']]
        ck(tipos.count('ideia') >= 1 and tipos.count('exemplo') >= 2 and tipos.count('atencao') >= 1 and tipos.count('guiado') >= 1,
           '%s: 1+ ideia, 2+ exemplos, 1+ atenção, 1+ guiado (%s)' % (nome, tipos))
        ck(2 <= len(l.get('resumo', [])) <= 5, '%s: resumo de 2 a 5 frases' % nome)
        for t in l['telas']:
            if t['tipo'] == 'ideia':
                ck(len(t['texto']) <= 320, '%s: ideia com até 320 caracteres (%d)' % (nome, len(t['texto'])))
                ck(not t.get('figura') or t['figura'] in dados['G'], '%s: figura %s existe' % (nome, t.get('figura')))
            if t['tipo'] == 'exemplo':
                ck(all(len(s) <= 160 for s in t['passos']) and t['passos'][-1].startswith('Resposta:'), '%s: passos ≤ 160 e último "Resposta:"' % nome)
            if t['tipo'] == 'guiado':
                ck(len(t['o']) == 4 and t['a'] in (0, 1, 2, 3) and t.get('dica') and t.get('e'), '%s: guiado com 4 alternativas, a, dica, e' % nome)
                ck(all(t['x'][i] for i in range(4) if i != t['a']), '%s: motivo em cada errada' % nome)

# lição de teste: 4 telas + fim = 5
LICAO = {'area': 'cr', 'titulo': 'Lição de teste', 'minutos': 3, 'fonte': 'https://www.todamateria.com.br/corrente-eletrica/',
         'telas': [{'tipo': 'ideia', 'texto': 'Corrente é [[carga em movimento]].'},
                   {'tipo': 'exemplo', 'titulo': 'Exemplo 1', 'enunciado': 'Calcule.', 'passos': ['Passo um.', 'Resposta: 2 A.']},
                   {'tipo': 'atencao', 'erro': 'A corrente se gasta.', 'certo': 'A corrente é a mesma no fio todo.'},
                   {'tipo': 'guiado', 'q': 'Quanto vale?', 'o': ['1 A', '2 A', '3 A', '4 A'], 'a': 1, 'dica': 'Divida Q por t.',
                    'x': ['Motivo-um', '', 'Motivo-tres', 'Motivo-quatro'], 'e': 'Isso: 2 A.'}],
         'resumo': ['Primeira frase.', 'Segunda frase.']}

with sync_playwright() as p:
    b = abrir(p); errs = []
    def novo(url):
        pg = b.new_page(viewport={'width': 400, 'height': 820})
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(B + url); pg.wait_for_timeout(700); return pg
    # assunto sem lições: botão escondido
    pg = novo('index.html?q=mec')
    ck(pg.locator('#licopen').count() == 1 and not pg.locator('#licopen').is_visible(), 'mec: botão Lições escondido')
    pg.close()
    # Eletrodinâmica com a lição de teste
    pg = novo('index.html?q=edin')
    pg.evaluate('l => { localStorage.removeItem("edin:licoes"); window.LICOES = window.LICOES || {}; window.LICOES.edin = [l]; Licao.redesenhar(); }', LICAO)
    bt = pg.locator('#licopen')
    ck(bt.is_visible() and '0 de 1' in bt.inner_text(), 'botão com 0 de 1: %r' % bt.inner_text())
    bt.click(); pg.wait_for_timeout(150)
    ck(pg.locator('#licao').is_visible() and pg.locator('#licao .lic-item').count() == 1, 'lista com 1 lição')
    pg.locator('#licao .lic-item').first.click(); pg.wait_for_timeout(150)
    ck(pg.locator('#licao .lic-barra').inner_text().strip().startswith('1 de 5'), 'barra 1 de 5')
    ck(pg.locator('#licant').is_disabled(), 'Anterior desligado na 1ª tela')
    ck(pg.locator('#licao mark').count() >= 1, 'destaque [[ ]] vira marca')
    for _ in range(3): pg.locator('#licprox').click(); pg.wait_for_timeout(80)
    ck(pg.locator('#licao .lic-alt').count() == 4, 'guiado com 4 alternativas')
    ck(pg.locator('#licprox').is_disabled(), 'guiado: não avança sem responder')
    pg.locator('#licao .lic-dica').click(); ck('Divida Q por t.' in pg.locator('#licao').inner_text(), 'dica aparece')
    pg.locator('#licao .lic-alt').nth(0).click(); msg = pg.locator('#licao .lic-msg').inner_text()
    ck('Motivo-um' in msg and 'Isso' not in msg, '1ª errada mostra o motivo, sem a certa')
    ck(pg.locator('#licprox').is_disabled(), 'ainda não avança depois de 1 erro')
    pg.locator('#licao .lic-alt').nth(2).click(); msg = pg.locator('#licao .lic-msg').inner_text()
    ck('2 A' in msg, '2ª errada mostra a certa: %r' % msg)
    ck(not pg.locator('#licprox').is_disabled(), 'depois avança')
    # fechar no meio não grava
    pg.locator('#licfechar').click(); pg.wait_for_timeout(100)
    ck(not pg.locator('#licao').is_visible(), 'fechar esconde o painel')
    ck(pg.evaluate('localStorage.getItem("edin:licoes")') in (None, '[]'), 'fechar no meio não marca feita')
    # concluir
    bt.click(); pg.locator('#licao .lic-item').first.click()
    for _ in range(3): pg.locator('#licprox').click(); pg.wait_for_timeout(60)
    pg.locator('#licao .lic-alt').nth(1).click(); pg.locator('#licprox').click(); pg.wait_for_timeout(80)
    ck('Segunda frase.' in pg.locator('#licao').inner_text(), 'fim mostra o resumo')
    pg.locator('#licconcluir').click(); pg.wait_for_timeout(100)
    ck(json.loads(pg.evaluate('localStorage.getItem("edin:licoes")') or '[]') == ['cr'], 'concluir grava a área')
    ck('1 de 1' in bt.inner_text(), 'botão vira 1 de 1')
    ck('Feita' in pg.locator('#licao .lic-item').first.inner_text(), 'lista mostra Feita depois de concluir')
    # praticar este tema (a lista continua aberta depois de concluir)
    pg.locator('#licao .lic-item').first.click()
    for _ in range(3): pg.locator('#licprox').click(); pg.wait_for_timeout(60)
    pg.locator('#licao .lic-alt').nth(1).click(); pg.locator('#licprox').click(); pg.wait_for_timeout(80)
    pg.locator('#licpraticar').click(); pg.wait_for_timeout(400)
    ck(not pg.locator('#licao').is_visible() and pg.locator('#quiz').is_visible(), 'Praticar abre a rodada')
    ck(not errs, 'sem erro na página: %s' % errs[:2])
    b.close()

print('OK' if not ERR else 'FALHAS: %d' % len(ERR)); sys.exit(1 if ERR else 0)
