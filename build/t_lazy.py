from playwright.sync_api import sync_playwright
from navegador import abrir
B='http://localhost:8123/'
with sync_playwright() as p:
    b=abrir(p);errs=[]
    for q in tuple(__import__("lista_quizzes").ids())+(None,):
        pg=b.new_context().new_page();reqs=[];pg.on('request',lambda r:reqs.append(r.url.split('/')[-1].split('?')[0]))
        pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.goto(B+'index.html'+('?q='+q if q else ''));pg.wait_for_timeout(900)
        arq=sorted(x for x in reqs if x.startswith(('perguntas','quiz-','figuras')))
        n=pg.evaluate("(window.BANKS&&Object.keys(BANKS).map(k=>k+':'+BANKS[k].length).join(','))||'-'")
        home=pg.locator('#home:not(.hidden)').count()
        print(q or 'landing','-> carregou:',arq,'| bancos:',n,'| tela de quiz:',home)
        if q:
            assert f'perguntas-{q}.js' in arq and f'quiz-{q}.js' in arq, f'{q}: não carregou arquivos próprios: {arq}'
            assert home==1, f'{q}: #home não ficou visível'
        else:
            assert not [x for x in arq if x.startswith(('perguntas-','quiz-'))], f'landing carregou bancos antes da hora: {arq}'
    print('erros',errs);b.close()
    assert not errs, f'errs={errs}'
