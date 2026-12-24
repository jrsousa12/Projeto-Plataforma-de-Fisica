"""Laboratório de ondas (lab-*.js): botão só no quiz Ondas; cada aba desenha e calcula certo; Voltar fecha.
Uso: python3 t_lab.py [pasta]  (com pasta, salva capturas claro/escuro de cada aba para conferir o visual)."""
import sys
from playwright.sync_api import sync_playwright
from navegador import abrir
FOTO = sys.argv[1] if len(sys.argv) > 1 else ''
# canvas com algo desenhado (algum pixel não transparente)
PINTADO = """id=>{const c=document.getElementById(id),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
for(let i=3;i<d.length;i+=4)if(d[i])return true;return false}"""
with sync_playwright() as p:
    b = abrir(p)
    pg = b.new_page(viewport={'width': 400, 'height': 900}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto('http://localhost:8123/index.html?q=eletro'); pg.wait_for_timeout(500)
    assert pg.locator('#labopen').is_hidden(), 'botão do laboratório apareceu fora do quiz Ondas'
    pg.goto('http://localhost:8123/index.html?q=onda'); pg.wait_for_timeout(600)
    assert pg.locator('#labopen').is_visible(), 'botão do laboratório não apareceu no quiz Ondas'
    pg.click('#labopen'); pg.wait_for_timeout(300)
    assert pg.locator('#lab:not(.hidden)').count() and pg.locator('#home.hidden').count(), 'tela do laboratório não abriu'
    abas = pg.eval_on_selector_all('#lab [data-aba]', 'l=>l.map(b=>b.textContent)')
    assert abas == ['Osciloscópio', 'Meios', 'Ressonância', 'Fenômeno', 'Meu som', 'Diário'], abas
    txt = lambda s: pg.text_content(s).strip()
    # Osciloscópio: λ = 340 / f e T = 1 / f
    assert pg.evaluate(PINTADO, 'lab-osc1') and pg.evaluate(PINTADO, 'lab-osc2'), 'osciloscópio sem desenho'
    assert txt('#lab-lam') == '0,77 m' and txt('#lab-per') == '2,27 ms', (txt('#lab-lam'), txt('#lab-per'))
    pg.fill('#lab-f', '680'); pg.dispatch_event('#lab-f', 'input')
    assert txt('#lab-lam') == '0,50 m' and txt('#lab-fv') == '680 Hz', txt('#lab-lam')
    pg.click('#lab-play'); pg.wait_for_timeout(200)
    assert 'Parar' in txt('#lab-play') or 'som' in txt('#lab-play'), txt('#lab-play')
    print('osciloscópio ok |', txt('#lab-play'))
    # Meios: mesma frequência, λ = v / f
    pg.click('[data-aba=meios]'); pg.wait_for_timeout(200)
    assert [txt('#lab-lam-' + m) for m in ('ar', 'agua', 'aco')] == ['0,77 m', '3,41 m', '11,36 m']
    assert all(pg.evaluate(PINTADO, 'lab-cv-' + m) for m in ('ar', 'agua', 'aco')), 'meios sem desenho'
    pg.click('#lab-corre'); pg.wait_for_timeout(1300)
    w = pg.evaluate("['ar','aco'].map(m=>document.getElementById('lab-b-'+m).getBoundingClientRect().width)")
    assert 0 < w[0] < w[1] * 0.1, 'corrida de 1 s: barras erradas %s' % w
    print('meios ok | barras', w)
    # Ressonância: harmônico n tem n + 1 nós e n ventres
    pg.click('[data-aba=res]'); pg.wait_for_timeout(200)
    assert pg.evaluate(PINTADO, 'lab-cvr'), 'ressonância sem desenho'
    pg.click('[data-n="3"]')
    assert (txt('#lab-rn'), txt('#lab-rv'), txt('#lab-rl')) == ('4', '3', 'L = 3λ / 2'), txt('#lab-rl')
    print('ressonância ok |', txt('#lab-rl'))
    # Fenômeno: eco a 170 m chega em 2·170/340 = 1 s (com "reduzir movimento" vai direto ao fim)
    pg.click('[data-aba=fen]'); pg.wait_for_timeout(200)
    pg.click('#lab-fplay'); pg.wait_for_timeout(4500)
    assert 'O eco chega em t = 2 · d / v = 2 · 170 / 340 = 1,00 s' == txt('#lab-fler'), txt('#lab-fler')
    pg.click('[data-cen=trovao]'); pg.click('#lab-fplay'); pg.wait_for_timeout(4500)
    assert txt('#lab-fler').endswith('1700 / 340 = 5,0 s'), txt('#lab-fler')
    assert pg.evaluate(PINTADO, 'lab-fc') and pg.evaluate(PINTADO, 'lab-fg'), 'fenômeno sem desenho'
    print('fenômeno ok |', txt('#lab-fler'))
    # Meu som: sem microfone no teste, só confere a tela (o botão e o aviso de privacidade)
    pg.click('[data-aba=mic]'); pg.wait_for_timeout(200)
    assert pg.locator('#lab-mon').is_visible() and 'Nada é gravado' in txt('#lab-mst'), txt('#lab-mst')
    # Diário: salvar, continuar lá depois de recarregar, apagar
    pg.click('[data-aba=diario]'); pg.wait_for_timeout(200)
    pg.fill('#lab-dsom', 'buzina de moto'); pg.select_option('#lab-dalt', 'Agudo'); pg.click('#lab-dform .btn')
    assert 'Meus registros (1)' in txt('#lab'), 'diário não salvou'
    pg.reload(); pg.wait_for_timeout(600); pg.click('#labopen'); pg.click('[data-aba=diario]'); pg.wait_for_timeout(200)
    assert 'buzina de moto' in txt('.lab-reg') and 'Agudo' in txt('.lab-reg'), 'diário não guardou no aparelho'
    pg.once('dialog', lambda d: d.accept()); pg.click('[data-del]'); pg.wait_for_timeout(200)
    assert 'Meus registros (0)' in txt('#lab'), 'diário não apagou'
    print('meu som e diário ok')
    if FOTO:
        for tema in ('light', 'dark'):
            pg.evaluate("t=>document.documentElement.setAttribute('data-theme',t)", tema)
            for a in ('osc', 'meios', 'res', 'fen', 'mic', 'diario'):
                pg.click('[data-aba=%s]' % a); pg.wait_for_timeout(300)
                pg.screenshot(path='%s/lab-%s-%s.png' % (FOTO, a, tema), full_page=True)
    # Voltar fecha o laboratório e para o vigia
    pg.click('#labback'); pg.wait_for_timeout(600)
    assert pg.locator('#lab.hidden').count() and pg.locator('#home:not(.hidden)').count(), 'Voltar não saiu do laboratório'
    assert not errs, errs
    print('laboratório ok')
    b.close()
