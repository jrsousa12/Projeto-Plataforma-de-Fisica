"""Figuras estáticas de gráfico: conferir a descrição, calcular pontos de fórmula e gravar em figuras-grafico-dados.js.
Usado por build/grafico.py; o desenho fica em figuras-grafico.js."""
import ast, json, math, os, re

APP = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
DADOS = os.path.join(APP, 'figuras-grafico-dados.js')
ROTULO_MAX, CORES = 12, ('acc', 'neg')
FUNCOES = {'sqrt': math.sqrt, 'sin': math.sin, 'cos': math.cos, 'exp': math.exp, 'log': math.log}
OPS = {ast.Add: lambda a, b: a + b, ast.Sub: lambda a, b: a - b, ast.Mult: lambda a, b: a * b,
       ast.Div: lambda a, b: a / b, ast.Pow: lambda a, b: _potencia(a, b)}
LIMITE = 1e12   # conta maior que isto não cabe em gráfico de aula


def _potencia(a, b):
    """a ** b sem conta gigante (9**9**9 travaria o motor)."""
    if abs(b) > 100 or (abs(a) > 1 and abs(b) * math.log10(abs(a)) > 12): raise ValueError('conta grande demais na fórmula')
    return a ** b


def _avaliar(no, x):
    """Conta só com números, x, + - * / **, parênteses e as FUNCOES; qualquer outra coisa é recusada."""
    if isinstance(no, ast.Expression): return _avaliar(no.body, x)
    if isinstance(no, ast.Constant) and isinstance(no.value, (int, float)): return no.value
    if isinstance(no, ast.Name) and no.id == 'x': return x
    if isinstance(no, ast.BinOp) and type(no.op) in OPS: return OPS[type(no.op)](_avaliar(no.left, x), _avaliar(no.right, x))
    if isinstance(no, ast.UnaryOp) and isinstance(no.op, (ast.USub, ast.UAdd)):
        v = _avaliar(no.operand, x); return -v if isinstance(no.op, ast.USub) else v
    if isinstance(no, ast.Call) and isinstance(no.func, ast.Name) and no.func.id in FUNCOES and len(no.args) == 1 and not no.keywords:
        return FUNCOES[no.func.id](_avaliar(no.args[0], x))
    raise ValueError('fórmula não permitida: ' + ast.dump(no)[:60])


def _limpo(v):
    """4 casas; 5.0 vira 5."""
    v = round(v, 4); return int(v) if v == int(v) else v


def pontos(expr, xmax, n=24):
    """Pontos [[x, y], ...] da fórmula em x, de 0 a xmax, em n passos."""
    try: arvore = ast.parse(str(expr).replace(',', '.').replace('^', '**'), mode='eval')
    except SyntaxError as e: raise ValueError(f'fórmula com erro de escrita: {expr}') from e
    saida = []
    for i in range(n + 1):
        x = xmax * i / n
        try: y = _avaliar(arvore, x)
        except (ArithmeticError, ValueError) as e:
            if 'não permitida' in str(e) or 'grande' in str(e): raise
            raise ValueError(f'a fórmula não tem valor em x = {_limpo(x)} (divisão por zero, raiz ou log de negativo)') from e
        if isinstance(y, complex) or not math.isfinite(y): raise ValueError(f'a fórmula não tem valor real em x = {_limpo(x)}')
        if abs(y) > LIMITE: raise ValueError(f'conta grande demais na fórmula em x = {_limpo(x)}')
        saida.append([_limpo(x), _limpo(y)])
    return saida


def conferir(d):
    """Lista de problemas da descrição (vazia = pode gravar)."""
    erros = []
    alt = str(d.get('alt', ''))
    if not 10 <= len(alt) <= 200: erros.append('alt (descrição para leitor de tela) deve ter de 10 a 200 caracteres')
    for eixo in ('x', 'y'):
        e = d.get(eixo)
        if not (isinstance(e, list) and len(e) == 2 and isinstance(e[1], (int, float)) and e[1] > 0):
            erros.append(f'eixo {eixo}: use ["rótulo", máximo > 0]'); continue
        if not 1 <= len(str(e[0])) <= ROTULO_MAX: erros.append(f'eixo {eixo}: rótulo "{e[0]}" deve ter de 1 a {ROTULO_MAX} caracteres')
    if erros: return erros
    xm, ym = d['x'][1], d['y'][1]
    def dentro(p, onde):
        if not (isinstance(p, list) and len(p) >= 2 and 0 <= p[0] <= xm and 0 <= p[1] <= ym):
            erros.append(f'{onde}: ponto {p} fora dos eixos (x de 0 a {xm}, y de 0 a {ym})')
    curvas = d.get('curvas') or []
    if not 1 <= len(curvas) <= 3: erros.append('use de 1 a 3 curvas')
    for k, c in enumerate(curvas, 1):
        if c.get('cor', 'acc') not in CORES: erros.append(f'curva {k}: cor deve ser {" ou ".join(CORES)}')
        pts = c.get('pontos') or []
        if len(pts) < 2: erros.append(f'curva {k}: precisa de 2 pontos ou mais (ou "funcao")')
        for p in pts: dentro(p, f'curva {k}')
    for p in d.get('marcas') or []: dentro(p, 'marca')
    return erros


def montar(d, qid):
    """Item pronto para gravar: chave graf_<qid>; curvas com "funcao" viram pontos."""
    it = {'key': f'graf_{qid}', 'alt': d.get('alt', ''), 'x': d.get('x'), 'y': d.get('y'), 'curvas': [],
          'marcas': d.get('marcas') or [], 'guias': bool(d.get('guias')), 'area': bool(d.get('area'))}
    for c in d.get('curvas') or []:
        pts = pontos(c['funcao'], it['x'][1]) if 'funcao' in c else c.get('pontos')
        it['curvas'].append({'pontos': pts, 'cor': c.get('cor', 'acc')})
    return it


def gravar(item, arquivo=None):
    """Troca o item de mesma chave ou acrescenta no fim. Sem as marcas GRAF:BEGIN/END: ValueError."""
    arquivo = arquivo or DADOS
    s = open(arquivo, encoding='utf-8').read()
    m = re.search(r'/\*GRAF:BEGIN\*/(.*?)/\*GRAF:END\*/', s, re.S)
    if not m: raise ValueError(f'{os.path.basename(arquivo)} sem as marcas GRAF:BEGIN/END')
    lista = [e for e in json.loads(m.group(1)) if e['key'] != item['key']] + [item]
    corpo = '[\n' + ',\n'.join(json.dumps(e, ensure_ascii=False, separators=(',', ':')) for e in lista) + '\n]' if lista else '[]'
    open(arquivo, 'w', encoding='utf-8').write(s[:m.start(1)] + corpo + s[m.end(1):])
