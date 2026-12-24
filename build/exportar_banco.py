#!/usr/bin/env python3
"""Exporta questões do banco para JSON (modelo de dados) para o app do dono.
Uso: python3 exportar_banco.py [area] [--nivel N] [--qtd Q] [--ids ID1,ID2...] [--saida arquivo.json]
Ex.: python3 exportar_banco.py eletro --nivel 1 --qtd 20 --saida questoes_eletro_n1.json
     python3 exportar_banco.py --ids q001,q005,q010 --saida selecao.json
"""
import sys, os, json, re, argparse
from pathlib import Path

AQUI = Path(__file__).parent
APP = AQUI.parent

# Lê quizzes.js como texto e extrai a lista L
quizzes_js = (APP / "quizzes.js").read_text(encoding="utf-8")

def extrair_quizzes(js):
    """Extrai a lista L do quizzes.js."""
    m = re.search(r'var\s+L\s*=\s*(\[.*?\]);', js, re.S)
    if not m:
        return []
    # O JS usa aspas duplas, compatível com JSON
    return json.loads(m.group(1))

QUIZZES = extrair_quizzes(quizzes_js)
QUIZ_POR_ID = {q["id"]: q for q in QUIZZES}

def carregar_perguntas(arquivo):
    """Lê um arquivo perguntas-*.js e retorna lista de dicts."""
    txt = (APP / arquivo).read_text(encoding="utf-8")
    # Formato: window.BANKS.quiz=[{...},{...}];
    m = re.search(r'window\.BANKS\.\w+\s*=\s*(\[.*?\]);', txt, re.S)
    if not m:
        return []
    conteudo = m.group(1)
    # Usa exec em namespace isolado (arquivo confiável)
    ns = {}
    try:
        exec(f"BANKS = {conteudo}", ns)
        banco = ns.get("BANKS", {})
        questoes = []
        for k, v in banco.items():
            if isinstance(v, list):
                questoes.extend(v)
        return questoes
    except Exception as e:
        print(f"Aviso: erro ao parsear {arquivo}: {e}", file=sys.stderr)
        return []

def carregar_config_quiz(quiz_id):
    """Carrega configuração do quiz (áreas, níveis, etc.)."""
    quiz = QUIZ_POR_ID.get(quiz_id)
    if not quiz:
        return {}
    for arq in quiz["arquivos"]:
        if arq.startswith(f"quiz-{quiz_id}.js"):
            txt = (APP / arq).read_text(encoding="utf-8")
            m = re.search(r'window\.QUIZZES\.\w+\s*=\s*(\{.*?\});', txt, re.S)
            if m:
                ns = {}
                try:
                    exec(f"QUIZ = {m.group(1)}", ns)
                    return ns.get("QUIZ", {})
                except Exception:
                    pass
    return {}

def normalizar_questao(q, quiz_id, config):
    """Converte questão do formato interno para o modelo de exportação."""
    areas = config.get("areas", {})
    area_nome = areas.get(q.get("t", ""), q.get("t", ""))
    
    tipo = "calculo" if q.get("c") == 1 else "conceito"
    if q.get("g"):  # numérica de digitar
        tipo = "numerica"
    
    return {
        "id": q["id"],
        "quiz": quiz_id,
        "area": q.get("t", ""),
        "area_nome": area_nome,
        "enunciado": q["q"],
        "alternativas": q["o"],
        "gabarito": q["a"],
        "dica": q.get("h", ""),
        "explicacao": q.get("e", ""),
        "explicacao_alternativas": q.get("x", {}),
        "figura": q.get("f", ""),
        "animacao": q.get("an", ""),
        "tipo": tipo,
        "ordem_fixa": bool(q.get("v")),
        "nivel": q.get("n", 1),
    }

def exportar(quiz_ids, nivel=None, qtd=None, ids_selecao=None):
    """Exporta questões para lista de dicts."""
    todas = []
    
    if ids_selecao:
        for quiz in QUIZZES:
            perguntas = carregar_perguntas(f"perguntas-{quiz['id']}.js")
            config = carregar_config_quiz(quiz["id"])
            for q in perguntas:
                if q["id"] in ids_selecao:
                    todas.append(normalizar_questao(q, quiz["id"], config))
    else:
        for quiz_id in quiz_ids:
            quiz = QUIZ_POR_ID.get(quiz_id)
            if not quiz:
                print(f"Quiz '{quiz_id}' não encontrado", file=sys.stderr)
                continue
            perguntas = carregar_perguntas(f"perguntas-{quiz_id}.js")
            config = carregar_config_quiz(quiz_id)
            for q in perguntas:
                if nivel is not None and q.get("n", 1) != nivel:
                    continue
                todas.append(normalizar_questao(q, quiz_id, config))
    
    import random
    random.shuffle(todas)
    if qtd:
        todas = todas[:qtd]
    
    return todas

def main():
    parser = argparse.ArgumentParser(description="Exporta questões para JSON")
    parser.add_argument("quiz", nargs="*", help="IDs dos quizzes (eletro, fluidos, termo, onda, optica, mec, edin)")
    parser.add_argument("--nivel", type=int, help="Filtrar por nível (1, 2, 3...)")
    parser.add_argument("--qtd", type=int, help="Quantidade máxima de questões")
    parser.add_argument("--ids", help="Lista de IDs separados por vírgula (ex.: q001,q005)")
    parser.add_argument("--saida", "-o", help="Arquivo de saída JSON (padrão: stdout)")
    parser.add_argument("--registrar", action="store_true", help="Registrar exportados em build/novas/exportadas.jsonl")
    
    args = parser.parse_args()
    
    if args.ids:
        ids_sel = [x.strip() for x in args.ids.split(",")]
        questoes = exportar([], ids_selecao=ids_sel)
    else:
        quiz_ids = args.quiz or QUIZ_POR_ID.keys()
        questoes = exportar(list(quiz_ids), nivel=args.nivel, qtd=args.qtd)
    
    saida = json.dumps(questoes, ensure_ascii=False, indent=2)
    
    if args.saida:
        Path(args.saida).write_text(saida, encoding="utf-8")
        print(f"Exportadas {len(questoes)} questões para {args.saida}")
    else:
        print(saida)
    
    if args.registrar and questoes:
        reg_file = AQUI / "novas" / "exportadas.jsonl"
        reg_file.parent.mkdir(exist_ok=True)
        from datetime import date
        with reg_file.open("a", encoding="utf-8") as f:
            for q in questoes:
                f.write(json.dumps({"id": q["id"], "quiz": q["quiz"], "exportado_em": date.today().isoformat()}, ensure_ascii=False) + "\n")

if __name__ == "__main__":
    main()