# Diretrizes de Eficiência de Contexto e Tokens

> Gerado por `build/gerar_gemini.py` a partir do `CLAUDE.md` desta pasta. Não editar à mão:
> mude o `CLAUDE.md` e rode `python3 build/gerar_gemini.py`. As regras valem para os dois agentes.

Este projeto prioriza a economia de contexto e tokens. Toda interação deve seguir as regras abaixo para garantir que o plano de uso do Gemini não seja esgotado desnecessariamente. Estas diretrizes são de cumprimento obrigatório.

## 0. Contexto do Projeto

- **Stack**: site estático HTML/CSS/JS puro (PWA com `sw.js`), sem framework nem npm; Firebase opcional (`nuvem.js`). Ferramentas e testes em Python 3.12 + Playwright (`build/`). Publicado no GitHub Pages.
- **Comandos úteis**:
  - Build: `bash build/tudo.sh` (arquivo único, versão do cache, validação, README)
  - Testes: `node validar-banco.js` (rápido); `cd build && python3 testes.py --mudou` (só o que mudou, durante a tarefa); `python3 testes.py` (todos, ~15 min, no fim)
  - Lint: `for f in *.js; do node --check "$f"; done` (só sintaxe; não há linter)
- **Convenções**:
  - Nomes e comentários em português; arquivos com prefixo por área (`perguntas-*`, `quiz-*`, `figuras-*`).
  - Novo quiz: registrar em `quizzes.js` e rodar `node validar-banco.js`.
  - Melhorias planejadas (lista numerada): `build/IDEIAS.md`; o que vem depois de cada uma: `NOTAS.md` (Pendências).
  - **Próximas tarefas (fazer nesta ordem; ao concluir, riscar aqui e anotar em `NOTAS.md`):**
    1. ~~Fontes em PT-BR na lista FONTE (Toda Matéria, InfoEscola, GREF), conferindo cada endereço~~ (10/12/2026).
    2. **Em pausa** (pedido do dono, 10/12/2026): exportar questões para o Kahoot (`build/IDEIAS.md`); combinar os termos com o dono antes de começar.
    3. Simulado em PDF com gabarito, reaproveitando a seleção de questões do item 2 (com o item 2 em pausa, a seleção nasce aqui).
    4. Conversor de Word (docx) e PDF + imagens, com catálogo de peças reaproveitáveis (`build/IDEIAS.md`); lembrar o dono a partir de 20/11/2026, ao mostrar o projeto; plano aprovado antes de codar.
    5. Peça de gráfico com eixos no kit (item 3 de `IDEIAS.md`), junto com as primeiras imagens marcadas `[redesenhar]` do item 4.
    6. Absorver o app Ondulatória (`jrsousa12/App-Ondulat-ria`): ~~etapas 1 a 5 (questões, textos para ler, tipos novos, laboratório `lab-*.js` com 6 abas, opcionais decididos)~~ (10/12/2026); `t_lab.py` passou (10/12/2026); falta só revisar os avisos da etapa 1 (`NOTAS.md`).
    - Só o dono: atualizar o endereço do `origin` (`Projeto-Plataforma-de-Fisica`) e, no Claude Code, rodar `/fewer-permission-prompts`.
  - Animações: antes de criar ou editar, ler `build/GEMINI.md` (molde → reaproveitar → kit `figuras-anim-kit.js`; nunca recopiar peças).
  - `sw.js` (versão) e a tabela do README são gerados por `build/versao.py` e `build/gerar_readme.py`; não editar à mão.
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
- **Visual premium** (em andamento, ramo de trabalho; só vai ao ar com as 7 fases): design `docs/superpowers/specs/2026-12-24-visual-premium-design.md`; um plano por fase em `docs/superpowers/plans/`. As 7 fases feitas (24/12/2026); próximos passos e pendências em `NOTAS.md`; decisões em `docs/superpowers/decisoes-visual-premium.md`. Falta o dono testar a versão de teste e trazer os textos do Gemini (fase 7). Próxima tarefa: juntar ao `main` (24 arquivos em conflito com o trabalho paralelo; plano em `NOTAS.md`).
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
- **Tela inicial e do assunto**: `app-aneis.js` (3 anéis; `Meta.hoje()` com acertos do dia), `app-sugestao.js` (Continuar/Sugestão do dia), `app-assunto.js` (topo do assunto); visual em `estilo-inicio.css`; testes `t_aneis.py`, `t_sugestao.py`, `t_assunto.py`.
- **Tela da pergunta**: `app-painel.js` (painel de retorno que sobe; `Painel.abrir/fechar/nova`), `fx.js` (som ligado de início; vibração `eletriz:vib`, botão `#vib`), `app-relogio.js` (barra com segundos `#tseg`); visual em `estilo-pergunta.css`; testes `t_painel.py`, `t_som.py`.
- **Telas largas e acolhida**: `estilo-largas.css` (tablet e computador; regras do Modo projetor), `app-projetor.js` (`eletriz:proj`; resposta só em "Mostrar resposta", via `Painel.abrir` → `Projetor.segurar`), `app-acolhida.js` (abertura, boas-vindas `eletriz:bemvindo`, aviso sem internet); testes `t_largas.py`, `t_projetor.py`, `t_acolhida.py`.
- **Textos pelo Gemini**: `build/textos_telas.py` (`conferir`/`gerar`/`aplicar`; lista em `build/textos/telas.json`; texto novo de tela entra na lista) e `build/importar_estudo.py` (resposta → `leitura-<quiz>.js`; só grava com `--conferido`, depois de conferir a física); pedidos em `docs/gemini/`; teste `t_textos.py`.
- **Laboratório de ondas**: `lab-ondas.js` (painel; aba nova = `lab-<aba>.js` com `LabOndas.aba({...})` + `quizzes.js`); teste `build/t_lab.py`.
- **Importar de outro app** (formato trilhas): questões `build/importar_app.py` + `build/importar_app_dados.json` (tipos especiais viram múltipla escolha em `build/importar_tipos.py`; pula o já importado); textos `build/importar_leitura.py` (gera `leitura-<quiz>.js`, bloco "Textos para ler"; não editar à mão).
- **Conferir fontes**: `python3 build/conferir_fontes.py` (todo link de `fontes.js` responde e é de site confiável).
- **Extrator**: `node build/dump_banco.js` (bancos em JSON); `build/lista_quizzes.py`.
- **Correção em lote**: `build/eqaudit.js`, `build/eqcheck.js`, `build/corrigir_eq.py` (frações).
- **Gerados**: `build/versao.py` (`sw.js`) e `build/gerar_readme.py` (README); não editar à mão.
- **Testes guardados**: todo teste criado numa tarefa fica salvo em `build/t_<assunto>.py` (estrutura em `build/navegador.py`); antes de criar, procurar um `t_*.py` do assunto e ampliá-lo. Nunca teste descartável nem repetido.
- **Testes seletivos**: `python3 build/testes.py --mudou` roda só os testes ligados ao que mudou (mapa `REGRAS` em `build/testes_mudou.py`); teste novo entra no mapa na hora. Todos (`testes.py`) só no fim.
- **Ajudantes de teste**: `build/navegador.py` (Chromium), `build/mockfb.py` (Firebase simulado).
- **Revisão em lote**: `build/revisao.py`, `build/captura_real.py ID...`.
- **Memória**: `build/IDEIAS.md` e `NOTAS.md` (Pendências).
- **Travas e barra**: `.claude/settings.json` + `.claude/hooks/` (bloqueia ler bancos; barra mostra % do contexto; `session-start.sh` confere Playwright e TypeScript na nuvem). Só funcionam no Claude Code: na Antigravity, seguir a trava à mão (nunca abrir nem dar `grep` nos `perguntas-*.js`).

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

