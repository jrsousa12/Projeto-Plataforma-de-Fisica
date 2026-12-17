#!/usr/bin/env python3
"""Conversor de Word (docx) e PDF para o formato do banco de questões.
Uso: python3 converter_docx.py arquivo.docx [--pdf arquivo.pdf] [--saida pasta_saida]
Gera arquivos JSON em build/novas/<quiz>_<n>.json prontos para novas.py aplicar.
"""
import sys, os, json, re, argparse
from pathlib import Path
from datetime import date

try:
    from docx import Document
except ImportError:
    print("Instale python-docx: pip install python-docx", file=sys.stderr)
    sys.exit(1)

try:
    import fitz  # PyMuPDF
    TEM_PYMUPDF = True
except ImportError:
    TEM_PYMUPDF = False

AQUI = Path(__file__).parent
APP = AQUI.parent
NOVAS = AQUI / "novas"
NOVAS.mkdir(exist_ok=True)

# Modelo de questão esperado (compatível com novas.py)
MODELO_QUESTAO = {
    "id": "",           # preenchido automaticamente
    "t": "",            # área (el, co, ca, po, eq, di, cp, ce, tm, dl, cl, me, pc, ct, etc.)
    "q": "",            # enunciado
    "o": [],            # alternativas (2 a 4)
    "a": 0,             # índice da correta (0-based)
    "h": "",            # dica
    "e": "",            # explicação
    "x": {},            # explicação de cada alternativa errada (opcional)
    "f": "",            # figura (opcional)
    "an": "",           # animação (opcional)
    "v": 0,             # 1 se ordem fixa (V/F)
    "c": 0,             # 1 se exige cálculo
    "g": 0,             # 1 se numérica de digitar
    "n": 1,             # nível
    "fonte": {          # fonte usada
        "site": "",
        "url": "",
        "titulo": "",
        "conferido_em": date.today().isoformat(),
        "base": "",
        "verificar": []
    },
    "calc": None        # se c=1: {vars, expr, expr2, unidade, simbolo, formula, rotulos}
}

# Mapeamento de títulos de seção para quiz
MAPA_QUIZ = {
    "eletro": ["eletrostática", "eletrização", "coulomb", "campo elétrico", "potencial elétrico", "condutores", "capacitores"],
    "fluidos": ["fluidos", "hidrostática", "hidrodinâmica", "pressão", "arquimedes", "pascal", "bernoulli", "viscosidade"],
    "termo": ["termologia", "temperatura", "calor", "dilatação", "calorimetria", "mudança de estado", "propagação"],
    "onda": ["ondulatória", "som", "onda", "acústica", "doppler", "ressonância"],
    "optica": ["óptica", "geométrica", "espelho", "lente", "refração", "reflexão"],
    "mec": ["mecânica", "cinemática", "dinâmica", "movimento", "força", "energia", "trabalho", "impulso", "gravitação"],
    "edin": ["eletrodinâmica", "corrente", "circuito", "resistor", "capacitor", "indutor", "magnetismo", "indução"],
}

# Códigos de área válidos por quiz (do quiz-*.js)
CODIGOS_AREA = {
    "eletro": ["el", "co", "ca", "po", "eq", "di", "cp", "ce"],
    "fluidos": ["pr", "ar", "pa", "be", "vi", "ct"],
    "termo": ["tm", "dl", "cl", "me", "pc", "ct"],
    "onda": ["on", "so", "do", "re", "ct"],
    "optica": ["es", "le", "re", "di", "ct"],
    "mec": ["ci", "di", "en", "tr", "im", "gr", "ct"],
    "edin": ["cr", "ci", "ma", "in", "ct"],
}

def detectar_quiz(texto):
    """Detecta quiz pelo título da seção."""
    texto_lower = texto.lower()
    for quiz_id, palavras in MAPA_QUIZ.items():
        for p in palavras:
            if p in texto_lower:
                return quiz_id
    return "eletro"  # padrão

def extrair_texto_docx(caminho):
    """Extrai texto e estrutura de um .docx."""
    doc = Document(caminho)
    blocos = []
    for para in doc.paragraphs:
        estilo = para.style.name if para.style else ""
        texto = para.text.strip()
        if texto:
            blocos.append({"estilo": estilo, "texto": texto})
    # Tabelas
    for table in doc.tables:
        for row in table.rows:
            textos = [cell.text.strip() for cell in row.cells]
            if any(textos):
                blocos.append({"estilo": "Table", "texto": " | ".join(textos)})
    # Imagens
    imagens = []
    for rel in doc.part.rels.values():
        if "image" in rel.target_ref:
            imagens.append(rel.target_ref)
    return blocos, imagens

def extrair_texto_pdf(caminho):
    """Extrai texto de um PDF."""
    if not TEM_PYMUPDF:
        return [], []
    doc = fitz.open(caminho)
    blocos = []
    imagens = []
    for page_num in range(len(doc)):
        page = doc[page_num]
        texto = page.get_text()
        for linha in texto.split("\n"):
            linha = linha.strip()
            if linha:
                blocos.append({"estilo": "PDF", "texto": linha})
        for img in page.get_images(full=True):
            xref = img[0]
            imagens.append(f"page{page_num}_img{xref}")
    return blocos, imagens

def parsear_questoes(blocos, quiz_padrao="eletro", area_padrao="el"):
    """Converte blocos de texto em lista de questões."""
    questoes = []
    atual = None
    quiz_atual = quiz_padrao
    area_atual = area_padrao
    estado = "inicio"
    
    for bloco in blocos:
        texto = bloco["texto"]
        estilo = bloco["estilo"]
        
        # Detecta título de seção (Heading 1, 2, etc.)
        if estilo.startswith("Heading"):
            if atual and atual.get("q"):
                questoes.append(atual)
            quiz_atual = detectar_quiz(texto)
            area_atual = CODIGOS_AREA.get(quiz_atual, ["el"])[0]
            continue
        
        # Detecta início de questão: "1. " ou "Q1" ou similar
        if re.match(r'^\d+[\.\)]\s+', texto) or re.match(r'^[Qq]\d+[\.\)]\s*', texto):
            if atual and atual.get("q"):
                questoes.append(atual)
            atual = MODELO_QUESTAO.copy()
            atual["t"] = area_atual
            atual["q"] = re.sub(r'^\d+[\.\)]\s+|^[Qq]\d+[\.\)]\s*', '', texto)
            estado = "enunciado"
            continue
        
        if not atual:
            continue
        
        # Detecta alternativas: a) b) c) d) ou A) B) C) D)
        m = re.match(r'^([a-dA-D])[\)\.]\s+(.+)', texto)
        if m:
            if "o" not in atual:
                atual["o"] = []
            atual["o"].append(m.group(2))
            estado = "alternativas"
            continue
        
        # Detecta gabarito: "Gabarito:" ou "Resposta:"
        if re.match(r'^(Gabarito|Resposta|Correta)[\s:]+', texto, re.I):
            resp = re.sub(r'^(Gabarito|Resposta|Correta)[\s:]+', '', texto, flags=re.I).strip().lower()
            if resp in "abcd":
                atual["a"] = "abcd".index(resp)
            elif resp in "ABCD":
                atual["a"] = "ABCD".index(resp)
            elif resp.isdigit():
                atual["a"] = int(resp) - 1
            estado = "gabarito"
            continue
        
        # Detecta dica: "Dica:"
        if re.match(r'^Dica[\s:]+', texto, re.I):
            atual["h"] = re.sub(r'^Dica[\s:]+', '', texto, flags=re.I).strip()
            estado = "dica"
            continue
        
        # Detecta explicação: "Explicação:" ou "Explicação da alternativa X:"
        m = re.match(r'^Explicação\s*(?:da\s+alternativa\s+([a-dA-D]))?[\s:]+(.+)', texto, re.I)
        if m:
            alt = m.group(1)
            exp = m.group(2).strip()
            if alt:
                if "x" not in atual:
                    atual["x"] = {}
                atual["x"][alt.lower()] = exp
            else:
                atual["e"] = exp
            estado = "explicacao"
            continue
        
        # Continuação do campo atual
        if estado == "enunciado" and texto:
            atual["q"] += " " + texto
        elif estado == "alternativas" and texto and not m:
            if atual["o"]:
                atual["o"][-1] += " " + texto
        elif estado == "dica" and texto:
            atual["h"] += " " + texto
        elif estado == "explicacao" and texto:
            if "x" in atual and atual["x"]:
                pass
            else:
                atual["e"] += " " + texto
    
    if atual and atual.get("q"):
        questoes.append(atual)
    
    return questoes

def gerar_id(quiz_id, area, existentes):
    """Gera ID único para a questão."""
    letra = {"eletro": "q", "fluidos": "f", "termo": "t", "onda": "o", "optica": "p", "mec": "m", "edin": "d"}.get(quiz_id, "q")
    n = 1
    while True:
        cand = f"{letra}{n:03d}"
        if cand not in existentes:
            return cand
        n += 1

def salvar_questoes(questoes, quiz_id, area, pasta_saida):
    """Salva questões em arquivos JSON para novas.py."""
    existentes = set()
    for arq in APP.glob(f"perguntas-{quiz_id}.js"):
        txt = arq.read_text(encoding="utf-8")
        ids = re.findall(r'"id"\s*:\s*"([^"]+)"', txt)
        existentes.update(ids)
    
    for i, q in enumerate(questoes):
        q["id"] = gerar_id(quiz_id, area, existentes)
        existentes.add(q["id"])
        
        nome_arq = f"{quiz_id}_{area}_{i+1}.json"
        caminho = pasta_saida / nome_arq
        caminho.write_text(json.dumps(q, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"Gerado: {caminho}")

def main():
    parser = argparse.ArgumentParser(description="Conversor Word/PDF para banco de questões")
    parser.add_argument("arquivo", help="Arquivo .docx ou .pdf")
    parser.add_argument("--pdf", help="Também processar este PDF (para imagens)")
    parser.add_argument("--saida", "-o", default=str(NOVAS), help="Pasta de saída (padrão: build/novas)")
    parser.add_argument("--quiz", help="Forçar quiz (eletro, fluidos, termo, onda, optica, mec, edin)")
    parser.add_argument("--area", help="Forçar área (código curto: el, co, ca, po, eq, di, cp, ce, etc.)")
    args = parser.parse_args()
    
    caminho = Path(args.arquivo)
    if not caminho.exists():
        print(f"Arquivo não encontrado: {caminho}", file=sys.stderr)
        sys.exit(1)
    
    pasta_saida = Path(args.saida)
    pasta_saida.mkdir(exist_ok=True)
    
    quiz_padrao = args.quiz or "eletro"
    area_padrao = args.area or CODIGOS_AREA.get(quiz_padrao, ["el"])[0]
    
    # Extrai texto
    if caminho.suffix.lower() == ".docx":
        blocos, imagens = extrair_texto_docx(caminho)
        if args.pdf and TEM_PYMUPDF:
            blocos_pdf, img_pdf = extrair_texto_pdf(args.pdf)
            blocos.extend(blocos_pdf)
            imagens.extend(img_pdf)
    elif caminho.suffix.lower() == ".pdf":
        if not TEM_PYMUPDF:
            print("Instale PyMuPDF: pip install pymupdf", file=sys.stderr)
            sys.exit(1)
        blocos, imagens = extrair_texto_pdf(caminho)
    else:
        print("Formato não suportado. Use .docx ou .pdf", file=sys.stderr)
        sys.exit(1)
    
    print(f"Extraídos {len(blocos)} blocos de texto e {len(imagens)} referências de imagem")
    
    questoes = parsear_questoes(blocos, quiz_padrao, area_padrao)
    print(f"Encontradas {len(questoes)} questões")
    
    # Agrupa por quiz/área (usa o que foi detectado no Heading)
    por_quiz = {}
    for q in questoes:
        quiz = q.get("t", quiz_padrao)
        # Mapeia código de área -> quiz
        quiz_detectado = quiz_padrao
        for qid, areas in CODIGOS_AREA.items():
            if q.get("t") in areas:
                quiz_detectado = qid
                break
        quiz = args.quiz or quiz_detectado
        area = q.get("t", area_padrao)
        chave = (quiz, area)
        por_quiz.setdefault(chave, []).append(q)
    
    for (quiz, area), qs in por_quiz.items():
        salvar_questoes(qs, quiz, area, pasta_saida)
    
    print(f"\nPróximos passos:")
    print(f"1. Revise os arquivos JSON em {pasta_saida}")
    print(f"2. Rode: python3 novas.py aplicar (para incluir no banco)")
    print(f"3. Rode: node validar-banco.js")
    print(f"4. Rode: cd build && python3 testes.py --mudou")

if __name__ == "__main__":
    main()