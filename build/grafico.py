"""Motor de figuras estáticas de gráfico: descrição curta (JSON) -> figura FIG["graf_<ID>"] ligada à questão.

Uso (da raiz ou de build/):
  python3 build/grafico.py ID arquivo.json      confere, grava em figuras-grafico-dados.js e liga f="graf_ID" na questão
  python3 build/grafico.py --conferir arquivo.json   só confere (não grava)
  python3 build/grafico.py --chave NOME arquivo.json grava FIG["graf_NOME"] sem ligar questão (figura de lição)

Descrição (exemplo):
  {"alt": "Velocidade do carro: sobe de 5 a 20 m/s em 10 s",
   "x": ["t (s)", 10], "y": ["v (m/s)", 20],
   "curvas": [{"pontos": [[0, 5], [10, 20]]}, {"funcao": "8 - 0,5*x", "cor": "neg"}],
   "marcas": [[4, 11]], "guias": true, "area": true}
Rótulos com até 12 caracteres; pontos dentro dos eixos (de 0 ao máximo); 1 a 3 curvas; cor "acc" ou "neg".
"""
import json, os, subprocess, sys
import grafico_dados as gd

AQUI = os.path.dirname(os.path.abspath(__file__))


def preparar(arquivo, qid):
    """Lê a descrição e devolve (item, erros)."""
    try:
        d = json.load(open(arquivo, encoding='utf-8'))
        item = gd.montar(d, qid)
        return item, gd.conferir(item)
    except OSError as e: return None, [f'não consegui ler {arquivo}: {e.strerror}']
    except json.JSONDecodeError as e: return None, [f'JSON com erro na linha {e.lineno}: {e.msg}']
    except (ValueError, KeyError, TypeError) as e: return None, [f'descrição incompleta ou com erro: {e}']


def main(args):
    if len(args) == 2 and args[0] == '--conferir':
        _, erros = preparar(args[1], 'teste')
        print('\n'.join('ERRO: ' + e for e in erros) or 'Descrição ok.'); return 1 if erros else 0
    if len(args) == 3 and args[0] == '--chave':   # figura de lição: grava graf_<NOME> sem ligar a questão
        item, erros = preparar(args[2], args[1])
        if erros: print('\n'.join(f'ERRO ({args[1]}): {e}' for e in erros)); return 1
        try: gd.gravar(item)
        except (OSError, ValueError) as e: print(f'ERRO ({args[1]}): não consegui gravar o gráfico: {e}'); return 1
        print(f'{item["key"]}: gravado (sem questão).'); return 0
    if len(args) != 2: print(__doc__); return 2
    qid, arquivo = args
    item, erros = preparar(arquivo, qid)
    if erros:
        print('\n'.join(f'ERRO ({qid}): {e}' for e in erros)); return 1
    # grava primeiro: se falhar, a questão não fica apontando para uma figura que não existe
    try: gd.gravar(item)
    except (OSError, ValueError) as e: print(f'ERRO ({qid}): não consegui gravar o gráfico: {e}'); return 1
    q = AQUI + '/questao.py'
    antes = subprocess.run([sys.executable, q, qid, '-c', 'f'], capture_output=True, text=True).stdout
    velho = json.loads(antes[antes.find('{'):] or '{}').get('f') if '{' in antes else None
    r = subprocess.run([sys.executable, q, qid, f'f={item["key"]}'], capture_output=True, text=True)
    if r.returncode:
        print(f'ERRO ({qid}): gráfico gravado, mas não consegui ligar à questão\n' + (r.stdout + r.stderr).strip()[-300:]); return 1
    if velho and velho != item['key']: print(f'AVISO ({qid}): a questão usava a figura "{velho}", trocada pelo gráfico.')
    v = subprocess.run(['node', os.path.join(AQUI, '..', 'validar-banco.js')], capture_output=True, text=True)
    print(f'{item["key"]}: {len(item["curvas"])} curva(s), {len(item["marcas"])} marca(s); questão ligada.'
          + ('' if v.returncode == 0 else ' AVISO: validar-banco.js acusou problema; rode-o.'))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
