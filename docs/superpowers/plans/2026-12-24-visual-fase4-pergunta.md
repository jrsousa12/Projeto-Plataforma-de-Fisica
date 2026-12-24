# Visual premium, Fase 4 (pergunta e retorno): plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** a tela da pergunta ganha o painel de retorno que sobe de baixo, som e vibração ligados de início, barrinha de tempo na cor do assunto, "Sair do quiz?" como painel de baixo, figuras em moldura e a próxima pergunta entrando pela direita.

**Architecture:** `app-painel.js` abre e fecha o painel (`#painel`, que envolve `#fb` e `#next`) e anima a troca de pergunta; `app-retorno.js` continua montando o conteúdo do retorno; `fx.js` cuida de som e vibração; `app-relogio.js` cuida da barra. Visual em `estilo-pergunta.css`. No `script.js`, só uma linha em `show()` (`Painel.nova()`).

**Tech Stack:** HTML/CSS/JS puro; Python + Playwright.

**Spec:** `docs/superpowers/specs/2026-12-24-visual-premium-design.md` (blocos 3 e 6; "Decisões do Claude na revisão final").

## Global Constraints
- As da Fase 2 (300 linhas, chaves guardadas, registro de arquivos novos, tokens, 44 px, 4,5:1, reduzir movimento, PT-BR, sem emoji).
- Painel: verde (acertou: parabéns curto + explicação) ou vermelho (errou: mostra a certa + explicação); Continuar sempre no mesmo lugar (fixo no pé do painel); explicação longa rola dentro do painel.
- Vermelho de "errou" diferente do vermelho de Mecânica e sempre com ícone ✕ (`errado`); verde com ícone ✓ (`certo`).
- Som começa ligado (acerto, erro, fim da rodada, meta fechada; sem música; gerado pelo navegador). Vibração ligada: curta no erro (120 ms), dupla no acerto (`[40,60,40]`); chave nova `eletriz:vib` (padrão ligada), botão `#vib` em Perfil > Preferências.
- Cronometrado: barrinha fina na cor do assunto + segundos; vermelha nos últimos 5 s.
- Movimento: 0,2–0,4 s; painel sobe com desaceleração; próxima pergunta entra pela direita; botões encolhem levemente ao toque; "reduzir movimento" desliga tudo.

## Review Focus
- **Explicação com animação longa:** o painel rola por dentro e o Continuar continua visível. Teste na Task 1.
- **Simulado:** não mostra painel (segue direto); o painel nunca fica preso aberto ao mudar de pergunta, sair ou terminar. Teste na Task 1.
- **Quem desligou o som antes** (`eletriz:snd` = "false") continua sem som; quem nunca mexeu passa a ter som. Teste na Task 2.
- **Tempo esgotado:** o painel vermelho diz "Tempo esgotado" e mostra a certa. Teste na Task 3.
- **Teclado/leitor de tela:** ao abrir o painel o foco vai para o Continuar; "Sair do quiz?" continua `role="alertdialog"`. Testes nas Tasks 1 e 3.

---

### Task 1: Painel de retorno
**Files:** Create `app-painel.js`, `estilo-pergunta.css`, `build/t_painel.py`; Modify `index.html` (`<div class="painel" id="painel">` envolvendo `#fb` e `#next`; `.css` e `.js` novos), `app-retorno.js` (título com ícone; no erro, "Resposta certa: …"; chama `Painel.abrir(ok)` no lugar do `scrollIntoView`), `script.js` (`show()` chama `Painel.nova()`), registro (`bundle.py`, `sw.js`, `editor.html`, `gerar_readme.py`, `testes_mudou.py`).
**Interfaces:** `window.Painel = {abrir(ok), fechar(), nova()}`; `#painel.on.ok|.no`; `body.painel-on`; foco no `#next` ao abrir.
- [ ] Teste `t_painel.py`: ao responder certo, `#painel` visível com classe `ok`, `svg.ic` e "Acertou"; errado → `no`, "Resposta certa:" com o texto da certa; o `#next` fica dentro da tela (bounding box) mesmo com explicação longa/animação; `document.activeElement` é o `#next`; ao tocar Continuar o painel fecha e a pergunta seguinte aparece; no simulado o painel nunca abre; ao terminar a rodada o painel não fica aberto no resultado. Rodar: falha.
- [ ] Implementar; rodar `t_painel.py`, `t_retorno.py`, `t_flow.py`: passam. Commit `Visual: painel de retorno`.

### Task 2: Som e vibração
**Files:** Modify `fx.js` (padrão ligado; `eletriz:vib`; `FX.meta()`), `app-retorno.js` (som da meta quando `mf`), `index.html` (`#vib` em `.pprefs`), `app-perfil-aba.js` (liga/desliga `#vib` com `aria-pressed`); Test `build/t_som.py`.
- [ ] Teste `t_som.py` (troca `navigator.vibrate` e `AudioContext` por espiões): sem nada guardado, acertar toca som e vibra `[40,60,40]`; errar vibra `120`; com `eletriz:snd`="false" não toca; `#vib` desliga a vibração e grava `eletriz:vib`="false"; `aria-pressed` acompanha. Rodar: falha.
- [ ] Implementar; rodar `t_som.py`, `t_abas.py`: passam. Commit `Visual: som e vibração`.

### Task 3: Tempo, "Sair do quiz?", figuras e toque
**Files:** Modify `app-relogio.js` (segundos em `#tseg`; `low` nos últimos 5 s), `index.html` (`<b id="tseg">` junto da `#tbar`), `estilo-pergunta.css` (barra na cor do assunto; `#exitq` como painel de baixo com fundo escurecido; `.fig` com moldura; `.btn:active` encolhe; entrada da pergunta pela direita); Test `build/t_painel.py` (amplia).
- [ ] Teste: no cronometrado `#tseg` mostra os segundos e a barra fica `low` só com ≤5 s; tempo esgotado → painel `no` com "Tempo esgotado" e a certa; `#exitq` aparece colado ao pé da tela (bottom ≈ altura da janela) com `role="alertdialog"`; `.fig` tem `border-radius` > 0. Rodar: falha.
- [ ] Implementar; rodar `t_painel.py`, `t_abas.py`, `t_telas.py`: passam. Commit `Visual: tempo, sair e figuras`.

### Task 4: Fechamento da fase
- [ ] `bash build/tudo.sh`; testes completos; conferência visual (celular claro/escuro; certo, errado, cronometrado).
- [ ] `CLAUDE.md` + `gerar_gemini.py`, `NOTAS.md`; versão de teste; push; revisão do ramo da fase.
