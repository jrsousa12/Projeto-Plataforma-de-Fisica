"""Motor: importa questões de outro app do dono (formato 'trilhas': dados/questoes-trilha-*.json)
para o formato do novas.py. Só múltipla escolha e verdadeiro/falso.

Uso (de build/):  python3 importar_app.py PASTA_DO_APP [dados.json]
Saída: novas/<quiz>_importadas.json -> depois `python3 novas.py verificar` e `aplicar`.
Mapa de áreas, fontes, questões puladas e dicas/comentários: importar_app_dados.json.
"""
import glob, json, os, re, sys

AQUI = os.path.dirname(os.path.abspath(__file__))


def fontes_conferidas():
    """url -> bloco 'fonte' já conferido (de novas/aplicadas.jsonl)."""
    r = {}
    for linha in open(os.path.join(AQUI, "novas", "aplicadas.jsonl"), encoding="utf-8"):
        f = (json.loads(linha).get("fonte") or {})
        if f.get("url"):
            r.setdefault(f["url"], f)
    return r


def converter(q, D, fontes):
    qid, sub = q["id"], q["subtema"]
    t = D["area_id"].get(qid) or D["area"][sub]
    chave = D["fonte_sub"].get(sub, t)
    f = dict(fontes[D["fonte"][chave]])
    f["base"] = f"conceito: {sub.replace('-', ' ')} (questão do app de origem, {qid})"
    ex = D["extras"].get(qid, {})
    e = re.sub(r"\b(\w)/(\w)\b", r"\1 / \2", q["explicacao"])  # "v/f" -> "v / f" (vira fração no app)
    d = {"t": t, "q": q["enunciado"], "h": ex.get("h", ""), "e": e,
         "n": D["nivel"][q["dificuldade"]], "fonte": f, "origem": qid}
    if q["tipo"] == "verdadeiro_falso":
        d["q"] = "Verdadeiro ou falso: " + q["enunciado"][0].lower() + q["enunciado"][1:]
        d.update(o=["Verdadeiro", "Falso"], a=0 if q["correta"] else 1, v=1)
    else:
        d.update(o=q["alternativas"], a=q["correta"])
    if ex.get("x"):
        d["x"] = ex["x"]
    d["animacao"] = {"decisao": "nao_aplica", "motivo": "conceito importado; animação fica para depois"}
    return d


def main():
    app = sys.argv[1]
    D = json.load(open(sys.argv[2] if len(sys.argv) > 2 else os.path.join(AQUI, "importar_app_dados.json"), encoding="utf-8"))
    fontes = fontes_conferidas()
    out, pul, falta = [], 0, []
    for arq in sorted(glob.glob(os.path.join(app, "dados", "questoes-trilha-*.json"))):
        for q in json.load(open(arq, encoding="utf-8"))["questoes"]:
            if q["tipo"] not in ("multipla_escolha", "verdadeiro_falso"):
                continue
            if q["id"] in D["pular"]:
                pul += 1
                continue
            out.append(converter(q, D, fontes))
            if not out[-1]["h"]:
                falta.append(q["id"])
    destino = os.path.join(AQUI, "novas", f"{D['quiz']}_importadas.json")
    json.dump({"quiz": D["quiz"], "questoes": out}, open(destino, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"{len(out)} questões -> {os.path.relpath(destino, AQUI)} ({pul} puladas)")
    if falta:
        print("sem dica:", ", ".join(falta))


if __name__ == "__main__":
    main()
