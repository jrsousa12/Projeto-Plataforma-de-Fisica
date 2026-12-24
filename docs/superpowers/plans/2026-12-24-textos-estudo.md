# Textos para estudar — Plano de construção

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** cada leitura do bloco "Textos para ler" ganha marca "lido", botão "Terminei de ler" e "Praticar este tema" (5 questões das áreas da leitura); a biblioteca vazia sai.

**Architecture:** `leitura-areas.js` (dados: áreas por leitura) + `app-leitura.js` (enfeita o `#ler` que o `script.js` já preenche) + gancho `praticar(areas)` no `script.js`. Desempenho lê a mesma chave de "lidos".

**Tech Stack:** JS puro (IIFE, `window.*`), Vitest + jsdom, Playwright Python.

**Spec:** `docs/superpowers/specs/2026-12-24-textos-estudo-design.md`

## Global Constraints
- Arquivos ≤ 300 linhas (`script.js` é exceção tolerada: só acrescentar poucas linhas).
- Sem emoji na interface: `Icone('nome')` / `data-ic`; ícones novos só via `build/icones.json` + `build/gerar_icones.py`.
- Arquivo `.js` novo: `index.html` (`<script>`), `sw.js` (lista BASE), descrição em `build/gerar_readme.py` (REGRAS), mapa `build/testes_mudou.py`.
- Nunca ler bancos `perguntas-*.js`.
- Chave guardada: `<prefixo do quiz>lidos` = JSON de números das leituras lidas (1, 2, ...).
- Textos: "Terminei de ler", "Lida" (marca), "Praticar este tema", "N de M lidas", "Textos lidos: N de M".

## Review Focus
- Assunto sem `leitura` (6 de 7 hoje): nada aparece, nada quebra, Desempenho não mostra a linha.
- Leitura sem áreas em `LEITURA_AREAS` (assunto importado e esquecido): botão "Praticar" não aparece; "Terminei de ler" funciona.
- Praticar com áreas cujo total de questões < 5: rodada com as que houver; a seleção de áreas do aluno ("Ajustar rodada") fica igual depois.
- Trocar de assunto: contagem e marcas vêm do prefixo do assunto novo (sem misturar).
- `localStorage` com valor estragado em `lidos`: tratar como lista vazia.

---

### Task 1: `leitura-areas.js` + `app-leitura.js`

**Files:**
- Create: `leitura-areas.js`, `app-leitura.js`, `tests/unit/app-leitura.test.ts`
- Modify: `estilo-inicio.css` (rodapé `.lrod`, marca `.llida`, contagem `.lcont`)

**Interfaces:**
- Produces: `window.LEITURA_AREAS = { onda: [["on"],["on"],["vs"],["qs","db"],["ec","fn","dp"],["db"]] }`
- Produces: `window.Leitura = { montar(box: HTMLElement, quizId: string, prefixo: string, praticar: (areas: string[]) => void): void, lidas(prefixo: string): number[] }`
  - `montar` acha `box > details.rs` (na ordem = leitura 1..M), põe no fim de cada uma `<div class="lrod">` com `button.lfim` ("Terminei de ler") e, se houver áreas, `button.lpra` ("Praticar este tema", chama `praticar(areas)`); põe `span.llida` ("Lida") no `summary` das lidas; põe/atualiza `span.lcont` ("N de M lidas") no `summary` do `box`. Clicar `.lfim` grava, marca e fecha a leitura.

- [ ] **Step 1: teste que falha** (`tests/unit/app-leitura.test.ts`): monta `#ler` com `<summary>Textos para ler</summary>` + 3 `details.rs`, `LEITURA_AREAS.x=[["a"],[],["b","c"]]`:
  - `.lfim` existe nas 3; `.lpra` só nas leituras 1 e 3;
  - clicar `.lfim` da 3 → `localStorage['x:lidos']==='[3]'`, `.llida` no summary dela, `.lcont` = "1 de 3 lidas", `details.open===false`;
  - clicar `.lpra` da 3 → `praticar` recebeu `["b","c"]`;
  - `localStorage['x:lidos']='lixo'` → `Leitura.lidas('x:')` é `[]`;
  - `montar` duas vezes não duplica rodapés.
- [ ] **Step 2:** `npx vitest run tests/unit/app-leitura.test.ts` → FAIL (Leitura indefinido).
- [ ] **Step 3:** escrever os dois arquivos + CSS (ícones `check` e `alvo` já existem? conferir `build/icones.json`; se faltar, acrescentar e rodar `gerar_icones.py`).
- [ ] **Step 4:** teste → PASS.
- [ ] **Step 5:** commit.

### Task 2: ligar no app (`script.js`, Desempenho, tirar a biblioteca)

**Files:**
- Modify: `script.js` (linha do `$("ler")` ~717; gancho praticar), `index.html` (scripts novos depois de `leitura`… antes de `script.js`; tirar `#textopen`, seção `#textos`, `app-textos.js`), `quizzes.js` não muda, `sw.js`, `app-desempenho.js`, `build/gerar_readme.py`, `build/testes_mudou.py`
- Delete: `app-textos.js` e seu teste em `tests/` (se houver), código `openTextos`/`VMAP textos` do `script.js` e `app-telas.js`
- Test: `build/t_leitura.py`; ajustar `build/t_lab.py` (usa `#textopen`)

**Interfaces:**
- Consumes: `Leitura.montar`, `Leitura.lidas` (Task 1)
- Produces: em `script.js`, função interna `praticar(areas)`: guarda `sel`, põe `sel = areas filtradas pelas existentes em TN`, `mode="quiz"`, `start(pickSet(5), true)`, devolve `sel` ao valor antigo logo após o sorteio.

- [ ] **Step 1: teste de navegador que falha** (`build/t_leitura.py`, modelo `t_instalar.py`): `index.html?q=onda` →
  - `#ler details.rs` = 6 e cada um tem `.lfim`; `#textopen` não existe;
  - abrir leitura 3, clicar `.lfim` → `.lcont` contém "1 de 6"; recarregar → continua;
  - clicar `.lpra` da 3 → `#quiz` visível e todas as questões da rodada têm área `vs` (via `__qz('order.map(k=>Q[k].t)')`), no máximo 5;
  - voltar; chips de `#chips` todos `.on` (seleção intacta);
  - aba Desempenho contém "Textos lidos: 1 de 6";
  - `index.html?q=termo`: `#ler` escondido, Desempenho sem "Textos lidos".
- [ ] **Step 2:** `bash build/tudo.sh && cd build && python3 testes.py t_leitura.py` → FAIL.
- [ ] **Step 3:** fazer as mudanças listadas em Files; Desempenho: linha `<p class="dlidos">Textos lidos: N de M</p>` quando `Abas.quiz` aberto e `QUIZZES[id].leitura` existe (M = nº de `details class='rs'` na string).
- [ ] **Step 4:** `npm test`; `bash build/tudo.sh`; `python3 testes.py t_leitura.py t_lab.py t_desempenho.py t_abas.py t_icones.py --mudou` → tudo OK; matar servidores (`pkill -f "mockfb.py 8124"; pkill -f "http.server 8123"`).
- [ ] **Step 5:** commit.

### Task 3: motor de importação e documentação

**Files:**
- Modify: `build/importar_estudo.py` (no fim imprime: "Acrescente as áreas de cada leitura em leitura-areas.js"), `docs/gemini/pedidos-textos-estudo.md` (uma linha avisando que o app mostra "Praticar este tema"), `CLAUDE.md` seção 8 (troca o item **Textos** por `app-leitura.js` + `leitura-areas.js`), `NOTAS.md`, `GEMINI.md` via `build/gerar_gemini.py`

- [ ] **Step 1:** editar; `python3 build/gerar_gemini.py`; `python3 build/gerar_readme.py --verificar` → 0.
- [ ] **Step 2:** `cd build && python3 testes.py` (todos, no fim) → "Todos os testes passaram"; matar servidores.
- [ ] **Step 3:** commit, push para `claude/project-migration-code-review-u0258e`, atualizar a página de teste do dono.
