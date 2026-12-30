/* Lições em telas de Eletrostática (desenhadas por app-licao.js). Escritas pelo Claude em 30/12/2026,
   física conferida na fonte de cada lição; o dono revisa no Gemini. [[ ]] = destaque.
   Formato: ver licao-edin.js. O tema "Cientistas e história" (ce) não tem lição. */
window.LICOES = window.LICOES || {};
window.LICOES.eletro = [
  {
    area: "el", titulo: "Eletrização", minutos: 6,
    fonte: "https://www.todamateria.com.br/processos-de-eletrizacao/",
    telas: [
      { tipo: "ideia", texto: "Um corpo é [[neutro]] quando tem o mesmo número de prótons e de elétrons. Os prótons ficam presos no núcleo; quem passa de um corpo para outro são os [[elétrons]]. Ganhou elétrons: fica negativo. Perdeu elétrons: fica positivo." },
      { tipo: "ideia", texto: "A carga de um corpo é sempre um número inteiro de cargas elementares: [[Q = n · e]], com e = 1,6 × 10⁻¹⁹ C. O n é quantos elétrons o corpo ganhou ou perdeu." },
      { tipo: "exemplo", titulo: "Exemplo 1: contar os elétrons", enunciado: "Um corpo neutro perde 5 × 10¹⁹ elétrons. Qual é a carga dele?",
        passos: ["Dados: n = [[5 × 10¹⁹]] e e = [[1,6 × 10⁻¹⁹ C]].", "Q = n · e = 5 × 10¹⁹ × 1,6 × 10⁻¹⁹ = 8 C.", "Perdeu elétrons, então a carga é positiva.", "Resposta: Q = +8 C."] },
      { tipo: "ideia", texto: "Há três jeitos de eletrizar. [[Atrito]]: os dois corpos ficam com cargas iguais em valor e de sinais contrários. [[Contato]]: o neutro fica com carga de mesmo sinal da do outro. [[Indução]]: sem tocar; ligando o induzido à terra, ele fica com sinal contrário ao do indutor." },
      { tipo: "exemplo", titulo: "Exemplo 2: contato entre esferas iguais", enunciado: "Duas esferas metálicas iguais, uma com +6 µC e outra com −2 µC, se tocam e depois se separam. Com quanta carga fica cada uma?",
        passos: ["A carga total se conserva: +6 + (−2) = [[+4 µC]].", "Esferas iguais dividem a carga total ao meio: 4 / 2.", "Resposta: cada esfera fica com +2 µC."] },
      { tipo: "atencao", erro: "Achar que um corpo ficou positivo porque ganhou prótons.",
        certo: "Os prótons não saem do núcleo. Um corpo positivo é um corpo que [[perdeu elétrons]]; um corpo negativo [[ganhou elétrons]]." },
      { tipo: "guiado", q: "Uma esfera metálica com +8 µC toca outra igual, que estava neutra. Depois de separadas, qual é a carga de cada uma?",
        o: ["+8 µC", "+4 µC", "+16 µC", "zero"], a: 1, dica: "Some as cargas e divida igualmente entre as duas esferas.",
        x: ["Você deixou toda a carga na primeira esfera. Esferas iguais dividem a carga total.", "", "Você somou sem dividir. A carga total é 8 µC e ela se reparte entre as duas.", "Daria zero se as cargas fossem opostas e iguais. Aqui a segunda estava neutra."],
        e: "Isso: (8 + 0) / 2 = +4 µC em cada esfera." }
    ],
    resumo: ["Só os elétrons passam de um corpo para outro: ganhou, fica negativo; perdeu, fica positivo.", "Q = n · e, com e = 1,6 × 10⁻¹⁹ C.",
      "Atrito: sinais contrários. Contato: mesmo sinal. Indução: sem tocar.", "A carga total se conserva; esferas iguais em contato dividem a carga ao meio."]
  },
  {
    area: "co", titulo: "Lei de Coulomb", minutos: 6,
    fonte: "https://www.todamateria.com.br/lei-de-coulomb/",
    telas: [
      { tipo: "ideia", texto: "Cargas de [[mesmo sinal se repelem]] e cargas de [[sinais contrários se atraem]]. Coulomb mediu essa força: ela é proporcional ao produto das cargas e inversamente proporcional ao quadrado da distância." },
      { tipo: "ideia", texto: "Em fórmula: [[F = k · |Q₁| · |Q₂| / d²]]. No vácuo, k = 9 × 10⁹ N·m²/C². As cargas vão em coulomb (C), a distância em metro (m) e a força sai em newton (N)." },
      { tipo: "exemplo", titulo: "Exemplo 1: calcular a força", enunciado: "Duas cargas de 2 µC e 3 µC estão a 0,3 m uma da outra, no vácuo. Qual é a força entre elas?",
        passos: ["Passe para coulomb: 2 µC = [[2 × 10⁻⁶ C]] e 3 µC = [[3 × 10⁻⁶ C]]. E d² = 0,3² = 0,09.", "F = 9 × 10⁹ × 2 × 10⁻⁶ × 3 × 10⁻⁶ / 0,09 = 0,054 / 0,09.", "Resposta: F = 0,6 N, de repulsão (as duas são positivas)."] },
      { tipo: "ideia", texto: "Como a distância está ao quadrado: [[dobrar a distância]] deixa a força 4 vezes menor; triplicar, 9 vezes menor. Já dobrar uma das cargas só dobra a força." },
      { tipo: "exemplo", titulo: "Exemplo 2: mudar a distância", enunciado: "Duas cargas se atraem com 36 N. Se a distância entre elas triplicar, qual será a nova força?",
        passos: ["A distância fica 3 vezes maior, então d² fica [[3² = 9]] vezes maior.", "A força fica 9 vezes menor: 36 / 9.", "Resposta: F = 4 N (continua de atração)."] },
      { tipo: "atencao", erro: "Achar que a carga maior empurra a menor com mais força do que a menor empurra a maior.",
        certo: "As duas forças formam um par de ação e reação: têm a [[mesma intensidade]] e sentidos opostos, mesmo que uma carga seja bem maior que a outra." },
      { tipo: "guiado", q: "Duas cargas se repelem com 20 N. Se a distância entre elas cair pela metade, qual será a nova força?",
        o: ["10 N", "40 N", "80 N", "5 N"], a: 2, dica: "A força depende de 1/d². Metade da distância faz d² ficar quantas vezes menor?",
        x: ["Distância menor aumenta a força, não diminui.", "Você usou proporção simples. Como a distância está ao quadrado, metade da distância multiplica a força por 4.", "", "Você dividiu por 4. Com as cargas mais perto, a força aumenta 4 vezes."],
        e: "Isso: d pela metade deixa d² 4 vezes menor, então F = 4 × 20 = 80 N." }
    ],
    resumo: ["Sinais iguais se repelem; sinais contrários se atraem.", "F = k · |Q₁| · |Q₂| / d², com k = 9 × 10⁹ N·m²/C² no vácuo.",
      "Dobrar a distância deixa a força 4 vezes menor.", "As forças nas duas cargas têm a mesma intensidade (ação e reação)."]
  },
  {
    area: "ca", titulo: "Campo elétrico", minutos: 6,
    fonte: "https://www.todamateria.com.br/campo-eletrico/",
    telas: [
      { tipo: "ideia", texto: "Toda carga cria ao seu redor um [[campo elétrico]]: uma região onde qualquer outra carga sente força. Para medir o campo num ponto, colocamos ali uma carga de prova q: [[E = F / |q|]]. A unidade é newton por coulomb (N/C)." },
      { tipo: "exemplo", titulo: "Exemplo 1: medir o campo", enunciado: "Uma carga de prova de 2 × 10⁻⁶ C, colocada num ponto, sente uma força de 0,01 N. Qual é o campo elétrico nesse ponto?",
        passos: ["Dados: F = [[0,01 N]] e q = [[2 × 10⁻⁶ C]].", "E = F / q = 0,01 / (2 × 10⁻⁶).", "Resposta: E = 5000 N/C (5 × 10³ N/C)."] },
      { tipo: "ideia", texto: "O campo de uma carga puntiforme Q vale [[E = k · |Q| / d²]]. Ele é um vetor: aponta [[para fora]] da carga positiva (afastamento) e [[para dentro]] da negativa (aproximação). As linhas de força desenham esse caminho." },
      { tipo: "exemplo", titulo: "Exemplo 2: campo de uma carga", enunciado: "Qual é o campo elétrico criado por uma carga de 4 µC num ponto a 0,2 m dela, no vácuo?",
        passos: ["Dados: Q = [[4 × 10⁻⁶ C]], d = 0,2 m, então d² = [[0,04]].", "E = 9 × 10⁹ × 4 × 10⁻⁶ / 0,04 = 36 000 / 0,04.", "Resposta: E = 9 × 10⁵ N/C, apontando para fora da carga (ela é positiva)."] },
      { tipo: "ideia", texto: "Entre duas placas planas carregadas com sinais contrários, o campo tem a mesma intensidade, direção e sentido em todos os pontos: é o [[campo elétrico uniforme]]. As linhas de força ficam retas, paralelas e igualmente espaçadas." },
      { tipo: "atencao", erro: "Achar que o campo só existe quando há uma carga de prova no ponto.",
        certo: "O campo é criado pela carga Q e existe ao redor dela mesmo sem nada ali. A carga de prova só serve para [[medir]] o campo. Numa carga de prova negativa, a força aponta [[contra]] o campo." },
      { tipo: "guiado", q: "Uma carga de prova de 3 µC sente uma força de 0,06 N num ponto. Qual é o campo elétrico ali?",
        o: ["2 × 10⁴ N/C", "1,8 × 10⁻⁷ N/C", "0,02 N/C", "5 × 10⁻⁵ N/C"], a: 0, dica: "Use E = F / q e passe 3 µC para coulomb (3 × 10⁻⁶ C).",
        x: ["", "Você multiplicou F × q. O campo é a força dividida pela carga.", "Você esqueceu o micro: 3 µC é 3 × 10⁻⁶ C, e não 3 C.", "Você dividiu a carga pela força. A ordem certa é E = F / q."],
        e: "Isso: E = 0,06 / (3 × 10⁻⁶) = 2 × 10⁴ N/C." }
    ],
    resumo: ["Campo elétrico é a região ao redor de uma carga onde outra carga sente força.", "E = F / |q| (N/C); de uma carga puntiforme, E = k · |Q| / d².",
      "Aponta para fora da carga positiva e para dentro da negativa.", "Entre placas planas carregadas, o campo é uniforme."]
  },
  {
    area: "po", titulo: "Potencial elétrico", minutos: 6,
    fonte: "https://www.todamateria.com.br/potencial-eletrico/",
    telas: [
      { tipo: "ideia", texto: "O potencial elétrico de um ponto diz quanto trabalho a força elétrica faz [[por unidade de carga]]. É medido em [[volt (V)]]. Diferente do campo, é uma grandeza [[escalar]]: tem valor e sinal, mas não tem direção." },
      { tipo: "ideia", texto: "O potencial criado por uma carga puntiforme é [[V = k · Q / d]]. Aqui a carga entra [[com o sinal]]: carga positiva dá potencial positivo; negativa, potencial negativo. Com várias cargas, some os potenciais de cada uma, com sinal." },
      { tipo: "exemplo", titulo: "Exemplo 1: potencial de uma carga", enunciado: "Qual é o potencial elétrico num ponto a 0,6 m de uma carga de 2 µC, no vácuo?",
        passos: ["Dados: Q = [[2 × 10⁻⁶ C]] e d = [[0,6 m]].", "V = 9 × 10⁹ × 2 × 10⁻⁶ / 0,6 = 18 000 / 0,6.", "Resposta: V = 30 000 V (3 × 10⁴ V)."] },
      { tipo: "ideia", texto: "A diferença de potencial entre dois pontos é a [[ddp]], U = V_A − V_B. O trabalho da força elétrica para levar a carga q de A até B é [[τ = q · (V_A − V_B)]], e não depende do caminho." },
      { tipo: "exemplo", titulo: "Exemplo 2: trabalho entre dois pontos", enunciado: "Uma carga de 2 µC vai do ponto A (500 V) ao ponto B (200 V). Qual é o trabalho da força elétrica?",
        passos: ["A ddp é V_A − V_B = 500 − 200 = [[300 V]].", "τ = q · (V_A − V_B) = 2 × 10⁻⁶ × 300.", "Resposta: τ = 6 × 10⁻⁴ J."] },
      { tipo: "atencao", erro: "Somar potenciais como se fossem vetores ou esquecer o sinal da carga.",
        certo: "Potencial é escalar: some os números [[com sinal]]. Uma carga +Q e uma −Q à mesma distância de um ponto dão potencial [[zero]] ali, mas o campo nesse ponto não é zero." },
      { tipo: "guiado", q: "Uma carga de 4 µC vai do ponto A (100 V) ao ponto B (50 V). Qual é o trabalho da força elétrica?",
        o: ["6 × 10⁻⁴ J", "2 × 10⁻⁴ J", "200 J", "4 × 10⁻⁴ J"], a: 1, dica: "Calcule a ddp V_A − V_B e multiplique pela carga em coulomb.",
        x: ["Você somou os potenciais. Use a diferença: 100 − 50 = 50 V.", "", "Você esqueceu o micro: 4 µC é 4 × 10⁻⁶ C.", "Você usou só o potencial de A. O trabalho usa a diferença V_A − V_B."],
        e: "Isso: τ = 4 × 10⁻⁶ × (100 − 50) = 2 × 10⁻⁴ J." }
    ],
    resumo: ["Potencial elétrico é trabalho por unidade de carga; unidade: volt (V).", "É escalar: V = k · Q / d, com o sinal da carga; vários potenciais se somam.",
      "ddp: U = V_A − V_B; trabalho: τ = q · (V_A − V_B), sem depender do caminho."]
  },
  {
    area: "eq", titulo: "Condutores em equilíbrio", minutos: 5,
    fonte: "https://www.todamateria.com.br/gaiola-de-faraday/",
    telas: [
      { tipo: "ideia", texto: "Um condutor está em [[equilíbrio eletrostático]] quando suas cargas já pararam de se mexer. As cargas em excesso se repelem e se afastam o máximo possível: elas vão para a [[superfície externa]] do condutor." },
      { tipo: "ideia", texto: "No interior de um condutor em equilíbrio, o [[campo elétrico é nulo]]: os campos das cargas se cancelam. Por isso o [[potencial é o mesmo]] em todos os pontos dele. Numa esfera de raio R, vale V = k · Q / R, da superfície até o centro." },
      { tipo: "exemplo", titulo: "Exemplo 1: esfera carregada", enunciado: "Uma esfera condutora de raio 0,3 m tem carga de 3 µC, no vácuo. Quanto valem o potencial e o campo no centro dela?",
        passos: ["Potencial: V = k · Q / R = 9 × 10⁹ × 3 × 10⁻⁶ / 0,3 = 27 000 / 0,3 = [[90 000 V]].", "No centro o potencial é igual ao da superfície, e o campo é nulo.", "Resposta: V = 9 × 10⁴ V e E = 0 no centro."] },
      { tipo: "ideia", texto: "A [[gaiola de Faraday]] usa essa ideia: uma superfície condutora isola o espaço de dentro. Quando um campo de fora age sobre ela, as cargas se rearrumam e criam um campo oposto, que cancela o de fora. Assim ela protege aparelhos eletrônicos." },
      { tipo: "exemplo", titulo: "Exemplo 2: um ponto lá dentro", enunciado: "A superfície de uma esfera condutora carregada está a 9 × 10⁴ V. Quanto valem o potencial e o campo num ponto no meio do caminho até o centro?",
        passos: ["O ponto fica [[dentro]] do condutor em equilíbrio.", "Lá dentro o campo é nulo, então o potencial não muda: é igual ao da superfície.", "Resposta: V = 9 × 10⁴ V e E = 0."] },
      { tipo: "atencao", erro: "Achar que, dentro da esfera carregada, o potencial é zero porque o campo é zero.",
        certo: "Campo zero quer dizer que o potencial [[não muda]] lá dentro. Ele vale o mesmo que na superfície, V = k · Q / R, e não zero." },
      { tipo: "guiado", q: "Num condutor carregado em equilíbrio eletrostático, como é o campo elétrico no interior?",
        o: ["Máximo, porque ele está cercado de cargas", "Nulo", "Igual ao da superfície", "Aponta para fora"], a: 1, dica: "Lembre-se do que a gaiola de Faraday faz com o espaço de dentro.",
        x: ["As cargas da superfície puxam em todas as direções, e os campos se cancelam lá dentro.", "", "Na superfície o campo não é nulo, mas no interior do condutor em equilíbrio é.", "Não há campo no interior para apontar para lugar nenhum."],
        e: "Isso: no interior de um condutor em equilíbrio o campo é nulo e o potencial é o mesmo em todos os pontos." }
    ],
    resumo: ["Em equilíbrio, as cargas em excesso ficam na superfície externa do condutor.", "Dentro do condutor o campo é nulo e o potencial é igual em todos os pontos.",
      "Esfera condutora: V = k · Q / R, da superfície até o centro.", "A gaiola de Faraday protege o que está dentro de campos externos."]
  },
  {
    area: "di", titulo: "Distribuição de cargas", minutos: 5,
    fonte: "https://www.todamateria.com.br/eletrostatica/",
    telas: [
      { tipo: "ideia", texto: "A [[densidade superficial de carga]] diz quanta carga há em cada metro quadrado da superfície: [[σ = Q / A]], em C/m². Numa esfera condutora isolada, a carga se espalha por igual e a área é A = 4πR²." },
      { tipo: "exemplo", titulo: "Exemplo 1: calcular a densidade", enunciado: "Uma placa condutora tem carga de 6 µC espalhada por igual numa área de 2 m². Qual é a densidade superficial de carga?",
        passos: ["Dados: Q = [[6 × 10⁻⁶ C]] e A = [[2 m²]].", "σ = Q / A = 6 × 10⁻⁶ / 2.", "Resposta: σ = 3 × 10⁻⁶ C/m² (3 µC/m²)."] },
      { tipo: "exemplo", titulo: "Exemplo 2: esfera pequena × esfera grande", enunciado: "Duas esferas condutoras isoladas têm a mesma carga. Uma tem raio 0,1 m e a outra, 0,2 m. Em qual a densidade de carga é maior, e quantas vezes?",
        passos: ["A área é 4πR²: dobrar o raio deixa a área [[4 vezes maior]].", "Com a mesma carga numa área 4 vezes menor, σ fica 4 vezes maior.", "Resposta: na esfera de 0,1 m, com densidade 4 vezes maior."] },
      { tipo: "ideia", texto: "Num condutor de forma irregular, a carga se acumula mais onde a superfície é [[mais curva]]: nas pontas. Ali a densidade e o campo são maiores, e o ar em volta pode ficar ionizado e conduzir. É o [[poder das pontas]]." },
      { tipo: "ideia", texto: "O [[para-raios]] é uma haste de metal pontiaguda, no alto do prédio, ligada ao solo por cabos de cobre ou alumínio. Quando cai um raio, ele desce pelos cabos até o solo sem atravessar a construção." },
      { tipo: "atencao", erro: "Achar que o para-raios puxa os raios de longe.",
        certo: "Ele não atrai o raio: oferece um [[caminho fácil até o solo]], por cabos de baixa resistência. O raio passa por ali em vez de atravessar a casa. Ele protege a construção, mas não evita que aparelhos queimem." },
      { tipo: "guiado", q: "Um condutor carregado e isolado tem uma parte pontuda e uma parte achatada. Onde a densidade de carga é maior?",
        o: ["Na parte achatada", "Igual em toda a superfície", "Na ponta", "No interior do condutor"], a: 2, dica: "Pense no poder das pontas e no para-raios.",
        x: ["Na parte achatada a superfície é pouco curva, e a carga fica mais espalhada.", "Só numa esfera isolada a carga fica igual em toda a superfície.", "", "Em equilíbrio, a carga fica na superfície, não no interior."],
        e: "Isso: a carga se concentra nas regiões mais curvas, como as pontas, onde a densidade e o campo são maiores." }
    ],
    resumo: ["Densidade superficial: σ = Q / A, em C/m².", "Na esfera isolada a carga fica igual em toda a superfície (A = 4πR²).",
      "Nas pontas a carga se acumula mais: é o poder das pontas.", "O para-raios dá ao raio um caminho fácil até o solo; ele não atrai raios."]
  },
  {
    area: "cp", titulo: "Capacitores e associação", minutos: 6,
    fonte: "https://www.todamateria.com.br/capacitores/",
    telas: [
      { tipo: "ideia", texto: "O capacitor tem duas placas de metal (as [[armaduras]]) separadas por um isolante, o [[dielétrico]]. Carregado, uma armadura fica com +Q e a outra com −Q. Ele guarda energia e a devolve de uma vez, como no flash da câmera e no desfibrilador." },
      { tipo: "ideia", texto: "A [[capacitância]] diz quanta carga o capacitor guarda por volt: [[C = Q / U]]. A unidade é o farad (F) = 1 C/V. Como o farad é enorme, usamos µF (10⁻⁶ F), nF e pF. A energia guardada é E = C · U² / 2." },
      { tipo: "exemplo", titulo: "Exemplo 1: carga e energia", enunciado: "Um capacitor de 10 µF é ligado a 12 V. Quanta carga ele guarda? E quanta energia?",
        passos: ["Carga: Q = C · U = 10 × 10⁻⁶ × 12 = [[1,2 × 10⁻⁴ C]] (120 µC).", "Energia: E = C · U² / 2 = 10 × 10⁻⁶ × 144 / 2.", "Resposta: Q = 1,2 × 10⁻⁴ C e E = 7,2 × 10⁻⁴ J."] },
      { tipo: "ideia", texto: "Em [[paralelo]], todos têm a mesma tensão e as capacitâncias se somam: C_eq = C₁ + C₂. Em [[série]], todos têm a mesma carga e somam-se os inversos: 1/C_eq = 1/C₁ + 1/C₂. Para dois em série: C_eq = C₁ · C₂ / (C₁ + C₂)." },
      { tipo: "exemplo", titulo: "Exemplo 2: série e paralelo", enunciado: "Temos um capacitor de 6 µF e outro de 3 µF. Qual é a capacitância equivalente em paralelo? E em série?",
        passos: ["Paralelo: C_eq = 6 + 3 = [[9 µF]].", "Série: C_eq = 6 × 3 / (6 + 3) = 18 / 9 = [[2 µF]].", "Resposta: 9 µF em paralelo e 2 µF em série."] },
      { tipo: "atencao", erro: "Usar nos capacitores a mesma regra dos resistores.",
        certo: "É o contrário: capacitores em [[paralelo]] se somam direto; em [[série]] somam-se os inversos. Em série, o equivalente é menor que o menor dos capacitores." },
      { tipo: "guiado", q: "Dois capacitores de 4 µF são ligados em série. Qual é a capacitância equivalente?",
        o: ["8 µF", "2 µF", "4 µF", "16 µF"], a: 1, dica: "Em série, use C₁ · C₂ / (C₁ + C₂).",
        x: ["Você somou direto, e isso vale para paralelo. Em série somam-se os inversos.", "", "Em série o equivalente é menor que cada capacitor.", "Você multiplicou e não dividiu pela soma: (4 × 4) / (4 + 4)."],
        e: "Isso: C_eq = 4 × 4 / (4 + 4) = 16 / 8 = 2 µF." }
    ],
    resumo: ["Capacitor: duas armaduras separadas por um dielétrico; guarda carga e energia.", "C = Q / U, em farad (F); energia E = C · U² / 2.",
      "Paralelo: mesma tensão, C_eq = C₁ + C₂.", "Série: mesma carga, 1/C_eq = 1/C₁ + 1/C₂ (o contrário dos resistores)."]
  }
];
