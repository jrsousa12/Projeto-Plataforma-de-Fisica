"""Textos pelo Gemini (fase 7): textos_telas.py (conferir, gerar, aplicar) e importar_estudo.py. Sem navegador."""
import json, os, shutil, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import textos_telas as T

AQUI = os.path.dirname(os.path.abspath(__file__)); erros = []
def ok(c, m):
    if not c: erros.append(m)

itens = json.load(open(os.path.join(AQUI, 'textos', 'telas.json'), encoding='utf-8'))
ok(not T.conferir(itens), ('conferir', T.conferir(itens)))
tmp = tempfile.mkdtemp()
T.gerar(itens, os.path.join(tmp, 'p.md')); md = open(os.path.join(tmp, 'p.md'), encoding='utf-8').read()
ok('FAÇA' in md and 'NÃO FAÇA' in md and 'Nem a inércia te para' in md, 'pedido sem regras ou exemplos')
ok(all(f"{i['id']}: {i['atual']}" in md for i in itens), 'pedido sem a lista')
# aplicar numa cópia do app
for f in {i['arquivo'] for i in itens}: shutil.copy(os.path.join(AQUI, '..', f), os.path.join(tmp, f))
cp = json.loads(json.dumps(itens))
resp = '\n'.join([
    'fb_errado: Quase! "A certa" é outra:',
    'res_100: Perfeito! Rendimento de 100%, coisa que nenhuma máquina térmica consegue.',  # longo demais (24)
    'res_90: Excelente 🎉', 'res_70: Bora revisar', 'res_40:', 'xyz: texto', 'offline: Sem rede, mas "tudo" segue.',
    'sug_meta: Menos de 1 < 2 & pronto',
    'rev_vazio: Nada para revisar. Tudo em equilíbrio, como um corpo em repouso.',
])
troc, av = T.aplicar(resp, cp, tmp)
ok(set(troc) == {'fb_errado', 'offline', 'rev_vazio'}, ('trocados', troc))
txt = ' '.join(av)
for k in ('res_100: longo', 'res_90: tem emoji', 'res_70: tem gíria', 'xyz: id desconhecido', 'sug_meta: tem <, > ou &'):
    ok(k in txt, ('aviso', k, av))
r = open(os.path.join(tmp, 'app-retorno.js'), encoding='utf-8').read()
ok('"Quase! \\"A certa\\" é outra:"' in r, 'aspas no JS')
h = open(os.path.join(tmp, 'index.html'), encoding='utf-8').read()
ok('Sem rede, mas "tudo" segue.' in h, 'texto no HTML')
v = open(os.path.join(tmp, 'app-revisar.js'), encoding='utf-8').read()
ok('Nada para revisar. Tudo em equilíbrio, como um corpo em repouso.' in v, 'texto dentro de HTML do JS')
ok(not T.conferir(cp, tmp), ('depois de aplicar, a lista continua batendo', T.conferir(cp, tmp)))
# textos de estudo
import importar_estudo as E, subprocess
ex = ''
for n in range(1, 7):
    ex += f'=== LEITURA {n}: Calor e temperatura {n} (6 min)\n## O que é calor\nCalor é energia em trânsito.\nEquação: Q = m · c · ΔT\n<script>alert(1)</script>\n## Confira se entendeu\n'
    ex += ''.join(f'P: Pergunta {k}?\nR: Resposta {k} | Porque sim.\n' for k in range(3))
    ex += '## Para escrever\nP: Explique o calor.\nE: Citou energia\nE: Citou diferença de temperatura\nM: Calor é energia que passa.\n'
leit = E.ler(ex)
ok(len(leit) == 6 and not E.problemas(leit), ('estudo: leitura do formato', E.problemas(leit)))
ok(E.problemas(E.ler(ex.split('=== LEITURA 6')[0])) != [], 'estudo: 5 leituras deveriam avisar')
leit, d = E.gerar(ex, 'termo', os.path.join(tmp, 'leitura-termo.js')); js = open(d, encoding='utf-8').read()
ok('GERADO por build/importar_estudo.py' in js and '6 leituras, cerca de 36 min' in js, 'estudo: cabeçalho e resumo')
ok(js.count("Ver resposta") == 18 and js.count('Para escrever') == 6 and 'Ver o que se espera' in js, 'estudo: blocos')
ok('<script>' not in js and '&lt;script&gt;' in js, 'estudo: HTML do Gemini escapado')
open(os.path.join(tmp, 'r.md'), 'w', encoding='utf-8').write(ex)
s = subprocess.run([sys.executable, os.path.join(AQUI, 'importar_estudo.py'), os.path.join(tmp, 'r.md'), 'zzteste'], capture_output=True, text=True)
ok(s.returncode != 0 and not os.path.exists(os.path.join(AQUI, '..', 'leitura-zzteste.js')), 'estudo: sem --conferido não grava')
shutil.rmtree(tmp)
print('erros', erros); assert not erros
