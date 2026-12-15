from playwright.sync_api import sync_playwright
from navegador import abrir
with sync_playwright() as p:
    b=abrir(p);pg=b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8123/editor.html');pg.wait_for_timeout(400);pg.fill('#cn','30');pg.click('#cg')
    t=pg.eval_on_selector_all('#clist b','e=>e.map(x=>x.textContent)');import re
    fmt=all(re.fullmatch(r'[A-Z2-9]{4}-[A-Z2-9]{4}',x) for x in t)
    print('códigos:',len(t),'únicos:',len(set(t)),'formato ok:',fmt,'exemplo:',t[0],'erros',errs)
    b.close()
    assert len(t)==30 and len(set(t))==30 and fmt and not errs, f'codigos={len(t)} unicos={len(set(t))} fmt={fmt} errs={errs}'
