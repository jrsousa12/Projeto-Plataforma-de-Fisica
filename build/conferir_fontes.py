"""Confere os endereços da lista FONTE (fontes.js): cada link precisa responder 200 e o site estar em fontes_confiaveis.json.
Uso: python3 build/conferir_fontes.py   (precisa de internet; mostra só os problemas e um resumo)."""
import json, os, re, sys, urllib.request
from urllib.parse import urlparse

AQUI = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(AQUI, '..', 'fontes.js'), encoding='utf-8').read()
itens = re.findall(r'"([\w-]+)":\{n:"([^"]*)",u:"([^"]*)"', src)
dominios = json.load(open(os.path.join(AQUI, 'fontes_confiaveis.json'), encoding='utf-8'))['dominios']
usados = set(re.findall(r'"([\w-]+)"', src[src.index('var A='):src.index('};', src.index('var A='))]))

def status(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            return r.status, (re.search(rb'<title>([^<]*)', r.read(200000)) or [b'', b''])[1].decode('utf-8', 'replace').strip()
    except Exception as e:
        return getattr(e, 'code', 0) or str(e)[:60], ''

erros = bloq = 0
for i, nome, url in itens:
    host = urlparse(url).hostname or ''
    if not any(host == d or host.endswith('.' + d) for d in dominios):
        print(f'FORA DA LISTA DE SITES CONFIÁVEIS: {i} {host}'); erros += 1
    c, titulo = status(url)
    if 'Tunnel connection failed: 403' in str(c):
        print(f'rede bloqueou (não conferido): {i} {host}'); bloq += 1
    elif c != 200:
        print(f'FALHOU ({c}): {i} {nome} {url}'); erros += 1
    elif '-v' in sys.argv:
        print(f'ok {i}: {titulo[:70]}')
sobra = [i for i, _, _ in itens if i not in usados]
print(f'{len(itens) - bloq} endereços conferidos ({bloq} bloqueados pela rede), {erros} problema(s).' + (f' Sem uso nas áreas: {", ".join(sobra)}.' if sobra else ''))
sys.exit(1 if erros else 0)
