# Teste das peças de gráfico (kit), da figura estática de gráfico e do motor build/grafico.py.
# Uso: cd build && ./run2.sh t_grafico.py
import sys
from playwright.sync_api import sync_playwright
from navegador import abrir, B
ERR = []
def ck(c, m):
    if not c: ERR.append(m); print('FALHOU:', m)

# ---- 0) motor build/grafico.py (sem navegador) ----
import os, json, shutil, tempfile
import grafico_dados as gd
base = {'alt': 'Velocidade de um carro ao longo do tempo', 'x': ['t (s)', 10], 'y': ['v (m/s)', 20],
        'curvas': [{'pontos': [[0, 5], [10, 20]]}]}
ck(gd.conferir(base) == [], 'descrição boa passa: %s' % gd.conferir(base))
ruim = json.loads(json.dumps(base)); ruim['curvas'][0]['pontos'][1] = [10, 25]
ck(any('25' in e for e in gd.conferir(ruim)), 'ponto fora do eixo é recusado')
ruim = json.loads(json.dumps(base)); ruim['y'][0] = 'velocidade (m/s)'
ck(gd.conferir(ruim) != [], 'rótulo com 13+ caracteres é recusado')
ruim = json.loads(json.dumps(base)); ruim['curvas'][0]['cor'] = '#ff0000'
ck(gd.conferir(ruim) != [], 'cor fora de acc/neg é recusada')
try: gd.pontos("__import__('os')", 10); ck(False, 'fórmula perigosa deveria falhar')
except ValueError: pass
ck(gd.pontos('2*x', 10, n=2) == [[0, 0], [5, 10], [10, 20]], 'pontos da fórmula: %s' % gd.pontos('2*x', 10, n=2))
it = gd.montar({**base, 'curvas': [{'funcao': '5 + 1.5*x'}]}, 'm999')
ck(it['key'] == 'graf_m999' and len(it['curvas'][0]['pontos']) == 25, 'montar: chave e 25 pontos da fórmula')
tmp = tempfile.mkdtemp(); arq = os.path.join(tmp, 'd.js')
shutil.copy(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'figuras-grafico-dados.js'), arq)
gd.gravar(it, arq); gd.gravar(it, arq)
lista = json.loads(open(arq, encoding='utf-8').read().split('/*GRAF:BEGIN*/')[1].split('/*GRAF:END*/')[0])
ck(sum(1 for e in lista if e['key'] == 'graf_m999') == 1, 'gravar duas vezes a mesma chave deixa 1 item')
shutil.rmtree(tmp)
# fórmulas que dão conta impossível ou gigante: erro claro (ValueError), sem travar
import time
for ruim_f in ['1/x', 'exp(1000*x)', '9**9**9+x', '(0-x)**0.5', 'log(x)']:
    t0 = time.time()
    try: gd.pontos(ruim_f, 10); ck(False, 'fórmula %s deveria falhar' % ruim_f)
    except ValueError as e: ck('x = ' in str(e) or 'grande' in str(e), 'mensagem clara para %s: %s' % (ruim_f, e))
    ck(time.time() - t0 < 2, 'fórmula %s não trava' % ruim_f)
# se a gravação falhar, a questão NÃO é ligada
import subprocess, grafico
raiz = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
banco = os.path.join(raiz, 'perguntas-mec.js'); copia = open(banco, encoding='utf-8').read()  # compara com uma cópia; nunca desfazer pelo repositório (apagaria trabalho não salvo)
tmp = tempfile.mkdtemp(); sem = os.path.join(tmp, 'sem.js'); open(sem, 'w').write('window.GRAF=[];')
desc = os.path.join(tmp, 'd.json'); json.dump(base, open(desc, 'w'))
antigo = gd.DADOS; gd.DADOS = sem
try: rc = grafico.main(['m011', desc])
except Exception as e: rc = 'exceção %s' % e
gd.DADOS = antigo
ck(rc == 1, 'gravação impossível devolve erro (%s)' % rc)
ck(open(banco, encoding='utf-8').read() == copia, 'questão não foi ligada')
open(banco, 'w', encoding='utf-8').write(copia)
# --chave: grava a figura sem ligar a nenhuma questão (figura de lição)
tmp2 = tempfile.mkdtemp(); d2 = os.path.join(tmp2, 'd.js')
shutil.copy(os.path.join(raiz, 'figuras-grafico-dados.js'), d2); json.dump(base, open(os.path.join(tmp2, 'x.json'), 'w'))
gd.DADOS = d2
try: rc = grafico.main(['--chave', 'licao_t', os.path.join(tmp2, 'x.json')])
except Exception as e: rc = 'exceção %s' % e
gd.DADOS = antigo
ck(rc == 0 and '"graf_licao_t"' in open(d2, encoding='utf-8').read(), '--chave grava graf_licao_t (%s)' % rc)
ck(open(banco, encoding='utf-8').read() == copia, '--chave não mexe no banco')
shutil.rmtree(tmp2)
shutil.rmtree(tmp)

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
