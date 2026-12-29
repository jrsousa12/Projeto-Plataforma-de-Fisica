/* Fichas de fórmulas de Mecânica (app-formulas.js). Escrito à mão; física conferida nas páginas anotadas (29/12/2026).
   Formato e conferência: ver formulas-edin.js e build/t_formulas.py. */
window.FORMULAS = window.FORMULAS || {};
window.FORMULAS.mec = {
  mu: { fonte: "https://www.todamateria.com.br/movimento-uniforme/", f: [
    { nome: "Velocidade média", eq: "v = Δs / Δt", letras: [["v", "velocidade", "m/s"], ["Δs", "deslocamento", "m (metro)"], ["Δt", "intervalo de tempo", "s (segundo)"]],
      uso: "Para passar de km/h para m/s, divida por 3,6." },
    { nome: "Função horária do MU", eq: "s = s<sub>0</sub> + v · t", letras: [["s", "posição no instante t", "m (metro)"], ["s<sub>0</sub>", "posição inicial", "m (metro)"], ["v", "velocidade (constante)", "m/s"], ["t", "tempo", "s (segundo)"]],
      uso: "Velocidade constante: a posição muda o mesmo tanto a cada segundo." }
  ] },
  uv: { fonte: "https://www.todamateria.com.br/movimento-uniformemente-variado/", f: [
    { nome: "Aceleração média", eq: "a = Δv / Δt", letras: [["a", "aceleração", "m/s²"], ["Δv", "variação da velocidade", "m/s"], ["Δt", "intervalo de tempo", "s (segundo)"]],
      uso: "Quanto a velocidade muda a cada segundo." },
    { nome: "Velocidade no MUV", eq: "v = v<sub>0</sub> + a · t", letras: [["v", "velocidade no instante t", "m/s"], ["v<sub>0</sub>", "velocidade inicial", "m/s"], ["a", "aceleração", "m/s²"], ["t", "tempo", "s"]],
      uso: "No gráfico v × t, a inclinação da reta é a aceleração e a área é o deslocamento." },
    { nome: "Posição no MUV", eq: "s = s<sub>0</sub> + v<sub>0</sub> · t + a · t<sup>2</sup> / 2", letras: [["s", "posição", "m"], ["s<sub>0</sub>", "posição inicial", "m"], ["v<sub>0</sub>", "velocidade inicial", "m/s"], ["a", "aceleração", "m/s²"]],
      uso: "Posição quando a velocidade muda por igual a cada segundo." },
    { nome: "Equação de Torricelli", eq: "v<sup>2</sup> = v<sub>0</sub><sup>2</sup> + 2 · a · Δs", letras: [["v", "velocidade final", "m/s"], ["v<sub>0</sub>", "velocidade inicial", "m/s"], ["a", "aceleração", "m/s²"], ["Δs", "deslocamento", "m"]],
      uso: "Quando o problema não fala do tempo." }
  ] },
  ql: { fonte: "https://www.todamateria.com.br/queda-livre/", nota: "Sem resistência do ar, todos os corpos caem com a mesma aceleração g ≈ 10 m/s², seja qual for a massa.", f: [
    { nome: "Velocidade na queda livre", eq: "v = g · t", letras: [["v", "velocidade", "m/s"], ["g", "aceleração da gravidade ≈ 10 m/s²", "m/s²"], ["t", "tempo de queda", "s"]],
      uso: "Corpo largado do repouso." },
    { nome: "Altura da queda", eq: "h = g · t<sup>2</sup> / 2", letras: [["h", "altura percorrida", "m"], ["g", "gravidade", "m/s²"], ["t", "tempo de queda", "s"]],
      uso: "Corpo largado do repouso: a altura cresce com o quadrado do tempo." },
    { nome: "Altura máxima (lançamento vertical)", eq: "h<sub>máx</sub> = v<sub>0</sub><sup>2</sup> / (2 · g)", letras: [["h<sub>máx</sub>", "altura máxima", "m"], ["v<sub>0</sub>", "velocidade de lançamento", "m/s"], ["g", "gravidade", "m/s²"]],
      uso: "No ponto mais alto a velocidade é zero. Tempo de subida: t = v<sub>0</sub> / g. Fonte: todamateria.com.br/lancamento-vertical." }
  ] },
  lo: { fonte: "https://www.todamateria.com.br/lancamento-obliquo/", nota: "Separe o movimento em dois: na horizontal é uniforme (velocidade constante); na vertical é queda livre.", f: [
    { nome: "Lançamento horizontal: alcance", eq: "A = v<sub>0</sub> · t<sub>q</sub>", letras: [["A", "alcance horizontal", "m"], ["v<sub>0</sub>", "velocidade horizontal", "m/s"], ["t<sub>q</sub>", "tempo de queda (o mesmo da queda livre)", "s"]],
      uso: "O tempo de queda só depende da altura, não da velocidade horizontal. Fonte: todamateria.com.br/lancamento-horizontal." },
    { nome: "Componentes da velocidade inicial", eq: "v<sub>x</sub> = v<sub>0</sub> · cos θ ; v<sub>y</sub> = v<sub>0</sub> · sen θ", letras: [["v<sub>0</sub>", "velocidade de lançamento", "m/s"], ["θ", "ângulo com a horizontal", "° (grau)"]],
      uso: "Primeiro passo do lançamento oblíquo." },
    { nome: "Alcance do lançamento oblíquo", eq: "A = v<sub>0</sub><sup>2</sup> · sen(2θ) / g", letras: [["A", "alcance (mesmo nível de saída e chegada)", "m"], ["v<sub>0</sub>", "velocidade de lançamento", "m/s"], ["θ", "ângulo de lançamento", "° (grau)"], ["g", "gravidade", "m/s²"]],
      uso: "Alcance máximo com 45°." }
  ] },
  mc: { fonte: "https://www.todamateria.com.br/movimento-circular/", f: [
    { nome: "Período e frequência", eq: "f = 1 / T", letras: [["f", "frequência (voltas por segundo)", "Hz (hertz)"], ["T", "período (tempo de uma volta)", "s"]],
      uso: "Para rpm: divida por 60 para ter Hz." },
    { nome: "Velocidade escalar", eq: "v = 2π · R / T = ω · R", letras: [["v", "velocidade", "m/s"], ["R", "raio", "m"], ["ω", "velocidade angular = 2π / T", "rad/s"]],
      uso: "Uma volta tem comprimento 2πR." },
    { nome: "Aceleração centrípeta", eq: "a<sub>c</sub> = v<sup>2</sup> / R", letras: [["a<sub>c</sub>", "aceleração centrípeta (aponta para o centro)", "m/s²"], ["v", "velocidade", "m/s"], ["R", "raio", "m"]],
      uso: "Muda só a direção da velocidade. A força resultante para o centro é F = m · a<sub>c</sub>." }
  ] },
  lw: { fonte: "https://www.todamateria.com.br/leis-de-newton/", nota: "1ª lei (inércia): sem força resultante, o corpo fica parado ou em MU. 3ª lei: ação e reação têm mesma intensidade, sentidos opostos e agem em corpos diferentes.", f: [
    { nome: "2ª lei de Newton", eq: "F<sub>R</sub> = m · a", letras: [["F<sub>R</sub>", "força resultante", "N (newton)"], ["m", "massa", "kg"], ["a", "aceleração", "m/s²"]],
      uso: "Some as forças (com sentido) e depois divida pela massa." },
    { nome: "Peso", eq: "P = m · g", letras: [["P", "peso", "N (newton)"], ["m", "massa", "kg"], ["g", "gravidade ≈ 10 m/s²", "m/s²"]],
      uso: "Massa é a quantidade de matéria (kg); peso é força (N)." }
  ] },
  at: { fonte: "https://www.todamateria.com.br/forca-de-atrito/", f: [
    { nome: "Força de atrito", eq: "F<sub>at</sub> = μ · N", letras: [["F<sub>at</sub>", "força de atrito", "N (newton)"], ["μ", "coeficiente de atrito (estático ou dinâmico)", "sem unidade"], ["N", "força normal", "N (newton)"]],
      uso: "O atrito estático máximo é maior que o dinâmico: é mais difícil começar a empurrar." },
    { nome: "Plano inclinado", eq: "P<sub>x</sub> = P · sen θ ; N = P · cos θ", letras: [["P<sub>x</sub>", "parte do peso ao longo da rampa", "N"], ["N", "força normal (sem outras forças)", "N"], ["θ", "inclinação da rampa", "° (grau)"]],
      uso: "Sem atrito, a aceleração na rampa é a = g · sen θ. Fonte: todamateria.com.br/plano-inclinado." }
  ] },
  tb: { fonte: "https://www.todamateria.com.br/trabalho-na-fisica/", f: [
    { nome: "Trabalho de uma força", eq: "τ = F · d · cos θ", letras: [["τ", "trabalho", "J (joule)"], ["F", "força", "N"], ["d", "deslocamento", "m"], ["θ", "ângulo entre força e deslocamento", "° (grau)"]],
      uso: "Força perpendicular ao movimento (θ = 90°) não faz trabalho." },
    { nome: "Potência", eq: "P = τ / Δt", letras: [["P", "potência", "W (watt)"], ["τ", "trabalho (ou energia)", "J"], ["Δt", "tempo", "s"]],
      uso: "Rapidez com que o trabalho é feito. Fonte: todamateria.com.br/potencia." }
  ] },
  en: { fonte: "https://www.todamateria.com.br/energia-mecanica/", f: [
    { nome: "Energia cinética", eq: "E<sub>c</sub> = m · v<sup>2</sup> / 2", letras: [["E<sub>c</sub>", "energia de movimento", "J (joule)"], ["m", "massa", "kg"], ["v", "velocidade", "m/s"]],
      uso: "Dobrar a velocidade deixa a energia 4 vezes maior." },
    { nome: "Energia potencial gravitacional", eq: "E<sub>p</sub> = m · g · h", letras: [["E<sub>p</sub>", "energia de altura", "J"], ["m", "massa", "kg"], ["g", "gravidade", "m/s²"], ["h", "altura", "m"]],
      uso: "Medida a partir de uma altura de referência." },
    { nome: "Energia potencial elástica", eq: "E<sub>el</sub> = k · x<sup>2</sup> / 2", letras: [["k", "constante elástica da mola", "N/m"], ["x", "deformação da mola", "m"]],
      uso: "Energia guardada numa mola esticada ou comprimida." },
    { nome: "Conservação da energia mecânica", eq: "E<sub>m</sub> = E<sub>c</sub> + E<sub>p</sub> = constante", letras: [["E<sub>m</sub>", "energia mecânica", "J (joule)"]],
      uso: "Vale sem atrito: o que se perde de altura vira velocidade." }
  ] },
  qm: { fonte: "https://www.todamateria.com.br/quantidade-de-movimento/", f: [
    { nome: "Quantidade de movimento", eq: "Q = m · v", letras: [["Q", "quantidade de movimento", "kg·m/s"], ["m", "massa", "kg"], ["v", "velocidade", "m/s"]],
      uso: "Em colisões e explosões, a Q total do sistema se conserva." },
    { nome: "Impulso", eq: "I = F · Δt = ΔQ", letras: [["I", "impulso", "N·s"], ["F", "força média", "N"], ["Δt", "tempo de contato", "s"]],
      uso: "Airbag: aumentar o tempo de contato diminui a força. Fonte: todamateria.com.br/impulso." }
  ] },
  gv: { fonte: "https://www.infoescola.com/fisica/lei-da-gravitacao-universal/", f: [
    { nome: "Gravitação universal", eq: "F = G · M · m / d<sup>2</sup>", letras: [["F", "força de atração", "N"], ["G", "constante gravitacional = 6,67 × 10<sup>−11</sup> N·m²/kg²", "N·m²/kg²"], ["M, m", "massas", "kg"], ["d", "distância entre os centros", "m"]],
      uso: "Dobrar a distância deixa a força 4 vezes menor." },
    { nome: "3ª lei de Kepler", eq: "T<sup>2</sup> / R<sup>3</sup> = constante", letras: [["T", "período da órbita", "s (ou anos)"], ["R", "raio médio da órbita", "m (ou UA)"]],
      uso: "Planeta mais longe do Sol leva mais tempo para dar uma volta. Fonte: todamateria.com.br/leis-de-kepler." }
  ] }
};
