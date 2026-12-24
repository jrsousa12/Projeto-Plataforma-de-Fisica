"""Motor: textos de estudo escritos pelo Gemini (visual premium, fase 7) -> ../leitura-<quiz>.js.
Formato fixo (o mesmo do pedido docs/gemini/pedidos-textos-estudo.md):
  === LEITURA 1: Título (6 min)
  ## Subtítulo            (linhas seguintes = parágrafos)
  ## Confira se entendeu  (P: pergunta / R: resposta | explicação), 3 perguntas
  ## Para escrever        (P: enunciado / E: o que se espera, uma por linha / M: modelo de resposta)
Uso (de build/): python3 importar_estudo.py RESPOSTA.md QUIZ --conferido
Só grava com --conferido: antes, o Claude confere a física em fontes confiáveis e mostra ao dono o que corrigiu.
Depois: registrar leitura-<quiz>.js em quizzes.js (arquivos do quiz) e rodar bash tudo.sh.
"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from importar_leitura import trilha_html

AQUI = os.path.dirname(os.path.abspath(__file__))


def ler(txt):
    """Texto do Gemini -> lista de leituras no formato que o importar_leitura entende."""
    leit, cur, sec = [], None, None
    for ln in txt.splitlines():
        ln = ln.strip()
        m = re.match(r'^=+\s*LEITURA\s*\d+\s*:\s*(.+?)\s*\((\d+)\s*min\)\s*$', ln, re.I)
        if m:
            cur = {'titulo': m.group(1), 'tempoEstimadoMin': int(m.group(2)), 'secoes': [], 'perguntasCompreensao': [], 'abertas': []}
            leit.append(cur); sec = None; continue
        if cur is None or not ln:
            continue
        m = re.match(r'^#+\s*(.+)$', ln)
        if m:
            t = m.group(1).strip()
            sec = 'confira' if t.lower().startswith('confira') else 'escrever' if t.lower().startswith('para escrever') else None
            if sec is None:
                cur['secoes'].append({'titulo': t, 'texto': []})
            continue
        if sec == 'confira':
            if ln[:2].upper() == 'P:':
                cur['perguntasCompreensao'].append({'pergunta': ln[2:].strip(), 'alternativas': [''], 'correta': 0, 'explicacao': ''})
            elif ln[:2].upper() == 'R:' and cur['perguntasCompreensao']:
                r, _, ex = ln[2:].strip().partition('|')
                q = cur['perguntasCompreensao'][-1]; q['alternativas'] = [r.strip().rstrip('.')]; q['explicacao'] = ex.strip()
        elif sec == 'escrever':
            if ln[:2].upper() == 'P:':
                cur['abertas'].append({'enunciado': ln[2:].strip(), 'criterios': [], 'explicacao': ''})
            elif ln[:2].upper() == 'E:' and cur['abertas']:
                cur['abertas'][-1]['criterios'].append(ln[2:].strip())
            elif ln[:2].upper() == 'M:' and cur['abertas']:
                cur['abertas'][-1]['explicacao'] = 'Espera-se algo como: ' + ln[2:].strip()
        elif cur['secoes']:
            cur['secoes'][-1]['texto'].append(ln)
    return leit


def problemas(leit):
    p = []
    if len(leit) != 6:
        p.append(f'{len(leit)} leituras (o modelo pede 6)')
    for i, d in enumerate(leit, 1):
        if len(d['perguntasCompreensao']) != 3:
            p.append(f'leitura {i}: {len(d["perguntasCompreensao"])} perguntas em "Confira se entendeu" (pede 3)')
        if not d['abertas']:
            p.append(f'leitura {i}: falta "Para escrever"')
        if not d['secoes']:
            p.append(f'leitura {i}: sem subtítulos')
    return p


def gerar(txt, quiz, destino=None):
    leit = ler(txt)
    total = sum(d['tempoEstimadoMin'] for d in leit)
    corpo = (f"<summary>Textos para ler ({len(leit)} leituras, cerca de {total} min)</summary>"
             + "".join(trilha_html(i + 1, d, d['abertas']) for i, d in enumerate(leit)))
    destino = destino or os.path.join(AQUI, '..', f'leitura-{quiz}.js')
    with open(destino, 'w', encoding='utf-8') as f:
        f.write(f"/* Textos para ler do quiz {quiz}. GERADO por build/importar_estudo.py: não editar à mão. */\n")
        f.write(f"window.QUIZZES.{quiz}.leitura={json.dumps(corpo, ensure_ascii=False)};\n")
    return leit, destino


if __name__ == '__main__':
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    txt, quiz = open(sys.argv[1], encoding='utf-8').read(), sys.argv[2]
    if not re.match(r'^[a-z0-9]{1,20}$', quiz):
        sys.exit('quiz inválido')
    p = problemas(ler(txt))
    print('\n'.join('aviso: ' + x for x in p) or 'formato ok')
    if '--conferido' not in sys.argv:
        sys.exit('não gravei: confira a física em fontes confiáveis e rode de novo com --conferido')
    leit, d = gerar(txt, quiz)
    print(f'{len(leit)} leituras -> {os.path.relpath(d, os.path.join(AQUI, ".."))}')
    print(f'Falta: em leitura-areas.js, a linha "{sys.argv[2]}" com as áreas de cada leitura (botão Praticar este tema).')
