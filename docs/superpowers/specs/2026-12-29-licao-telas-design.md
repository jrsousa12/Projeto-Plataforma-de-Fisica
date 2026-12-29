# Lição em telas (Eletrodinâmica primeiro) — desenho

29/12/2026. Pedido do dono: o app deixa de ser só quiz e vira app de estudo (item 1 do plano "App de estudo" em `build/IDEIAS.md`). Modelo: app de Matemática (`motor/licao.js`, `ui/licao-telas.js`). O Claude escreve as lições, conferindo a física em fontes confiáveis; o dono revisa depois no Gemini.

## Metas
1. Botão **Lições** em "Para estudar" na tela do assunto (só nos assuntos que têm lições), com "N de M feitas".
2. Lista das lições do assunto (uma por área), cada uma com título, minutos e marca "Feita".
3. Lição em telas curtas, com Anterior/Próxima e barra "3 de 8":
   - **ideia**: texto curto (até ~320 caracteres), figura opcional (chave de `FIG`);
   - **exemplo**: título, enunciado e passos (último passo "Resposta: ...");
   - **atenção**: o erro comum e o jeito certo;
   - **guiado**: questão de 4 alternativas com dica; errou → mostra o motivo da alternativa marcada (sem dar a certa) e deixa tentar de novo; na 2ª errada mostra a certa; só avança depois de responder;
   - **fim**: resumo (2 a 5 frases) + "Concluir lição" e "Praticar este tema" (5 questões da área, a função `praticar` que já existe). Os dois marcam a lição como feita.
4. **Conteúdo**: Eletrodinâmica, primeiro 2 lições — Corrente elétrica (`cr`) e 1ª lei de Ohm (`ro`). As outras 8 depois que o dono testar no celular. Física conferida em Toda Matéria / InfoEscola / GREF antes de gravar.
5. Teste guardado `build/t_licao.py` (tela + conferência do conteúdo).

## Fora do escopo
- Página do tema com domínio, missão planejada, revisão espaçada (itens 2 a 8 do plano).
- Ouvir o texto, glossário, ficha-resumo separada.
- Lições dos outros assuntos.

## Não pode acontecer
- Assunto sem lições mostrar o botão.
- Física errada (cada lição conferida em fonte confiável; fonte anotada no arquivo).
- Cor fixa (modo escuro); arquivo acima de 300 linhas.

## Abordagens
- **A (escolhida): lição em dados (`licao-<quiz>.js`, `window.LICOES.<quiz>`) + uma tela que desenha (`app-licao.js`).** Igual ao padrão de `leitura-<quiz>.js` + `app-leitura.js`; conteúdo separado do código, fácil de revisar no Gemini.
- B: lição montada a partir dos "Textos para ler". Eletrodinâmica não tem textos; e texto corrido não vira telas sozinho.
- C: exercício guiado buscado no banco por id. O banco fica fechado dentro do `script.js`; questão própria da lição é mais simples e o motivo de cada alternativa fica sob controle.

## Decidido pelo Claude (o dono pode trocar)
- Lição abre por cima da tela do assunto (painel de tela cheia), não como aba nova.
- Feitas guardadas em `<prefixo>licoes` (lista de códigos de área).
- Uma figura da lição de Ohm (gráfico U × i) feita pelo motor de gráficos (`build/grafico.py --chave`).
