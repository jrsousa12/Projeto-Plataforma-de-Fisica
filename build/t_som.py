"""Som e vibração (fx.js): som começa ligado (quem desligou antes continua sem som); acerto vibra duplo [40,60,40],
erro vibra 120 ms; botão #vib em Perfil liga/desliga a vibração (eletriz:vib) com aria-pressed."""
from playwright.sync_api import sync_playwright
from navegador import abrir, B

ESPIAO = """
window.__vib=[];window.__tons=0;
navigator.vibrate=function(p){window.__vib.push(JSON.stringify(p));return true};
window.AudioContext=function(){this.currentTime=0;this.state='running';this.destination={};
 this.createOscillator=function(){window.__tons++;return{frequency:{},connect(){},start(){},stop(){},type:''}};
 this.createGain=function(){return{gain:{setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){}}};this.resume=function(){}};
"""
with sync_playwright() as p:
    b = abrir(p); errs = []
    ctx = b.new_context(viewport={'width': 400, 'height': 820}); ctx.add_init_script(ESPIAO); pg = ctx.new_page()
    pg.on('pageerror', lambda e: errs.append(str(e)))
    qz = lambda c: pg.evaluate("c=>__qz(c)", c)
    def responder(certo):
        qz("order=[Q.findIndex(function(d){return !d.g})].concat(order.slice(1));i=0;res=[];show()")
        k = qz('perm.indexOf(Q[order[i]].a)') if certo else qz('perm.findIndex(function(o){return o!==Q[order[i]].a})')
        pg.evaluate("window.__vib=[];window.__tons=0")
        pg.locator('#opts .opt').nth(k).click(); pg.wait_for_timeout(150)
        return pg.evaluate("[window.__vib,window.__tons]")
    pg.goto(B + 'index.html?q=termo#debug'); pg.wait_for_timeout(500)
    assert pg.get_attribute('#snd', 'aria-pressed') == 'true', 'som deveria começar ligado'
    assert pg.get_attribute('#vib', 'aria-pressed') == 'true', 'vibração deveria começar ligada'
    pg.click('#go'); pg.wait_for_timeout(300)
    v, t = responder(True); assert v == ['[40,60,40]'] and t > 0, ('acerto', v, t)
    pg.click('#next'); pg.wait_for_timeout(200)
    v, t = responder(False); assert v == ['120'] and t > 0, ('erro', v, t)
    # desligar a vibração em Perfil (sem a rodada guardada, que volta sozinha ao recarregar)
    pg.goto(B + 'index.html'); pg.evaluate("localStorage.removeItem('termo:sess')"); pg.goto(B + 'index.html?q=termo#debug'); pg.wait_for_timeout(500)
    pg.click('#bnav [data-aba=perfil]'); pg.wait_for_timeout(200); pg.click('#vib')
    assert pg.get_attribute('#vib', 'aria-pressed') == 'false' and pg.evaluate("localStorage.getItem('eletriz:vib')") == 'false'
    pg.click('#bnav [data-aba=inicio]'); pg.wait_for_timeout(200); pg.click('#go'); pg.wait_for_timeout(300)
    v, t = responder(False); assert v == [] and t > 0, ('vibração desligada', v, t)
    # quem desligou o som antes continua sem som
    pg.goto(B + 'index.html'); pg.evaluate("localStorage.setItem('eletriz:snd','false');localStorage.removeItem('termo:sess')")
    pg.goto(B + 'index.html?q=termo#debug'); pg.wait_for_timeout(500)
    assert pg.get_attribute('#snd', 'aria-pressed') == 'false'
    pg.click('#go'); pg.wait_for_timeout(300)
    v, t = responder(True); assert t == 0, ('som desligado tocou', t)
    # simulado: som e vibração não entregam a resposta
    pg.goto(B + 'index.html'); pg.evaluate("localStorage.removeItem('eletriz:snd');localStorage.removeItem('eletriz:vib');localStorage.removeItem('termo:sess')")
    pg.goto(B + 'index.html?q=termo#debug'); pg.wait_for_timeout(500); pg.click('#mopen'); pg.wait_for_timeout(300)
    pg.evaluate("window.__vib=[];window.__tons=0"); pg.locator('#opts .opt').nth(0).click(); pg.wait_for_timeout(150)
    assert pg.evaluate("[window.__vib,window.__tons]") == [[], 0], 'simulado entregou a resposta pelo som'
    print('erros', errs); assert not errs; b.close()
