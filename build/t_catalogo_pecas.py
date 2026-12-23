"""Testes do catálogo de peças (build/catalogo_pecas.py).
Gera build/catalogo_pecas.md com as 33 peças documentadas.
"""
import os, json, subprocess, sys
AQUI = os.path.dirname(os.path.abspath(__file__))
os.chdir(AQUI)
sys.path.insert(0, AQUI)

import catalogo_pecas
ok = bad = 0

def ck(nome, cond):
    global ok, bad
    if cond:
        ok += 1
    else:
        bad += 1
        print("FALHOU:", nome)

# 1) Função principal existe
ck("catalogo_pecas.py tem gerar()", hasattr(catalogo_pecas, "gerar"))

# 2) Executa a geração
r = subprocess.run([
    sys.executable, os.path.join(AQUI, "catalogo_pecas.py")
], capture_output=True, text=True, cwd=AQUI)

ck("catalogo_pecas.py roda sem erro", r.returncode == 0)

# 3) Arquivo de saída existe
saida = os.path.join(AQUI, "catalogo_pecas.md")
ck("catalogo_pecas.md gerado", os.path.exists(saida))

# 4) Valida conteúdo do markdown
with open(saida, encoding="utf-8") as f:
    md = f.read()

ck("markdown tem título", "# Catálogo de peças das animações" in md)
ck("markdown lista 4 arquivos", all(x in md for x in [
    "### figuras-anim-kit.js",
    "### figuras-anim-pecas.js",
    "### figuras-anim-passos.js",
    "### figuras-anim.js",
]))
ck("markdown tem total de 33 peças", "Total: 33 peça(s)" in md)

# 5) Cada peça tem formato correto (nome + parâmetros)
linhas = md.splitlines()
pecas = [l for l in linhas if l.startswith("- **`N.")]
ck("encontrou 33 peças no markdown", len(pecas) == 33)

# 6) Verifica algumas peças conhecidas
ck("tem N.chama", any("N.chama(" in p for p in pecas))
ck("tem N.seta", any("N.seta(" in p for p in pecas))
ck("tem N.ch", any("N.ch(" in p for p in pecas))
ck("tem N.calc", any("N.calc(" in p for p in pecas))
ck("tem N.scene", any("N.scene(" in p for p in pecas))
ck("tem N.tr", any("N.tr(" in p for p in pecas))
ck("tem N.run", any("N.run(" in p for p in pecas))

# 7) Cada peça tem parâmetros e descrição
for p in pecas:
    ck(f"peça tem parâmetros: {p[:60]}", "(" in p and ")" in p)

# 8) Convenções documentadas
ck("tem seção Convenção", "## Convenção" in md)
ck("convenção cita cl", "`cl` = classe CSS" in md)

print(f"\nCatalogo_pecas: {ok} OK, {bad} FALHOU")
sys.exit(1 if bad else 0)
