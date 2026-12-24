"""Selos (selos.js gerado + app-selos.js): 12 peças sem ids repetidos; montagem por assunto e nível; contagem
retroativa pelo histórico (s >= n; 9,5 de 10 não conta); registrar devolve os níveis novos; nível 3 parado com
"reduzir movimento"."""
import json, re
from playwright.sync_api import sync_playwright
from navegador import abrir, B

with sync_playwright() as p:
    b = abrir(p); errs = []
    ctx = b.new_context(viewport={'width': 400, 'height': 820}); pg = ctx.new_page()
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(B + 'index.html'); pg.wait_for_timeout(400)
    S = pg.evaluate('window.SELOS')
    assert len(S['moldura']) == 5 and sorted(S['centro']) == sorted(['eletro', 'fluidos', 'termo', 'onda', 'optica', 'mec', 'edin'])
    pecas = S['moldura'] + list(S['centro'].values()); vistos = {}
    for k, s in enumerate(pecas):
        for i in re.findall(r'\bid="([^"]+)"', s):
            assert i not in vistos or vistos[i] == k, ('id repetido entre peças', i)
            vistos[i] = k
        for r in re.findall(r'url\(#([^)]+)\)', s): assert r in vistos and vistos[r] == k, ('referência fora da peça', r)
    h = pg.evaluate("Selos.svg('termo',3)")
    h2 = pg.evaluate("Selos.svg('termo',3)")
    assert not (set(re.findall(r'id="([^"]+)"', h)) & set(re.findall(r'id="([^"]+)"', h2))), 'dois desenhos do mesmo selo repetem ids (o escondido apaga as cores do outro)'
    assert 'nv3' in h and '<svg' in h and 'ctermo-' in h and 'm3-' in h, h[:200]
    # retroativo: 12 perfeitas em termo (e uma de 9,5 de 10, que não conta)
    hist = [{'d': 1700000000000 + k * 1000, 'a': {}, 's': 10, 'n': 10} for k in range(12)] + [{'d': 1700000999000, 'a': {}, 's': 9.5, 'n': 10}]
    pg.evaluate("h=>{localStorage.removeItem('eletriz:selos');localStorage.setItem('termo:hist',JSON.stringify(h))}", hist)
    pg.goto('about:blank'); pg.goto(B + 'index.html'); pg.wait_for_timeout(400)
    e = pg.evaluate("Selos.estado()")
    assert e['termo']['n'] == 12 and sorted(e['termo']['d']) == ['1', '2'], e.get('termo')
    assert pg.evaluate("JSON.parse(localStorage.getItem('eletriz:selos')).termo.n") == 12, 'contagem gravada'
    # registrar: de 1 perfeita até a 10ª devolve [2] só na 9ª chamada
    pg.evaluate("localStorage.setItem('eletriz:selos',JSON.stringify({termo:{n:1,d:{1:'2026-01-01'}},_retro:true}))")
    novos = pg.evaluate("[...Array(9)].map(()=>Selos.registrar('termo',true))")
    assert novos[:8] == [[]] * 8 and novos[8] == [2], novos
    assert pg.evaluate("Selos.registrar('termo',false)") == [] and pg.evaluate("Selos.estado().termo.n") == 10
    # movimento: nível 3 anima; com "reduzir movimento" fica parado
    pg.evaluate("document.body.insertAdjacentHTML('beforeend','<div id=tz>'+Selos.svg('termo',3)+'</div>')")
    an = lambda: pg.evaluate("getComputedStyle(document.querySelector('#tz .selo .brilho'),'::before').animationName")
    assert an() != 'none', 'nível 3 deveria ter brilho'
    pg.emulate_media(reduced_motion='reduce'); assert an() == 'none', 'reduzir movimento'
    print('erros', errs); assert not errs; b.close()
