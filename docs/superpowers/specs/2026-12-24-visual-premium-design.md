# Visual premium: decisões do planejamento (rascunho)

Rascunho vivo, atualizado a cada bloco do planejamento com o dono. Vira o documento de design quando o planejamento terminar.
Telas de exemplo (privadas do dono): https://claude.ai/artifact/7JqKTrWjKY9v4qD4Fk3gno

## Por quê
O visual de hoje está "simples e grosseiro". O dono quer um visual premium: bonito, bem acabado, tudo alinhado e organizado, transições suaves e sem exagero.

## Roteiro dos blocos
1. Sensação geral (fechado) · 2. Tela inicial (em andamento) · 3. Pergunta e retorno · 4. Resultado e desempenho · 5. Menu, perfil e demais telas · 6. Movimento · 7. Celular e computador · 8. Textos das telas (pedidos ao Gemini) · 9. Textos de estudo (pedidos ao Gemini + conferência da física) · 10. Ordem de execução e testes

## Bloco 1: sensação geral (fechado)
- Estilo "Mistura": base limpa e espaçosa (Brilliant), cor e carinho em pontos certos (Duolingo), progresso em anéis (Apple Fitness).
- Cores: identidade única; sair a escolha de paletas (índigo/floresta/grafite). Cada assunto tem sua cor; dentro do assunto o app ganha essa cor. Mantém modo claro e escuro.
- Fontes: Plus Jakarta Sans (títulos) + Atkinson Hyperlegible (textos e perguntas), embutidas no app (offline). A pergunta deixa a Georgia.
- Ícones: biblioteca Lucide (licença ISC, gratuita) no lugar dos emojis da interface, também nos assuntos. Emojis dentro das questões ficam.
- Gemini: só ilustrações (comemoração, boas-vindas, telas vazias); ícones não.

## Bloco 2: tela inicial (em andamento)
- Barra fixa embaixo com 4 abas: Início (escolher assunto), Revisar (caderno de erros e cartões, todos ou por assunto), Desempenho, Perfil (apelido, meta, som, tamanho da letra, claro/escuro, fontes consultadas). Sai o "☰ Menu". A barra some durante a rodada.
- Cartão abaixo dos anéis: "Continuar de onde parou" quando há rodada interrompida (novidade: guardar a rodada; mexe no `script.js`, com teste próprio, sem dividir o arquivo); senão "Sugestão do dia" (erros a revisar, assunto não começado).
- Quadro escuro com 3 anéis (dados reais): Meta (questões hoje / meta), Acertos (% de hoje), Sequência (dias seguidos cumprindo a meta, volta de 7 dias). Tocar abre Desempenho. Fechar a meta: brilho + mensagem curta.
- Cores dos anéis: roxo (meta), dourado (acertos), verde-menta (sequência).
