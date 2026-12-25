"""Conversor, parte 1: lê o Word (.docx) ou o PDF e devolve os pedaços em ordem.

Cada pedaço é ("texto", linha) ou ("imagem", bytes, extensão).
As imagens vêm no lugar em que aparecem, para ficarem com a questão certa.
"""
import os


def ler(caminho):
    ext = os.path.splitext(caminho)[1].lower()
    if ext == ".docx":
        return ler_docx(caminho)
    if ext == ".pdf":
        return ler_pdf(caminho)
    raise ValueError("formato não suportado: use .docx ou .pdf")


def ler_docx(caminho):
    import docx
    doc = docx.Document(caminho)
    partes = doc.part.related_parts
    saida = []
    for p in doc.paragraphs:
        for linha in p.text.splitlines():
            saida.append(("texto", linha))
        for rid in p._p.xpath(".//a:blip/@r:embed"):
            parte = partes.get(rid)
            if parte is not None:
                ext = os.path.splitext(str(parte.partname))[1].lstrip(".").lower() or "png"
                saida.append(("imagem", parte.blob, "jpg" if ext == "jpeg" else ext))
    return saida


def ler_pdf(caminho):
    import pymupdf
    saida = []
    with pymupdf.open(caminho) as doc:
        for pagina in doc:
            blocos = pagina.get_text("dict")["blocks"]
            for b in sorted(blocos, key=lambda b: (round(b["bbox"][1]), b["bbox"][0])):
                if b.get("type") == 1 and b.get("image"):
                    saida.append(("imagem", b["image"], (b.get("ext") or "png").lower()))
                    continue
                for ln in b.get("lines", []):
                    txt = "".join(s["text"] for s in ln.get("spans", []))
                    saida.append(("texto", txt))
    return saida
