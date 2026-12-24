# Visual premium: decisões do planejamento (rascunho)

Rascunho vivo, atualizado a cada bloco do planejamento com o dono. Vira o documento de design quando o planejamento terminar.
Telas de exemplo (privadas do dono): https://claude.ai/artifact/7JqKTrWjKY9v4qD4Fk3gno

## Por quê
O visual de hoje está "simples e grosseiro". O dono quer um visual premium: bonito, bem acabado, tudo alinhado e organizado, transições suaves e sem exagero.

## Roteiro dos blocos
1. Sensação geral (fechado) · 2. Tela inicial (fechado) · 3. Pergunta e retorno (em andamento) · 4. Resultado e desempenho · 5. Menu, perfil e demais telas · 6. Movimento · 7. Celular e computador · 8. Textos das telas (pedidos ao Gemini) · 9. Textos de estudo (pedidos ao Gemini + conferência da física) · 10. Ordem de execução e testes

## Bloco 1: sensação geral (fechado)
- Estilo "Mistura": base limpa e espaçosa (Brilliant), cor e carinho em pontos certos (Duolingo), progresso em anéis (Apple Fitness).
- Cores: identidade única; sair a escolha de paletas (índigo/floresta/grafite). Cada assunto tem sua cor; dentro do assunto o app ganha essa cor. Mantém modo claro e escuro.
- Fontes: Plus Jakarta Sans (títulos) + Atkinson Hyperlegible (textos e perguntas), embutidas no app (offline). A pergunta deixa a Georgia.
- Ícones: biblioteca Lucide (licença ISC, gratuita) no lugar dos emojis da interface, também nos assuntos. Emojis dentro das questões ficam.
- Gemini: só ilustrações (comemoração, boas-vindas, telas vazias); ícones não.

## Bloco 2: tela inicial (fechado)
- Barra fixa embaixo com 4 abas: Início (escolher assunto), Revisar (caderno de erros e cartões, todos ou por assunto), Desempenho, Perfil (apelido, meta, som, tamanho da letra, claro/escuro, fontes consultadas). Sai o "☰ Menu". A barra some durante a rodada.
- Cartão abaixo dos anéis: "Continuar de onde parou" quando há rodada interrompida (novidade: guardar a rodada; mexe no `script.js`, com teste próprio, sem dividir o arquivo); senão "Sugestão do dia" (erros a revisar, assunto não começado).
- Quadro escuro com 3 anéis (dados reais): Meta (questões hoje / meta), Acertos (% de hoje), Sequência (dias seguidos cumprindo a meta, volta de 7 dias). Tocar abre Desempenho. Fechar a meta: brilho + mensagem curta.
- Cores dos anéis: roxo (meta), dourado (acertos), verde-menta (sequência).
- Tela do assunto: topo na cor do assunto (ícone, % e anel); "Como você quer jogar?" com 3 cartões (Estudo, Cronometrado, Simulado); "Ajustar rodada" fechado (áreas, nível, reforço); "Para estudar" (resumo rápido, textos para ler, laboratório onde houver, lista para imprimir). Apelido vai para o Perfil (pedido uma vez); caderno de erros e cartões para Revisar (já filtrados no assunto); Meu desempenho e ranking do cronometrado para Desempenho (ranking: decisão do Claude).

## Bloco 3: pergunta e retorno (em andamento)
- Retorno num painel que sobe de baixo: verde (acertou: parabéns curto + explicação) ou vermelho (errou: mostra a certa + explicação); botão Continuar sempre no mesmo lugar; explicação longa rola dentro do painel.
- Som: começa ligado (acerto, erro, fim da rodada, meta fechada; sem música). Vibração ligada (curta no erro, dupla no acerto; iPhone não vibra pelo navegador).
- Prévia: quadro "Tela da pergunta" nas telas de exemplo (antes, acertou, errou no escuro).
