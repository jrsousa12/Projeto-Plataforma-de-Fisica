import { describe, it, expect } from 'vitest'

/* painel-professor/painel-calculo.js: contas do painel (funções puras). */
await import('../../painel-professor/painel-calculo.js')
const C = (window as any).PainelCalculo

const DIA = 864e5
const AGORA = Date.UTC(2027, 2, 1)
const QZ = [
  { id: 'mec', nome: 'Mecânica', letra: 'm' },
  { id: 'eletro', nome: 'Eletrostática', letra: 'q' },
]
/* aluno com n respostas, a acertos, última há d dias, tudo na questão m001 */
function aluno(n: number, a: number, d: number, extra: any = {}) {
  return { perfil: { m001: [n, a, AGORA - d * DIA], ...extra }, q: {} }
}

describe('resumoAluno', () => {
  it('40% de acertos → atenção', () => {
    const r = C.resumoAluno(aluno(10, 4, 1), QZ, AGORA)
    expect(r.resp).toBe(10)
    expect(r.acertos).toBe(4)
    expect(r.pc).toBe(40)
    expect(r.atencao).toBe(true)
  })
  it('80% mas 8 dias sem estudar → atenção; 2 dias → não', () => {
    expect(C.resumoAluno(aluno(10, 8, 8), QZ, AGORA).atencao).toBe(true)
    expect(C.resumoAluno(aluno(10, 8, 2), QZ, AGORA).atencao).toBe(false)
  })
  it('sem respostas → pc null e sem atenção', () => {
    const r = C.resumoAluno({ perfil: {}, q: {} }, QZ, AGORA)
    expect(r.pc).toBe(null)
    expect(r.atencao).toBe(false)
  })
  it('dados sem perfil não quebram', () => {
    expect(C.resumoAluno({}, QZ, AGORA).resp).toBe(0)
    expect(C.resumoAluno(null, QZ, AGORA).resp).toBe(0)
  })
  it('porQuiz pela 1ª letra do id', () => {
    const r = C.resumoAluno(aluno(4, 2, 1, { q005: [2, 2, AGORA] }), QZ, AGORA)
    expect(r.porQuiz.mec).toEqual({ resp: 4, acertos: 2, pc: 50 })
    expect(r.porQuiz.eletro).toEqual({ resp: 2, acertos: 2, pc: 100 })
  })
  it('última atividade considera as rodadas (hist) e semanas tem 8 itens', () => {
    const d = { perfil: { m001: [1, 1, AGORA - 30 * DIA] }, q: { 'mec:': { hist: [{ d: AGORA - DIA, a: 1, s: 5, n: 5 }] } } }
    const r = C.resumoAluno(d, QZ, AGORA)
    expect(r.ultima).toBe(AGORA - DIA)
    expect(r.semanas.length).toBe(8)
    expect(r.semanas[7].rodadas).toBe(1)
  })
})

describe('resumoTurma', () => {
  it('código sem documento → ainda não entrou, fora das contas', () => {
    const t = C.resumoTurma(['AAAA-AAAA', 'BBBB-BBBB'], { 'AAAA-AAAA': { dados: aluno(10, 4, 1) } }, QZ, AGORA)
    expect(t.linhas[1]).toEqual({ codigo: 'BBBB-BBBB', entrou: false, resumo: null })
    expect(t.porQuiz.mec).toEqual({ resp: 10, acertos: 4, pc: 40 })
    expect(t.atencao).toEqual(['AAAA-AAAA'])
  })
})

describe('maisErradas', () => {
  it('ordena por erros, acha a errada mais marcada e limita a 10', () => {
    const d1 = { perfil: { m001: [5, 1, 0, { 0: 1, 1: 3, 2: 1 }], m002: [5, 4, 0] } }
    const d2 = { perfil: { m001: [1, 0, 0, { 1: 1 }] } }
    const r = C.maisErradas([d1, d2], 10, (id: string) => (id === 'm001' ? 0 : undefined))
    expect(r[0]).toEqual({ id: 'm001', tent: 6, erros: 5, letraMaisEscolhida: 1 })
    expect(r[1].letraMaisEscolhida).toBe(null)
    const muitos: any = { perfil: {} }
    for (let i = 0; i < 15; i++) muitos.perfil['m1' + i] = [2, 0, 0]
    expect(C.maisErradas([muitos]).length).toBe(10)
  })
  it('questão sem erro fica de fora', () => {
    expect(C.maisErradas([{ perfil: { m001: [3, 3, 0] } }])).toEqual([])
  })
})

describe('csvTurma', () => {
  it('BOM, ponto e vírgula e quem não entrou', () => {
    const t = C.resumoTurma(['AAAA-AAAA', 'BBBB-BBBB'], { 'AAAA-AAAA': { dados: aluno(10, 4, 1) } }, QZ, AGORA)
    const csv = C.csvTurma('1º A', t, QZ)
    expect(csv.charCodeAt(0)).toBe(0xfeff)
    const linhas = csv.slice(1).split('\r\n')
    expect(linhas[0]).toBe('Código;Situação;Respondidas;% acertos;Última atividade;Mecânica;Eletrostática')
    expect(linhas[1].startsWith('AAAA-AAAA;Precisa de atenção;10;40;')).toBe(true)
    expect(linhas[2]).toBe('BBBB-BBBB;Ainda não entrou;;;;;')
  })
})
