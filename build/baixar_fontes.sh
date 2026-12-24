#!/bin/bash
# Baixa as fontes do app (licença OFL) para fontes/: Plus Jakarta Sans (títulos) e Atkinson Hyperlegible (textos).
# Usa npm só para baixar os pacotes; o app não depende do npm.
set -e
RAIZ="$(cd "$(dirname "$0")/.." && pwd)"; T=$(mktemp -d); mkdir -p "$RAIZ/fontes"
cd "$T" && npm pack -s @fontsource/plus-jakarta-sans @fontsource/atkinson-hyperlegible >/dev/null
for f in *.tgz; do mkdir -p "${f%.tgz}" && tar -xzf "$f" -C "${f%.tgz}"; done
J=$(ls -d fontsource-plus-jakarta-sans-*/package); A=$(ls -d fontsource-atkinson-hyperlegible-*/package)
for p in 600 800; do cp "$J/files/plus-jakarta-sans-latin-$p-normal.woff2" "$RAIZ/fontes/jakarta-$p.woff2"; done
for p in 400 700; do cp "$A/files/atkinson-hyperlegible-latin-$p-normal.woff2" "$RAIZ/fontes/atkinson-$p.woff2"; done
cp "$J/LICENSE" "$RAIZ/fontes/OFL-jakarta.txt"; cp "$A/LICENSE" "$RAIZ/fontes/OFL-atkinson.txt"
rm -rf "$T"; echo "fontes: $(ls "$RAIZ/fontes" | wc -l) arquivos"
