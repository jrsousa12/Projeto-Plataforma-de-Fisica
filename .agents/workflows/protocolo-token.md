---
description: Aplica o protocolo de economia de tokens e contexto do dono a um projeto (novo ou já iniciado).
---

# /protocolo-token (Antigravity)

Versão para a Antigravity do comando `/protocolo-token` do Claude Code. As receitas são as mesmas e ficam num só lugar: `.claude/skills/protocolo-token/` (não copiar).
Responder sempre em PT-BR simples: o dono é professor e não programa.

1. Ler `.claude/skills/protocolo-token/SKILL.md` e seguir os passos, com estas trocas:
   - Onde ele fala em `CLAUDE.md`, gravar as regras como `GEMINI.md` (raiz e subpastas).
   - Instalação global: em vez de `~/.claude/`, usar `~/.gemini/GEMINI.md` (perguntar ao dono antes).
   - Perguntas ao dono: fazer na conversa, uma de cada vez, com opções curtas.
   - Travas e barra de contexto (`travas-e-barra.md`) só funcionam no Claude Code; na Antigravity, seguir a regra à mão.
2. Se o projeto também usa o Claude Code, manter o `CLAUDE.md` como original e gerar o `GEMINI.md` a partir dele (ver `build/gerar_gemini.py` deste projeto).
