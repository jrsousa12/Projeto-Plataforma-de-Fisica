# Textos para estudar (ler, marcar como lido, praticar o tema)

Aprovado pelo dono em 24/12/2026 ("pode seguir").

## Por quê
O dono vai trazer textos (pelo Gemini, no modelo das leituras de Ondas) para a plataforma deixar de ser só quiz:
o aluno lê, entende e pratica. Hoje há duas portas para textos (o bloco "Textos para ler" da tela do assunto e o botão
"Textos explicativos", uma biblioteca vazia), e o texto não conversa com o quiz.

## Objetivos
- Um lugar só: o bloco "Textos para ler" da tela do assunto (`#ler`). Sai o botão "Textos explicativos",
  a seção `#textos` e `app-textos.js`.
- Cada leitura mostra o tempo e a marca "lido"; o topo do bloco mostra "N de M lidas".
- No fim de cada leitura: botão "Terminei de ler" (marca lido) e "Praticar este tema" (quiz curto, 5 questões,
  só das áreas daquela leitura).
- Desempenho (aba) mostra "Textos lidos: N de M" do assunto aberto.
- Os outros 6 assuntos ganham leituras quando o dono trouxer a resposta do Gemini (motor já existe:
  `build/importar_estudo.py`); o app passa a mostrar qualquer `leitura-<quiz>.js` registrado.

## Não objetivos
- Caminho guiado/obrigatório (opção B das trilhas): o aluno lê à vontade.
- Escrever os textos agora: eles vêm do Gemini, um assunto por vez, conferidos antes.

## Abordagens consideradas
1. **Reaproveitar o bloco `#ler` e ligar cada leitura às áreas do quiz** (escolhida): pouco código, usa o filtro de áreas
   que o quiz já tem, nada novo para o aluno aprender.
2. Biblioteca única (`app-textos.js`) com busca e filtros: mais telas, fica longe do quiz do assunto.
3. Trilhas guiadas (ler → questões do texto → próximo): mais perto do outro app, mas exige ligar cada questão ao texto
   e trava o aluno; o dono escolheu ler à vontade.

## Como
- `leitura-areas.js` (dados): `window.LEITURA_AREAS = { onda: [["on"],["on"],["vs"],["qs","db"],["ec","fn","dp"],["db"]] }`,
  uma lista de áreas por leitura, na ordem. Ao importar um assunto novo, o Claude acrescenta a linha dele
  (`importar_estudo.py` lembra no fim).
- `app-leitura.js` (novo): depois que `script.js` preenche `#ler`, acrescenta em cada `details.rs` o rodapé com os dois
  botões, a marca "lido" no título e a contagem no topo. Guarda em `<prefixo>lidos` (lista de números) via `localStorage`.
- `script.js`: uma linha chama `Leitura.montar(...)`, e um gancho `praticar(areas)` começa uma rodada de 5 questões só
  daquelas áreas (sem mexer na seleção salva do aluno).
- `app-desempenho.js`: linha "Textos lidos".
- Testes: Vitest `tests/unit/app-leitura.test.ts`; navegador `build/t_leitura.py` (abrir Ondas, marcar lido, praticar).

## Deixado para quem constrói
Textos exatos dos botões e o visual do rodapé (seguir `estilo-inicio.css` e ícones Lucide, sem emoji).
