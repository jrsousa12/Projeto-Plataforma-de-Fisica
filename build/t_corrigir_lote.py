"""Testes do corretor em lote (build/corrigir_teoria_lote.py).
Alterna questões via JSON sem abrir o banco inteiro.
"""
import os, json, tempfile, shutil, subprocess, sys
AQUI = os.path.dirname(os.path.abspath(__file__))
os.chdir(AQUI)
sys.path.insert(0, AQUI)

import corrigir_teoria_lote as CTL
ok = bad = 0

def ck(nome, cond):
    global ok, bad
    if cond:
        ok += 1
    else:
        bad += 1
        print("FALHOU:", nome)

# 1) Função principal existe
ck("corrigir_teoria_lote.py tem main()", hasattr(CTL, "main"))

# 2) Teste em cópia temporária dos bancos
tmp = tempfile.mkdtemp()
try:
    # Copia bancos para temp
    for f in os.listdir(os.path.join(AQUI, "..")):
        if f.startswith("perguntas-") and f.endswith(".js"):
            shutil.copy(os.path.join(AQUI, "..", f), tmp)
    
    # Cria JSON de correção
    correcoes = [
        {"id": "q001", "h": "Nova dica de teste", "a": 0},
    ]
    json_path = os.path.join(tmp, "correcoes_teste.json")
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(correcoes, f, ensure_ascii=False)
    
    # Roda o corretor com QUESTAO_RAIZ
    env = dict(os.environ, QUESTAO_RAIZ=tmp)
    r = subprocess.run([
        sys.executable, os.path.join(AQUI, "corrigir_teoria_lote.py"),
        json_path
    ], capture_output=True, text=True, env=env, cwd=tmp)  # cwd = tmp so QUESTAO_RAIZ=tmp works
    
    ck("corretor roda sem erro", r.returncode == 0)
    ck("corretor relata alteração", "alterada" in r.stdout.lower() or "nada mudou" in r.stdout.lower())
    
    # 3) Teste com campo tipo lista (o:=)
    correcoes2 = [
        {"id": "q002", "o": ["A", "B", "C", "D"]}
    ]
    json_path2 = os.path.join(tmp, "correcoes_teste2.json")
    with open(json_path2, "w", encoding="utf-8") as f:
        json.dump(correcoes2, f, ensure_ascii=False)
    
    r = subprocess.run([
        sys.executable, os.path.join(AQUI, "corrigir_teoria_lote.py"),
        json_path2
    ], capture_output=True, text=True, env=env, cwd=tmp)
    
    ck("corretor aceita lista o:=", r.returncode == 0)
    
    # 4) Teste erro: ID inexistente
    correcoes3 = [{"id": "zz999", "h": "teste"}]
    json_path3 = os.path.join(tmp, "correcoes_teste3.json")
    with open(json_path3, "w", encoding="utf-8") as f:
        json.dump(correcoes3, f, ensure_ascii=False)
    
    r = subprocess.run([
        sys.executable, os.path.join(AQUI, "corrigir_teoria_lote.py"),
        json_path3
    ], capture_output=True, text=True, env=env, cwd=tmp)
    
    ck("corretor reporta erro em ID inexistente", "ERRO" in r.stdout and "zz999" in r.stdout)
    
    # 5) Teste sem arquivo
    r = subprocess.run([
        sys.executable, os.path.join(AQUI, "corrigir_teoria_lote.py"),
        "arquivo_inexistente.json"
    ], capture_output=True, text=True, cwd=AQUI)
    
    ck("corretor falha sem arquivo", r.returncode != 0)
    
finally:
    shutil.rmtree(tmp, ignore_errors=True)

print(f"\nCorrigir_lote: {ok} OK, {bad} FALHOU")
sys.exit(1 if bad else 0)
