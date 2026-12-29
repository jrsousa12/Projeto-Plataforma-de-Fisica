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
LIM = {'titulo': 40, 'texto': 320, 'enunciado': 200, 'erro': 240, 'certo': 240, 'q': 200, 'dica': 120, 'e': 200}
def erros_licao(l, areas, G):
    """Problemas de uma lição (vazio = ok)."""
    E = []
    if l.get('area') not in areas: E.append('área não existe no quiz')
    if urlparse(l.get('fonte', '')).netloc.replace('www.', '') not in conf: E.append('fonte fora da lista de sites confiáveis')
    if len(l.get('titulo', '')) > LIM['titulo']: E.append('título longo')
    tipos = [t.get('tipo') for t in l.get('telas', [])]
    if not (tipos.count('ideia') >= 1 and tipos.count('exemplo') >= 2 and tipos.count('atencao') >= 1 and tipos.count('guiado') >= 1):
        E.append('precisa de 1+ ideia, 2+ exemplos, 1+ atenção, 1+ guiado (%s)' % tipos)
    res = l.get('resumo', [])
    if not 2 <= len(res) <= 5 or any(len(r) > 120 for r in res): E.append('resumo: 2 a 5 frases de até 120 caracteres')
    for n, t in enumerate(l.get('telas', []), 1):
        for campo, m in LIM.items():
            if campo != 'titulo' and len(str(t.get(campo, ''))) > m: E.append('tela %d: %s com mais de %d caracteres' % (n, campo, m))
        if t.get('tipo') == 'ideia' and t.get('figura') and t['figura'] not in G: E.append('tela %d: figura %s não existe' % (n, t['figura']))
        if t.get('tipo') == 'exemplo':
            p_ = t.get('passos', [])
            if not p_ or any(len(x) > 160 for x in p_) or not p_[-1].startswith('Resposta:'): E.append('tela %d: passos até 160 e último "Resposta:"' % n)
        if t.get('tipo') == 'guiado':
            o, x, a = t.get('o', []), t.get('x', []), t.get('a')
            if len(o) != 4 or a not in (0, 1, 2, 3) or not t.get('dica') or not t.get('e'): E.append('tela %d: guiado com 4 alternativas, a, dica e e' % n)
            elif len(x) != 4 or not all(x[i] for i in range(4) if i != a) or any(len(v) > 200 for v in x): E.append('tela %d: x com 4 itens e motivo (até 200) em cada errada' % n)
    return E
for quiz, lics in dados['L'].items():
    areas = set(re.findall(r'"([a-z]{2})":\s*"', open(os.path.join(RAIZ, 'quiz-%s.js' % quiz), encoding='utf-8').read().split('areas:')[1].split('}')[0]))
    for l in lics:
        E = erros_licao(l, areas, dados['G'])
        ck(not E, '%s/%s: %s' % (quiz, l.get('area'), E))
# a conferência recusa conteúdo ruim
ruim = {'area': 'cr', 'titulo': 'T', 'fonte': 'https://www.todamateria.com.br/x/', 'resumo': ['a', 'b'],
        'telas': [{'tipo': 'ideia', 'texto': 'ok'}, {'tipo': 'exemplo', 'passos': ['Resposta: 1']}, {'tipo': 'exemplo', 'passos': ['Resposta: 1']},
                  {'tipo': 'atencao', 'erro': 'x' * 300, 'certo': 'ok'}, {'tipo': 'guiado', 'q': 'q', 'o': ['a', 'b', 'c', 'd'], 'a': 0, 'dica': 'd', 'e': 'e', 'x': ['', 'm', 'm']}]}
E = erros_licao(ruim, {'cr'}, [])
ck(any('erro com mais' in e for e in E) and any('x com 4' in e for e in E), 'conferência recusa atenção longa e x incompleto: %s' % E)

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
    pg.close()
    # tecla Voltar do celular fecha a lição (e não troca a tela de baixo); foco e Esc
    pg = novo('index.html?q=edin')
    pg.evaluate('l => { window.LICOES.edin = [l, Object.assign({}, l, {area: "xx", titulo: "Sem questões"})]; Licao.redesenhar(); }', LICAO)
    bt = pg.locator('#licopen'); bt.click(); pg.locator('#licao .lic-item').first.click(); pg.wait_for_timeout(100)
    ck(pg.evaluate('document.getElementById("licao").contains(document.activeElement)'), 'foco entra no painel')
    pg.locator('#licprox').click(); pg.wait_for_timeout(80)
    ck(pg.evaluate('document.getElementById("licao").contains(document.activeElement)'), 'foco continua no painel ao trocar de tela')
    ck(pg.locator('#licao').get_attribute('aria-modal') == 'true', 'aria-modal')
    pg.go_back(); pg.wait_for_timeout(300)
    ck(not pg.locator('#licao').is_visible() and pg.locator('#licopen').is_visible(), 'Voltar do celular fecha a lição e fica no assunto')
    bt.click(); pg.wait_for_timeout(100); pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
    ck(not pg.locator('#licao').is_visible(), 'Esc fecha')
    ck(pg.evaluate('document.activeElement && document.activeElement.id') == 'licopen', 'foco volta ao botão Lições')
    # praticar numa área sem questões: avisa e não fecha
    bt.click(); pg.locator('#licao .lic-item').nth(1).click()
    for _ in range(3): pg.locator('#licprox').click(); pg.wait_for_timeout(60)
    pg.locator('#licao .lic-alt').nth(1).click(); pg.locator('#licprox').click(); pg.wait_for_timeout(80)
    pg.locator('#licpraticar').click(); pg.wait_for_timeout(300)
    ck(pg.locator('#licao').is_visible() and 'Ainda não há questões' in pg.locator('#licao').inner_text(), 'Praticar sem questões avisa')
    ck(not errs, 'sem erro na página: %s' % errs[:2])
    b.close()

print('OK' if not ERR else 'FALHAS: %d' % len(ERR)); sys.exit(1 if ERR else 0)
