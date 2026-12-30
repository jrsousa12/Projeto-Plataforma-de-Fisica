# Diretrizes de Eficiência de Contexto e Tokens

> Gerado por `build/gerar_gemini.py` a partir do `CLAUDE.md` desta pasta. Não editar à mão:
> mude o `CLAUDE.md` e rode `python3 build/gerar_gemini.py`. As regras valem para os dois agentes.

Este projeto prioriza a economia de contexto e tokens. Toda interação deve seguir as regras abaixo para garantir que o plano de uso do Gemini não seja esgotado desnecessariamente. Estas diretrizes são de cumprimento obrigatório.

## 0. Contexto do Projeto

- **Stack**: site estático HTML/CSS/JS puro (PWA com `sw.js`), sem framework; Firebase opcional (`nuvem.js`). Ferramentas e testes de navegador em Python 3.12 + Playwright (`build/`); testes unitários e de integração em Vitest + jsdom (`npm test`, `tests/`). Publicado no GitHub Pages.
- **Comandos úteis**:
  - Build: `bash build/tudo.sh` (arquivo único, versão do cache, validação, README)
  - Testes: `npm test` (Vitest, segundos); `node validar-banco.js` (rápido); `cd build && python3 testes.py --mudou` (só o que mudou, durante a tarefa); `python3 testes.py` (todos, ~15 min, no fim)
  - Lint: `for f in *.js; do node --check "$f"; done` (só sintaxe; não há linter)
- **Convenções**:
  - Nomes e comentários em português; arquivos com prefixo por área (`perguntas-*`, `quiz-*`, `figuras-*`).
  - Novo quiz: registrar em `quizzes.js` e rodar `node validar-banco.js`.
  - Melhorias planejadas (lista numerada): `build/IDEIAS.md`; o que vem depois de cada uma: `NOTAS.md` (Pendências).
  - **Próximas tarefas (fazer nesta ordem; ao concluir, riscar aqui e anotar em `NOTAS.md`):**
    1. ~~Fontes em PT-BR na lista FONTE (Toda Matéria, InfoEscola, GREF), conferindo cada endereço.~~ (feito em 16/12/2026: quadro principal com Toda Matéria, InfoEscola, GREF e PhET pt_BR; endereços conferidos).
    2. ~~Painel do professor~~ (feito em 25/12/2026: app separado `painel-professor/`, lê da nuvem; falta o dono ligar o Firebase, ver `NOTAS.md`).
    3. ~~Simulado em PDF com gabarito, reaproveitando a seleção de questões do item 2.~~ (passou para ideias futuras em `build/IDEIAS.md`, a pedido do dono em 17/12/2026).
    4. ~~Conversor de Word (docx) e PDF + imagens~~ (feito em 25/12/2026: `build/converter.py`; o catálogo de peças segue no item 5).
    5. ~~Peça de gráfico com eixos no kit e motor~~ (feito em 29/12/2026: `N.escala/N.eixos/N.traco` no kit, `build/grafico.py`); falta redesenhar as imagens `[redesenhar]` quando o dono trouxer um Word com gráficos.
    6. ~~Absorver o app Ondulatória (`jrsousa12/App-Ondulat-ria`): etapas 1 a 5 (questões, textos para ler, tipos novos, laboratório com 6 abas, hoje dentro do LAB `app-lab-*.js`, opcionais decididos), `t_lab.py` e avisos da etapa 1~~ (concluído em 30/12/2026).
    7. App de estudo (plano guardado em `build/IDEIAS.md`, "App de estudo", 8 itens do app de Matemática): item 1 (lição em telas) feito em Eletrodinâmica com as 10 lições; itens 2 (página do tema), 3 (missão do dia), 4 (revisão espaçada), 5 (ajuda no erro) e 6 (missão extra = reforço automático) em todos os assuntos; item 7 (fichas de fórmulas, colinha, busca e glossário) feito (29/12/2026); item 8 (véspera da prova) feito (30/12/2026); plano de 8 itens completo; lições e glossário também em Eletrostática (7 temas), Mecânica (11 temas), Termologia (5 temas), Óptica (7 temas), Fluidos (6 temas) e Ondulatória (10 temas) (30/12/2026): todos os assuntos têm lições e glossário; todo tema tem 8+ questões (46 novas, 30/12/2026); falta o dono testar no celular e revisar no Gemini.
    - Só o dono: atualizar o endereço do `origin` (`Projeto-Plataforma-de-Fisica`) e, no Claude Code, rodar `/fewer-permission-prompts`.
  - Animações: antes de criar ou editar, ler `build/GEMINI.md` (molde → reaproveitar → kit `figuras-anim-kit.js`; nunca recopiar peças).
  - `sw.js` (versão do cache e `VERSAO`), `versao.json` e a tabela do README são gerados por `build/versao.py` e `build/gerar_readme.py`; não editar à mão.
  - `GEMINI.md` (raiz e `build/`, para a Antigravity) é gerado do `CLAUDE.md` por `build/gerar_gemini.py`: não editar à mão; mudar o `CLAUDE.md` e rodar o script (o CI confere).
  - Público: o dono é professor e não programa; explicar em português simples.
  - **Foco** (pedido do dono, 24/12/2026): aqui é só o app de física; nunca citar nem lembrar o app Ondulatória sem o dono pedir.
  - Protocolo de tokens reutilizável: `/protocolo-token` (`.agents/workflows/protocolo-token.md`; receitas em `.claude/skills/protocolo-token/`); em outros projetos, buscar daqui.
  - **Sempre atualizar este `GEMINI.md`** (pedido do dono) ao concluir uma tarefa, criar motor, arquivo ou regra nova; depois rodar `build/gerar_gemini.py`.
  - **Idioma**: responder sempre em português do Brasil (PT-BR), inclusive resumos, avisos e mensagens de commit.

> Mantenha esta seção curta. Regras específicas de domínio vão nos `GEMINI.md` dos subdiretórios.

---

## 1. Regra de Ouro: Modularização e Limite de Tamanho de Arquivo

- **Limite de Linhas**: Nenhum arquivo de código deve exceder **300 linhas**. O ideal é manter os arquivos abaixo de **200 linhas**.
- **Ação Corretiva**: Se, ao ler um arquivo, você detectar que ele excede esse limite, sua primeira tarefa deve ser **propor um plano de modularização**, dividindo-o em arquivos menores com responsabilidades únicas, antes de fazer qualquer outra edição.
- **Arquivos de Dados**: os bancos `perguntas-*.js` têm poucas linhas, mas muito longas (até ~130 KB). Para eles o limite de linhas não se aplica e o critério é o tamanho. Nunca leia nem faça `grep` num banco (a linha inteira vem junto): use `python3 build/questao.py ID` (mostrar), `--busca texto` e `ID campo=valor` / `campo:=json` (alterar). O mesmo vale para `figuras-animq-auto-dados.js` (gerado por `build/novas.py`).
- **Exceções Toleradas** (pouco acima de 300 linhas; dividir só se a tarefa exigir mexer muito neles): `editor.js`, `nuvem.js`, `figuras-animq-eletro.js`, `figuras-animq-fluidos2.js`.
- **`script.js` (~705 linhas)**: exceção tolerada por decisão do dono (13/11/2026). É o núcleo do quiz (início da rodada, `show`/`pick`, `finish`, níveis), muito ligado entre si; não dividir sem pedido do dono. Ao editar, leia só o trecho necessário.
- **Motor de questões (`build/novas.py`)**: só os comandos; o resto fica em `build/novas_*.py`, um assunto por arquivo (`unidades`, `checagens`, `fonte`, `animacao`, `moldes`, `conceito`, `distratores`, `teoria`, `fichas`, `comum`). Calibração por área: `build/fichas/<quiz>.json` (dados, não código). Novidade vai no módulo do assunto; teste em `build/t_novas.py`.
- **Visual (`style.css` + `estilo-*.css`)**: a ordem dos `<link>` decide qual regra vale; não reordenar. Arquivo `.css` novo: `index.html`, `editor.html` e `sw.js`. Por último: `estilo-fontes.css` (fontes embutidas em `fontes/`) e `estilo-tokens.css` (cores e fontes da identidade; vale por cima das antigas). Sem paletas (identidade única).
- **Visual premium** (no ar desde 24/12/2026, aval do dono): design `docs/superpowers/specs/2026-12-24-visual-premium-design.md`; um plano por fase em `docs/superpowers/plans/`. As 7 fases feitas (24/12/2026); próximos passos e pendências em `NOTAS.md`; decisões em `docs/superpowers/decisoes-visual-premium.md`. Falta o dono testar a versão de teste e trazer os textos do Gemini (fase 7). Junção com o trabalho do `main` feita e publicada (24/12/2026; decisões em `NOTAS.md`).
- **Novas Funcionalidades**: Ao criar novas funcionalidades, já as estruture em módulos pequenos, seguindo o princípio da responsabilidade única.

## 2. Hierarquia de Contexto (GEMINI.md)

- **Estrutura de Dois Níveis**:
  - **`GEMINI.md` (Raiz)**: Contém apenas regras globais, comandos de build e convenções de projeto.
  - **`GEMINI.md` (Subdiretórios)**: Crie arquivos `GEMINI.md` em subpastas chave (ex: `src/api/`, `src/db/`) com as convenções específicas daquele domínio. O agente deve carregar apenas o arquivo da raiz + o do subdiretório em que está trabalhando.
- **Concisão Máxima**: Mantenha cada arquivo `GEMINI.md` o mais curto possível. Use bullets e seções com cabeçalhos Markdown. Evite parágrafos longos e prosa desnecessária.
- **Exceções Locais**: Se um subdiretório tiver arquivos naturalmente maiores (ex: schemas de banco), registre a exceção no `GEMINI.md` daquele subdiretório, não na raiz.

## 3. Estratégia de Edição e Leitura de Código

- **Prefira Edições Cirúrgicas**: Sempre que possível, edite o arquivo existente usando as ferramentas de edição de linha, em vez de reescrevê-lo por completo. Isso evita a geração de tokens desnecessários.
- **Leitura Sob Demanda**: Não leia arquivos inteiros de forma indiscriminada. Leia apenas os arquivos (ou trechos) diretamente relevantes para a tarefa atual, usando busca (`grep`) e leitura por intervalo de linhas. O usuário pode indicar arquivos com `@nome_do_arquivo`. Evite varrer o projeto em busca de contexto que não será usado.
- **Plano Antes do Código**: Para tarefas complexas, descreva o plano em passos lógicos (ou um diagrama simples) e valide com o usuário antes de tocar nos arquivos. Isso reduz drasticamente o consumo de tokens em retrabalho.
- **Motores para tarefas repetitivas**: se uma tarefa se repete (gerar, converter, conferir ou corrigir em lote), criar um script (motor) que a faça, em vez de refazê-la à mão a cada vez; depois, só rodar o motor e ler o resumo da saída. Ex.: `build/novas.py` (lista na seção 8).

## 4. Higiene de Comandos e Saída de Terminal

- **Silencie Comandos Barulhentos**: Ao executar comandos de teste, build ou qualquer outro que gere muita saída, utilize flags de silêncio (ex: `--silent`, `-q`) ou redirecione a saída para filtrar apenas o essencial (ex: `| grep -E "(FAIL|PASS|Error)"`).
- **Limite de Output**: A saída de ferramentas e comandos deve ser a mais concisa possível para não inundar o contexto.

## 5. Protocolo de Sessão (Lembretes)

- **Troca de Tarefa**: Se o usuário solicitar uma tarefa completamente não relacionada à anterior, lembre-o de abrir uma conversa nova para zerar o contexto e economizar cota.
- **Tarefa Longa (Mesmo Assunto)**: Se a conversa sobre uma mesma tarefa estiver muito longa, sugira abrir uma conversa nova, levando um resumo curto das decisões e dos arquivos alterados.

## 6. Protocolo de Monitoramento de Contexto (Vigia)

Você é responsável por monitorar ativamente o crescimento do contexto durante a sessão. Aja como um parceiro atento: avise no momento certo, sem interromper o fluxo à toa.

### Quando alertar
- Ao perceber que um arquivo em edição se aproxima ou ultrapassa **300 linhas**.
- Quando a conversa sobre uma mesma tarefa ficar longa e o histórico começar a acumular muita informação repetida ou já resolvida.
- Quando notar que está relendo arquivos ou trechos que já leu nesta sessão sem necessidade.
- Quando a mesma tarefa for feita à mão pela 2ª ou 3ª vez (propor um motor, seção 8).

### Como alertar
- Seja breve e direto. Nada de parágrafos longos.
- Explique o motivo em uma frase: o que está crescendo e por quê isso importa.
- Sugira a ação mais adequada para o caso:
  - **Mesma tarefa, conversa longa** → conversa nova com um resumo curto.
  - **Tarefa concluída ou mudança de assunto** → conversa nova.
  - **Arquivo grande demais** → pausar a edição e propor modularização antes de continuar.

### Exemplo de alerta
> "O arquivo `auth.ts` está com 340 linhas. Antes de continuar editando, sugiro pausarmos e modularizá-lo em `auth/login.ts`, `auth/session.ts` e `auth/validation.ts`. Posso propor a divisão?"

### Regra de ouro
Nunca prossiga editando um arquivo acima do limite sem antes **perguntar** se o usuário quer modularizar ou continuar mesmo assim. A decisão final é sempre do usuário.

---

## 7. Manutenção deste Arquivo

- Este `GEMINI.md` deve permanecer **abaixo de 200 linhas**. Se crescer além disso, mova seções específicas para os `GEMINI.md` dos subdiretórios.
- Revise este arquivo a cada mudança estrutural relevante no projeto (nova stack, novo módulo, novo fluxo de build).

## 7.5. Registro da sessão atual (23/12/2026)

- **Bug corrigido em `app-escolha.js`**: o loop `QuizLista.lista.forEach(function (q) {` sobrescrevia a variável `q` do parâmetro da URL (`?q=mec`), impedindo `go(q)` de receber o id correto. Renomeado para `qz`. A função `carregar(id)` foi simplificada para não depender de `QuizLista.carregar` (scripts já estão no `index.html` via `<script>`). Confirme limpar o cache do navegador antes de testar `http://localhost:8000/?q=mec`.
- **Arquivos não versionados revisados e commitados**: `build/debug_quiz.py`, `build/test_regex.py`, `correcoes_loteC.json`, `REGISTRO-SESSION.md`, `check_js.cjs`.
- **Commit publicado**: `b137a52` (38 arquivos, `main` → `origin/main`).
- **Tela inicial vazia corrigida (23/12/2026, Claude Code)**: `estilo-abas.css` escondia todo `.tab-content` (a lista de assuntos e o resultado sumiam). Agora os blocos não escondem nada (`display: contents`); quem mostra telas continua sendo o `openOnly` do `script.js`. (`app-navegacao.js` saiu na junção com o visual novo, 24/12/2026: navegação só pela barra de 4 abas.) `app-escolha.js`: voltaram `BancoExtra.registrar` e `ls("pal")`, saiu a mensagem falsa "Quiz desconhecido". `package.json` sem `"type": "module"` (quebrava `build/*.py` e `tudo.sh`); `validar-banco.js` voltou a `require`. Teste: `build/t_abas.py`.

### Plano de 23/12 — situação (30/12/2026)

- Feito: testes Vitest de `nuvem.js`, `quizzes.js`, `sw.js`, `app-escolha.js`, `editor.js` e `app-lab-*`; `app-telas.js`, `app-perfil.js` e `app-relatorio.js` com 100% das linhas; contas puras da véspera e da revisão espaçada no Vitest (`tests/unit/vespera-espacada.test.ts`); `GEMINI.md`, README e `npm test` em dia.
- Falta só o dono: testar `?q=mec` no navegador (item 1).
- Retomar a rodada guarda os números sorteados da questão atual (`gq` na sessão, `script.js`): `t_sessao.py` deixou de falhar.

## 8. Motores e Automações

Motor = script que faz o trabalho pesado e devolve só um resumo curto. Criar quando a tarefa se repete; propor ao dono antes (plano aprovado) e manter cada motor pequeno (seção 1). Usar o que já existe antes de ler arquivos:

- **Build único**: `build/tudo.sh` (monta, versiona, valida, gera catálogo e README).
- **Validador/auditor**: `node validar-banco.js`; `python3 build/novas.py auditar --estrito`.
- **Gerador de questões**: `build/novas.py` (fonte, cálculo, unidades, distratores, teoria, animação); fichas por área em `build/fichas/`.
- **Moldes e kit**: `figuras-anim-kit.js` + moldes (`build/GEMINI.md`); nunca recopiar peças.
- **Catálogo**: `build/CENAS.md` (gerado por `build/catalogo_cenas.js`): achar cena sem abrir `figuras-animq-*.js`.
- **Questão única**: `build/questao.py` (mostrar, buscar e alterar uma questão sem abrir o banco).
- **Ícones**: `build/gerar_icones.py` (Lucide → `icones.js`; nomes em `build/icones.json`); usar `Icone('nome')` no JS e `<span data-ic="nome">` no HTML; nada de emoji na interface. Teste `build/t_icones.py`.
- **Fontes e selos**: `build/baixar_fontes.sh` (fontes OFL); `build/selos/gerar_centros.py` (centros dos selos em SVG; molduras em `build/selos/`); `build/gerar_selos.py` junta as 12 peças em `selos.js` (gerado, uma linha longa: não ler).
- **Selos e resultado**: `app-selos.js` (contagem em `eletriz:selos`, `Selos.svg/registrar/estado/juntar`), `app-conquistas.js` (Conquistas no Perfil, painel retroativo); visual `estilo-selos.css`, `estilo-resultado.css`; testes `t_selos.py`, `t_conquistas.py`, `t_resultado.py`.
- **Abas da barra**: `app-abas.js` (`Abas.mostrar/ir/aoMostrar/ligar`; transições) + uma tela por arquivo: `app-revisar.js`, `app-desempenho.js`, `app-perfil-aba.js`; visual em `estilo-abas.css`; testes `t_abas.py`, `t_revisar.py`, `t_desempenho.py`.
- **Tela inicial e do assunto**: `app-aneis.js` (3 anéis; `Meta.hoje()` com acertos do dia), `app-sugestao.js` (Continuar/Sugestão do dia), `app-assunto.js` (topo do assunto); tela do assunto em blocos Hoje / Estudar / Praticar + `#prof` "Para o professor" fechado (lista e projetor) (30/12/2026); nome do app: "Física"; visual em `estilo-inicio.css`; testes `t_aneis.py`, `t_sugestao.py`, `t_assunto.py`.
- **Tela da pergunta**: `app-painel.js` (painel de retorno que sobe; `Painel.abrir/fechar/nova`), `fx.js` (som ligado de início; vibração `eletriz:vib`, botão `#vib`), `app-relogio.js` (barra com segundos `#tseg`); visual em `estilo-pergunta.css`; testes `t_painel.py`, `t_som.py`.
- **Telas largas e acolhida**: `estilo-largas.css` (tablet e computador; regras do Modo projetor), `app-projetor.js` (`eletriz:proj`; resposta só em "Mostrar resposta", via `Painel.abrir` → `Projetor.segurar`), `app-acolhida.js` (abertura, boas-vindas `eletriz:bemvindo`, aviso sem internet); testes `t_largas.py`, `t_projetor.py`, `t_acolhida.py`.
- **Textos pelo Gemini**: `build/textos_telas.py` (`conferir`/`gerar`/`aplicar`; lista em `build/textos/telas.json`; texto novo de tela entra na lista) e `build/importar_estudo.py` (resposta → `leitura-<quiz>.js`; só grava com `--conferido`, depois de conferir a física); pedidos em `docs/gemini/`; teste `t_textos.py`.
- **Laboratório (LAB)**: `app-lab.js` (painel das 7 áreas; `AppLab.render/cleanup`) + um experimento por arquivo `app-lab-*.js` (`AppLabExperimentos.<id> = function(area){...; return limpar}`); Ondulatória lista os seus em `app-lab-ondulatoria.js` (inclui o Diário de sons, `app-lab-diario.js`); entra pelo botão Laboratório da tela do assunto; teste `build/t_lab.py`.
- **Textos para ler**: `leitura-<quiz>.js` (texto) no `#ler` da tela do assunto + `app-leitura.js` (marca Lida, "N de M lidas", "Terminei de ler", "Praticar este tema" = 5 questões das áreas da leitura; guarda `<prefixo>lidos`; Desempenho mostra "Textos lidos") + `leitura-areas.js` (áreas por leitura; assunto novo ganha a linha dele); teste `build/t_leitura.py`. A biblioteca "Textos explicativos" saiu (24/12/2026).
- **Importar de outro app** (formato trilhas): questões `build/importar_app.py` + `build/importar_app_dados.json` (tipos especiais viram múltipla escolha em `build/importar_tipos.py`; pula o já importado); textos `build/importar_leitura.py` (gera `leitura-<quiz>.js`, bloco "Textos para ler"; não editar à mão).
- **Painel do professor** (app separado, `painel-professor/`): lê da nuvem (REST, `painel-nuvem.js`) os alunos (`alunos/{uid}` com `codigo`) e as turmas (`professores/{uid}`); contas puras em `painel-calculo.js`; telas `painel-turmas/turma/aluno.js`; rotas em `painel-app.js`. O app do aluno guarda a alternativa marcada (`perfil[id][3]`, `Perfil.registrar(id, ok, letra)`). Desenho e plano em `docs/superpowers/`; testes `tests/unit/painel-*.test.ts` e `build/t_painel_professor.py` (simulador `build/mockfb.py`: professor `prof@teste`/`123456`).
- **Versão do app** (como no app de Matemática, 30/12/2026): `build/versao.py` guarda o número em `versao.json` e grava `VERSAO` no `sw.js` (mudou algo: +1 no último dígito; novidade grande: `versao.py --grande`); `app-versao.js` (`Versao.perguntar/faixa/conferir`: faixa fixa "Versão nova (X) pronta" com Atualizar, aviso "App atualizado para a versão X" uma vez, procura ao voltar e quando a internet volta, `#pversao` no Perfil; guarda em `eletriz:versao`); notificação opcional `app-notificacao.js` (botão `#notif` "Avisar versão nova" no Perfil, desligada de início; `eletriz:notif` + cache `fisica-avisos` que o `sw.js` lê e não apaga; o `sw.js` notifica na troca de versão se o app não está na frente; Android instalado: procura diária `periodicsync`); teste `t_versao.py`.
- **Instalar o app**: `app-instalar.js` (seção "Instalar o app" no Perfil, `#pinst`: botão do navegador, aviso de já instalado, dica do iPhone, tela cheia automática `eletriz:telacheia`), igual aos outros apps do dono; teste `build/t_instalar.py`.
- **Fontes de referência**: `fontes.js` (tela com cada área em bloco que abre e fecha; a atual vem aberta; botão Mostrar/Esconder todas); teste `build/t_fonte.py`.
- **Conferir fontes**: `python3 build/conferir_fontes.py` (todo link de `fontes.js` responde e é de site confiável).
- **Conversor Word/PDF**: `python3 build/converter.py prova.docx --quiz mec` → `build/novas/<quiz>_word_<data>.json` + conferência do `novas.py` (resumo com o nº da questão no Word); gravar com `novas.py aplicar`. Partes `converter_ler/modelo/monta.py`; modelo do professor `build/exemplos/modelo-word.docx` (gerado por `build/modelo_word.py`); figuras em `img/` (lista gerada `imagens.js`, lida pelo `sw.js`); `[redesenhar]` → `build/novas/redesenhar.md`. Teste `t_converter.py`.
- **Fichas de fórmulas**: `app-formulas.js` (botão `#formopen` "Colinha" em "Para estudar": resumo da lição + fórmulas por tema no painel `#licao`; `Formulas.html` também no "Lembrar" do tema) + conteúdo `formulas-<quiz>.js` (`window.FORMULAS.<quiz>[área] = {fonte, nota?, f: [{nome, eq, letras: [símbolo, o que é, unidade], uso}]}`; `_sem: [áreas]` = temas sem fórmula (história); " ; " no `eq` quebra a linha, escrito à mão, física conferida; registrar em `quizzes.js`); conferência e teste em `t_formulas.py`. O "Resumo rápido" saiu da tela (30/12/2026); `QZ.resumo` segue em uso (Colinha, busca, véspera, Lembrar).
- **Busca e glossário**: `app-busca.js` (botão `#buscaopen` "O que você quer rever?": temas, lições, fórmulas e `#ler`; `Tema.pagina/lembrar` abrem direto) e `app-glossario.js` (`Glossario.ligar` a cada tela da lição; termos em `glossario-<quiz>.js` = `window.GLOSSARIO.<quiz>` [{t, v: formas, cs?, d, fonte}], física conferida; registrar em `quizzes.js`); o botão `#formopen` virou "Colinha" (resumo + fórmulas, `app-formulas.js`); testes `t_busca.py`, `t_glossario.py`.
- **Véspera da prova**: `app-vespera.js` (contas puras `Vespera.faltam/fase/treino/simulado`) + `app-vespera-tela.js` (cartão `#vespera` abaixo do reforço: aluno marca data e temas em `<prefixo>prova` = {data, temas, feitos}; faltando 3 dias ou menos: ficha-resumo (resumo + fórmulas dos temas), treino dos erros (até 10: vencidas, erradas, nunca vistas), simulado curto (10 questões, 2 min cada; `app-relogio.js` usa `total()`); prova passada some; o `finish` chama `Vespera.terminou(order)`); teste `t_vespera.py`.
- **Missão extra (reforço automático)**: `app-reforco.js` (cartão `#reforco` abaixo da missão; `Reforco.planejar` = conta pura: tema com 5+ respostas e menos de 50% (`Tema.dominio`), o de menor acerto, evitando `Missao.temaHoje()`; 5 questões 1-1-2-1-1 (4 fáceis + 1 média), nunca vista/errada antes; revisão rápida = resumo da lição + `Formulas.html`, "Ver a lição completa"; sem nada disso vai direto às questões; uma por dia em `<prefixo>reforco`; o `finish` chama `Reforco.terminou(order)`; o aluno não lê "reforço"); teste `t_reforco.py`.
- **Ajuda no erro**: `app-ajuda.js` (modo estudo, 1º erro: motivo `q.x` + "Tentar de novo"/"Ver resolução", sem revelar a certa; `Ajuda.pode/segunda/oferecer`; ganchos no `pick` do `script.js`; a 2ª tentativa não conta); teste `t_ajuda.py`. Nos testes, `abrir(p)` desliga a ajuda (`window.__semAjuda`); só `abrir(p, ajuda=True)` a liga.
- **Revisão espaçada**: `app-espacada.js` (`Espacada`; fila `eletriz:revisao` = {id: [etapa, "AAAA-MM-DD"]}, etapas 1/3/7/21 dias; `Perfil.registrar` chama `Espacada.registrar`; caderno `<prefixo>book` entra uma vez, `<prefixo>revsem`); "Revisão de hoje" (até 10 vencidas) no cartão da missão; teste `t_espacada.py`. Não confundir com `app-revisao.js` (botão Anterior do modo estudo).
- **Passeio da 1ª vez**: `app-passeio.js` (`Passeio.precisa/mostrar`; 3 dicas: Missão, Temas, aba Revisar; `eletriz:passeio`; não aparece para aluno antigo nem no projetor); nos testes, `abrir(p)` o desliga (`window.__semPasseio`), `abrir(p, passeio=True)` liga; teste `t_passeio.py`.
- **Missão do dia**: `app-missao.js` (cartão `#missao` no alto do assunto; tema com lição não feita começa pela lição: "Lição + N questões", `Licao.de(quiz, área)` + `Licao.ui.abrir(l, voltar, depois)` → "Começar as questões"; `Missao.planejar` = conta pura: tema do dia = 1º não dominado, 6 do tema pela curva de dificuldade `q.n` + até 2 revisões nas posições 3 e 6; feita em `<prefixo>missao`; o `finish` do `script.js` chama `Missao.terminou(order)`); teste `t_missao.py`.
- **Página do tema**: `app-tema.js` (botão `#licopen` "Temas" em "Para estudar": lista dos temas com domínio Começando/Aprendendo/Quase lá/Dominado = acerto nas respostas do tema, `Tema.nivel`; página com Aprender, Lembrar = resumo da lição, Treinar = 5 questões); usa o painel `#licao` (`Licao.ui`); teste `t_tema.py`.
- **Lições em telas**: `app-licao.js` (aberta pelo Aprender da página do tema; telas ideia/exemplo/atenção/guiado/fim; feitas em `<prefixo>licoes`; "Praticar este tema") + conteúdo `licao-<quiz>.js` (todos os assuntos: `edin`, `eletro`, `mec`, `termo`, `optica`, `fluidos` e `onda`; `window.LICOES.<quiz>`, escrito à mão, física conferida e `fonte` anotada; registrar em `quizzes.js`) + `estilo-licao.css`; figura de lição: `grafico.py --chave NOME`; teste e conferência do conteúdo em `t_licao.py`.
- **Gráficos estáticos**: `python3 build/grafico.py ID desc.json` (descrição curta → `FIG["graf_<ID>"]` ligada à questão; `--conferir` só confere); dados em `figuras-grafico-dados.js` (gerado), desenho em `figuras-grafico.js`; partes em `build/grafico_dados.py`; teste `t_grafico.py`.
- **Extrator**: `node build/dump_banco.js` (bancos em JSON); `build/lista_quizzes.py`.
- **Correção em lote**: `build/eqaudit.js`, `build/eqcheck.js`, `build/corrigir_eq.py` (frações).
- **Gerados**: `build/versao.py` (`sw.js`) e `build/gerar_readme.py` (README); não editar à mão.
- **Testes guardados**: todo teste criado numa tarefa fica salvo em `build/t_<assunto>.py` (estrutura em `build/navegador.py`); antes de criar, procurar um `t_*.py` do assunto e ampliá-lo. Nunca teste descartável nem repetido.
- **Testes seletivos**: `python3 build/testes.py --mudou` roda só os testes ligados ao que mudou (mapa `REGRAS` em `build/testes_mudou.py`); teste novo entra no mapa na hora. Todos (`testes.py`) só no fim.
- **Ajudantes de teste**: `build/navegador.py` (Chromium), `build/mockfb.py` (Firebase simulado, na memória); `build/run2.sh` liga os dois servidores (8123/8124), desliga os esquecidos antes e os seus no fim (teste que acha dados velhos na nuvem: servidor esquecido).
- **Revisão em lote**: `build/revisao.py`, `build/captura_real.py ID...`.
- **Memória**: `build/IDEIAS.md` e `NOTAS.md` (Pendências).
- **Travas e barra**: `.claude/settings.json` + `.claude/hooks/` (bloqueia ler bancos; barra mostra % do contexto; `session-start.sh` confere Playwright e TypeScript na nuvem). Só funcionam no Claude Code: na Antigravity, seguir a trava à mão (nunca abrir nem dar `grep` nos `perguntas-*.js`).
- **Testes Vitest**: testes unitários e de integração em `tests/` (unit/ e integration/), rodam com `npm test`. Configuração em `vitest.config.ts` e `tests/setup.ts`. Cobertura com `npm run test:coverage`. CI em `.github/workflows/validar.yml` (job `testes-vitest`).

## 9. Recursos de Apoio (usar antes de criar ou pesquisar)

- **Modelos e exemplos**: `python3 build/novas.py modelo <área> <n>`; `build/exemplos/`.
- **Cache de fontes**: `build/novas/fontes_cache` (o `novas.py` usa sem internet).
- **Fontes confiáveis**: `build/fontes_confiaveis.json`.
- **Já aplicado**: `build/novas/aplicadas.jsonl`; não refazer.
- **Guias**: `build/NOVAS.md` (questões), `build/GEMINI.md` (animações), `build/PARA_O_CLAUDE_CODE.md` (publicação automática, planejada).
- **Fonte única**: `quizzes.js` (lista de quizzes; Python lê via `build/lista_quizzes.py`).
- **Relatórios**: `build/novas/relatorio.md`; ler só o resumo.


## 10. Dicas para o Dono (lembrar quando couber, em uma frase)

- Uma tarefa por conversa; conversa nova ao trocar de assunto.
- Indicar o arquivo com `@nome` quando souber qual é.
- Pedidos diretos ("faça X em Y"); responder "sim"/"não" às perguntas basta.
- Decisões tomadas ficam anotadas (`NOTAS.md`), para não serem perguntadas de novo.

