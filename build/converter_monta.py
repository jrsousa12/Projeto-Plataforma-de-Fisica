"""Conversor, parte 3: transforma a questão crua no formato do motor (novas/*.json).

Não grava no banco: quem grava é `novas.py aplicar`, depois de conferir tudo.
"""
import datetime, re, unicodedata, urllib.parse

VF = {"verdadeiro", "falso", "certo", "errado", "v", "f"}


def norm(t):
    t = unicodedata.normalize("NFD", str(t).lower())
    return re.sub(r"[^a-z0-9]+", " ", "".join(c for c in t if unicodedata.category(c) != "Mn")).strip()


def achar_area(nome, areas):
    """Código da área pelo nome do título (## ...) ou pelo próprio código."""
    n = norm(nome)
    if nome.strip().lower() in areas:
        return nome.strip().lower()
    for cod, rot in areas.items():
        if norm(rot) == n:
            return cod
    parecidas = [cod for cod, rot in areas.items() if n and (n in norm(rot) or norm(rot) in n)]
    return parecidas[0] if len(parecidas) == 1 else None


def montar(cru, areas):
    """Devolve (questão no formato do motor, lista de problemas desta questão)."""
    p = []
    letras = [a[0] for a in cru["alternativas"]]
    if not 2 <= len(letras) <= 4:
        p.append(f"tem {len(letras)} alternativa(s); precisa de 2 a 4 (a) b) c) d))")
    elif letras != list("abcd"[:len(letras)]):
        p.append("as alternativas precisam estar em ordem: a), b), c), d)")
    gab = cru.get("gabarito", "").strip().lower()[:1]
    if not gab:
        p.append("falta a linha 'Gabarito:'")
    elif gab not in letras:
        p.append(f"o gabarito '{gab}' não é uma das alternativas")
    area = achar_area(cru["area"], areas) if cru["area"] else None
    if area is None:
        p.append(f"área '{cru['area'] or '(sem título ##)'}' não reconhecida; use um destes nomes no título: " + "; ".join(areas.values()))
    if not cru.get("explicacao"):
        p.append("falta a linha 'Explicação:'")
    enun = cru["enunciado"].replace("[redesenhar]", "").strip()
    o = [a[1] for a in cru["alternativas"]]
    d = {"t": area or "", "q": enun, "o": o, "a": letras.index(gab) if gab in letras else 0,
         "h": cru.get("dica", ""), "e": cru.get("explicacao", ""), "n": cru["nivel"]}
    if len(o) == 2 and all(norm(x) in VF for x in o):
        d["v"] = 1  # verdadeiro/falso: ordem fixa
    x = {str(letras.index(k)): v for k, v in cru["erros"].items() if k in letras and k != gab}
    if x:
        d["x"] = x
    fonte(cru, d)
    calculo(cru, d, p)
    return d, p


def fonte(cru, d):
    url = cru.get("fonte", "").strip()
    if not url:
        return
    host = (urllib.parse.urlparse(url).hostname or "").removeprefix("www.")
    d["fonte"] = {"site": host, "url": url, "titulo": cru.get("titulo") or host,
                  "conferido_em": datetime.date.today().isoformat(), "base": "questão do professor (Word/PDF)",
                  "verificar": [k.strip() for k in cru.get("palavras", "").split(",") if k.strip()]}


def numero(t):
    return t.replace(",", ".")


def calculo(cru, d, p):
    """Bloco 'calc' a partir de Dados/Conta/Unidade; sem eles, cálculo provável vira aviso do motor."""
    if cru.get("conta"):
        vs = {}
        for par in re.split(r"[;\n]", cru.get("dados", "")):
            if "=" in par:
                k, v = par.split("=", 1); vs[k.strip()] = numero(v.strip())
        if not vs:
            p.append("tem 'Conta:' mas falta 'Dados:' (ex.: Dados: ds = 90 km; dt = 1,5 h)")
        if not cru.get("unidade"):
            p.append("tem 'Conta:' mas falta 'Unidade:' da resposta")
        d["c"] = 1
        d["calc"] = {"vars": vs, "expr": numero(cru["conta"]), "unidade": cru.get("unidade", "")}
        if cru.get("conta2"):
            d["calc"]["expr2"] = numero(cru["conta2"])
        d["animacao"] = {"decisao": "molde", "molde": "generico"}
        return
    pede = norm(cru.get("calculo", "")) in ("sim", "s")
    certa = d["o"][d["a"]] if d["o"] else ""
    if pede or (re.search(r"\d", d["q"]) and re.match(r"^\s*[-−]?\d", certa)):
        d["c"] = 1  # o motor vai pedir Dados/Conta/Unidade para conferir a conta
