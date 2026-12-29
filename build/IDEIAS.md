# Ideias para o futuro

## ~~Painel do professor~~ — feito em 25/12/2026 (app separado `painel-professor/`)
> Decisão do dono em 24/12/2026: substitui a exportação de questões (JSON) e o planejamento do Kahoot. O dono vai construir o painel do professor dentro do app; conversar o desenho com ele antes de codar.

- Próximos passos possíveis (só com pedido do dono): atividades e simulados por código, importar por arquivo (como na Matemática) para quem não tem internet, mostrar no painel os temas de cada assunto.

## App de estudo (ideias do app de Matemática 9º ano) — plano guardado em 29/12/2026
> Pedido do dono: deixar de ser só quiz e virar app de estudo (o aluno aprende no app, não só testa). Fonte: repositório `jrsousa12/Matematica` (`app-matematica-9ano/js/motor` e `ui`). Já temos: caderno de erros e cartões (Revisar), textos para ler, meta/sequência/selos, sugestão do dia, folha para imprimir, LAB, painel do professor.
1. **Lição em telas** (feito em 29/12/2026 em Eletrodinâmica, 10 lições; faltam os outros assuntos): telas curtas "ideia", "exemplo resolvido" (fácil → do dia a dia), "atenção" (erro comum), "exercício guiado" e resumo no fim. Ref.: `motor/licao.js`, `ui/licao-telas.js`.
2. ~~**Página do tema**~~ (feito em 29/12/2026: `app-tema.js`; domínio = acerto em todas as respostas do tema, decisão do dono) (área): domínio = acerto nas últimas 10; caminhos Aprender (lição), Lembrar (ficha-resumo) e Treinar. Ref.: `ui/habilidade.js`, `motor/dominio.js`.
3. ~~**Missão do dia planejada**~~ (feito em 29/12/2026: `app-missao.js`; 8 questões = 6 do tema + até 2 de revisão): novas + revisão, dificuldade sobe e desce; tela curta "Hoje: tema · 8 questões · revisão de 2". Ref.: `motor/missao.js`, `ui/antes-missao.js`.
4. ~~**Revisão espaçada**~~ (feito em 29/12/2026: `app-espacada.js`; "Revisão de hoje" no cartão da missão): erro volta em 1 dia; acerto avança 3 → 7 → 21 dias e sai da fila. Ref.: `motor/revisao.js`, `motor/caderno.js`.
5. ~~**Ajuda no erro**~~ (feito em 29/12/2026: `app-ajuda.js`; resolução = explicação já existente em passos): nova tentativa com pista (motivo da alternativa marcada, sem dar a certa) e resolução passo a passo. Ref.: `ui/nova-tentativa.js`, `motor/passos.js`.
6. ~~**Reforço automático**~~ (feito em 29/12/2026 como "Missão extra", `app-reforco.js`, nos 7 assuntos): abaixo de 50% num tema → lição curta + 5 questões fáceis. Ref.: `motor/recomposicao.js`.
7. ~~**Para lembrar**~~ (feito em 29/12/2026: fichas de fórmulas nos 7 assuntos, colinha = botão "Colinha", busca `app-busca.js`, glossário `app-glossario.js` em Eletrodinâmica): colinhas (todas as fichas-resumo), glossário sublinhado na lição, busca "O que você quer rever?". Ref.: `motor/colinhas.js`, `motor/glossario.js`, `motor/busca-estudo.js`.
8. **Véspera da prova**: ficha-resumo → treino dos erros → simulado curto (datas das provas pelo professor). Ref.: `ui/vespera.js`, `motor/prova.js`.
- Menores: curiosidade do dia, "Ouvir o texto" (`motor/fala.js`), mini-simulado da semana, resposta escrita corrigida no painel (`motor/abertas.js`).
- Fora por ora: loja, moedas, baú, cartas, chefão, mascote (motivação, não estudo).
- Atenção: itens 1 e 2 pedem conteúdo (lição com exemplos e "atenção" por área); conferir a física de cada lição.

## Outras
- ~~Fontes em português do Brasil na lista FONTE (Toda Matéria, InfoEscola, GREF) depois de conferir cada endereço.~~ (feito em 16/12/2026: quadro principal com Toda Matéria, InfoEscola, GREF e PhET pt_BR; endereços conferidos).

## Dica: atividade em sala (simulado em PDF ou Kahoot) — ideia futura
Gerar a partir do banco um simulado em PDF com gabarito, ou exportar uma seleção de questões para um Kahoot (o conector Kahoot já funciona). Não implementado; fica como ideia futura (item 3 passou para cá em 17/12/2026, a pedido do dono).

## Melhorias de economia (mesma receita do kit/moldes de animação; ordem indicada: 2, 1, 3)
> Item 2 feito em 14/11/2026: `testes.py --mudou` (regras em `build/testes_mudou.py`) e ajudante `build/navegador.py`.
1. ~~**Distratores automáticos (cálculo):**~~ (feito em 14/11/2026: `novas.py distratores`) o motor gera as 3 alternativas erradas a partir de erros típicos (unidade não convertida, potência de 10, divisão invertida, T final no lugar de ΔT), já com a frase do `x` e a conta conferida. Módulo novo `novas_distratores.py` + teste em `t_novas.py`.
2. ~~**Testes só do que mudou:**~~ (feito) `testes.py --mudou` lê `git diff` e roda só os `t_*.py` ligados aos arquivos alterados (~1–3 min em vez de ~15); o completo fica para o fim da tarefa. Ajudante comum de navegador para os testes (28 arquivos repetem a abertura do Chromium).
4. ~~**Motores de cálculo e teoria calibrados por área:**~~ (feito em 14/11/2026) um motor de cada tipo para todas as áreas + ficha por área (`build/fichas/<quiz>.json`): erros de conta típicos (período × frequência, °C sem kelvin, d² esquecido, raio × diâmetro, f = R/2...) e ideias erradas comuns dos alunos. Teoria: `novas_teoria.py` e comando `novas.py teoria`.
3. ~~**Figuras estáticas:** peça de gráfico com eixos no kit; criar o motor.~~ (feito em 29/12/2026: `N.escala/N.eixos/N.traco`, `build/grafico.py`).

## Importar questões de Word (docx) — retomar a partir de 20/11/2026 (apresentação do projeto)
> Conversa de 14/11/2026. Nada implementado; só o plano.
- **Medição do banco (14/11):** 717 questões, 563 (79%) com animação; ~571 caracteres ≈ 180 tokens por questão; animação ≈ 200 tokens (manual) ou ≈ 100 (motor).
- **Estimativa p/ 1000 questões:** criar do zero ~2–6 milhões de tokens (conforme animação); pelo motor ~1–2 milhões; **docx + conversor ~20–50 mil** (quase tudo para criar o conversor, uma vez só).
- **Ideia central:** um script Python (`python-docx`, já instalado) converte o Word direto para o formato do banco, sem as questões passarem pelo Claude, que só lê o relatório de erros. Planilha (xlsx/Google Planilhas) é alternativa ainda mais simples.
- **Modelo fixo no Word:** `1. enunciado` / `a) … d)` / `Gabarito:` / `Dica:` / `Explicação:`; assunto e nível pelo título da seção (ex.: `## Eletrodinâmica – nível 1`). Explicação de cada alternativa errada (`x`) escrita pelo professor sai de graça; se o Claude completar, ~50 tokens/questão.
- **Imagens (modelo misto):** o conversor salva toda imagem como arquivo (`img/<id>.png`, ~0 token); exige ajuste pequeno no quiz (`script.js` só usa SVG via campo `f`) e no `sw.js`. Só as marcadas `[redesenhar]` viram SVG no estilo da plataforma (~2–3 mil tokens cada; leve e com modo escuro).
- **Cuidados:** fórmulas do editor de equações do Word dão mais trabalho (texto simples é melhor); texto dentro de imagem (escaneada) não é lido pelo conversor.
- **Ampliação (14/11/2026, pedido do dono):** ler também **PDF** (extrair imagens com biblioteca a instalar, ex.: PyMuPDF); e **catálogo de peças reaproveitáveis**: cada `[redesenhar]` vira peças no kit (`figuras-anim-kit.js`) + registro em catálogo, para figuras parecidas futuras saírem com poucas centenas de tokens. Vetorização automática (decalque) descartada: pesada, feia e sem modo escuro.
- **Feito (25/12/2026):** motor `build/converter.py` (ver `CLAUDE.md`, seção 8). Falta: catálogo de peças para as figuras `[redesenhar]` (item 5).
- ~~Próximo passo (17/12/2026):~~ criar o motor do conversor (item 4 das próximas tarefas do `CLAUDE.md`): montar plano curto (arquivos, modelo do Word/PDF, catálogo de peças, teste) e validar com o dono antes de codar.

## Modo online (turma conectada) — sem data
> Conversa de 15/11/2026. Só ideia; nada decidido. Base possível: `nuvem.js` (Firebase, já opcional).
- **Ganhos:** professor vê resultado por aluno e as questões mais erradas; ranking da turma; partida ao vivo em sala; progresso salvo em qualquer aparelho; tarefa de casa por link com prazo.
- **Custos:** login e dados de alunos menores (LGPD); depende da internet da escola (o modo sem internet continua); limites/custo do Firebase; partida ao vivo é a parte mais trabalhosa.
- **Caminho sugerido:** ao vivo em sala → usar a exportação para o Kahoot (tarefa 2) em vez de construir; acompanhamento por aluno → depois, sobre o `nuvem.js`, com plano aprovado pelo dono.
