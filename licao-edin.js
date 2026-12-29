/* Lições em telas de Eletrodinâmica (desenhadas por app-licao.js). Escritas pelo Claude em 29/12/2026,
   física conferida na fonte de cada lição; o dono revisa no Gemini. [[ ]] = destaque.
   Formato: {area, titulo, minutos, fonte, telas:[ideia | exemplo | atencao | guiado], resumo:[]} */
window.LICOES = window.LICOES || {};
window.LICOES.edin = [
  {
    area: "cr", titulo: "Corrente elétrica", minutos: 5,
    fonte: "https://www.todamateria.com.br/corrente-eletrica/",
    telas: [
      { tipo: "ideia", texto: "Num fio de metal existem [[elétrons livres]], que se mexem para todo lado, sem direção. Quando ligamos as duas pontas do fio a uma pilha, eles passam a andar de forma ordenada. Esse [[movimento ordenado de cargas]] é a corrente elétrica." },
      { tipo: "ideia", texto: "A intensidade da corrente diz quanta carga atravessa o fio a cada segundo: [[i = Q / Δt]]. A carga Q é medida em coulomb (C), o tempo em segundos (s) e a corrente em [[ampère (A)]]. 1 A é 1 coulomb passando por segundo." },
      { tipo: "exemplo", titulo: "Exemplo 1: calcular a corrente", enunciado: "Pela seção de um fio passam 30 C de carga em 10 s. Qual é a intensidade da corrente?",
        passos: ["Separe os dados: Q = [[30 C]] e Δt = [[10 s]].", "Use i = Q / Δt: i = 30 / 10.", "Resposta: i = 3 A."] },
      { tipo: "ideia", texto: "Nos metais, os elétrons andam do polo negativo para o positivo: é o [[sentido real]]. Por tradição, os desenhos de circuito usam o [[sentido convencional]], que é o contrário: do polo positivo para o negativo." },
      { tipo: "exemplo", titulo: "Exemplo 2: o carregador do celular", enunciado: "Um carregador manda uma corrente de 2 A para o celular durante 30 minutos. Quanta carga passa pelo fio?",
        passos: ["Passe o tempo para segundos: 30 min = 30 × 60 = [[1800 s]].", "Isole a carga: i = Q / Δt vira Q = i × Δt.", "Q = 2 × 1800 = [[3600 C]].", "Resposta: passam 3600 C (o mesmo que 1 A·h, a unidade que aparece nas baterias)."] },
      { tipo: "atencao", erro: "Achar que a corrente se gasta na lâmpada e volta menor para a pilha.",
        certo: "A carga não some no caminho: num circuito sem desvios, a corrente que entra na lâmpada é a mesma que sai. O que a lâmpada transforma é a [[energia]] das cargas, em luz e calor." },
      { tipo: "guiado", q: "Pela seção de um fio passam 60 C de carga em 20 s. Qual é a intensidade da corrente?",
        o: ["1200 A", "3 A", "0,33 A", "80 A"], a: 1, dica: "Use i = Q / Δt: divida a carga pelo tempo.",
        x: ["Você multiplicou 60 × 20. A corrente é a carga dividida pelo tempo.", "", "Você dividiu o tempo pela carga (20 / 60). A ordem certa é Q / Δt.", "Você somou 60 + 20. A corrente é uma divisão."],
        e: "Isso: i = 60 / 20 = 3 A." }
    ],
    resumo: ["Corrente elétrica é o movimento ordenado de cargas; nos metais, de elétrons livres.", "i = Q / Δt; a unidade é o ampère (A), um coulomb por segundo.",
      "Sentido convencional: do polo positivo para o negativo, contrário ao dos elétrons.", "A corrente não se gasta no circuito: o que se transforma é a energia."]
  },
  {
    area: "ro", titulo: "Resistência e 1ª lei de Ohm", minutos: 6,
    fonte: "https://www.todamateria.com.br/leis-de-ohm/",
    telas: [
      { tipo: "ideia", texto: "Resistência elétrica é a [[dificuldade]] que um material oferece à passagem da corrente. Ela é medida em [[ohm (Ω)]]. Para a mesma tensão, quanto maior a resistência, menor a corrente." },
      { tipo: "ideia", texto: "Georg Ohm descobriu que, em muitos condutores à mesma temperatura, a corrente é [[proporcional]] à tensão: dobrando U, dobra i. Essa é a 1ª lei de Ohm: [[U = R · i]]. Esses condutores se chamam [[ôhmicos]]." },
      { tipo: "exemplo", titulo: "Exemplo 1: achar a corrente", enunciado: "Um resistor de 10 Ω está ligado a uma tensão de 20 V. Qual é a corrente?",
        passos: ["Dados: R = [[10 Ω]] e U = [[20 V]].", "Isole a corrente: U = R · i vira i = U / R.", "i = 20 / 10.", "Resposta: i = 2 A."] },
      { tipo: "ideia", texto: "No resistor ôhmico, o gráfico de U em função de i é uma [[reta que sai da origem]]. A inclinação da reta é a resistência: aqui, 10 V para 1 A dá R = 10 Ω.", figura: "graf_licao_ro" },
      { tipo: "exemplo", titulo: "Exemplo 2: o chuveiro elétrico", enunciado: "O chuveiro de uma casa tem resistência de 11 Ω (considere-a constante) e é ligado em 220 V. Qual é a corrente?",
        passos: ["Dados: R = [[11 Ω]] e U = [[220 V]].", "i = U / R = 220 / 11.", "Resposta: i = 20 A. Por isso o chuveiro usa fio mais grosso e disjuntor próprio."] },
      { tipo: "atencao", erro: "Pensar que, num resistor ôhmico, aumentar a tensão aumenta a resistência.",
        certo: "No resistor ôhmico, R fica [[constante]]: se U dobra, é a corrente que dobra. Os que não seguem essa regra, como o filamento de uma lâmpada que esquenta, se chamam [[não ôhmicos]]." },
      { tipo: "guiado", q: "Um resistor ôhmico de 5 Ω é percorrido por uma corrente de 4 A. Qual é a tensão entre seus terminais?",
        o: ["1,25 V", "20 V", "9 V", "0,8 V"], a: 1, dica: "Use U = R · i: multiplique a resistência pela corrente.",
        x: ["Você dividiu 5 por 4. Na 1ª lei de Ohm, U = R · i é uma multiplicação.", "", "Você somou 5 + 4. A tensão é o produto R · i.", "Você dividiu 4 por 5. Aqui a conta é U = R · i = 5 · 4."],
        e: "Isso: U = 5 · 4 = 20 V." }
    ],
    resumo: ["Resistência é a dificuldade à passagem da corrente; a unidade é o ohm (Ω).", "U = R · i; no resistor ôhmico, R fica constante (1ª lei de Ohm).",
      "No resistor ôhmico, R é constante e o gráfico U × i é uma reta pela origem.", "Com a mesma tensão, maior resistência dá menor corrente."]
  }
];
