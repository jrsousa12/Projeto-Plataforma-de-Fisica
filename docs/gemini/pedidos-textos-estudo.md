# Pedidos ao Gemini: textos de estudo ("Textos para ler")

Seis assuntos ganham o bloco "Textos para ler", no mesmo modelo de Ondulatória: Som (6 leituras, cerca de 35 min).
Use **uma conversa nova por assunto**. Cole o Pedido 0 e, depois, o pedido do assunto.
Salve a resposta inteira num arquivo `.md` (ex.: `estudo-termo.md`) e me mande.
Antes de colocar no app, eu confiro a física em fontes confiáveis (Toda Matéria, InfoEscola, GREF/USP) e mostro o que corrigi.
Depois o script `build/importar_estudo.py` coloca o texto no app. No app, cada leitura ganha "Terminei de ler" e "Praticar este tema" (questões das áreas daquela leitura).

---

## Pedido 0: regras (colar primeiro, em cada conversa)

```
Você vai escrever textos de estudo de física para alunos do ensino médio, dentro de um app de quiz.
O público é amplo: alunos que nunca viram o professor que fez o app.

FAÇA:
- Tom próximo e direto, com um pouco de humor. Trate a pessoa por "você". Português do Brasil, neutro quanto a gênero.
- Humor leve, de preferência com física, e a física sempre certa, até na piada.
- Frases curtas e parágrafos curtos (no máximo 4 frases).
- 6 leituras por assunto, de 5 a 7 minutos cada (cerca de 35 minutos no total), da mais básica para a mais avançada.
- Em cada leitura: 2 a 4 subtítulos; pelo menos um exemplo do dia a dia; quando o tema tiver equação, escreva a
  equação numa linha própria começando com "Equação:" e, logo depois, um subtítulo "Exemplo resolvido" com a conta passo a passo e as unidades.
- Em cada leitura: "Confira se entendeu" com exatamente 3 perguntas, cada uma com a resposta curta e uma explicação.
- Em cada leitura: "Para escrever", com 1 pergunta aberta, 2 a 4 itens do que se espera e um modelo de resposta.
- Use unidades do SI e vírgula como separador decimal (2,5 m/s).
- Siga EXATAMENTE este formato, sem nada antes nem depois:

=== LEITURA 1: Título da leitura (6 min)
## Primeiro subtítulo
Parágrafo.
Outro parágrafo.
Equação: v = Δs / Δt
## Exemplo resolvido
Parágrafo com a conta.
## Confira se entendeu
P: Pergunta 1?
R: Resposta curta | Explicação em uma ou duas frases.
P: Pergunta 2?
R: Resposta curta | Explicação.
P: Pergunta 3?
R: Resposta curta | Explicação.
## Para escrever
P: Pergunta aberta?
E: O que se espera, item 1
E: O que se espera, item 2
M: Um modelo de resposta curto.
=== LEITURA 2: ...

NÃO FAÇA:
- Gírias, regionalismos, ironia ou piada interna.
- Humor às custas de quem não sabe.
- Emojis, tabelas, imagens, links ou HTML.
- Negrito, itálico ou listas com marcadores (o app não mostra).
- Afirmar algo de física sem ter certeza: na dúvida, deixe de fora.

Responda só "Entendi" e espere o assunto.
```

---
## Pedido 1: Eletrostática (salvar como `estudo-eletro.md`)

```
Assunto: Eletrostática.
Os temas do quiz são: Eletrização; Lei de Coulomb; Campo elétrico; Potencial elétrico; Condutores em equilíbrio; Distribuição de cargas e densidade superficial; Capacitores e associação; Cientistas e história.
Escreva as 6 leituras cobrindo esses temas, na ordem que for melhor para aprender.
"Cientistas e história" não precisa de leitura própria: espalhe uma curiosidade histórica curta dentro das leituras.
Siga o formato combinado.
```

## Pedido 2: Mecânica dos Fluidos (salvar como `estudo-fluidos.md`)

```
Assunto: Mecânica dos Fluidos.
Os temas do quiz são: Densidade e massa específica; Pressão; Pressão atmosférica; Empuxo e Arquimedes; Princípio de Pascal e prensa; Experimento de Torricelli; Cientistas e história.
Escreva as 6 leituras cobrindo esses temas, na ordem que for melhor para aprender.
"Cientistas e história" não precisa de leitura própria: espalhe uma curiosidade histórica curta dentro das leituras.
Siga o formato combinado.
```

## Pedido 3: Termologia (salvar como `estudo-termo.md`)

```
Assunto: Termologia.
Os temas do quiz são: Temperatura e escalas; Dilatação térmica; Calorimetria; Mudanças de estado; Propagação do calor; Cientistas e história.
Escreva as 6 leituras cobrindo esses temas, na ordem que for melhor para aprender.
"Cientistas e história" não precisa de leitura própria: espalhe uma curiosidade histórica curta dentro das leituras.
Siga o formato combinado.
```

## Pedido 4: Óptica Geométrica (salvar como `estudo-optica.md`)

```
Assunto: Óptica Geométrica.
Os temas do quiz são: Luz e seus princípios; Espelho plano; Espelhos esféricos; Refração da luz; Reflexão total e dispersão; Lentes esféricas; Visão e instrumentos ópticos; Cientistas e história.
Escreva as 6 leituras cobrindo esses temas, na ordem que for melhor para aprender.
"Cientistas e história" não precisa de leitura própria: espalhe uma curiosidade histórica curta dentro das leituras.
Siga o formato combinado.
```

## Pedido 5: Mecânica: Cinemática e Dinâmica (salvar como `estudo-mec.md`)

```
Assunto: Mecânica: Cinemática e Dinâmica.
Os temas do quiz são: Movimento uniforme; MUV e gráficos; Queda livre e lançamento vertical; Lançamentos horizontal e oblíquo; Movimento circular; Leis de Newton; Atrito e plano inclinado; Trabalho e potência; Energia mecânica; Impulso e quantidade de movimento; Gravitação.
Escreva as 6 leituras cobrindo esses temas, na ordem que for melhor para aprender.
"Cientistas e história" não precisa de leitura própria: espalhe uma curiosidade histórica curta dentro das leituras.
Siga o formato combinado.
```

## Pedido 6: Eletrodinâmica (salvar como `estudo-edin.md`)

```
Assunto: Eletrodinâmica.
Os temas do quiz são: Corrente elétrica; Resistência e 1ª lei de Ohm; 2ª lei de Ohm e resistividade; Resistores em série; Resistores em paralelo; Associação mista; Potência elétrica; Energia elétrica e consumo; Efeito Joule; Geradores.
Escreva as 6 leituras cobrindo esses temas, na ordem que for melhor para aprender.
"Cientistas e história" não precisa de leitura própria: espalhe uma curiosidade histórica curta dentro das leituras.
Siga o formato combinado.
```

---

## Lista para conferir cada resposta (antes de me mandar)
- Tem 6 blocos começando com `=== LEITURA`?
- Cada leitura tem 3 linhas `P:` com `R:` em "Confira se entendeu"?
- Cada leitura tem "Para escrever" com `P:`, linhas `E:` e `M:`?
- Não tem emoji, negrito, tabela ou link?
