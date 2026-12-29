# Teste da lição em telas (app-licao.js) e conferência do conteúdo (licao-*.js).
# Uso: cd build && ./run2.sh t_licao.py
import sys, json
from playwright.sync_api import sync_playwright
from navegador import abrir, B
ERR = []
def ck(c, m):
    if not c: ERR.append(m); print('FALHOU:', m)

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
