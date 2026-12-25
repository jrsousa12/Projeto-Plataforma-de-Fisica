"""Painel do professor (painel-professor/) com o Firebase simulado: entrar, criar turma, ver alunos e baixar a planilha."""
import json,urllib.request,time
from playwright.sync_api import sync_playwright
from navegador import abrir
B='http://localhost:8123/painel-professor/';FB='http://127.0.0.1:8124'
CFG='window.NUVEM_CONFIG={apiKey:"k",projectId:"p",authBase:"%s/v1",tokenBase:"%s/v1",fsBase:"%s/v1"};'%(FB,FB,FB)
def semear(d):
    urllib.request.urlopen(urllib.request.Request(FB+'/__seed',data=json.dumps(d).encode(),method='POST'))
def doc(cod,perfil):
    return {"fields":{"codigo":{"stringValue":cod},"ts":{"integerValue":"1"},"dados":{"stringValue":json.dumps({"perfil":perfil,"q":{}})}}}
with sync_playwright() as p:
    b=abrir(p);errs=[]
    ctx=b.new_context(viewport={'width':390,'height':844},accept_downloads=True)
    ctx.route('**/firebase-config.js',lambda r:r.fulfill(body=CFG,content_type='application/javascript'))
    pg=ctx.new_page();pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.on('console',lambda m: errs.append(m.text) if m.type=='error' and 'favicon' not in m.text and 'status of 40' not in m.text else None)
    pg.goto(B);pg.wait_for_selector('#pem')
    pg.fill('#pem','prof@teste');pg.fill('#psen','errada');pg.click('#fent button');pg.wait_for_timeout(300)
    senha_errada='incorretos' in pg.inner_text('#pmsg')
    pg.fill('#psen','123456');pg.click('#fent button');pg.wait_for_selector('#fnova')
    pg.fill('#tnome','1º A');pg.fill('#tqtd','3');pg.click('#fnova button');pg.wait_for_selector('.codigos')
    cods=pg.eval_on_selector_all('.codigos b','e=>e.map(x=>x.textContent)')
    agora=int(time.time()*1000)
    semear({'u1':doc(cods[0],{'m001':[10,3,agora,{'1':5}]}),'u2':doc(cods[1],{'m002':[10,9,agora]}),'u9':{"fields":{"ts":{"integerValue":"1"},"dados":{"stringValue":"{}"}}}})
    pg.click('#volt');pg.wait_for_selector('#atu');pg.click('#atu');pg.wait_for_selector('.turmas a');pg.click('.turmas a')
    pg.wait_for_selector('tbody tr');pg.wait_for_function("!document.getElementById('errs').textContent.includes('Carregando')")
    linhas=pg.locator('tbody tr').count();aten=pg.locator('tbody tr.atencao').count()
    fora='ainda não entrou' in pg.locator('tbody tr').nth(2).inner_text()
    errs_txt=pg.inner_text('#errs')
    pg.screenshot(path='/tmp/painel_390.png',full_page=True)
    with pg.expect_download() as dl: pg.click('#csv')
    csv=open(dl.value.path(),'rb').read()
    bom=csv.startswith('\ufeff'.encode());n_csv=len(csv.decode('utf-8-sig').strip().split('\r\n'))
    pg.set_viewport_size({'width':1280,'height':900});pg.screenshot(path='/tmp/painel_1280.png',full_page=True)
    pg.click('tbody tr.atencao a');pg.wait_for_selector('.semanas');aluno='30% de acertos' in pg.inner_text('#tela')
    pg.reload();pg.wait_for_selector('#tela h2');sessao_fica=pg.locator('#pem').count()==0
    pg.click('#sair');pg.wait_for_selector('#pem')
    print('senha errada avisa',senha_errada,'códigos',len(cods),'linhas',linhas,'atenção',aten,'não entrou',fora,'csv',bom,n_csv,'aluno',aluno,'sessão fica',sessao_fica,'erros',errs)
    print('mais erradas:',errs_txt[:120].replace('\n',' | '))
    b.close()
    assert senha_errada and len(cods)==3 and linhas==3 and aten==1 and fora and bom and n_csv==4 and aluno and sessao_fica and not errs, 'falhou'
    assert 'Errada mais marcada' in errs_txt, 'sem alternativa mais marcada'
