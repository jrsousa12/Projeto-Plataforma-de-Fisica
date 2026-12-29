# Peça de gráfico com eixos (item 5 do `CLAUDE.md`) — desenho

29/12/2026. Aprovado em conversa pelo dono ("sim"; ainda não há Word com gráficos).

## Para quê
- Figuras de gráfico (v × t, T × calor, s × t…) saírem baratas (poucas centenas de tokens) e no estilo do app (cores do tema, modo escuro).
- Preparar o caminho das figuras `[redesenhar]` do conversor de Word/PDF (hoje nenhuma existe).

## Metas
1. **Peça única de gráfico no kit** (`figuras-anim-kit.js`, ou arquivo vizinho se passar de 200 linhas): eixos com rótulos e valores, uma ou mais curvas com cor, pontos marcados, guias tracejadas até os eixos, área sob a curva. Devolve SVG (texto) e as funções de escala `gx`/`gy`.
2. **Tirar as cópias**: `figuras-fenomeno-base.js` e `figuras-fenomeno-mec.js` passam a usar a peça (hoje `axes`, `gx`/`gy` e `path` estão repetidos ~5×). Visual idêntico: impressão digital de `build/catalogo_cenas.js` igual antes e depois.
3. **Gráfico descrito em texto curto** (dados, não SVG), ex.:
   `{"x": ["t (s)", 10], "y": ["v (m/s)", 20], "curvas": [{"pontos": [[0,5],[10,20]]}], "marcas": [[10,20]], "area": true}`
   Um desenhista (`figuras-grafico.js`) monta a figura estática na hora em `FIG["graf_<id>"]` (quadro 320 × 140, o mesmo das outras figuras).
4. **Motor** `build/grafico.py`: confere a descrição (eixos, limites, pontos dentro da escala, rótulos curtos), grava em `figuras-grafico-dados.js` (gerado; não editar à mão) e liga a figura à questão (`f = graf_<id>`, via `questao.py`). Resumo curto na saída.
5. **Teste guardado** `build/t_grafico.py` (motor + figura no navegador), regra em `testes_mudou.py`.
6. Atualizar `catalogo_pecas.md` (gerado), `build/CLAUDE.md`, `CLAUDE.md` raiz (item 5), `NOTAS.md`; rodar `gerar_gemini.py`.

## Fora do escopo
- Redesenhar figuras `[redesenhar]` (não há nenhuma ainda; o motor fica pronto para elas).
- Mexer no gráfico de Termologia (`figuras-animq-termo.js`, eixos próprios fixos) e no molde de conceito `grafico` (curvas qualitativas, sem números).
- Gráfico animado novo.

## Não pode acontecer
- Figura existente mudar de aparência.
- Cor fixa que some no modo escuro (usar `currentColor` e as cores do tema).
- Arquivo passar de 300 linhas.

## Abordagens consideradas
- **A (escolhida): descrição em dados + desenhista no app.** Barato por figura, modo escuro automático, uma peça só.
- B: motor gera o SVG pronto e grava no banco. Mais pesado no banco e repete o desenho a cada figura.
- C: só a peça no kit, cada figura escrita à mão com ela. Sem motor, cada figura custa mais tokens.

## Deixado para quem constrói
- Nomes exatos dos parâmetros da peça; se `figuras-grafico.js` entra em todos os quizzes ou só nos que têm gráfico (registrar em `quizzes.js`).
- Formato exato do comando do motor (ex.: `grafico.py ID arquivo.json`).
