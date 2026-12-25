# Painel do professor — desenho (aprovado pelo dono em 25/12/2026)

## Intenção
O professor quer acompanhar as turmas sem ferramentas de professor dentro do app do aluno. Modelo: o painel do projeto de Matemática (`jrsousa12/Matematica`, `painel-professor-9ano/`), mas os dados chegam **pela nuvem** (Firebase), não por arquivo. O dono vai ligar a nuvem (hoje `firebase-config.js` está vazio). Substitui a exportação JSON e o planejamento do Kahoot (item 2 do `CLAUDE.md`).

## Metas
- App separado `painel-professor/` no mesmo site (GitHub Pages), instalável (PWA própria: `manifest`, `sw.js`).
- Entrar com e-mail e senha do professor (Firebase Auth, REST, como `nuvem.js`).
- Turmas: criar turma, gerar códigos (mesmo formato de 8 caracteres do editor, `XXXX-XXXX`), imprimir a lista; turmas guardadas na nuvem.
- Turma: lista de alunos (código, última atividade, questões respondidas, % de acertos), destaque "precisa de atenção" (mais de 7 dias sem atividade ou menos de 50% de acertos), acertos por assunto, 10 questões mais erradas (abre o texto).
- Aluno: acertos por assunto, temas fracos, rodadas por semana.
- Baixar planilha CSV da turma (abre no Excel; separador `;`, UTF-8 com BOM).
- **Alternativa marcada:** o app do aluno passa a guardar a letra escolhida em cada resposta; o painel mostra, nas mais erradas, a alternativa errada mais escolhida.

## Fora (agora)
Atividades/simulados por código, importação por arquivo, edição de questões (fica no `editor.html`), plano pago do Firebase (Cloud Functions).

## Antimetas
- Nome real de aluno na nuvem (só código; apelido opcional que o aluno já escolhe fica de fora do painel).
- Painel quebrar o app do aluno, ou o app do aluno passar a depender do painel.
- Quebrar o histórico já salvo (o formato novo precisa ler o antigo).

## Restrições
- JS puro, sem framework, sem SDK do Firebase (REST, como `nuvem.js`); arquivos < 200 linhas; nomes em português.
- Plano gratuito (Spark): o painel lê os documentos e calcula tudo no aparelho do professor.
- Testes: Vitest (`tests/unit/painel-*.test.ts`) com o Firebase simulado; teste de navegador `build/t_painel.py` (com `build/mockfb.py`) e entrada no mapa `build/testes_mudou.py`.
- Visual: tokens da identidade (`estilo-tokens.css`, `estilo-fontes.css`), ícones `Icone()`/`data-ic`, sem emoji.

## Formas consideradas
1. **Painel lê direto da nuvem com a conta do professor** (escolhida pelo dono): grátis, sem servidor; cálculo no aparelho.
2. Nuvem calcula resumos (Cloud Functions): exige plano pago; descartada.
3. Nuvem + arquivo de reserva: mais trabalho; o arquivo pode vir depois.

## Dados
- Documento do aluno `alunos/{uid}`: campos `dados` (texto JSON, já existe) e `ts`; **novo campo `codigo`** (texto). `dados` já leva `perfil` (por questão: tentativas e acertos), `selos` e, por quiz, `book` e `hist` (rodadas `{d, a, s, n}`).
- **Letra marcada:** novo registro no perfil por questão com a contagem por alternativa (ex.: `perfil[id][2] = {letra: n}`), escrito em `Perfil.registrar` (chamado em `script.js:276`); fusão entre aparelhos soma como hoje; formato antigo continua válido (campo ausente = sem dados). Questões de número digitado não têm letra.
- Turmas do professor: documento `professores/{uid}` com `turmas: [{nome, codigos: [...]}]` (texto JSON).
- Código → uid: o painel lista `alunos` e casa pelo campo `codigo`. Aluno que ainda não entrou aparece como "ainda não entrou".

## Regras do Firebase (README)
- Aluno: como hoje, aceitando também `codigo` (`hasOnly(['dados','ts','codigo'])`).
- Professor: `allow read` em `alunos/{uid}` e `allow read, write` em `professores/{uid}` quando `request.auth.token.email == "<e-mail do professor>"` (o dono põe o próprio e-mail). A conta do professor é criada à mão no console (Authentication → Adicionar usuário).

## Telas
Entrar → Turmas → Turma (alunos, por assunto, mais erradas, baixar planilha) → Aluno. Questões e nomes dos assuntos vêm de `../quizzes.js` e dos bancos `../perguntas-*.js` (só para mostrar o texto das mais erradas, carregados sob demanda).

## Fica com quem constrói
Divisão em arquivos, desenho exato das telas (seguindo a identidade), cache no `sw.js` do painel, mensagens de erro (sem internet, senha errada, nuvem não configurada).
