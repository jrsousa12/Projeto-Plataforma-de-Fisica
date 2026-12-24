"""Motor: textos das telas pelo Gemini (visual premium, fase 7).
  python3 textos_telas.py conferir     -> cada texto de textos/telas.json existe uma vez no arquivo
  python3 textos_telas.py gerar        -> escreve docs/gemini/pedidos-textos-telas.md (FAÇA/NÃO FAÇA + lista)
  python3 textos_telas.py aplicar ARQ  -> lê a resposta do Gemini (linhas "id: texto") e troca no app
O aplicar recusa: id desconhecido, vazio, longo demais, emoji, gíria, número que sumiu. Relata e segue.
"""
import html, json, os, re, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(AQUI)
LISTA = os.path.join(AQUI, 'textos', 'telas.json')
PEDIDO = os.path.join(RAIZ, 'docs', 'gemini', 'pedidos-textos-telas.md')
EMOJI = re.compile('[\U0001F300-\U0001FAFF\u2300-\u23FF\u2600-\u27BF\uFE0F]')
GIRIAS = re.compile(r'\b(bora|mano|galera|tipo assim|show de bola|massa|top demais|véi|parça|daora)\b', re.I)


def formas(arq, s):
    """Como o texto pode aparecer no arquivo: string JS entre aspas, ou texto de HTML (>texto<) no HTML ou
    dentro de uma string HTML do JS (escapado com &quot;/&#x27;, seguro em qualquer aspas)."""
    f = ['>' + html.escape(s, quote=arq.endswith('.js')) + '<']
    if arq.endswith('.js'):
        f.insert(0, '"' + s.replace('\\', '\\\\').replace('"', '\\"') + '"')
    else:
        f.append(' ' + html.escape(s, quote=False) + '<')
    return f


def achar(arq, t, s):
    """A forma que aparece exatamente uma vez (ou None)."""
    for i, a in enumerate(formas(arq, s)):
        if t.count(a) == 1:
            return i
    return None


def conferir(itens, raiz=RAIZ):
    erros = []
    for it in itens:
        t = open(os.path.join(raiz, it['arquivo']), encoding='utf-8').read()
        if achar(it['arquivo'], t, it['atual']) is None:
            erros.append(f"{it['id']}: não aparece exatamente uma vez em {it['arquivo']}")
    return erros


def gerar(itens, destino=PEDIDO):
    linhas = '\n'.join(f"{it['id']}: {it['atual']}" for it in itens)
    tabela = '\n'.join(f"| `{it['id']}` | {it['onde']} | {it['max']} |" for it in itens)
    md = f"""# Pedido ao Gemini: textos das telas

Gerado por `build/textos_telas.py gerar` (não editar à mão). Copie o bloco abaixo inteiro no Gemini.
Quando ele responder, salve a resposta num arquivo `.txt` e me mande; eu aplico com `textos_telas.py aplicar`.

```
Você vai reescrever os textos curtos de um app de quiz de física para o ensino médio. O público é amplo:
alunos que nunca viram o professor que fez o app.

FAÇA:
- Tom próximo e direto, com um pouco de humor. Trate a pessoa por "você".
- Português do Brasil, neutro quanto a gênero (nada de "bem-vindo/bem-vinda"; prefira "Que bom ter você aqui").
- Humor leve, de preferência com física, e a física sempre certa, até na piada.
- Frases curtas. Respeite o tamanho máximo de cada texto (em letras, contando espaços).
- Responda SÓ com as linhas, no mesmo formato e na mesma ordem: id: texto novo
- Se um texto já estiver bom, repita-o.

NÃO FAÇA:
- Gírias (como "bora", "galera", "mano"), regionalismos, ironia ou piada interna.
- Humor às custas de quem errou.
- Emojis.
- Mudar o sentido do texto ou o id da linha.

Exemplos aprovados (o tom certo):
- Isso! Resposta certa.
- Em sequência! Nem a inércia te para.
- Quase! A certa é a B. Veja por quê:
- Perfeito! Rendimento de 100%, coisa que nenhuma máquina térmica consegue.
- Toda grande descoberta começou com muitas tentativas. Vamos revisar?
- Nenhum erro guardado. Por enquanto, tudo em equilíbrio.
- Sem internet, mas tudo continua funcionando.

Onde cada texto aparece e o tamanho máximo:
{chr(10).join(f"- {it['id']}: {it['onde']} (máximo {it['max']} letras)" for it in itens)}

Textos atuais:
{linhas}
```

## Lista para conferir

| id | onde aparece | máximo |
|---|---|---|
{tabela}
"""
    os.makedirs(os.path.dirname(destino), exist_ok=True)
    open(destino, 'w', encoding='utf-8').write(md)


def ler_resposta(txt):
    r = {}
    for ln in txt.splitlines():
        m = re.match(r'^\s*[-*]?\s*`?([a-z0-9_]+)`?\s*:\s*(.+?)\s*$', ln)
        if m:
            r[m.group(1)] = m.group(2).strip().strip('"“”`').strip()
    return r


def validar(it, novo):
    if not novo:
        return 'vazio'
    if len(novo) > it['max']:
        return f"longo demais ({len(novo)} > {it['max']})"
    if EMOJI.search(novo):
        return 'tem emoji'
    if GIRIAS.search(novo):
        return 'tem gíria'
    if re.search(r'[<>&\\]', novo):  # vão para innerHTML e strings JS: escrever por extenso
        return 'tem <, > ou &'
    falta = set(re.findall(r'\d+|\{\w+\}', it['atual'])) - set(re.findall(r'\d+|\{\w+\}', novo))
    if falta:
        return 'sumiu: ' + ', '.join(sorted(falta))
    return None


def aplicar(txt, itens, raiz=RAIZ):
    """Troca os textos válidos; devolve (trocados, avisos). Atualiza 'atual' nos itens."""
    resp, por_id, troc, avisos = ler_resposta(txt), {it['id']: it for it in itens}, [], []
    for k in resp:
        if k not in por_id:
            avisos.append(f'{k}: id desconhecido')
    for it in itens:
        if it['id'] not in resp:
            avisos.append(f"{it['id']}: faltou na resposta")
            continue
        novo = resp[it['id']]
        if novo == it['atual']:
            continue
        erro = validar(it, novo)
        if erro:
            avisos.append(f"{it['id']}: {erro}")
            continue
        p = os.path.join(raiz, it['arquivo'])
        t = open(p, encoding='utf-8').read()
        k = achar(it['arquivo'], t, it['atual'])
        if k is None:
            avisos.append(f"{it['id']}: texto atual não encontrado uma vez só")
            continue
        a, b = formas(it['arquivo'], it['atual'])[k], formas(it['arquivo'], novo)[k]
        open(p, 'w', encoding='utf-8').write(t.replace(a, b))
        it['atual'] = novo
        troc.append(it['id'])
    return troc, avisos


if __name__ == '__main__':
    itens = json.load(open(LISTA, encoding='utf-8'))
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    if cmd == 'conferir':
        e = conferir(itens); print('\n'.join(e) or f'{len(itens)} textos ok'); sys.exit(1 if e else 0)
    elif cmd == 'gerar':
        gerar(itens); print('pedido:', os.path.relpath(PEDIDO, RAIZ))
    elif cmd == 'aplicar' and len(sys.argv) > 2:
        t, a = aplicar(open(sys.argv[2], encoding='utf-8').read(), itens)
        json.dump(itens, open(LISTA, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        print(f'trocados: {len(t)}'); print('\n'.join('aviso: ' + x for x in a))
    else:
        print(__doc__)
