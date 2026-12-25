"""Conversor de Word (.docx) e PDF para questões do app (motor; só os comandos).

Uso (da raiz ou de build/):
  python3 build/converter.py prova.docx --quiz mec      converte e confere (não grava no banco)
  python3 build/converter.py prova.pdf --quiz termo --saida build/novas/termo_prova.json
  depois, se o resumo não tiver erro: python3 build/novas.py aplicar <arquivo .json gerado>

Partes: converter_ler.py (ler Word/PDF), converter_modelo.py (modelo fixo),
converter_monta.py (formato do motor). Modelo para o professor: build/exemplos/modelo-word.docx.
Figuras: viram arquivos em img/ (lista em imagens.js, para o modo sem internet);
as marcadas [redesenhar] ficam listadas em build/novas/redesenhar.md.
"""
import argparse, datetime, json, os, re, subprocess, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
RAIZ = os.path.dirname(AQUI)
NOVAS = os.path.join(AQUI, "novas")
IMG = os.path.join(RAIZ, "img")
IMAGENS_JS = os.path.join(RAIZ, "imagens.js")  # os testes trocam estes três caminhos
import converter_ler, converter_modelo, converter_monta


def areas_do_quiz(quiz):
    js = "global.window=global;global.self=global;require(process.argv[1]);console.log(JSON.stringify(window.QUIZZES[process.argv[2]].areas))"
    q = os.path.join(RAIZ, f"quiz-{quiz}.js")
    return json.loads(subprocess.check_output(["node", "-e", js, q, quiz], text=True))


def lista_imagens():
    """Regrava imagens.js com todas as figuras de img/ (o sw.js guarda para usar sem internet)."""
    nomes = sorted(f for f in os.listdir(IMG) if re.search(r"\.(png|jpe?g|webp)$", f, re.I)) if os.path.isdir(IMG) else []
    with open(IMAGENS_JS, "w", encoding="utf-8") as f:
        f.write("/* Gerado por build/converter.py: figuras das questões (img/). Não editar à mão. */\n")
        f.write("self.IMAGENS = " + json.dumps(["img/" + n for n in nomes]) + ";\n")


def guardar_figuras(cru, d, base, redesenhar):
    if not cru["imagens"]:
        return
    os.makedirs(IMG, exist_ok=True)
    dados, ext = cru["imagens"][0]  # uma figura por questão (a primeira)
    nome = f"{base}_{cru['num']:03d}.{ext}"
    with open(os.path.join(IMG, nome), "wb") as f:
        f.write(dados)
    d["f"] = "img/" + nome
    if not d.get("calc"):
        d["animacao"] = {"decisao": "nao_aplica", "motivo": "a figura da questão (Word/PDF) já mostra a situação"}
    if "[redesenhar]" in cru["enunciado"]:
        redesenhar.append(f"- `img/{nome}`: {d['q'][:80]}")


def verificar(saida, nums):
    """Roda novas.py verificar e troca 'arquivo#i' por 'questão N do Word'."""
    r = subprocess.run([sys.executable, os.path.join(AQUI, "novas.py"), "verificar", saida],
                       capture_output=True, text=True, cwd=AQUI)
    base = os.path.basename(saida)
    linhas = []
    for l in r.stdout.splitlines():
        if l.startswith(("ERRO", "aviso")):
            l = re.sub(re.escape(base) + r"#(\d+)", lambda m: f"questão {nums[int(m.group(1)) - 1]}", l)
            linhas.append(l)
    return r.returncode, linhas, (r.stdout.strip().splitlines() or [""])[-1]


def main(argv=None):
    ap = argparse.ArgumentParser(description="Converte Word/PDF em questões do app (confere; não grava no banco).")
    ap.add_argument("arquivo")
    ap.add_argument("--quiz", required=True, help="eletro, fluidos, termo, onda, optica, mec, edin")
    ap.add_argument("--saida", help="arquivo .json (padrão: build/novas/<quiz>_word_<data>.json)")
    ap.add_argument("--sem-verificar", action="store_true", help="não roda o novas.py verificar")
    a = ap.parse_args(argv)
    if not os.path.exists(a.arquivo):
        sys.exit("Arquivo não encontrado: " + a.arquivo)
    areas = areas_do_quiz(a.quiz)
    crus, problemas = converter_modelo.separar(converter_ler.ler(a.arquivo))
    hoje = datetime.date.today().isoformat()
    saida = a.saida or os.path.join(NOVAS, f"{a.quiz}_word_{hoje}.json")
    base = a.quiz + "_" + re.sub(r"[^a-z0-9]+", "-", converter_monta.norm(os.path.splitext(os.path.basename(a.arquivo))[0]))[:30]
    boas, nums, redesenhar = [], [], []
    for cru in crus:
        d, p = converter_monta.montar(cru, areas)
        if p:
            problemas += [f"questão {cru['num']}: {x}" for x in p]
            continue
        guardar_figuras(cru, d, base, redesenhar)
        boas.append(d); nums.append(cru["num"])
    lista_imagens()
    if redesenhar:
        with open(os.path.join(NOVAS, "redesenhar.md"), "a", encoding="utf-8") as f:
            f.write(f"\n## {os.path.basename(a.arquivo)} ({hoje})\n" + "\n".join(redesenhar) + "\n")
    print(f"{len(crus)} questão(ões) no arquivo; {len(boas)} convertida(s); {len(crus) - len(boas)} com problema no modelo.")
    for x in problemas:
        print("  CORRIGIR NO WORD:", x)
    if not boas:
        return 1
    with open(saida, "w", encoding="utf-8") as f:
        json.dump({"quiz": a.quiz, "questoes": boas}, f, ensure_ascii=False, indent=1)
    print("Gerado:", os.path.relpath(saida, RAIZ), f"| figuras: {sum(1 for d in boas if d.get('f'))}", f"| [redesenhar]: {len(redesenhar)}")
    if a.sem_verificar:
        return 1 if problemas else 0
    cod, linhas, fim = verificar(saida, nums)
    for l in linhas:
        print("  " + l)
    print("Conferência:", fim)
    if cod == 0 and not problemas:
        print("Tudo certo. Para gravar no banco: python3 build/novas.py aplicar " + os.path.relpath(saida, RAIZ))
    return 1 if (cod or problemas) else 0


if __name__ == "__main__":
    sys.exit(main())
