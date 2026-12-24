"""Aplica correções em lote a questões de teoria, lendo IDs e campos de um JSON.
Uso: python3 build/corrigir_teoria_lote.py correcoes.json
O JSON é uma lista de {id, q?, o?, a?, h?, e?}
"""
import json, os, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(RAIZ, 'build'))
from questao import alterar, achar  # noqa: E402


def main():
    if len(sys.argv) < 2:
        print('Uso: python3 build/corrigir_teoria_lote.py correcoes.json')
        return 1
    with open(sys.argv[1], encoding='utf-8') as f:
        correcoes = json.load(f)
    for c in correcoes:
        qid = c.pop('id')
        trocas = []
        for k, v in c.items():
            trocas.append(f'{k}:={json.dumps(v, ensure_ascii=False)}')
        try:
            alterar(qid, trocas, [])
        except SystemExit as e:
            print(f'ERRO {qid}: {e}')
    return 0


if __name__ == '__main__':
    sys.exit(main())
