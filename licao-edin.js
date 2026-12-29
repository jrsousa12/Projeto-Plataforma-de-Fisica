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
  },
  {
    area: "sg", titulo: "2ª lei de Ohm e resistividade", minutos: 6,
    fonte: "https://www.todamateria.com.br/leis-de-ohm/",
    telas: [
      {"tipo": "ideia", "texto": "A resistência de um fio depende de três coisas: do [[comprimento]] L, da [[área da seção]] A (a grossura do fio) e do [[material]]. A 2ª lei de Ohm junta tudo: [[R = ρ · L / A]]."},
      {"tipo": "ideia", "texto": "O ρ (rô) é a [[resistividade]], um número próprio de cada material. O cobre tem resistividade baixa e por isso é usado nos fios. Fio mais [[comprido]] tem mais resistência; fio mais [[grosso]] tem menos."},
      {"tipo": "exemplo", "titulo": "Exemplo 1: mudar o comprimento", "enunciado": "Um fio de 10 m tem resistência de 2 Ω. Qual é a resistência de um fio de 30 m, do mesmo material e da mesma grossura?", "passos": ["R é proporcional a L: o comprimento ficou [[3 vezes]] maior.", "A resistência também fica 3 vezes maior: 3 × 2.", "Resposta: R = 6 Ω."]},
      {"tipo": "exemplo", "titulo": "Exemplo 2: um fio de cobre", "enunciado": "Um fio de cobre (ρ = 1,7 × 10<sup>−8</sup> Ω·m) tem 100 m de comprimento e seção de 1,7 mm² (1,7 × 10<sup>−6</sup> m²). Qual é a sua resistência?", "passos": ["Use R = ρ · L / A = 1,7 × 10<sup>−8</sup> × 100 / (1,7 × 10<sup>−6</sup>).", "Os 1,7 se cancelam: 10<sup>−8</sup> × 10<sup>2</sup> / 10<sup>−6</sup> = 10<sup>0</sup> = [[1]].", "Resposta: R = 1 Ω."]},
      {"tipo": "atencao", "erro": "Achar que um fio mais grosso tem mais resistência, por ter mais material.", "certo": "É o contrário: a área A fica embaixo na fração, então fio mais [[grosso]] tem [[menos]] resistência. Há mais espaço para as cargas passarem. Por isso o chuveiro usa fio grosso."},
      {"tipo": "guiado", "q": "Um fio tem resistência de 8 Ω. Outro fio, do mesmo material e do mesmo comprimento, tem o dobro da área da seção. Qual é a resistência dele?", "o": ["16 Ω", "4 Ω", "8 Ω", "2 Ω"], "a": 1, "dica": "Em R = ρ · L / A, o que acontece com R quando A dobra?", "x": ["Você dobrou R. Mas a área fica embaixo da fração: área maior dá resistência menor.", "", "A resistência muda, sim: ela depende da área da seção.", "Você dividiu por 4. Só a área dobrou, então R cai pela metade."], "e": "Isso: com o dobro da área, R cai pela metade: 8 / 2 = 4 Ω."}
    ],
    resumo: ["2ª lei de Ohm: R = ρ · L / A.", "Fio mais comprido tem mais resistência; fio mais grosso, menos.", "A resistividade ρ depende do material; a do cobre é baixa."]
  },
  {
    area: "rs", titulo: "Resistores em série", minutos: 5,
    fonte: "https://www.todamateria.com.br/associacao-de-resistores/",
    telas: [
      {"tipo": "ideia", "texto": "Em série, os resistores ficam [[um depois do outro]], num caminho só. Por isso a [[corrente é a mesma]] em todos, e a tensão da fonte se divide entre eles: U = U<sub>1</sub> + U<sub>2</sub> + ..."},
      {"tipo": "ideia", "texto": "A resistência equivalente é a [[soma]]: R<sub>eq</sub> = R<sub>1</sub> + R<sub>2</sub> + ... Ela é maior que a maior das resistências. Se um resistor queima, o caminho se abre e [[tudo para]]."},
      {"tipo": "exemplo", "titulo": "Exemplo 1: corrente e tensões", "enunciado": "Dois resistores, de 4 Ω e 6 Ω, estão em série numa bateria de 20 V. Qual é a corrente? E a tensão em cada um?", "passos": ["Some: R<sub>eq</sub> = 4 + 6 = [[10 Ω]]. Corrente: i = 20 / 10 = [[2 A]], igual nos dois.", "Tensões: U<sub>1</sub> = 4 × 2 = 8 V e U<sub>2</sub> = 6 × 2 = 12 V (8 + 12 = 20 V).", "Resposta: i = 2 A; 8 V no de 4 Ω e 12 V no de 6 Ω."]},
      {"tipo": "exemplo", "titulo": "Exemplo 2: o pisca-pisca antigo", "enunciado": "Um pisca-pisca antigo tem 50 lâmpadas iguais em série, ligado em 120 V. Qual é a tensão em cada lâmpada?", "passos": ["Em série, a tensão da tomada se divide entre as lâmpadas.", "Lâmpadas iguais recebem partes iguais: 120 / 50.", "Resposta: 2,4 V em cada lâmpada. Se uma queima, todas apagam."]},
      {"tipo": "atencao", "erro": "Achar que a corrente vai diminuindo de um resistor para o outro.", "certo": "Em série há um caminho só, então a corrente é [[a mesma]] em todos os resistores. O que se divide entre eles é a [[tensão]]."},
      {"tipo": "guiado", "q": "Três resistores, de 2 Ω, 3 Ω e 5 Ω, estão ligados em série. Qual é a resistência equivalente?", "o": ["10 Ω", "30 Ω", "0,97 Ω", "5 Ω"], "a": 0, "dica": "Em série, a resistência equivalente é a soma das resistências.", "x": ["", "Você multiplicou 2 × 3 × 5. Em série, as resistências se somam.", "Você usou a regra do paralelo (soma dos inversos). Em série é só somar.", "Você pegou só a maior. Em série, a equivalente é a soma de todas."], "e": "Isso: R<sub>eq</sub> = 2 + 3 + 5 = 10 Ω."}
    ],
    resumo: ["Em série: um caminho só e a mesma corrente em todos.", "A tensão da fonte se divide: U = U<sub>1</sub> + U<sub>2</sub> + ...", "R<sub>eq</sub> = R<sub>1</sub> + R<sub>2</sub> + ... (soma).", "Se um resistor queima, o circuito todo para."]
  },
  {
    area: "rp", titulo: "Resistores em paralelo", minutos: 6,
    fonte: "https://www.todamateria.com.br/associacao-de-resistores/",
    telas: [
      {"tipo": "ideia", "texto": "Em paralelo, cada resistor fica num [[caminho próprio]], ligado aos mesmos dois pontos. Por isso todos recebem a [[mesma tensão]], e a corrente da fonte se divide: i = i<sub>1</sub> + i<sub>2</sub> + ..."},
      {"tipo": "ideia", "texto": "A resistência equivalente vem da soma dos inversos: 1/R<sub>eq</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub> + ... Ela é [[menor]] que a menor das resistências. Para dois resistores: R<sub>eq</sub> = produto / soma."},
      {"tipo": "exemplo", "titulo": "Exemplo 1: dois resistores", "enunciado": "Dois resistores, de 6 Ω e 3 Ω, estão ligados em paralelo. Qual é a resistência equivalente?", "passos": ["Para dois resistores: R<sub>eq</sub> = produto / soma.", "Produto: 6 × 3 = [[18]]. Soma: 6 + 3 = [[9]].", "Resposta: R<sub>eq</sub> = 18 / 9 = 2 Ω, menor que 3 Ω."]},
      {"tipo": "exemplo", "titulo": "Exemplo 2: o benjamim na tomada", "enunciado": "Num benjamim ligado na tomada de 127 V estão uma TV, que puxa 1 A, e um ferro de passar, que puxa 8 A. Qual é a corrente no fio que chega à tomada?", "passos": ["Em paralelo, cada aparelho recebe os [[127 V]] da tomada.", "A corrente total é a soma das correntes: i = 1 + 8.", "Resposta: i = 9 A. Por isso muitos aparelhos num benjamim esquentam o fio."]},
      {"tipo": "atencao", "erro": "Achar que, ligando mais resistores em paralelo, a resistência equivalente aumenta.", "certo": "Cada resistor novo em paralelo abre [[mais um caminho]] para a corrente. Por isso a resistência equivalente [[diminui]] e a corrente total da fonte aumenta."},
      {"tipo": "guiado", "q": "Dois resistores iguais, de 10 Ω cada, estão ligados em paralelo. Qual é a resistência equivalente?", "o": ["20 Ω", "5 Ω", "10 Ω", "100 Ω"], "a": 1, "dica": "Resistores iguais em paralelo: divida o valor de um pelo número de resistores.", "x": ["Você somou, como em série. Em paralelo, a equivalente fica menor que cada resistor.", "", "Com dois caminhos, a resistência equivalente fica menor que a de cada um.", "Você fez o produto 10 × 10 e esqueceu de dividir pela soma (10 + 10)."], "e": "Isso: 10 / 2 = 5 Ω (ou 100 / 20 = 5 Ω)."}
    ],
    resumo: ["Em paralelo: todos com a mesma tensão; a corrente se divide.", "1/R<sub>eq</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub> + ...; para dois, produto / soma.", "R<sub>eq</sub> é menor que a menor resistência.", "As tomadas de uma casa são ligadas em paralelo."]
  },
  {
    area: "rm", titulo: "Associação mista", minutos: 6,
    fonte: "https://www.todamateria.com.br/associacao-de-resistores/",
    telas: [
      {"tipo": "ideia", "texto": "Na associação [[mista]] há partes em série e partes em paralelo no mesmo circuito. Para achar a resistência equivalente, resolvemos [[por partes]]."},
      {"tipo": "ideia", "texto": "Primeiro, troque cada grupo em paralelo pela sua R<sub>eq</sub>. Depois, some o que ficou em série. Redesenhar o circuito a cada passo ajuda a não se perder."},
      {"tipo": "exemplo", "titulo": "Exemplo 1: por partes", "enunciado": "Um resistor de 4 Ω está em série com dois resistores de 6 Ω, que estão em paralelo entre si. Qual é a resistência equivalente?", "passos": ["O paralelo: dois de 6 Ω iguais valem 6 / 2 = [[3 Ω]].", "Agora sobrou uma série: 4 Ω + 3 Ω.", "Resposta: R<sub>eq</sub> = 7 Ω."]},
      {"tipo": "exemplo", "titulo": "Exemplo 2: a corrente em cada ramo", "enunciado": "O circuito do exemplo 1 (R<sub>eq</sub> = 7 Ω) é ligado a uma bateria de 14 V. Qual é a corrente em cada resistor de 6 Ω?", "passos": ["Corrente total: i = 14 / 7 = [[2 A]]. Ela passa toda pelo resistor de 4 Ω.", "Os dois de 6 Ω são iguais, então a corrente se divide ao meio.", "Resposta: 1 A em cada resistor de 6 Ω."]},
      {"tipo": "atencao", "erro": "Somar todas as resistências de uma vez, como se tudo estivesse em série.", "certo": "Antes de somar, veja quais resistores estão ligados [[aos mesmos dois pontos]]: esses estão em paralelo e precisam ser resolvidos primeiro."},
      {"tipo": "guiado", "q": "Dois resistores de 4 Ω, em paralelo entre si, estão em série com um resistor de 3 Ω. Qual é a resistência equivalente?", "o": ["11 Ω", "5 Ω", "7 Ω", "1,2 Ω"], "a": 1, "dica": "Resolva primeiro o paralelo (dois iguais: divida por 2) e depois some o que está em série.", "x": ["Você somou tudo (4 + 4 + 3). Os dois de 4 Ω estão em paralelo.", "", "Você somou 4 + 3 e deixou um resistor de fora. Os dois de 4 Ω juntos valem 2 Ω.", "Você tratou tudo como paralelo. O de 3 Ω está em série com o grupo."], "e": "Isso: 4 / 2 = 2 Ω no paralelo; 2 + 3 = 5 Ω."}
    ],
    resumo: ["Mista: partes em série e partes em paralelo.", "Resolva por partes: primeiro os paralelos, depois some as séries.", "Resistores ligados aos mesmos dois pontos estão em paralelo."]
  },
  {
    area: "pe", titulo: "Potência elétrica", minutos: 5,
    fonte: "https://www.todamateria.com.br/potencia-eletrica/",
    telas: [
      {"tipo": "ideia", "texto": "Potência elétrica é a [[rapidez]] com que um aparelho transforma energia. A unidade é o [[watt (W)]]: 1 W é 1 joule por segundo. Ela se calcula com [[P = U · i]]."},
      {"tipo": "ideia", "texto": "Juntando com U = R · i, saem mais duas fórmulas: [[P = R · i<sup>2</sup>]] e [[P = U<sup>2</sup> / R]]. Use a que combina com os dados que você tem."},
      {"tipo": "exemplo", "titulo": "Exemplo 1: a lâmpada", "enunciado": "Uma lâmpada ligada em 127 V é percorrida por uma corrente de 0,5 A. Qual é a sua potência?", "passos": ["Dados: U = [[127 V]] e i = [[0,5 A]].", "P = U · i = 127 × 0,5.", "Resposta: P = 63,5 W."]},
      {"tipo": "exemplo", "titulo": "Exemplo 2: o chuveiro", "enunciado": "Um chuveiro de 4400 W é ligado em 220 V. Qual é a corrente?", "passos": ["Isole a corrente: P = U · i vira i = P / U.", "i = 4400 / 220.", "Resposta: i = 20 A."]},
      {"tipo": "atencao", "erro": "Achar que a potência escrita no aparelho vale em qualquer tomada.", "certo": "A potência do rótulo vale para a [[tensão indicada]]. Um aparelho de 220 V ligado em 127 V funciona com potência [[bem menor]]: pela fórmula P = U<sup>2</sup> / R, cerca de 1/3."},
      {"tipo": "guiado", "q": "Um resistor de 10 Ω é percorrido por uma corrente de 3 A. Qual é a potência dissipada?", "o": ["30 W", "90 W", "300 W", "3,3 W"], "a": 1, "dica": "Use P = R · i²: eleve a corrente ao quadrado antes de multiplicar.", "x": ["Você fez R · i e esqueceu de elevar a corrente ao quadrado.", "", "Você elevou a resistência ao quadrado (10² × 3). Quem vai ao quadrado é a corrente.", "Você dividiu R por i. A potência é P = R · i²."], "e": "Isso: P = 10 × 3² = 10 × 9 = 90 W."}
    ],
    resumo: ["Potência é a rapidez com que a energia é transformada; unidade watt (W).", "P = U · i = R · i<sup>2</sup> = U<sup>2</sup> / R.", "A potência do rótulo vale só na tensão indicada."]
  },
  {
    area: "kw", titulo: "Energia elétrica e consumo", minutos: 5,
    fonte: "https://www.todamateria.com.br/energia-eletrica/",
    telas: [
      {"tipo": "ideia", "texto": "A energia que um aparelho gasta depende da potência e do [[tempo ligado]]: [[E = P · Δt]]. Em joules, use P em watts e Δt em segundos."},
      {"tipo": "ideia", "texto": "Na conta de luz, a unidade é o [[quilowatt-hora (kWh)]]: a energia de um aparelho de 1000 W ligado por 1 hora. Para usar kWh, ponha P em [[kW]] e Δt em [[horas]]."},
      {"tipo": "exemplo", "titulo": "Exemplo 1: o chuveiro no mês", "enunciado": "Um chuveiro de 4400 W fica ligado 30 minutos por dia. Quanta energia ele gasta em 30 dias?", "passos": ["Passe para kW e horas: 4400 W = [[4,4 kW]]; 30 min = [[0,5 h]].", "Por dia: E = 4,4 × 0,5 = [[2,2 kWh]]. Em 30 dias: 2,2 × 30.", "Resposta: E = 66 kWh."]},
      {"tipo": "exemplo", "titulo": "Exemplo 2: quanto custa", "enunciado": "Se o kWh custa R$ 0,80, quanto o chuveiro do exemplo 1 custa por mês?", "passos": ["Custo = energia × preço do kWh.", "Custo = 66 × 0,80.", "Resposta: R$ 52,80 por mês."]},
      {"tipo": "atencao", "erro": "Usar a potência em watts e o tempo em minutos e chamar o resultado de kWh.", "certo": "Para dar kWh, a potência tem que estar em [[kW]] (divida os watts por 1000) e o tempo em [[horas]] (divida os minutos por 60)."},
      {"tipo": "guiado", "q": "Uma lâmpada de 100 W fica acesa por 10 horas. Quantos kWh ela gasta?", "o": ["1000 kWh", "1 kWh", "10 kWh", "0,1 kWh"], "a": 1, "dica": "Passe 100 W para kW (divida por 1000) e multiplique pelas horas.", "x": ["Você usou 100 W sem passar para kW. 100 W = 0,1 kW.", "", "Você trocou 100 W por 1 kW. O certo é 100 / 1000 = 0,1 kW.", "Você esqueceu de multiplicar pelo tempo de 10 h."], "e": "Isso: E = 0,1 kW × 10 h = 1 kWh."}
    ],
    resumo: ["E = P · Δt.", "Na conta de luz: kWh, com P em kW e Δt em horas.", "1 kWh é um aparelho de 1000 W ligado por 1 hora.", "Custo = energia (kWh) × preço do kWh."]
  },
  {
    area: "ej", titulo: "Efeito Joule", minutos: 5,
    fonte: "https://www.todamateria.com.br/efeito-joule/",
    telas: [
      {"tipo": "ideia", "texto": "Quando a corrente passa por um resistor, as cargas esbarram nos átomos do material e ele [[esquenta]]. Essa transformação de energia elétrica em [[calor]] é o efeito Joule."},
      {"tipo": "ideia", "texto": "O efeito Joule é útil no [[chuveiro]], no ferro de passar, na torradeira e no fusível. Mas também é [[perda]]: aquece fios, carregadores e motores. A energia dissipada vale [[E = R · i<sup>2</sup> · Δt]]."},
      {"tipo": "exemplo", "titulo": "Exemplo 1: calcular o calor", "enunciado": "Um resistor de 20 Ω é percorrido por uma corrente de 2 A durante 10 s. Quanta energia vira calor?", "passos": ["Use E = R · i<sup>2</sup> · Δt.", "E = 20 × 2<sup>2</sup> × 10 = 20 × 4 × 10.", "Resposta: E = 800 J."]},
      {"tipo": "exemplo", "titulo": "Exemplo 2: a extensão fina", "enunciado": "Com a mesma corrente, por que uma extensão de fio fino e longo esquenta mais que uma de fio grosso?", "passos": ["Fio fino e longo tem resistência [[maior]] (2ª lei de Ohm).", "O calor por segundo é P = R · i<sup>2</sup>: com a mesma corrente, R maior dá [[mais calor]].", "Resposta: o fio fino esquenta mais; não use extensão fina em aparelho potente."]},
      {"tipo": "atencao", "erro": "Achar que o fusível segura a corrente para proteger o aparelho.", "certo": "O fusível tem um fio que [[derrete]] pelo efeito Joule quando a corrente passa do limite. Ao derreter, ele [[abre o circuito]] e a corrente para."},
      {"tipo": "guiado", "q": "Se a corrente num resistor dobra, o que acontece com o calor produzido a cada segundo?", "o": ["Dobra", "Fica 4 vezes maior", "Fica igual", "Cai pela metade"], "a": 1, "dica": "Use P = R · i² e veja o que acontece quando i vira 2i.", "x": ["A corrente entra ao quadrado em P = R · i². Dobrar i multiplica P por 2² = 4.", "", "O calor depende da corrente: mais corrente, mais calor.", "É o contrário: mais corrente produz mais calor."], "e": "Isso: (2i)² = 4i², então o calor por segundo fica 4 vezes maior."}
    ],
    resumo: ["Efeito Joule: energia elétrica vira calor num resistor.", "Calor por segundo: P = R · i<sup>2</sup>; em Δt: E = R · i<sup>2</sup> · Δt.", "Útil no chuveiro e no fusível; é perda em fios e motores."]
  },
  {
    area: "ge", titulo: "Geradores", minutos: 6,
    fonte: "https://www.todamateria.com.br/geradores-eletricos/",
    telas: [
      {"tipo": "ideia", "texto": "O gerador (pilha, bateria) transforma outra energia, como a química, em [[energia elétrica]]. A tensão máxima que ele oferece é a [[força eletromotriz]] E, medida em volts."},
      {"tipo": "ideia", "texto": "Todo gerador real tem uma [[resistência interna]] r, que gasta parte da energia. Com corrente, a tensão nos terminais cai: [[U = E − r · i]]. O gráfico de U em função de i é uma reta que desce.", "figura": "graf_licao_ge"},
      {"tipo": "exemplo", "titulo": "Exemplo 1: tensão nos terminais", "enunciado": "Uma bateria tem E = 12 V e r = 2 Ω. Qual é a tensão nos terminais quando a corrente é de 2 A?", "passos": ["Use U = E − r · i.", "U = 12 − 2 × 2 = 12 − [[4]].", "Resposta: U = 8 V."]},
      {"tipo": "exemplo", "titulo": "Exemplo 2: o curto-circuito", "enunciado": "Na mesma bateria (E = 12 V, r = 2 Ω), qual é a corrente se os terminais forem ligados por um fio sem resistência?", "passos": ["É um curto-circuito: U = 0, então 0 = 12 − 2 · i.", "i = 12 / 2.", "Resposta: i = 6 A, a maior corrente possível (corrente de curto-circuito)."]},
      {"tipo": "atencao", "erro": "Achar que a bateria sempre entrega exatamente a tensão escrita nela.", "certo": "O valor escrito é a fem E, que só aparece [[sem corrente]]. Quando o circuito puxa corrente, parte da tensão fica na resistência interna, e U nos terminais fica [[menor]] que E."},
      {"tipo": "guiado", "q": "Uma pilha tem E = 1,5 V e r = 0,5 Ω. Qual é a tensão nos terminais com uma corrente de 1 A?", "o": ["2 V", "1 V", "1,5 V", "0,5 V"], "a": 1, "dica": "Use U = E − r · i: tire de E a queda na resistência interna.", "x": ["Você somou r · i. Na pilha, a resistência interna faz a tensão cair: U = E − r · i.", "", "Com corrente, a tensão nos terminais fica menor que E.", "0,5 V é a queda na resistência interna (r · i), não a tensão nos terminais."], "e": "Isso: U = 1,5 − 0,5 × 1 = 1 V."}
    ],
    resumo: ["O gerador transforma outra energia em energia elétrica; E é a força eletromotriz.", "U = E − r · i: com corrente, a tensão nos terminais cai.", "Curto-circuito: U = 0 e i = E / r (corrente máxima)."]
  }
];
