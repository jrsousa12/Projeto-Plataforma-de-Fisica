"""Converte os tipos especiais do app de origem em múltipla escolha (usado por importar_app.py).

- predicao, calculo_guiado: já têm alternativas.
- associacao: a certa liga cada item ao seu par; as erradas trocam dois pares (geradas aqui).
- ordenacao: a certa é a ordem do gabarito; as erradas invertem a ordem ou trocam dois vizinhos.
- analise_erro: alternativas escritas à mão em importar_app_dados.json ("o", certa na posição 0).
- aberta: não vira questão (vai para os "Textos para ler", em importar_leitura.py).
"""

MC = ("multipla_escolha", "predicao", "calculo_guiado")
TIPOS = MC + ("verdadeiro_falso", "associacao", "ordenacao", "analise_erro")


def _trocas(n):
    """Três pares (i, j) diferentes para gerar as erradas."""
    return [(0, 1), (1, 2), (0, 2)] if n == 3 else [(0, 1), (1, 2), (2, 3)]


def associacao(q):
    A, B, c = q["colunaA"], q["colunaB"], q["correta"]
    txt = lambda m: ";\n".join(f"{A[i]} → {B[m[i]]}" for i in range(len(A)))  # no quiz, um par por linha
    o, x = [txt(c)], {}
    for k, (i, j) in enumerate(_trocas(len(A)), 1):
        m = list(c); m[i], m[j] = m[j], m[i]
        o.append(txt(m))
        x[str(k)] = f"Dois pares estão trocados. O certo é {A[i]} → {B[c[i]]} e {A[j]} → {B[c[j]]}."
    return o, 0, x


def ordenacao(q):
    c = q["correta"]
    txt = lambda m: " → ".join(m)
    erradas = [list(reversed(c))]
    x = {"1": "Essa é a ordem invertida."}
    for i, j in _trocas(len(c)):
        if len(erradas) == 3:
            break
        m = list(c); m[i], m[j] = m[j], m[i]
        if m not in erradas:
            erradas.append(m)
            x[str(len(erradas))] = f"{c[i]} vem antes de {c[j]}."
    return [txt(c)] + [txt(m) for m in erradas], 0, x


def alternativas(q, ex):
    """(o, a, x) da questão já em múltipla escolha; x pode vir de ex (dados à mão)."""
    t = q["tipo"]
    if t in MC:
        return q["alternativas"], q["correta"], ex.get("x", {})
    if t == "verdadeiro_falso":
        return ["Verdadeiro", "Falso"], 0 if q["correta"] else 1, ex.get("x", {})
    if t == "analise_erro":
        return ex["o"], 0, ex.get("x", {})
    o, a, x = associacao(q) if t == "associacao" else ordenacao(q)
    return o, a, ex.get("x", x)


def enunciado(q):
    """Associação e ordenação ganham a pergunta da múltipla escolha no fim."""
    fim = {"associacao": " Qual opção faz todas as ligações corretas?", "ordenacao": " Qual é a ordem correta?"}
    e = q["enunciado"]
    if q["tipo"] in fim:
        e = e.rstrip(": ")
        e = (e if e.endswith((".", "?", "!")) else e + ".") + fim[q["tipo"]]
    return e
