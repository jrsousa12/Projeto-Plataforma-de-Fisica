"""Ajudante comum dos testes de navegador: abre o Chromium do mesmo jeito em todos os t_*.py.
Uso: from navegador import abrir, B   ...   b = abrir(p)"""
import os
B = 'http://localhost:8123/'   # servidor estático que o run2.sh sobe


SEM_AJUDA = 'window.__semAjuda = true;'
SEM_PASSEIO = 'window.__semPasseio = true;'


def abrir(p, ajuda=False, passeio=False):
    """Abre o Chromium (usa CHROME_PATH se existir; senão, o do Playwright).
    Sem ajuda=True, as páginas vêm com a ajuda no erro desligada (app-ajuda.js): os testes antigos
    erram de propósito no modo estudo e esperam a resposta direto. t_ajuda.py abre com ajuda=True.
    Sem passeio=True, as dicas da 1ª vez (app-passeio.js) ficam desligadas; t_passeio.py as liga."""
    b = p.chromium.launch(executable_path=os.environ.get('CHROME_PATH') or None, args=['--no-sandbox'])
    js = ('' if ajuda else SEM_AJUDA) + ('' if passeio else SEM_PASSEIO)
    if not js:
        return b
    nc, npg = b.new_context, b.new_page
    def contexto(*a, **k):
        c = nc(*a, **k); c.add_init_script(js); return c
    def pagina(*a, **k):
        pg = npg(*a, **k); pg.context.add_init_script(js); return pg
    b.new_context, b.new_page = contexto, pagina
    return b


def parada(pg, sel='#opts .opt', vezes=30):
    """Espera o elemento parar de se mexer antes de clicar: rolagem e transições de tela rodam em tempo
    real (fora do relógio falso); clicar com a tela andando acerta outro botão (t_projetor, t_painel)."""
    import time
    pos = None
    for _ in range(vezes):
        agora = pg.evaluate("s=>{const o=document.querySelector(s);return o?Math.round(o.getBoundingClientRect().top)+':'+scrollY:''}", sel)
        if agora and agora == pos:
            return
        pos = agora; time.sleep(0.1)
