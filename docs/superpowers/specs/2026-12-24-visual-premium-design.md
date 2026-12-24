# Visual premium do Quiz de Física: documento de design

Planejado com o dono em 24/12/2026, em 10 blocos. Tudo marcado "decisão do Claude" pode ser trocado pelo dono; o resto foi decidido por ele.
Página do visual novo (privada do dono): https://claude.ai/artifact/MVNYzAojSPst63TAjJVcsx (substitui a primeira prévia em quadro, que o dono achou ruim).

## Por quê
O visual de hoje está "simples e grosseiro". O dono quer um visual premium: bonito, bem acabado, tudo alinhado e organizado, transições suaves e sem exagero. O app vai para um público maior que os alunos do dono (gente que nunca o viu), principalmente no celular e às vezes no projetor da sala.

## Metas
- Visual premium em todas as telas que o aluno vê, em celular, tablet, computador e projetor.
- Organização: navegação por barra com 4 abas; cada coisa num lugar previsível.
- Motivação: anéis do dia, comemoração no resultado e selos por assunto.
- Conteúdo: textos das telas no tom combinado e "Textos para ler" nos 7 assuntos.

## Não metas
- Editor de questões (`editor.html`): fica como está (decisão do dono).
- Não mexer no banco de questões nem na lógica de pontuação/níveis, além do necessário para "Continuar de onde parou", selos e anéis.
- Exportar para o Kahoot continua em pausa.

## Anti-metas (seria um fracasso mesmo funcionando)
- Exagero de animação, confete ou som que canse ou distraia (exceto os selos, que podem ser exagerados).
- App mais lento para abrir, ou que deixe de funcionar sem internet.
- Perder dados dos alunos (histórico, caderno, meta, nuvem) na troca de visual.
- Física errada em qualquer texto, imagem ou piada.
- Visual quebrado em algum tamanho de tela ou no modo escuro.

## Restrições
- Site estático HTML/CSS/JS puro (PWA com `sw.js`), sem framework nem npm; GitHub Pages.
- Regras do `CLAUDE.md`: arquivos até 300 linhas (ideal 200); `script.js` não se divide sem pedido do dono; ordem dos `<link>` de CSS decide; CSS novo entra em `index.html`, `editor.html` e `sw.js`; `sw.js` e README são gerados; testes guardados em `build/t_*.py` e mapa em `build/testes_mudou.py`.
- Tudo funciona offline: fontes, ícones e imagens vão dentro do app.
- Acessibilidade: contraste 4,5:1, toques de 44 px, "reduzir movimento" respeitado.
- Chaves de dados guardados (localStorage e nuvem) mantidas ou convertidas, nunca perdidas.

## Abordagens consideradas (para construir)
- **A. Reformar o CSS e o HTML atuais aos poucos**, por cima das regras existentes. Menos arquivos novos, mas herda as regras antigas e a briga de ordem dos `<link>`; difícil chegar ao acabamento pedido.
- **B. Nova camada visual com tokens (variáveis de cor, letra, espaço) e componentes**, em arquivos `estilo-*.css` novos e pequenos, substituindo os antigos tela por tela; telas novas em módulos `app-*.js` pequenos; `script.js` só recebe ganchos mínimos. **Escolhida (decisão do Claude; o dono deixou o "como" com o Claude):** dá acabamento consistente, respeita o limite de linhas e permite trocar tudo de uma vez.
- **C. Reescrever o app com um framework.** Fora das restrições (sem framework nem npm) e arriscado para os dados.

## Execução (bloco 10)
- **Tudo de uma vez** (decisão do dono): o trabalho fica num ramo separado e só entra no app publicado quando as 7 fases estiverem prontas e testadas.
- **Versão de teste para o dono** a cada fase: o arquivo único (`build/bundle.py` → `build/saida/quiz-arquivo-unico.html`) publicado como página privada no claude.ai, para abrir no celular. Limites dessa versão: sem modo offline e sem nuvem (o claude.ai bloqueia); o resto funciona.
- Fases: 1 Base (fontes, tokens de cor, ícones Lucide, fim das paletas) · 2 Navegação (barra, abas Revisar/Desempenho/Perfil, transições) · 3 Início e assunto (anéis, Continuar/Sugestão, tela do assunto) · 4 Pergunta (painel, som e vibração, cronômetro) · 5 Resultado e selos (com desenhos provisórios até chegarem os do Gemini) · 6 Demais telas (tablet/computador, Modo projetor, vazias, boas-vindas) · 7 Textos (telas e estudo, via Gemini).
- Pedidos ao Gemini andam em paralelo às fases; ficam em `docs/gemini/` com FAÇA e NÃO FAÇA.
- Cada fase: testes guardados novos ou ampliados, `testes.py --mudou`; no fim, `testes.py` completo e conferência visual em celular, tablet, computador, claro, escuro e projetor.

## Deixado para quem constrói
- Nomes de arquivos, divisão em módulos e valores exatos de tokens (respeitando as cores e fontes decididas).
- Biblioteca de confete e sons: feitos à mão, leves e offline (sem biblioteca externa).
- Como guardar a rodada interrompida e a contagem dos selos, mantendo as chaves de dados atuais.

## Decisões por bloco
1. Sensação geral (fechado) · 2. Tela inicial (fechado) · 3. Pergunta e retorno (fechado) · 4. Resultado e desempenho (fechado) · 5. Menu, perfil e demais telas (fechado) · 6. Movimento (fechado) · 7. Celular e computador (fechado) · 8. Textos das telas (fechado) · 9. Textos de estudo (fechado) · 10. Ordem de execução e testes (fechado; ver Execução)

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

## Bloco 3: pergunta e retorno (fechado)
- Retorno num painel que sobe de baixo: verde (acertou: parabéns curto + explicação) ou vermelho (errou: mostra a certa + explicação); botão Continuar sempre no mesmo lugar; explicação longa rola dentro do painel.
- Som: começa ligado (acerto, erro, fim da rodada, meta fechada; sem música). Vibração ligada (curta no erro, dupla no acerto; iPhone não vibra pelo navegador).
- Aprovada como na prévia. Decisões do Claude: cronometrado com barrinha fina que esvazia na cor do assunto + segundos (vermelha nos últimos 5 s); "Sair do quiz?" vira painel de baixo; figuras/animações em moldura arredondada com fundo claro na cor do assunto.

## Bloco 4: resultado e desempenho (fechado)
- Resultado: ilustração do Gemini por faixa (5 faixas, no lugar das medalhas em emoji); anel grande na cor do assunto enchendo até a %; título da faixa; 3 números (acertos, tempo médio, pontos) contando; ponto forte e "para revisar"; botões "Revisar meus N erros" (principal), "Jogar de novo", "Início"; "Ver todas as questões" fechado.
- Confete leve a partir de 80%.
- 100%: anel dourado com brilho, confete maior dourado (~2 s), fanfarra própria, ilustração exclusiva "Perfeito!", e selo guardado na área de Conquistas do Perfil.
- Selos por assunto: 1º perfeito, 10, 25, 50 e 100 rodadas perfeitas (5 níveis: bronze, prata, ouro, cristal, lendário). Gemini desenha 5 molduras e 7 ilustrações de centro (uma por assunto), imagens paradas; o app combina as peças.
- Movimento dos selos (CSS por cima, leve, offline; parado com "reduzir movimento"): 1 e 10 parados; 25 brilho que atravessa; 50 brilho + aura que respira; 100 brilho + aura + raios girando + estrelinhas + leve flutuação. Prévia aprovada (página do visual novo). Selos podem ser exagerados. Detalhes: `2026-12-24-selos-design.md`; pedidos ao Gemini: `docs/gemini/pedidos-selos.md`.
- Selos: peças separadas (opção A): 5 molduras + 7 centros do Gemini = 12 imagens; os 3 modos contam; rodadas 100% antigas contam, com painel de recompensa retroativa.
- Aba Desempenho (ordem aprovada): quadro escuro "Esta semana" (um anel por dia + questões, % e sequência); acerto por assunto em barras na cor de cada assunto (tocar abre acerto por área); evolução (semana | rodada); "O que melhorar" + "Treinar estas perguntas"; últimas rodadas e ranking. Conta (código, sincronizar, entrar/sair) vai para o Perfil. Saem os gráficos "Rodadas por quiz" e "Questões por dia".
- Gemini: todo pedido fica em `docs/gemini/` com FAÇA e NÃO FAÇA (pedido do dono).

## Bloco 5: perfil e demais telas (fechado)
- Perfil (ordem aprovada): topo com apelido e resumo (selos, sequência); Conquistas (coleção por assunto); Preferências (meta, som, vibração, tamanho da letra, claro/escuro); Conta e nuvem (código, sincronizar, entrar/sair); Fontes consultadas.
- Revisar (aprovado): filtro por assunto (já marcado quando se chega por um assunto); cartão Caderno de erros (contagem + "Refazer meus erros" + levar para outro aparelho por código); cartão Cartões de revisão ("N cartões para hoje"); lista "Erros recentes" (abre a questão com a explicação). Regra de sair do caderno continua a de hoje: 2 acertos seguidos (marca "dominada").
- Decisões do Claude (o dono não objetou): abertura escura com nome e ícone; boas-vindas na primeira vez (ilustração do Gemini; apelido e meta pedidos uma vez); aviso discreto "Sem internet: tudo continua funcionando"; resumo, textos, laboratório, lista e fontes no visual novo com topo na cor do assunto; telas vazias com ilustração do Gemini e frase de incentivo.
- Editor de questões (`editor.html`): fica para depois (decisão do dono).

## Bloco 6: movimento (fechado)
- Passar de tela: mistura (decisão do dono): desliza ao entrar mais fundo (Início → assunto → pergunta; voltar faz o inverso); esmaece ao trocar de aba na barra.
- Decisões do Claude: próxima pergunta entra deslizando pela direita; botões encolhem levemente ao toque; painel de retorno sobe com desaceleração suave; anéis e barras enchem ao abrir; números contam; tudo entre 0,2 e 0,4 s; "reduzir movimento" desliga tudo.

## Bloco 7: celular e computador (fechado)
- Uso real: principalmente celular; às vezes projetor na sala. O dono quer o visual otimizado para todas as telas.
- Celular: como desenhado. Tablet: barra embaixo, assuntos em 3 colunas, mais respiro. Computador: barra vira coluna fixa à esquerda; Início em duas colunas (anéis e sugestão | assuntos em 3–4 colunas); pergunta em coluna central (~70 letras por linha); painel de retorno vira cartão abaixo das alternativas.
- Modo projetor (aprovado): botão no Perfil e na tela do assunto; letra bem maior; sempre claro com contraste reforçado; esconde apelido, anéis, sequência e selos; retorno só aparece ao tocar "Mostrar resposta".

## Bloco 8: textos das telas (fechado)
- Caminho: script reúne todos os textos da interface (onde aparece, texto atual, tamanho máximo) → gera `docs/gemini/pedidos-textos-telas.md` (FAÇA/NÃO FAÇA + lista para preencher) → o dono cola no Gemini → outro script aplica a lista devolvida no app.
- Tom (aprovado): próximo e direto, um pouco de humor, sem gírias; público amplo (alunos que não conhecem o dono). "Você", PT-BR, neutro quanto a gênero; humor leve, de preferência com física, nunca às custas do aluno; sem piada interna, regionalismo ou ironia; física certa até na piada; frases curtas; sem emojis.
- Exemplos aprovados: "Isso! Resposta certa." · "Em sequência! Nem a inércia te para." · "Quase! A certa é a B. Veja por quê:" · "Perfeito! Rendimento de 100%, coisa que nenhuma máquina térmica consegue." · "Toda grande descoberta começou com muitas tentativas. Vamos revisar?" · "Nenhum erro guardado. Por enquanto, tudo em equilíbrio." · "Sem internet, mas tudo continua funcionando." · Boas-vindas: "Que bom ter você aqui. Vamos colocar a física em movimento?" ("Bora" trocado por "Vamos" para cumprir o "sem gírias").

## Bloco 9: textos de estudo (fechado)
- Modelo de "Textos para ler" de Ondulatória: Som (aprovado): 6 leituras (~35 min) por assunto, com tempo estimado, subtítulos, exemplos do dia a dia, equações com exemplo resolvido, "Confira se entendeu" (3 perguntas com resposta escondida) e "Para escrever" (pergunta aberta + o que se espera).
- Para Eletrostática, Fluidos, Termologia, Óptica, Mecânica e Eletrodinâmica. Temas tirados das áreas de cada quiz.
- Gemini escreve num formato fixo; script coloca no app (reaproveitar `build/importar_leitura.py`). O Claude confere a física em fontes confiáveis (Toda Matéria, InfoEscola, GREF/USP) antes de entrar e mostra ao dono o que corrigiu. Pedido em `docs/gemini/pedidos-textos-estudo.md`.

## Decisões do Claude na revisão final (o dono pode trocar)
- "Sugestão do dia", nesta ordem: erros pendentes no assunto com mais erros → assunto ainda não começado → "falta pouco para a meta de hoje".
- Contagem retroativa dos selos: conta as rodadas 100% que o histórico guardado tiver; se o histórico antigo for limitado, conta o que existir.
- Sons gerados pelo próprio navegador (sem arquivos de áudio), curtos e suaves.
- Vermelho de "errou" diferente do vermelho de Mecânica, sempre com ícone de ✕, para não depender só da cor.
- Modo projetor vale nos três modos; no cronometrado o tempo continua, e "Mostrar resposta" aparece quando o tempo acaba ou ao tocar.

## Aprovação (24/12/2026)
- Documento aprovado pelo dono. Peças do Gemini que não chegarem a tempo: o visual vai com os provisórios e elas entram depois (decisão do dono).
- Selos: prévia "Coleção dos 35 selos de física" (https://claude.ai/artifact/VDxFq3g8rX2iJifFLKZjhM): molduras da coleção de Matemática + 7 centros de física desenhados em SVG pelo Claude, no mesmo estilo. **Definitivos** (decisão do dono): molduras e centros em SVG guardados em `build/selos/` (motor `gerar_centros.py`). O Gemini não desenha mais selos; o dono pode trazer ajustes sugeridos por ele, que aprova ou não.
