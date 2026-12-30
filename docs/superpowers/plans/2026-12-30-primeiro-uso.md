# Primeiro uso mais fácil — Plano de implementação

> **Para quem executa:** usar superpowers:executing-plans (ou subagent-driven-development), tarefa por tarefa. Passos com caixas (`- [ ]`).

**Objetivo:** o aluno que abre o app pela primeira vez encontra as lições e as ferramentas de estudo sem procurar.

**Arquitetura:** mudanças pequenas nos módulos que já existem (`app-missao.js`, `app-licao.js`, `index.html`, CSS) e um módulo novo para o passeio (`app-passeio.js`). O `script.js` não cresce.

**Tecnologia:** HTML/CSS/JS puro; testes de navegador em Python + Playwright (`build/t_*.py`); contas puras no Vitest.

**Spec:** avaliação de primeiro uso de 30/12/2026 (conversa com o dono; resumo em `NOTAS.md` ao concluir).

## Regras gerais
- Textos em PT-BR, sem emoji; ícones com `Icone('nome')` / `data-ic`.
- Nenhum arquivo de código acima de 300 linhas; nada novo no `script.js` além de ganchos de 1 linha.
- Não reordenar os `<link>` de CSS; `sw.js`, `versao.json` e README só pelos scripts.
- Todo teste fica em `build/t_<assunto>.py` e entra no mapa `REGRAS` de `build/testes_mudou.py`.
- Ao fim de cada tarefa: `python3 build/testes.py --mudou`, commit no ramo de trabalho.

## Pontos de atenção (testar em cada tarefa dona)
1. Tema do dia sem lição (ex.: "Cientistas e história") → a missão vai direto às questões (Tarefa 2).
2. Aluno fecha a lição no meio → a missão não começa; o cartão continua igual (Tarefa 2).
3. Modo projetor ligado → o passeio não aparece (Tarefa 4).
4. Celular de 360 px e tema escuro → blocos da tela do assunto legíveis, sem rolagem lateral (Tarefa 3).
5. Aluno antigo (já tem respostas guardadas) → o passeio não aparece (Tarefa 4).

---

### Tarefa 1: Limpeza rápida (Resumo rápido e dois defeitos de tela)

**Arquivos:** `index.html`, `script.js` (linha 753), `estilo-inicio.css`, `app-acolhida.js`; testes `build/t_menu3.py`, `build/t_projetor.py`, `build/t_acolhida.py`.

- [ ] Teste `t_menu3.py`: na tela do assunto não existe `#home details.sum:not(#ler)` visível; a Colinha (`#formopen`) segue visível. `t_projetor.py`: o `<small>` de `#projb` fica abaixo do título (topo do small > topo do texto + 10 px). `t_acolhida.py`: com `#bemvindo` visível, o rótulo "Escolha o quiz" do `#landing` está escondido; depois de "Começar", aparece.
- [ ] Rodar os três: falham.
- [ ] Tirar o `<details class="sum">` do `#home` (o dado `QZ.resumo` continua: Colinha, busca, véspera e tema usam); a linha 753 do `script.js` passa a checar se o elemento existe. CSS: `#projb small{display:block}`. `app-acolhida.js`: esconde/mostra o `.cnt` do `#landing` junto com o `#bemvindo`.
- [ ] Rodar os três: passam. `testes.py --mudou`. Commit "Tela do assunto: sai o Resumo rápido; ajustes no projetor e na acolhida".

### Tarefa 2: A missão começa pela lição quando o tema é novo

**Arquivos:** `app-licao.js`, `app-missao.js`, `app-sugestao.js`; teste `build/t_missao.py` (ampliar), `build/t_sugestao.py`.

**Interfaces (produz):**
- `Licao.de(quizId, area) → lição | null` (a lição do tema; `null` se não houver).
- `Licao.ui.abrir(l, voltar, depois)` — `depois` opcional: se vier, a tela final troca "Praticar este tema" por "Começar as questões", que chama `depois()`.

- [ ] Teste `t_missao.py`, aluno novo em Eletrodinâmica: o cartão diz "Lição + 8 questões"; "Começar missão" abre o painel `#licao` na lição do tema do dia; na tela final, "Começar as questões" inicia a rodada com as 8 da missão. Aluno com o tema em `<prefixo>licoes`: o cartão diz "8 questões" e o botão vai direto às questões. Tema do dia sem lição: direto às questões. Fechar a lição no meio: nenhuma rodada começa e o cartão segue igual.
- [ ] Rodar: falha.
- [ ] Implementar `Licao.de` e o parâmetro `depois` em `app-licao.js`; em `app-missao.js`, o clique em `#misir` usa `Licao.de` + `Licao.feitas(prefixo)` para decidir entre abrir a lição ou chamar `at.iniciar(lista)`.
- [ ] Teste `t_sugestao.py`: em assunto nunca começado, o "Começar" da Sugestão do dia abre a tela do assunto (com a missão), e não um quiz de 10. Rodar (falha), ajustar `app-sugestao.js` (texto: "Comece pela missão de hoje"), rodar (passa).
- [ ] `testes.py --mudou`. Commit "Missão: tema novo começa pela lição".

### Tarefa 3: Tela do assunto em blocos (só depois do sim do dono ao desenho)

**Arquivos:** `index.html` (marcação do `#home`), `estilo-inicio.css`, `estilo-largas.css` (se o tablet precisar); testes `build/t_assunto.py`, `build/t_projetor.py`, `build/t_largas.py`.

- [ ] Mostrar ao dono uma imagem da tela proposta (celular): **Hoje** (missão, reforço, prova) → **Estudar** (Temas, Colinha, Busca) → **Praticar** (Modo estudo, Cronometrado, Simulado, Laboratório; Ajustar rodada logo abaixo) → **Para o professor** (bloco fechado: Lista para imprimir, Modo projetor). Esperar o sim.
- [ ] Teste `t_assunto.py`: os títulos dos blocos aparecem nessa ordem; `#sopen` e `#projb` ficam dentro de um `<details>` fechado; a 360 px a página não rola para o lado (`scrollWidth <= 360`), nos temas claro e escuro.
- [ ] Rodar: falha.
- [ ] Reordenar a marcação do `#home` (mantendo todos os `id`, que os módulos usam); estilos dos títulos de bloco em `estilo-inicio.css`.
- [ ] Rodar `t_assunto.py`, `t_projetor.py`, `t_largas.py`: passam. `testes.py --mudou`. Commit "Tela do assunto em blocos: Hoje, Estudar, Praticar".

### Tarefa 4: Passeio rápido na primeira vez

**Arquivos:** criar `app-passeio.js` (< 120 linhas); `index.html` (script, depois de `app-missao.js`), lista BASE do `sw.js` (à mão, só a lista), estilo no fim de `estilo-inicio.css`; teste novo `build/t_passeio.py` + linha em `REGRAS`.

**Interfaces (produz):** `Passeio.precisa() → boolean` (conta pura: sem `eletriz:passeio`, sem respostas guardadas e sem projetor); `Passeio.mostrar()`; guarda `eletriz:passeio = "1"` ao terminar ou pular.

- [ ] Teste `t_passeio.py`: aluno novo, ao abrir a tela do assunto pela 1ª vez, vê 3 dicas em sequência apontando `#missao`, `#licopen` e a aba Revisar ("Próxima", "Pular"); ao reabrir, não vê mais. Aluno antigo (perfil com respostas) não vê. Projetor ligado não vê. Foco no botão da dica e Esc fecha.
- [ ] Rodar: falha.
- [ ] Implementar `app-passeio.js`; chamar `Passeio.mostrar()` quando a tela do assunto abre (pelo mesmo gancho que já monta a missão, sem tocar no `script.js`).
- [ ] Rodar: passa. `testes.py --mudou`. Commit "Passeio rápido para o aluno novo".

### Tarefa 5 (opcional, decisão do dono): nome do app

- [ ] O dono escolhe o nome (sugestão: "Física: estudo e quiz"). Trocar em `index.html` (`<title>` e topo), `manifest.webmanifest`, `build/gerar_readme.py`; ajustar os testes que conferem o título (`grep -l "Quiz de Física" build/t_*.py`). Commit.

### Tarefa 6: Fechamento

- [ ] `python3 build/testes.py` completo (~15 min); corrigir o que falhar.
- [ ] `python3 build/versao.py --grande`; `bash build/tudo.sh`.
- [ ] Anotar em `NOTAS.md` e no `CLAUDE.md` (motor novo `app-passeio.js`, regras da missão com lição); `python3 build/gerar_gemini.py`.
- [ ] Atualizar a versão de teste (artefato 9a6d0e7f…) para o dono testar no celular.
- [ ] Juntar ao `main` só com o sim do dono.
