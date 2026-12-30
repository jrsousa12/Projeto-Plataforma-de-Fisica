/* Lições em telas de Termologia (desenhadas por app-licao.js). Escritas pelo Claude em 30/12/2026,
   física conferida na fonte de cada lição; o dono revisa no Gemini. [[ ]] = destaque.
   Formato: ver licao-edin.js. "Cientistas e história" (ct) fica sem lição. */
window.LICOES = window.LICOES || {};
window.LICOES.termo = [
  {
    area: "tm", titulo: "Temperatura e escalas", minutos: 5,
    fonte: "https://www.todamateria.com.br/escalas-termometricas/",
    telas: [
      { tipo: "ideia", texto: "A temperatura mede o [[grau de agitação]] das partículas. Calor é a energia que passa do corpo mais quente para o mais frio. Pontos da água: na escala Celsius, congela a 0 °C e ferve a 100 °C; na Fahrenheit, 32 °F e 212 °F. Conversão: [[TC / 5 = (TF − 32) / 9]]." },
      { tipo: "exemplo", titulo: "Exemplo 1: Celsius para Fahrenheit", enunciado: "Um dia de primavera marca 25 °C. Quanto é essa temperatura em Fahrenheit?",
        passos: ["TC / 5 = (TF − 32) / 9, então [[25 / 5]] = (TF − 32) / 9.", "5 = (TF − 32) / 9, então TF − 32 = 45.", "Resposta: TF = 77 °F."] },
      { tipo: "ideia", texto: "Na escala Kelvin, [[TK = TC + 273]]. O zero dela é o [[zero absoluto]] (0 K = −273 °C): não existe temperatura menor, por isso não há kelvin negativo. A água congela a 273 K e ferve a 373 K." },
      { tipo: "exemplo", titulo: "Exemplo 2: Celsius para Kelvin", enunciado: "O nitrogênio líquido ferve a −196 °C. Quanto é isso em kelvin?",
        passos: ["TK = TC + 273 = [[−196 + 273]].", "Resposta: TK = 77 K."] },
      { tipo: "ideia", texto: "Para [[variações]] de temperatura, use ΔTC / 5 = ΔTF / 9. Subir 10 °C é subir 18 °F, e também 10 K: na Celsius e na Kelvin o grau tem o mesmo tamanho." },
      { tipo: "atencao", erro: "Achar que calor e temperatura são a mesma coisa, ou dizer que um corpo \"tem muito calor\".",
        certo: "Um corpo tem temperatura (e energia interna). Calor é a energia [[em trânsito]], que passa de um corpo para outro por diferença de temperatura." },
      { tipo: "guiado", q: "A temperatura de uma sala sobe 20 °C. Quanto ela subiu na escala Fahrenheit?",
        o: ["36 °F", "68 °F", "20 °F", "293 °F"], a: 0, dica: "É uma variação: use ΔTC / 5 = ΔTF / 9.",
        x: ["", "Você converteu 20 °C como temperatura (soma 32). Para variação não se soma 32.", "O grau Fahrenheit é menor que o Celsius: a mesma subida dá mais graus.", "Você somou 273. Isso passa para kelvin, e só vale para temperatura, não para Fahrenheit."],
        e: "Isso: 20 / 5 = ΔTF / 9, então ΔTF = 4 × 9 = 36 °F." }
    ],
    resumo: ["Temperatura: grau de agitação das partículas. Calor: energia em trânsito.", "TC / 5 = (TF − 32) / 9 e TK = TC + 273.",
      "0 K é o zero absoluto: não há kelvin negativo.", "Variação: 1 °C = 1 K = 1,8 °F."]
  },
  {
    area: "dl", titulo: "Dilatação térmica", minutos: 6,
    fonte: "https://www.todamateria.com.br/dilatacao-termica/",
    telas: [
      { tipo: "ideia", texto: "Aquecido, o corpo tem partículas mais agitadas, que se afastam: é a [[dilatação térmica]]. No comprimento, [[ΔL = L₀ · α · ΔT]]. O [[coeficiente de dilatação]] α depende do material, em °C⁻¹." },
      { tipo: "exemplo", titulo: "Exemplo 1: dilatação linear", enunciado: "Uma barra de ferro de 2 m (α = 12 × 10⁻⁶ °C⁻¹) é aquecida de 20 °C a 70 °C. Quanto ela aumenta?",
        passos: ["ΔT = 70 − 20 = [[50 °C]].", "ΔL = 2 × 12 × 10⁻⁶ × 50 = 1 200 × 10⁻⁶ m.", "Resposta: ΔL = 1,2 × 10⁻³ m = 1,2 mm."] },
      { tipo: "ideia", texto: "Na área, ΔA = A₀ · β · ΔT, com [[β = 2α]]. No volume, ΔV = V₀ · γ · ΔT, com [[γ = 3α]]. Por isso os trilhos de trem têm folgas entre as barras: no calor elas aumentam e não entortam." },
      { tipo: "exemplo", titulo: "Exemplo 2: dilatação superficial", enunciado: "Uma chapa de alumínio de 100 cm² (α = 22 × 10⁻⁶ °C⁻¹) é aquecida 50 °C. Quanto aumenta a área?",
        passos: ["β = 2α = [[44 × 10⁻⁶ °C⁻¹]].", "ΔA = 100 × 44 × 10⁻⁶ × 50 = 220 000 × 10⁻⁶ cm².", "Resposta: ΔA = 0,22 cm²."] },
      { tipo: "ideia", texto: "A água é diferente: de 0 °C a 4 °C ela [[se contrai]] ao ser aquecida. É a [[dilatação anômala]] da água. A 4 °C ela tem a maior densidade; acima disso, dilata como as outras substâncias." },
      { tipo: "atencao", erro: "Achar que o furo de uma chapa diminui quando a chapa é aquecida.",
        certo: "O furo dilata como se fosse feito do mesmo material da chapa: ele [[aumenta]]." },
      { tipo: "guiado", q: "Uma barra de 1 m aumenta 0,5 mm quando aquecida 20 °C. Quanto aumenta uma barra de 2 m, do mesmo material, aquecida 40 °C?",
        o: ["1 mm", "2 mm", "0,5 mm", "4 mm"], a: 1, dica: "ΔL cresce junto com L₀ e com ΔT. O que dobrou?",
        x: ["Você dobrou só uma coisa. O comprimento e a subida de temperatura dobraram: 2 × 2 = 4 vezes.", "", "O material é o mesmo, mas a barra é maior e esquenta mais: aumenta mais.", "4 é quantas vezes a dilatação aumenta, não a resposta: 4 × 0,5 mm."],
        e: "Isso: L₀ dobrou e ΔT dobrou, então ΔL fica 4 vezes maior: 4 × 0,5 = 2 mm." }
    ],
    resumo: ["Aquecido, o corpo dilata: ΔL = L₀ · α · ΔT.", "Área: β = 2α. Volume: γ = 3α.",
      "O furo de uma chapa aquecida aumenta.", "Água: de 0 °C a 4 °C se contrai ao ser aquecida; maior densidade a 4 °C."]
  },
  {
    area: "cl", titulo: "Calorimetria", minutos: 6,
    fonte: "https://www.todamateria.com.br/calorimetria/",
    telas: [
      { tipo: "ideia", texto: "O [[calor sensível]] muda a temperatura sem mudar o estado: [[Q = m · c · ΔT]]. O [[calor específico]] c diz quanto calor 1 g precisa para subir 1 °C. Água: c = 1 cal/g·°C. A [[caloria]] (cal) vale cerca de 4,2 J." },
      { tipo: "exemplo", titulo: "Exemplo 1: calor sensível", enunciado: "Quanto calor é preciso para aquecer 200 g de água de 20 °C a 70 °C?",
        passos: ["Dados: m = 200 g, c = 1 cal/g·°C, ΔT = [[50 °C]].", "Q = 200 × 1 × 50.", "Resposta: Q = 10 000 cal (10 kcal)."] },
      { tipo: "ideia", texto: "A [[capacidade térmica]] é o calor para o corpo inteiro subir 1 °C: [[C = m · c = Q / ΔT]], em cal/°C. Calor específico pequeno esquenta rápido: a areia (0,2 cal/g·°C) esquenta mais que a água do mar." },
      { tipo: "exemplo", titulo: "Exemplo 2: capacidade térmica", enunciado: "Uma panela tem capacidade térmica de 50 cal/°C. Quanto calor ela recebe para ir de 20 °C a 100 °C?",
        passos: ["ΔT = 100 − 20 = [[80 °C]].", "Q = C · ΔT = 50 × 80.", "Resposta: Q = 4 000 cal."] },
      { tipo: "ideia", texto: "Num [[sistema isolado]], o calor que um corpo cede o outro recebe: [[ΣQ = 0]]. Quem recebe tem Q positivo; quem cede, negativo. As trocas param no [[equilíbrio térmico]], com todos na mesma temperatura." },
      { tipo: "exemplo", titulo: "Exemplo 3: mistura", enunciado: "Misturam-se 100 g de água a 80 °C com 100 g de água a 20 °C, sem perda de calor. Qual é a temperatura final?",
        passos: ["ΣQ = 0: 100 × 1 × (T − 80) + 100 × 1 × (T − 20) = 0.", "100T − 8 000 + 100T − 2 000 = 0, então [[200T = 10 000]].", "Resposta: T = 50 °C."] },
      { tipo: "atencao", erro: "Achar que a temperatura final de uma mistura é sempre a média das temperaturas.",
        certo: "Só dá a média com massas e calores específicos iguais. Nos outros casos, use [[ΣQ = 0]]." },
      { tipo: "guiado", q: "500 g de água recebem 5 000 cal. Quanto sobe a temperatura?",
        o: ["10 °C", "2 500 000 °C", "0,1 °C", "5 000 °C"], a: 0, dica: "Isole ΔT em Q = m · c · ΔT.",
        x: ["", "Você multiplicou Q pela massa. O certo é dividir: ΔT = Q / (m · c).", "Você dividiu ao contrário (500 / 5 000).", "Você esqueceu a massa: o calor se divide pelos 500 g."],
        e: "Isso: ΔT = Q / (m · c) = 5 000 / (500 × 1) = 10 °C." }
    ],
    resumo: ["Calor sensível: Q = m · c · ΔT. Água: c = 1 cal/g·°C.", "Capacidade térmica: C = m · c = Q / ΔT.",
      "Sistema isolado: ΣQ = 0 até o equilíbrio térmico.", "1 cal ≈ 4,2 J."]
  },
  {
    area: "me", titulo: "Mudanças de estado", minutos: 6,
    fonte: "https://www.todamateria.com.br/calor-latente/",
    telas: [
      { tipo: "ideia", texto: "[[Fusão]]: sólido vira líquido. [[Solidificação]]: o contrário. [[Vaporização]]: líquido vira gás (por [[evaporação]], [[ebulição]] ou calefação). [[Condensação]]: gás vira líquido. [[Sublimação]]: sólido vira gás direto, sem passar pelo líquido." },
      { tipo: "ideia", texto: "Durante a mudança de estado a temperatura [[fica constante]]: o calor muda o estado, não a temperatura. É o [[calor latente]]: [[Q = m · L]]. Gelo: L de fusão = 80 cal/g. Água: L de vaporização = 540 cal/g." },
      { tipo: "exemplo", titulo: "Exemplo 1: derreter gelo", enunciado: "Quanto calor é preciso para derreter 50 g de gelo a 0 °C?",
        passos: ["Fusão do gelo: L = [[80 cal/g]].", "Q = m · L = 50 × 80.", "Resposta: Q = 4 000 cal."] },
      { tipo: "exemplo", titulo: "Exemplo 2: duas etapas", enunciado: "Quanto calor transforma 100 g de gelo a 0 °C em água a 20 °C?",
        passos: ["Derreter (latente): Q₁ = 100 × 80 = [[8 000 cal]].", "Aquecer a água (sensível): Q₂ = 100 × 1 × 20 = [[2 000 cal]].", "Resposta: Q = 8 000 + 2 000 = 10 000 cal."] },
      { tipo: "ideia", texto: "Na curva de aquecimento (temperatura × calor), os trechos inclinados são calor sensível e os [[patamares]] (trechos retos) são as mudanças de estado." },
      { tipo: "atencao", erro: "Achar que a água fervendo esquenta mais se o fogo aumentar.",
        certo: "Durante a ebulição a temperatura fica constante (100 °C ao nível do mar). Mais fogo só faz a água [[virar vapor mais rápido]]." },
      { tipo: "guiado", q: "Quanto calor é preciso para vaporizar 10 g de água a 100 °C?",
        o: ["800 cal", "1 000 cal", "5 400 cal", "54 cal"], a: 2, dica: "É mudança de estado: Q = m · L, com o L da vaporização.",
        x: ["Você usou 80 cal/g, que é o L da fusão do gelo.", "Você usou Q = m · c · ΔT, mas na ebulição a temperatura não muda.", "", "Você dividiu 540 por 10. O certo é multiplicar."],
        e: "Isso: Q = m · L = 10 × 540 = 5 400 cal." }
    ],
    resumo: ["Fusão, solidificação, vaporização, condensação e sublimação.", "Na mudança de estado a temperatura fica constante.",
      "Calor latente: Q = m · L. Gelo: 80 cal/g. Água: 540 cal/g.", "Curva de aquecimento: patamares são mudanças de estado."]
  },
  {
    area: "pc", titulo: "Propagação do calor", minutos: 5,
    fonte: "https://www.todamateria.com.br/propagacao-de-calor/",
    telas: [
      { tipo: "ideia", texto: "O calor vai sempre do mais quente para o mais frio. Na [[condução]], passa de partícula em partícula, sem a matéria se deslocar; é típica dos sólidos. Metais conduzem bem; madeira, isopor e ar são [[isolantes]]." },
      { tipo: "exemplo", titulo: "Exemplo 1: fluxo de calor", enunciado: "Um aquecedor transfere 6 000 J de calor em 2 min. Qual é o fluxo de calor?",
        passos: ["Tempo em segundos: 2 min = [[120 s]].", "φ = Q / Δt = 6 000 / 120.", "Resposta: φ = 50 J/s = 50 W."] },
      { tipo: "ideia", texto: "Na [[convecção]], o fluido (líquido ou gás) aquecido fica menos denso e sobe; o frio, mais denso, desce. Formam-se [[correntes de convecção]]. Só acontece em líquidos e gases." },
      { tipo: "exemplo", titulo: "Exemplo 2: a geladeira", enunciado: "Por que o congelador fica na parte de cima da geladeira?",
        passos: ["Perto do congelador o ar esfria e fica [[mais denso]], então desce.", "O ar mais quente de baixo sobe até o congelador e esfria também.", "Resposta: assim se formam correntes de convecção que resfriam a geladeira toda."] },
      { tipo: "ideia", texto: "Na [[irradiação]], o calor viaja como ondas eletromagnéticas e não precisa de meio: é assim que o calor do Sol chega pelo vácuo. A garrafa térmica tem vácuo entre as paredes (contra condução e convecção) e paredes espelhadas (contra irradiação)." },
      { tipo: "atencao", erro: "Dizer que o agasalho \"dá calor\" ou que \"o frio entra\" pela janela.",
        certo: "O agasalho é isolante: ele [[diminui a perda]] de calor do corpo. O que passa é sempre o calor, do quente para o frio." },
      { tipo: "guiado", q: "Como o calor do Sol chega até a Terra?",
        o: ["Por condução", "Por convecção", "Por irradiação", "Não chega: só a luz chega"], a: 2, dica: "Entre o Sol e a Terra o espaço é quase vazio.",
        x: ["A condução precisa de matéria encostada, e no espaço há vácuo.", "A convecção precisa de um fluido que se mova, e o espaço é quase vazio.", "", "A luz e o infravermelho do Sol são ondas que trazem energia: isso é a irradiação."],
        e: "Isso: só a irradiação atravessa o vácuo, por ondas eletromagnéticas." }
    ],
    resumo: ["Calor vai do quente para o frio.", "Condução: de partícula em partícula (sólidos). Metais conduzem bem.",
      "Convecção: correntes em líquidos e gases; o quente sobe.", "Irradiação: ondas eletromagnéticas, até no vácuo."]
  }
];
