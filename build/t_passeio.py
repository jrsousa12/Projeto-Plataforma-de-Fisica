"""Passeio rápido na 1ª vez (app-passeio.js): 3 dicas (Missão de hoje, Temas, aba Revisar) ao abrir um assunto.
Não aparece de novo, nem para quem já tem respostas, nem com o Modo projetor. Rodar: cd build && bash run2.sh t_passeio.py"""
import sys
from playwright.sync_api import sync_playwright
from navegador import abrir, B

ERR = []
def ck(c, m):
    if not c: ERR.append(m); print('FALHOU:', m)

def pagina(b, antes=''):
    pg = b.new_page(viewport={'width': 390, 'height': 844}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.add_init_script("localStorage.setItem('eletriz:bemvindo','1');" + antes)
    pg.goto(B + 'index.html?q=edin'); pg.wait_for_timeout(1500)
    return pg, errs

with sync_playwright() as p:
    b = abrir(p, passeio=True)
    # aluno novo: 3 dicas em sequência
    pg, errs = pagina(b)
    d = pg.locator('#passeio')
    ck(d.is_visible() and 'Missão de hoje' in d.inner_text(), 'dica 1: missão (%r)' % (d.inner_text() if d.count() else ''))
    ck(pg.evaluate('document.activeElement && document.activeElement.id') == 'passprox', 'foco no botão Próxima')
    ck(pg.locator('#missao.passeio-alvo').count() == 1, 'missão destacada')
    pg.click('#passprox'); pg.wait_for_timeout(200)
    ck('Temas' in d.inner_text() and pg.locator('#licopen.passeio-alvo').count() == 1, 'dica 2: temas')
    pg.click('#passprox'); pg.wait_for_timeout(200)
    ck('Revisar' in d.inner_text() and pg.locator('#bnav [data-aba=revisar].passeio-alvo').count() == 1, 'dica 3: aba Revisar')
    ck(pg.inner_text('#passprox').strip() == 'Entendi', 'última dica: Entendi')
    pg.click('#passprox'); pg.wait_for_timeout(200)
    ck(not d.is_visible() and pg.locator('.passeio-alvo').count() == 0, 'fim do passeio some e tira o destaque')
    ck(pg.evaluate("localStorage.getItem('eletriz:passeio')") == '1', 'passeio guardado')
    ck(pg.evaluate('document.activeElement.id') == 'misir', 'fim do passeio: foco no Começar missão: %r' % pg.evaluate('document.activeElement.id'))
    pg.reload(); pg.wait_for_timeout(1500)
    ck(not pg.locator('#passeio').is_visible(), 'não aparece de novo')
    ck(not errs, 'sem erro: %s' % errs[:2]); pg.close()
    # sair da tela do assunto com o passeio aberto: a caixa some (não cobre a pergunta)
    pg, errs = pagina(b)
    ck(pg.locator('#passeio').is_visible(), 'passeio aberto antes de sair')
    pg.click('#go'); pg.wait_for_timeout(800)
    ck(pg.locator('#quiz').is_visible() and not pg.locator('#passeio').is_visible(), 'Modo estudo: a caixa de dicas some')
    pg.close()
    pg, errs = pagina(b)
    pg.click('#bnav [data-aba=perfil]', force=True); pg.wait_for_timeout(600)
    ck(not pg.locator('#passeio').is_visible(), 'trocar de aba: a caixa de dicas some')
    pg.close()
    # Pular e Esc também encerram
    pg, errs = pagina(b)
    pg.click('#passpular'); pg.wait_for_timeout(200)
    ck(not pg.locator('#passeio').is_visible() and pg.evaluate("localStorage.getItem('eletriz:passeio')") == '1', 'Pular encerra e guarda')
    pg.close()
    pg, errs = pagina(b)
    pg.keyboard.press('Escape'); pg.wait_for_timeout(200)
    ck(not pg.locator('#passeio').is_visible(), 'Esc fecha'); pg.close()
    # Esc com a lição aberta por cima fecha só a lição; o passeio continua
    pg, errs = pagina(b)
    pg.locator('#misir').dispatch_event('click'); pg.wait_for_timeout(500)
    ck(pg.locator('#licao').is_visible() and pg.locator('#passeio').count() == 1, 'lição aberta sobre o passeio')
    pg.keyboard.press('Escape'); pg.wait_for_timeout(500)
    ck(not pg.locator('#licao').is_visible() and pg.locator('#passeio').count() == 1 and pg.evaluate("localStorage.getItem('eletriz:passeio')") is None,
       'um Esc fecha só a lição')
    pg.close()
    # celular baixo (360 x 640): a caixa não cobre o que aponta
    pg, errs = pagina(b)
    pg.set_viewport_size({'width': 360, 'height': 640}); pg.reload(); pg.wait_for_timeout(1500)
    for n in (1, 2, 3):
        cobre = pg.evaluate("(()=>{const a=document.querySelector('.passeio-alvo').getBoundingClientRect(),c=document.getElementById('passeio').getBoundingClientRect();"
                            "return [a.bottom>c.top+1 && a.top<c.bottom-1, a.top<0 || a.bottom>innerHeight+1]})()")
        ck(cobre == [False, False], 'dica %d em 360x640: caixa sobre o destaque ou destaque fora da tela %r' % (n, cobre))
        pg.click('#passprox'); pg.wait_for_timeout(300)
    pg.close()
    # aluno antigo (já tem respostas) e Modo projetor: não aparece
    pg, errs = pagina(b, "localStorage.setItem('eletriz:perfil', JSON.stringify({e001: [1, 1]}));")
    ck(not pg.locator('#passeio').is_visible(), 'aluno antigo não vê'); pg.close()
    pg, errs = pagina(b, "localStorage.setItem('eletriz:proj', 'true');")
    ck(not pg.locator('#passeio').is_visible(), 'projetor ligado não vê'); pg.close()
    # conta pura
    pg, errs = pagina(b, "localStorage.setItem('eletriz:passeio', '1');")
    ck(pg.evaluate('Passeio.precisa()') is False, 'precisa() falso depois de visto'); pg.close()
    b.close()

print('OK' if not ERR else 'FALHAS: %d' % len(ERR)); sys.exit(1 if ERR else 0)
