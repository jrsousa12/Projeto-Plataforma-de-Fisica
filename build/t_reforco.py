"""Missão extra / reforço automático (app-reforco.js): escolha do tema (5+ respostas, menos de 50%), 4 fáceis + 1 média,
cartão, revisão rápida (resumo + fórmulas, lição completa), as 5 questões, feita uma vez por dia.
Rodar: cd build && python3 t_reforco.py"""
import sys
from playwright.sync_api import sync_playwright
from navegador import abrir, B

ERR = []
def ck(c, m):
    if not c: ERR.append(m); print('FALHOU:', m)

# tema a: 5 fáceis, 3 médias, 2 difíceis; tema b: 1 fácil, 3 médias
BANCO = [{'id': 'a%d' % i, 't': 'a', 'n': n} for i, n in enumerate([1, 1, 1, 1, 1, 2, 2, 2, 3, 3])] + \
        [{'id': 'b0', 't': 'b', 'n': 1}] + [{'id': 'b%d' % i, 't': 'b', 'n': 2} for i in (1, 2, 3)]
PLANO = '''o => Reforco.planejar({ banco: o.banco, perfil: o.perfil, temas: ["a", "b"], evitar: o.evitar,
  dominio: function (a) { return o.D[a]; } })'''
fraco = lambda p, r=10: {'resp': r, 'p': p}

with sync_playwright() as p:
    b = abrir(p); errs = []
    pg = b.new_page(viewport={'width': 400, 'height': 820})
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(B + 'index.html?q=edin'); pg.wait_for_timeout(700)
    def plano(D, perfil=None, evitar=None):
        return pg.evaluate(PLANO, {'banco': BANCO, 'perfil': perfil or {}, 'D': D, 'evitar': evitar})
    niv = lambda r: [BANCO[i]['n'] for i in r['lista']]
    # 1) quando aparece
    ck(plano({'a': fraco(60), 'b': fraco(50)}) is None, '50% ou mais: sem missão extra')
    ck(plano({'a': fraco(20, 4), 'b': {'resp': 0, 'p': None}}) is None, 'menos de 5 respostas: sem missão extra')
    r = plano({'a': fraco(40), 'b': fraco(30, 5)})
    ck(r and r['tema'] == 'b', 'tema de menor acerto: %r' % r)
    ck(plano({'a': fraco(40), 'b': fraco(30)}, evitar='b')['tema'] == 'a', 'evita o tema da missão do dia quando há outro')
    ck(plano({'a': fraco(40), 'b': fraco(60)}, evitar='a')['tema'] == 'a', 'só um tema fraco: usa mesmo sendo o da missão')
    # 2) 4 fáceis + 1 média, sem difícil; nunca vista e errada antes da acertada
    r = plano({'a': fraco(20), 'b': fraco(90)})
    ck(r['tema'] == 'a' and niv(r) == [1, 1, 2, 1, 1], '4 fáceis e 1 média: %r' % niv(r))
    r = plano({'a': fraco(20), 'b': fraco(90)}, perfil={'a0': [3, 3, 1], 'a1': [2, 0, 1]})
    ids = [BANCO[i]['id'] for i in r['lista']]
    ck('a0' not in ids and 'a1' in ids, 'a já acertada fica de fora, a errada entra: %r' % ids)
    # 3) faltando fáceis, completa com médias (tema b: 1 fácil + 3 médias = 4 questões)
    r = plano({'a': fraco(90), 'b': fraco(10)})
    ck(len(r['lista']) == 4 and niv(r)[0] == 1 and 3 not in niv(r), 'completa com médias: %r' % niv(r))

    # 4) cartão: Eletrodinâmica com o tema "ro" fraco (a missão do dia fica em "cr", o 1º tema)
    pre = pg.evaluate('''() => { var P = {}; BANKS.edin.filter(q => q.t === "ro").forEach(q => { P[q.id] = [2, 0, 1]; });
      localStorage.setItem("eletriz:perfil", JSON.stringify(P)); localStorage.removeItem(QUIZZES.edin.prefix + "reforco");
      localStorage.removeItem(QUIZZES.edin.prefix + "missao"); return QUIZZES.edin.areas.ro; }''')
    pg.reload(); pg.wait_for_timeout(700)
    c = pg.locator('#reforco')
    ck(c.is_visible() and ('Missão extra: ' + pre) in c.inner_text(), 'cartão da missão extra: %r' % c.inner_text())
    ck('reforço' not in c.inner_text().lower() and 'dificuldade' not in c.inner_text().lower(), 'sem as palavras reforço/dificuldade')
    pg.locator('#refir').click(); pg.wait_for_timeout(200)
    t = pg.locator('#licao').inner_text()
    ck(pg.locator('#licao').is_visible() and 'Resumo' in t and 'Fórmulas' in t and 'U = R · i' in t, 'revisão rápida com resumo e fórmulas')
    pg.locator('#reflicao').click(); pg.wait_for_timeout(150)
    ck(pg.locator('#licao .lic-barra').count() == 1, 'Ver a lição completa abre a lição')
    pg.locator('#licvolta').click(); pg.wait_for_timeout(150)
    ck(pg.locator('#refquest').is_visible(), 'voltar da lição traz a revisão rápida')
    pg.locator('#refquest').click(); pg.wait_for_timeout(400)
    ck(not pg.locator('#licao').is_visible() and pg.locator('#quiz').is_visible(), 'Responder abre a rodada e fecha o painel')
    # fim: só a rodada extra marca feita
    pg.evaluate('''() => { Reforco.montar(document.getElementById("reforco"), "edin", QUIZZES.edin.prefix,
      function (l) { window.__L = l; }, QUIZZES.edin.areas); document.getElementById("refir").click();
      document.getElementById("refquest").click(); }''')
    ck(pg.evaluate('window.__L.length') == 5, 'rodada com 5 questões')
    pg.evaluate('Reforco.terminou([1, 2, 3])')
    ck('feita' not in c.inner_text(), 'outra rodada não marca a missão extra')
    pg.evaluate('Reforco.terminou(window.__L)')
    ck('Missão extra feita' in c.inner_text() and pg.locator('#refir').count() == 0, 'fim marca feita, sem botão: %r' % c.inner_text())
    pg.evaluate('localStorage.setItem(QUIZZES.edin.prefix + "reforco", JSON.stringify({dia: "2000-1-1", feita: true})); Reforco.redesenhar()')
    ck('Missão extra: ' in c.inner_text(), 'outro dia: missão extra nova')
    # 5) sem tema fraco: cartão escondido
    pg.evaluate('localStorage.removeItem("eletriz:perfil"); Reforco.redesenhar()')
    ck(not c.is_visible(), 'aluno sem tema fraco: sem cartão')
    pg.close()

    # 6) tema sem resumo nem fórmula (Termologia, história): vai direto às questões
    pg = b.new_page(viewport={'width': 400, 'height': 820}); pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(B + 'index.html?q=termo'); pg.wait_for_timeout(500)
    pg.evaluate('''() => { var P = {}; BANKS.termo.filter(q => q.t === "ct").forEach(q => { P[q.id] = [3, 0, 1]; });
      localStorage.setItem("eletriz:perfil", JSON.stringify(P)); localStorage.removeItem(QUIZZES.termo.prefix + "reforco"); }''')
    pg.reload(); pg.wait_for_timeout(600)
    ck('Missão extra' in pg.locator('#reforco').inner_text(), 'termo: cartão do tema de história')
    pg.locator('#refir').click(); pg.wait_for_timeout(400)
    ck(not pg.locator('#licao').is_visible() and pg.locator('#quiz').is_visible(), 'sem resumo nem fórmula: direto às questões')
    ck(not errs, 'sem erro na página: %s' % errs[:2])
    b.close()

print('OK' if not ERR else 'FALHAS: %d' % len(ERR)); sys.exit(1 if ERR else 0)
