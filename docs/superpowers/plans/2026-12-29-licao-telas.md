# Lição em telas — plano de execução

> **Para agentes:** executar com superpowers:executing-plans (decisão do dono: tudo nesta conversa). Passos com `- [ ]`.

**Meta:** botão Lições na tela do assunto, lista de lições e lição em telas (ideia, exemplo, atenção, guiado, fim), com 2 lições de Eletrodinâmica.

**Arquitetura:** dados em `licao-edin.js` (`window.LICOES.edin`, escrito à mão, conteúdo); tela em `app-licao.js` (`Licao.montar(botao, id, prefixo, praticar)`), visual em `estilo-licao.css`; um gancho no `script.js` ao lado de `Leitura.montar` (linha ~722).

**Desenho:** `docs/superpowers/specs/2026-12-29-licao-telas-design.md`

## Regras gerais
- Arquivos < 200 linhas (máx. 300); JS ES5 no estilo de `app-leitura.js`; nomes em português.
- Ícones só pelo `data-ic` (`livro`, `dica`, `certo`, `alvo`, `voltar`, `fechar`); sem emoji; sem cor fixa (variáveis do tema).
- CSS novo: `<link>` em `index.html` logo antes de `estilo-fontes.css` (os dois últimos não mudam de lugar); `sw.js` só pelo `build/versao.py`.
- `script.js`: só a linha do gancho (exceção tolerada; não mexer no resto).

## Foco da revisão
1. Assunto sem lições (ex.: `mec`) → botão escondido.
2. Guiado: avançar sem responder não é possível; 2ª errada mostra a certa.
3. "Praticar este tema" fecha a lição e começa rodada só da área.
4. Voltar do celular / fechar no meio → nada quebra; lição não fica "feita".
5. Texto longo demais numa tela → a conferência do conteúdo recusa.

---

### Task 1: tela da lição

**Arquivos:** criar `app-licao.js`, `estilo-licao.css`, `build/t_licao.py`; alterar `index.html` (botão `#licopen` com `data-ic="livro"` em "Para estudar", depois de `#labopen`; `<script src="app-licao.js">` junto de `app-leitura.js`; `<link>` do CSS), `script.js` (gancho), `build/testes_mudou.py` (regra `^(app-licao\.js|estilo-licao\.css|licao-.*\.js)$` → `t_licao.py`).

**Interfaces (produz):**
- Dados: `window.LICOES[quiz] = [{area, titulo, minutos, fonte, telas:[...], resumo:[...]}]`; telas `{tipo:"ideia", texto, figura?}`, `{tipo:"exemplo", titulo, enunciado, passos:[]}`, `{tipo:"atencao", erro, certo}`, `{tipo:"guiado", q, o:[4], a, dica, x:[motivo por alternativa], e}`; `[[texto]]` vira destaque.
- `Licao.montar(botao, quizId, prefixo, praticar)`: esconde o botão sem lições; senão mostra "Lições · N de M feitas" e liga a lista.
- `Licao.feitas(prefixo) -> [área]` (chave `<prefixo>licoes`).
- Painel `#licao` (criado pelo JS): lista → telas → fim.

- [ ] **1.** Teste (`t_licao.py`, via `run2.sh`): página `?q=edin` com lição de teste injetada antes do gancho (`add_init_script` definindo `window.LICOES={edin:[...]}` com 1 ideia, 1 exemplo, 1 atenção, 1 guiado, resumo):
  - botão visível com "0 de 1"; em `?q=mec` escondido;
  - abre a lista e a lição; barra "1 de 5"; Anterior desligado na 1ª;
  - guiado: Próxima desligada; alternativa errada mostra o motivo `x` e não a certa; 2ª errada mostra a certa; depois Próxima liga;
  - fim: "Concluir lição" grava `edin:licoes` com a área e o botão vira "1 de 1"; "Praticar este tema" fecha o painel e abre a rodada (tela da pergunta visível);
  - fechar no meio: não grava; sem erro na página.
- [ ] **2.** Rodar → falha. **3.** Escrever `app-licao.js` (< 200 linhas) e `estilo-licao.css`, botão, gancho. **4.** Passa; `npm test` sem quebra.
- [ ] **5.** Commit "Lição em telas: tela e botão Lições".

### Task 2: conteúdo das 2 lições de Eletrodinâmica

**Arquivos:** criar `licao-edin.js`; alterar `quizzes.js` (arquivo na lista do `edin`), `build/gerar_readme.py` (descrição), `build/grafico.py` (opção `--chave NOME desc.json`: grava sem ligar questão), `build/t_licao.py` (conferência), `build/t_grafico.py` (teste do `--chave`).

- [ ] **1.** Conferência do conteúdo no `t_licao.py` (roda com node, lê todos os `licao-*.js`): área existe em `quiz-<id>.js`; ao menos 1 ideia, 2 exemplos, 1 atenção, 1 guiado; ideia ≤ 320 caracteres, passo ≤ 160; guiado com 4 alternativas, `a` de 0 a 3, `x` com motivo nas 3 erradas, `dica`; resumo de 2 a 5; `fonte` com endereço de site de `build/fontes_confiaveis.json`; figura existe em `FIG`. Teste falha (arquivo não existe).
- [ ] **2.** Conferir a física (Toda Matéria / InfoEscola) de corrente elétrica (i = Q/Δt, ampère, sentido convencional, elétrons livres, velocidade de deriva × sinal) e 1ª lei de Ohm (U = R·i, ôhmico × não ôhmico, gráfico U × i reta pela origem).
- [ ] **3.** `--chave` no `grafico.py` + teste; gerar `graf_licao_ro` (U × i: reta de (0,0) a (2, 20), R = 10 Ω).
- [ ] **4.** Escrever `licao-edin.js`: `cr` e `ro`, 7 a 9 telas cada, exemplos do dia a dia (celular carregando, chuveiro), "atenção" com erro real (corrente "se gasta" na lâmpada; R muda com U no resistor ôhmico).
- [ ] **5.** Conferência passa; `node validar-banco.js`; `t_licao.py` passa. Foto de 2 telas no celular (para olhar). Commit "Lições de Eletrodinâmica: corrente e 1ª lei de Ohm".

### Task 3: fechamento
- [ ] `CLAUDE.md` (seção 8: "Lições em telas"; item 7 em andamento), `NOTAS.md`, `build/IDEIAS.md` (item 1 em andamento); `gerar_gemini.py`, `bash build/tudo.sh`, `npm test`, `testes.py --mudou`; revisão independente no fim; commit e push.
