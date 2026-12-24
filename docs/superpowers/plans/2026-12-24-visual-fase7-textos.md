# Visual premium, Fase 7 (textos via Gemini): plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** os dois caminhos de texto do bloco 8 e 9 prontos para o dono: pedido ao Gemini gerado por script, e outro script que aplica o que o Gemini devolver, com conferência automática.

**Architecture:** motor `build/textos_telas.py` (`gerar` monta `docs/gemini/pedidos-textos-telas.md` a partir de `build/textos/telas.json`; `aplicar ARQ` troca os textos no app); motor `build/importar_estudo.py` (lê a resposta do Gemini no formato fixo e grava `leitura-<quiz>.js`, como o `importar_leitura.py`); pedido `docs/gemini/pedidos-textos-estudo.md`. Testes sem navegador: `build/t_textos.py`.

**Tech Stack:** Python 3.12 (só biblioteca padrão).

**Spec:** `docs/superpowers/specs/2026-12-24-visual-premium-design.md` (blocos 8 e 9).

## Global Constraints
- Tom (bloco 8): próximo e direto, um pouco de humor, sem gírias; "você", PT-BR, neutro quanto a gênero; humor leve com física, nunca às custas do aluno; sem piada interna, regionalismo ou ironia; frases curtas; sem emojis.
- Os exemplos aprovados do bloco 8 entram no pedido como referência.
- Cada texto tem um tamanho máximo; o `aplicar` recusa o que passar, o que tiver emoji, o que vier vazio e o que trocar números ou marcadores (`{n}`).
- Estudo (bloco 9): 6 leituras (~35 min) por assunto, com tempo, subtítulos, exemplo do dia a dia, equação com exemplo resolvido, "Confira se entendeu" (3 perguntas com resposta escondida) e "Para escrever" (pergunta aberta + o que se espera). Assuntos: Eletrostática, Fluidos, Termologia, Óptica, Mecânica, Eletrodinâmica; temas das áreas de cada quiz.
- O Claude confere a física em fontes confiáveis (Toda Matéria, InfoEscola, GREF/USP) antes de entrar e mostra ao dono o que corrigiu: o `importar_estudo.py` só grava com `--conferido`.

## Review Focus
- **Texto da tela com aspas, `<` ou `&`:** o `aplicar` troca o texto sem quebrar o HTML/JS. Teste na Task 1.
- **Resposta do Gemini com linhas a mais, ids trocados ou faltando:** relata e aplica só o que é válido. Teste na Task 1.
- **Leitura com HTML vindo do Gemini (`<script>`, `onclick`):** o importador escapa tudo. Teste na Task 2.
- **Arquivo gerado editado à mão:** cabeçalho "GERADO por"; rodar de novo sobrescreve. Teste na Task 2.

---

### Task 1: Textos das telas
**Files:** Create `build/textos/telas.json`, `build/textos_telas.py`, `build/t_textos.py`, `docs/gemini/pedidos-textos-telas.md` (gerado).
- [ ] Teste `t_textos.py`: todo item de `telas.json` (`id`, `arquivo`, `atual`, `onde`, `max`) existe exatamente uma vez no arquivo; `gerar` escreve o pedido com FAÇA/NÃO FAÇA, os exemplos aprovados e uma linha `id: texto atual` por item; `aplicar` numa cópia troca os textos válidos, recusa longo demais, emoji, vazio, id desconhecido e marcador perdido, e escapa aspas conforme o arquivo (JS ou HTML). Rodar: falha.
- [ ] Implementar; o pedido vai para `docs/gemini/`. Commit `Textos: pedido ao Gemini e aplicador dos textos das telas`.

### Task 2: Textos de estudo
**Files:** Create `build/importar_estudo.py`, `docs/gemini/pedidos-textos-estudo.md`; Modify `build/t_textos.py`, `build/gerar_readme.py`, `build/testes_mudou.py`.
- [ ] Teste: um texto de exemplo no formato fixo vira `leitura-<quiz>.js` com 6 leituras, o resumo "6 leituras, cerca de N min", "Confira se entendeu" com respostas escondidas e "Para escrever"; HTML do Gemini é escapado; sem `--conferido` não grava. Rodar: falha.
- [ ] Implementar; pedido com os temas de cada assunto (das áreas de `quizzes.js`). Commit `Textos: pedido e importador dos textos de estudo`.

### Task 3: Fechamento
- [ ] `CLAUDE.md` (motores novos) + `gerar_gemini.py`, `NOTAS.md`; push; revisão.
