/* Lições em telas de Ondulatória: Som (desenhadas por app-licao.js). Escritas pelo Claude em 30/12/2026,
   física conferida na fonte de cada lição; o dono revisa no Gemini. [[ ]] = destaque. Som no ar: 340 m/s.
   Formato: ver licao-edin.js. "Cientistas e história" (cn) fica sem lição. */
window.LICOES = window.LICOES || {};
window.LICOES.onda = [
  {
    area: "on", titulo: "Ondas e grandezas", minutos: 5,
    fonte: "https://www.todamateria.com.br/ondas/",
    telas: [
      { tipo: "ideia", texto: "Uma [[onda]] leva energia de um lugar a outro [[sem levar matéria]]. Ela tem [[amplitude]] (altura da crista), [[comprimento de onda]] λ (de uma crista à seguinte), [[frequência]] f (oscilações por segundo, em hertz) e [[período]] T = 1 / f. E vale [[v = λ · f]]." },
      { tipo: "exemplo", titulo: "Exemplo 1: onda numa corda", enunciado: "Uma onda numa corda tem comprimento de onda de 2 m e frequência de 5 Hz. Qual é a velocidade dela?",
        passos: ["v = λ · f = [[2 × 5]].", "v = 10 m/s.", "Resposta: 10 m/s."] },
      { tipo: "ideia", texto: "[[Ondas mecânicas]] precisam de um meio (som, corda, água). [[Ondas eletromagnéticas]] andam até no vácuo (luz, rádio). Na [[transversal]], o meio vibra de lado; na [[longitudinal]], vibra na direção em que a onda anda, como o som no ar. Ao mudar de meio, a [[frequência não muda]]." },
      { tipo: "exemplo", titulo: "Exemplo 2: rádio FM", enunciado: "Uma rádio FM transmite em 100 MHz (1 × 10⁸ Hz). A onda anda a 3 × 10⁸ m/s. Qual é o comprimento de onda?",
        passos: ["λ = v / f = [[3 × 10⁸ / 1 × 10⁸]].", "As potências se cancelam: sobra 3.", "Resposta: λ = 3 m."] },
      { tipo: "atencao", erro: "Achar que a onda do mar leva a água junto até a praia.",
        certo: "Uma rolha na água [[sobe e desce]] no mesmo lugar quando a onda passa. O que viaja é a energia, não a água." },
      { tipo: "guiado", q: "Uma boia sobe e desce 4 vezes em 2 s. Qual é o período da oscilação?",
        o: ["0,5 s", "2 s", "8 s", "4 s"], a: 0, dica: "Ache a frequência (oscilações por segundo) e use T = 1 / f.",
        x: ["", "2 é a frequência, em Hz. O período é o tempo de uma oscilação: T = 1 / f.", "Você multiplicou 4 × 2. Divida: 4 oscilações em 2 s dão 2 por segundo.", "4 é o número de oscilações, não o tempo de cada uma."],
        e: "Isso: f = 4 / 2 = 2 Hz e T = 1 / 2 = 0,5 s." }
    ],
    resumo: ["Onda leva energia, não matéria.", "v = λ · f; T = 1 / f; frequência em hertz (Hz).",
      "Mecânica precisa de meio; eletromagnética anda no vácuo.", "Ao mudar de meio, f fica igual; mudam v e λ."]
  },
  {
    area: "vs", titulo: "Velocidade do som", minutos: 5,
    fonte: "https://www.todamateria.com.br/velocidade-do-som/",
    telas: [
      { tipo: "ideia", texto: "O som é uma onda mecânica: [[não se propaga no vácuo]]. É mais rápido nos sólidos, depois nos líquidos e mais lento nos gases. No ar, cerca de [[340 m/s]] (343 m/s a 20 °C); na água, cerca de 1450 m/s. No ar, quanto mais quente, mais rápido." },
      { tipo: "exemplo", titulo: "Exemplo 1: o trovão", enunciado: "Você vê um raio e ouve o trovão 3 s depois. A que distância caiu o raio?",
        passos: ["A luz chega quase na hora; o som demora.", "d = v · t = 340 × 3 = [[1020 m]].", "Resposta: cerca de 1 km."] },
      { tipo: "ideia", texto: "Ouvimos sons de cerca de 20 Hz a 20 000 Hz. Abaixo disso é [[infrassom]]; acima, [[ultrassom]]. A equação v = λ · f também vale para o som." },
      { tipo: "exemplo", titulo: "Exemplo 2: comprimento de onda do som", enunciado: "Um som de 680 Hz anda no ar a 340 m/s. Qual é o comprimento de onda?",
        passos: ["λ = v / f = [[340 / 680]].", "λ = 0,5 m.", "Resposta: 0,5 m (50 cm)."] },
      { tipo: "atencao", erro: "Achar que, no espaço, daria para ouvir uma explosão como nos filmes.",
        certo: "No espaço há quase vácuo: sem meio, o som [[não chega]]. A luz chega, porque é onda eletromagnética." },
      { tipo: "guiado", q: "Um som de 1000 Hz passa do ar (340 m/s) para a água (1450 m/s). Qual é a frequência dele na água?",
        o: ["1000 Hz", "cerca de 4265 Hz", "cerca de 234 Hz", "1450 Hz"], a: 0, dica: "Quem decide a frequência é a fonte, não o meio.",
        x: ["", "Você aumentou a frequência junto com a velocidade. Na água quem aumenta é o comprimento de onda.", "A frequência não diminui na água: ela não muda.", "1450 é a velocidade na água, em m/s, não uma frequência."],
        e: "Isso: a frequência continua 1000 Hz; mudam a velocidade e o comprimento de onda." }
    ],
    resumo: ["Som não anda no vácuo; sólido > líquido > gás.", "No ar ≈ 340 m/s; na água ≈ 1450 m/s.",
      "Audível: 20 Hz a 20 000 Hz; abaixo infrassom, acima ultrassom.", "d = v · t; v = λ · f."]
  },
  {
    area: "qs", titulo: "Qualidades do som", minutos: 4,
    fonte: "https://www.todamateria.com.br/ondas-sonoras/",
    telas: [
      { tipo: "ideia", texto: "Três qualidades descrevem um som. A [[altura]] depende da frequência: grave (baixa) ou agudo (alta). A [[intensidade]] depende da amplitude: forte ou fraco, o \"volume\". O [[timbre]] separa duas fontes na mesma nota e volume." },
      { tipo: "exemplo", titulo: "Exemplo 1: qual é mais agudo?", enunciado: "Um som tem 200 Hz e outro tem 800 Hz. Qual é mais agudo?",
        passos: ["A altura depende só da [[frequência]].", "Frequência maior = som mais agudo.", "Resposta: o de 800 Hz."] },
      { tipo: "ideia", texto: "O som de um instrumento é uma soma de ondas, os [[harmônicos]]. Essa mistura é que dá o timbre: por isso o violão e a flauta soam diferentes na mesma nota. A voz masculina costuma ter frequência menor, por isso é mais grave." },
      { tipo: "exemplo", titulo: "Exemplo 2: pelo comprimento de onda", enunciado: "No ar (340 m/s), um som tem λ = 1,7 m e outro λ = 0,17 m. Qual é mais agudo?",
        passos: ["f = v / λ: 340 / 1,7 = [[200 Hz]].", "340 / 0,17 = 2000 Hz.", "Resposta: o de λ = 0,17 m (comprimento menor, frequência maior)."] },
      { tipo: "atencao", erro: "Chamar de \"alto\" um som forte, como no dia a dia (\"aumenta o som\").",
        certo: "Na física, som [[alto]] é som [[agudo]] (frequência alta). Forte ou fraco é a intensidade." },
      { tipo: "guiado", q: "Um violão e um piano tocam a mesma nota, com o mesmo volume. O que faz você saber qual é qual?",
        o: ["O timbre", "A altura", "A intensidade", "A velocidade do som"], a: 0, dica: "Mesma nota = mesma altura; mesmo volume = mesma intensidade.",
        x: ["", "A mesma nota tem a mesma frequência, então a mesma altura.", "Mesmo volume é a mesma intensidade.", "No mesmo ar, os dois sons andam com a mesma velocidade."],
        e: "Isso: o timbre, que vem da mistura de harmônicos de cada instrumento." }
    ],
    resumo: ["Altura: frequência (grave baixa, agudo alta).", "Intensidade: amplitude (forte ou fraco).",
      "Timbre: mistura de harmônicos; separa os instrumentos.", "Na física, som alto = agudo."]
  },
  {
    area: "db", titulo: "Intensidade e decibéis", minutos: 5,
    fonte: "https://www.infoescola.com/fisica/ondas-sonoras/",
    telas: [
      { tipo: "ideia", texto: "A intensidade é a potência que chega por área: [[I = P / A]], em W/m². O ouvido aguenta uma faixa enorme, então usamos o [[decibel]]: [[β = 10 · log (I / I<sub>0</sub>)]], com I<sub>0</sub> = 10⁻¹² W/m², o [[limiar da audição]]." },
      { tipo: "exemplo", titulo: "Exemplo 1: nível sonoro", enunciado: "Um som tem intensidade de 10⁻⁶ W/m². Qual é o nível sonoro?",
        passos: ["I / I<sub>0</sub> = 10⁻⁶ / 10⁻¹² = [[10⁶]].", "log 10⁶ = 6, então β = 10 × 6.", "Resposta: 60 dB."] },
      { tipo: "ideia", texto: "Cada [[+10 dB]] deixa a intensidade [[10 vezes maior]]; +20 dB, 100 vezes. Longe da fonte, a mesma potência se espalha por uma área maior, e o som fica mais fraco." },
      { tipo: "exemplo", titulo: "Exemplo 2: de 50 dB para 80 dB", enunciado: "O barulho de uma rua sobe de 50 dB para 80 dB. A intensidade fica quantas vezes maior?",
        passos: ["Diferença: 80 − 50 = [[30 dB]].", "Cada 10 dB multiplica por 10: 10 × 10 × 10.", "Resposta: 1000 vezes maior."] },
      { tipo: "atencao", erro: "Achar que 80 dB é só o dobro da intensidade de 40 dB.",
        certo: "São +40 dB: 10 × 10 × 10 × 10 = [[10 000 vezes]] a intensidade. A escala do decibel não é de soma, é de vezes." },
      { tipo: "guiado", q: "O som numa sala passa de 60 dB para 70 dB. O que acontece com a intensidade?",
        o: ["Fica 10 vezes maior", "Fica 70/60 vezes maior", "Fica 2 vezes maior", "Aumenta 10 W/m²"], a: 0, dica: "Pense em quantos degraus de 10 dB a sala subiu.",
        x: ["", "O decibel não é proporcional à intensidade: cada 10 dB a mais multiplica por 10.", "2 vezes seria cerca de +3 dB. São +10 dB.", "dB não é W/m²: os +10 dB dizem quantas vezes, não quanto somar."],
        e: "Isso: +10 dB = intensidade 10 vezes maior." }
    ],
    resumo: ["I = P / A, em W/m².", "β = 10 · log (I / I₀), com I₀ = 10⁻¹² W/m².",
      "Cada +10 dB = intensidade 10 vezes maior."]
  },
  {
    area: "ec", titulo: "Eco, reverberação e reforço", minutos: 5,
    fonte: "https://www.todamateria.com.br/ondas-sonoras/",
    telas: [
      { tipo: "ideia", texto: "O ouvido só separa dois sons que chegam com mais de [[0,1 s]] de diferença. Se o som refletido volta depois disso, ouvimos o [[eco]]. Se volta quase junto, há [[reforço]] (som mais forte); um pouco antes de 0,1 s, a [[reverberação]] (som prolongado)." },
      { tipo: "exemplo", titulo: "Exemplo 1: grito na montanha", enunciado: "Você grita e ouve o eco 2 s depois (som a 340 m/s). A que distância está a montanha?",
        passos: ["Em 2 s o som vai e volta: 340 × 2 = [[680 m]].", "Só a ida é a metade: 680 / 2.", "Resposta: 340 m."] },
      { tipo: "ideia", texto: "Com 0,1 s de ida e volta, o som anda 340 × 0,1 = 34 m: o obstáculo precisa estar a mais de [[17 m]] para haver eco. O [[sonar]] dos navios usa a mesma ideia: [[d = v · t / 2]]." },
      { tipo: "exemplo", titulo: "Exemplo 2: sonar", enunciado: "O sonar de um navio manda um som para o fundo (água: 1500 m/s), e o eco volta em 0,4 s. Qual é a profundidade?",
        passos: ["d = v · t / 2 = [[1500 × 0,4 / 2]].", "1500 × 0,4 = 600, e 600 / 2 = 300.", "Resposta: 300 m."] },
      { tipo: "atencao", erro: "Esquecer de dividir por 2 na conta do eco.",
        certo: "O tempo do eco é de [[ida e volta]]. A distância até o obstáculo é só a metade do caminho do som." },
      { tipo: "guiado", q: "Uma pessoa está a 10 m de um muro e bate palmas (som a 340 m/s). Ela ouve eco?",
        o: ["Não: o som volta em cerca de 0,06 s, menos que 0,1 s", "Sim: o som volta em cerca de 0,06 s", "Sim: qualquer muro faz eco", "Não: o som não reflete em muros"], a: 0, dica: "Calcule o tempo de ida e volta (20 m) e compare com 0,1 s.",
        x: ["", "Em 0,06 s o ouvido não separa os dois sons: ouve reforço ou reverberação.", "Só há eco com o obstáculo a mais de cerca de 17 m.", "O som reflete no muro, sim; só volta rápido demais para ser eco."],
        e: "Isso: t = 20 / 340 ≈ 0,06 s, menos que 0,1 s. Não há eco." }
    ],
    resumo: ["Eco: o reflexo chega 0,1 s ou mais depois.", "Menos que isso: reforço ou reverberação.",
      "Para eco no ar, obstáculo a mais de cerca de 17 m.", "Eco e sonar: d = v · t / 2."]
  },
  {
    area: "fn", titulo: "Fenômenos ondulatórios", minutos: 5,
    fonte: "https://www.todamateria.com.br/interferencia-de-ondas/",
    telas: [
      { tipo: "ideia", texto: "Na [[reflexão]], a onda bate e volta. Na [[refração]], ela muda de meio: mudam a velocidade e o comprimento de onda, mas a frequência fica igual. Na [[difração]], a onda contorna obstáculos e passa por frestas: por isso ouvimos quem está atrás de um muro." },
      { tipo: "exemplo", titulo: "Exemplo 1: refração", enunciado: "Uma onda de λ = 2 m anda a 340 m/s e passa para um meio onde anda a 1360 m/s. Qual é o novo comprimento de onda?",
        passos: ["A frequência fica igual: f = 340 / 2 = [[170 Hz]].", "No novo meio: λ = 1360 / 170 = 8 m.", "Resposta: 8 m (a velocidade quadruplicou, λ também)."] },
      { tipo: "ideia", texto: "Quando duas ondas passam pelo mesmo ponto, os deslocamentos se somam: é a [[superposição]]. Mesmo sinal, elas se reforçam ([[interferência construtiva]]); sinais opostos, se compensam ([[interferência destrutiva]]). Depois do encontro, cada uma segue como era." },
      { tipo: "exemplo", titulo: "Exemplo 2: dois pulsos", enunciado: "Numa mola, um pulso de +4 cm encontra outro de −2 cm. Qual é o deslocamento no encontro?",
        passos: ["Soma com os sinais: [[+4 + (−2)]].", "+4 − 2 = +2.", "Resposta: +2 cm (destrutiva parcial)."] },
      { tipo: "atencao", erro: "Achar que dois pulsos se chocam e voltam, como bolas, ou que se destroem no encontro.",
        certo: "Pulsos ocupam o mesmo trecho ao mesmo tempo e se somam. Depois, cada um [[segue igual]]: mesma forma, altura e velocidade." },
      { tipo: "guiado", q: "Por que você ouve uma pessoa que fala atrás de um muro, mesmo sem vê-la?",
        o: ["Difração: o som contorna o muro", "Refração: o som muda de meio", "Interferência destrutiva", "Efeito Doppler"], a: 0, dica: "Qual fenômeno faz a onda dobrar a quina de um obstáculo?",
        x: ["", "O som continua no ar: não muda de meio.", "Interferência destrutiva diminuiria o som, não faria ele chegar até você.", "O efeito Doppler muda a frequência com o movimento; aqui ninguém se move."],
        e: "Isso: o som contorna o muro por difração." }
    ],
    resumo: ["Reflexão: volta. Refração: muda de meio (f igual).", "Difração: contorna obstáculos e frestas.",
      "Superposição: deslocamentos se somam com sinal.", "Construtiva reforça; destrutiva compensa."]
  },
  {
    area: "dp", titulo: "Efeito Doppler e onda de choque", minutos: 6,
    fonte: "https://www.todamateria.com.br/efeito-doppler/",
    telas: [
      { tipo: "ideia", texto: "No [[efeito Doppler]], a frequência percebida muda quando fonte e observador se movem um em relação ao outro. Aproximando, o som fica [[mais agudo]]; afastando, [[mais grave]]. Conta: f' = f · (v ± v<sub>o</sub>) / (v ∓ v<sub>f</sub>); aproximando, + em cima e − embaixo." },
      { tipo: "exemplo", titulo: "Exemplo 1: observador se afastando", enunciado: "Uma fonte parada emite 680 Hz. Um observador se afasta dela a 60 m/s (som a 340 m/s). Que frequência ele ouve?",
        passos: ["Afastando: − em cima. f' = 680 × (340 − 60) / 340.", "f' = 680 × 280 / 340 = [[2 × 280]].", "Resposta: 560 Hz (mais grave)."] },
      { tipo: "exemplo", titulo: "Exemplo 2: ambulância chegando", enunciado: "Uma ambulância a 40 m/s vem na sua direção com sirene de 600 Hz. Você está parado (som a 340 m/s). Que frequência ouve?",
        passos: ["Fonte se aproximando: − embaixo. f' = 600 × 340 / (340 − 40).", "f' = 600 × 340 / 300 = [[2 × 340]].", "Resposta: 680 Hz (mais agudo)."] },
      { tipo: "ideia", texto: "Se a fonte anda [[mais rápido que o som]], as ondas se acumulam à frente dela e formam uma [[onda de choque]]. É o estrondo do avião supersônico que passa a barreira do som." },
      { tipo: "atencao", erro: "Achar que a sirene fica mais aguda porque o motorista muda o som dela.",
        certo: "A frequência [[emitida não muda]]. Só a percebida muda, por causa do movimento entre a fonte e quem ouve." },
      { tipo: "guiado", q: "Um carro buzina em 500 Hz e se afasta de você, parado, a 20 m/s (som a 340 m/s). Que frequência você ouve?",
        o: ["cerca de 472 Hz", "cerca de 531 Hz", "500 Hz", "cerca de 529 Hz"], a: 0, dica: "Fonte se afastando: + embaixo. f' = f · v / (v + v_f).",
        x: ["", "Você usou 340 − 20: esse é o sinal de quando a fonte se aproxima.", "Com movimento, a frequência ouvida muda.", "Você pôs o 360 em cima. Fonte se afastando: 500 × 340 / 360."],
        e: "Isso: f' = 500 × 340 / 360 ≈ 472 Hz, mais grave." }
    ],
    resumo: ["Aproximando: mais agudo; afastando: mais grave.", "f' = f · (v ± vₒ) / (v ∓ v_f); a emitida não muda.",
      "Fonte mais rápida que o som: onda de choque (estrondo)."]
  },
  {
    area: "oe", titulo: "Ondas estacionárias", minutos: 5,
    fonte: "https://www.todamateria.com.br/ondas-estacionarias/",
    telas: [
      { tipo: "ideia", texto: "Duas ondas iguais em sentidos opostos formam uma [[onda estacionária]]. Nela há pontos que nunca se movem, os [[nós]], e pontos que vibram ao máximo, os [[ventres]]. Entre dois nós vizinhos a distância é [[λ / 2]]; de um nó ao ventre vizinho, λ / 4." },
      { tipo: "exemplo", titulo: "Exemplo 1: medir λ", enunciado: "Numa corda, os nós aparecem a cada 30 cm. Qual é o comprimento de onda?",
        passos: ["Nós vizinhos ficam a λ / 2.", "λ / 2 = 30 cm, então λ = [[60 cm]].", "Resposta: 60 cm."] },
      { tipo: "ideia", texto: "Cada corda ou tubo tem frequências naturais, os harmônicos. Se uma força externa empurra exatamente numa delas, a vibração cresce muito: é a [[ressonância]], como empurrar o balanço no ritmo certo." },
      { tipo: "exemplo", titulo: "Exemplo 2: velocidade da onda", enunciado: "Numa onda estacionária de 680 Hz, os nós vizinhos estão a 0,25 m. Qual é a velocidade da onda?",
        passos: ["λ = 2 × 0,25 = [[0,5 m]].", "v = λ · f = 0,5 × 680 = 340 m/s.", "Resposta: 340 m/s."] },
      { tipo: "atencao", erro: "Achar que a distância entre dois nós vizinhos é um comprimento de onda inteiro.",
        certo: "Entre dois nós vizinhos cabe [[meio comprimento de onda]] (λ / 2). Um λ inteiro vai de um nó até o segundo nó adiante." },
      { tipo: "guiado", q: "Numa onda estacionária, a distância entre um nó e o ventre vizinho é 10 cm. Qual é o comprimento de onda?",
        o: ["40 cm", "20 cm", "10 cm", "80 cm"], a: 0, dica: "De um nó ao ventre vizinho é λ / 4.",
        x: ["", "20 cm é a distância entre dois nós (λ / 2).", "10 cm é só λ / 4.", "Você multiplicou por 8. De nó a ventre é λ / 4: multiplique por 4."],
        e: "Isso: λ / 4 = 10 cm, então λ = 40 cm." }
    ],
    resumo: ["Estacionária: duas ondas iguais em sentidos opostos.", "Nós parados; ventres vibram ao máximo.",
      "Nó a nó: λ / 2; nó a ventre: λ / 4.", "Ressonância: empurrar na frequência natural."]
  },
  {
    area: "cv", titulo: "Cordas vibrantes", minutos: 5,
    fonte: "https://www.todamateria.com.br/ondas-estacionarias/",
    telas: [
      { tipo: "ideia", texto: "Numa corda presa nas duas pontas, as pontas são nós. Só cabem certos modos: [[λ<sub>n</sub> = 2L / n]] e [[f<sub>n</sub> = n · v / (2L)]], com n = número de ventres. O 1º é o [[harmônico fundamental]]; os outros são múltiplos dele: f<sub>n</sub> = n · f<sub>1</sub>." },
      { tipo: "exemplo", titulo: "Exemplo 1: corda do violão", enunciado: "A 5ª corda de um violão vibra 0,65 m e soa em 110 Hz (fundamental). Qual é a velocidade da onda nela?",
        passos: ["Fundamental: f<sub>1</sub> = v / (2L), então v = 2L · f<sub>1</sub>.", "v = 2 × 0,65 × 110 = [[143 m/s]].", "Resposta: 143 m/s."] },
      { tipo: "ideia", texto: "Encostando de leve o dedo no [[meio da corda]], ali vira um nó: a corda vibra com 2 ventres, o 2º harmônico, e a frequência dobra (110 Hz vira 220 Hz). Corda mais esticada tem onda mais rápida e soa mais aguda." },
      { tipo: "exemplo", titulo: "Exemplo 2: harmônicos", enunciado: "Uma corda de 0,5 m tem ondas a 200 m/s. Quais são a frequência fundamental e a do 3º harmônico?",
        passos: ["f<sub>1</sub> = v / (2L) = 200 / (2 × 0,5) = [[200 Hz]].", "f<sub>3</sub> = 3 × f<sub>1</sub> = 600 Hz.", "Resposta: 200 Hz e 600 Hz."] },
      { tipo: "atencao", erro: "Achar que encostar o dedo no meio da corda (sem apertar) encurta a corda.",
        certo: "A corda segue do mesmo tamanho e a velocidade é a mesma. O dedo só força um [[nó no meio]]: a corda vibra no 2º harmônico." },
      { tipo: "guiado", q: "Uma corda de 1 m, presa nas pontas, vibra com 3 ventres. Qual é o comprimento de onda?",
        o: ["cerca de 0,67 m", "1,5 m", "2 m", "6 m"], a: 0, dica: "Use λₙ = 2L / n, com n = número de ventres.",
        x: ["", "Você fez 3L / 2. A fórmula é 2L / n.", "2 m é o comprimento de onda do fundamental (1 ventre).", "Você multiplicou 2 × 3. Divida: 2L / n = 2 / 3."],
        e: "Isso: λ = 2 × 1 / 3 ≈ 0,67 m." }
    ],
    resumo: ["Corda presa: pontas são nós.", "λₙ = 2L / n e fₙ = n · v / (2L); n = nº de ventres.",
      "Harmônicos: fₙ = n · f₁.", "Dedo de leve no meio: 2º harmônico, frequência dobra."]
  },
  {
    area: "ts", titulo: "Tubos sonoros", minutos: 5,
    fonte: "https://www.todamateria.com.br/ondas-estacionarias/",
    telas: [
      { tipo: "ideia", texto: "Na flauta e no clarinete, o ar vibra num tubo. Ponta aberta é ventre; ponta fechada é nó. [[Tubo aberto]]: f<sub>n</sub> = n · v / (2L), todos os harmônicos. [[Tubo fechado]]: f<sub>n</sub> = n · v / (4L), [[só os ímpares]] (1, 3, 5...)." },
      { tipo: "exemplo", titulo: "Exemplo 1: tubo aberto", enunciado: "Um tubo aberto nas duas pontas tem 0,5 m (som a 340 m/s). Qual é a frequência fundamental? E o próximo harmônico?",
        passos: ["f<sub>1</sub> = v / (2L) = 340 / (2 × 0,5) = [[340 Hz]].", "Próximo: f<sub>2</sub> = 2 × 340 = 680 Hz.", "Resposta: 340 Hz e 680 Hz."] },
      { tipo: "exemplo", titulo: "Exemplo 2: tubo fechado", enunciado: "Agora o mesmo tubo de 0,5 m tem uma ponta fechada. Qual é a fundamental? E o próximo harmônico?",
        passos: ["f<sub>1</sub> = v / (4L) = 340 / (4 × 0,5) = [[170 Hz]].", "Só ímpares: o próximo é f<sub>3</sub> = 3 × 170 = 510 Hz.", "Resposta: 170 Hz e 510 Hz."] },
      { tipo: "ideia", texto: "A fundamental do tubo fechado é [[metade]] da do aberto de mesmo tamanho. E quanto [[mais comprido]] o tubo, mais grave o som: por isso os tubos grandes do órgão soam graves." },
      { tipo: "atencao", erro: "Achar que o tubo fechado tem o 2º harmônico (o dobro da fundamental).",
        certo: "No tubo fechado só existem os harmônicos [[ímpares]]: f<sub>1</sub>, 3f<sub>1</sub>, 5f<sub>1</sub>... O dobro não aparece." },
      { tipo: "guiado", q: "Um tubo fechado numa ponta tem 0,85 m (som a 340 m/s). Qual é a frequência fundamental?",
        o: ["100 Hz", "200 Hz", "300 Hz", "400 Hz"], a: 0, dica: "Tubo fechado: f₁ = v / (4L).",
        x: ["", "200 Hz seria o tubo aberto (v / 2L).", "300 Hz é o 3º harmônico, não o fundamental.", "400 Hz é 4 vezes a fundamental, e o tubo fechado não tem harmônicos pares. Faça 340 / 3,4."],
        e: "Isso: f₁ = 340 / (4 × 0,85) = 340 / 3,4 = 100 Hz." }
    ],
    resumo: ["Ponta aberta: ventre; ponta fechada: nó.", "Aberto: fₙ = n · v / (2L), todos os harmônicos.",
      "Fechado: fₙ = n · v / (4L), só ímpares.", "Tubo mais comprido, som mais grave."]
  }
];
