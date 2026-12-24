from playwright.sync_api import sync_playwright
from navegador import abrir
with sync_playwright() as p:
    b=abrir(p)
    pg=b.new_page(viewport={'width':400,'height':820}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8123/index.html?q=fluidos')
    pg.wait_for_function("() => window.FIG && FIG.empuxo && FIG.prensa && FIG.torricelli")
    pg.evaluate('''()=>{var h="";["empuxo","prensa","torricelli"].forEach(function(k){h+='<div class="fig" style="margin:6px"><svg viewBox="0 0 320 140">'+FIG[k].s+'</svg></div>'});document.body.innerHTML='<div style="max-width:420px;margin:0 auto">'+h+'</div>'}''')
    svgs=pg.locator('.fig svg').count()
    nodes=[pg.locator('.fig svg').nth(i).locator('*').count() for i in range(svgs)]
    pg.screenshot(path='/tmp/figs2.png',full_page=True); b.close()
    assert svgs==3 and all(n>=3 for n in nodes) and not errs, f'svgs={svgs} nodes={nodes} errs={errs}'
