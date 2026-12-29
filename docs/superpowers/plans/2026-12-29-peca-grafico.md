# Peça de gráfico com eixos — plano de execução

> **Para agentes:** usar superpowers:subagent-driven-development ou superpowers:executing-plans, tarefa por tarefa. Passos com `- [ ]`.

**Meta:** uma peça de gráfico no kit, sem cópias nos arquivos de fenômeno, e um motor que transforma uma descrição curta (dados) numa figura estática `FIG["graf_<id>"]`.

**Arquitetura:** peças `N.escala`, `N.eixos`, `N.traco` em `figuras-anim-kit.js`; `figuras-fenomeno-base.js` e `-mec.js` passam a usá-las. Figura estática: dados em `figuras-grafico-dados.js` (gerado pelo motor), desenho em `figuras-grafico.js` (mesmo padrão de `figuras-animq-auto-dados.js` + `figuras-animq-auto.js`). Motor `build/grafico.py` confere, grava e liga a figura à questão.

**Ferramentas:** JS puro (ES5, estilo dos arquivos vizinhos), Python 3.12, Playwright (`build/navegador.py`).

**Desenho:** `docs/superpowers/specs/2026-12-29-peca-grafico-design.md`

## Regras gerais
- Nenhum arquivo acima de 300 linhas (ideal < 200). `figuras-fenomeno-mec.js` está com 298: só pode diminuir.
- Visual das cenas atuais idêntico: `node build/catalogo_cenas.js` dá a mesma impressão digital antes e depois.
- Sem cor fixa: só `currentColor`, `var(--acc)`, `var(--neg)`.
- Números mostrados com vírgula decimal (padrão `f()` de `figuras-fenomeno-base.js`).
- Quadro das figuras estáticas: `viewBox 0 0 320 140` (fixo em `script.js:223`).
- Nomes e comentários em português; não ler bancos (`questao.py` para alterar questão).
- Arquivos gerados (`figuras-grafico-dados.js`, `sw.js`, README, `catalogo_pecas.md`, `GEMINI.md`) só pelos scripts.

## Foco da revisão
1. Ponto fora dos eixos (ex.: y = 25 com eixo até 20) → motor recusa com o id da questão e o ponto.
2. Rótulo longo (> 12 caracteres) que sobrepõe → motor recusa.
3. Valor decimal nas pontas dos eixos (2.5) → aparece "2,5".
4. Modo escuro: SVG gerado sem cor `#hex` nem `black`/`white`.
5. Fórmula da curva inválida ou perigosa (`__import__`) → erro claro, nada é executado.

---

### Tarefa 1: peças de gráfico no kit

**Arquivos:** alterar `figuras-anim-kit.js`; criar `build/t_grafico.py`; alterar `build/testes_mudou.py`.

**Interfaces (produz):**
- `N.escala(x0, y0, w, h, xm, ym) -> {gx: fn(v)->px, gy: fn(v)->px}`: `gx(v)=x0+w*v/xm`, `gy(v)=y0-h*v/ym`.
- `N.eixos(x0, y0, w, h, o) -> string SVG`, `o = {xl, yl, xe, ye, xIni, yIni}`: mesmo desenho do `axes` atual de `figuras-fenomeno-base.js:9` (path em L, textos com `N.t`); `yIni` = rótulo da origem no eixo y (padrão `"0"`); `xIni` = rótulo extra sob a origem, alinhado à esquerda (só se dado).
- `N.traco(fn, n, gx, gy) -> string "d"`: `M`/`L` de `i=0..n`, `u=i/n`, ponto `(gx(u), gy(fn(u)))`, arredondado a 0,1 (como `r()`).

- [ ] **1. Teste que falha** em `build/t_grafico.py` (abre `index.html?q=mec` com `abrir`, porta 8123 como `t_fonte.py`), com `pg.evaluate`:
  - `escala(40,120,200,100,10,20)`: `gx(5)==140`, `gy(10)==70`.
  - `eixos(40,120,200,100,{xl:"s",yl:"v (m/s)",xe:"10",ye:"20"})` contém `M40 16V120H244`, `10 s`, `v (m/s)`, e exatamente um texto `0`; com `yIni:"5"` não contém texto `0` e contém `5`.
  - `traco(function(u){return u},2,gx,gy)` == `"M40 120 L140 70 L240 20 "`.
- [ ] **2.** `python3 build/t_grafico.py` → FALHOU (peças não existem).
- [ ] **3.** Escrever as três peças no kit, cada uma com comentário de uma linha.
- [ ] **4.** Teste passa. Acrescentar em `REGRAS` de `testes_mudou.py`: `(r'^(figuras-anim-kit|figuras-grafico.*)\.js$|^build/grafico.*\.py$', ['t_grafico.py'])` (se o kit já tem regra, só somar `t_grafico.py` a ela).
- [ ] **5.** Commit: "Kit: peças de gráfico (escala, eixos, traço)".

### Tarefa 2: tirar as cópias dos arquivos de fenômeno

**Arquivos:** alterar `figuras-fenomeno-base.js`, `figuras-fenomeno-mec.js`.

**Consome:** `N.escala`, `N.eixos`, `N.traco` (Tarefa 1).

- [ ] **1.** `node build/catalogo_cenas.js` → anotar a impressão digital. Confirmar que ela cobre as cenas de fenômeno (`grep -c` de uma chave de `xy(`/`uv(` em `build/CENAS.md`); se não cobrir, comparar com um script de uma linha que imprime `JSON.stringify(window.ANIM[chave])` das cenas de `uv`, `vert`, `mu`, `xy` antes e depois.
- [ ] **2.** `base`: `axes(x0,y0,w,h,xl,yl,xe,ye,x0t)` vira um apelido de `N.eixos(..., {xl,yl,xe,ye,xIni:x0t})` (o `window.FEN.axes` continua existindo); `gx/gy/path` de `xy` usam `N.escala` e `N.traco`.
- [ ] **3.** `mec`: apagar a cópia de `axes`; as chamadas passam o 9º argumento como `yIni` (`N.eixos(..., {yIni:x0t})`); `gx/gy` de `uv`, `vert`, `mu` e o gráfico da linha ~97 usam `N.escala`; o laço de `vert` vira `N.traco`.
- [ ] **4.** Impressão digital igual à do passo 1; `wc -l` dos dois arquivos menor que antes; `python3 build/testes.py --mudou` passa.
- [ ] **5.** Commit: "Fenômeno: gráficos usam as peças do kit (sem cópias)".

### Tarefa 3: figura estática a partir de dados

**Arquivos:** criar `figuras-grafico.js`, `figuras-grafico-dados.js`; alterar `quizzes.js` (os dois arquivos logo depois de `figuras-anim-kit.js` em todos os quizzes), `build/gerar_readme.py` (descrição dos dois); ampliar `build/t_grafico.py`.

**Interfaces (produz):**
- `figuras-grafico-dados.js`: `window.GRAF=/*GRAF:BEGIN*/[ ... ]/*GRAF:END*/;` com cabeçalho "gerado por build/grafico.py: não edite à mão". Começa `[]`.
- Item: `{key:"graf_<id>", alt:texto, x:[rótulo, máx], y:[rótulo, máx], curvas:[{pontos:[[x,y],...], cor:"acc"|"neg"}], marcas:[[x,y]], guias:bool, area:bool}` (`area` só na 1ª curva; `guias` = tracejado das marcas até os eixos com `N.tracejado`).
- `window.Grafico.desenhar(item) -> string SVG` e registro automático `FIG[item.key]={a:item.alt, s:svg}` para cada item de `window.GRAF`.
- Área de desenho no quadro 320×140: `x0=48, y0=118, w=236, h=92` (ajustar só se o texto cortar; anotar o valor final).

- [ ] **1. Teste que falha** (`t_grafico.py`): `Grafico.desenhar({x:["t (s)",10],y:["v (m/s)",2.5],curvas:[{pontos:[[0,0.5],[10,2]]}],marcas:[[10,2]],guias:true,area:true,alt:"a",key:"graf_t"})` contém `2,5` (vírgula), `v (m/s)`, um `<circle`, `stroke-dasharray` (guia), `fill-opacity` (área); não casa `/#[0-9a-f]{3,6}|black|white/i`.
- [ ] **2.** Falha. **3.** Escrever `figuras-grafico.js` (< 120 linhas) com as peças do kit; números pelas pontas com vírgula. **4.** Passa; `node validar-banco.js` sem erro novo.
- [ ] **5.** Commit: "Figura estática de gráfico a partir de dados".

### Tarefa 4: motor `build/grafico.py`

**Arquivos:** criar `build/grafico.py` (comandos) e `build/grafico_dados.py` (conferir, calcular pontos, gravar); ampliar `build/t_grafico.py` (parte sem navegador, roda antes).

**Interfaces:**
- Entrada (JSON): mesmo item da Tarefa 3, sem `key`, e cada curva pode trazer `"funcao": "5 + 1.5*x"` no lugar de `pontos` (24 pontos de 0 a `x máx`).
- `grafico_dados.conferir(d) -> list[str]` (erros; vazio = ok): eixos com máx > 0; rótulos ≤ 12 caracteres; 1 a 3 curvas; pontos com 0 ≤ x ≤ xmáx e 0 ≤ y ≤ ymáx (mensagem com o ponto); `cor` em `acc`/`neg`; `alt` com 10 a 200 caracteres.
- `grafico_dados.pontos(expr, xmax, n=24) -> list` com `ast`: só números, `x`, `+ - * / **`, parênteses e `sqrt/sin/cos/exp/log`; qualquer outra coisa → `ValueError("fórmula não permitida: ...")`.
- `grafico_dados.gravar(item)`: substitui o item de mesma `key` ou acrescenta (como `gravar_moldes` de `build/novas_moldes.py:61`).
- CLI: `python3 build/grafico.py ID arq.json` → confere (erros com o ID e para), grava com `key=graf_<ID>`, liga `f="graf_<ID>"` pela `build/questao.py`, roda `node validar-banco.js` e imprime uma linha: `graf_<ID>: N curvas, M marcas; questão ligada`. `--conferir arq.json` só confere.

- [ ] **1. Testes que falham** (Python puro, no início de `t_grafico.py`): ponto `[10,25]` com y até 20 → erro contendo `25`; rótulo de 13 caracteres → erro; `pontos("__import__('os')",10)` → `ValueError`; `pontos("2*x",10,n=2)` == `[[0,0],[5,10],[10,20]]`; gravar duas vezes a mesma `key` num arquivo temporário → 1 item.
- [ ] **2.** Falham. **3.** Escrever os dois arquivos (`grafico_dados.gravar` aceita o caminho do arquivo, para o teste usar uma cópia). **4.** Passam.
- [ ] **5.** Teste de ponta a ponta numa cópia: rodar o CLI contra uma questão de Mecânica de verdade **apenas em cópia temporária do projeto** (ou desfazer com `git checkout` dos dois arquivos no fim do teste) e conferir no navegador que `FIG["graf_<ID>"]` existe e a questão mostra o SVG.
- [ ] **6.** Commit: "Motor de gráficos: build/grafico.py".

### Tarefa 5: documentação, geração e bateria final

**Arquivos:** `CLAUDE.md` (item 5 riscado com data; motor na seção 8), `build/CLAUDE.md` (peças `N.escala/N.eixos/N.traco` e "figura estática de gráfico → `grafico.py`"), `NOTAS.md` (o que foi feito; próximo: figuras `[redesenhar]` quando o dono trouxer Word), `build/IDEIAS.md` (item 3 riscado).

- [ ] **1.** Editar os quatro textos (curto).
- [ ] **2.** `python3 build/catalogo_pecas.py`, `python3 build/gerar_gemini.py`, `bash build/tudo.sh` (versão do `sw.js`, README) → sem erro.
- [ ] **3.** `npm test` (todos ok) e `cd build && python3 testes.py` (completo) → anotar o resultado.
- [ ] **4.** Commit "Gráficos: documentação e versão" e `git push -u origin claude/project-migration-code-review-u0258e`.
