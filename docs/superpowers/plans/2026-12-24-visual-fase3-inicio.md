# Visual premium, Fase 3 (início e assunto): plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** tela inicial com quadro escuro de 3 anéis, cartão "Continuar de onde parou" ou "Sugestão do dia", cartões de assunto com ícones desenhados; tela do assunto reorganizada (topo na cor do assunto, "Como você quer jogar?", "Ajustar rodada", "Para estudar").

**Architecture:** módulos pequenos de nível de página: `app-aneis.js` (quadro), `app-sugestao.js` (cartão abaixo dos anéis), `app-assunto.js` (topo do assunto); visual em `estilo-inicio.css`. O `app-meta.js` passa a contar também os acertos do dia (campo novo `ok`, sem mudar a chave). O `script.js` só repassa se a resposta foi certa para o `Meta.inc`.

**Tech Stack:** HTML/CSS/JS puro; Python + Playwright.

**Spec:** `docs/superpowers/specs/2026-12-24-visual-premium-design.md` (bloco 2; bloco 1 "Ícones"; "Decisões do Claude na revisão final").

## Global Constraints
- As mesmas da Fase 2 (300 linhas, chaves guardadas, ids usados pelos módulos, registro de `.js`/`.css` novos, só tokens, 44 px, 4,5:1, reduzir movimento, PT-BR no tom do bloco 8, sem emoji na interface).
- Cores dos anéis: roxo `--roxo` (meta), dourado `--ouro` (acertos), verde-menta `--menta` (sequência).
- "Sugestão do dia", nesta ordem: erros pendentes no assunto com mais erros → assunto ainda não começado → "falta pouco para a meta de hoje".
- Ícones dos assuntos (Lucide): eletro `zap`, fluidos `droplet`, termo `thermometer`, onda `audio-waveform`, optica `eye`, mec `rocket`, edin `plug-zap`.

## Review Focus
- **Rodada interrompida em outro assunto:** "Continuar de onde parou" leva a ela, e ela retoma de onde parou. Teste na Task 3.
- **Dia novo:** os anéis zeram meta e acertos do dia, mas a sequência continua. Teste na Task 2.
- **Aluno sem nenhum dado:** sem anéis quebrados (0 de 10, 0%, 0 dias) e com sugestão "comece por um assunto". Testes nas Tasks 2 e 3.
- **Prévia sem endereço (claude.ai):** tocar o cartão Continuar/Sugestão abre o assunto sem recarregar. Teste na Task 3.
- **Botões que os módulos antigos usam** (`#bopen`, `#fopen`, `#hopen`, `#sopen`, `#go`, `#go2`, `#mopen`, chips de área, `#lvs`, `#reinf`, `#labopen`, `details.sum`, `#ler`) continuam existindo e funcionando. Testes antigos na Task 4.

---

### Task 1: Ícones dos assuntos e fim dos emojis em CSS
**Files:** Modify `build/icones.json`, `index.html` (cartões `#landing [data-q]` ganham `<span class="tic" data-ic="...">`), `estilo-escolar.css`/`estilo-extras.css`/`estilo-telas.css` (tirar `content:"<emoji>"` de `::before`), `app-escolha.js` (medalhas em emoji viram texto curto), `script.js` (título do assunto ganha o ícone); Test `build/t_icones.py`.
- [ ] Teste: nenhum `content:"…"` com emoji nos `.css` da interface; cada cartão de assunto tem `svg.ic`; o título no assunto tem `svg.ic`. Rodar: falha.
- [ ] Implementar; rodar `t_icones.py`, `t_estilo.py`: passam. Commit `Visual: ícones dos assuntos`.

### Task 2: Quadro de 3 anéis na tela inicial
**Files:** Create `app-aneis.js`, `estilo-inicio.css`, `build/t_aneis.py`; Modify `app-meta.js` (`inc(ok)` conta `m.ok`; zera com o dia; `Meta.hoje()` → `{n, goal, ok}`), `script.js` (passa `ok` ao `Meta.inc`), `index.html` (quadro `#aneis` no lugar de `#metabar`/`#seqbar` na escolha; `#metabar` fica oculto para quem ainda o usa).
**Interfaces:** `#aneis` com 3 `button.anel[data-anel=meta|acertos|seq]`, cada um com `data-v` (0–1) e o número; tocar abre a aba Desempenho. Sequência = dias seguidos cumprindo a meta (`eletriz:meta.met`), volta de 7.
- [ ] Teste `t_aneis.py`: sem dados → "0 de 10", "–" e "0 dias"; com `eletriz:meta` de hoje `{n:6, ok:3, goal:10}` e `met` de ontem e anteontem → meta 0,6, acertos 50%, sequência 2; `meta.day` de ontem → zera meta e acertos, sequência segue; tocar o quadro abre `#desemp`. Rodar: falha.
- [ ] Implementar; rodar `t_aneis.py`, `t_novo2.py`, `t_menu3.py`: passam. Commit `Visual: anéis da tela inicial`.

### Task 3: Continuar de onde parou / Sugestão do dia
**Files:** Create `app-sugestao.js`, `build/t_sugestao.py`; Modify `index.html` (`#sugestao` abaixo dos anéis), `estilo-inicio.css`.
**Interfaces:** lê `<prefixo>sess` de cada quiz (rodada guardada pelo `app-sessao.js`); com sessão → "Continuar de onde parou" (assunto, pergunta N de M) que abre `?q=id` (retoma sozinho) ou `QuizEscolha.abrir(id)` na prévia; sem sessão → a sugestão pela ordem da Global Constraint.
- [ ] Teste `t_sugestao.py`: com `termo:sess` gravado → "Continuar" e, ao tocar, a rodada de termo aparece na pergunta guardada; sem sessão e com 4 erros em mec → sugere revisar Mecânica; sem erros e com assuntos não começados → sugere um não começado; tudo começado e meta não cumprida → "Faltam N questões para a meta de hoje". Rodar: falha.
- [ ] Implementar; rodar `t_sugestao.py`, `t_fonte.py` (retomar): passam. Commit `Visual: Continuar e Sugestão do dia`.

### Task 4: Tela do assunto reorganizada
**Files:** Create `app-assunto.js`, `build/t_assunto.py`; Modify `index.html` (seção `#home`), `estilo-inicio.css`, testes antigos que clicavam nos botões de "Mais opções".
**Interfaces:** topo `#atopo` na cor do assunto (ícone, % de acerto do assunto e anel); "Como você quer jogar?" com 3 cartões (`#go`, `#go2`, `#mopen`); `details#ajuste` "Ajustar rodada" fechado (chips, níveis, reforço); "Para estudar": `details.sum` (resumo), `#ler`, `#labopen`, `#sopen`. `#bopen`, `#fopen`, `#hopen` ficam no HTML com `hidden` (os módulos ainda os usam; Revisar e Desempenho chamam as mesmas telas).
- [ ] Teste `t_assunto.py`: `#atopo` com `svg.ic` e % do assunto; 3 cartões de modo visíveis; `#ajuste` fechado e, aberto, mostra as áreas; "Para estudar" mostra resumo e lista; `#bopen` oculto; uma rodada de estudo começa e termina. Rodar: falha.
- [ ] Implementar; ajustar testes que clicavam `#bopen/#fopen/#hopen` (usar a aba ou `Abas.quiz.ir`); rodar `testes.py --mudou`: passa. Commit `Visual: tela do assunto`.

### Task 5: Fechamento da fase
- [ ] `bash build/tudo.sh`; `python3 testes.py` completo; conferência visual (celular claro/escuro, tablet, computador).
- [ ] `CLAUDE.md` + `gerar_gemini.py`, `NOTAS.md`; versão de teste atualizada; push; revisão do ramo da fase.
