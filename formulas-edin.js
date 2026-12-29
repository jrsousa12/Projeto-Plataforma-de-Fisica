/* Fichas de fórmulas de Eletrodinâmica (app-formulas.js). Escrito à mão; física conferida nas páginas da Toda Matéria
   anotadas em cada tema (29/12/2026). Cada fórmula: nome, eq, letras = [símbolo, o que é, unidade], uso.
   [[ ]] destaca; <sub>/<sup> valem. Conferência automática em build/t_formulas.py. */
window.FORMULAS = window.FORMULAS || {};
window.FORMULAS.edin = {
  cr: { fonte: "https://www.todamateria.com.br/corrente-eletrica/", f: [
    { nome: "Corrente elétrica", eq: "i = Q / Δt", letras: [["i", "corrente elétrica", "A (ampère)"], ["Q", "carga que passa", "C (coulomb)"], ["Δt", "intervalo de tempo", "s (segundo)"]],
      uso: "Quanta carga passa por segundo num fio. 1 A = 1 C por segundo." },
    { nome: "Carga de n elétrons", eq: "Q = n · e", letras: [["Q", "carga elétrica", "C (coulomb)"], ["n", "número de elétrons", "sem unidade (é uma contagem)"], ["e", "carga elementar = 1,6 × 10<sup>−19</sup> C", "C (coulomb)"]],
      uso: "Para passar de número de elétrons para carga, ou o contrário. Fonte: todamateria.com.br/carga-eletrica." }
  ] },
  ro: { fonte: "https://www.todamateria.com.br/leis-de-ohm/", f: [
    { nome: "1ª lei de Ohm", eq: "U = R · i", letras: [["U", "tensão (ddp)", "V (volt)"], ["R", "resistência", "Ω (ohm)"], ["i", "corrente", "A (ampère)"]],
      uso: "Liga tensão, resistência e corrente. No resistor ôhmico, R fica constante." }
  ] },
  sg: { fonte: "https://www.todamateria.com.br/leis-de-ohm/", f: [
    { nome: "2ª lei de Ohm", eq: "R = ρ · L / A", letras: [["R", "resistência do fio", "Ω (ohm)"], ["ρ", "resistividade do material", "Ω·m"], ["L", "comprimento do fio", "m (metro)"], ["A", "área da seção (grossura)", "m²"]],
      uso: "Fio mais comprido tem mais resistência; fio mais grosso, menos." }
  ] },
  rs: { fonte: "https://www.todamateria.com.br/associacao-de-resistores/", nota: "Em série a corrente é a mesma em todos; a tensão se divide: U = U<sub>1</sub> + U<sub>2</sub> + ...", f: [
    { nome: "Resistência equivalente em série", eq: "R<sub>eq</sub> = R<sub>1</sub> + R<sub>2</sub> + ...", letras: [["R<sub>eq</sub>", "resistência equivalente", "Ω (ohm)"], ["R<sub>1</sub>, R<sub>2</sub>", "resistências ligadas em série", "Ω (ohm)"]],
      uso: "Resistores um depois do outro, num caminho só: some as resistências." }
  ] },
  rp: { fonte: "https://www.todamateria.com.br/associacao-de-resistores/", nota: "Em paralelo a tensão é a mesma em todos; a corrente se divide: i = i<sub>1</sub> + i<sub>2</sub> + ...", f: [
    { nome: "Resistência equivalente em paralelo", eq: "1/R<sub>eq</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub> + ...", letras: [["R<sub>eq</sub>", "resistência equivalente", "Ω (ohm)"], ["R<sub>1</sub>, R<sub>2</sub>", "resistências ligadas em paralelo", "Ω (ohm)"]],
      uso: "Caso geral: some os inversos e, no fim, inverta o resultado." },
    { nome: "Dois resistores em paralelo", eq: "R<sub>eq</sub> = R<sub>1</sub> · R<sub>2</sub> / (R<sub>1</sub> + R<sub>2</sub>)", letras: [["R<sub>1</sub>, R<sub>2</sub>", "as duas resistências", "Ω (ohm)"]],
      uso: "Atalho para dois resistores: produto dividido pela soma." },
    { nome: "n resistores iguais em paralelo", eq: "R<sub>eq</sub> = R / n", letras: [["R", "resistência de cada um", "Ω (ohm)"], ["n", "quantos resistores", "sem unidade"]],
      uso: "Resistores iguais: divida o valor de um pelo número de resistores." }
  ] },
  rm: { fonte: "https://www.todamateria.com.br/associacao-de-resistores/", nota: "Não há fórmula nova: use as de série e de paralelo por partes. Primeiro troque cada grupo em paralelo pela sua R<sub>eq</sub>; depois some o que ficou em série.", f: [] },
  pe: { fonte: "https://www.todamateria.com.br/potencia-eletrica/", f: [
    { nome: "Potência elétrica", eq: "P = U · i", letras: [["P", "potência", "W (watt)"], ["U", "tensão", "V (volt)"], ["i", "corrente", "A (ampère)"]],
      uso: "Rapidez com que o aparelho transforma energia. 1 W = 1 J por segundo." },
    { nome: "Potência com a resistência e a corrente", eq: "P = R · i<sup>2</sup>", letras: [["R", "resistência", "Ω (ohm)"], ["i", "corrente", "A (ampère)"]],
      uso: "Quando você conhece R e i. A corrente vai ao quadrado." },
    { nome: "Potência com a tensão e a resistência", eq: "P = U<sup>2</sup> / R", letras: [["U", "tensão", "V (volt)"], ["R", "resistência", "Ω (ohm)"]],
      uso: "Quando você conhece U e R. Explica por que um aparelho de 220 V rende menos em 127 V." }
  ] },
  kw: { fonte: "https://www.todamateria.com.br/energia-eletrica/", f: [
    { nome: "Energia consumida", eq: "E = P · Δt", letras: [["E", "energia", "J (joule) ou kWh"], ["P", "potência", "W (em J) ou kW (em kWh)"], ["Δt", "tempo ligado", "s (em J) ou h (em kWh)"]],
      uso: "Para dar kWh, use a potência em kW e o tempo em horas." },
    { nome: "Quilowatt-hora em joules", eq: "1 kWh = 3,6 × 10<sup>6</sup> J", letras: [["kWh", "energia de 1000 W ligados por 1 hora", "unidade da conta de luz"]],
      uso: "Para trocar de unidade: 1000 W × 3600 s = 3 600 000 J. Fonte: todamateria.com.br/potencia-eletrica." },
    { nome: "Custo na conta de luz", eq: "custo = E · tarifa", letras: [["E", "energia consumida", "kWh"], ["tarifa", "preço de 1 kWh", "R$ por kWh"]],
      uso: "Multiplique os kWh gastos pelo preço de cada kWh." }
  ] },
  ej: { fonte: "https://www.todamateria.com.br/efeito-joule/", f: [
    { nome: "Energia dissipada (efeito Joule)", eq: "E = R · i<sup>2</sup> · Δt", letras: [["E", "energia que vira calor", "J (joule)"], ["R", "resistência", "Ω (ohm)"], ["i", "corrente", "A (ampère)"], ["Δt", "tempo", "s (segundo)"]],
      uso: "Calor produzido num resistor. Dobrar a corrente deixa o calor 4 vezes maior." }
  ] },
  ge: { fonte: "https://www.todamateria.com.br/geradores-eletricos/", f: [
    { nome: "Equação do gerador", eq: "U = E − r · i", letras: [["U", "tensão nos terminais", "V (volt)"], ["E", "força eletromotriz (fem)", "V (volt)"], ["r", "resistência interna", "Ω (ohm)"], ["i", "corrente", "A (ampère)"]],
      uso: "Com corrente, parte da tensão fica dentro do gerador; U fica menor que E." },
    { nome: "Corrente de curto-circuito", eq: "i<sub>cc</sub> = E / r", letras: [["i<sub>cc</sub>", "corrente de curto-circuito", "A (ampère)"], ["E", "força eletromotriz", "V (volt)"], ["r", "resistência interna", "Ω (ohm)"]],
      uso: "Terminais ligados por um fio sem resistência (U = 0): a maior corrente possível." }
  ] }
};
