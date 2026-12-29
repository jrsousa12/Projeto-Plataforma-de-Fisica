# Catálogo de peças das animações

Gerado por `build/catalogo_pecas.py`. Não editar à mão: reverter o script.

As peças ficam em `window.AN` e podem ser chamadas nos arquivos `figuras-animq-*.js`.
Nunca recopiar peças: se uma peça for útil em 2+ arquivos, movê-la para o kit (`figuras-anim-kit.js`).

## Por arquivo

### figuras-anim-kit.js (10 peça(s))

- **`N.chama(x, y, cl)`**
  - chama de fogo; (x, y) = base da chama

- **`N.seta(x1, y1, x2, y2, c, cl, w)`**
  - seta em qualquer direção, de (x1,y1) até (x2,y2); cor c, espessura w (padrão 3)

- **`N.raio(x1, y1, x2, y2, cl, col, dash, meio)`**
  - raio de luz; ponta no fim (padrão) ou no meio (meio = verdadeiro, estilo da óptica)

- **`N.tracejado(x1, y1, x2, y2, cl)`**
  - linha tracejada fraca (guia, normal, prolongamento)

- **`N.onda(x0, x1, y, A, lam, ph, st)`**
  - caminho "d" de uma onda senoidal de x0 a x1, em torno de y; amplitude A, comprimento lam, fase ph, passo st

- **`N.curva(x0, L, y, A, fn)`**
  - caminho "d" de uma curva qualquer: fn(u), u de 0 a 1, ao longo de L a partir de x0

- **`N.escala(x0, y0, w, h, xm, ym)`**
  - escala: valor -> pixel; origem (x0,y0), tamanho w×h, máximos xm e ym

- **`N.eixos(x0, y0, w, h, o)`**
  - eixos em L com rótulos: o = {xl, yl, xe, ye (valores nas pontas), yIni (origem, padrão "0"), xIni (extra sob a origem)}

- **`N.traco(fn, n, gx, gy)`**
  - caminho "d" da curva fn(u), u de 0 a 1 em n passos, já na escala (gx, gy)

- **`N.mola(x1, x2, y, n, a, cl)`**
  - mola horizontal de x1 a x2 na altura y; n voltas, meia-altura a (padrão 8)

### figuras-anim-pecas.js (7 peça(s))

- **`N.sb(t)`**
  - índice: tspan com subscrito

- **`N.ch(x, y, v, lab, cl, r)`**
  - carga elétrica: círculo com sinal e rótulo abaixo

- **`N.dm(x1, x2, y, txt, cl)`**
  - cota horizontal

- **`N.dv(x, y1, y2, txt, cl)`**
  - cota vertical (texto à esquerda)

- **`N.ar(x, y, len, deg, cls, w)`**
  - seta em qualquer direção: sai de (x,y), comprimento len, ângulo deg (0 = para a direita, 90 = para baixo)

- **`N.t(x, y, txt, o)`**
  - texto simples

- **`N.bk(x, y, w, h, lv, fill, cl)`**
  - béquer: paredes, líquido até a fração lv da altura

### figuras-anim-passos.js (8 peça(s))

- **`N.calc(key, alt, o)`**
  - animação de resolução: cena (svg final) + passos [[tempo,"linha1|linha2"],...]; elementos de classe sK entram no passo K

- **`N.seq(cl, x, y, vals, times, T, o)`**
  - texto que muda ao longo do tempo (medidor): vals[i] fica visível de times[i] até times[i+1]; o último permanece

- **`N.scene(key, alt, H, s, tr, T, caps, times)`**
  - registra animação com legendas (resolve cena + passos)

- **`N.el(x, y, c)`**
  - elétron (−) e carga positiva (+) como pequenas bolas

- **`N.pl(x, y, c)`**

- **`N.nd(x, y, w, h, st)`**
  - pontinhos cinza = material neutro

- **`N.th(x, y, h, cl, lv, fill)`**
  - termômetro: tubo com mercúrio na classe cl (nível final lv de 0 a 1); animar com N.sc(".cl",T,[[t,nivel],...])

- **`N.jit(sel, T, segs)`**
  - tremor de moléculas: segs=[[t0,t1,passo,amplitude],...] devolve a trilha de translação

### figuras-anim.js (11 peça(s))

- **`N.reg(k, o)`**
  - fator de lentidão: todas as animações rodam mais devagar para dar tempo de ler

- **`N.tr(sel, T, pts, ease)`**
  - trilha de movimento: pts = [[t,x,y],...] em segundos; opcional escala [t,x,y,sx,sy]

- **`N.rot(sel, T, pts, ease)`**
  - trilha de rotação (graus)

- **`N.sc(sel, T, pts, ease)`**
  - trilha de escala (origem definida por style transform-origin no elemento)

- **`N.op(sel, T, pts)`**
  - trilha de opacidade: pts = [[t,o],...]

- **`N.vis(sel, T, t0, t1)`**
  - aparece em t0 (e some em t1, se informado)

- **`N.pr(sel, T, prop, pts, ease)`**
  - trilha de uma propriedade qualquer: pts [[t,valor],...]

- **`N.cap(list, times, T, y)`**
  - legendas: linhas separadas por "|"; times = instante em que cada legenda entra. A última fica.

- **`N.arrow(x1, x2, y, cls, w)`**

- **`N.varrow(x, y1, y2, cls, w)`**

- **`N.run(svg, A)`**
  - roda as trilhas de um svg

## Total: 36 peça(s)

## Convenção
- `cl` = classe CSS opcional (animação/estilo).
- `c` / `col` = cor. `w` = espessura da linha.
- Funções que retornam string dão o `d` de um `<path>` ou um bloco SVG pronto para inserir.
- `N.tr`, `N.rot`, `N.sc`, `N.op`, `N.vis`, `N.pr` devolvem trilhas para `N.run()` / `N.reg()`.
- `N.cap`, `N.scene`, `N.calc`, `N.seq` registram animações completas com legendas.
