# Visual premium, Fase 1 (Base): plano de execução

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Dar ao app a base do visual novo: as duas fontes embutidas, as cores da identidade única (sem as paletas) e ícones desenhados no lugar dos emojis da interface.

**Architecture:** Duas folhas novas vão para o **fim** da lista de `<link>`: `estilo-fontes.css` (`@font-face`) e `estilo-tokens.css` (variáveis de cor e fonte por cima das antigas). Por isso nenhuma ordem existente muda. Os ícones vêm de um motor (`build/gerar_icones.py`) que lê o Lucide e gera `icones.js` com `window.Icone(nome)`. As paletas saem do HTML, do JS e do CSS.

**Tech Stack:** HTML/CSS/JS puro (PWA), Python 3.12 + Playwright para os testes (`build/navegador.py`), npm só para baixar pacotes no build (`npm pack`, nunca como dependência do app).

**Spec:** `docs/superpowers/specs/2026-12-24-visual-premium-design.md` (Bloco 1 e Execução, fase 1)

**Divisão:** o documento tem 7 fases independentes, e cada uma ganha o seu plano (este é o da Fase 1). Os planos das fases 2 a 7 são escritos ao fim da fase anterior, com o código real em mãos.

## Global Constraints
- Nenhum arquivo de código com mais de 300 linhas (o ideal é abaixo de 200). `script.js` não se divide e só recebe trocas pontuais.
- A ordem dos `<link>` existentes não muda. CSS novo entra em `index.html`, `editor.html` e `sw.js` (lista `BASE`).
- `sw.js` (versão) e o README são gerados: `bash build/tudo.sh`. Não editar à mão a versão nem a tabela.
- Tudo funciona offline: fontes e ícones vão dentro do app. No arquivo único (`build/saida/quiz-arquivo-unico.html`), as fontes entram em base64.
- Fontes: **Plus Jakarta Sans** (títulos, pesos 600 e 800) e **Atkinson Hyperlegible** (textos e perguntas, pesos 400 e 700), as duas com licença OFL. A pergunta deixa a Georgia.
- Cores da identidade (copiadas da prévia aprovada): `--pri:#5B4CF0`, `--roxo:#8B7CFF`, `--ouro:#FBBF24`, `--menta:#34D399`, `--deep:#15133A`. Claro e escuro: bg `#F5F4FA`/`#0E0C22`, ink `#17153B`/`#ECEAFF`, muted `#5D5A80`/`#ABA7D4`, card `#FFFFFF`/`#18163A`, line `#E6E4F2`/`#2C2858`.
- Cores dos assuntos (id → cor): eletro `#E5A400`, fluidos `#0EA5E9`, termo `#F97316`, onda `#8B5CF6`, optica `#14B8A6`, mec `#EF4444`, edin `#2563EB`.
- Ícones: Lucide (licença ISC), com o aviso de licença dentro de `icones.js`. Emojis **dentro das questões** ficam. As medalhas 🏆🥇🥈🥉📚 do resultado e do ranking ficam até a Fase 5.
- Contraste mínimo de 4,5:1 no texto; toques de 44 px; respeitar "reduzir movimento".
- Dados guardados não se perdem. A única chave apagada é `pal` (a paleta escolhida).
- Commits em PT-BR, terminando com as linhas `Co-Authored-By` e `Claude-Session` da sessão. Ramo: `claude/project-migration-code-review-u0258e` (o app publicado não muda até as 7 fases terminarem).

## Review Focus
- **Usuário que tinha escolhido "floresta" ou "grafite":** o app abre na identidade nova, sem cor quebrada e sem erro. Teste na Task 3 (`pal=floresta` gravado antes de abrir).
- **Modo escuro forçado e modo do sistema:** com `data-theme="dark"` e sem `data-theme` (seguindo o sistema escuro), o texto continua legível. Teste na Task 2 (contraste calculado nos dois casos).
- **Sem internet / arquivo único:** as fontes carregam no arquivo único e com o service worker. Teste na Task 1 (`document.fonts.check` no arquivo único).
- **Ícone com nome errado no código:** não quebra a tela; devolve vazio e avisa no console. Teste na Task 4.
- **Editor de questões:** fica como está, mas não pode quebrar com as folhas novas. Teste na Task 1 (o `t_estilo.py` já abre o editor).

---

### Task 1: Fontes embutidas

**Files:**
- Create: `build/baixar_fontes.sh`, `fontes/` (4 arquivos `.woff2`), `estilo-fontes.css`
- Modify: `index.html`, `editor.html`, `sw.js` (lista `BASE`), `build/bundle.py`, `build/testes_mudou.py`
- Test: `build/t_estilo.py` (ampliar)

**Interfaces:**
- Produces: famílias CSS `"Plus Jakarta Sans"` (600, 800) e `"Atkinson Hyperlegible"` (400, 700); arquivos `fontes/jakarta-600.woff2`, `fontes/jakarta-800.woff2`, `fontes/atkinson-400.woff2`, `fontes/atkinson-700.woff2`.

- [ ] **Step 1: Ampliar `build/t_estilo.py` com o teste das fontes**

Depois de abrir `index.html` (servidor) e o arquivo único (`file://`), afirmar:
```python
for pg in (pagina_http, pagina_unico):
    pg.wait_for_function("document.fonts.status==='loaded'")
    assert pg.evaluate("document.fonts.check('800 20px \"Plus Jakarta Sans\"')")
    assert pg.evaluate("document.fonts.check('400 16px \"Atkinson Hyperlegible\"')")
assert 'fontes/' not in uni.split('<style')[1], 'arquivo único ainda aponta para fontes/ externas'
for f in ('fontes/jakarta-600.woff2','fontes/jakarta-800.woff2','fontes/atkinson-400.woff2','fontes/atkinson-700.woff2'):
    assert '"%s"'%f in sw, f+' falta no sw.js'
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `cd build && python3 t_estilo.py`
Expected: FAIL em `document.fonts.check` (a fonte não existe).

- [ ] **Step 3: Escrever `build/baixar_fontes.sh` e rodar**

Em uma pasta temporária, `npm pack @fontsource/plus-jakarta-sans @fontsource/atkinson-hyperlegible`. Copiar os `files/*-latin-{600,800}-normal.woff2` e `files/*-latin-{400,700}-normal.woff2` com os nomes acima para `fontes/`, junto com o `LICENSE` de cada pacote (`fontes/OFL-jakarta.txt`, `fontes/OFL-atkinson.txt`).

- [ ] **Step 4: Criar `estilo-fontes.css` e registrar**

Quatro `@font-face` com `font-display:swap` e `src:url(fontes/....woff2) format("woff2")`. Pôr `<link rel="stylesheet" href="estilo-fontes.css">` **depois** do último `<link>` em `index.html` e em `editor.html`. Pôr os 5 caminhos (css + 4 woff2) na lista `BASE` do `sw.js`.

- [ ] **Step 5: Fazer o `build/bundle.py` embutir as fontes**

Antes de compactar o CSS, trocar cada `url(fontes/X.woff2)` por `url(data:font/woff2;base64,...)`, lendo o arquivo da raiz.

- [ ] **Step 6: Regra no mapa de testes**

Em `REGRAS` (`build/testes_mudou.py`): `(r'^fontes/|^build/baixar_fontes\.sh$', ['t_estilo.py'])`.

- [ ] **Step 7: Rodar e ver passar**

Run: `bash build/tudo.sh >/dev/null && cd build && python3 t_estilo.py`
Expected: PASS, sem `pageerror`.

- [ ] **Step 8: Commit** — `git add fontes estilo-fontes.css build/baixar_fontes.sh build/bundle.py build/testes_mudou.py build/t_estilo.py index.html editor.html sw.js` e a mensagem "Visual: fontes Plus Jakarta Sans e Atkinson embutidas".

---

### Task 2: Cores e fontes da identidade (tokens)

**Files:**
- Create: `estilo-tokens.css`
- Modify: `index.html`, `editor.html`, `sw.js` (lista `BASE`)
- Test: `build/t_tokens.py` (novo; regra `(r'^estilo-tokens\.css$', ['t_tokens.py','t_estilo.py'])` no mapa)

**Interfaces:**
- Consumes: famílias da Task 1.
- Produces: variáveis `--pri --roxo --ouro --menta --deep --card --assunto` e `--c-<id>` para os 7 ids. As antigas (`--bg --surface --ink --muted --line --acc --hero --spark`) passam a valer os tokens novos. `--assunto` segue `:root[data-quiz="<id>"]` (o atributo que o app já usa) e vale `--pri` fora de um quiz.

- [ ] **Step 1: Escrever `build/t_tokens.py`**

Abrir `index.html` em 3 estados (`data-theme="light"`, `data-theme="dark"` e sem atributo com `color_scheme='dark'` na página do Playwright) e afirmar:
```python
v=lambda n: pg.evaluate(f"getComputedStyle(document.documentElement).getPropertyValue('{n}').trim()").lower()
assert v('--pri')=='#5b4cf0' and v('--ouro')=='#fbbf24' and v('--menta')=='#34d399'
assert v('--bg')==('#0e0c22' if escuro else '#f5f4fa')
pg.evaluate("document.documentElement.dataset.quiz='termo'"); assert v('--assunto')=='#f97316'
assert 'Jakarta' in pg.evaluate("getComputedStyle(document.querySelector('h1')).fontFamily")
assert 'Atkinson' in pg.evaluate("getComputedStyle(document.body).fontFamily")
assert contraste(cor_texto_body, cor_fundo_body) >= 4.5   # contraste(): fórmula WCAG, função local do teste
```
Também afirmar que `.q` (a pergunta) não usa Georgia: abrir uma rodada com o ajudante de `t_flow.py`.

- [ ] **Step 2: Rodar e ver falhar**

Run: `cd build && python3 t_tokens.py`
Expected: FAIL em `--pri`.

- [ ] **Step 3: Criar `estilo-tokens.css`**

Use `light-dark()` com `color-scheme` e repita a regra para `data-theme="light"` e `data-theme="dark"`, que forçam o modo. Os valores são os de Global Constraints. Fontes: `h1,h2,h3,.hero h1,.score` com Jakarta; `body,.q,.fc,.opt` com Atkinson. Coloque o `<link>` como **último** em `index.html` e `editor.html`, e o arquivo na lista `BASE` do `sw.js`.

- [ ] **Step 4: Rodar e ver passar**

Run: `bash build/tudo.sh >/dev/null && cd build && python3 t_tokens.py && python3 t_estilo.py`
Expected: PASS.

- [ ] **Step 5: Commit** — "Visual: cores e fontes da identidade única".

---

### Task 3: Fim das paletas

**Files:**
- Modify: `index.html` (botão `#pal`), `app-escolha.js` (linhas ~170 e ~213–218), `style.css` (linhas 108–109, 148–151, 210–212), `estilo-escolar.css` (regras `data-pal`), `estilo-extras.css` e `estilo-telas.css` (regras `data-pal`)
- Test: `build/t_ui.py` (ampliar)

**Interfaces:**
- Consumes: tokens da Task 2.
- Produces: nenhum `data-pal` no app; a chave `pal` é apagada do `localStorage` quando o app abre.

- [ ] **Step 1: Ampliar `build/t_ui.py`**

```python
pg.add_init_script("localStorage.setItem('pal','floresta')")
pg.goto(URL); pg.wait_for_timeout(500)
assert pg.evaluate("document.documentElement.hasAttribute('data-pal')") is False
assert pg.query_selector('#pal') is None
assert pg.evaluate("localStorage.getItem('pal')") is None
assert erros == []
```
E, fora do navegador: nenhum `.css`/`.js`/`.html` da raiz contém `data-pal`.

- [ ] **Step 2: Rodar e ver falhar**

Run: `cd build && python3 t_ui.py`
Expected: FAIL (`data-pal` presente).

- [ ] **Step 3: Remover as paletas**

Tirar o botão `#pal` do `index.html`. No `app-escolha.js`, tirar o `setAttribute("data-pal"...)` e o manipulador do `#pal`, e pôr `localStorage.removeItem("pal")` onde ficava a leitura. Apagar todas as regras `[data-pal...]` das folhas de estilo.

- [ ] **Step 4: Rodar e ver passar**

Run: `bash build/tudo.sh >/dev/null && cd build && python3 testes.py --mudou | grep -E "PASS|FAIL|Erro"`
Expected: só PASS.

- [ ] **Step 5: Commit** — "Visual: uma identidade só (paletas removidas)".

---

### Task 4: Motor de ícones (Lucide)

**Files:**
- Create: `build/gerar_icones.py`, `build/icones.json`, `icones.js` (gerado; não editar à mão)
- Modify: `index.html` (`<script src="icones.js">` antes dos `app-*.js`), `sw.js` (lista `BASE`), `build/testes_mudou.py`
- Test: `build/t_icones.py` (novo; regra `(r'^(icones\.js|build/(gerar_icones\.py|icones\.json))$', ['t_icones.py'])`)

**Interfaces:**
- Produces: `window.Icone(nome: string, classe?: string) -> string`. Devolve `<svg class="ic {classe}" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">…</svg>`; com nome desconhecido, devolve `''` e faz `console.warn('ícone desconhecido: '+nome)`.
- Produces: `window.Icone.nomes` (lista de nomes disponíveis).
- `build/icones.json`: `{"nome-no-app": "nome-no-lucide"}`. Primeira lista: `menu, casa→house, ok→circle-check, dica→lightbulb, cartoes→layers, grafico→chart-column, caderno→notebook-pen, livro→book-open, mudo→volume-x, som→volume-2, fogo→flame, lab→flask-conical, imprimir→printer, certo→check, errado→x, brilho→sparkles, alvo→target`.

- [ ] **Step 1: Escrever `build/t_icones.py`**

```python
nomes=json.load(open(RAIZ+'build/icones.json'))
for n in nomes:
    s=pg.evaluate(f"Icone('{n}')"); assert s.startswith('<svg') and 'currentColor' in s, n
assert pg.evaluate("Icone('nao-existe')")=='' and any('ícone desconhecido' in m for m in avisos)
assert 'ISC' in open(RAIZ+'icones.js').read()[:400]
assert len(open(RAIZ+'icones.js').read().splitlines())<=300
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `cd build && python3 t_icones.py`
Expected: FAIL (`Icone` não definido).

- [ ] **Step 3: Escrever `build/gerar_icones.py` e gerar `icones.js`**

Baixar `lucide-static` com `npm pack` numa pasta temporária. Para cada par de `icones.json`, ler `icons/<lucide>.svg` e guardar só o miolo (os filhos do `<svg>`) num objeto `{nome: miolo}`. Escrever `icones.js` com o cabeçalho da licença ISC, uma linha por ícone e a função `Icone`. Ao terminar, imprimir só `icones.js: N ícones`.

- [ ] **Step 4: Registrar e rodar**

Run: `bash build/tudo.sh >/dev/null && cd build && python3 t_icones.py`
Expected: PASS.

- [ ] **Step 5: Commit** — "Visual: motor de ícones Lucide (icones.js)".

---

### Task 5: Ícones no lugar dos emojis da interface

**Files:**
- Modify: `index.html` (13 emojis), `app-escolha.js` (☰ ✓ ✕ ✨ 🔥; o ranking 🥇🥈🥉 fica), `app-retorno.js` (🎯), `app-meta.js` (✓ 🎯), `app-revisao.js` (✓ ✗), `script.js` (🔥, troca pontual), `estilo-tokens.css` (regra `.ic`)
- Test: `build/t_icones.py` (ampliar)

**Interfaces:**
- Consumes: `Icone(nome)` da Task 4.
- Troca (emoji → nome): ☰ menu · 🏠 casa · ✅ ok · 💡 dica · 📇 cartoes · 📊 grafico · 📕 caderno · 📚 livro (só fora do resultado) · 🔇 mudo (e 🔊 som, se houver) · 🔥 fogo · 🔬 lab · 🖨 imprimir · ✓ certo · ✕/✗ errado · ✨ brilho · 🎯 alvo.

- [ ] **Step 1: Ampliar `build/t_icones.py`**

```python
PERMITIDOS={'app-resultado.js':set('🏆🥇🥈🥉📚'),'app-escolha.js':set('🥇🥈🥉')}
for f in ['index.html','script.js']+glob.glob(RAIZ+'app-*.js'):
    achados=set(re.findall('[\U0001F300-\U0001FAFF\u2600-\u27BF]',open(f).read()))-PERMITIDOS.get(os.path.basename(f),set())
    assert not achados, (f,achados)
pg.goto(URL); assert pg.query_selector('svg.ic') is not None and erros==[]
```
Depois de uma rodada completa (ajudante de `t_flow.py`), conferir que a tela de resultado e o retorno mostram `svg.ic` sem `pageerror`.

- [ ] **Step 2: Rodar e ver falhar**

Run: `cd build && python3 t_icones.py`
Expected: FAIL listando os emojis restantes.

- [ ] **Step 3: Trocar os emojis**

No HTML estático, pôr um `<span data-ic="nome"></span>`, que um trecho de `icones.js` preenche ao carregar (`document.querySelectorAll('[data-ic]')`). Nos `app-*.js` e no `script.js`, trocar o emoji por `Icone('nome')` na string que monta o HTML. Em `estilo-tokens.css`: `.ic{width:1.15em;height:1.15em;vertical-align:-.18em;flex:none}`. Antes de editar `script.js`, ler só o trecho do 🔥.

- [ ] **Step 4: Rodar e ver passar**

Run: `bash build/tudo.sh >/dev/null && cd build && python3 testes.py --mudou | grep -E "PASS|FAIL|Erro"`
Expected: só PASS.

- [ ] **Step 5: Commit** — "Visual: ícones desenhados no lugar dos emojis da interface".

---

### Task 6: Fecho da fase e versão de teste do dono

**Files:**
- Modify: `CLAUDE.md` (motores novos: `gerar_icones.py`, `baixar_fontes.sh`, `build/selos/gerar_centros.py`; folhas `estilo-fontes.css` e `estilo-tokens.css` no fim da ordem), `GEMINI.md` (gerado), `NOTAS.md` (Fase 1 feita; próxima: plano da Fase 2)

- [ ] **Step 1: Rodar todos os testes**

Run: `cd build && python3 testes.py 2>&1 | tail -15`
Expected: nenhum FAIL. Se algum falhar, corrigir antes de seguir e anotar a causa.

- [ ] **Step 2: Atualizar `CLAUDE.md` e gerar o `GEMINI.md`**

Run: `python3 build/gerar_gemini.py`
Expected: "gravado: GEMINI.md".

- [ ] **Step 3: Publicar a versão de teste**

Publicar `build/saida/quiz-arquivo-unico.html` como página privada do dono, título "Quiz de Física: versão de teste", com `publish_files`. Nas fases seguintes, republicar na mesma página. Conferir com o artifact-emulator que abre sem erro.

- [ ] **Step 4: Commit e push** — "Visual: fase 1 concluída (base)". Depois, `git push -q -u origin claude/project-migration-code-review-u0258e`.
