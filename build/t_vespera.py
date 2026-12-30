"""Véspera da prova (app-vespera.js): dias que faltam, fase do cartão, treino dos erros e simulado curto (contas);
cartão com data e temas, ficha-resumo, treino, simulado curto de 20 min.
Rodar: cd build && python3 t_vespera.py"""
import sys
from playwright.sync_api import sync_playwright
from navegador import abrir, B

ERR = []
def ck(c, m):
    if not c: ERR.append(m); print('FALHOU:', m)

# tema a: 5 fáceis, 3 médias, 2 difíceis; tema b: 4 questões; tema c: fora da prova
BANCO = [{'id': 'a%d' % i, 't': 'a', 'n': n} for i, n in enumerate([1, 1, 1, 1, 1, 2, 2, 2, 3, 3])] + \
        [{'id': 'b%d' % i, 't': 'b', 'n': n} for i, n in enumerate([3, 2, 1, 2])] + \
        [{'id': 'c%d' % i, 't': 'c', 'n': 1} for i in range(5)]
H = '2026-12-30'
TREINO = '''o => Vespera.treino({ banco: o.banco, perfil: o.perfil, fila: o.fila, temas: o.temas, hoje: o.hoje,
  dominio: function (a) { return o.D[a] || { resp: 0, p: null }; } })'''

def contas(pg):
    f = lambda a, b: pg.evaluate('o => Vespera.faltam(o[0], o[1])', [a, b])
    ck(f(H, '2027-01-02') == 3, 'faltam 3 dias na virada do ano')
    ck(f(H, '2026-12-29') == -1, 'ontem = -1')
    fase = lambda d: pg.evaluate('o => Vespera.fase(o[0], o[1])', [d and {'data': d, 'temas': ['a']}, H])
    ck(fase(None) == 'marcar', 'sem prova: marcar')
    ck(fase(H) == 'vespera', 'prova hoje: véspera')
    ck(fase('2027-01-02') == 'vespera', '+3 dias: véspera')
    ck(fase('2027-01-03') == 'longe', '+4 dias: longe')
    ck(fase('2026-12-29') == 'marcar', 'prova passada: marcar')
    tr = lambda perfil=None, fila=None, temas=('a', 'b'), D=None: pg.evaluate(TREINO, {
        'banco': BANCO, 'perfil': perfil or {}, 'fila': fila or {}, 'temas': list(temas), 'hoje': H, 'D': D or {}})
    ids = lambda r: [BANCO[i]['id'] for i in r]
    r = ids(tr(perfil={'a5': [2, 0, 1], 'c0': [2, 0, 1]}, fila={'b1': [1, '2026-12-29'], 'a6': [1, '2027-01-05']}))
    ck(r[:2] == ['b1', 'a5'], 'vencida antes da errada: %r' % r[:3])
    ck(not any(x.startswith('c') for x in r), 'tema fora da prova não entra: %r' % r)
    ck(len(r) <= 10 and len(set(r)) == len(r), 'até 10, sem repetir: %r' % r)
    r = ids(tr(perfil={'a0': [3, 3, 1]}, D={'a': {'resp': 3, 'p': 100}, 'b': {'resp': 0, 'p': None}}))
    ck(r and r[0].startswith('b'), 'sem erro: começa pelo tema de menor acerto, nunca vista: %r' % r)
    ck('a0' not in r or r[-1] == 'a0', 'acertada fica por último: %r' % r)
    ck(len(tr()) == 10, 'perfil vazio: completa com nunca vistas')
    si = lambda temas: pg.evaluate('o => Vespera.simulado({ banco: o.b, temas: o.t })', {'b': BANCO, 't': temas})
    s = si(['a'])
    nv = [BANCO[i]['n'] for i in s]
    ck(len(s) == 10 and len(set(s)) == 10, 'simulado: 10 sem repetir: %r' % s)
    ck(nv == sorted(nv), 'simulado do fácil ao difícil: %r' % nv)
    ck(len(si(['b'])) == 4, 'tema com 4 questões: simulado de 4')

K = 'QUIZZES.edin.prefix + "prova"'
def dt(pg, n): return pg.evaluate('n => Espacada.somar(Espacada.hoje(), n)', n)
def prova(pg): return pg.evaluate('() => JSON.parse(localStorage.getItem(%s))' % K)
def montar(pg):
    pg.evaluate("""() => { window.__L = null; window.__M = null; Vespera.montar(document.getElementById("vespera"), "edin",
      QUIZZES.edin.prefix, function (l, m) { window.__L = l; window.__M = m; }, QUIZZES.edin.areas); }""")
def gravar(pg, d, feitos=None):
    pg.evaluate('o => { localStorage.setItem(%s, JSON.stringify({ data: o.d, temas: Object.keys(QUIZZES.edin.areas).slice(0, 2), feitos: o.f || {} })); }' % K,
                {'d': d, 'f': feitos}); montar(pg)
txt = lambda pg: pg.inner_text('#vespera')

def cartao(pg):
    pg.evaluate('() => localStorage.removeItem(%s)' % K); montar(pg)
    ck(pg.is_visible('#vespera') and 'Prova chegando?' in txt(pg), 'cartão "Prova chegando?": %r' % txt(pg))
    pg.click('#vspmarcar')
    ck(pg.locator('.vsp-tema input').count() >= 2 and pg.locator('.vsp-tema input:not(:checked)').count() == 0, 'temas todos marcados')
    pg.fill('#vspdata', dt(pg, 2))
    for c in pg.locator('.vsp-tema input').all(): c.uncheck()
    pg.click('#vspsalvar')
    ck('pelo menos um tema' in pg.inner_text('#vspaviso') and prova(pg) is None, 'sem tema: recusa')
    pg.locator('.vsp-tema input').first.check(); pg.fill('#vspdata', dt(pg, -1)); pg.click('#vspsalvar')
    ck('de hoje em diante' in pg.inner_text('#vspaviso') and prova(pg) is None, 'data passada: recusa')
    pg.fill('#vspdata', dt(pg, 10)); pg.click('#vspsalvar')
    ck(pg.evaluate('document.activeElement && document.activeElement.id') == 'vspalterar', 'foco no Alterar depois de salvar')
    ck(prova(pg) and prova(pg)['data'] == dt(pg, 10), 'grava a prova')
    ck('faltam 10 dias' in txt(pg) and not pg.is_visible('#vspficha'), 'longe: só os dias: %r' % txt(pg))
    # véspera
    gravar(pg, dt(pg, 2))
    ck('faltam 2 dias' in txt(pg) and all(pg.is_visible(x) for x in ('#vspficha', '#vsptreino', '#vspsimu')), 'véspera: 3 passos: %r' % txt(pg))
    gravar(pg, dt(pg, 0)); ck('A prova é hoje' in txt(pg), 'prova hoje')
    gravar(pg, dt(pg, 1)); ck('falta 1 dia' in txt(pg), 'falta 1 dia')
    tema = pg.evaluate('QUIZZES.edin.areas[Object.keys(QUIZZES.edin.areas)[0]]')
    pg.click('#vspficha'); pg.wait_for_timeout(150)
    ck(pg.is_visible('#licao') and tema in pg.inner_text('#licao'), 'ficha abre com o tema da prova')
    ck(prova(pg)['feitos'].get('ficha'), 'ficha marcada')
    pg.click('#licfechar'); pg.wait_for_timeout(150)
    ck(pg.evaluate('document.activeElement && document.activeElement.id') == 'vspficha', 'foco volta à ficha ao fechar')
    pg.click('#vsptreino')
    L = pg.evaluate('window.__L')
    ck(pg.evaluate('window.__M') == 'estudo' and L and len(L) <= 10, 'treino: estudo, até 10')
    pg.evaluate('Vespera.terminou([1, 2])'); ck(not prova(pg)['feitos'].get('treino'), 'outra lista não marca')
    pg.click('#vsptreino'); pg.evaluate('Vespera.terminou(window.__L)')
    ck(prova(pg)['feitos'].get('treino'), 'treino marcado')
    pg.click('#vspsimu'); ck(pg.evaluate('window.__M') == 'simulado' and len(pg.evaluate('window.__L')) == 10, 'simulado curto de 10')
    pg.evaluate('Vespera.terminou(window.__L, window.__L.map(function () { return { nr: 1 }; }))')
    ck(not prova(pg)['feitos'].get('simulado'), 'tempo esgotado sem resposta: não marca')
    gravar(pg, dt(pg, 1))  # passos zerados; recarregou a página no meio da rodada
    pg.click('#vsptreino'); L2 = pg.evaluate('window.__L'); montar(pg)
    pg.evaluate('o => Vespera.terminou(o.slice(), [{ ok: true }])', L2)
    ck(prova(pg)['feitos'].get('treino'), 'rodada retomada depois de recarregar marca o passo')
    pg.click('#vspficha'); pg.click('#licfechar'); pg.wait_for_timeout(150); pg.click('#vspsimu')
    pg.evaluate('Vespera.terminou(window.__L)')
    ck('Boa prova' in txt(pg), 'tudo feito: boa prova: %r' % txt(pg))
    # trocar a data zera os passos
    pg.click('#vspalterar'); pg.fill('#vspdata', dt(pg, 3)); pg.click('#vspsalvar')
    ck(not any(prova(pg)['feitos'].values()), 'nova data zera os passos: %r' % prova(pg))
    pg.click('#vspalterar'); pg.click('#vspapagar'); ck(prova(pg) is None and 'Prova chegando?' in txt(pg), 'apagar prova')
    gravar(pg, dt(pg, 1)); pg.evaluate('() => localStorage.removeItem(%s)' % K); pg.click('#vsptreino')
    ck(not pg.evaluate('window.__L') or True, 'clicar depois de apagar em outra aba não quebra')
    pg.evaluate('() => localStorage.setItem(%s, JSON.stringify({ data: Espacada.hoje(), temas: "x" }))' % K); montar(pg)
    ck('Prova chegando?' in txt(pg), 'dado estragado: volta ao começo')
    # prova que já passou some
    gravar(pg, dt(pg, -1)); ck(prova(pg) is None and 'Prova chegando?' in txt(pg), 'prova passada some')

def relogio(pg):
    pg.evaluate('() => localStorage.removeItem(%s)' % K)
    gravar(pg, dt(pg, 1))
    pg.goto(B + 'index.html?q=edin'); pg.wait_for_timeout(700)
    pg.click('#vspsimu'); pg.wait_for_timeout(1500)
    t = pg.inner_text('#tm')
    ck(t.startswith('20:00') or t.startswith('19:5'), 'simulado curto: 20 min: %r' % t)

if __name__ == '__main__':
    with sync_playwright() as p:
        b = abrir(p); errs = []
        pg = b.new_page(viewport={'width': 400, 'height': 820})
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(B + 'index.html?q=edin'); pg.wait_for_timeout(700)
        contas(pg)
        cartao(pg)
        pg.set_viewport_size({'width': 360, 'height': 800}); gravar(pg, dt(pg, 2))
        ck(pg.evaluate('(e => e.scrollWidth <= e.clientWidth)(document.getElementById("vespera"))'), 'cartão cabe em 360 px')
        relogio(pg)
        ck(not errs, 'erros na página: %r' % errs)
        b.close()
    print('OK' if not ERR else '%d falha(s)' % len(ERR))
    sys.exit(1 if ERR else 0)
