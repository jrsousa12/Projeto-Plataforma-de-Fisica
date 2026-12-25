"""Testes do conversor Word/PDF (build/converter.py e partes converter_*.py).
Usa o modelo do professor (modelo_word.py) e um PDF montado aqui. Não grava no banco.
"""
import io, json, os, shutil, sys, tempfile
AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
import converter, converter_modelo, converter_monta, modelo_word

ok = bad = 0
def ck(nome, cond):
    global ok, bad
    if cond: ok += 1
    else: bad += 1; print("FALHOU:", nome)

T = tempfile.mkdtemp(prefix="tconv_")
IMG_REAL = converter.IMG; JS_REAL = open(converter.IMAGENS_JS, encoding="utf-8").read() if os.path.exists(converter.IMAGENS_JS) else None
criadas = []
try:
    converter.NOVAS = T; converter.IMAGENS_JS = os.path.join(T, "imagens.js")
    # 1) Modelo do Word: 3 questões passam no conversor e na conferência do motor (figura em img/ de verdade)
    converter.IMG = IMG_REAL; havia = set(os.listdir(IMG_REAL)) if os.path.isdir(IMG_REAL) else None
    docx = modelo_word.gerar(os.path.join(T, "modelo.docx")); saida = os.path.join(T, "m.json")
    cod = converter.main([docx, "--quiz", "mec", "--saida", saida])
    criadas = sorted(set(os.listdir(IMG_REAL)) - (havia or set()))
    ck("modelo: conversão e conferência sem erro", cod == 0)
    qs = json.load(open(saida, encoding="utf-8"))["questoes"]
    ck("modelo: 3 questões", len(qs) == 3)
    q1, q2, q3 = qs
    ck("área pelo título ## (Movimento uniforme → mu)", all(q["t"] == "mu" for q in qs))
    ck("explicação das erradas (Erro b/c/d → x)", q1.get("x", {}).keys() == {"1", "2", "3"})
    ck("fonte com palavras-chave", q1["fonte"]["verificar"] == ["movimento uniforme", "velocidade constante"])
    ck("cálculo: Dados/Conta/Unidade → calc", q2["c"] == 1 and q2["calc"]["expr"] == "ds/dt" and q2["calc"]["vars"]["dt"] == "2 h")
    ck("cálculo ganha molde de animação", q2["animacao"]["molde"] == "generico")
    ck("V/F com ordem fixa", q3.get("v") == 1)
    ck("figura salva em img/ e no campo f", q3.get("f", "").startswith("img/mec_modelo_") and len(criadas) == 1)
    ck("[redesenhar] sai do enunciado", "[redesenhar]" not in q3["q"])
    ck("[redesenhar] listado", "img/" in open(os.path.join(T, "redesenhar.md"), encoding="utf-8").read())
    ck("imagens.js lista a figura", q3["f"] in open(converter.IMAGENS_JS, encoding="utf-8").read())

    # 2) Problemas do modelo viram aviso claro com o número da questão
    pecas = [("texto", "## Área inventada – nível 2"), ("texto", "7. Pergunta sem gabarito?"),
             ("texto", "a) um"), ("texto", "b) dois"), ("texto", "Explicação: x")]
    crus, _ = converter_modelo.separar(pecas)
    d, p = converter_monta.montar(crus[0], {"mu": "Movimento uniforme"})
    ck("nível pelo título", crus[0]["nivel"] == 2 and crus[0]["num"] == 7)
    ck("acusa falta de gabarito", any("Gabarito" in x for x in p))
    ck("acusa área desconhecida", any("área" in x for x in p))
    crus, _ = converter_modelo.separar([("texto", "## mu"), ("texto", "1. Enunciado longo que"), ("texto", "continua aqui"),
                                         ("texto", "a) Sim"), ("texto", "b) Não, porque"), ("texto", "quebrou a linha"), ("texto", "Gabarito: b")])
    ck("linha quebrada emenda no campo", crus[0]["enunciado"].endswith("continua aqui") and crus[0]["alternativas"][1][1].endswith("quebrou a linha"))

    # 3) PDF com texto e figura
    import pymupdf
    pdf = pymupdf.open(); pg = pdf.new_page(); y = 50
    for l in ["## Movimento uniforme – nível 1", "1. [redesenhar] A reta do gráfico mostra velocidade constante.", "a) Verdadeiro", "b) Falso",
              "Gabarito: a", "Explicação: Reta em posição × tempo indica velocidade constante."]:
        pg.insert_text((50, y), l, fontsize=11); y += 18
    pg.insert_image(pymupdf.Rect(50, y + 10, 200, y + 90), stream=modelo_word.figura_png().read())
    pp = os.path.join(T, "prova.pdf"); pdf.save(pp); pdf.close()
    converter.IMG = os.path.join(T, "img"); sp = os.path.join(T, "p.json")
    converter.main([pp, "--quiz", "mec", "--saida", sp, "--sem-verificar"])
    qp = json.load(open(sp, encoding="utf-8"))["questoes"]
    ck("PDF: questão lida", len(qp) == 1 and qp[0]["a"] == 0 and qp[0]["e"].startswith("Reta"))
    ck("PDF: figura extraída", qp[0].get("f") and os.path.exists(os.path.join(T, qp[0]["f"])))
finally:
    for n in criadas: os.remove(os.path.join(IMG_REAL, n))
    if os.path.isdir(IMG_REAL) and not os.listdir(IMG_REAL): os.rmdir(IMG_REAL)
    shutil.rmtree(T, ignore_errors=True)
    converter.IMAGENS_JS = os.path.join(converter.RAIZ, "imagens.js")
    if JS_REAL is not None: open(converter.IMAGENS_JS, "w", encoding="utf-8").write(JS_REAL)

print(f"\nConverter: {ok} OK, {bad} FALHOU")
sys.exit(1 if bad else 0)
