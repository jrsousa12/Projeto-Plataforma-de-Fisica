/* Lições em telas de Mecânica dos Fluidos (desenhadas por app-licao.js). Escritas pelo Claude em 30/12/2026,
   física conferida na fonte de cada lição; o dono revisa no Gemini. [[ ]] = destaque. Contas com g = 10 m/s².
   Formato: ver licao-edin.js. "Cientistas e história" (cs) fica sem lição. */
window.LICOES = window.LICOES || {};
window.LICOES.fluidos = [
  {
    area: "de", titulo: "Densidade e massa específica", minutos: 5,
    fonte: "https://www.todamateria.com.br/massa-especifica/",
    telas: [
      { tipo: "ideia", texto: "A [[densidade]] diz quanta massa cabe num volume: [[d = m / V]]. No SI, a unidade é kg/m³, mas é comum usar g/cm³. Para trocar: [[1 g/cm³ = 1000 kg/m³]]. A água vale 1 g/cm³." },
      { tipo: "exemplo", titulo: "Exemplo 1: um bloco de metal", enunciado: "Um bloco maciço de 2 cm × 3 cm × 5 cm tem massa de 81 g. Qual é a densidade dele?",
        passos: ["Volume: 2 × 3 × 5 = [[30 cm³]].", "d = m / V = 81 / 30 = 2,7 g/cm³.", "Resposta: 2,7 g/cm³ (é a densidade do alumínio)."] },
      { tipo: "ideia", texto: "Num corpo oco, a densidade usa o volume todo (com o vazio) e a [[massa específica]] usa só o volume do material. Num corpo maciço, as duas são iguais. Corpo menos denso que o líquido [[flutua]]: o gelo (0,92 g/cm³) boia na água." },
      { tipo: "exemplo", titulo: "Exemplo 2: esfera oca", enunciado: "Uma esfera oca de alumínio tem massa de 54 g e volume de 30 cm³, dos quais 10 cm³ são vazios. Qual é a densidade da esfera? E a massa específica do alumínio?",
        passos: ["Densidade da esfera (volume todo): 54 / 30 = [[1,8 g/cm³]].", "Massa específica (só o metal): 30 − 10 = 20 cm³, e 54 / 20 = 2,7 g/cm³.", "Resposta: esfera 1,8 g/cm³; alumínio 2,7 g/cm³."] },
      { tipo: "atencao", erro: "Achar que o mais pesado é sempre o mais denso.",
        certo: "1 kg de madeira e 1 kg de concreto têm a mesma massa, mas a madeira ocupa muito mais volume. Densidade compara a massa [[num mesmo volume]]." },
      { tipo: "guiado", q: "Uma pedra de 300 g é posta numa proveta com água, e o nível sobe de 200 mL para 320 mL. Qual é a densidade da pedra?",
        o: ["2,5 g/cm³", "1,5 g/cm³", "0,94 g/cm³", "0,4 g/cm³"], a: 0, dica: "O volume da pedra é quanto a água subiu. Lembre: 1 mL = 1 cm³.",
        x: ["", "Você dividiu 300 por 200, o volume da água antes. O volume da pedra é só o que subiu.", "Você dividiu 300 por 320, o nível final. O volume da pedra é 320 − 200.", "Você fez volume ÷ massa. Densidade é massa ÷ volume."],
        e: "Isso: V = 320 − 200 = 120 cm³ e d = 300 / 120 = 2,5 g/cm³." }
    ],
    resumo: ["d = m / V; 1 g/cm³ = 1000 kg/m³; água = 1 g/cm³.", "Corpo oco: densidade usa o volume todo; massa específica, só o material.",
      "Menos denso que o líquido flutua; mais denso afunda."]
  },
  {
    area: "pr", titulo: "Pressão", minutos: 5,
    fonte: "https://www.todamateria.com.br/pressao-hidrostatica/",
    telas: [
      { tipo: "ideia", texto: "[[Pressão]] é força dividida pela área em que ela age: [[p = F / A]]. A unidade é o pascal (Pa) = N/m². A mesma força numa área menor faz pressão maior: por isso a faca afiada corta e a agulha fura." },
      { tipo: "exemplo", titulo: "Exemplo 1: caixa no chão", enunciado: "Uma caixa de peso 600 N está apoiada numa face de 0,5 m × 0,4 m. Qual é a pressão dela no chão?",
        passos: ["Área: 0,5 × 0,4 = [[0,2 m²]].", "p = F / A = 600 / 0,2 = 3000 Pa.", "Resposta: 3000 Pa."] },
      { tipo: "ideia", texto: "Dentro de um líquido, o peso da coluna acima faz a [[pressão hidrostática]]: [[p = d · g · h]] (h é a profundidade). Ela não depende da forma do recipiente, só da altura do líquido: é o [[paradoxo hidrostático]]. Por isso as barragens são mais grossas embaixo." },
      { tipo: "exemplo", titulo: "Exemplo 2: fundo do tanque", enunciado: "Um tanque de 5 m de profundidade está cheio de água (1 g/cm³). Qual é a pressão hidrostática no fundo?",
        passos: ["No SI: d = 1 g/cm³ = [[1000 kg/m³]].", "p = d · g · h = 1000 × 10 × 5 = 50 000 Pa.", "Resposta: 50 000 Pa (5 × 10⁴ Pa)."] },
      { tipo: "atencao", erro: "Achar que um recipiente largo, com mais água, faz mais pressão no fundo que um fino com a mesma altura de água.",
        certo: "A pressão no fundo só depende de d, g e h. Mesma altura do mesmo líquido = [[mesma pressão]], seja o copo largo ou fino." },
      { tipo: "guiado", q: "Um tijolo de 20 N pode ficar deitado (área de 0,02 m²) ou em pé (área de 0,005 m²). Qual é a pressão dele em pé?",
        o: ["4000 Pa", "1000 Pa", "0,1 Pa", "400 Pa"], a: 0, dica: "p = F / A, com a área da face que toca a mesa.",
        x: ["", "1000 Pa é a pressão deitado. Em pé a área é menor, então a pressão é maior.", "Você multiplicou F × A. Pressão é F ÷ A.", "Confira a vírgula: 20 / 0,005 é o mesmo que 20 000 / 5."],
        e: "Isso: p = 20 / 0,005 = 4000 Pa, quatro vezes a pressão deitado." }
    ],
    resumo: ["p = F / A, em pascal (Pa = N/m²); área menor, pressão maior.", "Pressão hidrostática: p = d · g · h (h = profundidade).",
      "Não depende da forma do recipiente, só da altura do líquido."]
  },
  {
    area: "pa", titulo: "Pressão atmosférica e Stevin", minutos: 5,
    fonte: "https://www.todamateria.com.br/teorema-de-stevin/",
    telas: [
      { tipo: "ideia", texto: "O ar tem peso e empurra tudo: é a [[pressão atmosférica]]. Ao nível do mar vale [[1 atm = 760 mmHg ≈ 1,01 × 10⁵ Pa]]. Quanto maior a altitude, menos ar acima e menor a pressão. Ela é medida com o [[barômetro]]." },
      { tipo: "ideia", texto: "Num líquido aberto, a pressão num ponto soma o ar e a coluna de líquido: [[p = p<sub>atm</sub> + d · g · h]] (lei de Stevin). Na água, cada 10 m de profundidade somam cerca de [[1 atm]]. Nos [[vasos comunicantes]], o líquido fica no mesmo nível em todos os ramos." },
      { tipo: "exemplo", titulo: "Exemplo 1: mergulhador", enunciado: "Um mergulhador está a 20 m de profundidade (água: 1000 kg/m³; ar: 1 × 10⁵ Pa). Qual é a pressão total sobre ele?",
        passos: ["Coluna de água: d · g · h = 1000 × 10 × 20 = [[2 × 10⁵ Pa]].", "Soma o ar: 1 × 10⁵ + 2 × 10⁵ = 3 × 10⁵ Pa.", "Resposta: 3 × 10⁵ Pa, cerca de 3 atm."] },
      { tipo: "exemplo", titulo: "Exemplo 2: dois pontos da piscina", enunciado: "Qual é a diferença de pressão entre um ponto a 2 m e outro a 5 m de profundidade numa piscina?",
        passos: ["Pela lei de Stevin, só importa o desnível: 5 − 2 = [[3 m]].", "Δp = d · g · Δh = 1000 × 10 × 3 = 30 000 Pa.", "Resposta: 30 000 Pa (o ar se cancela na diferença)."] },
      { tipo: "atencao", erro: "Usar só d · g · h quando a questão pede a pressão total no ponto.",
        certo: "Pressão total = [[pressão atmosférica + d · g · h]]. Só d · g · h é a pressão da coluna de líquido." },
      { tipo: "guiado", q: "Num lago, a pressão na superfície é 1 atm. Qual é a pressão total a 30 m de profundidade?",
        o: ["4 atm", "3 atm", "31 atm", "1 atm"], a: 0, dica: "Cada 10 m de água soma cerca de 1 atm. Não esqueça o ar.",
        x: ["", "3 atm é só a pressão da água. Falta somar 1 atm do ar.", "Cada 10 m de água soma 1 atm, não cada metro.", "A pressão aumenta com a profundidade: no fundo ela é maior que na superfície."],
        e: "Isso: 30 m de água somam 3 atm; com 1 atm do ar, 4 atm." }
    ],
    resumo: ["Nível do mar: 1 atm = 760 mmHg ≈ 1,01 × 10⁵ Pa; diminui com a altitude.", "Stevin: p = p<sub>atm</sub> + d · g · h; na água, +1 atm a cada 10 m.",
      "Diferença entre dois pontos: Δp = d · g · Δh."]
  },
  {
    area: "em", titulo: "Empuxo e Arquimedes", minutos: 6,
    fonte: "https://www.todamateria.com.br/teorema-de-arquimedes/",
    telas: [
      { tipo: "ideia", texto: "Todo corpo mergulhado num fluido recebe uma força para cima, o [[empuxo]], igual ao peso do fluido que ele desloca ([[princípio de Arquimedes]]): [[E = d<sub>L</sub> · V<sub>s</sub> · g]]. d<sub>L</sub> é a densidade do líquido e V<sub>s</sub> o [[volume submerso]]." },
      { tipo: "exemplo", titulo: "Exemplo 1: cubo na água", enunciado: "Um cubo de alumínio de volume 0,002 m³ está todo dentro da água (1000 kg/m³). Qual é o empuxo?",
        passos: ["Todo dentro: V<sub>s</sub> = [[0,002 m³]].", "E = 1000 × 0,002 × 10 = 20 N.", "Resposta: 20 N, para cima."] },
      { tipo: "ideia", texto: "Compare empuxo e peso: E menor que P, o corpo afunda; E igual a P, fica em equilíbrio; E maior que P, sobe. Dentro da água o corpo parece mais leve: o [[peso aparente]] é [[P − E]]." },
      { tipo: "exemplo", titulo: "Exemplo 2: o mesmo cubo pendurado", enunciado: "O cubo do exemplo 1 tem densidade 2700 kg/m³. Quanto marca um dinamômetro que o segura dentro da água?",
        passos: ["Massa: 2700 × 0,002 = 5,4 kg; peso: P = [[54 N]].", "Peso aparente: P − E = 54 − 20 = 34 N.", "Resposta: 34 N (fora da água marcaria 54 N)."] },
      { tipo: "atencao", erro: "Achar que o corpo mais pesado recebe mais empuxo.",
        certo: "O empuxo depende só do [[líquido]] e do [[volume submerso]]. Uma bola de ferro e uma de madeira do mesmo tamanho, todas dentro da água, recebem o mesmo empuxo." },
      { tipo: "guiado", q: "Uma pedra de volume 0,001 m³ e peso 30 N está toda dentro da água (1000 kg/m³). Qual é o peso aparente dela?",
        o: ["20 N", "10 N", "40 N", "30 N"], a: 0, dica: "Calcule o empuxo E = d<sub>L</sub> · V<sub>s</sub> · g e tire do peso.",
        x: ["", "10 N é o empuxo. O peso aparente é P − E.", "Você somou o empuxo. Ele empurra para cima, então se subtrai do peso.", "30 N é o peso fora da água. Dentro dela, o empuxo alivia uma parte."],
        e: "Isso: E = 1000 × 0,001 × 10 = 10 N e P − E = 30 − 10 = 20 N." }
    ],
    resumo: ["Empuxo = peso do fluido deslocado: E = d<sub>L</sub> · V<sub>s</sub> · g, para cima.", "E < P afunda; E = P equilíbrio; E > P sobe.",
      "Peso aparente = P − E.", "O empuxo não depende do material do corpo, só do líquido e do volume submerso."]
  },
  {
    area: "pp", titulo: "Princípio de Pascal e prensa", minutos: 5,
    fonte: "https://www.todamateria.com.br/principio-de-pascal/",
    telas: [
      { tipo: "ideia", texto: "[[Princípio de Pascal]]: um aumento de pressão num líquido em equilíbrio passa [[inteiro para todos os pontos]] dele. Na [[prensa hidráulica]], a pressão é igual nos dois [[êmbolos]]: [[F₁ / A₁ = F₂ / A₂]]. É assim que funcionam freios e macacos hidráulicos." },
      { tipo: "exemplo", titulo: "Exemplo 1: levantar uma carga", enunciado: "Numa prensa, o êmbolo pequeno tem 0,01 m² e o grande, 1,0 m². Uma força de 100 N empurra o pequeno. Que força sai no grande?",
        passos: ["F₂ = F₁ × A₂ / A₁ = [[100 × 1,0 / 0,01]].", "1,0 / 0,01 = 100, então F₂ = 100 × 100.", "Resposta: 10 000 N, cem vezes mais."] },
      { tipo: "ideia", texto: "A prensa não dá força de graça: o líquido que sai de um lado entra no outro, então [[A₁ · x₁ = A₂ · x₂]]. O êmbolo grande faz mais força, mas anda menos." },
      { tipo: "exemplo", titulo: "Exemplo 2: quanto o êmbolo grande sobe", enunciado: "Na mesma prensa (0,01 m² e 1,0 m²), o êmbolo pequeno desce 50 cm. Quanto sobe o grande?",
        passos: ["Em metros: 50 cm = [[0,5 m]].", "x₂ = A₁ · x₁ / A₂ = 0,01 × 0,5 / 1,0 = 0,005 m.", "Resposta: 0,5 cm (cem vezes menos)."] },
      { tipo: "atencao", erro: "Achar que a prensa hidráulica multiplica a pressão.",
        certo: "A pressão é a [[mesma]] nos dois êmbolos. O que aumenta é a [[força]], porque a área do êmbolo grande é maior." },
      { tipo: "guiado", q: "Num freio, o segundo pistão tem o dobro do diâmetro do primeiro. Se o pé faz 50 N no primeiro, que força chega ao segundo?",
        o: ["200 N", "100 N", "25 N", "50 N"], a: 0, dica: "A área de um círculo cresce com o quadrado do diâmetro.",
        x: ["", "Você dobrou a força junto com o diâmetro. Diâmetro 2 vezes maior dá área 4 vezes maior.", "A força aumenta no pistão maior, não diminui.", "A pressão é a mesma nos dois; a força muda com a área."],
        e: "Isso: área 2² = 4 vezes maior, então F₂ = 4 × 50 = 200 N." }
    ],
    resumo: ["Pascal: aumento de pressão passa inteiro a todo o líquido.", "Prensa: F₁ / A₁ = F₂ / A₂ (mesma pressão).",
      "A₁ · x₁ = A₂ · x₂: o êmbolo grande faz mais força e anda menos.", "Diâmetro 2 vezes maior = área 4 vezes maior."]
  },
  {
    area: "to", titulo: "Experimento de Torricelli", minutos: 5,
    fonte: "https://www.infoescola.com/fisica/pressao-atmosferica/",
    telas: [
      { tipo: "ideia", texto: "Em 1643, Torricelli encheu de [[mercúrio]] um tubo de cerca de 1 m e o virou numa bacia de mercúrio. A coluna desceu e parou em [[76 cm]] ao nível do mar: é a pressão do ar que a segura. Assim, [[1 atm = 76 cmHg = 760 mmHg]]." },
      { tipo: "exemplo", titulo: "Exemplo 1: a pressão em pascal", enunciado: "Com mercúrio de 13 600 kg/m³ e coluna de 0,76 m, quanto vale a pressão atmosférica em pascal?",
        passos: ["A pressão do ar é igual à da coluna: p = d · g · h.", "p = 13 600 × 10 × 0,76 = [[103 360 Pa]].", "Resposta: cerca de 1,0 × 10⁵ Pa."] },
      { tipo: "ideia", texto: "Num lugar alto há menos ar acima, e a coluna fica [[mais baixa]]. A altura só depende da pressão do ar e da densidade do líquido. Com água, 13,6 vezes menos densa que o mercúrio, a coluna teria cerca de [[10 m]]." },
      { tipo: "exemplo", titulo: "Exemplo 2: o tubo com água", enunciado: "Se o tubo de Torricelli tivesse água (1000 kg/m³), que altura teria a coluna? Use p<sub>atm</sub> = 1 × 10⁵ Pa.",
        passos: ["p = d · g · h, então h = p / (d · g).", "h = 100 000 / (1000 × 10) = [[10 m]].", "Resposta: cerca de 10 m. Por isso ele usou mercúrio, bem mais denso."] },
      { tipo: "atencao", erro: "Achar que um tubo mais grosso deixaria a coluna de mercúrio mais baixa.",
        certo: "A altura da coluna não depende da grossura do tubo: só da [[pressão do ar]] e da [[densidade do líquido]] (p = d · g · h)." },
      { tipo: "guiado", q: "No alto de uma montanha, a coluna de Torricelli marca 60 cmHg. Qual é a pressão atmosférica lá, em atm?",
        o: ["cerca de 0,79 atm", "cerca de 1,27 atm", "0,60 atm", "1 atm"], a: 0, dica: "1 atm = 76 cmHg. Divida o que a coluna marca por 76.",
        x: ["", "Você fez 76 / 60. No alto a pressão é menor que 1 atm, então a conta é 60 / 76.", "60 cmHg não é 0,60 atm: 1 atm vale 76 cmHg, não 100.", "A pressão do ar muda com a altitude: no alto ela é menor."],
        e: "Isso: 60 / 76 ≈ 0,79 atm, menos que ao nível do mar." }
    ],
    resumo: ["Torricelli (1643): coluna de mercúrio de 76 cm ao nível do mar.", "1 atm = 76 cmHg = 760 mmHg ≈ 1,0 × 10⁵ Pa.",
      "Mais alto, coluna menor; com água, cerca de 10 m.", "A altura não depende da grossura do tubo."]
  }
];
