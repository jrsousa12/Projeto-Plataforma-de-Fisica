"""Versão do app (app-versao.js, sw.js, build/versao.py): o sw.js responde o número de versao.json; o Perfil mostra
"Versão do app: X"; depois de atualizar, avisa uma vez; a faixa de versão nova tem o botão Atualizar; versao.py
soma 1 no último dígito quando algo muda e não mexe quando nada muda; notificação de versão nova
(app-notificacao.js) desligada de início, liga com permissão e guarda a escolha para o sw.js."""
import json, os, subprocess, sys
from playwright.sync_api import sync_playwright
from navegador import abrir, B

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + os.sep
num = json.load(open(R + 'versao.json', encoding='utf-8'))['numero']
assert ('var VERSAO = "%s"' % num) in open(R + 'sw.js', encoding='utf-8').read(), 'sw.js com o número de versao.json'

# versao.py: nada mudou -> mesmo número; algo mudou (hash diferente) -> último dígito + 1
orig_j, orig_sw = open(R + 'versao.json', encoding='utf-8').read(), open(R + 'sw.js', encoding='utf-8').read()
try:
    roda = lambda *a: subprocess.run([sys.executable, R + 'build/versao.py', *a], check=True, capture_output=True)
    roda(); assert json.load(open(R + 'versao.json'))['numero'] == num, 'sem mudança, mesmo número'
    d = json.loads(orig_j); d['hash'] = 'quiz-fisica-velho'; open(R + 'versao.json', 'w').write(json.dumps(d))
    roda(); x, y, z = num.split('.')
    novo = '%s.%s.%d' % (x, y, int(z) + 1)
    assert json.load(open(R + 'versao.json'))['numero'] == novo, 'mudou algo, +1'
    assert ('var VERSAO = "%s"' % novo) in open(R + 'sw.js').read()
    roda('--grande'); assert json.load(open(R + 'versao.json'))['numero'] == '%s.%d.0' % (x, int(y) + 1), '--grande'
finally:
    open(R + 'versao.json', 'w', encoding='utf-8').write(orig_j); open(R + 'sw.js', 'w', encoding='utf-8').write(orig_sw)

with sync_playwright() as p:
    b = abrir(p); errs = []
    ctx = b.new_context(viewport={'width': 400, 'height': 820}); pg = ctx.new_page()
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(B + 'index.html')
    pg.wait_for_function("localStorage.getItem('eletriz:versao')", timeout=60000)  # instalou: só guarda
    assert pg.evaluate("localStorage.getItem('eletriz:versao')") == num
    assert pg.locator('.avisover').count() == 0, 'primeira instalação não avisa'
    assert pg.evaluate("Versao.perguntar()") == num, 'sw.js responde a versão'
    assert pg.inner_text('#pversao') == 'Versão do app: ' + num, pg.inner_text('#pversao')
    # depois de atualizar (versão guardada era outra): avisa uma vez
    pg.evaluate("localStorage.setItem('eletriz:versao','0.0.1')"); pg.reload()
    pg.wait_for_selector('.avisover', timeout=10000)
    assert pg.inner_text('.avisover') == 'App atualizado para a versão %s.' % num
    pg.reload(); pg.wait_for_timeout(1500)
    assert pg.locator('.avisover').count() == 0, 'avisa só uma vez'
    # faixa de versão nova: número, botão Atualizar que recarrega, só some no toque
    pg.evaluate("window.__rec=0;Versao.recarregar=function(){window.__rec++};Versao.faixa('9.9.9');Versao.faixa('9.9.10')")
    assert pg.locator('#faixaver').count() == 1, 'uma faixa só'
    assert 'Versão nova (9.9.10) pronta.' in pg.inner_text('#faixaver')
    pg.wait_for_timeout(5500); assert pg.locator('#faixaver').is_visible(), 'faixa não some sozinha'
    pg.click('#faixaver button'); assert pg.evaluate('window.__rec') == 1, 'Atualizar recarrega'
    # notificação (app-notificacao.js): desligada de início; liga com permissão; a escolha vai ao cache do sw.js
    c3 = b.new_context(viewport={'width': 400, 'height': 820}, permissions=['notifications']); p3 = c3.new_page()
    p3.on('pageerror', lambda e: errs.append(str(e)))
    p3.goto(B + 'index.html'); p3.wait_for_function("localStorage.getItem('eletriz:versao')", timeout=60000)
    avisos = "caches.open('fisica-avisos').then(c=>c.match('notificar')).then(r=>r?r.text():null)"
    p3.evaluate("Abas.ir('perfil')"); p3.wait_for_timeout(300)
    assert p3.locator('#notif').is_visible() and p3.get_attribute('#notif', 'aria-pressed') == 'false', 'começa desligada'
    p3.click('#notif'); p3.wait_for_function("document.getElementById('notif').getAttribute('aria-pressed')==='true'")
    assert p3.evaluate(avisos) == 'sim' and 'Pronto' in p3.inner_text('#notifmsg')
    p3.reload(); p3.evaluate("Abas.ir('perfil')"); p3.wait_for_timeout(300)
    assert p3.get_attribute('#notif', 'aria-pressed') == 'true', 'continua ligada ao voltar'
    assert p3.evaluate("caches.keys()").count('fisica-avisos') == 1, 'sw.js não apaga o cache da escolha'
    p3.click('#notif'); p3.wait_for_function("document.getElementById('notif').getAttribute('aria-pressed')==='false'")
    assert p3.evaluate(avisos) == 'nao'
    # celular que não deixa: fica desligada e explica
    p3.evaluate("void Object.defineProperty(Notification,'requestPermission',{value:()=>Promise.resolve('denied')})")
    p3.click('#notif'); p3.wait_for_timeout(400)
    assert p3.get_attribute('#notif', 'aria-pressed') == 'false' and 'não deixou' in p3.inner_text('#notifmsg')
    assert not errs, ('erros', errs)
    b.close()
print('t_versao: ok')
