/* Fichas de fórmulas de Fluidos (app-formulas.js). Escrito à mão; física conferida nas páginas anotadas (29/12/2026).
   _sem: temas sem fórmula (história). Formato e conferência: ver formulas-edin.js e build/t_formulas.py. */
window.FORMULAS = window.FORMULAS || {};
window.FORMULAS.fluidos = {
  _sem: ["cs"],
  de: { fonte: "https://www.todamateria.com.br/densidade/", f: [
    { nome: "Densidade", eq: "d = m / V", letras: [["d", "densidade (massa específica, se o corpo é maciço)", "kg/m³ ou g/cm³"], ["m", "massa", "kg ou g"], ["V", "volume", "m³ ou cm³"]],
      uso: "Para trocar de unidade: 1 g/cm³ = 1000 kg/m³ (a água vale 1 g/cm³)." }
  ] },
  pr: { fonte: "https://www.todamateria.com.br/pressao-hidrostatica/", f: [
    { nome: "Pressão", eq: "p = F / A", letras: [["p", "pressão", "Pa (pascal) = N/m²"], ["F", "força perpendicular à superfície", "N (newton)"], ["A", "área", "m²"]],
      uso: "A mesma força numa área menor faz pressão maior (faca afiada, salto fino)." },
    { nome: "Pressão hidrostática", eq: "p = d · g · h", letras: [["d", "densidade do líquido", "kg/m³"], ["g", "gravidade ≈ 10 m/s²", "m/s²"], ["h", "profundidade", "m (metro)"]],
      uso: "Pressão da coluna de líquido. Não depende da forma do recipiente." }
  ] },
  pa: { fonte: "https://www.todamateria.com.br/pressao-atmosferica/", f: [
    { nome: "Pressão total (Stevin)", eq: "p = p<sub>atm</sub> + d · g · h", letras: [["p", "pressão no ponto", "Pa"], ["p<sub>atm</sub>", "pressão atmosférica na superfície", "Pa"], ["d · g · h", "pressão da coluna de líquido", "Pa"]],
      uso: "No mergulho, a cada 10 m de água a pressão aumenta cerca de 1 atm. Fonte: todamateria.com.br/teorema-de-stevin." },
    { nome: "Atmosfera padrão", eq: "1 atm = 760 mmHg ; 1 atm ≈ 1,01 × 10<sup>5</sup> Pa", letras: [["atm", "atmosfera (pressão ao nível do mar)", "unidade de pressão"], ["mmHg", "milímetro de mercúrio", "unidade de pressão"]],
      uso: "Para trocar de unidade. Quanto maior a altitude, menor a pressão atmosférica." }
  ] },
  em: { fonte: "https://www.infoescola.com/fisica/empuxo/", f: [
    { nome: "Empuxo (Arquimedes)", eq: "E = d<sub>L</sub> · V<sub>s</sub> · g", letras: [["E", "empuxo", "N (newton)"], ["d<sub>L</sub>", "densidade do líquido", "kg/m³"], ["V<sub>s</sub>", "volume submerso (de líquido deslocado)", "m³"], ["g", "gravidade", "m/s²"]],
      uso: "O empuxo é igual ao peso do líquido deslocado." },
    { nome: "Peso aparente", eq: "P<sub>ap</sub> = P − E", letras: [["P<sub>ap</sub>", "peso aparente", "N (newton)"], ["P", "peso do corpo", "N (newton)"], ["E", "empuxo", "N (newton)"]],
      uso: "Dentro da água o corpo parece mais leve. Se E = P, o corpo flutua em equilíbrio." }
  ] },
  pp: { fonte: "https://www.todamateria.com.br/principio-de-pascal/", f: [
    { nome: "Prensa hidráulica", eq: "F<sub>1</sub> / A<sub>1</sub> = F<sub>2</sub> / A<sub>2</sub>", letras: [["F<sub>1</sub>, F<sub>2</sub>", "forças nos dois êmbolos", "N (newton)"], ["A<sub>1</sub>, A<sub>2</sub>", "áreas dos êmbolos", "m² (as duas na mesma unidade)"]],
      uso: "A pressão se transmite igual: no êmbolo maior, a força fica maior na mesma proporção da área." },
    { nome: "Deslocamento dos êmbolos", eq: "A<sub>1</sub> · x<sub>1</sub> = A<sub>2</sub> · x<sub>2</sub>", letras: [["x<sub>1</sub>, x<sub>2</sub>", "quanto cada êmbolo se move", "m (metro)"], ["A<sub>1</sub>, A<sub>2</sub>", "áreas dos êmbolos", "m²"]],
      uso: "O volume que sai de um lado entra no outro: o êmbolo grande anda menos." }
  ] },
  to: { fonte: "https://www.todamateria.com.br/pressao-atmosferica/", nota: "Torricelli encheu um tubo de mercúrio e o virou numa bacia: ao nível do mar a coluna parou em 76 cm (760 mmHg). Com água, a coluna seria de cerca de 10 m.", f: [
    { nome: "Pressão atmosférica pela coluna", eq: "p<sub>atm</sub> = d · g · h", letras: [["d", "densidade do líquido do tubo (mercúrio: 13 600 kg/m³)", "kg/m³"], ["g", "gravidade", "m/s²"], ["h", "altura da coluna", "m (metro)"]],
      uso: "A pressão do ar equilibra o peso da coluna de líquido." }
  ] }
};
