"""Gera o catálogo de peças reaproveitáveis das animações (build/catalogo_pecas.md).

Escaneia figuras-anim-kit.js, figuras-anim-pecas.js, figuras-anim-passos.js e
figuras-anim.js, extrai as funções N.nome = function(...) com parâmetros e
comentários, e escreve o catálogo em markdown.

Uso:
  python3 build/catalogo_pecas.py        # regenera build/catalogo_pecas.md
"""
import os, re

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ARQUIVOS = [
    "figuras-anim-kit.js",
    "figuras-anim-pecas.js",
    "figuras-anim-passos.js",
    "figuras-anim.js",
]
SAIDA = os.path.join(RAIZ, "build", "catalogo_pecas.md")

# N.nome = function (params) ...
FN = re.compile(
    r'N\.([A-Za-z_][A-Za-z0-9_]*)\s*=\s*function\s*\(([^)]*)\)\s*\{(?:\s*/\*\s*(.*?)\s*\*/)?',
    re.S,
)
# comentário de bloco imediatamente antes da função (/* ... */)
CB = re.compile(r'/\*\s*(.*?)\s*\*/', re.S)


def ler(caminho):
    with open(os.path.join(RAIZ, caminho), encoding="utf-8") as f:
        return f.read()


def extrair(caminho):
    """Devolve lista de (nome, params, comentario) para cada função N.* no arquivo."""
    s = ler(caminho)
    peças = []
    for m in FN.finditer(s):
        nome = m.group(1)
        params = [p.strip() for p in m.group(2).split(",") if p.strip()]
        comentario = m.group(3) or ""
        if not comentario:
            # tenta pegar comentário de bloco logo antes da função
            antes = s[max(0, m.start() - 300):m.start()]
            cm = CB.findall(antes)
            if cm:
                comentario = cm[-1]
        peças.append((nome, params, comentario.strip()))
    return peças


def gerar():
    linhas = []
    linhas.append("# Catálogo de peças das animações")
    linhas.append("")
    linhas.append("Gerado por `build/catalogo_pecas.py`. Não editar à mão: reverter o script.")
    linhas.append("")
    linhas.append("As peças ficam em `window.AN` e podem ser chamadas nos arquivos `figuras-animq-*.js`.")
    linhas.append("Nunca recopiar peças: se uma peça for útil em 2+ arquivos, movê-la para o kit (`figuras-anim-kit.js`).")
    linhas.append("")
    linhas.append("## Por arquivo")
    linhas.append("")

    total = 0
    for arq in ARQUIVOS:
        peças = extrair(arq)
        total += len(peças)
        linhas.append(f"### {arq} ({len(peças)} peça(s))")
        linhas.append("")
        if not peças:
            linhas.append("(nenhuma peça `N.*` encontrada)")
            linhas.append("")
            continue
        for nome, params, comentario in peças:
            linhas.append(f"- **`N.{nome}({', '.join(params)})`**")
            if comentario:
                # comprime comentário em uma linha
                limpo = " ".join(comentario.split())
                linhas.append(f"  - {limpo}")
            linhas.append("")

    linhas.append(f"## Total: {total} peça(s)")
    linhas.append("")
    linhas.append("## Convenção")
    linhas.append("- `cl` = classe CSS opcional (animação/estilo).")
    linhas.append("- `c` / `col` = cor. `w` = espessura da linha.")
    linhas.append("- Funções que retornam string dão o `d` de um `<path>` ou um bloco SVG pronto para inserir.")
    linhas.append("- `N.tr`, `N.rot`, `N.sc`, `N.op`, `N.vis`, `N.pr` devolvem trilhas para `N.run()` / `N.reg()`.")
    linhas.append("- `N.cap`, `N.scene`, `N.calc`, `N.seq` registram animações completas com legendas.")

    with open(SAIDA, "w", encoding="utf-8") as f:
        f.write("\n".join(linhas) + "\n")

    print(f"{total} peça(s) catalogada(s) em {SAIDA}")
    return 0


if __name__ == "__main__":
    import sys
    sys.exit(gerar())
