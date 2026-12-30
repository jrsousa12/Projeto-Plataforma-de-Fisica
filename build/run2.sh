#!/bin/bash
# uso: ./run2.sh teste.py  (servidor estático + Firebase simulado na porta 8124)
AQUI="$(cd "$(dirname "$0")" && pwd)"
# servidor esquecido por uma rodada interrompida guardaria dados velhos (a nuvem simulada é na memória): desliga antes
pkill -f "^python3 -m http.server 8123" 2>/dev/null; pkill -f "^python3 mockfb.py 8124" 2>/dev/null; sleep 0.3
# exec: o $! fica sendo o próprio servidor (sem ele, o kill do fim acertava só o subshell e o servidor ficava ligado)
(cd "$AQUI/.." && exec python3 -m http.server 8123 >/dev/null 2>&1) &
S1=$!; (cd "$AQUI" && exec python3 mockfb.py 8124 >/dev/null 2>&1) &
S2=$!; sleep 1
python3 "$@" 2>&1 | grep -v "^\[agent\|^- \|Allowed\|For details"
EC=${PIPESTATUS[0]}
kill $S1 $S2 2>/dev/null
exit $EC
