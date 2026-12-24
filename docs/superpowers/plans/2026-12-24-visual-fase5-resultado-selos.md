# Visual premium, Fase 5 (resultado e selos): plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** selos por assunto (5 níveis × 7 assuntos) montados das peças SVG de `build/selos/`, contados a partir das rodadas 100% (inclusive as antigas, com painel de recompensa retroativa), mostrados no resultado e em Conquistas no Perfil; tela de resultado no visual novo, com a comemoração de 80% e a especial de 100%.

**Architecture:** `build/gerar_selos.py` gera `selos.js` (as 12 peças com ids prefixados, `window.SELOS`); `app-selos.js` conta, premia e desenha (`Selos.svg`, `Selos.registrar`, `Selos.estado`); `app-conquistas.js` desenha a coleção no Perfil e o painel retroativo; visual em `estilo-selos.css` e `estilo-resultado.css`. `app-resultado.js` só ganha chamadas pontuais. `nuvem.js` leva `eletriz:selos` junto.

**Tech Stack:** HTML/CSS/JS puro; Python + Playwright.

**Spec:** `docs/superpowers/specs/2026-12-24-visual-premium-design.md` (bloco 4) e `docs/superpowers/specs/2026-12-24-selos-design.md`.

## Global Constraints
- As da Fase 2 (300 linhas, chaves guardadas, registro de arquivos novos, tokens, 44 px, 4,5:1, reduzir movimento, PT-BR no tom do bloco 8, sem emoji).
- Níveis: 1 Bronze (1ª perfeita), 2 Prata (10), 3 Ouro (25), 4 Cristal (50), 5 Lendário (100). Contagem por assunto; os três modos contam.
- Rodada perfeita = rodada terminada com 100% (`s >= n` no histórico).
- Chave nova `eletriz:selos` = `{<quiz>: {n: <perfeitas>, d: {<nível>: <data ISO>}}, _retro: <bool já mostrado>}`; retroativo: na primeira leitura sem a chave, `n` = rodadas `s >= n` no `<prefixo>hist`.
- Movimento: 1 e 2 parados; 3 brilho que atravessa (~4 s); 4 brilho + aura que respira (~3 s); 5 brilho + aura + raios girando (~26 s) + 5 estrelinhas + flutuação de 6 px; só `transform`/`opacity` (nada de filtro animado); parado com "reduzir movimento".
- Resultado: anel grande na cor do assunto até a %; título da faixa (Perfeito!, Excelente, Muito bom, No caminho certo, Hora de revisar) com ilustração provisória (ícone grande) por faixa; 3 números contando (acertos, tempo médio, pontos); botões "Revisar meus N erros" (principal, só com erros), "Jogar de novo", "Início"; "Ver todas as questões" fechado. Confete leve a partir de 80%; 100% com anel dourado com brilho, confete dourado maior (~2 s) e fanfarra própria.

## Review Focus
- **Histórico já cortado pela nuvem (50 rodadas):** a contagem nunca diminui depois de gravada; juntar com a nuvem fica com o maior `n` de cada assunto. Teste na Task 3.
- **Ganhar dois níveis de uma vez (retroativo com 12 perfeitas):** Bronze e Prata aparecem no painel retroativo, um de cada vez; o painel só aparece uma vez. Teste na Task 3.
- **Rodada de 100% com dica no cronometrado (pontos 9,5 de 10):** não é perfeita. Teste na Task 1.
- **Ids repetidos nos SVGs** (vários selos na mesma tela): cada peça tem ids próprios; a moldura de um não pinta com o gradiente de outra. Teste na Task 1.
- **Resultado sem erros:** o botão "Revisar meus erros" some; "Jogar de novo" vira o principal. Teste na Task 2.

---

### Task 1: Peças dos selos e contagem
**Files:** Create `build/gerar_selos.py`, `selos.js` (gerado), `app-selos.js`, `estilo-selos.css`, `build/t_selos.py`; Modify registro (`index.html`, `editor.html` só o `.css`, `sw.js`, `bundle.py`, `gerar_readme.py`, `testes_mudou.py`), `script.js` (`finish()` chama `Selos.registrar(id, perfeita)` e guarda o retorno para o resultado).
**Interfaces:** `Selos.NIVEIS = [{n:1,nome:"Bronze"},{n:10,"Prata"},{n:25,"Ouro"},{n:50,"Cristal"},{n:100,"Lendário"}]`; `Selos.svg(quiz, nivel, apagado?) → string` (`<span class="selo nv<nivel>">` com o SVG montado: moldura 400×400 + centro encaixado no círculo do meio); `Selos.estado() → {<quiz>: {n, d}}`; `Selos.registrar(quiz, perfeita) → [níveis novos]`.
- [ ] Teste `t_selos.py`: `selos.js` tem 5 molduras e 7 centros e nenhum id repetido entre peças; `Selos.svg('termo',3)` tem classe `nv3`; sem `eletriz:selos` e com 12 rodadas `s>=n` em `termo:hist` → `n` 12 e níveis 1 e 2 com data; rodada de 9,5 de 10 não conta; `registrar('termo', true)` 9 vezes a partir de 1 → devolve `[2]` na 9ª; o nível 3 com "reduzir movimento" tem `animation-name: none`. Rodar: falha.
- [ ] Implementar; rodar `t_selos.py`, `t_estilo.py`: passam. Commit `Visual: selos (peças e contagem)`.

### Task 2: Tela de resultado
**Files:** Create `estilo-resultado.css`, `build/t_resultado.py` (amplia o existente); Modify `index.html` (`#end`: ilustração `#rilus`, 3 números, cartão `#rselo`, botões, `<details id="rtodas">` com `#rev`), `app-resultado.js` (faixas com ícone no lugar dos emojis; números contando; anel na cor do assunto/dourado; cartão do selo novo), `fx.js` (`end(p)`: confete a partir de 80%; `perfeito()`: confete dourado maior + fanfarra).
- [ ] Teste: 100% → `#end.perfeito`, `#rtitle` "Perfeito!", `FX.perfeito` chamado, cartão `#rselo` com "Novo selo" quando a rodada dá um nível; 85% → confete leve, sem `perfeito`; 50% com erros → botão principal "Revisar meus N erros"; sem erros → "Jogar de novo" principal e sem botão de revisar; `#rtodas` fechado; nenhum emoji no `#end`. Rodar: falha.
- [ ] Implementar; rodar `t_resultado.py`, `t_flow.py`, `t_icones.py`: passam. Commit `Visual: tela de resultado`.

### Task 3: Conquistas no Perfil, painel retroativo e nuvem
**Files:** Create `app-conquistas.js`, `build/t_conquistas.py`; Modify `index.html` (`#pconq`), `app-perfil-aba.js` (resumo com número de selos), `nuvem.js` (`coletar`/`juntar`/`aplicarLocal` levam `selos` com o maior `n` e a data mais antiga por nível), `estilo-selos.css`.
**Interfaces:** `#pconq` com um bloco por assunto (`.cq[data-q]`), 5 selos cada: ganho colorido; o próximo em silhueta com "N de M perfeitas"; tocar abre `#selog` (selo grande, nome, data, o que falta). Retroativo: na primeira abertura com níveis já ganhos e `_retro` falso, o painel de baixo mostra "Você já tinha conquistado estes selos!" com um selo por vez (botão "Próximo"/"Fechar"); depois grava `_retro: true`.
- [ ] Teste `t_conquistas.py`: sem perfeitas → mensagem vazia; com 12 em termo → 2 selos ganhos e o 3º em silhueta com "12 de 25 perfeitas"; tocar no Bronze abre `#selog` com a data; painel retroativo aparece uma vez com 2 selos em sequência e não volta ao recarregar; `juntar` da nuvem com `n` menor não diminui. Rodar: falha.
- [ ] Implementar; rodar `t_conquistas.py`, `t_nuvem.py`, `t_abas.py`: passam. Commit `Visual: Conquistas e selos retroativos`.

### Task 4: Fechamento da fase
- [ ] `bash build/tudo.sh`; testes completos; conferência visual (resultado 100%/85%/40%, Conquistas claro/escuro, painel retroativo).
- [ ] `CLAUDE.md` + `gerar_gemini.py`, `NOTAS.md`; versão de teste; push; revisão do ramo da fase.
