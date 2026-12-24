"""Testes do conversor Word/PDF (build/converter.py).
Converte .docx e .pdf para o formato window.BANKS.<quiz>.
"""
import os, json, tempfile, shutil, subprocess, sys
AQUI = os.path.dirname(os.path.abspath(__file__))
os.chdir(AQUI)
sys.path.insert(0, AQUI)

import converter
ok = bad = 0

def ck(nome, cond):
    global ok, bad
    if cond:
        ok += 1
    else:
        bad += 1
        print("FALHOU:", nome)

# 1) Módulo tem as funções esperadas
ck("converter.py tem extrair_docx", hasattr(converter, "extrair_docx"))
ck("converter.py tem extrair_pdf", hasattr(converter, "extrair_pdf"))
ck("converter.py tem gerar_saida", hasattr(converter, "gerar_saida"))
ck("converter.py tem registrar_exportada", hasattr(converter, "registrar_exportada"))

# 2) Docx de teste simples
from docx import Document
doc = Document()
doc.add_heading("## Eletrostática – nível 1", level=1)
doc.add_paragraph("1. Duas cargas de +2 µC cada estão a 0,6 m. Qual é a força de repulsão? (k = 9 × 10⁹)")
doc.add_paragraph("a) 0,1 N")
doc.add_paragraph("b) 0,2 N")
doc.add_paragraph("Gabarito: a")
doc.add_paragraph("Dica: Use F = k·q₁·q₂/d²")
doc.add_paragraph("Explicação: F = 9e9 * 2e-6 * 2e-6 / 0.6² = 0,1 N")

with tempfile.NamedTemporaryFile(suffix=".docx", delete=False) as f:
    docx_path = f.name
doc.save(docx_path)

# 3) Roda o conversor via CLI
saida_path = os.path.join(AQUI, "saida_teste_converter.js")
r = subprocess.run([
    sys.executable, os.path.join(AQUI, "converter.py"),
    docx_path, "--quiz", "eletro", "--saida", saida_path
], capture_output=True, text=True)

ck("converter CLI roda sem erro", r.returncode == 0)
ck("converter CLI gera saída", os.path.exists(saida_path))

# 4) Verifica o formato da saída
with open(saida_path, encoding="utf-8") as f:
    js = f.read()

ck("saída começa com window.BANKS.eletro", js.startswith("window.BANKS.eletro="))
ck("saída é array JS válido", js.strip().endswith("];"))

# 5) Valida a estrutura de uma questão (parseia o array JS)
import json
array_str = js.split('[', 1)[1].rsplit(']', 1)[0]
questao = json.loads(array_str)
ck("saída contém questão com id qXXX", questao.get('id', '').startswith('q'))
ck("questão tem campos obrigatórios", all(k in questao for k in ('q','o','a','h','e')))

# 6) Teste com PDF
import fitz
pdf_doc = fitz.open()
p = pdf_doc.new_page()
p.insert_text((50, 50),
    "## Eletrostática – nível 1\n"
    "1. O que é corrente elétrica?\n"
    "a) Fluxo de cargas\n"
    "b) Campo elétrico\n"
    "Gabarito: a\n"
    "Dica: Corrente é carga por tempo\n"
    "Explicação: Corrente é o fluxo ordenado de cargas elétricas.",
    fontsize=11)
pdf_path = os.path.join(AQUI, "teste_converter.pdf")
pdf_doc.save(pdf_path)
pdf_doc.close()

saida_pdf = os.path.join(AQUI, "saida_teste_converter_pdf.js")
r = subprocess.run([
    sys.executable, os.path.join(AQUI, "converter.py"),
    pdf_path, "--quiz", "eletro", "--saida", saida_pdf
], capture_output=True, text=True)

ck("converter PDF roda sem erro", r.returncode == 0)
ck("converter PDF gera saída", os.path.exists(saida_pdf))

with open(saida_pdf, encoding="utf-8") as f:
    js_pdf = f.read()
ck("PDF saída começa com window.BANKS.eletro", js_pdf.startswith("window.BANKS.eletro="))

# 7) Teste registro de exportadas
exportadas_path = os.path.join(AQUI, "novas", "exportadas.jsonl")
ck("exportadas.jsonl criado", os.path.exists(exportadas_path))
with open(exportadas_path, encoding="utf-8") as f:
    linhas = f.readlines()
ck("exportadas tem 2+ linhas", len(linhas) >= 2)
for linha in linhas:
    ck("cada linha é JSON válido", json.loads(linha.strip()))

# 8) Limpeza
for p in [docx_path, saida_path, pdf_path, saida_pdf]:
    if os.path.exists(p):
        os.remove(p)

print(f"\nConverter: {ok} OK, {bad} FALHOU")
sys.exit(1 if bad else 0)
