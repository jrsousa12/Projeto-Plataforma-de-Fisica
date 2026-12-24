# Visual premium, Fase 2 (navegação): plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** barra fixa com 4 abas (Início, Revisar, Desempenho, Perfil) que funciona na tela de escolha e dentro de um assunto; sai o "Menu"; transições entre telas.

**Architecture:** um controlador de abas de nível de página (`app-abas.js`, carregado antes do `script.js`) mostra as 3 telas globais (`#revisar`, `#desemp`, `#perfil`), que leem só o `localStorage` (valem sem assunto aberto). Quando um assunto está aberto, o `script.js` entrega ganchos em `Abas.quiz` (caderno, cartões, treinar erros, desempenho por área) e o `app-telas.js` passa a conhecer os 3 endereços novos. Cada tela global tem seu módulo pequeno.

**Tech Stack:** HTML/CSS/JS puro; testes Python + Playwright (`build/run2.sh`).

**Spec:** `docs/superpowers/specs/2026-12-24-visual-premium-design.md` (blocos 2, 4 "Aba Desempenho", 5 "Perfil" e "Revisar", 6).

## Global Constraints
- Arquivos até 300 linhas (ideal 200); `script.js` só ganchos mínimos (não dividir).
- Chaves guardadas não mudam: `<prefixo>book`, `<prefixo>hist`, `<prefixo>rank`, `eletriz:meta`, `eletriz:nick` (via `SH`), `eletriz:theme`, `eletriz:big`, perfil (`Perfil.ler()`).
- Ids que os testes e o `script.js` usam continuam existindo: `#nick`, `#snd`, `#fz`, `#th`, `#fonte`, `#bopen`, `#fopen`, `#hopen`, `#sopen`, `#hist`, `#book`, `#cards`.
- Novos `.js`: `index.html` (antes do `script.js`), `build/bundle.py` (`APP`), `sw.js` (`BASE`), `build/gerar_readme.py` (REGRAS). Ícones novos: `build/icones.json` + `python3 build/gerar_icones.py`.
- Visual: só tokens (`var(--assunto)`, `--pri`, `--card`…); CSS novo em `estilo-abas.css`, logo antes de `estilo-fontes.css`.
- Toques ≥ 44 px; contraste 4,5:1; `prefers-reduced-motion` desliga as transições; durações 0,2 a 0,4 s.
- Textos em PT-BR, tom do bloco 8, sem emoji.

## Review Focus
- **Aluno com dados antigos** (caderno, histórico, meta e apelido gravados antes): aparecem nas abas novas, sem perder nada. Teste na Task 2 e 3 (dados gravados antes de abrir).
- **Aba aberta sem assunto escolhido** (tela de escolha): Revisar, Desempenho e Perfil abrem e não dão erro; ações que precisam de um assunto levam ao assunto. Testes nas Tasks 1–3.
- **Botão voltar do celular** com as abas: volta para a aba/tela anterior, e durante a rodada continua perguntando "Sair do quiz?". Teste na Task 1.
- **Arquivo único / prévia sem endereço (claude.ai)**: as abas funcionam sem `location.hash`. Teste na Task 1 (arquivo único em iframe com sandbox, como o `t_flow.py`).
- **Reduzir movimento**: nenhuma animação de troca de tela. Teste na Task 4.

---

### Task 1: Barra de 4 abas e aba Perfil (sai o Menu)

**Files:**
- Create: `app-abas.js`, `app-perfil-aba.js`, `estilo-abas.css`, `build/t_abas.py`
- Modify: `index.html`, `app-escolha.js`, `app-nav.js`, `app-telas.js`, `app-perfil.js`, `app-relatorio.js`, `script.js` (ganchos), `build/bundle.py`, `build/testes_mudou.py`, `build/icones.json`, testes que usavam `#mnu` (`t_ui.py`, `t_menu3.py`, e os que a busca apontar)

**Interfaces:**
- Produces: `window.Abas = { mostrar(aba: 'inicio'|'revisar'|'desempenho'|'perfil'), atual(): string, quiz: null|{id, nome, cor, renderBook(), abrirCartoes(), treinarErros(), abrirHist(), goHome()}, aoMostrar(aba, fn) }`. Cada tela global registra seu desenho com `Abas.aoMostrar('revisar', fn)`.
- `#bnav` com 4 botões `button[data-aba]` (ícones `casa`, `revisar` → lucide `rotate-ccw`, `grafico`, `perfil` → `user-round`); badge de erros (`#bdg`) no Revisar, somando os cadernos de todos os assuntos.
- `#perfil` (nova seção): topo (apelido + resumo: sequência de dias); Conquistas (vazio por enquanto: "Seus selos aparecem aqui quando você fechar uma rodada sem erros."); Preferências (meta `button[data-g]`, `#snd`, `#fz`, `#th`); Conta e nuvem (o que hoje é `contaHtml` + os botões `#nent/#nsinc/#nsair`, agora em `app-perfil-aba.js`, usando `window.Nuvem`); Fontes consultadas (`#fonte`). `#nick` mora aqui.
- `app-telas.js`: `VW` ganha `revisar`, `desempenho`, `perfil`; `navTo` chama `Abas.mostrar`.

- [ ] **Step 1: Write the failing test** `build/t_abas.py`: na tela de escolha (http e arquivo único em iframe sandbox), `#bnav button[data-aba]` são 4 e visíveis; `#mnu` não existe; tocar Perfil mostra `#perfil` com `#nick`, `#snd`, `#fz`, `#th`, `#fonte` e `[data-g]`; digitar apelido e voltar ao assunto: `SH nick` gravado e usado na rodada; tocar `#th` troca o tema; com `?q=termo`: Perfil abre e Início volta para `#home`; durante a rodada a barra some; com `#perfil` aberto, `history.back()` volta à tela anterior; durante a rodada, voltar mostra `#exitq`; sem erros no console.
- [ ] **Step 2: Run** `cd build && ./run2.sh t_abas.py` — Expected: FAIL (só 5 botões antigos / `#perfil` não existe).
- [ ] **Step 3: Implement** a barra, `app-abas.js`, a seção `#perfil` e `app-perfil-aba.js`; tirar `#mnu/#mnup` e mover os botões; `script.js` preenche `Abas.quiz` no boot; ajustar testes que clicavam no Menu (Ruling no ledger).
- [ ] **Step 4: Run** `./run2.sh t_abas.py` e `python3 testes.py --mudou` — Expected: PASS.
- [ ] **Step 5: Commit** `Visual: barra com 4 abas e aba Perfil`.

### Task 2: Aba Revisar

**Files:**
- Create: `app-revisar.js`, `build/t_revisar.py`
- Modify: `index.html` (seção `#revisar`), `estilo-abas.css`, `build/testes_mudou.py`

**Interfaces:**
- Consumes: `Abas.aoMostrar`, `Abas.quiz`.
- Produces: `#revisar` com filtro de assunto (`button[data-rq]`: "Todos" + os 7, marcado no assunto aberto); em "Todos": uma linha por assunto com erros guardados (contagem; tocar escolhe o assunto); com um assunto: cartão Caderno de erros (contagem, botão "Refazer meus erros" → `Abas.quiz.treinarErros()`, "Abrir caderno" → caderno de hoje com levar por código), cartão Cartões de revisão (abre `abrirCartoes`), lista "Erros recentes" (até 5, abre o caderno). Assunto não aberto: tocar uma ação abre o assunto (`?q=id#revisar`; na prévia sem endereço, `go(id)` e depois `Abas.mostrar('revisar')`).
- Contagem de erros: chaves `<prefixo>book` de cada quiz (`QuizLista.lista[i].prefixo`), lidas do `localStorage` (formato `{id: {w, r}}`).

- [ ] **Step 1: Write the failing test** `t_revisar.py`: grava `book` com 3 erros em termo e 1 em mec antes de abrir; na escolha, Revisar mostra "Todos" com termo 3 e mec 1 e badge 4; com `?q=termo#revisar` o filtro vem marcado em termo, "Refazer meus erros" começa uma rodada com 3 perguntas; "Abrir caderno" mostra `#book`; sem erros guardados, aparece a frase de tela vazia; sem erros no console.
- [ ] **Step 2: Run** `./run2.sh t_revisar.py` — Expected: FAIL.
- [ ] **Step 3: Implement** `app-revisar.js`.
- [ ] **Step 4: Run** `./run2.sh t_revisar.py` e `testes.py --mudou` — Expected: PASS.
- [ ] **Step 5: Commit** `Visual: aba Revisar`.

### Task 3: Aba Desempenho

**Files:**
- Create: `app-desempenho.js`, `build/t_desempenho.py`
- Modify: `index.html` (seção `#desemp`), `estilo-abas.css`, `app-historico.js` (tira "Todos os quizzes" e os gráficos "Rodadas por quiz" e "Questões por dia"; vira o detalhe por área do assunto), `build/testes_mudou.py`

**Interfaces:**
- Consumes: `Abas.aoMostrar`, `Abas.quiz.abrirHist()`.
- Produces: `#desemp` na ordem aprovada: quadro escuro "Esta semana" (7 anéis, um por dia: questões do dia ÷ meta, a partir de `<prefixo>hist` de todos os quizzes, campo `n`, e acertos somados de `a[k][0]`; números: questões da semana, % de acerto, sequência de `eletriz:meta.met`); acerto por assunto em barras na cor de cada assunto (de `Perfil.ler()` pela letra do quiz, como `landingStats`; tocar abre o detalhe por área do assunto, `?q=id#desempenho-area` ou `Abas.quiz.abrirHist()`); "Últimas rodadas" (as 5 mais recentes de todos os quizzes, com assunto, data e nota). O detalhe por área (`#hist`) guarda evolução, "O que melhorar"/Treino adaptativo e ranking.

- [ ] **Step 1: Write the failing test** `t_desempenho.py`: grava `hist` com 2 rodadas hoje em termo (n 10, acertos 7 e 9) e 1 ontem em mec; abre a escolha → Desempenho: anel de hoje existe e mostra 20 questões, barras de termo e mec na cor `--c-termo`/`--c-mec`, "Últimas rodadas" lista 3; tocar a barra de termo leva ao detalhe com o nome das áreas; sem histórico, frase de tela vazia; sem erros no console. `t_hist.py` e `t_perfil.py` continuam passando.
- [ ] **Step 2: Run** `./run2.sh t_desempenho.py` — Expected: FAIL.
- [ ] **Step 3: Implement** `app-desempenho.js` e a limpeza de `app-historico.js`.
- [ ] **Step 4: Run** `./run2.sh t_desempenho.py`, `t_hist.py`, `t_perfil.py` — Expected: PASS.
- [ ] **Step 5: Commit** `Visual: aba Desempenho`.

### Task 4: Transições

**Files:**
- Modify: `app-abas.js`, `app-telas.js`, `estilo-abas.css`, `build/t_abas.py`

**Interfaces:**
- Consumes: `Abas.mostrar`, `navTo` do `app-telas.js`.
- Produces: classe na seção que entra: `.tr-fundo` (desliza da direita, ao ir mais fundo: escolha → assunto → pergunta), `.tr-volta` (desliza da esquerda, ao voltar), `.tr-aba` (esmaece, ao trocar de aba); 0,28 s; tudo zerado em `@media (prefers-reduced-motion: reduce)`.

- [ ] **Step 1: Write the failing test** (ampliar `t_abas.py`): trocar de aba põe `.tr-aba` na seção que entra; abrir o assunto põe `.tr-fundo`; voltar põe `.tr-volta`; com `reduced_motion='reduce'` a duração calculada da animação é `0s`.
- [ ] **Step 2: Run** `./run2.sh t_abas.py` — Expected: FAIL.
- [ ] **Step 3: Implement** as classes e o CSS.
- [ ] **Step 4: Run** `./run2.sh t_abas.py` — Expected: PASS.
- [ ] **Step 5: Commit** `Visual: transições entre telas`.

### Task 5: Fechamento da fase
- [ ] `bash build/tudo.sh`; `cd build && python3 testes.py` (todos) — Expected: "Todos os testes passaram."
- [ ] Conferência visual: celular 400×820 claro e escuro, tablet 820×1180, computador 1366×768 (escolha, assunto, Revisar, Desempenho, Perfil).
- [ ] `CLAUDE.md` (módulos novos), `python3 build/gerar_gemini.py`, `NOTAS.md`.
- [ ] Atualizar a versão de teste (artefato `9a6d0e7f-9f42-48ab-84cb-b9811108f400`) com o arquivo único; push do ramo.
