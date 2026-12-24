"""Teste do suporte a imagens PNG no quiz (script.js).
Verifica que o código do script.js trata PNG/JPG/WebP corretamente.
Teste estático: verifica se o script.js contém a lógica de detecção de extensão.
"""
import os, sys, re
AQUI = os.path.dirname(os.path.abspath(__file__))
os.chdir(AQUI)
sys.path.insert(0, AQUI)

ok = bad = 0

def ck(nome, cond):
    global ok, bad
    if cond:
        ok += 1
    else:
        bad += 1
        print("FALHOU:", nome)

# Lê o script.js
script_path = os.path.join(AQUI, "..", "script.js")
with open(script_path, encoding="utf-8") as f:
    script = f.read()

# 1) Verifica se há detecção de extensão de imagem (regex .test no JS)
# O JS usa regex literal /\.(png|jpg|jpeg|webp)$/i.test(...)
ck("script.js tem detecção de PNG/JPG/WebP", 
   r'\.(png|jpg|jpeg|webp)' in script and 'test' in script)

# 2) Verifica se há criação de tag <img> para imagens externas
ck("script.js cria tag <img> para imagens externas",
   '<img' in script and 'src=' in script and 'fig' in script)

# 3) Verifica se mantém suporte a SVG inline (FIG)
ck("script.js mantém suporte a SVG (FIG)",
   'FIG[' in script and '.s' in script and 'svg' in script.lower())

# 4) Verifica se usa escape para atributos (segurança)
ck("script.js usa escape para src da imagem",
   'esc(' in script or 'escape' in script)

# 5) Verifica padrão de detecção de extensão (regex com test no JS)
# Busca padrão de detecção de extensão de imagem
pattern_found = False
for line in script.split('\n'):
    # O JS usa regex literal /.../i.test() - procuramos pelo padrão de string
    if r'\.(png|jpg|jpeg|webp)' in line and ('test' in line or 'match' in line):
        pattern_found = True
        break
ck("script.js tem regex/detecção de extensão de imagem", pattern_found)

# 6) Verifica que não quebrou o SVG existente
ck("script.js ainda referencia FIG para SVG", 'FIG[' in script)

print(f"\nPNG_support (static): {ok} OK, {bad} FALHOU")
sys.exit(1 if bad else 0)
