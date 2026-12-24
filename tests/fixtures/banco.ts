/* Banco de questões de teste usado pelas integrações de caderno, sorteio e perfil. */

export const Q = [
  { id: 'q001', t: 'el', q: 'Pergunta um?', o: ['A1', 'B1'], a: 0, e: 'Explicação 1', c: 0, g: null, n: 1 },
  { id: 'q002', t: 'el', q: 'Pergunta dois?', o: ['A2', 'B2'], a: 1, e: 'Explicação 2', c: 0, g: null, n: 2 },
  { id: 'q003', t: 'co', q: 'Pergunta três (cálculo)?', o: ['A3', 'B3'], a: 0, e: 'Explicação 3', c: 1, g: () => ({ ans: 3 }), n: 1 },
  { id: 'q004', t: 'co', q: 'Pergunta quatro?', o: ['A4', 'B4'], a: 0, e: 'Explicação 4', c: 0, g: null, n: 2 },
  { id: 'q005', t: 'el', q: 'Pergunta cinco?', o: ['A5', 'B5'], a: 0, e: 'Explicação 5', c: 0, g: null, n: 1 },
  { id: 'q006', t: 'el', q: 'Pergunta seis?', o: ['A6', 'B6'], a: 1, e: 'Explicação 6', c: 0, g: null, n: 2 },
  { id: 'q007', t: 'co', q: 'Pergunta sete?', o: ['A7', 'B7'], a: 0, e: 'Explicação 7', c: 0, g: null, n: 1 },
  { id: 'q008', t: 'co', q: 'Pergunta oito?', o: ['A8', 'B8'], a: 0, e: 'Explicação 8', c: 0, g: null, n: 2 },
  { id: 'q009', t: 'el', q: 'Pergunta nove?', o: ['A9', 'B9'], a: 0, e: 'Explicação 9', c: 0, g: null, n: 1 },
  { id: 'q010', t: 'co', q: 'Pergunta dez?', o: ['A10', 'B10'], a: 0, e: 'Explicação 10', c: 0, g: null, n: 2 }
]

export const HI: Record<string, number> = {}
Q.forEach((d, k) => { HI[d.id] = k })

export const TN = { el: 'Eletromagnetismo', co: 'Corrente Elétrica' }
