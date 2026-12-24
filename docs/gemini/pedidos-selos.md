> **Não é mais preciso** (24/12/2026): os selos ficaram definitivos em SVG. Guardado só como referência.

# Pedidos ao Gemini: selos de conquista

Textos prontos para copiar e colar no Gemini. São 12 imagens: **5 molduras** (uma por nível) e **7 centros** (um por assunto). O app junta as peças e monta os 35 selos. A ideia completa está em `docs/superpowers/specs/2026-12-24-selos-design.md`.

## Como usar (passo a passo)
1. Abra uma conversa nova no Gemini e use **a mesma conversa para as 12 imagens**: assim o estilo fica igual entre elas.
2. Cole primeiro o **Pedido 0 (regras de estilo)**. Espere o Gemini confirmar.
3. Cole os pedidos das molduras, **um de cada vez**, na ordem (1 a 5). Depois, os centros (6 a 12).
4. Quando gostar de uma imagem, baixe e salve com o nome indicado em cada pedido.
5. Se uma imagem sair com estilo diferente das outras, anexe uma imagem já aprovada e escreva: "Refaça seguindo exatamente o estilo desta imagem."
6. Confira cada imagem com a lista do final. Depois me mande as 12, e eu encaixo no app.

---

## Pedido 0: regras de estilo (colar primeiro)

```
Vou te pedir 12 imagens para os selos de conquista de um app educativo de física para alunos do ensino médio. São 5 molduras de medalha (uma por nível) e 7 ilustrações para o centro das medalhas (uma por assunto). O app vai encaixar cada centro dentro de cada moldura, então as 12 precisam parecer da mesma coleção.

FAÇA, em todas as imagens:
- Estilo de ilustração de jogo premium: rico em detalhes, acabamento brilhante, volumes bem marcados, bonito de colecionar. Pode ser exagerado e luxuoso.
- Luz sempre vindo de cima à esquerda, com reflexos e sombras coerentes com essa luz.
- Vista de frente, centralizada, simétrica quando fizer sentido.
- Fundo transparente (PNG). Se não conseguir transparente, use um fundo totalmente liso de uma cor só, que eu vou indicar em cada pedido, sem sombra no chão, sem degradê e sem textura.
- Formato quadrado, 1024 x 1024 pixels.
- Contornos limpos e nítidos, que fiquem bonitos tanto grandes quanto pequenos (como um ícone de 64 pixels).
- Cores vivas e saturadas, com bom contraste.

NÃO FAÇA, em nenhuma imagem:
- Nenhum texto, letra, número, fórmula, símbolo matemático ou logotipo.
- Nenhuma pessoa, rosto, mão ou mascote.
- Nada de cena de fundo, paisagem, mesa, moldura de quadro ou sombra projetada no chão.
- Nada cortado nas bordas: deixe uma margem livre em volta do desenho.
- Nada de estilo foto realista, 3D de plástico barato, desenho infantil, aquarela ou rabisco.
- Não mude o estilo de uma imagem para outra.

Responda só "Entendi" e espere o primeiro pedido.
```

---

## Molduras (5)

**Regras comuns das molduras.** O **centro precisa ficar vazio**: um círculo transparente (ou da cor de fundo pedida) ocupando cerca de **45% da largura**, bem no meio, porque é ali que entra a ilustração do assunto. Duas fitas penduradas embaixo, como numa medalha. **Cada nível precisa ser claramente mais rico que o anterior.**

### Pedido 1: Bronze. Salvar como `moldura-1-bronze.png`
```
Moldura 1 de 5: nível BRONZE, o primeiro selo da coleção.

FAÇA:
- Medalha de bronze polido, cor de cobre quente com reflexos alaranjados.
- Borda recortada em pequenos dentes, como uma roseta simples, com um aro liso por dentro.
- Duas fitas embaixo, em marrom avermelhado.
- Visual robusto e simples: é o nível de entrada, mas deve ser caprichado.
- Centro vazio: um círculo de cerca de 45% da largura, bem no meio, transparente.
- Se não conseguir fundo transparente, use fundo liso magenta puro (#FF00FF).

NÃO FAÇA:
- Pedras, asas, coroas, louros ou brilhos fortes (ficam para os níveis acima).
- Nada desenhado dentro do círculo do centro.
- Nenhum texto ou número.
```

### Pedido 2: Prata. Salvar como `moldura-2-prata.png`
```
Moldura 2 de 5: nível PRATA. Mesmo estilo e mesmo tamanho da moldura de bronze, porém mais rica.

FAÇA:
- Prata espelhada, fria, com reflexos azulados.
- Borda recortada mais elaborada que a do bronze, com relevos finos e um segundo aro decorado.
- Duas fitas embaixo, em cinza-azulado escuro.
- Centro vazio: círculo de cerca de 45% da largura, no meio, transparente.
- Se não conseguir fundo transparente, use fundo liso magenta puro (#FF00FF).

NÃO FAÇA:
- Pedras, asas ou coroa.
- Nada dentro do círculo do centro.
- Nenhum texto ou número.
```

### Pedido 3: Ouro. Salvar como `moldura-3-ouro.png`
```
Moldura 3 de 5: nível OURO. Mesmo estilo e tamanho das anteriores, claramente mais luxuosa que a prata.

FAÇA:
- Ouro brilhante e quente, com reflexos fortes.
- Ramos de louro dourados contornando a medalha pelos dois lados.
- Borda recortada com relevos ricos e um aro com pequenas bolinhas.
- Duas fitas embaixo, em laranja escuro e âmbar.
- Centro vazio: círculo de cerca de 45% da largura, no meio, transparente.
- Se não conseguir fundo transparente, use fundo liso magenta puro (#FF00FF).

NÃO FAÇA:
- Asas ou coroa (ficam para o nível lendário).
- Brilho embaçado em volta (o app coloca o brilho animado por cima).
- Nada dentro do círculo do centro. Nenhum texto ou número.
```

### Pedido 4: Cristal. Salvar como `moldura-4-cristal.png`
```
Moldura 4 de 5: nível CRISTAL. Mesmo estilo e tamanho das anteriores, mais rica e mais rara que a de ouro.

FAÇA:
- Medalha de cristal lapidado, com facetas que refletem azul-claro, lavanda e branco.
- Detalhes em prata clara e pequenas pedras azuis e lilases encrustadas no aro.
- Louros feitos de cristal pelos dois lados.
- Duas fitas embaixo, em azul-índigo.
- Centro vazio: círculo de cerca de 45% da largura, no meio, transparente.
- Se não conseguir fundo transparente, use fundo liso verde puro (#00FF00).

NÃO FAÇA:
- Coroa ou asas (ficam para o nível lendário).
- Aura ou névoa em volta (o app coloca a aura animada por cima).
- Nada dentro do círculo do centro. Nenhum texto ou número.
```

### Pedido 5: Lendário. Salvar como `moldura-5-lendario.png`
```
Moldura 5 de 5: nível LENDÁRIO, o selo mais raro da coleção. Mesmo estilo e tamanho das anteriores, a mais exagerada e espetacular de todas.

FAÇA:
- Ouro brilhante combinado com detalhes em roxo profundo.
- Um par de asas douradas abertas saindo das laterais.
- Uma pequena coroa no topo.
- Pedras preciosas coloridas (azul-claro, rosa e roxo) encrustadas no aro.
- Borda recortada muito elaborada, com várias camadas.
- Duas fitas embaixo, em roxo.
- Centro vazio: círculo de cerca de 45% da largura, no meio, transparente.
- Se não conseguir fundo transparente, use fundo liso verde puro (#00FF00).

NÃO FAÇA:
- Raios, estrelas ou brilhos soltos em volta (o app coloca esses efeitos animados por cima).
- Nada dentro do círculo do centro. Nenhum texto ou número.
- Não deixe as asas saírem da imagem: tudo dentro do quadrado, com margem.
```

---

## Centros (7)

**Regras comuns dos centros.** Cada ilustração fica **dentro de um círculo** e precisa caber no meio da moldura. Usa a **cor do assunto** como cor principal. **A física precisa estar certa**: o desenho não pode mostrar um fenômeno de um jeito errado.

### Pedido 6: Eletrostática. Salvar como `centro-eletrostatica.png`
```
Centro 1 de 7: ELETROSTÁTICA. Mesmo estilo de ilustração premium das molduras.

FAÇA:
- Duas esferas metálicas brilhantes, uma de cada lado, com uma faísca elétrica (raio) saltando entre elas.
- Pequenas faíscas em volta.
- Cor principal amarelo-ouro (#E5A400), com detalhes em branco e azul bem claro.
- Tudo dentro de um círculo, fundo transparente.
- Se não conseguir fundo transparente, use fundo liso magenta puro (#FF00FF).

NÃO FAÇA:
- Sinais de mais e menos, letras ou números.
- Raio de tempestade com nuvens ou paisagem.
- Fios, tomadas ou pilhas (isso é de outro assunto).
```

### Pedido 7: Mecânica dos Fluidos. Salvar como `centro-fluidos.png`
```
Centro 2 de 7: MECÂNICA DOS FLUIDOS. Mesmo estilo de ilustração premium.

FAÇA:
- Um recipiente de vidro com água azul e um cubo de madeira flutuando, parte acima e parte abaixo da superfície da água.
- Pequenas bolhas subindo e uma gota caindo acima.
- Cor principal azul-céu (#0EA5E9), com reflexos brancos.
- Tudo dentro de um círculo, fundo transparente.
- Se não conseguir fundo transparente, use fundo liso magenta puro (#FF00FF).

NÃO FAÇA:
- O cubo de madeira afundado no fundo do recipiente (madeira flutua).
- Peixes, plantas, praia ou paisagem.
- Letras, números ou setas.
```

### Pedido 8: Termologia. Salvar como `centro-termologia.png`
```
Centro 3 de 7: TERMOLOGIA. Mesmo estilo de ilustração premium.

FAÇA:
- Um termômetro de vidro em pé, com o líquido vermelho subindo, chamas na base e fios de vapor subindo.
- Cor principal laranja (#F97316), com vermelho e amarelo nas chamas.
- Tudo dentro de um círculo, fundo transparente.
- Se não conseguir fundo transparente, use fundo liso verde puro (#00FF00).

NÃO FAÇA:
- Marcas de escala com números no termômetro.
- Fogueira, lenha, fogão ou cena de cozinha.
- Gelo junto do fogo.
```

### Pedido 9: Ondulatória (Som). Salvar como `centro-som.png`
```
Centro 4 de 7: ONDULATÓRIA, SOM. Mesmo estilo de ilustração premium.

FAÇA:
- Um diapasão metálico vibrando, com ondas sonoras em arcos concêntricos se espalhando para os lados.
- Cor principal roxo (#8B5CF6), com reflexos lilás e branco.
- Tudo dentro de um círculo, fundo transparente.
- Se não conseguir fundo transparente, use fundo liso verde puro (#00FF00).

NÃO FAÇA:
- Notas musicais, partituras, fones de ouvido ou instrumentos musicais.
- Ondas desenhadas como linha de eletrocardiograma.
- Letras ou números.
```

### Pedido 10: Óptica Geométrica. Salvar como `centro-optica.png`
```
Centro 5 de 7: ÓPTICA GEOMÉTRICA. Mesmo estilo de ilustração premium.

FAÇA:
- Uma lente de vidro convergente (mais grossa no meio, fina nas bordas), vista de lado.
- Três raios de luz paralelos chegando por um lado, atravessando a lente e se encontrando num único ponto brilhante do outro lado (o foco).
- Cor principal verde-água (#14B8A6), com raios em branco e amarelo-claro.
- Tudo dentro de um círculo, fundo transparente.
- Se não conseguir fundo transparente, use fundo liso magenta puro (#FF00FF).

NÃO FAÇA:
- Raios que se espalham depois da lente ou que não se encontram num ponto (isso seria física errada para essa lente).
- Arco-íris saindo de prisma (isso é outro fenômeno).
- Olho, óculos, lupa com cabo ou câmera. Letras ou números.
```

### Pedido 11: Mecânica. Salvar como `centro-mecanica.png`
```
Centro 6 de 7: MECÂNICA (cinemática e dinâmica). Mesmo estilo de ilustração premium.

FAÇA:
- Um foguete subindo em diagonal, com chama e fumaça saindo da parte de trás.
- Uma linha curva tracejada atrás do foguete, mostrando a trajetória.
- Cor principal vermelho (#EF4444), com branco e laranja na chama.
- Tudo dentro de um círculo, fundo transparente.
- Se não conseguir fundo transparente, use fundo liso verde puro (#00FF00).

NÃO FAÇA:
- A chama saindo da ponta do foguete (ela sai da parte de trás, oposta ao movimento).
- Planetas, estrelas, astronautas ou paisagem espacial.
- Letras, números ou setas com texto.
```

### Pedido 12: Eletrodinâmica. Salvar como `centro-eletrodinamica.png`
```
Centro 7 de 7: ELETRODINÂMICA. Mesmo estilo de ilustração premium.

FAÇA:
- Uma lâmpada acesa, brilhando, ligada por fios de cobre a uma pilha, formando um circuito fechado.
- Cor principal azul (#2563EB), com o brilho da lâmpada em amarelo-claro.
- Tudo dentro de um círculo, fundo transparente.
- Se não conseguir fundo transparente, use fundo liso magenta puro (#FF00FF).

NÃO FAÇA:
- Circuito aberto (fio solto) com a lâmpada acesa: a lâmpada só acende com o circuito fechado.
- Tomada, poste ou raio de tempestade.
- Sinais de mais e menos, letras ou números na pilha.
```

---

## Lista de conferência (antes de me mandar)
- [ ] As 12 imagens parecem da mesma coleção: mesmo estilo, mesma luz.
- [ ] Cada moldura é claramente mais rica que a anterior (bronze, prata, ouro, cristal, lendário).
- [ ] O centro de cada moldura está vazio, redondo e no meio.
- [ ] Nenhuma imagem tem texto, letra ou número.
- [ ] Nada cortado nas bordas.
- [ ] A física dos centros está certa: madeira flutua, os raios da lente se encontram num ponto, a chama do foguete sai de trás, o circuito da lâmpada está fechado.
- [ ] Fundo transparente, ou liso na cor pedida.
- [ ] Arquivos com os nomes indicados.
