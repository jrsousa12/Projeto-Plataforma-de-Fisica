"""Motor: importa os textos de leitura de outro app do dono (formato 'trilhas': dados/trilha-*.json)
e grava ../leitura-<quiz>.js, que preenche o bloco "Textos para ler" da tela inicial do quiz.

Uso (de build/):  python3 importar_leitura.py PASTA_DO_APP QUIZ
Depois: registrar leitura-<quiz>.js em quizzes.js (arquivos do quiz) e rodar bash tudo.sh.
Arquivo gerado: não editar à mão; corrigir no app de origem e rodar de novo.
"""
import glob, html, json, os, re, sys

AQUI = os.path.dirname(os.path.abspath(__file__))


def trilha_html(n, d):
    """Uma trilha = um bloco que abre e fecha: seções com texto e, no fim, as perguntas de compreensão."""
    e = html.escape
    p = [f"<details class='rs'><summary>{n}. {e(d['titulo'])} <small>({round(d.get('tempoEstimadoMin', 5))} min)</small></summary>"]
    for s in d["secoes"]:
        p.append(f"<b class='rt'>{e(s['titulo'])}</b>")
        p += [f"<p>{e(re.sub(r'\bTrilha (\d)', r'Leitura \1', t))}</p>" for t in s["texto"]]  # aqui elas se chamam "leituras"
    perg = d.get("perguntasCompreensao") or []
    if perg:
        p.append("<b class='rt'>Confira se entendeu</b>")
        for q in perg:
            certa = q["alternativas"][q["correta"]]
            p.append(f"<p>{e(q['pergunta'])}</p><details><summary>Ver resposta</summary>"
                     f"<p><b>{e(certa)}.</b> {e(q.get('explicacao', ''))}</p></details>")
    p.append("</details>")
    return "".join(p)


def gerar(app, quiz):
    arqs = sorted(glob.glob(os.path.join(app, "dados", "trilha-*.json")), key=lambda a: int(a.rsplit("-", 1)[1].split(".")[0]))
    trilhas = [json.load(open(a, encoding="utf-8")) for a in arqs]
    total = round(sum(d.get("tempoEstimadoMin", 5) for d in trilhas))
    corpo = (f"<summary>Textos para ler ({len(trilhas)} leituras, cerca de {total} min)</summary>"
             + "".join(trilha_html(i + 1, d) for i, d in enumerate(trilhas)))
    destino = os.path.join(AQUI, "..", f"leitura-{quiz}.js")
    with open(destino, "w", encoding="utf-8") as f:
        f.write(f"/* Textos para ler do quiz {quiz}. GERADO por build/importar_leitura.py: não editar à mão. */\n")
        f.write(f"window.QUIZZES.{quiz}.leitura={json.dumps(corpo, ensure_ascii=False)};\n")
    return len(trilhas), total, os.path.getsize(destino)


if __name__ == "__main__":
    n, total, tam = gerar(sys.argv[1], sys.argv[2])
    print(f"{n} leituras (~{total} min) -> leitura-{sys.argv[2]}.js ({tam // 1024} KB)")
