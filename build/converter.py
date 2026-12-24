"""Conversor de Word (docx) e PDF para o formato de banco de perguntas do app.

Uso:
  python3 build/converter.py arquivo.docx --quiz eletro --saida saida.js
  python3 build/converter.py arquivo.pdf --quiz mec --nivel 2 --saida saida.js

Modelo do Word:
  ## Assunto – nível N
  1. enunciado da questão
  a) alternativa A
  b) alternativa B
  c) alternativa C
  d) alternativa D
  Gabarito: b
  Dica: dica opcional
  Explicação: explicação completa

Saída: arquivo .js compatível com window.BANKS.<quiz>=[ {...} ]
       e registro em build/novas/exportadas.jsonl (para não repetir entre turmas).
"""
import argparse, json, os, re, sys, zipfile

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EXPORTADAS = os.path.join(RAIZ, 'build', 'novas', 'exportadas.jsonl')

# letra do quiz → usada no id das questões (q001, f001, d001…)
LETRA_POR_QUIZ = {
    'eletro': 'q', 'fluidos': 'f', 'termo': 't', 'onda': 'o',
    'optica': 'p', 'mec': 'm', 'edin': 'd',
}
QUIZ_POR_LETRA = {v: k for k, v in LETRA_POR_QUIZ.items()}


def proximo_id(quiz, ids_existentes):
    letra = LETRA_POR_QUIZ[quiz]
    n = 1
    usados = {i for i in ids_existentes if i.startswith(letra)}
    while f'{letra}{n:03d}' in usados:
        n += 1
    return f'{letra}{n:03d}'


def registrar_exportada(quiz, ids):
    os.makedirs(os.path.dirname(EXPORTADAS), exist_ok=True)
    ja_exportadas = set()
    if os.path.exists(EXPORTADAS):
        with open(EXPORTADAS, encoding='utf-8') as f:
            for linha in f:
                linha = linha.strip()
                if linha:
                    try:
                        ja_exportadas.add(json.loads(linha)['id'])
                    except Exception:
                        pass
    novas = [i for i in ids if i not in ja_exportadas]
    with open(EXPORTADAS, 'a', encoding='utf-8') as f:
        for iid in novas:
            f.write(json.dumps({'id': iid, 'quiz': quiz}, ensure_ascii=False) + '\n')
    return len(novas)


def extrair_docx(caminho):
    """Lê um .docx e devolve lista de questões (dicts)."""
    import docx
    doc = docx.Document(caminho)
    return _processar_linhas((p.text for p in doc.paragraphs))


def extrair_pdf(caminho):
    """Lê um .pdf e devolve lista de questões (dicts)."""
    import fitz
    doc = fitz.open(caminho)
    linhas = []
    for pagina in doc:
        texto = pagina.get_text('text')
        linhas.extend(texto.splitlines())
    doc.close()
    return _processar_linhas(linhas)


def _processar_linhas(linhas_iter):
    """Recebe um iterador de strings (linhas) e devolve lista de questões."""
    questoes = []
    atual = None
    alternativas = []

    def flush():
        nonlocal atual, alternativas
        if atual and alternativas:
            questoes.append(monta_questao(atual, alternativas))
        atual = None
        alternativas = []

    for texto in linhas_iter:
        texto = texto.strip()
        if not texto:
            continue
        m = re.match(r'^##\s*(.+?)\s*[–-]\s*nivel\s*(\d+)\s*$', texto, re.I)
        if m:
            flush()
            atual = {'assunto': m.group(1).strip(), 'nivel': int(m.group(2))}
            continue
        m = re.match(r'^(\d+)\.\s+(.+)$', texto)
        if m:
            flush()
            atual = {'enunciado': m.group(2).strip()}
            continue
        m = re.match(r'^([a-d])\s*[\)\.]\s+(.+)$', texto, re.I)
        if m and atual is not None:
            alternativas.append((m.group(1).lower(), m.group(2).strip()))
            continue
        m = re.match(r'^gabarito\s*[:]\s*([a-d])\s*$', texto, re.I)
        if m and atual is not None:
            atual['gabarito'] = m.group(1).lower()
            continue
        m = re.match(r'^dica\s*[:]\s*(.+)$', texto, re.I)
        if m and atual is not None:
            atual['dica'] = m.group(1).strip()
            continue
        m = re.match(r'^explicação\s*[:]\s*(.+)$', texto, re.I)
        if m and atual is not None:
            atual['explicacao'] = m.group(1).strip()
            continue
    flush()
    return questoes


def monta_questao(atual, alternativas):
    if len(alternativas) < 2 or len(alternativas) > 4:
        raise ValueError(f"Questão '{atual.get('enunciado','')[:50]}...': {len(alternativas)} alternativas (precisa de 2 a 4)")
    gab = atual.get('gabarito', '')
    if gab not in 'abcd':
        raise ValueError(f"Gabarito inválido '{gab}' em '{atual.get('enunciado','')[:50]}...'")
    pos = ord(gab) - ord('a')
    o = [a for _, a in alternativas]
    v = 1 if len(set(a.lower() for a in o)) <= 2 else 0  # verdadeiro/falso → ordem fixa
    c = 1 if re.search(r'\d+', atual['enunciado']) else 0  # tem número → cálculo provável
    return {
        'id': None,  # preenchido depois
        't': None,   # preenchido depois
        'q': atual['enunciado'],
        'o': o,
        'a': pos,
        'h': atual.get('dica', ''),
        'e': atual.get('explicacao', ''),
        'v': v,
        'c': c,
    }


def gerar_saida(questoes, quiz, caminho_saida):
    letra = LETRA_POR_QUIZ[quiz]
    ids_existentes = set()
    arquivo_banco = os.path.join(RAIZ, f'perguntas-{quiz}.js')
    if os.path.exists(arquivo_banco):
        with open(arquivo_banco, encoding='utf-8') as f:
            for linha in f:
                ids_existentes.update(re.findall(r'"id":\s*"([a-z]\d+)"', linha))

    for i, questao in enumerate(questoes):
        questao['id'] = proximo_id(quiz, ids_existentes | {q['id'] for q in questoes[:i]})
        questao['t'] = letra  # área padrão do quiz; pode ser sobrescrita pelo professor
        ids_existentes.add(questao['id'])

    registros = []
    for q in questoes:
        registros.append(json.dumps(q, ensure_ascii=False, separators=(',', ':')))

    js = 'window.BANKS.' + quiz + '=[\n  ' + ',\n  '.join(registros) + '\n];\n'
    with open(caminho_saida, 'w', encoding='utf-8') as f:
        f.write(js)

    ids_gerados = [q['id'] for q in questoes]
    n_novas = registrar_exportada(quiz, ids_gerados)
    return ids_gerados, n_novas


def main():
    ap = argparse.ArgumentParser(description='Converte docx/pdf para banco de perguntas do app.')
    ap.add_argument('arquivo', help='Caminho do .docx ou .pdf')
    ap.add_argument('--quiz', required=True, choices=list(LETRA_POR_QUIZ), help='Quiz de destino (eletro, fluidos, termo, onda, optica, mec, edin)')
    ap.add_argument('--saida', required=True, help='Arquivo .js de saída (ex.: saida.js)')
    args = ap.parse_args()

    if not os.path.exists(args.arquivo):
        sys.exit('Arquivo não encontrado: ' + args.arquivo)

    ext = os.path.splitext(args.arquivo)[1].lower()
    if ext == '.docx':
        questoes = extrair_docx(args.arquivo)
    elif ext == '.pdf':
        questoes = extrair_pdf(args.arquivo)
    else:
        sys.exit('Formato não suportado: use .docx ou .pdf')

    if not questoes:
        print('Nenhuma questão encontrada.')
        return 0

    ids, n_novas = gerar_saida(questoes, args.quiz, args.saida)
    print(f'{len(questoes)} questão(ões) convertida(s) → {args.saida}')
    print(f'{n_novas} nova(s) registrada(s) em {EXPORTADAS}')
    for q in questoes:
        print(f"  {q['id']}  {q['q'][:70]}")
    return 0


if __name__ == '__main__':
    sys.exit(main())
