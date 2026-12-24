# Visual premium, Fase 6 (telas largas, projetor e acolhida): plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** tablet e computador com o arranjo do bloco 7; Modo projetor (botão no Perfil e na tela do assunto); boas-vindas na primeira vez; aviso discreto sem internet; abertura escura com nome e ícone.

**Architecture:** visual de telas largas em `estilo-largas.css` (só `@media`); `app-projetor.js` liga o modo (`<html data-proj>`, chave `eletriz:proj`) e segura o retorno até "Mostrar resposta" (conversa com `Painel`); `app-acolhida.js` faz boas-vindas, aviso sem internet e abertura. Testes `t_largas.py`, `t_projetor.py`, `t_acolhida.py`.

**Tech Stack:** HTML/CSS/JS puro; Python + Playwright.

**Spec:** `docs/superpowers/specs/2026-12-24-visual-premium-design.md` (blocos 5, 7 e 8; "Decisões do Claude na revisão final").

## Global Constraints
- As da Fase 2 (300 linhas, chaves guardadas, registro, tokens, 44 px, 4,5:1, reduzir movimento, PT-BR no tom do bloco 8, sem emoji).
- Tablet (600–1023 px): barra embaixo, assuntos em 3 colunas, mais respiro. Computador (≥1024 px): barra vira coluna fixa à esquerda; Início em duas colunas (anéis e sugestão | assuntos em 3 colunas); pergunta em coluna central (~70 letras por linha); painel de retorno vira cartão abaixo das alternativas.
- Projetor: letra bem maior; sempre claro com contraste reforçado; esconde apelido, anéis, sequência e selos; vale nos três modos; o retorno (painel, cores certo/errado, som) só aparece ao tocar "Mostrar resposta"; no cronometrado o tempo continua e "Mostrar resposta" aparece quando o tempo acaba ou ao tocar.
- Textos: boas-vindas "Que bom ter você aqui. Vamos colocar a física em movimento?"; aviso "Sem internet, mas tudo continua funcionando."
- Apelido e meta pedidos uma vez (boas-vindas), chave nova `eletriz:bemvindo`.

## Review Focus
- **Projetor no simulado:** o simulado já não mostra retorno; "Mostrar resposta" não pode aparecer nem travar a rodada. Teste na Task 2.
- **Projetor e respostas reveladas antes da hora:** nem cor certa/errada, nem som, nem vibração antes do toque. Teste na Task 2.
- **Abertura escura bloqueando toques:** a camada nunca intercepta cliques e some sozinha (também com "reduzir movimento"). Teste na Task 3.
- **Boas-vindas para quem já usa o app** (tem histórico ou apelido): não aparece. Teste na Task 3.
- **Computador com a pergunta aberta:** a barra lateral some na rodada (como a de baixo) e o painel em cartão não fica preso depois de seguir. Teste na Task 1.

---

### Task 1: Tablet e computador
**Files:** Create `estilo-largas.css`, `build/t_largas.py`; Modify registro (`index.html`, `editor.html`, `sw.js`, `gerar_readme.py`, `testes_mudou.py`).
- [ ] Teste `t_largas.py` (820×1180 e 1366×768): no tablet a barra fica embaixo e os cartões de assunto ocupam 3 colunas; no computador a barra fica à esquerda (x = 0, altura da janela), o Início tem duas colunas (anéis à esquerda dos assuntos), os assuntos em 3 colunas; na pergunta a barra some, o texto da pergunta tem no máximo ~760 px e, ao responder, `#painel` não é `fixed` e fica abaixo das alternativas; ao seguir, ele some. Rodar: falha.
- [ ] Implementar; rodar `t_largas.py`, `t_abas.py`, `t_painel.py`: passam. Commit `Visual: tablet e computador`.

### Task 2: Modo projetor
**Files:** Create `app-projetor.js`, `build/t_projetor.py`; Modify `index.html` (`#proj` em Preferências; `#projb` na tela do assunto; `#mostrar` no `#quiz`), `app-painel.js` (`abrir` respeita `Projetor.segurar`), `script.js` (`FX.hit` não toca com o projetor; a vez dele é ao mostrar), `estilo-largas.css` (regras `[data-proj]`).
**Interfaces:** `window.Projetor = {on(), ligar(bool)}`; `<html data-proj>`; `#quiz.segura` enquanto a resposta não foi mostrada; `#mostrar` ("Mostrar resposta").
- [ ] Teste `t_projetor.py`: `#proj` liga e grava `eletriz:proj`; o tema fica claro mesmo com `eletriz:theme` escuro; letra maior (tamanho da pergunta ≥ 1,3× o normal); `#aneis`, `#nick` e `#pconq` escondidos; ao responder errado: sem painel, sem classe visível de certo/errado (cor neutra), sem som nem vibração, `#mostrar` visível; ao tocar: painel vermelho e som; no cronometrado com o relógio falso, o tempo esgota → `#mostrar`; no simulado `#mostrar` nunca aparece; `#projb` na tela do assunto faz o mesmo que `#proj`. Rodar: falha.
- [ ] Implementar; rodar `t_projetor.py`, `t_painel.py`, `t_som.py`: passam. Commit `Visual: Modo projetor`.

### Task 3: Boas-vindas, sem internet e abertura
**Files:** Create `app-acolhida.js`, `build/t_acolhida.py`; Modify `index.html` (`#bemvindo`, `#offline`, `#abertura`), `estilo-largas.css` ou `estilo-abas.css` (visual).
- [ ] Teste `t_acolhida.py`: aparelho novo → `#bemvindo` com o texto aprovado, campo de apelido e botões de meta; "Começar" grava apelido, meta e `eletriz:bemvindo`; não volta ao recarregar; quem já tem `eletriz:nick` ou histórico não vê; `offline` → `#offline` com o texto aprovado, `online` → some; `#abertura` tem `pointer-events: none` e some em até 1,5 s (também com "reduzir movimento"). Rodar: falha.
- [ ] Implementar; rodar `t_acolhida.py`, `t_abas.py`, `t_ui.py`: passam. Commit `Visual: boas-vindas, sem internet e abertura`.

### Task 4: Fechamento da fase
- [ ] `bash build/tudo.sh`; testes completos; conferência visual (celular, tablet, computador, projetor; claro e escuro).
- [ ] `CLAUDE.md` + `gerar_gemini.py`, `NOTAS.md`; versão de teste; push; revisão do ramo da fase.
