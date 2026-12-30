# Véspera da prova — plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** cartão na tela do assunto onde o aluno marca a data e os temas da prova; faltando 3 dias ou menos, vira o roteiro ficha-resumo → treino dos erros → simulado curto.

**Architecture:** módulo novo `app-vespera.js` no molde de `app-reforco.js`: contas puras expostas (`Vespera.faltam/fase/treino/simulado`) + cartão `#vespera` montado pelo `script.js` (`Vespera.montar`) e avisado no fim de cada rodada (`Vespera.terminou(order)`). Ficha-resumo usa o painel `Licao.ui` + `Formulas.html`. Simulado curto = modo `simulado` existente com lista própria; o relógio passa a dar 2 min por questão.

**Tech Stack:** JS puro (ES5, IIFE, `window.Vespera`), CSS, teste Python + Playwright (`build/navegador.py`).

**Spec:** `docs/superpowers/specs/2026-12-30-vespera-prova-design.md`

## Global Constraints
- Textos da interface em PT-BR simples; sem emoji (ícones por `Icone('nome')`).
- Arquivo de código ≤ 200 linhas (máx. 300). `script.js` (exceção tolerada): só 2 linhas novas.
- Guardado só no aparelho, por assunto: `localStorage[<prefixo> + "prova"] = {data: "AAAA-MM-DD", temas: [áreas], feitos: {ficha, treino, simulado}}` (booleans).
- Véspera = faltam 0 a 3 dias (o próprio dia conta). Depois da data, a prova marcada some (chave apagada).
- Treino: até 10 questões. Simulado curto: 10 questões, 2 min por questão (20 min).
- Não editar `sw.js` além da lista de arquivos; a versão sai de `build/versao.py`.

## Review Focus
- Data no passado ao marcar → recusar com aviso "Escolha uma data de hoje em diante", nada gravado.
- Nenhum tema marcado → recusar com aviso "Marque pelo menos um tema", nada gravado.
- Aluno sem nenhuma resposta nos temas da prova → treino completa com questões nunca vistas (não fica vazio).
- Temas da prova com menos de 10 questões no total → simulado e treino saem menores, sem repetir questão.
- Trocar a data → `feitos` zera (é outra prova).

---

### Task 1: Contas puras (`app-vespera.js`, parte 1)

**Files:**
- Create: `app-vespera.js`
- Create: `build/t_vespera.py`
- Modify: `build/testes_mudou.py` (linha da regra das lições, ~42: incluir `app-vespera\.js` no padrão e `t_vespera.py` na lista)

**Interfaces:**
- Produces (em `window.Vespera`):
  - `faltam(hoje: "AAAA-MM-DD", data: "AAAA-MM-DD") -> int` (dias de `hoje` até `data`; negativo se passou).
  - `fase(prova: obj|null, hoje: str) -> "marcar" | "longe" | "vespera"`: `null`/sem data/`faltam<0` → `"marcar"`; `faltam>3` → `"longe"`; senão `"vespera"`.
  - `treino(o) -> [índices do banco]`, `o = {banco, perfil, temas, fila, hoje, dominio(área)->{resp,p}, rand?}`.
    Ordem: (1) vencidas na revisão espaçada (`fila[id][1] <= hoje`), (2) erradas (`perfil[id][1] < perfil[id][0]`), (3) nunca vistas dos temas de menor `p` (`p == null` conta como 0), (4) demais dos mesmos temas. Só questões com `q.t` em `temas`; sem repetir; corta em 10.
  - `simulado(o) -> [índices]`, `o = {banco, temas, rand?}`: alvo de nível `[1,1,1,2,2,2,2,3,3,3]`, em cada posição a questão dos temas com nível mais próximo (`nivelQ` igual ao do reforço: `n` 1 ou 3, senão 2), empate pelo `rand`; sem repetir; para quando acabam as questões.

- [ ] **Step 1: Teste que falha** — `build/t_vespera.py` no molde de `t_reforco.py` (abre `index.html?q=edin`, chama as funções por `pg.evaluate`, `BANCO` próprio de 2 temas):
  - `faltam("2026-12-30","2027-01-02") == 3`; `faltam("2026-12-30","2026-12-29") == -1`.
  - `fase(None,h)=="marcar"`; data hoje → `"vespera"`; +3 → `"vespera"`; +4 → `"longe"`; −1 → `"marcar"`.
  - treino: questão vencida na fila vem antes de uma errada; errada antes de nunca vista; tema fora da prova nunca entra; perfil vazio → lista não vazia (nunca vistas); `len <= 10`; sem repetidos.
  - simulado: com tema de 10 questões (5 n=1, 3 n=2, 2 n=3) → níveis em ordem não decrescente, 10 sem repetir; tema com 4 questões → 4.
- [ ] **Step 2:** `cd build && python3 t_vespera.py` → FALHA (`Vespera` indefinido).
- [ ] **Step 3:** criar `app-vespera.js` com as 4 funções; incluir `<script src="app-vespera.js"></script>` em `index.html` logo após `app-reforco.js`; `"app-vespera.js",` em `sw.js` após `"app-reforco.js",`.
- [ ] **Step 4:** `python3 t_vespera.py` → sem `FALHOU`; `node --check app-vespera.js`.
- [ ] **Step 5:** commit "Véspera da prova: contas do treino e do simulado curto".

### Task 2: Cartão, passos e ligações

**Files:**
- Modify: `app-vespera.js` (tela), `index.html` (`<div class="missao" id="vespera" hidden></div>` logo após `#reforco`), `script.js` (2 linhas), `app-relogio.js` (limite do simulado), `estilo-inicio.css` (poucas regras `.vsp-*`), `build/t_vespera.py`

**Interfaces:**
- Consumes: Task 1; `Licao.ui` (`painel/mostrar/focar/fechar/esc/ic/txt`), `Licao.focoAoFechar`, `Formulas.html(quizId, área)`, `window.LICOES`, `Perfil.ler()`, `Espacada.ler()/hoje()`, `Tema.dominio(quizId, área)`.
- Produces: `Vespera.montar(el, quizId, prefixo, iniciar(lista, modo), areas)`, `Vespera.terminou(order)`, `Vespera.redesenhar()`.
  - `script.js` após a linha do `Reforco.montar` (~755): `if (window.Vespera && window.Tema) Vespera.montar($("vespera"), id, QZ.prefix, function (l, m) { mode = m || "estudo"; start(l, false); }, QZ.areas);`
  - `script.js` após `Reforco.terminou(order)` (~382): `if (window.Vespera) Vespera.terminou(order);`
  - `app-relogio.js` linha 23: `var r = 120 * (c.total ? c.total() : 20) - sc2;` e em `script.js` no objeto do `AppRelogio` (~45) a propriedade `total: function () { return order.length; },` (conta como a 2ª linha nova junto com as de cima; se passar de 3, tudo bem, avisar no resumo). Simulado normal de 20 continua com 40 min.

Comportamento do cartão (`id` dos botões fixos, usados no teste):
- **marcar**: título "Prova chegando?", texto "Marque a data e os temas que caem", botão `#vspmarcar` "Marcar prova" → abre no próprio cartão um formulário: `<input type="date" id="vspdata">`, uma caixa por tema (`.vsp-tema input`, todas marcadas), `#vspsalvar` "Salvar", `#vspcancelar`. Erros do Review Focus em `#vspaviso`.
- **longe**: "Prova em DD/MM — faltam N dias" + "Os passos da véspera aparecem 3 dias antes" + `#vspalterar` "Alterar" (reabre o formulário preenchido; inclui `#vspapagar` "Apagar prova").
- **vespera**: "Véspera da prova: faltam N dias" ("A prova é hoje!" se 0, "falta 1 dia" se 1) + 3 botões `#vspficha` "1. Ficha-resumo", `#vsptreino` "2. Treinar os erros", `#vspsimu` "3. Simulado curto", cada um com ícone `certo` quando feito; quando os 3 feitos, linha "Tudo pronto. Boa prova!". `#vspalterar` também aqui.
- Ficha: painel `Licao.ui` com, para cada tema da prova, título do tema + resumo da lição (se houver) + `Formulas.html` (se houver); tema sem nenhum dos dois só mostra o título com "Sem resumo neste tema". Abrir marca `feitos.ficha`.
- Treino: `iniciar(treino(...), "estudo")`; simulado: `iniciar(simulado(...), "simulado")`. Guardar a lista em andamento + qual passo; `terminou(order)` com a mesma lista marca o passo e repinta.
- Lista vazia (tema sem questões) → botão desabilitado.

- [ ] **Step 1: Testes que falham** (acrescentar em `t_vespera.py`, limpando `<prefixo>prova` antes):
  - cartão `#vespera` visível com "Prova chegando?".
  - salvar sem tema → `#vspaviso` com "pelo menos um tema", nada em localStorage; data ontem → "de hoje em diante", nada gravado.
  - data +10 → texto com "faltam 10 dias"; sem `#vspficha`.
  - data +2 → `#vspficha`, `#vsptreino`, `#vspsimu` visíveis; clicar `#vspficha` abre `#licao` com o nome de um tema da prova e grava `feitos.ficha`.
  - `Vespera.montar` com `iniciar` falso (`window.__L`, `window.__M`) como no `t_reforco.py`: `#vsptreino` → `__M=="estudo"`, `len(__L)<=10`; `Vespera.terminou(__L)` → `feitos.treino`; `#vspsimu` → `__M=="simulado"`; `terminou` com outra lista não marca.
  - trocar a data no formulário → `feitos` volta a `{}`/falsos.
  - data ontem gravada direto em localStorage → cartão volta a "Prova chegando?" e a chave some.
  - relógio: `index.html?q=edin`, rodada simulado de 10 (`Vespera` real) mostra `#tm` começando em `20:00` (ou `19:5x`).
  - sem `pageerror`; em 360 px o cartão não transborda (`scrollWidth <= clientWidth`).
- [ ] **Step 2:** rodar → FALHA.
- [ ] **Step 3:** implementar o descrito acima (`app-vespera.js` ≤ 200 linhas; se passar, separar a tela em `app-vespera-tela.js`).
- [ ] **Step 4:** `python3 t_vespera.py` → sem `FALHOU`; `python3 testes.py --mudou` → passa (inclui `t_reforco.py`, `t_missao.py`, `t_relogio`/`t_sessao` se mapeados); `npm test` → passa.
- [ ] **Step 5:** commit "Véspera da prova: cartão com data, ficha, treino e simulado curto".

### Task 3: Registro e verificação final

**Files:**
- Modify: `CLAUDE.md` (item 7 da lista: "item 8 (véspera da prova) feito (30/12/2026)"; seção 8: linha "Véspera da prova: `app-vespera.js` …; teste `t_vespera.py`"), `NOTAS.md` (Pendências: o que foi feito + "falta o dono testar no celular"; data da prova pelo professor quando a nuvem for ligada)
- Gerados: `GEMINI.md` (`python3 build/gerar_gemini.py`), `sw.js` versão e README (`bash build/tudo.sh`)

- [ ] **Step 1:** editar `CLAUDE.md` e `NOTAS.md`; rodar `python3 build/gerar_gemini.py`.
- [ ] **Step 2:** `bash build/tudo.sh 2>&1 | tail -5` → sem erro; `node validar-banco.js` → ok; `for f in *.js; do node --check "$f"; done`.
- [ ] **Step 3:** commit "Véspera da prova: registro e versão"; `git push -u origin claude/project-migration-code-review-u0258e`.
