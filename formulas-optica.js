/* Fichas de fórmulas de Óptica (app-formulas.js). Escrito à mão; física conferida nas páginas anotadas (29/12/2026).
   _sem: temas sem fórmula (história). Formato e conferência: ver formulas-edin.js e build/t_formulas.py. */
window.FORMULAS = window.FORMULAS || {};
window.FORMULAS.optica = {
  _sem: ["cx"],
  fl: { fonte: "https://www.infoescola.com/fisica/camara-escura/", nota: "Princípios: a luz anda em linha reta num meio homogêneo; raios que se cruzam não se atrapalham; o caminho da luz pode ser percorrido ao contrário.", f: [
    { nome: "Câmara escura", eq: "i / o = p' / p", letras: [["i", "altura da imagem", "m (ou cm)"], ["o", "altura do objeto", "m (ou cm)"], ["p'", "profundidade da câmara", "m (ou cm)"], ["p", "distância do objeto ao furo", "m (ou cm)"]],
      uso: "Semelhança de triângulos. Use a mesma unidade dos dois lados. A imagem sai invertida." }
  ] },
  ep: { fonte: "https://www.todamateria.com.br/espelhos-planos/", nota: "Imagem virtual, do mesmo tamanho e à mesma distância do espelho que o objeto; direita e esquerda trocadas.", f: [
    { nome: "Número de imagens entre dois espelhos", eq: "N = 360° / α − 1", letras: [["N", "número de imagens", "sem unidade"], ["α", "ângulo entre os espelhos", "° (grau)"]],
      uso: "Espelhos a 90° formam 3 imagens." },
    { nome: "Rotação do espelho", eq: "Δ = 2 · α", letras: [["Δ", "quanto o raio refletido gira", "° (grau)"], ["α", "quanto o espelho gira", "° (grau)"]],
      uso: "Girar o espelho de um ângulo faz o raio refletido girar o dobro." }
  ] },
  ee: { fonte: "https://www.todamateria.com.br/espelhos-esfericos/", f: [
    { nome: "Distância focal", eq: "f = R / 2", letras: [["f", "distância focal", "m (ou cm)"], ["R", "raio de curvatura", "m (ou cm)"]],
      uso: "Côncavo: f positivo. Convexo: f negativo." },
    { nome: "Equação de Gauss", eq: "1/f = 1/p + 1/p'", letras: [["p", "distância do objeto ao espelho", "m (ou cm)"], ["p'", "distância da imagem (+ real, − virtual)", "m (ou cm)"], ["f", "distância focal", "m (ou cm)"]],
      uso: "Para achar onde a imagem se forma. Todas as distâncias na mesma unidade." },
    { nome: "Aumento linear", eq: "A = i / o = −p' / p", letras: [["A", "aumento", "sem unidade"], ["i", "tamanho da imagem", "m (ou cm)"], ["o", "tamanho do objeto", "m (ou cm)"]],
      uso: "A negativo: imagem invertida. |A| > 1: imagem maior." }
  ] },
  rf: { fonte: "https://www.todamateria.com.br/refracao-da-luz/", f: [
    { nome: "Índice de refração", eq: "n = c / v", letras: [["n", "índice de refração absoluto", "sem unidade"], ["c", "velocidade da luz no vácuo = 3 × 10<sup>8</sup> m/s", "m/s"], ["v", "velocidade da luz no meio", "m/s"]],
      uso: "Quanto maior n, mais devagar a luz anda no meio." },
    { nome: "Lei de Snell", eq: "n<sub>1</sub> · sen θ<sub>1</sub> = n<sub>2</sub> · sen θ<sub>2</sub>", letras: [["n<sub>1</sub>, n<sub>2</sub>", "índices dos dois meios", "sem unidade"], ["θ<sub>1</sub>, θ<sub>2</sub>", "ângulos com a normal", "° (grau)"]],
      uso: "Indo para um meio de n maior, o raio se aproxima da normal. Fonte: infoescola.com/fisica/lei-de-snell-descartes." }
  ] },
  rt: { fonte: "https://www.todamateria.com.br/dispersao-da-luz/", nota: "Reflexão total: só quando a luz vai do meio de n maior para o de n menor e o ângulo passa do limite (fibra óptica). Dispersão: cada cor refrata diferente (prisma, arco-íris).", f: [
    { nome: "Ângulo limite", eq: "sen L = n<sub>menor</sub> / n<sub>maior</sub>", letras: [["L", "ângulo limite (com a normal)", "° (grau)"], ["n<sub>menor</sub>", "índice do meio para onde a luz iria", "sem unidade"], ["n<sub>maior</sub>", "índice do meio onde a luz está", "sem unidade"]],
      uso: "Ângulo de incidência maior que L: a luz não sai, reflete toda. Vem da lei de Snell com θ<sub>2</sub> = 90°." }
  ] },
  ln: { fonte: "https://www.todamateria.com.br/lentes-esfericas/", f: [
    { nome: "Equação de Gauss (lentes)", eq: "1/f = 1/p + 1/p'", letras: [["f", "distância focal (+ convergente, − divergente)", "m"], ["p", "distância do objeto", "m"], ["p'", "distância da imagem (+ real, − virtual)", "m"]],
      uso: "Mesma equação dos espelhos; o aumento também é A = −p' / p." },
    { nome: "Vergência (potência da lente)", eq: "V = 1 / f", letras: [["V", "vergência", "di (dioptria) = 1/m"], ["f", "distância focal", "m (precisa estar em metros)"]],
      uso: "O \"grau\" dos óculos: 2 graus = 2 di, f = 0,5 m." }
  ] },
  vi: { fonte: "https://www.todamateria.com.br/lentes-esfericas/", nota: "Miopia: imagem antes da retina, corrige com lente divergente. Hipermetropia e presbiopia: imagem depois da retina, corrige com lente convergente.", f: [
    { nome: "Grau dos óculos", eq: "V = 1 / f", letras: [["V", "vergência da lente (o \"grau\")", "di (dioptria)"], ["f", "distância focal, em metros", "m"]],
      uso: "Grau negativo: lente divergente (miopia). Positivo: convergente." },
    { nome: "Aumento de duas lentes", eq: "A = A<sub>1</sub> · A<sub>2</sub>", letras: [["A<sub>1</sub>, A<sub>2</sub>", "aumentos da objetiva e da ocular", "sem unidade"]],
      uso: "Microscópio: o aumento total é o produto dos aumentos." }
  ] }
};
