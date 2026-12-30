"""Modo projetor (app-projetor.js): liga no Perfil (#proj) ou na tela do assunto (#projb); sempre claro, letra maior,
esconde anéis, apelido e selos; a resposta (cores, painel, som) só aparece em "Mostrar resposta"; no cronometrado o
tempo esgota e o botão aparece; no simulado o botão nunca aparece."""
from playwright.sync_api import sync_playwright
import time
from navegador import abrir, B

def pronta(pg):
    """Espera a pergunta na tela: a troca de tela é animação de CSS (tempo real, fora do relógio falso)."""
    for _ in range(60):
        if pg.evaluate("!!document.querySelector('#opts .opt:not([disabled])') && !document.getElementById('quiz').classList.contains('hidden') && !document.querySelector('main>section[class*=tr-]')"): break
        time.sleep(0.1); pg.clock.run_for(50)
    pg.clock.run_for(300)
    # a tela ainda pode estar se mexendo (rolagem e transição em tempo real): espera a 1ª alternativa parar
    pos = None
    for _ in range(30):
        p2 = pg.evaluate("(()=>{const o=document.querySelector('#opts .opt');return o?Math.round(o.getBoundingClientRect().top)+':'+scrollY:''})()")
        if p2 and p2 == pos: break
        pos = p2; time.sleep(0.1)

ESPIA = "window.__hit=0;const h=FX.hit;FX.hit=function(){__hit++;return h.apply(this,arguments)};0"
ERRADA = "__qz('perm.indexOf(Q[order[i]].a)')"
CERTOS = "+(getComputedStyle(document.querySelector('#opts .opt.right')).backgroundColor!==getComputedStyle(document.querySelector('#opts .opt:not(.right):not(.wrong)')).backgroundColor)"

with sync_playwright() as p:
    b = abrir(p); errs = []
    ctx = b.new_context(viewport={'width': 400, 'height': 820}); pg = ctx.new_page(); pg.clock.install()
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(B + 'index.html'); pg.clock.run_for(600)
    pg.evaluate("localStorage.setItem('eletriz:theme',JSON.stringify('dark'));localStorage.removeItem('termo:sess')")
    pg.goto('about:blank'); pg.goto(B + 'index.html?q=termo#debug'); pg.clock.run_for(800)
    f0 = pg.evaluate("parseFloat(getComputedStyle(document.querySelector('.atopo b,.atopo h2,.atopo')).fontSize)")
    pg.click('#prof summary'); pg.clock.run_for(100)  # projetor fica em Para o professor
    tb = pg.evaluate("(()=>{const b=document.getElementById('projb'),s=b.querySelector('small'),r=document.createRange();r.selectNodeContents(b.childNodes[b.childNodes.length-2]||b);return [s.getBoundingClientRect().top,b.getBoundingClientRect().top]})()")
    assert tb[0] > tb[1] + 22, ('descrição do projetor abaixo do título', tb)
    pg.click('#projb'); pg.clock.run_for(200)
    assert pg.evaluate("localStorage.getItem('eletriz:proj')") == 'true' and pg.get_attribute('html', 'data-proj') is not None
    assert pg.get_attribute('html', 'data-theme') == 'light', 'projetor sempre claro'
    # estudo: errar sem revelar
    # recarregar com o projetor ligado continua claro
    pg.goto('about:blank'); pg.goto(B + 'index.html?q=termo#debug'); pg.clock.run_for(800)
    assert pg.get_attribute('html', 'data-theme') == 'light', 'projetor perdeu o tema claro ao recarregar'
    pg.click('#go'); pronta(pg); pg.evaluate(ESPIA)
    sinais = "[document.getElementById('pts').textContent,document.querySelectorAll('#dots .ok,#dots .bad').length,document.getElementById('seqbar')?document.getElementById('seqbar').className:'']" 
    fq = pg.evaluate("parseFloat(getComputedStyle(document.getElementById('q')).fontSize)")
    assert fq >= 1.3 * 19.2 - 0.5, ('letra maior', fq)
    s0 = pg.evaluate(sinais)
    a = pg.evaluate(ERRADA); pg.locator('#opts .opt').nth(a).click(); pg.clock.run_for(500)
    assert pg.evaluate(sinais) == s0, ('pontos, bolinhas ou sequência entregaram o acerto', s0, pg.evaluate(sinais))
    pg.click('#mostrar'); pg.clock.run_for(300); pg.click('#next'); pg.clock.run_for(400); pronta(pg)
    a = pg.evaluate(ERRADA); pg.locator('#opts .opt').nth((a + 1) % pg.locator('#opts .opt').count()).click()  # há questões de V ou F (2 alternativas); pg.clock.run_for(100)
    assert pg.locator('#opts .opt.wrong').count() == 1, ('clique não marcou', pg.evaluate("[...document.querySelectorAll('#opts .opt')].map(b=>b.className+(b.disabled?'*':'')).join('|')"))
    assert 'shake' not in pg.evaluate("getComputedStyle(document.querySelector('#opts .opt.wrong')).animationName"), 'a errada treme'
    pg.clock.run_for(400)
    assert not pg.locator('#painel.on').count() and pg.evaluate(CERTOS) == 0 and pg.evaluate('__hit') == 1, 'revelou antes de mostrar'
    assert pg.locator('#mostrar').is_visible(), 'botão Mostrar resposta'
    ls = pg.evaluate("[...document.querySelectorAll('#opts .opt .l')].map(l=>getComputedStyle(l).backgroundColor)")
    assert len(set(ls)) == 1, ('letras diferentes entregam a resposta', ls)
    pg.click('#mostrar'); pg.clock.run_for(500)
    assert pg.locator('#painel.on.no').count() == 1 and pg.evaluate(CERTOS) >= 1 and pg.evaluate('__hit') == 2
    assert not pg.locator('#mostrar').is_visible()
    pg.click('#next'); pg.clock.run_for(400)
    assert not pg.locator('#mostrar').is_visible() and not pg.locator('#painel.on').count(), 'próxima pergunta começa escondida'
    # cronometrado: tempo esgota -> Mostrar resposta
    pg.goto('about:blank'); pg.goto(B + 'index.html'); pg.clock.run_for(600)
    pg.evaluate("localStorage.removeItem('termo:sess')"); pg.goto('about:blank'); pg.goto(B + 'index.html?q=termo#debug'); pg.clock.run_for(800)
    pg.click('#go2'); pg.clock.run_for(400); pronta(pg)
    pg.evaluate("__qz('pick(-1)')"); pg.clock.run_for(300)  # o mesmo que o relógio chama ao esgotar (o relógio real é coberto por t_relogio/t_painel)
    assert pg.locator('#mostrar').is_visible() and not pg.locator('#painel.on').count(), ('cronometrado: tempo esgotou', pg.evaluate("[location.href,[...document.querySelectorAll('main>section:not(.hidden)')].map(s=>s.id).join(','),document.getElementById('tseg')&&document.getElementById('tseg').textContent,document.querySelectorAll('#opts .opt[disabled]').length,document.getElementById('mostrar').hidden]"))
    # simulado: nunca aparece
    pg.goto('about:blank'); pg.goto(B + 'index.html'); pg.clock.run_for(600)
    pg.evaluate("localStorage.removeItem('termo:sess')"); pg.goto('about:blank'); pg.goto(B + 'index.html?q=termo#debug'); pg.clock.run_for(800)
    pg.click('#mopen'); pg.clock.run_for(300); pronta(pg)
    if pg.locator('#mgo').count() and pg.locator('#mgo').is_visible(): pg.click('#mgo'); pg.clock.run_for(400)
    pg.locator('#opts .opt').first.click(); pg.clock.run_for(500)
    assert not pg.locator('#mostrar').is_visible(), 'simulado sem Mostrar resposta'
    # Início e Perfil: esconde anéis, apelido e selos; #proj desliga
    pg.goto('about:blank'); pg.goto(B + 'index.html'); pg.clock.run_for(800)
    assert not pg.locator('#aneis').is_visible(), 'anéis escondidos'
    pg.click('#bnav [data-aba=perfil]'); pg.clock.run_for(400)
    assert not pg.locator('#pconq').is_visible() and not pg.locator('#pnome').is_visible(), 'selos e apelido escondidos'
    assert pg.get_attribute('#proj', 'aria-pressed') == 'true'
    pg.click('#proj'); pg.clock.run_for(200)
    assert pg.get_attribute('html', 'data-proj') is None and pg.get_attribute('html', 'data-theme') == 'dark', 'desligar volta ao tema salvo'
    assert pg.locator('#pconq').is_visible()
    print('erros', errs); assert not errs; b.close()
