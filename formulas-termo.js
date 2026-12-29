/* Fichas de fórmulas de Termologia (app-formulas.js). Escrito à mão; física conferida nas páginas anotadas (29/12/2026).
   _sem: temas sem fórmula (história). Formato e conferência: ver formulas-edin.js e build/t_formulas.py. */
window.FORMULAS = window.FORMULAS || {};
window.FORMULAS.termo = {
  _sem: ["ct"],
  tm: { fonte: "https://www.todamateria.com.br/escalas-termometricas/", f: [
    { nome: "Celsius e Fahrenheit", eq: "T<sub>C</sub> / 5 = (T<sub>F</sub> − 32) / 9", letras: [["T<sub>C</sub>", "temperatura em Celsius", "°C"], ["T<sub>F</sub>", "temperatura em Fahrenheit", "°F"]],
      uso: "Água: congela a 0 °C = 32 °F e ferve a 100 °C = 212 °F." },
    { nome: "Celsius e Kelvin", eq: "T<sub>K</sub> = T<sub>C</sub> + 273", letras: [["T<sub>K</sub>", "temperatura absoluta", "K (kelvin)"], ["T<sub>C</sub>", "temperatura em Celsius", "°C"]],
      uso: "Kelvin não tem valor negativo: 0 K é o zero absoluto. Uma variação de 1 °C = 1 K." }
  ] },
  dl: { fonte: "https://www.todamateria.com.br/dilatacao-termica/", f: [
    { nome: "Dilatação linear", eq: "ΔL = L<sub>0</sub> · α · ΔT", letras: [["ΔL", "quanto o comprimento aumenta", "m"], ["L<sub>0</sub>", "comprimento inicial", "m"], ["α", "coeficiente de dilatação linear", "°C<sup>−1</sup>"], ["ΔT", "variação de temperatura", "°C"]],
      uso: "Trilhos e pontes têm juntas por causa disso." },
    { nome: "Dilatação superficial e volumétrica", eq: "ΔA = A<sub>0</sub> · β · ΔT ; ΔV = V<sub>0</sub> · γ · ΔT", letras: [["β", "coeficiente superficial = 2α", "°C<sup>−1</sup>"], ["γ", "coeficiente volumétrico = 3α", "°C<sup>−1</sup>"], ["A<sub>0</sub>, V<sub>0</sub>", "área e volume iniciais", "m², m³"]],
      uso: "Mesma ideia da linear, com área ou volume." }
  ] },
  cl: { fonte: "https://www.todamateria.com.br/calorimetria/", f: [
    { nome: "Calor sensível", eq: "Q = m · c · ΔT", letras: [["Q", "calor", "cal ou J"], ["m", "massa", "g (ou kg)"], ["c", "calor específico (água: 1 cal/g·°C)", "cal/g·°C"], ["ΔT", "variação de temperatura", "°C"]],
      uso: "Calor que muda a temperatura, sem mudar o estado. 1 cal ≈ 4,2 J. Fonte: todamateria.com.br/calor-sensivel." },
    { nome: "Capacidade térmica", eq: "C = m · c = Q / ΔT", letras: [["C", "capacidade térmica", "cal/°C"], ["m", "massa", "g"], ["c", "calor específico", "cal/g·°C"]],
      uso: "Quanto calor o corpo inteiro precisa para subir 1 °C." },
    { nome: "Trocas de calor", eq: "Q<sub>1</sub> + Q<sub>2</sub> + ... = 0", letras: [["Q<sub>1</sub>, Q<sub>2</sub>", "calor de cada corpo (+ recebe, − cede)", "cal ou J"]],
      uso: "Sistema isolado: o calor que um cede, o outro recebe; até o equilíbrio térmico." }
  ] },
  me: { fonte: "https://www.todamateria.com.br/calor-latente/", nota: "Durante a mudança de estado (fusão, ebulição...), a temperatura fica constante.", f: [
    { nome: "Calor latente", eq: "Q = m · L", letras: [["Q", "calor", "cal ou J"], ["m", "massa", "g"], ["L", "calor latente (gelo: 80 cal/g)", "cal/g"]],
      uso: "Calor que muda o estado, sem mudar a temperatura." }
  ] },
  pc: { fonte: "https://www.todamateria.com.br/propagacao-de-calor/", nota: "Condução: de partícula em partícula (sólidos). Convecção: correntes no fluido (líquidos e gases). Irradiação: por ondas, até no vácuo (Sol).", f: [
    { nome: "Fluxo de calor", eq: "φ = Q / Δt", letras: [["φ", "fluxo de calor", "W (= J/s) ou cal/s"], ["Q", "calor", "J ou cal"], ["Δt", "tempo", "s"]],
      uso: "Quanto calor passa por segundo. Fonte: todamateria.com.br/calorimetria." },
    { nome: "Condução (lei de Fourier)", eq: "φ = k · A · ΔT / e", letras: [["k", "condutividade térmica do material", "W/(m·°C)"], ["A", "área", "m²"], ["ΔT", "diferença de temperatura", "°C"], ["e", "espessura", "m"]],
      uso: "Parede mais grossa ou material isolante (k pequeno): passa menos calor. Fonte: todamateria.com.br/conducao-termica." }
  ] }
};
