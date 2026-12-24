# Notas do Projeto

Plano, decisões e pendências que precisam sobreviver ao `/clear`. Atualizar a cada etapa concluída.

## Modularização do `script.js`

Ordem: do menor risco ao maior. Antes de cada commit: `node --check`, `bash build/tudo.sh`, `python3 build/gerar_readme.py --verificar` e `cd build && python3 testes.py` (termina em "Todos os testes passaram.").

Todo arquivo novo do app entra em: `index.html` (`<script>`, na ordem certa), `sw.js` (lista `BASE`), `build/bundle.py` (lista de arquivos) e `build/gerar_readme.py` (`REGRAS`, descrição do README).

1. **Dados das animações automáticas** — feito (`4d36e8c`): `figuras-animq-auto-dados.js` separado de `figuras-animq-auto.js`.
2. **Blocos independentes do `script.js`** — feito (`9a9a20d`): `app-meta.js`, `app-nav.js`, `app-escolha.js`, `app-subscritos.js`, `app-sombra.js`.
3. **Histórico e gráficos** — feito: `app-graficos.js` (250) e `app-historico.js` (166); `script.js` 2425 → 2046. `histAdd` ficou no `script.js` (lê a pontuação, que muda). Teste novo: `build/t_hist.py`.
4. **Folha e relatório** — feito: `app-folha.js` (127) e `app-relatorio.js` (100); `script.js` 2046 → 1864. As áreas marcadas (`sel`) mudam, a folha lê por `c.sel()`. Teste novo: `build/t_folha.py`; `t_hist.py` confere o relatório.
5. **Cartões** — feito: `app-cartoes.js` (127); `script.js` 1864 → 1749. A navegação (#cartoes) chama `abrirCartoes()`. Teste novo: `build/t_cartoes.py`.
   **Caderno de erros** — feito: `app-caderno.js` (115); `script.js` 1749 → 1664. Botão Treinar ficou no `script.js`. Teste novo: `build/t_caderno.py`.
   **Validação do banco** — feito: `app-validacao.js` (43); `script.js` 1664 → 1629. O `#debug` com `eval` ficou no `script.js`. Teste novo: `build/t_valida.py`. Etapas fáceis concluídas.
6. **Parte difícil** (aprovada pelo dono em 13/11/2026). Ordem: armazenamento/sorteio → revisão → sessão (fontes/retomar) → navegação → relógio → resultado → pergunta/resposta. Variáveis que mudam passam por funções (`c.mode()`) ou por um objeto comum.
   - **Armazenamento e sorteio** — feito: `app-armazenamento.js` (48) e `app-sorteio.js` (50); `script.js` 1629 → 1564. Teste novo: `build/t_sorteio.py`.
   - **Rever perguntas anteriores** (botão "← Anterior", não a revisão do fim) — feito: `app-revisao.js` (87); `script.js` 1564 → 1509. Teste novo: `build/t_revisao.py`.
   - **Sessão (fontes / retomar de onde parou)** — feito: `app-sessao.js` (125); `script.js` 1509 → 1422. O que altera variáveis do `script.js` (pausar, retomar) fica em funções passadas ao módulo (`c.estacionar`, `c.retomarCom`). Teste novo: `build/t_sessao.py` (ao recarregar volta à mesma pergunta; sessão de mais de 12 h não é oferecida).
   - **Navegação** (endereços #nome, botão voltar, aviso "sair do quiz?", Esc) — feito: `app-telas.js` (131); `script.js` 1422 → 1318. `VMAP` ficou no `script.js` (usado pelo `openOnly`); parar os relógios chega como `c.pararRelogios`. O botão "início" só aparece no quiz e nas Fontes (regra do CSS, não é erro). Teste novo: `build/t_telas.py`.
   - **Relógio** (tempo da rodada, pausa, tempo por pergunta no cronometrado) — feito: `app-relogio.js` (155); `script.js` 1318 → 1216. Corrigido erro do passo anterior: `var TL` (navegação) apagava `TL = 30` (segundos por pergunta) e a barra do cronometrado não esgotava; a navegação agora é `TE`. Teste novo: `build/t_relogio.py` (usa relógio simulado do Playwright, `pg.clock`).
   - **Resultado** (tela do fim da rodada e ranking) — feito: `app-resultado.js` (253); `script.js` 1216 → 1039. O `finish()` ficou no `script.js` (fecha a rodada, completa o simulado, grava o histórico) e chama `RS.mostrar({...})`, que só monta a tela. Teste novo: `build/t_resultado.py`.
   - **Pergunta/resposta** — feito: `app-animacao.js` (133), `app-numeros.js` (47) e `app-retorno.js` (85); `script.js` 1039 → 814. `show()`, `pick()` e `submitNum()` ficaram no `script.js` (mexem em pontuação, sequência e `locked`); o `pick` chama `RT.mostrar({...})`, que só monta a caixa de retorno. Teste novo: `build/t_retorno.py`. Parte difícil concluída.
   - **Perfil e Compartilhar** (decidido com o dono em 13/11, adiantando o dia 18) — feito: `app-perfil.js` (97) e `app-compartilhar.js` (54); `script.js` 814 → 705. Teste novo: `build/t_perfil.py`.
   - **Encerrado**: o resto do `script.js` (início da rodada, `show`/`pick`, `finish`, níveis) fica como exceção tolerada (registrado no `CLAUDE.md`).
7. Opcional: `style.css` e `build/novas.py`.
   - **Kit de animação** — feito: `figuras-anim.js` 540 → 212, mais `figuras-anim-pecas.js` (175, peças de desenho) e `figuras-anim-passos.js` (163, cena com legendas, medidores, termômetro). Registrados em `quizzes.js` (o `sw.js` e o `bundle.py` leem de lá). Os três usam `window.AN = window.AN || {}` porque o `validar-banco.js` carrega em ordem alfabética.
   - **Visual** — feito: `style.css` 739 → 236, mais `estilo-escolar.css` (169, visual escolar e menus), `estilo-extras.css` (210, extras, cartões, animações) e `estilo-telas.css` (124, resultado, desempenho, fontes, cores por área). Só cortes em blocos seguidos: no CSS a ordem decide, então a ordem dos `<link>` no `index.html`/`editor.html` não pode mudar. O `bundle.py` junta os `.css` na ordem do `index.html` (arquivo único saiu idêntico). Teste novo: `build/t_estilo.py`. 
   - **Motor de questões** — feito: `build/novas.py` 561 → 117 (só comandos), mais `novas_comum.py` (25, caminhos e utilidades), `novas_unidades.py` (102, unidades, calculadora, número das alternativas), `novas_checagens.py` (138, conta, aritmética da explicação, frações), `novas_fonte.py` (49, fonte e cache), `novas_animacao.py` (70, viabilidade, estrutura, duplicadas) e `novas_moldes.py` (83, moldes e lista FONTE). `novas.py` reexporta tudo (`build/src/*_cache.py` usam `novas.guardar_cache`). Saídas de `auditar`, `animacoes`, `modelo` e do relatório saíram idênticas. Corrigido de passagem: `verificar` quebrava quando `x` vinha como lista. Teste novo: `build/t_novas.py`. **Modularização encerrada.**

## Decisões que valem daqui em diante

- Todo teste novo vai para `build/t_*.py` (o `testes.py` roda todos), para poder repetir depois.
- No mapeamento de dependências, incluir o parâmetro `id` do `__boot` (passou despercebido no passo 3; o teste pegou).
- Ao passar a usar um nome novo no `script.js` (ex.: `var TL`), conferir com `grep -n "\bNOME\b"` se ele já existe.
- Arquivos novos do app usam prefixo `app-` (o prefixo `quiz-` é lido pelo `validar-banco.js` como banco).
- A divisão não muda a lógica: só move código; variáveis compartilhadas passam por um objeto comum.
- `sw.js`: páginas usam internet primeiro (3 s); demais arquivos usam a cópia e atualizam em segundo plano. Funciona porque o nome do cache muda a cada versão (`build/versao.py`). Não trocar sem motivo.
- Nunca orientar alunos a "limpar dados do site" (apaga o progresso). Para atualizar: fechar e abrir com internet.
- O robô do GitHub (`versao.yml`) commita no `main` após cada push: antes de publicar no `main`, atualizar a cópia local; nunca forçar o push.
- CSS (quando dividir): manter a ordem dos `<link>` no `index.html` (cascata) e comparar telas antes/depois.

## Pendências
- **Visual premium** (24/12/2026): Fase 1 (base: fontes, cores, ícones, fim das paletas) e Fase 2 (navegação: barra com 4 abas, Revisar, Desempenho, Perfil, transições; sai o Menu) feitas. Fase 3 feita (anéis, Continuar/Sugestão do dia, tela do assunto com "Ajustar rodada" e "Para estudar"; ícones nos assuntos). Fase 4 feita (painel de retorno que sobe de baixo, som ligado de início, vibração com botão no Perfil, barra de tempo com segundos, "Sair do quiz?" como painel). Fase 5 feita (selos por assunto com 5 níveis e movimento, contagem retroativa com painel "Você já tinha conquistado", Conquistas no Perfil, selos na nuvem, resultado com faixas, 3 números e 100% dourado). Ilustrações das faixas do resultado são provisórias (ícones) até as do Gemini. Próximo: Fase 6 (tablet/computador, Modo projetor, telas vazias, boas-vindas). Endereço do detalhe por área: `#areas`. Emojis dos cartões de assunto e do título ficam para a Fase 3. Versão de teste do dono: página privada "Quiz de Física: versão de teste" (artefato 9a6d0e7f-9f42-48ab-84cb-b9811108f400; atualizar a cada fase).

- **Sequência oficial das próximas tarefas (14/11/2026):** ver `CLAUDE.md`, seção 0, "Próximas tarefas".

- **Absorver o app Ondulatória (10/12/2026), etapas 1 a 5 feitas (item 6 do `CLAUDE.md`):** 97 questões de múltipla escolha e V/F das 6 trilhas do app `jrsousa12/App-Ondulat-ria` entraram no quiz Ondas (`o069`–`o165`, banco com 165). Motor: `build/importar_app.py` + `build/importar_app_dados.json` (área, fonte já conferida, dica e comentário das erradas; teste em `t_novas.py`). Puladas 11 (repetidas, e a "regra 80/90" dos fones, sem fonte). Próximos passos, nesta ordem, cada um com o "sim" do dono:
  1. Revisar os 24 avisos "certa bem mais longa" dessas questões (`build/novas/relatorio.md`) e as fontes genéricas de saúde auditiva (rede bloqueou Toda Matéria/InfoEscola nesta sessão).
  2. ~~Textos de leitura~~ feito (10/12/2026): bloco "Textos para ler" na tela inicial do quiz (abaixo do resumo), com as 6 leituras e as 3 perguntas de compreensão de cada uma (resposta escondida). Gerado por `build/importar_leitura.py` em `leitura-onda.js` (registrado em `quizzes.js`); serve para qualquer quiz. Teste: `t_menu3.py` e `t_novas.py`.
  3. ~~Tipos novos~~ feito (10/12/2026), opção A do dono (tudo como múltipla escolha, sem mexer no `script.js`): 21 questões (`o166`–`o186`; banco com 186). Associação e ordenação: o motor `build/importar_tipos.py` gera as erradas trocando pares (associação mostra um par por linha: `\n` + `white-space:pre-line` em `estilo-extras.css`). Análise de erro: alternativas escritas à mão em `importar_app_dados.json`. As 7 abertas viraram "Para escrever" nos Textos para ler (sem nota; critérios e resposta esperada escondidos). Puladas 4 (repetidas ou óbvias). Decisão: a tela interativa (opção B) fica descartada por ora, porque não serviria ao Kahoot nem ao PDF.
  4. Laboratório (sim do dono, 10/12/2026; em duas partes). **Parte 1 feita:** botão "🔬 Laboratório de ondas" na tela inicial do quiz Ondas (abaixo dos Textos para ler; "Mais opções" fica escondida no visual atual), tela `#lab` com abas Osciloscópio, Meios e Ressonância. Arquivos: `lab-ondas.js` (painel, peças comuns; liga `QUIZZES.onda.lab`), `lab-audio.js` (tom e microfone, volume máx. 30%), `lab-osciloscopio.js`, `lab-meios.js`, `lab-ressonancia.js`, `estilo-lab.css`; no `script.js`, 7 linhas (botão e "lab" nas listas de `openOnly`/`goHome`). Aba nova = arquivo `lab-<aba>.js` com `LabOndas.aba({id,nome,ordem,montar})` + `quizzes.js`. Mudanças em relação ao app: a ressonância virou corda presa nas duas pontas (tubo fechado nos dois lados não é o caso dos livros; mesma conta, L = n·λ/2) e vai até o 4º harmônico; aço ≈ 5 000 m/s com aviso de que as tabelas trazem 5 000 a 6 000. Teste: `build/t_lab.py` (no mapa do `testes_mudou.py`); nesta sessão o PyPI estava bloqueado, então foi conferido com o Playwright do Node (mesmos passos; passou) e falta rodar o `t_lab.py` e o `testes.py --mudou` numa sessão com Playwright do Python.
     **Parte 2 feita (10/12/2026):** abas Fenômeno (`lab-fenomeno.js`: eco, trovão e período, cena + gráfico ao mesmo tempo), Meu som (`lab-meusom.js`: microfone, nada gravado; desliga ao trocar de aba ou sair) e Diário (`lab-diario.js`: sons do dia a dia com altura, intensidade e timbre; guardado só no aparelho em `onda:diario`, fora da nuvem). `build/t_lab.py` passou com o Playwright do Python (10/12/2026). O `testes.py` completo achou 2 falhas da etapa 4, corrigidas: `estilo-lab.css` faltava no `editor.html`; `t_menu3.py` pegava também o `#ler` (mesma classe `sum` do resumo). Ideia futura, se o dono quiser: mandar o diário para a nuvem junto com o histórico.
  5. Opcionais (decidido com o dono, 10/12/2026): conquistas **não** (a plataforma já tem medalhas e sequência); ficha impressa junto com a tarefa 3 do `CLAUDE.md`; diário sonoro vira aba do laboratório (parte 2 da etapa 4); atividades abertas já estão em "Para escrever". Fora: vários alunos e relatório cifrado (a nuvem já cobre).

- **Kahoot em pausa (10/12/2026, pedido do dono):** item 2 do `CLAUDE.md` parado; não retomar sem pedido. O conector do Kahoot no claude.ai ainda pede autorização.
- **Fontes em PT-BR por área (10/12/2026, item 1 do `CLAUDE.md`):** em `fontes.js`, cada quiz aponta para a página do próprio assunto na Toda Matéria e na InfoEscola (antes era a página inicial do site) e para o volume certo do GREF/USP (Mecânica, Física Térmica, Óptica, Eletromagnetismo; Fluidos e Som ficam com a página geral do GREF, que não tem volume próprio). Mecânica ganhou também "Leis de Newton" e "Dinâmica" na lista completa. Óptica: Toda Matéria não tem página geral de óptica; usada a página "Luz". Endereços conferidos com o motor novo `build/conferir_fontes.py` (23 ok). Pendência: OpenStax, PhET, HyperPhysics, LibreTexts e PrePara Enem não foram conferidos (rede da sessão não libera); os itens antigos `tm` e `is` ficaram sem uso (podem servir ao editor).
- **Rede da nuvem:** ambiente `Fisica-fontes-pt` (PyPI + Toda Matéria, InfoEscola, USP). O `pip` ignora o proxy para pypi.org; instalar com `NO_PROXY=localhost no_proxy=localhost pip install playwright`.

- **Motor de questão única (15/11/2026):** `build/questao.py` mostra, busca e altera uma questão sem abrir o banco (os bancos têm linhas de até ~130 KB; um `grep` trazia o banco inteiro). Teste: `build/t_questao.py`. Opção descartada por ora: reorganizar os bancos com uma questão por linha.

- **Item 1 do `build/IDEIAS.md` feito** (`build/novas_distratores.py`, comando `novas.py distratores`). Próximos passos, nesta ordem:
  1. `build/t_sessao.py` confiável — feito: espera o quiz e a pergunta aparecerem (função `pronta`) em vez de tempo fixo; passou 8 de 8.
  2. **Próxima:** exportar questões para o Kahoot (`build/IDEIAS.md`). Antes de iniciar, conversar com o dono sobre os termos; só começar se ele aceitar.
  3. Item 3 do `IDEIAS.md` (peça de gráfico com eixos no kit) só quando houver figuras estáticas novas.

- **Motores calibrados por área (14/11/2026):** `build/novas_teoria.py`, `build/novas_fichas.py` e `build/fichas/<quiz>.json`. Decisão: um motor de cálculo e um de teoria para todas as áreas, com uma ficha de dados por área (não dois motores por área). O quiz embaralha as alternativas (`shuf` em `script.js`), por isso não se confere a letra do gabarito. Pendências:
  - Pente-fino do banco (`novas.py teoria`): 105 avisos, quase todos "certa bem mais longa" (94) e "sempre/nunca só nas erradas" (10). Corrigir aos poucos, com o dono, olhando `build/novas/teoria.md`.
  - Ampliar as fichas quando surgir erro típico novo (ex.: graus × radianos, séries × paralelo).

- **Antigravity / Gemini (09/12/2026):** o dono vai desenvolver parte do projeto na Antigravity. Decisão: o `CLAUDE.md` continua sendo o original e `build/gerar_gemini.py` gera os `GEMINI.md` (raiz e `build/`), trocando só o que é do Claude Code (`/clear`, `/compact`, travas); o CI confere se estão em dia. `/protocolo-token` na Antigravity: `.agents/workflows/protocolo-token.md`, que aponta para as receitas de `.claude/skills/`. `NOTAS.md`, `build/IDEIAS.md`, `build/NOVAS.md` e `build/CENAS.md` servem aos dois agentes e não são copiados, para o histórico não se dividir. As travas de `.claude/hooks/` não funcionam lá. Pendência: anotar aqui o que for feito na Antigravity, como em qualquer sessão.

- **Economia de tokens (15/11/2026):** feito `.claude/settings.json`: trava que impede ler os bancos (`perguntas-*.js`, `figuras-animq-auto-dados.js`) com Read/Grep ou `cat`/`grep`/`sed` (`.claude/hooks/bloquear-bancos.sh`) e barra de status com o uso do contexto (`.claude/hooks/barra-contexto.sh`; avisa em 50% e 80%). Próximos passos:
  1. Rodar `/fewer-permission-prompts` (só o dono; já listado abaixo).
  2. Usar `/model` com Sonnet ou Haiku em tarefas simples (corrigir questão, trocar texto); Opus para planos e animações.
  3. Quando `NOTAS.md` ou `build/IDEIAS.md` passarem de ~150 linhas, mover os itens concluídos para um arquivo de histórico.

- Remoto mudou para `jrsousa12/Projeto-Plataforma-de-Fisica`; atualizar o endereço do `origin` quando o dono quiser.
- Rodar `/fewer-permission-prompts` (só o dono pode).

## Otimização (14/11/2026)

- **Bancos em paralelo** — feito (`5c0994e`): `QuizLista.carregar` (`quizzes.js`) pede todos os arquivos juntos e executa na ordem (`async = false`).
- **Arquivo único compactado** — feito: `build/bundle.py` passa o código por `build/compactar.py` (CSS) e `build/compactar.js` (JavaScript, lido pelo TypeScript instalado no computador; sem ele, entra sem compactar e avisa). Tira comentários e espaços; mantém as quebras de linha e não renomeia nada. 1242 → 1147 KB. O site publicado (GitHub Pages) continua sem compactar, por decisão do dono.
