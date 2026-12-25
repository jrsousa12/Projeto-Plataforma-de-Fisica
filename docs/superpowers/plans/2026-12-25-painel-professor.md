# Painel do professor — plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** App separado `painel-professor/` que lê da nuvem (Firebase, REST) o histórico dos alunos e mostra turmas, alunos, assuntos e questões mais erradas; o app do aluno passa a enviar o código e a letra marcada.

**Architecture:** Funções puras de cálculo (testáveis em Vitest) separadas da conversa com a nuvem e das telas. Sem SDK: `fetch` para Identity Toolkit e Firestore, como `nuvem.js`. Cada arquivo expõe um objeto global (`window.PainelX`), como o resto do projeto.

**Tech Stack:** HTML/CSS/JS puro; Vitest + jsdom (`tests/unit/`); Playwright Python (`build/t_painel.py`) com `build/mockfb.py`.

**Spec:** `docs/superpowers/specs/2026-12-25-painel-professor-design.md`

## Global Constraints

- JS puro, sem framework, sem SDK do Firebase; cada arquivo < 200 linhas; nomes e comentários em português.
- Código de aluno: 8 caracteres do alfabeto `23456789ABCDEFGHJKMNPQRSTUVWXYZ`, formato `XXXX-XXXX`.
- "Precisa de atenção": mais de 7 dias sem atividade **ou** menos de 50% de acertos (com ao menos 1 resposta).
- Mais erradas: 10 questões; CSV com `;` e BOM UTF-8.
- Visual: `../estilo-fontes.css` + `../estilo-tokens.css` + `estilo-painel.css`; ícones via `../icones.js` (`Icone('nome')`), sem emoji.
- Formato antigo do perfil (`[tentativas, acertos, últimoUso]`) continua válido.
- Firebase: `../firebase-config.js` (mesmo do app do aluno); vazio → tela avisa "Nuvem não configurada" com o passo a passo do README.

## Review Focus

- Aluno da turma que nunca entrou (sem documento): aparece como "ainda não entrou", sem quebrar contas nem o CSV.
- Documento com `dados` inválido ou sem `codigo` (contas antigas): ignorado sem erro; contas antigas ganham `codigo` no próximo envio.
- Token vencido (1 h): o painel renova com o `refreshToken` antes de desistir.
- Mais de 300 alunos: a listagem do Firestore vem em páginas (`pageToken`); ler todas.
- Questão que saiu do banco (id sem texto): mostrar o id, não "undefined".

---

### Task 1: App do aluno grava a letra marcada e envia o código

**Files:**
- Modify: `perfil.js` (`registrar`), `script.js:276` (passar `oi`), `nuvem.js` (`enviar`: campo `codigo`), `README.md` (regras novas e passo do professor)
- Test: `tests/unit/perfil.test.ts` (criar ou ampliar), `tests/unit/nuvem.test.ts` (criar)

**Interfaces:**
- Produces: `Perfil.registrar(id: string, ok: boolean, letra?: number)`; entrada do perfil `[tent, acertos, ultimo, {letra: contagem}?]` (`letra` = índice original da alternativa em `d.o`, `oi`; ausente quando `oi < 0`). Documento `alunos/{uid}` com `codigo: stringValue` (o `cod` da sessão).

- [ ] **Step 1: testes que falham**
  - `registrar('m001', false, 2)` duas vezes → `ler().m001[3]` igual a `{2: 2}`; `registrar('m001', true, 0)` → `{0:1, 2:2}`.
  - `registrar('m001', true)` sem letra → entrada sem índice 3; entrada antiga `[3,1,0]` continua funcionando com `peso`.
  - `enviar` (fetch simulado): corpo tem `fields.codigo.stringValue === 'K7M2-QX9P'` e a URL tem `updateMask.fieldPaths=codigo`.
- [ ] **Step 2:** `npm test -- perfil nuvem` → FALHA.
- [ ] **Step 3:** implementar; em `script.js:276` trocar para `window.Perfil.registrar(d.id, ok, oi)`. README: regra do aluno com `hasOnly(['dados','ts','codigo'])` e `request.resource.data.get('codigo','') is string`; bloco do professor (`professores/{uid}` leitura/escrita e `alunos/{uid}` leitura quando `request.auth.token.email == "SEU-EMAIL"`); passo "Authentication → Adicionar usuário" para a conta do professor; link `.../painel-professor/`.
- [ ] **Step 4:** `npm test` → tudo passa; `cd build && python3 testes.py --mudou` → passa (inclui `t_cod`/`t_hist`).
- [ ] **Step 5:** commit "App do aluno guarda a letra marcada e envia o código".

### Task 2: Cálculos do painel (funções puras)

**Files:**
- Create: `painel-professor/painel-calculo.js`
- Modify: `vitest.config.ts` (`coverage.include` ganha `'painel-professor/*.js'`)
- Test: `tests/unit/painel-calculo.test.ts`

**Interfaces:**
- Consumes: formato de `dados` (`{perfil, q: {prefixo: {book, hist:[{d,a,s,n}]}}, selos}`) e da Task 1.
- Produces `window.PainelCalculo`:
  - `resumoAluno(dados, quizzes, agora) → {resp, acertos, pc, ultima, porQuiz: {quizId: {resp, acertos, pc}}, semanas: [{inicio, rodadas}], atencao: boolean}` — `ultima` = maior `perfil[id][2]` ou `hist.d`; quiz da questão pela 1ª letra do id (`quizzes[i].letra`); `semanas` = últimas 8 semanas.
  - `resumoTurma(codigos, alunosPorCodigo, quizzes, agora) → {linhas: [{codigo, entrou, resumo|null}], porQuiz, atencao: [codigo]}`.
  - `maisErradas(listaDados, n=10) → [{id, tent, erros, letraMaisEscolhida|null}]` (ordena por erros, depois por % de erro; letra = alternativa errada mais contada no índice 3).
  - `csvTurma(nomeTurma, resumoTurma, quizzes) → string` (BOM + `;`; colunas: código, situação, respondidas, % acertos, última atividade, uma coluna de % por quiz).

- [ ] **Step 1: testes que falham** (com `agora` fixo):
  - aluno com 10 respostas e 4 acertos → `pc 40`, `atencao true`; com 10/8 e última há 8 dias → `atencao true`; 10/8 há 2 dias → `false`; 0 respostas → `atencao false`, `pc null`.
  - `porQuiz`: ids `m001` e `q005` caem em `mec` e `eletro`.
  - `resumoTurma` com um código sem documento → linha `{entrou:false, resumo:null}` e fora de `porQuiz`.
  - `maisErradas` com duas questões e letras `{1:3, 2:1}`, certa = 0 → `letraMaisEscolhida 1`; limite de 10.
  - `csvTurma` começa com `\uFEFF`, usa `;`, aluno que não entrou tem "ainda não entrou".
  - `dados` com `perfil` ausente → resumo vazio sem erro.
- [ ] **Step 2:** `npm test -- painel-calculo` → FALHA.
- [ ] **Step 3:** implementar (a certa vem do banco; `maisErradas` recebe `certaDe(id) → number|undefined` como 3º parâmetro opcional para excluir a certa).
- [ ] **Step 4:** `npm test -- painel-calculo` → PASSA.
- [ ] **Step 5:** commit.

### Task 3: Conversa com a nuvem e códigos

**Files:**
- Create: `painel-professor/painel-nuvem.js`, `painel-professor/painel-codigos.js`
- Modify: `build/mockfb.py` (rotas novas, abaixo)
- Test: `tests/unit/painel-nuvem.test.ts`, `tests/unit/painel-codigos.test.ts`

**Interfaces:**
- Produces `window.PainelNuvem` (lê `window.FIREBASE_CONFIG` ou o nome que `firebase-config.js` já usa):
  - `configurada() → boolean`; `entrar(email, senha) → Promise<sessao>`; `sair()`; `sessao() → {email, uid}|null` (guardada em `localStorage` `painel:sessao`, com renovação por `securetoken.googleapis.com/v1/token`).
  - `listarAlunos() → Promise<{[codigo]: {uid, dados, ts}}>` (GET `documents/alunos?pageSize=300`, seguindo `nextPageToken`; ignora documento sem `codigo` ou com `dados` que não abre).
  - `lerTurmas() → Promise<[{nome, codigos}]>`; `gravarTurmas(turmas) → Promise` (doc `professores/{uid}`, campo `turmas` texto JSON).
  - Erros com mensagem em português: `"senha"`, `"sem internet"`, `"sem permissão"` (403: regras do professor não coladas).
- Produces `window.PainelCodigos.gerar(n: number, existentes: string[]) → string[]` (únicos, sem repetir `existentes`, `crypto.getRandomValues`, n entre 1 e 60).
- `mockfb.py`: GET `documents/alunos` (lista, com `pageToken` a cada 2 docs para testar páginas), GET/PATCH `documents/professores/{uid}`, login de professor fixo (`prof@teste` / `123456`).

- [ ] **Step 1: testes que falham** (fetch simulado): login guarda sessão; 401 → renova e repete uma vez; lista com 2 páginas junta tudo; doc sem `codigo` ignorado; 403 → erro "sem permissão"; `gerar(30, [])` dá 30 únicos no formato; `gerar(5, x)` não repete `x`.
- [ ] **Step 2:** `npm test -- painel-nuvem painel-codigos` → FALHA.
- [ ] **Step 3:** implementar.
- [ ] **Step 4:** PASSA.
- [ ] **Step 5:** commit.

### Task 4: Telas, PWA e teste de navegador

**Files:**
- Create: `painel-professor/index.html`, `manifest.webmanifest`, `sw.js` (cache próprio `painel-vN`), `estilo-painel.css`, `painel-app.js` (rotas por `#entrar`, `#turmas`, `#turma/<i>`, `#aluno/<codigo>`), `painel-turmas.js` (lista, nova turma com nome + quantidade, imprimir códigos), `painel-turma.js` (tabela de alunos com destaque de atenção, assuntos, mais erradas com texto da questão e alternativa mais escolhida, botão Baixar planilha), `painel-aluno.js` (por assunto, assuntos abaixo de 60%, rodadas por semana em barras simples)
- Create: `build/t_painel.py`; Modify: `build/testes_mudou.py` (`painel-professor/` e `perfil.js`/`nuvem.js` → `t_painel.py`)
- Test: `tests/unit/painel-telas.test.ts`

**Interfaces:**
- Consumes: Tasks 2 e 3. Texto das questões: carregar `../quizzes.js` e, sob demanda, `../perguntas-<quiz>.js` do quiz da questão (via `<script>` dinâmico); id sem texto → mostra o id.

- [ ] **Step 1: testes que falham**
  - Vitest: render da turma com 3 alunos (1 em atenção, 1 sem entrar) → linha com classe `atencao`, texto "ainda não entrou"; "Nuvem não configurada" quando `configurada()` é falso.
  - `t_painel.py` (mockfb): entrar com `prof@teste`, criar turma "1º A" com 3 códigos, semear 2 alunos no mock, abrir turma → 3 linhas, 1 em atenção, mais erradas com texto; baixar planilha (evento de download, começa com BOM); sem erros no console; captura em 390 px e 1280 px.
- [ ] **Step 2:** rodar → FALHA.
- [ ] **Step 3:** implementar (Icone para os ícones; sem emoji; `<link>` na ordem fontes → tokens → painel).
- [ ] **Step 4:** `npm test` e `cd build && python3 t_painel.py` → PASSAM.
- [ ] **Step 5:** commit.

### Task 5: Fechamento

**Files:** `CLAUDE.md` (riscar item 2, motor/arquivos novos na seção 8), `NOTAS.md`, `build/IDEIAS.md`, `GEMINI.md` (via `python3 build/gerar_gemini.py`), README (via `python3 build/gerar_readme.py`)

- [ ] **Step 1:** `bash build/tudo.sh` → sem erro; `python3 build/gerar_readme.py --verificar` → ok.
- [ ] **Step 2:** `npm test` e `cd build && python3 testes.py` (completo) → tudo passa.
- [ ] **Step 3:** atualizar `CLAUDE.md`, rodar `gerar_gemini.py`, anotar em `NOTAS.md` o que o dono precisa fazer (criar o Firebase, colar as regras com o e-mail dele, criar a conta de professor).
- [ ] **Step 4:** commit e push no ramo `claude/project-migration-code-review-u0258e`.
