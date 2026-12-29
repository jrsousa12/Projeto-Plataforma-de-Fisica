# Teste das peças de gráfico (kit), da figura estática de gráfico e do motor build/grafico.py.
# Uso: cd build && ./run2.sh t_grafico.py
import sys
from playwright.sync_api import sync_playwright
from navegador import abrir, B
ERR = []
def ck(c, m):
    if not c: ERR.append(m); print('FALHOU:', m)

# ---- 1) peças do kit (no navegador) ----
with sync_playwright() as p:
    b = abrir(p); errs = []
    pg = b.new_page(viewport={'width': 400, 'height': 820})
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(B + 'index.html?q=mec'); pg.wait_for_timeout(600)
    r = pg.evaluate('''() => { var N = window.AN, e = N.escala(40,120,200,100,10,20);
      return { gx: e.gx(5), gy: e.gy(10),
        ex: N.eixos(40,120,200,100,{xl:"s",yl:"v (m/s)",xe:"10",ye:"20"}),
        ey: N.eixos(40,120,200,100,{xl:"s",yl:"v (m/s)",xe:"10",ye:"20",yIni:"5"}),
        tr: N.traco(function(u){return u},2,function(u){return e.gx(u*10)},function(v){return e.gy(v*20)}) } }''')
    ck(r['gx'] == 140 and r['gy'] == 70, 'escala: gx(5)=140 e gy(10)=70 (%s, %s)' % (r['gx'], r['gy']))
    ck('M40 16V120H244' in r['ex'], 'eixos: traço em L')
    ck('10 s' in r['ex'] and 'v (m/s)' in r['ex'], 'eixos: rótulos e valor da ponta')
    ck(r['ex'].count('>0</text>') == 1, 'eixos: um "0" na origem')
    ck('>0</text>' not in r['ey'] and '>5</text>' in r['ey'], 'eixos: yIni troca o "0"')
    ck(r['tr'] == 'M40 120 L140 70 L240 20 ', 'traço: %r' % r['tr'])
    # ---- 2) figura estática a partir de dados (figuras-grafico.js) ----
    item = {'key': 'graf_t', 'alt': 'Gráfico de teste', 'x': ['t (s)', 10], 'y': ['v (m/s)', 2.5],
            'curvas': [{'pontos': [[0, 0.5], [10, 2]]}], 'marcas': [[10, 2]], 'guias': True, 'area': True}
    s = pg.evaluate('it => window.Grafico.desenhar(it)', item)
    ck('2,5' in s and '2.5' not in s, 'números com vírgula')
    ck('v (m/s)' in s and '10 t (s)' in s, 'rótulos dos eixos')
    ck(s.count('<circle') == 1, 'uma marca')
    ck('stroke-dasharray' in s, 'guia tracejada')
    ck('fill-opacity' in s, 'área sob a curva')
    import re as _re
    ck(not _re.search(r'#[0-9a-f]{3,6}\b|black|white', s, _re.I), 'sem cor fixa (modo escuro)')
    ck(pg.evaluate('typeof window.GRAF') == 'object', 'dados GRAF carregados')
    ck(not errs, 'sem erro na página: %s' % errs[:2])
    b.close()

print('OK' if not ERR else 'FALHAS: %d' % len(ERR)); sys.exit(1 if ERR else 0)
