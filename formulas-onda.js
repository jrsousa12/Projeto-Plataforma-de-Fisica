/* Fichas de fórmulas de Ondulatória e Acústica (app-formulas.js). Escrito à mão; física conferida nas páginas anotadas (29/12/2026).
   _sem: temas sem fórmula (história). Formato e conferência: ver formulas-edin.js e build/t_formulas.py. */
window.FORMULAS = window.FORMULAS || {};
window.FORMULAS.onda = {
  _sem: ["cn"],
  on: { fonte: "https://www.todamateria.com.br/ondas/", f: [
    { nome: "Equação fundamental da onda", eq: "v = λ · f", letras: [["v", "velocidade da onda", "m/s"], ["λ", "comprimento de onda", "m (metro)"], ["f", "frequência", "Hz (hertz)"]],
      uso: "Vale para qualquer onda. Ao mudar de meio, a frequência não muda; mudam v e λ." },
    { nome: "Período", eq: "T = 1 / f", letras: [["T", "período (tempo de uma oscilação)", "s"], ["f", "frequência", "Hz"]],
      uso: "Frequência é quantas oscilações por segundo; período é quanto dura uma." }
  ] },
  vs: { fonte: "https://www.todamateria.com.br/velocidade-do-som/", nota: "O som precisa de um meio: não se propaga no vácuo. Em geral é mais rápido nos sólidos, depois nos líquidos e mais lento nos gases (no ar, cerca de 340 m/s).", f: [
    { nome: "Distância percorrida pelo som", eq: "d = v · t", letras: [["d", "distância", "m"], ["v", "velocidade do som (ar ≈ 340 m/s)", "m/s"], ["t", "tempo", "s"]],
      uso: "Ex.: distância de um raio: conte os segundos entre o clarão e o trovão." }
  ] },
  qs: { fonte: "https://www.todamateria.com.br/acustica/", nota: "Altura: grave ou agudo (depende da frequência). Intensidade: forte ou fraco (depende da amplitude, medida em dB). Timbre: o que diferencia instrumentos tocando a mesma nota (forma da onda).", f: [] },
  db: { fonte: "https://www.infoescola.com/fisica/ondas-sonoras/", f: [
    { nome: "Intensidade sonora", eq: "I = P / A", letras: [["I", "intensidade", "W/m²"], ["P", "potência da fonte", "W (watt)"], ["A", "área atingida", "m²"]],
      uso: "Longe da fonte, a mesma potência se espalha numa área maior: o som fica mais fraco." },
    { nome: "Nível sonoro em decibéis", eq: "β = 10 · log (I / I<sub>0</sub>)", letras: [["β", "nível sonoro", "dB (decibel)"], ["I", "intensidade do som", "W/m²"], ["I<sub>0</sub>", "limiar da audição = 10<sup>−12</sup> W/m²", "W/m²"]],
      uso: "Cada +10 dB = intensidade 10 vezes maior." }
  ] },
  ec: { fonte: "https://www.todamateria.com.br/ondas-sonoras/", nota: "Nosso ouvido separa dois sons só se chegarem com 0,1 s de diferença ou mais. Menos que isso: reforço ou reverberação. Ida e volta em 0,1 s dá cerca de 17 m até o obstáculo.", f: [
    { nome: "Distância até o obstáculo (eco)", eq: "d = v · t / 2", letras: [["d", "distância até o obstáculo", "m"], ["v", "velocidade do som", "m/s"], ["t", "tempo de ida e volta", "s"]],
      uso: "Divida por 2: o som vai e volta. É assim que funciona o sonar." }
  ] },
  fn: { fonte: "https://www.todamateria.com.br/interferencia-de-ondas/", nota: "Reflexão: a onda volta. Refração: muda de meio e de velocidade. Difração: contorna obstáculos. Interferência: ondas se somam (construtiva) ou se anulam (destrutiva).", f: [
    { nome: "Refração de uma onda", eq: "v<sub>1</sub> / λ<sub>1</sub> = v<sub>2</sub> / λ<sub>2</sub>", letras: [["v<sub>1</sub>, v<sub>2</sub>", "velocidades nos dois meios", "m/s"], ["λ<sub>1</sub>, λ<sub>2</sub>", "comprimentos de onda nos dois meios", "m"]],
      uso: "Vem de v = λ · f com a mesma frequência nos dois meios." }
  ] },
  dp: { fonte: "https://www.todamateria.com.br/efeito-doppler/", f: [
    { nome: "Efeito Doppler", eq: "f' = f · (v ± v<sub>o</sub>) / (v ∓ v<sub>f</sub>)", letras: [["f'", "frequência percebida", "Hz"], ["f", "frequência emitida", "Hz"], ["v", "velocidade do som", "m/s"], ["v<sub>o</sub>, v<sub>f</sub>", "velocidades do observador e da fonte", "m/s"]],
      uso: "Aproximando: + em cima e − embaixo (som mais agudo). Afastando: − em cima e + embaixo." }
  ] },
  oe: { fonte: "https://www.todamateria.com.br/ondas-estacionarias/", nota: "Onda estacionária: duas ondas iguais em sentidos opostos. Os nós ficam parados; os ventres vibram ao máximo.", f: [
    { nome: "Distância entre nós", eq: "d = λ / 2", letras: [["d", "distância entre dois nós vizinhos (ou dois ventres)", "m"], ["λ", "comprimento de onda", "m"]],
      uso: "Entre um nó e o ventre vizinho a distância é λ / 4." }
  ] },
  cv: { fonte: "https://www.todamateria.com.br/ondas-estacionarias/", f: [
    { nome: "Comprimento de onda na corda", eq: "λ<sub>n</sub> = 2L / n", letras: [["λ<sub>n</sub>", "comprimento de onda do harmônico n", "m"], ["L", "comprimento da corda", "m"], ["n", "número do harmônico (1, 2, 3...) = nº de ventres", "sem unidade"]],
      uso: "Corda presa nas duas pontas: as pontas são nós." },
    { nome: "Frequências da corda", eq: "f<sub>n</sub> = n · v / (2L)", letras: [["f<sub>n</sub>", "frequência do harmônico n", "Hz"], ["v", "velocidade da onda na corda", "m/s"], ["L", "comprimento da corda", "m"]],
      uso: "O 2º harmônico tem o dobro da frequência do 1º (fundamental)." }
  ] },
  ts: { fonte: "https://www.todamateria.com.br/ondas-estacionarias/", f: [
    { nome: "Tubo aberto", eq: "f<sub>n</sub> = n · v / (2L)", letras: [["f<sub>n</sub>", "frequência do harmônico n", "Hz"], ["n", "1, 2, 3... (todos os harmônicos)", "sem unidade"], ["v", "velocidade do som", "m/s"], ["L", "comprimento do tubo", "m"]],
      uso: "Aberto nas duas pontas: ventre nas duas extremidades." },
    { nome: "Tubo fechado", eq: "f<sub>n</sub> = n · v / (4L)", letras: [["n", "1, 3, 5... (só os ímpares)", "sem unidade"], ["v", "velocidade do som", "m/s"], ["L", "comprimento do tubo", "m"]],
      uso: "Uma ponta fechada (nó): a fundamental é metade da do tubo aberto de mesmo tamanho." }
  ] }
};
