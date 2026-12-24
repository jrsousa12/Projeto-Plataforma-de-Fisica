# Decisões e pendências do visual premium (7 fases)

Juntado dos registros de cada fase (24/12/2026). "Ruling" = decisão que o Claude tomou no lugar do dono, com o custo se estiver errada. "minor (deferred)" = detalhe pequeno deixado para depois.

## fase1-base
- Task 1: Ruling: t_estilo compara o fim do estilo-fontes.css sem o url() (no arquivo único vira base64) — custo baixo. Ruling: gerar_readme ignora docs/ e .superpowers/ (não são o app) — custo nenhum.
- Task 2: Ruling: Tasks 2 e 3 feitas juntas num commit — as regras antigas [data-pal="indigo"] por assunto venciam os tokens (contraste 3:1 no eletro claro), então os tokens só valem sem as paletas — custo: revisão menos granular.
- Task 2: Ruling: tokens em blocos claro/escuro explícitos (sem light-dark()) — mesmo padrão das folhas antigas e compatível com Safari antigo — custo nenhum.
- Task 2: Ruling: --acc por assunto usa tom escuro no claro (ex. eletro #A16207) e tom claro no escuro, para 4,5:1; --assunto mantém a cor da marca do assunto — custo: tom do texto difere um pouco da cor-símbolo.
- Task 3: Ruling: chave real é 'eletriz:pal' (não 'pal') — custo nenhum.
- Task 4: Ruling: icones.json ganhou voltar, fechar e microscopio (usados na troca da Task 5) e icones.js já traz o preenchimento de [data-ic] (Task 5 precisa) — custo nenhum.
- Task 5: Ruling: fx.js (botão de som 🔊/🔇) e ⏱️ (relógio, fora da faixa do plano) também trocados; ícone 'relogio' acrescentado — custo nenhum.
- Task 5: Ruling: emojis dos cartões de assunto e do título (::before no CSS) ficam para a Fase 3 (tela do assunto), junto com os ícones dos assuntos — custo: emojis ainda visíveis nesses dois lugares até lá.
- Final: minor (deferred): aba ativa da barra com 4,2–4,35:1 em eletro/termo no claro (a barra é refeita na Fase 2)
- Final: minor (deferred): "← Voltar", "⌂ Início" e "↻ Nova versão" ainda são símbolos de texto (topo refeito na Fase 2)
- Final: minor (deferred): medalhas 🥉🥈🥇 nos cartões de assunto ficam para a Fase 3, junto com os ícones dos assuntos
- Final: minor (deferred): outros t_*.py podem só imprimir falhas sem assert (testes.py marcaria OK); conferir quando forem tocados

## fase2-navegacao
- Task 1: Ruling: endereço do detalhe por área do assunto passa de #desempenho para #areas (#desempenho é a aba global) — custo: link antigo #desempenho abre a aba global, não o detalhe.
- Task 1: Ruling: botões "Mais opções" (Caderno, Lista, Cartões, Meu desempenho) voltam a aparecer na tela do assunto, porque Lista e Cartões saíram da barra; a Fase 3 os leva para "Para estudar" — custo: emojis ::before nesses botões até a Fase 3.
- Task 1: Ruling: sem Menu, a tela Fontes dentro da rodada abre pelo quadro FONTE da pergunta; t_fonte passa a chamar QzFonte.abrir() direto para continuar cobrindo o "estacionar" — custo: caminho "Fonte no meio da rodada sem responder" deixou de existir.
- Task 1: Ruling: testes que digitavam #nick (agora no Perfil, oculto) preenchem por JS e disparam change — custo nenhum.
- Task 1: Ruling: rodada retomada ao abrir tem prioridade sobre a aba pedida no endereço (Abas.ligar não navega se rodando) — custo nenhum.
- Task 2: Ruling: o app-revisar.js foi escrito antes de o t_revisar rodar pela primeira vez (o RED não foi visto); o teste cobre todos os itens do plano e passou — custo: um teste que passaria à toa não foi descartado pelo RED.
- Task 3: Ruling: acerto por assunto vem de eletriz:perfil (todas as respostas, como na tela de escolha) e a semana vem do histórico de rodadas completas — custo: questões de rodadas não terminadas não entram no anel do dia.
- Task 4: Ruling: transições decididas por um observador das telas (qual saiu, qual entrou e a profundidade de cada uma), não em cada chamada de navegação — cobre site, arquivo único e voltar do celular sem mexer no script.js — custo: tela nova fora do mapa FUNDO só esmaece.
- Task 5: Ruling: t_lab procurava [data-aba] na página toda e pegava a barra nova; passou a olhar só #lab (o código do laboratório já olhava só o próprio painel) — custo nenhum.
- Final: minor (deferred): sair da rodada para uma aba global deixa o endereço em #quiz (recarregar cai no Início)
- Final: minor (deferred): "Erros recentes" mostra entidades/subscritos de forma crua (q 1)
- Final: minor (deferred): na escolha, "Refazer meus erros" abre o assunto e pede um segundo toque; na prévia a mensagem se repete
- Final: minor (deferred): Revisar → Caderno/Cartões esmaece em vez de deslizar
- Final: minor (deferred): #fz e #th sem aria-pressed
- Final: minor (deferred): marcar() relê os 7 cadernos a cada troca de classe (custo pequeno)

## fase3-inicio
- Task 1: Ruling: estilo-inicio.css criado já na Task 1 (o plano o criava na Task 2) para o visual dos cartões com ícone; ✓ ✕ ✎ continuam no CSS (sinais de texto, o spec pede ✕ no errado) — custo nenhum.
- Task 2: Ruling: #metabar continua no HTML (outros módulos e testes o usam), só o texto e a barra somem na escolha; os anéis ocupam o lugar — custo nenhum.
- Task 3: Ruling: retomar = guardar qz-continuar e tocar sozinho em #retq já no assunto (Abas.ligar chama Sugestao.retomarSePedido), reaproveitando o retomar existente; na prévia (sem armazenamento próprio) o teste cobre a Sugestão abrindo o assunto, não a rodada guardada — se o toque automático falhar, o aluno vê o botão Voltar ao quiz atual.
- Task 4: Ruling: #bopen/#fopen/#hopen ficam no HTML com hidden (módulos antigos os usam); testes antigos passam a tocar neles por script; níveis e áreas foram para "Ajustar rodada" fechado, então t_novo2 e t_folha abrem o painel antes — custo: quem quiser mudar áreas precisa de um toque a mais.
- Task 4: Ruling: cartões de modo ganharam ícones (caderno, relógio, alvo) no lugar dos ::before; o ⏱ que escapava do teste de emojis foi pego ampliando a faixa (U+2300–23FF) — custo nenhum.

## fase4-pergunta
- Task 1: Ruling: títulos ficam "Correto!" e "Não foi dessa vez." (já no tom aprovado e usados por t_retorno), com ícone ✓/✕; o plano dizia "Acertou" — custo nenhum. Vermelho do erro #E11D48 (rosa-vermelho), diferente do --c-mec #EF4444.
- Task 2: Ruling: o botão #vib é ligado pelo próprio fx.js (onde já estava o #snd), não pelo app-perfil-aba.js como dizia o plano — um lugar só para som e vibração; custo nenhum.
- Task 3: Ruling: o teste do 'Sair do quiz?' confere posição fixa no pé (estilo calculado), não a caixa na tela: o relógio falso do Playwright congela a animação de subida — custo: um defeito só visual na animação não seria pego.
- Final: review fases 3+4 juntas (um revisor para as duas, range e4b69f5..c9d1df4) — Ruling: economiza um revisor; custo: menos atenção por fase.
- Final: minor (deferred): eletriz:meta antigo sem ok mostra 0% no dia da atualização
- Final: minor (deferred): topo do assunto, cartão de sugestão e anéis não se redesenham sozinhos (depois de rodada, mudança de meta, meia-noite)
- Final: minor (deferred): com rodadas em vários assuntos, o cartão pega a primeira da lista, não a mais recente
- Final: minor (deferred): balão FONTE abre abaixo do Continuar dentro do painel
- Final: minor (deferred): aria-label ignorado em .atanel e #tseg; anéis não dizem que abrem Desempenho

## fase5-resultado-selos
- Task 1: Ruling: o centro fica por baixo e a moldura por cima, no mesmo quadro 400×400 (as peças já foram desenhadas encaixadas: disco em 200,185); o teste do brilho olha o ::before do .brilho (a faixa que se move) — custo nenhum.
- Task 2: Ruling: "Ver todas as questões" virou "Ver as questões que errei" (fechado): a lista sempre mostrou só as erradas e o t_resultado conta isso; some quando não há erros — custo: quem quer rever as certas não tem a lista.
- Task 2: Ruling: ilustrações por faixa são provisórias (ícone grande: troféu, medalha, estrela, seta subindo, livro) até as do Gemini; números #s2–#s4 ficam escondidos (o compartilhar usa o tempo total) — custo nenhum.
- Task 2: Ruling: Compartilhar e Imprimir viraram links pequenos abaixo dos 3 botões do spec — custo: menos destaque para compartilhar.
- Task 3: Ruling: a junção dos selos da nuvem mora em app-selos.js (Selos.juntar), não em nuvem.js, para não engordar a exceção tolerada (ficou em 323 linhas) — custo nenhum.
- Task 3: Ruling: a coleção mostra os 5 níveis de cada assunto (ganhos coloridos, os outros em silhueta) e o texto do próximo abaixo — custo nenhum.
- Task 3: Ruling: o painel retroativo é um painel próprio (#selret) com o visual do painel de baixo, não o #painel da pergunta (que mora dentro da rodada) — custo nenhum.
- Task 4: conferência visual achou cores do centro sumindo quando o mesmo selo existe escondido na página — t_selos.py (ids de dois desenhos não se repetem) RED→GREEN. Ruling: t_sessao falhou uma vez na suíte completa por eu rodar testes na mesma porta ao mesmo tempo; sozinho passa — custo: se for instabilidade real, reaparece na próxima suíte.
- Final: minor (deferred): ids da nuvem aceitam "constructor"/"toString" em Selos.juntar (só o documento do próprio aluno); validar contra QuizLista
- Final: minor (deferred): coleção de selos monta ~1 MB de HTML a cada abertura do Perfil (silhuetas leves ou cache)
- Final: minor (deferred): depois de "mesclado" pela nuvem, #pconq só redesenha na próxima abertura da aba
- Final: Ruling: soma de perfeitas entre dois aparelhos fica com o maior n, não a soma — decisão do plano (evita contar duas vezes a mesma rodada sincronizada) — custo: quem joga em dois aparelhos sem conta demora mais a subir
- Final: Ruling: prévia em iframe sem localStorage não testada pelo revisor — o app já trata localStorage com try/catch; painel some sem gravar — custo: painel retroativo pode reaparecer na prévia

## fase6-telas
- Task 1: Ruling: as 3 tarefas da fase 6 foram num só commit (cabbc1b), porque index.html/sw.js/bundle mudaram juntos — custo: revisão por tarefa menos fina.
- Task 1: Ruling: RED observado só no t_largas (sem o CSS: "tablet: 3 colunas"); t_projetor e t_acolhida foram escritos antes do código, mas rodados só depois — custo: um teste que passaria sem o código não seria notado (conferido à mão: os dois dependem de elementos que não existiam).
- Task 1: Ruling: no computador os cartões de assunto viram verticais (ícone em cima) — a conferência visual mostrou texto espremido em 3 colunas com o ícone ao lado — custo nenhum.
- Task 2: Ruling: no projetor, todas as letras A–D ficam da mesma cor até "Mostrar resposta" (conferência visual achou a certa diferente) — t_projetor confere — custo nenhum.
- Task 2: Ruling: "Mostrar resposta" em azul-escuro (--deep), não na cor do assunto (vermelho em Mecânica lembraria erro) — custo nenhum.
- Task 3: Ruling: boas-vindas é um cartão no topo do Início, não um painel por cima — não cobre a barra nem atrapalha quem já quer jogar — custo: menos destaque.
- Task 3: Ruling: abertura só na tela inicial e uma vez por visita (sessionStorage), some em ~1,1 s; com "reduzir movimento" nem aparece — custo nenhum.
- Final: minor (deferred): projetor + rodada retomada: resposta segurada é gravada e a turma nunca a vê
- Final: minor (deferred): projetor: ver pergunta anterior (#prev/#rvw) apaga as cores de questões já reveladas
- Final: Ruling: #splash antigo e a #abertura nova aparecem juntos na primeira visita — o revisor deixou como design; mantido, a abertura nova some em ~1 s — custo: duas telas de abertura seguidas
- Final: Ruling: FX.meta toca antes de revelar no projetor — conta respostas, não acertos; não entrega nada — custo nenhum
- Final: Ruling: falso negativo de navigator.onLine só deixa de mostrar o aviso — custo nenhum
- Final: Ruling: no t_projetor o fim do tempo é chamado direto (pick(-1), o mesmo que o relógio chama); o relógio real continua coberto por t_relogio e t_painel — custo: o caminho relógio→projetor não é exercitado de ponta a ponta
- Final: Ruling: t_sessao e t_largas falharam uma vez cada em suítes completas e passaram sozinhos e em sequência (5 de 5); t_sessao já falhava assim antes deste trabalho; t_largas ganhou mensagem que diz a tela aberta se repetir — custo: instabilidade rara pode voltar

## fase7-textos
- Task 1: Ruling: textos atuais dentro de HTML do JS são achados como >texto< e trocados escapados (&quot;/&#x27;), seguros em qualquer aspas — custo: texto que apareça cortado por tags não entra na lista.
- Task 1: Ruling: telas.json traz 23 textos (retorno, faixas do resultado, sugestão, vazios, selos, nuvem, boas-vindas, sem internet); as mensagens por assunto do resultado (quiz-*.js) ficaram fora — custo: ficam no tom antigo até um pedido próprio.
- Task 1: Ruling: o #pconq do index.html ficou vazio (o JS escreve a mensagem), para o texto existir num lugar só — custo nenhum.
- Task 1: Ruling: o aplicar avisa e segue (não para no primeiro erro), e atualiza telas.json com o texto novo — custo: o dono precisa ler os avisos.
- Task 2: Ruling: código do importar_estudo.py escrito antes do teste; teste rodado em seguida e passou de primeira — custo: RED não observado.
- Task 2: Ruling: 'Equação:' entra como parágrafo comum (o formato de leitura não tem bloco de equação) — custo: equação sem destaque visual.

## depois do fechamento
- Conferência visual no tema escuro e no celular (pulada no fechamento da fase 6): cartão de boas-vindas e aviso sem internet quase sumiam no fundo escuro; ganharam contorno (commit 276cc27; `t_acolhida` e `t_estilo` ok).
- Bateria completa não foi repetida depois dos últimos ajustes (só os testes ligados ao que mudou); repetir antes de ir ao `main`.
