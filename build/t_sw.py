"""Service Worker (sw.js) e manifesto: todo arquivo da raiz necessário offline está listado e existe no disco."""
import json
import os
import subprocess
import sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IGNORAR_RAIZ = {"validar-banco.js", "sw.js"}  # script Node de validação e o próprio SW
EXTS = (".js", ".css", ".html", ".svg", ".png", ".webmanifest")

js = r"""
const fs = require("fs"), vm = require("vm");
const ctx = {
  self: { addEventListener() {} },
  importScripts(f) { vm.runInContext(fs.readFileSync(f, "utf8"), ctx, { filename: f }); }
};
ctx.self.self = ctx.self;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync("sw.js", "utf8"), ctx, { filename: "sw.js" });
console.log(JSON.stringify(ctx.ARQUIVOS));
"""
r = subprocess.run(["node", "-e", js], cwd=RAIZ, capture_output=True, text=True, check=True)
arquivos = json.loads(r.stdout)

# 1) Todo arquivo listado no sw.js precisa existir no disco
faltando_disco = [a for a in arquivos if a != "./" and not os.path.exists(os.path.join(RAIZ, a))]
assert not faltando_disco, f"sw.js lista arquivos inexistentes: {faltando_disco}"

# 2) Sem duplicatas em ARQUIVOS
assert len(arquivos) == len(set(arquivos)), "sw.js contém entradas duplicadas em ARQUIVOS"

# 3) Todo arquivo estático da raiz deve estar coberto por sw.js
arqs_set = set(arquivos)
nao_listados = sorted(
    f for f in os.listdir(RAIZ)
    if os.path.isfile(os.path.join(RAIZ, f))
    and f.endswith(EXTS)
    and f not in IGNORAR_RAIZ
    and f not in arqs_set
)
assert not nao_listados, f"Arquivos da raiz fora do sw.js (quebram offline): {nao_listados}"

# 4) manifest.webmanifest válido e ícones existentes
manifest = json.load(open(os.path.join(RAIZ, "manifest.webmanifest"), encoding="utf-8"))
for ic in manifest.get("icons", []):
    src = ic.get("src", "")
    assert src and os.path.exists(os.path.join(RAIZ, src)), f"Ícone do manifest ausente: {src}"

print(f"OK: {len(arquivos)} arquivos verificados no sw.js e manifest.webmanifest válido.")
