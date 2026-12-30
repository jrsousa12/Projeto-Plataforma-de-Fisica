#!/usr/bin/env python3
"""Atualiza a versão do cache do sw.js a partir do conteúdo dos arquivos (muda sozinha quando algo muda)
e o número que o aluno vê (VERSAO, guardado em versao.json): se algo mudou, soma 1 no último dígito
(1.0.0 -> 1.0.1). Novidade grande: `python3 build/versao.py --grande` (1.0.7 -> 1.1.0)."""
import hashlib,re,os,sys
A=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+os.sep
sw=open(A+'sw.js',encoding='utf-8').read()
import json,subprocess
lista=re.search(r'BASE\s*=\s*\[(.*?)\]',sw,re.S).group(1)
arqs=[x for x in re.findall(r'"([^"]+)"',lista) if x!='./']
arqs+=json.loads(subprocess.check_output(['node','-e','console.log(JSON.stringify(require(process.argv[1]).todosArquivos()))',A+'quizzes.js'],text=True))  # arquivos dos quizzes (quizzes.js)
if os.path.exists(A+'imagens.js'): arqs+=json.loads(re.search(r'IMAGENS\s*=\s*(\[.*?\])',open(A+'imagens.js',encoding='utf-8').read(),re.S).group(1))  # figuras do conversor
h=hashlib.sha1()
for f in sorted(arqs):
    p=A+f
    if os.path.exists(p): h.update(f.encode());h.update(open(p,'rb').read())
    else: print('aviso: arquivo do cache não existe:',f)
v='quiz-fisica-'+h.hexdigest()[:8]
sw2=re.sub(r'quiz-fisica-[a-z0-9]+',v,sw,count=1)
J=A+'versao.json'
dados=json.load(open(J,encoding='utf-8')) if os.path.exists(J) else {'numero':'1.0.0','hash':v}
x,y,z=map(int,dados['numero'].split('.'))
if '--grande' in sys.argv: dados['numero']='%d.%d.0'%(x,y+1)
elif dados['hash']!=v: dados['numero']='%d.%d.%d'%(x,y,z+1)
dados['hash']=v
json.dump(dados,open(J,'w',encoding='utf-8'),ensure_ascii=False);open(J,'a').write('\n')
linha='var VERSAO = "%s"; /* número que o aluno vê (build/versao.py) */'%dados['numero']
sw2=re.sub(r'var VERSAO = .*',linha,sw2,count=1) if 'var VERSAO' in sw2 else sw2.replace('var CACHE','%s\nvar CACHE'%linha,1)
open(A+'sw.js','w',encoding='utf-8').write(sw2)
print('cache:',v,'| versão:',dados['numero'])
