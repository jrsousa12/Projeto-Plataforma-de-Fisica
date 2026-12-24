# Quiz de Física (Eletrostática, Mecânica dos Fluidos e Termologia)

Quiz de Física (ensino médio) que funciona direto no navegador, sem instalar nada.

## Arquivos

<!-- ARQUIVOS:INICIO -->
| Arquivo | Para que serve |
|---|---|
| `index.html` | Página principal do quiz |
| `quizzes.js` | **Lista única dos quizzes**: nome, arquivos e onde cada um guarda o progresso (veja "Acrescentar um quiz") |
| `style.css` | Visual: base, paletas, tema minimalista e escolha do modo |
| `estilo-escolar.css`, `estilo-extras.css`, `estilo-telas.css` | Visual, continuação (nesta ordem): visual escolar e menus; extras, cartões e animações; resultado, desempenho, fontes e cores de cada área |
| `estilo-abas.css` | Visual das abas de navegação entre telas (Quiz, Laboratório, Textos) |
| `script.js` | Lógica do quiz (início da rodada, pergunta, resposta, fim da rodada, níveis) |
| `app-graficos.js` | Gráficos de desempenho do histórico |
| `app-historico.js` | Tela de histórico e desempenho |
| `app-folha.js` | Lista de exercícios e prova para imprimir |
| `app-relatorio.js` | Relatório por área e conta na nuvem (tela de desempenho) |
| `app-cartoes.js` | Cartões de revisão (conceitos e curiosidades) |
| `app-caderno.js` | Caderno de erros (lista, exportar e importar) |
| `app-validacao.js` | Validação do banco ao abrir (console; #teste mostra no topo) |
| `app-armazenamento.js` | Gravação do progresso no aparelho (com migração do formato antigo) |
| `app-sorteio.js` | Sorteio das questões da rodada (áreas, nível, reforço do caderno) |
| `app-revisao.js` | Rever perguntas já respondidas (botão Anterior do modo estudo) |
| `app-sessao.js` | Guardar e retomar o quiz de onde parou; tela de Fontes de referência |
| `app-textos.js` | Biblioteca de textos explicativos (busca e filtros por assunto) |
| `app-lab-audio.js`, `app-lab-campos.js`, `app-lab-circuitos.js`, `app-lab-eletro.js`, `app-lab-eletrodinamica.js`, `app-lab-fenomeno.js`, `app-lab-figuras.js`, `app-lab-fluidos-experimento.js`, `app-lab-mecanica.js`, `app-lab-meios.js`, `app-lab-microfone.js`, `app-lab-ondulatoria.js`, `app-lab-optica.js`, `app-lab-osciloscopio.js`, `app-lab-paineis.js`, `app-lab-ressonancia.js`, `app-lab-termo.js`, `app-lab.js` | Laboratório por área: experimentos interativos e animações reaproveitadas |
| `estilo-lab.css` | Visual dos experimentos e animações do Laboratório |
| `app-telas.js` | Navegação entre telas (endereços #nome, botão voltar, aviso de sair do quiz) |
| `app-relogio.js` | Relógio do quiz (tempo da rodada, pausa e tempo por pergunta no cronometrado) |
| `app-resultado.js` | Tela do resultado (nota, desempenho por área, revisão das erradas e ranking) |
| `app-animacao.js` | Controles da animação da explicação (pausar, ver de novo, linha do tempo, legendas) |
| `app-numeros.js` | Questões numéricas (sorteio de valores, notação científica, leitura do número digitado) |
| `app-retorno.js` | Retorno depois de responder (Correto/Não foi dessa vez, explicação, Você marcou, meta do dia) |
| `app-perfil.js` | Quadro de perguntas dominadas, treino adaptativo e botões da conta na nuvem |
| `app-compartilhar.js` | Botão Compartilhar resultado (compartilha, copia ou mostra o texto) |
| `app-meta.js` | Meta diária de questões |
| `app-nav.js` | Barra de navegação inferior e seleção de áreas |
| `app-navegacao.js` | Navegação entre abas (Quiz, Laboratório e Textos) |
| `app-escolha.js` | Tela de escolha do quiz e início (?q=...) |
| `app-subscritos.js` | Subscritos nas temperaturas (TC, TF, TK) |
| `app-sombra.js` | Sombra da barra superior ao rolar |
| `perguntas-eletro.js` | **Banco de perguntas** de Eletrostática (edite aqui para incluir questões) |
| `perguntas-fluidos.js` | **Banco de perguntas** de Mecânica dos Fluidos |
| `perguntas-termo.js` | **Banco de perguntas** de Termologia |
| `perguntas-onda.js` | **Banco de perguntas** de Ondulatória (Som) |
| `perguntas-optica.js` | **Banco de perguntas** de Óptica Geométrica |
| `perguntas-mec.js` | **Banco de perguntas** de Mecânica (cinemática e dinâmica) |
| `perguntas-edin.js` | **Banco de perguntas** de Eletrodinâmica |
| `quiz-edin.js`, `quiz-eletro.js`, `quiz-fluidos.js`, `quiz-mec.js`, `quiz-onda.js`, `quiz-optica.js`, `quiz-termo.js` | Configuração de cada quiz: nome, áreas, cartões, resumo, mensagens e questões numéricas |
| `figuras-fluidos.js`, `figuras-termo.js`, `figuras.js` | Figuras (SVG) usadas nas perguntas e retratos ilustrados dos cientistas (desenhos próprios) |
| `figuras-anim.js` | Kit de animação (cenas, legendas, linha do tempo) |
| `figuras-anim-pecas.js` | Peças de desenho das animações (cargas, cotas, setas, béquer) |
| `figuras-anim-kit.js` | Kit de peças comuns às animações (chama, seta, raio, tracejado, onda, curva, mola) |
| `figuras-anim-passos.js` | Animações de resolução passo a passo (cena com legendas, medidores, termômetro) |
| `figuras-animq-auto.js` | Desenho das animações de resolução automáticas (moldes) |
| `figuras-animq-conceito.js` | Desenho das animações de conceito automáticas (antes/depois, etapas, comparação, gráfico) |
| `figuras-animq-auto-dados.js` | Dados das animações de resolução, gravados por build/novas.py (não editar à mão) |
| `figuras-animq-edin.js`, `figuras-animq-eletro.js`, `figuras-animq-eletro2.js`, `figuras-animq-eletro3.js`, `figuras-animq-eletro4.js`, `figuras-animq-fluidos.js`, `figuras-animq-fluidos2.js`, `figuras-animq-mec.js`, `figuras-animq-onda.js`, `figuras-animq-optica.js`, `figuras-animq-termo.js`, `figuras-animq-termo2.js`, `figuras-animq-termo3.js` | Animações feitas à mão para cada questão, por área |
| `figuras-fenomeno-base.js`, `figuras-fenomeno-eletro.js`, `figuras-fenomeno-mec.js`, `figuras-fenomeno-mfluidos.js`, `figuras-fenomeno-onda.js`, `figuras-fenomeno-optica.js`, `figuras-fenomeno-termo.js` | Simulações do fenômeno (corpo em movimento + gráfico desenhado no tempo), que substituem as resoluções passo a passo |
| `fontes.js` | Lista de fontes de referência (botão FONTE e tela Fontes) |
| `banco-extra.js`, `banco-proprio.js`, `editor.css`, `editor.html`, `editor.js` | Editor de questões; `banco-proprio.js` leva as perguntas próprias aos alunos |
| `validar-banco.js` | Confere os bancos de perguntas (ids repetidos, gabarito, alternativas, áreas) e a lista quizzes.js |
| `check_js.cjs` | Confere a sintaxe dos .js no computador do dono (Windows); na nuvem, usar o laço com node --check |
| `REGISTRO-SESSION.md` | Registro de uma sessão de trabalho (correção do app-escolha.js, 23/12/2026) |
| `.claude/hooks/barra-contexto.sh`, `.claude/hooks/bloquear-bancos.sh`, `.claude/hooks/session-start.sh`, `.claude/settings.json` | Configuração do Claude Code: trava que impede ler os bancos direto, barra com o uso do contexto e conferência das ferramentas ao abrir uma sessão na nuvem |
| `.claude/skills/protocolo-token/SKILL.md`, `.claude/skills/protocolo-token/modelo-CLAUDE.md`, `.claude/skills/protocolo-token/motor-questao.md`, `.claude/skills/protocolo-token/motor-teoria.md`, `.claude/skills/protocolo-token/travas-e-barra.md` | Comando /protocolo-token: regras de economia de tokens e receitas (motores, travas) para aplicar em qualquer projeto |
| `.agents/workflows/protocolo-token.md` | Comandos da Antigravity (Gemini): /protocolo-token; as regras do projeto ficam em GEMINI.md, gerado do CLAUDE.md por build/gerar_gemini.py |
| `.github/workflows/validar.yml`, `.github/workflows/versao.yml` | Fluxos automáticos do GitHub: a cada envio validam os bancos, rodam os testes de navegador e atualizam a versão do app |
| `firebase-config.js`, `nuvem.js` | Nuvem opcional (Firebase): login por código e sincronização do histórico do aluno |
| `perfil.js` | Desempenho do aluno, treino adaptativo (tudo guardado no aparelho) |
| `fx.js` | Som, vibração e confete |
| `eq.js` | Mostra divisões "a / b" como fração empilhada (explicações, dicas, cartões e animações) |
| `icon-192.png`, `icon-512.png`, `icon.svg`, `manifest.webmanifest`, `sw.js` | Instalação no celular e uso sem internet |
| `package-lock.json`, `package.json`, `vitest.config.ts` | Testes automáticos (Vitest): pacotes, comandos (`npm test`) e configuração |
| `tests/fixtures/banco.ts`, `tests/setup.ts`, `tests/utils/dom.ts` | Testes Vitest: ajudantes (DOM simulado, banco de teste e mocks globais) |
| `tests/unit/app-animacao.test.ts`, `tests/unit/app-armazenamento.test.ts`, `tests/unit/app-cartoes.test.ts`, `tests/unit/app-compartilhar.test.ts`, `tests/unit/app-escolha-import.test.ts`, `tests/unit/app-escolha.test.ts`, `tests/unit/app-folha.test.ts`, `tests/unit/app-lab-audio-microfone-ressonancia.test.ts`, `tests/unit/app-lab-audio.test.ts`, `tests/unit/app-lab-campos.test.ts`, `tests/unit/app-lab-circuitos.test.ts`, `tests/unit/app-lab-eletro-meios.test.ts`, `tests/unit/app-lab-eletro.test.ts`, `tests/unit/app-lab-eletrodinamica.test.ts`, `tests/unit/app-lab-fenomeno.test.ts`, `tests/unit/app-lab-figuras.test.ts`, `tests/unit/app-lab-fluidos-eletrodinamica.test.ts`, `tests/unit/app-lab-fluidos-experimento.test.ts`, `tests/unit/app-lab-mecanica-termo.test.ts`, `tests/unit/app-lab-mecanica.test.ts`, `tests/unit/app-lab-meios.test.ts`, `tests/unit/app-lab-microfone.test.ts`, `tests/unit/app-lab-ondulatoria.test.ts`, `tests/unit/app-lab-optica-eletro-ondulatoria.test.ts`, `tests/unit/app-lab-optica.test.ts`, `tests/unit/app-lab-osciloscopio.test.ts`, `tests/unit/app-lab-paineis-figuras.test.ts`, `tests/unit/app-lab-paineis.test.ts`, `tests/unit/app-lab-ressonancia.test.ts`, `tests/unit/app-lab-termo.test.ts`, `tests/unit/app-lab.test.ts`, `tests/unit/app-meta.test.ts`, `tests/unit/app-nav.test.ts`, `tests/unit/app-navegacao.test.ts`, `tests/unit/app-numeros.test.ts`, `tests/unit/app-perfil.test.ts`, `tests/unit/app-relatorio.test.ts`, `tests/unit/app-relogio.test.ts`, `tests/unit/app-resultado.test.ts`, `tests/unit/app-sessao.test.ts`, `tests/unit/app-sombra.test.ts`, `tests/unit/app-sorteio.test.ts`, `tests/unit/app-subscritos.test.ts`, `tests/unit/banco-extra.test.ts`, `tests/unit/banco-proprio.test.ts`, `tests/unit/editor.test.ts`, `tests/unit/eq.test.ts`, `tests/unit/figuras.test.ts`, `tests/unit/firebase-config.test.ts`, `tests/unit/fx.test.ts`, `tests/unit/nuvem.test.ts`, `tests/unit/perfil.test.ts`, `tests/unit/quiz-config.test.ts`, `tests/unit/quiz-gq.test.ts`, `tests/unit/quizzes.test.ts`, `tests/unit/sw.test.ts`, `tests/unit/validacao.test.ts`, `tests/unit/validar-banco.test.ts` | Testes Vitest unitários dos módulos do quiz |
| `tests/integration/app-nav.test.ts`, `tests/integration/app-retorno.test.ts`, `tests/integration/app-sombra.test.ts`, `tests/integration/app-subscritos.test.ts`, `tests/integration/app-telas-completo.test.ts`, `tests/integration/app-telas.test.ts`, `tests/integration/app-textos.test.ts`, `tests/integration/caderno-armazenamento.test.ts`, `tests/integration/fontes.test.ts`, `tests/integration/historico-perfil.test.ts`, `tests/integration/relogio-resultado.test.ts`, `tests/integration/revisao.test.ts`, `tests/integration/rodada-resultado.test.ts`, `tests/integration/sessao.test.ts`, `tests/integration/sorteio-perfil.test.ts` | Testes Vitest de integração entre módulos (rodada, relógio, caderno, histórico) |
<!-- ARQUIVOS:FIM -->

## Publicar no GitHub Pages

1. Crie um repositório **público** no GitHub.
2. Envie **todos os arquivos desta pasta** para a raiz do repositório (Add file → Upload files).
3. Em **Settings → Pages**, escolha `Deploy from a branch`, branch `main`, pasta `/ (root)` e salve.
4. Em cerca de 1 minuto o quiz abre em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

Para atualizar, envie os arquivos alterados de novo (o mesmo nome substitui o antigo).

## Instalar no celular

Abra o endereço do quiz no Chrome (Android) ou Safari (iPhone) e use **Adicionar à tela inicial**.
Depois da primeira visita o quiz também abre sem internet.

## Incluir perguntas

Abra `perguntas-eletro.js` ou `perguntas-fluidos.js` e copie uma linha existente. Campos:

- `id`: único (ex.: `q160`)
- `t`: área (`el`, `co`, `ca`, `po`, `eq`)
- `q`: enunciado; `o`: alternativas; `a`: posição da correta (começa em 0)
- `h`: dica; `e`: explicação
- `f`: nome de uma figura de `figuras.js` (opcional)
- `v`: `1` para manter a ordem das alternativas (verdadeiro/falso)
- `c`: `1` se a questão exige cálculo. Essas **não aparecem** no modo cronometrado.

Para conferir o banco, abra o quiz com `#teste` no final do endereço (ex.: `.../index.html#teste`).

## Jogo em grupo: use o Kahoot

A sala ao vivo e o painel do professor foram retirados do app. Para jogar com a turma, monte o quiz no Kahoot (o Claude consegue criar o quiz no Kahoot a partir das perguntas). O app fica só com o estudo individual, sem servidor e sem internet para funcionar: o histórico, o caderno de erros e o desempenho do aluno ficam no próprio aparelho.

## Nuvem opcional: histórico do aluno em qualquer aparelho

Sem configurar nada, o app funciona só no aparelho. Para o histórico (acertos, erros, caderno de erros, rodadas) acompanhar o aluno, use o Firebase gratuito (plano Spark, sem prazo de validade). **Não use o "Data Connect/SQL" do Firebase**: esse é pago depois do período de teste.

**Configuração (uma vez):**
1. Em https://console.firebase.google.com crie um projeto (pode desativar o Analytics).
2. **Build → Authentication → Sign-in method**: ative **E-mail/senha** (o aluno não vê e-mail: o app cria uma conta interna a partir do código).
3. **Build → Firestore Database → Create database**, em modo de produção. Na aba **Rules**, cole e publique:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /alunos/{uid} {
      allow read, delete: if request.auth != null && request.auth.uid == uid;
      allow create, update: if request.auth != null && request.auth.uid == uid
        && request.resource.data.keys().hasOnly(['dados','ts'])
        && request.resource.data.dados is string
        && request.resource.data.dados.size() < 300000;
    }
  }
}
```
4. **Configurações do projeto → Geral → Seus apps → Web (</>)**: registre um app e copie `apiKey` e `projectId` para o arquivo `firebase-config.js`. Envie-o ao GitHub.
5. (Recomendado) No Google Cloud Console, em **APIs e serviços → Credenciais**, restrinja a chave de API ao endereço do seu GitHub Pages.

**Códigos dos alunos:** em `editor.html`, seção **Códigos dos alunos**, gere e imprima uma lista (um código por aluno, ex.: `K7M2-QX9P`). O aluno digita o código em **Desempenho → Minha conta** e a conta é criada na primeira vez. Cada aluno só acessa o próprio documento (regras acima). Guarde a lista de códigos com você.

**Como funciona:** o aparelho continua sendo a cópia principal. Depois de cada resposta o app envia os dados em segundo plano; ao entrar em outro aparelho, o histórico é baixado e unido ao que já existe. Relatórios ("O que melhorar", evolução por semana) são calculados no próprio aparelho. Para a escola: o app guarda só o código, as respostas e as datas, sem nome real. Avise a direção e as famílias sobre a coleta (LGPD).

**Limites:** quem souber o código de um aluno acessa o histórico dele, então trate o código como senha. O app só aceita códigos com 8 letras e números (o formato gerado pelo editor), para evitar códigos fáceis de adivinhar. O plano gratuito tem limites diários de leituras e escritas, suficientes para turmas; acompanhe o consumo no console.

## Vários quizzes na mesma aplicação

A página inicial (`index.html`) pergunta qual quiz abrir. Para abrir direto, use `index.html?q=` com o id do quiz (`eletro`, `fluidos`, `termo`, `onda`, `optica`, `mec`, `edin`). O botão Voltar leva à escolha. Cada quiz guarda caderno de erros, ranking e desempenho separados.

**Só o quiz escolhido é carregado:** ao abrir `?q=fluidos`, o navegador baixa apenas os arquivos de Fluidos listados em `quizzes.js`, em vez de todos os bancos. (O arquivo único gerado em `build/saida/` traz tudo embutido.)

### Acrescentar um quiz

1. Copie `quiz-fluidos.js` e `perguntas-fluidos.js` com o novo nome e ajuste o conteúdo. As chaves das áreas devem ser diferentes das dos outros quizzes.
2. Acrescente uma linha em **`quizzes.js`** com o id, o nome, o prefixo (o mesmo `prefix` do `quiz-*.js`), a letra dos ids das perguntas e os arquivos. Essa lista única é usada pelo quiz, pelo editor, pelo modo sem internet, pela nuvem e pelas ferramentas de `build/`.
3. Em `index.html`, acrescente um botão `data-q` na tela de escolha; em `style.css`, as cores do quiz (copie as de outro); em `fontes.js`, as fontes de referência (opcional).
4. Rode `node validar-banco.js`: ele avisa se faltar algo na lista ou se um arquivo não existir.

As perguntas de Fluidos foram escritas para este projeto (não são cópia do livro) e devem ser revisadas pelo professor. Os retratos de Torricelli, Pascal, Arquimedes e Stevin são ilustrações simples feitas no próprio código.

## Recursos do professor

- **Lista ou prova para imprimir:** no quiz, menu Lista: escolha o número de questões, o formato (lista ou prova com cabeçalho) e o gabarito em página separada.
- **Editor de questões** (`editor.html`): crie, edite, duplique e oculte perguntas. As alterações ficam neste aparelho. Para os alunos receberem as perguntas, toque em **Gerar arquivo para os alunos**, que baixa o `banco-proprio.js`, e envie esse arquivo ao GitHub no lugar do que já existe. Também exporta e importa em JSON.

## Recursos do aluno

- **Caderno de erros:** guarda as perguntas que o aluno errou, com a explicação. O botão "Treinar com meus erros" refaz essas perguntas, e uma pergunta sai do caderno depois de 2 acertos seguidos. Dá para exportar o caderno em um código e importar em outro aparelho.
- **Meu desempenho:** perguntas vistas e dominadas por área, treino adaptativo (mais perguntas das que errou ou não vê há tempo) e evolução por rodada.

## Conferir o banco de perguntas

Depois de editar um `perguntas-*.js`, rode `node validar-banco.js` (precisa do Node.js). Ele aponta ids repetidos, gabarito fora das alternativas, alternativas repetidas ou vazias, áreas inexistentes e figuras que faltam. No GitHub, a mesma conferência roda sozinha a cada envio (aba **Actions**); se aparecer um X vermelho, abra o detalhe para ver a pergunta com problema.

## Automático no GitHub (aba Actions)

A cada envio, dois fluxos rodam sozinhos:

- **Validar quiz:** confere a sintaxe dos arquivos, os bancos de perguntas e a tabela de arquivos deste README e, em seguida, roda os testes de navegador (`build/t_*.py`, cerca de 15 minutos), que abrem o quiz no Chromium e conferem telas, modos, animações e a nuvem simulada. Um X vermelho mostra qual passo falhou.
- **Atualizar versão do app:** só no `main`. Recalcula a versão do cache do `sw.js` (para os celulares baixarem a versão nova) e a tabela de arquivos do README. Se algo mudou, grava um commit automático "Atualiza a versão do app". Assim, não é preciso rodar `build/tudo.sh` antes de enviar arquivos pelo site do GitHub.

Para rodar os testes no seu computador: `pip install playwright pillow`, `python -m playwright install chromium` e `cd build && python3 testes.py`.
