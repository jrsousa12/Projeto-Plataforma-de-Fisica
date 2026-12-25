"""Conversor, parte 2: entende o modelo fixo do Word/PDF e separa as questões.

Modelo (veja build/exemplos/modelo-word.docx):
  ## Movimento uniforme – nível 1      (área do assunto e nível; vale até o próximo ##)
  1. Enunciado (pode ter várias linhas; [redesenhar] marca a figura para virar desenho)
  (figura, se houver)
  a) ... b) ... c) ... d) ...          (2 a 4; ou Verdadeiro/Falso)
  Gabarito: b
  Dica: ...   Explicação: ...   Erro a: por que a está errada (opcional)
  Fonte: https://...   Título: ...   Palavras: chave1, chave2 (opcionais)
  Dados: ds = 90 km; dt = 1,5 h   Conta: ds/dt   Conta 2: ds*(1/dt) (outro caminho, opcional)   Unidade: km/h
Linha que não começa com um rótulo continua o campo anterior (o PDF quebra as linhas).
"""
import re

SECAO = re.compile(r"^#{1,3}\s*(.+?)(?:\s*[–—-]\s*n[ií]vel\s*(\d))?\s*$", re.I)
NUMERO = re.compile(r"^(\d+)\s*[.)]\s*(.*)$")
ALTERNATIVA = re.compile(r"^\(?([a-dA-D])\s*[).]\s*(.+)$")
ROTULOS = {
    "gabarito": "gabarito", "resposta": "gabarito", "dica": "dica",
    "explicação": "explicacao", "explicacao": "explicacao", "fonte": "fonte",
    "título": "titulo", "titulo": "titulo", "palavras": "palavras",
    "dados": "dados", "conta 2": "conta2", "conta": "conta", "unidade": "unidade",
    "cálculo": "calculo", "calculo": "calculo",
}
ROTULO = re.compile(r"^(%s|erro\s+([a-d]))\s*:\s*(.*)$" % "|".join(ROTULOS), re.I)


def separar(pecas):
    """Devolve (questões, problemas). Cada questão é um dict com os textos crus."""
    questoes, problemas = [], []
    secao = {"area": "", "nivel": 1}
    atual, campo = None, None

    def fechar():
        if atual is not None:
            questoes.append(atual)

    for peca in pecas:
        if peca[0] == "imagem":
            if atual is None:
                problemas.append("figura fora de questão (antes da primeira questão): ignorada")
            else:
                atual["imagens"].append((peca[1], peca[2]))
            continue
        linha = peca[1].strip()
        if not linha:
            continue
        m = SECAO.match(linha)
        if m:
            fechar(); atual, campo = None, None
            secao = {"area": m.group(1).strip(), "nivel": int(m.group(2) or 1)}
            continue
        m = NUMERO.match(linha)
        if m and (atual is None or campo not in ("enunciado",) or atual.get("alternativas")):
            fechar()
            atual = {"num": int(m.group(1)), "area": secao["area"], "nivel": secao["nivel"],
                     "enunciado": m.group(2).strip(), "alternativas": [], "erros": {}, "imagens": []}
            campo = "enunciado"
            continue
        if atual is None:
            continue  # texto solto antes da primeira questão (título, instruções)
        m = ALTERNATIVA.match(linha)
        if m and not atual.get("gabarito"):
            atual["alternativas"].append([m.group(1).lower(), m.group(2).strip()])
            campo = "alt"
            continue
        m = ROTULO.match(linha)
        if m:
            if m.group(2):
                campo = ("erro", m.group(2).lower()); atual["erros"][m.group(2).lower()] = m.group(3).strip()
            else:
                campo = ROTULOS[m.group(1).lower()]; atual[campo] = m.group(3).strip()
            continue
        juntar(atual, campo, linha)
    fechar()
    return questoes, problemas


def juntar(atual, campo, linha):
    """Linha de continuação: emenda no último campo aberto."""
    if campo == "alt":
        atual["alternativas"][-1][1] += " " + linha
    elif isinstance(campo, tuple):
        atual["erros"][campo[1]] += " " + linha
    elif campo:
        atual[campo] = (atual.get(campo, "") + " " + linha).strip()
