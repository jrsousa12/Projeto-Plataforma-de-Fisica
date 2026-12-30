/* Lições em telas de Mecânica (desenhadas por app-licao.js). Escritas pelo Claude em 30/12/2026,
   física conferida na fonte de cada lição; o dono revisa no Gemini. [[ ]] = destaque.
   Formato: ver licao-edin.js. Contas com g = 10 m/s². */
window.LICOES = window.LICOES || {};
window.LICOES.mec = [
  {
    area: "mu", titulo: "Movimento uniforme", minutos: 5,
    fonte: "https://www.todamateria.com.br/movimento-uniforme/",
    telas: [
      { tipo: "ideia", texto: "No [[movimento uniforme]] (MU) a velocidade é constante: o corpo percorre distâncias iguais em tempos iguais. A velocidade média é [[v = Δs / Δt]]. Para passar de km/h para m/s, divida por 3,6." },
      { tipo: "exemplo", titulo: "Exemplo 1: velocidade média", enunciado: "Um carro percorre 180 km em 2 h. Qual é a velocidade média dele, em km/h e em m/s?",
        passos: ["v = Δs / Δt = [[180 km / 2 h]] = 90 km/h.", "Para m/s: 90 / 3,6 = 25.", "Resposta: 90 km/h, ou 25 m/s."] },
      { tipo: "ideia", texto: "A posição no MU segue a função horária [[s = s₀ + v · t]]: s₀ é onde o corpo estava no início. Velocidade positiva: anda no sentido da trajetória. Negativa: anda para trás (movimento retrógrado)." },
      { tipo: "exemplo", titulo: "Exemplo 2: função horária", enunciado: "A posição de um ciclista é s = 20 + 5t (em metros e segundos). Onde ele está em t = 6 s?",
        passos: ["Leia a função: s₀ = [[20 m]] e v = [[5 m/s]].", "s = 20 + 5 × 6 = 20 + 30.", "Resposta: s = 50 m."] },
      { tipo: "ideia", texto: "No gráfico da velocidade em função do tempo, o MU é uma reta horizontal. A [[área abaixo da linha]] é a distância percorrida." },
      { tipo: "atencao", erro: "Calcular a velocidade média fazendo a média das velocidades de cada trecho.",
        certo: "A velocidade média é a [[distância total]] dividida pelo [[tempo total]], incluindo as paradas." },
      { tipo: "guiado", q: "Um corredor mantém 36 km/h. Quanto é essa velocidade em m/s?",
        o: ["10 m/s", "129,6 m/s", "36 m/s", "3,6 m/s"], a: 0, dica: "De km/h para m/s, divida por 3,6.",
        x: ["", "Você multiplicou por 3,6. Esse é o caminho de m/s para km/h.", "Você não converteu: 36 km/h não é 36 m/s.", "Você dividiu por 10. O fator é 3,6."],
        e: "Isso: 36 / 3,6 = 10 m/s." }
    ],
    resumo: ["MU: velocidade constante, distâncias iguais em tempos iguais.", "v = Δs / Δt; de km/h para m/s, divida por 3,6.",
      "Função horária: s = s₀ + v · t.", "No gráfico v × t, a área é a distância percorrida."]
  },
  {
    area: "uv", titulo: "MUV e gráficos", minutos: 6,
    fonte: "https://www.todamateria.com.br/movimento-uniformemente-variado/",
    telas: [
      { tipo: "ideia", texto: "No [[MUV]] a aceleração é constante: a velocidade muda o mesmo tanto a cada segundo. [[a = Δv / Δt]], em m/s². A velocidade no instante t é [[v = v₀ + a · t]]." },
      { tipo: "exemplo", titulo: "Exemplo 1: aceleração", enunciado: "Um carro sai do repouso e chega a 20 m/s em 5 s. Qual é a aceleração dele?",
        passos: ["Δv = 20 − 0 = [[20 m/s]] e Δt = [[5 s]].", "a = Δv / Δt = 20 / 5.", "Resposta: a = 4 m/s²."] },
      { tipo: "ideia", texto: "A posição é s = s₀ + v₀ · t + a · t² / 2. Quando o problema não dá o tempo, use a equação de Torricelli: [[v² = v₀² + 2 · a · Δs]]." },
      { tipo: "exemplo", titulo: "Exemplo 2: Torricelli na freada", enunciado: "Um carro a 20 m/s freia com aceleração de −5 m/s² até parar. Que distância ele percorre freando?",
        passos: ["Dados: v₀ = 20 m/s, v = [[0]] (parou), a = −5 m/s².", "0² = 20² + 2 × (−5) × Δs, então 0 = 400 − 10 · Δs.", "Resposta: Δs = 40 m."] },
      { tipo: "ideia", texto: "No gráfico v × t do MUV a linha é uma reta inclinada. A [[inclinação]] é a aceleração e a [[área]] embaixo da reta é o deslocamento. No gráfico s × t a linha vira uma curva (parábola)." },
      { tipo: "atencao", erro: "Achar que aceleração negativa sempre quer dizer que o corpo está freando.",
        certo: "O corpo freia quando a velocidade e a aceleração têm [[sinais contrários]]. Se as duas forem negativas, ele acelera para trás." },
      { tipo: "guiado", q: "No gráfico v × t, a velocidade sobe em linha reta de 0 a 10 m/s em 4 s. Qual foi o deslocamento nesses 4 s?",
        o: ["40 m", "20 m", "2,5 m", "10 m"], a: 1, dica: "O deslocamento é a área embaixo da reta. Que figura ela forma?",
        x: ["Você calculou a área de um retângulo. A figura é um triângulo: divida por 2.", "", "2,5 é a aceleração (10 / 4), a inclinação, não a área.", "10 m/s é a velocidade final, não o deslocamento."],
        e: "Isso: área do triângulo = 4 × 10 / 2 = 20 m." }
    ],
    resumo: ["MUV: aceleração constante; a = Δv / Δt, em m/s².", "v = v₀ + a · t e s = s₀ + v₀ · t + a · t² / 2.",
      "Sem o tempo, use Torricelli: v² = v₀² + 2 · a · Δs.", "No gráfico v × t: inclinação = aceleração; área = deslocamento."]
  },
  {
    area: "ql", titulo: "Queda livre e lançamento vertical", minutos: 6,
    fonte: "https://www.todamateria.com.br/queda-livre/",
    telas: [
      { tipo: "ideia", texto: "Sem a resistência do ar, todos os corpos caem com a mesma aceleração, a [[aceleração da gravidade]] g ≈ 10 m/s². A queda [[não depende da massa]]: um corpo pesado e um leve, soltos juntos, chegam juntos." },
      { tipo: "ideia", texto: "Na queda livre, partindo do repouso: [[v = g · t]] e [[h = g · t² / 2]]. A cada segundo, a velocidade aumenta 10 m/s." },
      { tipo: "exemplo", titulo: "Exemplo 1: pedra solta", enunciado: "Uma pedra é solta do alto de um prédio e leva 3 s para chegar ao chão. Com que velocidade ela chega e qual é a altura?",
        passos: ["v = g · t = 10 × 3 = [[30 m/s]].", "h = g · t² / 2 = 10 × 9 / 2 = 45.", "Resposta: chega a 30 m/s; a altura é 45 m."] },
      { tipo: "ideia", texto: "No lançamento para cima, a velocidade diminui 10 m/s a cada segundo até [[zerar no ponto mais alto]]. Tempo de subida: t = v₀ / g. Altura máxima: [[h = v₀² / (2 · g)]]." },
      { tipo: "exemplo", titulo: "Exemplo 2: bola para cima", enunciado: "Uma bola é lançada para cima a 20 m/s. Quanto tempo ela sobe e que altura máxima alcança?",
        passos: ["Tempo de subida: t = v₀ / g = 20 / 10 = [[2 s]].", "Altura: h = 20² / (2 × 10) = 400 / 20.", "Resposta: sobe por 2 s e chega a 20 m."] },
      { tipo: "atencao", erro: "Achar que no ponto mais alto a aceleração é zero.",
        certo: "No ponto mais alto a [[velocidade]] é zero, mas a aceleração continua sendo g, para baixo. Se ela fosse zero, a bola ficaria parada no ar." },
      { tipo: "guiado", q: "Um objeto é solto do repouso. Que distância ele cai nos primeiros 2 s? (g = 10 m/s²)",
        o: ["20 m", "40 m", "10 m", "5 m"], a: 0, dica: "Use h = g · t² / 2 com t = 2 s.",
        x: ["", "Você esqueceu de dividir por 2: h = 10 × 4 / 2.", "Você não elevou o tempo ao quadrado: t² = 4.", "5 m é o que ele cai só no 1º segundo. Para 2 s, use t² = 4."],
        e: "Isso: h = 10 × 2² / 2 = 20 m." }
    ],
    resumo: ["Sem ar, tudo cai com a mesma aceleração g ≈ 10 m/s², qualquer que seja a massa.", "Queda do repouso: v = g · t e h = g · t² / 2.",
      "Subida: t = v₀ / g e h = v₀² / (2 · g).", "No ponto mais alto a velocidade é zero, mas a aceleração continua g."]
  },
  {
    area: "lo", titulo: "Lançamentos horizontal e oblíquo", minutos: 7,
    fonte: "https://www.todamateria.com.br/lancamento-obliquo/",
    telas: [
      { tipo: "ideia", texto: "Um lançamento é dois movimentos ao mesmo tempo, [[independentes]]: na horizontal, MU (velocidade constante); na vertical, queda livre. O tempo no ar é o mesmo para os dois e quem manda nele é a vertical." },
      { tipo: "exemplo", titulo: "Exemplo 1: bola que sai da mesa", enunciado: "Uma bola rola para fora de uma mesa de 1,25 m de altura a 2 m/s. Quanto tempo ela fica no ar e a que distância da mesa cai?",
        passos: ["Vertical: 1,25 = 10 · t² / 2, então t² = [[0,25]] e t = 0,5 s.", "Horizontal: A = v₀ · t = 2 × 0,5.", "Resposta: fica 0,5 s no ar e cai a 1 m da mesa."] },
      { tipo: "ideia", texto: "No oblíquo, a velocidade inicial se divide: [[vₓ = v₀ · cos θ]] e [[vᵧ = v₀ · sen θ]]. No ponto mais alto vᵧ = 0. Com a mesma velocidade, o alcance é máximo com [[45°]]." },
      { tipo: "exemplo", titulo: "Exemplo 2: altura máxima", enunciado: "Uma bola é chutada a 20 m/s, a 30° com o chão. Qual é a altura máxima? (sen 30° = 0,5)",
        passos: ["vᵧ = 20 × sen 30° = 20 × 0,5 = [[10 m/s]].", "Na vertical, como no lançamento para cima: h = 10² / (2 × 10) = 100 / 20.", "Resposta: h = 5 m."] },
      { tipo: "atencao", erro: "Achar que no ponto mais alto do lançamento oblíquo a velocidade é zero.",
        certo: "Só a parte vertical zera. A parte horizontal [[vₓ continua]] a mesma o tempo todo, por isso a bola segue em frente." },
      { tipo: "guiado", q: "Da mesma altura, uma bola é solta e outra é lançada na horizontal, ao mesmo tempo. Sem ar, qual chega primeiro ao chão?",
        o: ["A que foi solta", "A que foi lançada", "Chegam juntas", "Depende da massa"], a: 2, dica: "O tempo de queda depende só do movimento vertical.",
        x: ["A soltada não cai mais rápido: as duas têm a mesma queda vertical.", "A velocidade horizontal não muda o tempo de queda.", "", "Sem ar, a queda não depende da massa."],
        e: "Isso: as duas partem com velocidade vertical zero e caem a mesma altura, então chegam juntas." }
    ],
    resumo: ["Horizontal e vertical são movimentos independentes.", "Horizontal: MU. Vertical: queda livre (ou lançamento para cima).",
      "vₓ = v₀ · cos θ e vᵧ = v₀ · sen θ.", "No ponto mais alto só vᵧ zera; o alcance é máximo com 45°."]
  },
  {
    area: "mc", titulo: "Movimento circular", minutos: 6,
    fonte: "https://www.todamateria.com.br/movimento-circular/",
    telas: [
      { tipo: "ideia", texto: "O [[período]] T é o tempo de uma volta, em segundos. A [[frequência]] f é quantas voltas por segundo, em hertz (Hz). Um é o inverso do outro: [[f = 1 / T]]." },
      { tipo: "exemplo", titulo: "Exemplo 1: período e frequência", enunciado: "Uma roda dá 120 voltas em 1 minuto. Qual é a frequência e o período dela?",
        passos: ["1 minuto = 60 s. f = 120 / 60 = [[2 Hz]].", "T = 1 / f = 1 / 2.", "Resposta: f = 2 Hz e T = 0,5 s."] },
      { tipo: "ideia", texto: "No MCU, a velocidade é [[v = 2π · R / T]] (ou v = ω · R). O valor dela não muda, mas a direção muda o tempo todo. Por isso há a [[aceleração centrípeta]], que aponta para o centro: a = v² / R." },
      { tipo: "exemplo", titulo: "Exemplo 2: carro na curva", enunciado: "Um carro faz uma curva de raio 50 m a 10 m/s. Qual é a aceleração centrípeta dele?",
        passos: ["Dados: v = [[10 m/s]] e R = [[50 m]].", "a = v² / R = 100 / 50.", "Resposta: a = 2 m/s², apontando para o centro da curva."] },
      { tipo: "atencao", erro: "Achar que no MCU não há aceleração, porque a velocidade é constante.",
        certo: "Só o valor da velocidade é constante. A [[direção muda]] a cada instante, e mudar a direção também é acelerar: é a aceleração centrípeta." },
      { tipo: "guiado", q: "Um ventilador dá 10 voltas em 2 s. Qual é o período dele?",
        o: ["5 s", "0,2 s", "20 s", "2 s"], a: 1, dica: "Período é o tempo de uma volta: tempo dividido pelo número de voltas.",
        x: ["5 é a frequência (10 / 2 = 5 Hz), não o período.", "", "Você multiplicou. O período é o tempo dividido pelas voltas.", "2 s é o tempo de 10 voltas, não de uma."],
        e: "Isso: T = 2 / 10 = 0,2 s (e f = 5 Hz)." }
    ],
    resumo: ["Período T: tempo de uma volta. Frequência f: voltas por segundo (Hz).", "f = 1 / T.",
      "v = 2π · R / T = ω · R.", "No MCU há aceleração centrípeta, para o centro: a = v² / R."]
  },
  {
    area: "lw", titulo: "Leis de Newton", minutos: 6,
    fonte: "https://www.todamateria.com.br/leis-de-newton/",
    telas: [
      { tipo: "ideia", texto: "1ª lei, da [[inércia]]: sem força resultante, o corpo continua parado ou em movimento retilíneo uniforme. Quanto maior a massa, maior a inércia. É por isso que o corpo vai para a frente quando o ônibus freia." },
      { tipo: "ideia", texto: "2ª lei: a [[força resultante]] (soma de todas as forças) produz aceleração: [[F = m · a]]. A unidade é o newton: 1 N = 1 kg · m/s². O peso é a força da gravidade: [[P = m · g]]." },
      { tipo: "exemplo", titulo: "Exemplo 1: achar a aceleração", enunciado: "Uma força resultante de 20 N age num bloco de 4 kg. Qual é a aceleração do bloco?",
        passos: ["F = m · a, então a = F / m.", "a = [[20 / 4]].", "Resposta: a = 5 m/s²."] },
      { tipo: "exemplo", titulo: "Exemplo 2: forças opostas", enunciado: "Um corpo de 5 kg é puxado para a direita com 30 N e para a esquerda com 10 N. Qual é a aceleração?",
        passos: ["Forças opostas se subtraem: F = 30 − 10 = [[20 N]], para a direita.", "a = F / m = 20 / 5.", "Resposta: a = 4 m/s², para a direita."] },
      { tipo: "ideia", texto: "3ª lei, [[ação e reação]]: se A empurra B, B empurra A com a mesma intensidade, mesma direção e sentido oposto. Quando você pisa no chão para andar, o chão empurra você para a frente." },
      { tipo: "atencao", erro: "Achar que ação e reação se anulam, porque são iguais e opostas.",
        certo: "Elas agem em [[corpos diferentes]] (uma em A, outra em B), por isso não se anulam. Só se somam forças que agem no mesmo corpo." },
      { tipo: "guiado", q: "Um corpo de 2 kg tem aceleração de 3 m/s². Qual é a força resultante sobre ele?",
        o: ["1,5 N", "6 N", "5 N", "0,67 N"], a: 1, dica: "Use F = m · a.",
        x: ["Você dividiu a aceleração pela massa. A 2ª lei multiplica.", "", "Você somou massa e aceleração. A 2ª lei multiplica: F = m · a.", "Você dividiu a massa pela aceleração. A 2ª lei multiplica."],
        e: "Isso: F = 2 × 3 = 6 N." }
    ],
    resumo: ["1ª lei (inércia): sem força resultante, parado continua parado e em MRU continua em MRU.", "2ª lei: F = m · a; peso P = m · g.",
      "3ª lei: ação e reação têm a mesma intensidade e sentidos opostos.", "Ação e reação agem em corpos diferentes e não se anulam."]
  },
  {
    area: "at", titulo: "Atrito e plano inclinado", minutos: 7,
    fonte: "https://www.todamateria.com.br/forca-de-atrito/",
    telas: [
      { tipo: "ideia", texto: "O atrito aparece entre superfícies em contato e se opõe ao deslizamento: [[Fat = μ · N]]. O μ é o [[coeficiente de atrito]] (sem unidade) e N é a [[força normal]]. O atrito estático (parado) é um pouco maior que o dinâmico (em movimento)." },
      { tipo: "exemplo", titulo: "Exemplo 1: atrito no piso", enunciado: "Um bloco de 10 kg desliza num piso horizontal com coeficiente de atrito 0,3. Qual é a força de atrito? (g = 10 m/s²)",
        passos: ["No piso horizontal, N = P = m · g = [[100 N]].", "Fat = μ · N = 0,3 × 100.", "Resposta: Fat = 30 N, contra o movimento."] },
      { tipo: "ideia", texto: "No plano inclinado, o peso se divide em duas partes: [[Px = P · sen θ]], ao longo da rampa (puxa para baixo), e Py = P · cos θ, contra a rampa. A normal equilibra Py: [[N = P · cos θ]]." },
      { tipo: "exemplo", titulo: "Exemplo 2: bloco na rampa", enunciado: "Um bloco de 4 kg desce uma rampa de 30° sem atrito. Qual é a aceleração dele? (sen 30° = 0,5)",
        passos: ["P = 4 × 10 = 40 N, e Px = 40 × 0,5 = [[20 N]].", "Sem atrito, a força resultante é Px: a = 20 / 4.", "Resposta: a = 5 m/s², rampa abaixo."] },
      { tipo: "atencao", erro: "Achar que a força normal é sempre igual ao peso.",
        certo: "No piso horizontal, sem outras forças verticais, N = P. Na rampa, [[N = P · cos θ]], menor que o peso." },
      { tipo: "guiado", q: "Uma caixa de 20 kg é arrastada num piso horizontal com coeficiente de atrito 0,2. Qual é a força de atrito? (g = 10 m/s²)",
        o: ["4 N", "40 N", "200 N", "1000 N"], a: 1, dica: "Primeiro ache N = m · g; depois Fat = μ · N.",
        x: ["Você usou a massa no lugar da normal. N = 20 × 10 = 200 N.", "", "200 N é a normal. Falta multiplicar por μ.", "Você dividiu N por μ. A fórmula multiplica: Fat = μ · N."],
        e: "Isso: N = 200 N e Fat = 0,2 × 200 = 40 N." }
    ],
    resumo: ["Fat = μ · N, sempre contra o deslizamento.", "Atrito estático (parado) é um pouco maior que o dinâmico.",
      "Na rampa: Px = P · sen θ (puxa rampa abaixo) e N = P · cos θ.", "A normal só é igual ao peso no piso horizontal sem outras forças verticais."]
  },
  {
    area: "tb", titulo: "Trabalho e potência", minutos: 6,
    fonte: "https://www.todamateria.com.br/trabalho-na-fisica/",
    telas: [
      { tipo: "ideia", texto: "Uma força realiza [[trabalho]] quando desloca um corpo: [[τ = F · d · cos θ]], em joule (J). θ é o ângulo entre a força e o deslocamento. Força a favor do movimento: trabalho positivo. Contra: negativo." },
      { tipo: "exemplo", titulo: "Exemplo 1: arrastar uma caixa", enunciado: "Uma força horizontal de 50 N arrasta uma caixa por 4 m, na mesma direção e sentido da força. Qual é o trabalho dela?",
        passos: ["Força e deslocamento no mesmo sentido: θ = 0° e [[cos 0° = 1]].", "τ = 50 × 4 × 1.", "Resposta: τ = 200 J."] },
      { tipo: "ideia", texto: "Se a força é [[perpendicular]] ao deslocamento (90°), o trabalho é zero, porque cos 90° = 0. E sem deslocamento também não há trabalho." },
      { tipo: "ideia", texto: "[[Potência]] é a rapidez com que o trabalho é feito: [[P = τ / Δt]]. A unidade é o watt: 1 W = 1 J/s." },
      { tipo: "exemplo", titulo: "Exemplo 2: potência de um motor", enunciado: "Um motor ergue um peso de 200 N a 3 m de altura em 6 s. Qual é a potência dele?",
        passos: ["Trabalho: τ = F · d = 200 × 3 = [[600 J]].", "P = τ / Δt = 600 / 6.", "Resposta: P = 100 W."] },
      { tipo: "atencao", erro: "Achar que fazer força sempre é realizar trabalho, como empurrar uma parede.",
        certo: "Se a parede [[não se move]], d = 0 e o trabalho é zero, mesmo cansando. Trabalho exige deslocamento." },
      { tipo: "guiado", q: "Uma pessoa carrega uma mala de 100 N e anda 10 m em linha reta no chão plano. Qual é o trabalho do peso da mala?",
        o: ["1000 J", "Zero", "−1000 J", "10 J"], a: 1, dica: "Qual é o ângulo entre o peso (para baixo) e o deslocamento (horizontal)?",
        x: ["Seria assim se o peso apontasse na direção do deslocamento. Ele é vertical; o deslocamento, horizontal.", "", "Trabalho negativo é de força contra o movimento. O peso não é contra nem a favor: é perpendicular.", "Você dividiu, mas o peso é perpendicular ao deslocamento."],
        e: "Isso: peso e deslocamento formam 90°, cos 90° = 0, então o trabalho do peso é zero." }
    ],
    resumo: ["τ = F · d · cos θ, em joule (J).", "Força perpendicular ao deslocamento, ou sem deslocamento: trabalho zero.",
      "A favor do movimento: positivo. Contra: negativo.", "Potência: P = τ / Δt, em watt (W = J/s)."]
  },
  {
    area: "en", titulo: "Energia mecânica", minutos: 6,
    fonte: "https://www.todamateria.com.br/energia-mecanica/",
    telas: [
      { tipo: "ideia", texto: "[[Energia cinética]] é a do movimento: Ec = m · v² / 2. [[Energia potencial gravitacional]] é a da altura: Ep = m · g · h. Numa mola esticada há [[energia potencial elástica]]: k · x² / 2. Tudo em joule (J)." },
      { tipo: "exemplo", titulo: "Exemplo 1: energia de um carro", enunciado: "Um carro de 1000 kg anda a 20 m/s. Qual é a energia cinética dele?",
        passos: ["Ec = m · v² / 2, com v² = 20² = [[400]].", "Ec = 1000 × 400 / 2.", "Resposta: Ec = 200 000 J."] },
      { tipo: "ideia", texto: "A energia mecânica é a soma Em = Ec + Ep. Sem forças dissipativas, como o atrito e a resistência do ar, ela [[se conserva]]: a energia só troca de forma, de potencial para cinética e vice-versa." },
      { tipo: "exemplo", titulo: "Exemplo 2: velocidade na queda", enunciado: "Uma pedra é solta de 5 m de altura. Sem resistência do ar, com que velocidade ela chega ao chão?",
        passos: ["A Ep do alto vira Ec embaixo: [[m · g · h = m · v² / 2]]. A massa se cancela.", "v² = 2 · g · h = 2 × 10 × 5 = 100.", "Resposta: v = 10 m/s."] },
      { tipo: "atencao", erro: "Achar que dobrar a velocidade dobra a energia cinética.",
        certo: "A velocidade está [[ao quadrado]]: dobrar a velocidade multiplica a energia cinética por 4. É por isso que bater a 80 km/h é bem pior que a 40 km/h." },
      { tipo: "guiado", q: "Um corpo de 2 kg está a 5 m de altura. Qual é a energia potencial gravitacional dele? (g = 10 m/s²)",
        o: ["10 J", "100 J", "50 J", "20 J"], a: 1, dica: "Ep = m · g · h: multiplique os três.",
        x: ["Você multiplicou massa e altura, mas esqueceu o g.", "", "Você multiplicou g e altura, mas esqueceu a massa.", "Você multiplicou massa e g, mas esqueceu a altura."],
        e: "Isso: Ep = 2 × 10 × 5 = 100 J." }
    ],
    resumo: ["Ec = m · v² / 2; Ep = m · g · h; elástica = k · x² / 2.", "Energia mecânica: Em = Ec + Ep.",
      "Sem atrito nem resistência do ar, a energia mecânica se conserva.", "Dobrar a velocidade multiplica a energia cinética por 4."]
  },
  {
    area: "qm", titulo: "Impulso e quantidade de movimento", minutos: 6,
    fonte: "https://www.todamateria.com.br/quantidade-de-movimento/",
    telas: [
      { tipo: "ideia", texto: "A [[quantidade de movimento]] é Q = m · v, em kg · m/s. Ela é um vetor, com a mesma direção e sentido da velocidade. Um caminhão lento pode ter mais Q que uma bola rápida." },
      { tipo: "exemplo", titulo: "Exemplo 1: calcular Q", enunciado: "Uma bola de 0,5 kg se move a 8 m/s. Qual é a quantidade de movimento dela?",
        passos: ["Q = m · v = [[0,5 × 8]].", "Resposta: Q = 4 kg · m/s, no sentido da velocidade."] },
      { tipo: "ideia", texto: "O [[impulso]] é a força vezes o tempo em que ela age: I = F · Δt, em N · s. Ele é igual à variação da quantidade de movimento: [[I = ΔQ]]." },
      { tipo: "exemplo", titulo: "Exemplo 2: chute na bola", enunciado: "Um chute aplica uma força média de 200 N, durante 0,05 s, numa bola parada de 0,5 kg. Com que velocidade a bola sai?",
        passos: ["I = F · Δt = 200 × 0,05 = [[10 N · s]].", "I = ΔQ: 10 = 0,5 · v − 0, então v = 10 / 0,5.", "Resposta: v = 20 m/s."] },
      { tipo: "ideia", texto: "Num [[sistema isolado]], como numa colisão ou numa explosão, a quantidade de movimento total [[se conserva]]: o Q de antes é igual ao Q de depois." },
      { tipo: "atencao", erro: "Achar que, como tudo estava parado antes do tiro, a arma não se move depois.",
        certo: "Q total era zero e [[continua zero]]: a bala vai para a frente e a arma vai para trás (o coice), com Q de mesmo valor e sentido oposto." },
      { tipo: "guiado", q: "Um carrinho de 2 kg a 3 m/s bate em outro de 1 kg, parado, e os dois seguem grudados. Com que velocidade?",
        o: ["3 m/s", "2 m/s", "1,5 m/s", "6 m/s"], a: 1, dica: "Q antes = Q depois. Depois, a massa é a dos dois juntos.",
        x: ["Você esqueceu que a massa aumentou: agora são 3 kg andando.", "", "Você dividiu a velocidade por 2. Divida Q (6) pela massa total (3 kg).", "6 é o Q em kg · m/s. Falta dividir pela massa total."],
        e: "Isso: Q = 2 × 3 = 6 kg · m/s, e v = 6 / 3 = 2 m/s." }
    ],
    resumo: ["Q = m · v, vetor no sentido da velocidade.", "Impulso: I = F · Δt = ΔQ.",
      "Em sistema isolado (colisões, explosões), Q total se conserva.", "No tiro, a arma recua para manter Q total igual a zero."]
  },
  {
    area: "gv", titulo: "Gravitação", minutos: 6,
    fonte: "https://www.infoescola.com/fisica/lei-da-gravitacao-universal/",
    telas: [
      { tipo: "ideia", texto: "Dois corpos com massa sempre se [[atraem]]. A força é proporcional ao produto das massas e inversamente proporcional ao quadrado da distância: [[F = G · M · m / d²]], com G = 6,67 × 10⁻¹¹ N·m²/kg²." },
      { tipo: "exemplo", titulo: "Exemplo 1: dobrar a distância", enunciado: "Dois corpos se atraem com 800 N. Se a distância entre eles dobrar, qual será a nova força?",
        passos: ["A distância dobra, então d² fica [[2² = 4]] vezes maior.", "A força fica 4 vezes menor: 800 / 4.", "Resposta: F = 200 N."] },
      { tipo: "exemplo", titulo: "Exemplo 2: massa e distância", enunciado: "Dois corpos se atraem com 50 N. Uma das massas dobra e a distância também dobra. Qual é a nova força?",
        passos: ["Massa dobrada: força [[× 2]]. Distância dobrada: força [[÷ 4]].", "50 × 2 / 4 = 100 / 4.", "Resposta: F = 25 N."] },
      { tipo: "ideia", texto: "Leis de Kepler: os planetas giram em [[órbitas elípticas]], com o Sol num dos focos. E, pela 3ª lei, T² / R³ é igual para todos: quanto [[mais longe do Sol]], mais tempo o planeta leva para dar a volta." },
      { tipo: "atencao", erro: "Achar que a Terra puxa a Lua com mais força do que a Lua puxa a Terra, porque a Terra tem mais massa.",
        certo: "É um par de ação e reação: as duas forças têm a [[mesma intensidade]]. A Lua se move mais porque tem menos massa, não porque é puxada com mais força." },
      { tipo: "guiado", q: "Se a distância entre dois corpos cair pela metade, a força gravitacional entre eles fica:",
        o: ["2 vezes maior", "4 vezes maior", "2 vezes menor", "4 vezes menor"], a: 1, dica: "A força depende de 1/d². Metade da distância faz d² ficar quantas vezes menor?",
        x: ["Você usou proporção simples. A distância está ao quadrado: a força muda 4 vezes.", "", "Com os corpos mais perto, a força aumenta, não diminui.", "Com os corpos mais perto, a força aumenta, não diminui."],
        e: "Isso: d pela metade deixa d² 4 vezes menor, então a força fica 4 vezes maior." }
    ],
    resumo: ["Toda massa atrai toda massa: F = G · M · m / d².", "G = 6,67 × 10⁻¹¹ N·m²/kg².",
      "Dobrar a distância deixa a força 4 vezes menor.", "Kepler: órbitas elípticas; mais longe do Sol, volta mais demorada."]
  }
];
