"""Ajudante comum dos testes de navegador: abre o Chromium do mesmo jeito em todos os t_*.py.
Uso: from navegador import abrir, B   ...   b = abrir(p)"""
import os
B = 'http://localhost:8123/'   # servidor estático que o run2.sh sobe


SEM_AJUDA = 'window.__semAjuda = true;'


def abrir(p, ajuda=False):
    """Abre o Chromium (usa CHROME_PATH se existir; senão, o do Playwright).
    Sem ajuda=True, as páginas vêm com a ajuda no erro desligada (app-ajuda.js): os testes antigos
    erram de propósito no modo estudo e esperam a resposta direto. t_ajuda.py abre com ajuda=True."""
    b = p.chromium.launch(executable_path=os.environ.get('CHROME_PATH') or None, args=['--no-sandbox'])
    if ajuda:
        return b
    nc, npg = b.new_context, b.new_page
    def contexto(*a, **k):
        c = nc(*a, **k); c.add_init_script(SEM_AJUDA); return c
    def pagina(*a, **k):
        pg = npg(*a, **k); pg.context.add_init_script(SEM_AJUDA); return pg
    b.new_context, b.new_page = contexto, pagina
    return b
