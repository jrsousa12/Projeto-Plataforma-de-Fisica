/* Lições em telas de Óptica (desenhadas por app-licao.js). Escritas pelo Claude em 30/12/2026,
   física conferida na fonte de cada lição; o dono revisa no Gemini. [[ ]] = destaque.
   Formato: ver licao-edin.js. "Cientistas e história" (cx) fica sem lição. */
window.LICOES = window.LICOES || {};
window.LICOES.optica = [
  {
    area: "fl", titulo: "Luz e seus princípios", minutos: 5,
    fonte: "https://www.infoescola.com/fisica/camara-escura/",
    telas: [
      { tipo: "ideia", texto: "Três princípios guiam a óptica: num meio homogêneo e transparente a luz anda em linha reta ([[propagação retilínea]]); raios que se cruzam não se atrapalham; e o caminho da luz pode ser feito ao contrário. No vácuo, a luz anda a [[c = 3 × 10⁸ m/s]]." },
      { tipo: "exemplo", titulo: "Exemplo 1: a luz do Sol", enunciado: "O Sol está a cerca de 1,5 × 10¹¹ m da Terra. Quanto tempo a luz dele leva para chegar aqui?",
        passos: ["Tempo = distância / velocidade = [[1,5 × 10¹¹ / 3 × 10⁸]].", "1,5 / 3 = 0,5 e 10¹¹ / 10⁸ = 10³, então 0,5 × 10³ s.", "Resposta: 500 s, cerca de 8 min e 20 s."] },
      { tipo: "ideia", texto: "Por andar em linha reta, a luz forma [[sombra]] atrás de um objeto opaco. Com fonte pequena (puntiforme) só há sombra; com fonte grande (extensa) aparece também a [[penumbra]], região meio iluminada. Na [[câmara escura]], a imagem sai invertida e vale [[i / o = p' / p]]." },
      { tipo: "exemplo", titulo: "Exemplo 2: câmara escura", enunciado: "Uma árvore de 6 m está a 20 m do furo de uma câmara escura de 10 cm de fundo. Qual é a altura da imagem?",
        passos: ["Mesma unidade: 10 cm = [[0,1 m]].", "i / 6 = 0,1 / 20, então i = 6 × 0,1 / 20 = 0,03 m.", "Resposta: i = 3 cm, de cabeça para baixo."] },
      { tipo: "atencao", erro: "Achar que a imagem da câmara escura sai de pé, como numa foto pronta.",
        certo: "Os raios se cruzam no furo: o de cima vai para baixo e o de baixo vai para cima. A imagem sai [[invertida]]." },
      { tipo: "guiado", q: "Um prédio de 30 m está a 60 m de uma câmara escura de 20 cm de fundo. Qual é a altura da imagem?",
        o: ["10 cm", "90 cm", "40 cm", "1 cm"], a: 0, dica: "Use i / o = p' / p com tudo em centímetros ou tudo em metros.",
        x: ["", "Você multiplicou 30 × 60 / 20. A conta certa é i = o × p' / p.", "Você usou i = p' × p / o, com as medidas trocadas de lugar.", "Confira as unidades: 20 cm = 0,2 m."],
        e: "Isso: i = 30 × 0,2 / 60 = 0,1 m = 10 cm." }
    ],
    resumo: ["A luz anda em linha reta num meio homogêneo; c = 3 × 10⁸ m/s no vácuo.", "Fonte puntiforme: só sombra. Fonte extensa: sombra e penumbra.",
      "Câmara escura: i / o = p' / p, imagem invertida."]
  },
  {
    area: "ep", titulo: "Espelho plano", minutos: 5,
    fonte: "https://www.todamateria.com.br/espelhos-planos/",
    telas: [
      { tipo: "ideia", texto: "Na reflexão, o [[ângulo de incidência é igual ao de reflexão]]. Os dois são medidos a partir da [[normal]], a reta perpendicular ao espelho no ponto onde a luz chega." },
      { tipo: "exemplo", titulo: "Exemplo 1: ângulo com o espelho", enunciado: "Um raio chega ao espelho fazendo 30° com a superfície. Qual é o ângulo de reflexão?",
        passos: ["A normal faz 90° com o espelho: incidência = 90° − 30° = [[60°]].", "Reflexão = incidência.", "Resposta: 60° com a normal (e 30° com o espelho)."] },
      { tipo: "ideia", texto: "No espelho plano a imagem é [[virtual]] (parece estar atrás dele), do [[mesmo tamanho]] do objeto e à [[mesma distância]] do espelho. Ela é enantiomorfa: troca a direita pela esquerda." },
      { tipo: "exemplo", titulo: "Exemplo 2: dois espelhos", enunciado: "Dois espelhos planos formam um ângulo de 60°. Quantas imagens de uma vela aparecem entre eles?",
        passos: ["N = 360° / α − 1 = [[360 / 60 − 1]].", "360 / 60 = 6, e 6 − 1 = 5.", "Resposta: 5 imagens."] },
      { tipo: "atencao", erro: "Achar que, para se ver de corpo inteiro, o espelho precisa ter a sua altura.",
        certo: "Basta um espelho com [[metade da sua altura]], bem posicionado: o espelho fica no meio do caminho entre você e a sua imagem." },
      { tipo: "guiado", q: "Você está a 2 m de um espelho plano e anda 0,5 m em direção a ele. Qual passa a ser a distância entre você e a sua imagem?",
        o: ["3 m", "1,5 m", "4 m", "3,5 m"], a: 0, dica: "A imagem fica atrás do espelho, à mesma distância que você está dele.",
        x: ["", "1,5 m é a sua distância ao espelho. A imagem está mais 1,5 m atrás dele.", "4 m era a distância antes de você andar.", "Você se aproximou: a distância diminui, não aumenta."],
        e: "Isso: você fica a 1,5 m do espelho e a imagem a 1,5 m atrás dele: 1,5 + 1,5 = 3 m." }
    ],
    resumo: ["Incidência = reflexão, medidos a partir da normal.", "Imagem virtual, do mesmo tamanho, à mesma distância; direita e esquerda trocadas.",
      "Dois espelhos: N = 360° / α − 1.", "Para se ver inteiro: espelho com metade da altura."]
  },
  {
    area: "ee", titulo: "Espelhos esféricos", minutos: 7,
    fonte: "https://www.todamateria.com.br/espelhos-esfericos/",
    telas: [
      { tipo: "ideia", texto: "O [[espelho côncavo]] reflete pela parte de dentro e junta os raios (convergente). O [[espelho convexo]] reflete pela parte de fora e espalha os raios (divergente). O [[foco]] fica na metade do raio: [[f = R / 2]]." },
      { tipo: "ideia", texto: "Para achar a imagem, use a equação de Gauss: [[1/f = 1/p + 1/p']]. O aumento é [[A = −p' / p]]. Sinais: côncavo, f positivo; convexo, f negativo; p' positivo = imagem real; A negativo = imagem invertida." },
      { tipo: "exemplo", titulo: "Exemplo 1: espelho côncavo", enunciado: "Um espelho côncavo tem raio de 40 cm. Um objeto está a 30 cm dele. Onde se forma a imagem e como ela é?",
        passos: ["f = R / 2 = [[20 cm]].", "1/p' = 1/20 − 1/30 = 3/60 − 2/60 = 1/60, então p' = 60 cm (real).", "A = −60 / 30 = −2.", "Resposta: imagem real, invertida e 2 vezes maior, a 60 cm do espelho."] },
      { tipo: "exemplo", titulo: "Exemplo 2: espelho convexo", enunciado: "Um espelho convexo tem f = −20 cm. Um objeto está a 20 cm dele. Onde fica a imagem?",
        passos: ["1/p' = 1/f − 1/p = [[−1/20 − 1/20]] = −2/20.", "p' = −10 cm: negativo, imagem virtual.", "A = −(−10) / 20 = 0,5.", "Resposta: virtual, direita e com metade do tamanho, 10 cm atrás do espelho."] },
      { tipo: "ideia", texto: "No convexo a imagem é sempre [[virtual, direita e menor]]. Ele mostra um campo de visão maior: por isso é usado nos retrovisores e nas saídas de garagem. O côncavo é usado no espelho de maquiagem e no farol." },
      { tipo: "atencao", erro: "Usar f positivo para o espelho convexo.",
        certo: "No convexo o foco é virtual, atrás do espelho: [[f é negativo]]. Esquecer o sinal troca a imagem de virtual para real." },
      { tipo: "guiado", q: "Um espelho côncavo tem f = 10 cm. Um objeto está a 15 cm dele. A que distância do espelho se forma a imagem?",
        o: ["30 cm", "6 cm", "−30 cm", "25 cm"], a: 0, dica: "Isole 1/p' na equação de Gauss: 1/p' = 1/f − 1/p.",
        x: ["", "Você somou 1/10 + 1/15. O certo é subtrair: 1/p' = 1/f − 1/p.", "Sinal trocado: no côncavo, com objeto além do foco, a imagem é real (p' positivo).", "Você somou as distâncias. A equação usa os inversos."],
        e: "Isso: 1/p' = 1/10 − 1/15 = 3/30 − 2/30 = 1/30, então p' = 30 cm (imagem real)." }
    ],
    resumo: ["Côncavo: convergente, f > 0. Convexo: divergente, f < 0. f = R / 2.", "Gauss: 1/f = 1/p + 1/p'. Aumento: A = −p' / p.",
      "p' > 0: real. A < 0: invertida.", "Convexo: imagem sempre virtual, direita e menor (retrovisor)."]
  },
  {
    area: "rf", titulo: "Refração da luz", minutos: 6,
    fonte: "https://www.todamateria.com.br/refracao-da-luz/",
    telas: [
      { tipo: "ideia", texto: "[[Refração]] é a luz mudando de velocidade ao passar de um meio para outro. A frequência (e a cor) [[não muda]]. O [[índice de refração]] diz quanto a luz fica mais lenta: [[n = c / v]]. No ar, n ≈ 1." },
      { tipo: "exemplo", titulo: "Exemplo 1: luz no vidro", enunciado: "O vidro tem n = 1,5. Qual é a velocidade da luz dentro dele?",
        passos: ["n = c / v, então v = c / n.", "v = [[3 × 10⁸ / 1,5]].", "Resposta: v = 2 × 10⁸ m/s."] },
      { tipo: "ideia", texto: "Se a luz chega inclinada, ela desvia. Lei de Snell: [[n₁ · sen θ₁ = n₂ · sen θ₂]], com ângulos medidos a partir da normal. Indo para um meio de n maior, o raio [[se aproxima da normal]]; indo para n menor, se afasta." },
      { tipo: "exemplo", titulo: "Exemplo 2: lei de Snell", enunciado: "Um raio sai do ar (n = 1) com 45° e entra num meio de n = 1,4. Qual é o ângulo de refração? Use sen 45° ≈ 0,7.",
        passos: ["1 × 0,7 = 1,4 × sen θ₂.", "sen θ₂ = 0,7 / 1,4 = [[0,5]].", "Resposta: θ₂ = 30°, mais perto da normal."] },
      { tipo: "atencao", erro: "Achar que a luz sempre desvia ao mudar de meio.",
        certo: "Se a luz chega [[em cima da normal]] (perpendicular à superfície), ela não desvia: só muda de velocidade." },
      { tipo: "guiado", q: "Na água, a luz anda a 2,25 × 10⁸ m/s. Qual é o índice de refração da água?",
        o: ["1,33", "0,75", "6,75", "1,5"], a: 0, dica: "n = c / v, com c = 3 × 10⁸ m/s.",
        x: ["", "Você fez v / c. O índice é c / v e nunca é menor que 1.", "Você multiplicou c por v. O certo é dividir.", "1,5 é o índice do vidro comum, não o da água."],
        e: "Isso: n = 3 / 2,25 ≈ 1,33." }
    ],
    resumo: ["Refração: muda a velocidade; a frequência não muda.", "n = c / v (no ar, n ≈ 1).",
      "Snell: n₁ · sen θ₁ = n₂ · sen θ₂.", "Para n maior, aproxima da normal; incidência na normal não desvia."]
  },
  {
    area: "rt", titulo: "Reflexão total e dispersão", minutos: 5,
    fonte: "https://www.todamateria.com.br/dispersao-da-luz/",
    telas: [
      { tipo: "ideia", texto: "Indo de um meio de n maior para um de n menor, o raio se afasta da normal. Acima de um ângulo, o [[ângulo limite]], a luz não sai mais: volta toda. É a [[reflexão total]]: [[sen L = n menor / n maior]]." },
      { tipo: "exemplo", titulo: "Exemplo 1: ângulo limite", enunciado: "Um material tem n = 2. Qual é o ângulo limite dele com o ar (n = 1)?",
        passos: ["sen L = n menor / n maior = [[1 / 2]].", "sen L = 0,5.", "Resposta: L = 30°. Acima de 30°, a luz reflete toda."] },
      { tipo: "exemplo", titulo: "Exemplo 2: fibra óptica", enunciado: "Como a luz percorre uma fibra óptica, mesmo com curvas?",
        passos: ["O núcleo de vidro tem n maior que a capa em volta.", "A luz bate nas paredes com ângulo [[maior que o limite]].", "Resposta: ela sofre reflexões totais seguidas e chega à outra ponta quase sem perda."] },
      { tipo: "ideia", texto: "Na [[dispersão]], a luz branca se separa em cores, do vermelho ao violeta, porque cada cor refrata um pouco diferente. O violeta desvia mais; o vermelho, menos. Acontece no prisma e nas gotas de chuva: é o [[arco-íris]]." },
      { tipo: "atencao", erro: "Achar que a reflexão total acontece com a luz indo do ar para a água.",
        certo: "Só acontece com a luz indo do meio de [[n maior para o de n menor]] (da água para o ar, por exemplo) e acima do ângulo limite." },
      { tipo: "guiado", q: "Um material tem n = 2. A luz, dentro dele, chega à superfície com o ar fazendo 45° com a normal. O que acontece?",
        o: ["Reflete toda (reflexão total)", "Sai para o ar, afastando-se da normal", "Sai para o ar sem desviar", "Sai para o ar, aproximando-se da normal"], a: 0, dica: "Compare 45° com o ângulo limite desse material.",
        x: ["", "Isso aconteceria abaixo do ângulo limite. Aqui 45° passa de L = 30°.", "Sem desvio só se a luz chegasse em cima da normal (0°).", "Indo para um meio de n menor, a luz nunca se aproxima da normal."],
        e: "Isso: L = 30° (sen L = 1/2) e 45° é maior que 30°, então a luz não sai: reflexão total." }
    ],
    resumo: ["Reflexão total: de n maior para n menor, acima do ângulo limite.", "sen L = n menor / n maior.",
      "Fibra óptica: reflexões totais seguidas.", "Dispersão: cada cor refrata diferente (prisma, arco-íris); violeta desvia mais."]
  },
  {
    area: "ln", titulo: "Lentes esféricas", minutos: 6,
    fonte: "https://www.todamateria.com.br/lentes-esfericas/",
    telas: [
      { tipo: "ideia", texto: "No ar, a lente de bordas finas é [[convergente]] (junta os raios, f positivo) e a de bordas grossas é [[divergente]] (espalha os raios, f negativo). A conta é a mesma dos espelhos: [[1/f = 1/p + 1/p']] e A = −p' / p." },
      { tipo: "exemplo", titulo: "Exemplo 1: lente convergente", enunciado: "Uma lente convergente tem f = 20 cm. Um objeto está a 60 cm dela. Como é a imagem?",
        passos: ["1/p' = 1/20 − 1/60 = 3/60 − 1/60 = [[2/60]], então p' = 30 cm (real).", "A = −30 / 60 = −0,5.", "Resposta: real, invertida e com metade do tamanho (como na câmera fotográfica)."] },
      { tipo: "ideia", texto: "A [[vergência]] mede a força da lente: [[V = 1 / f]], com f em metros. A unidade é a [[dioptria]] (di), o \"grau\" dos óculos. Com o objeto entre o foco e a lente convergente, a imagem é virtual, direita e maior: é a lupa." },
      { tipo: "exemplo", titulo: "Exemplo 2: vergência", enunciado: "Qual é a vergência de uma lente convergente de f = 25 cm?",
        passos: ["Em metros: 25 cm = [[0,25 m]].", "V = 1 / 0,25.", "Resposta: V = 4 di (4 graus)."] },
      { tipo: "atencao", erro: "Calcular a vergência com f em centímetros (1 / 25 = 0,04 di).",
        certo: "A dioptria é 1 / metro: passe [[f para metros]] antes de dividir." },
      { tipo: "guiado", q: "Uma lente tem vergência de −2 di. Que lente é essa e qual é a distância focal dela?",
        o: ["Divergente, f = −50 cm", "Convergente, f = 50 cm", "Divergente, f = −2 m", "Divergente, f = −5 cm"], a: 0, dica: "f = 1 / V, em metros; o sinal diz o tipo de lente.",
        x: ["", "Vergência negativa é de lente divergente.", "Você copiou o valor da vergência. A distância focal é o inverso: 1 / 2.", "1 / 2 = 0,5 m, que são 50 cm, não 5 cm."],
        e: "Isso: f = 1 / (−2) = −0,5 m = −50 cm; o sinal negativo indica lente divergente." }
    ],
    resumo: ["Bordas finas: convergente (f > 0). Bordas grossas: divergente (f < 0).", "1/f = 1/p + 1/p' e A = −p' / p.",
      "V = 1 / f, f em metros, em dioptrias (di).", "Lupa: objeto entre o foco e a lente convergente."]
  },
  {
    area: "vi", titulo: "Visão e instrumentos ópticos", minutos: 5,
    fonte: "https://www.infoescola.com/visao/miopia/",
    telas: [
      { tipo: "ideia", texto: "O olho funciona como uma câmera: o [[cristalino]] é uma lente convergente que forma, na [[retina]], uma imagem real e invertida. O cérebro a coloca de pé. O cristalino muda de forma para focalizar perto e longe." },
      { tipo: "ideia", texto: "Na [[miopia]], a imagem se forma antes da retina: a pessoa vê mal de longe. Corrige com lente divergente (grau negativo). Na [[hipermetropia]], a imagem se forma atrás da retina: vê mal de perto; corrige com lente convergente. A [[presbiopia]] (vista cansada) vem com a idade e também usa lente convergente." },
      { tipo: "exemplo", titulo: "Exemplo 1: os óculos", enunciado: "Uma pessoa usa óculos de −2 graus. Que defeito ela tem e qual é a distância focal da lente?",
        passos: ["Grau negativo: lente [[divergente]], que corrige a miopia.", "f = 1 / V = 1 / (−2) = −0,5 m.", "Resposta: miopia; f = −50 cm."] },
      { tipo: "exemplo", titulo: "Exemplo 2: microscópio", enunciado: "Num microscópio, a objetiva aumenta 40 vezes e a ocular aumenta 10 vezes. Qual é o aumento total?",
        passos: ["Duas lentes em sequência: os aumentos [[se multiplicam]].", "A = 40 × 10.", "Resposta: 400 vezes."] },
      { tipo: "atencao", erro: "Dizer que o míope não enxerga de perto.",
        certo: "O míope vê bem de perto e [[mal de longe]]. Quem vê mal de perto é o hipermetrope (ou quem tem vista cansada)." },
      { tipo: "guiado", q: "Um aluno lê bem o caderno, mas vê o quadro embaçado. Qual é o defeito e que lente o corrige?",
        o: ["Miopia, lente divergente", "Miopia, lente convergente", "Hipermetropia, lente convergente", "Hipermetropia, lente divergente"], a: 0, dica: "Ele vê bem de perto e mal de longe.",
        x: ["", "A miopia se corrige com lente divergente: ela afasta a imagem até a retina.", "Na hipermetropia a pessoa vê mal de perto, e o aluno lê bem o caderno.", "Ver mal de longe é miopia, e a hipermetropia não usa lente divergente."],
        e: "Isso: vê mal de longe é miopia; a lente divergente (grau negativo) leva a imagem para a retina." }
    ],
    resumo: ["Cristalino: lente convergente; imagem real e invertida na retina.", "Miopia: vê mal de longe; lente divergente (grau −).",
      "Hipermetropia e presbiopia: veem mal de perto; lente convergente (grau +).", "Lentes em sequência: aumentos se multiplicam."]
  }
];
