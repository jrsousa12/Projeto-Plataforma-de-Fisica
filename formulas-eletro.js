/* Fichas de fórmulas de Eletrostática (app-formulas.js). Escrito à mão; física conferida nas páginas anotadas (29/12/2026).
   _sem: temas sem fórmula (história). Formato e conferência: ver formulas-edin.js e build/t_formulas.py. */
window.FORMULAS = window.FORMULAS || {};
window.FORMULAS.eletro = {
  _sem: ["ce"],
  el: { fonte: "https://www.infoescola.com/fisica/eletrizacao/", nota: "A carga total se conserva: a soma das cargas antes é igual à soma depois.", f: [
    { nome: "Carga de n elétrons", eq: "Q = n · e", letras: [["Q", "carga elétrica", "C (coulomb)"], ["n", "elétrons a mais ou a menos", "sem unidade"], ["e", "carga elementar = 1,6 × 10<sup>−19</sup> C", "C (coulomb)"]],
      uso: "Corpo com elétrons a mais fica negativo; com elétrons a menos, positivo." },
    { nome: "Contato entre esferas iguais", eq: "Q' = (Q<sub>1</sub> + Q<sub>2</sub>) / 2", letras: [["Q'", "carga de cada esfera depois", "C (coulomb)"], ["Q<sub>1</sub>, Q<sub>2</sub>", "cargas antes do contato", "C (coulomb)"]],
      uso: "Esferas condutoras iguais dividem a carga total ao meio." }
  ] },
  co: { fonte: "https://www.todamateria.com.br/lei-de-coulomb/", f: [
    { nome: "Lei de Coulomb", eq: "F = k · |Q<sub>1</sub>| · |Q<sub>2</sub>| / d<sup>2</sup>", letras: [["F", "força entre as cargas", "N (newton)"], ["k", "constante eletrostática = 9 × 10<sup>9</sup> N·m²/C² (vácuo)", "N·m²/C²"], ["Q<sub>1</sub>, Q<sub>2</sub>", "cargas", "C (coulomb)"], ["d", "distância entre as cargas", "m (metro)"]],
      uso: "Dobrar a distância deixa a força 4 vezes menor. Sinais iguais se repelem; opostos se atraem." }
  ] },
  ca: { fonte: "https://www.todamateria.com.br/campo-eletrico/", f: [
    { nome: "Campo elétrico", eq: "E = F / |q|", letras: [["E", "campo elétrico", "N/C"], ["F", "força sobre a carga de prova", "N (newton)"], ["q", "carga de prova", "C (coulomb)"]],
      uso: "Força que cada coulomb sente naquele ponto." },
    { nome: "Campo de uma carga puntiforme", eq: "E = k · |Q| / d<sup>2</sup>", letras: [["Q", "carga que cria o campo", "C (coulomb)"], ["d", "distância até o ponto", "m (metro)"], ["k", "9 × 10<sup>9</sup> N·m²/C²", "N·m²/C²"]],
      uso: "O campo aponta para fora da carga positiva e para dentro da negativa." }
  ] },
  po: { fonte: "https://www.todamateria.com.br/potencial-eletrico/", f: [
    { nome: "Potencial de uma carga puntiforme", eq: "V = k · Q / d", letras: [["V", "potencial elétrico", "V (volt)"], ["Q", "carga (com sinal)", "C (coulomb)"], ["d", "distância", "m (metro)"]],
      uso: "Diferente do campo, o potencial leva o sinal da carga e soma como número." },
    { nome: "Trabalho da força elétrica", eq: "τ = q · (V<sub>A</sub> − V<sub>B</sub>)", letras: [["τ", "trabalho de A até B", "J (joule)"], ["q", "carga levada", "C (coulomb)"], ["V<sub>A</sub> − V<sub>B</sub>", "diferença de potencial (ddp)", "V (volt)"]],
      uso: "O trabalho não depende do caminho, só dos potenciais de partida e chegada." }
  ] },
  eq: { fonte: "https://www.todamateria.com.br/gaiola-de-faraday/", nota: "Condutor em equilíbrio: as cargas ficam na superfície externa, o campo elétrico no interior é nulo e o potencial é o mesmo em todos os pontos (por isso a gaiola de Faraday protege quem está dentro).", f: [
    { nome: "Potencial de uma esfera condutora", eq: "V = k · Q / R", letras: [["V", "potencial na superfície e no interior", "V (volt)"], ["Q", "carga da esfera", "C (coulomb)"], ["R", "raio da esfera", "m (metro)"]],
      uso: "Dentro da esfera o potencial é igual ao da superfície." }
  ] },
  di: { fonte: "https://www.todamateria.com.br/eletrostatica/", nota: "Nas pontas de um condutor a carga se acumula mais (poder das pontas); é por isso que o para-raios é pontudo.", f: [
    { nome: "Densidade superficial de carga", eq: "σ = Q / A", letras: [["σ", "densidade superficial de carga", "C/m²"], ["Q", "carga na superfície", "C (coulomb)"], ["A", "área da superfície", "m²"]],
      uso: "Quanta carga há em cada metro quadrado da superfície. Na esfera, A = 4πR²." }
  ] },
  cp: { fonte: "https://www.todamateria.com.br/capacitores/", f: [
    { nome: "Capacitância", eq: "C = Q / U", letras: [["C", "capacitância", "F (farad)"], ["Q", "carga armazenada", "C (coulomb)"], ["U", "tensão entre as placas", "V (volt)"]],
      uso: "Quanta carga o capacitor guarda por volt." },
    { nome: "Energia armazenada", eq: "E = Q · U / 2 = C · U<sup>2</sup> / 2", letras: [["E", "energia", "J (joule)"], ["C", "capacitância", "F (farad)"], ["U", "tensão", "V (volt)"]],
      uso: "Energia guardada no campo elétrico entre as placas." },
    { nome: "Capacitores em paralelo", eq: "C<sub>eq</sub> = C<sub>1</sub> + C<sub>2</sub> + ...", letras: [["C<sub>eq</sub>", "capacitância equivalente", "F (farad)"]],
      uso: "Em paralelo a tensão é a mesma: some as capacitâncias." },
    { nome: "Capacitores em série", eq: "1/C<sub>eq</sub> = 1/C<sub>1</sub> + 1/C<sub>2</sub> + ...", letras: [["C<sub>eq</sub>", "capacitância equivalente", "F (farad)"]],
      uso: "Em série a carga é a mesma: some os inversos (o contrário dos resistores)." }
  ] }
};
