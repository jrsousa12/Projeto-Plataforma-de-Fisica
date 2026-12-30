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

if __name__ == '__main__':
    with sync_playwright() as p:
        b = abrir(p); errs = []
        pg = b.new_page(viewport={'width': 400, 'height': 820})
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(B + 'index.html?q=edin'); pg.wait_for_timeout(700)
        contas(pg)
        ck(not errs, 'erros na página: %r' % errs)
        b.close()
    print('OK' if not ERR else '%d falha(s)' % len(ERR))
    sys.exit(1 if ERR else 0)
