import { describe, it, expect, beforeEach } from 'vitest'

/* Contas puras da véspera da prova (app-vespera.js) e da revisão espaçada (app-espacada.js).
   Os testes de navegador (t_vespera.py, t_espacada.py) seguem cuidando das telas; aqui ficam as regras,
   que rodam em segundos. */

await import('../../app-vespera.js')
await import('../../app-espacada.js')
const V = (window as any).Vespera
const E = (window as any).Espacada
const semSorte = () => 0.5

describe('Vespera - dias e fase', () => {
  it('faltam conta os dias, negativo se já passou, e atravessa o mês', () => {
    expect(V.faltam('2026-12-30', '2027-01-02')).toBe(3)
    expect(V.faltam('2026-12-30', '2026-12-30')).toBe(0)
    expect(V.faltam('2026-12-30', '2026-12-29')).toBe(-1)
  })
  it('fase: sem prova marcar; longe; até 3 dias véspera; prova passada volta a marcar', () => {
    expect(V.fase(null, '2026-12-30')).toBe('marcar')
    expect(V.fase({}, '2026-12-30')).toBe('marcar')
    expect(V.fase({ data: '2027-01-10' }, '2026-12-30')).toBe('longe')
    expect(V.fase({ data: '2027-01-02' }, '2026-12-30')).toBe('vespera')
    expect(V.fase({ data: '2026-12-30' }, '2026-12-30')).toBe('vespera')
    expect(V.fase({ data: '2026-12-29' }, '2026-12-30')).toBe('marcar')
    expect(V.PERTO).toBe(3)
  })
})

describe('Vespera - treino dos erros', () => {
  const banco = [
    { id: 'a', t: 'x' }, { id: 'b', t: 'x' }, { id: 'c', t: 'x' }, { id: 'd', t: 'x' },
    { id: 'e', t: 'y' }, { id: 'f', t: 'z' },
  ]
  const base = { banco, temas: ['x', 'y'], hoje: '2026-12-30', rand: semSorte, dominio: () => ({ p: 50 }) }
  it('ordem: vencida na revisão, errada, nunca vista, já acertada; só temas da prova', () => {
    const r = V.treino({ ...base,
      fila: { d: [1, '2026-12-29'], c: [1, '2027-01-05'] },
      perfil: { a: [2, 2], b: [3, 1], c: [1, 1] } })
    expect(r.map((i: number) => banco[i].id)).toEqual(['d', 'b', 'e', 'a', 'c'])
  })
  it('vencidas: a mais atrasada primeiro; nunca vistas: tema de menor acerto primeiro', () => {
    const r = V.treino({ ...base, temas: ['x', 'y'],
      fila: { a: [1, '2026-12-28'], b: [3, '2026-12-20'] },
      dominio: (t: string) => (t === 'y' ? { p: 10 } : { p: 90 }) })
    expect(r.slice(0, 2).map((i: number) => banco[i].id)).toEqual(['b', 'a'])
    expect(banco[r[2]].id).toBe('e')
  })
  it('no máximo 10 questões', () => {
    const grande = Array.from({ length: 30 }, (_, k) => ({ id: 'q' + k, t: 'x' }))
    expect(V.treino({ banco: grande, temas: ['x'], hoje: '2026-12-30', dominio: () => null })).toHaveLength(10)
  })
})

describe('Vespera - simulado curto', () => {
  it('10 questões, do fácil ao difícil, sem repetir', () => {
    const banco = Array.from({ length: 15 }, (_, k) => ({ id: 'q' + k, t: 'x', n: (k % 3) + 1 }))
    const r = V.simulado({ banco, temas: ['x'], rand: Math.random })
    expect(r).toHaveLength(10)
    expect(new Set(r).size).toBe(10)
    const niveis = r.map((i: number) => banco[i].n)
    expect(niveis).toEqual([...niveis].sort())
  })
  it('poucas questões: usa as que houver; nível ausente conta como médio', () => {
    const banco = [{ id: 'a', t: 'x', n: 3 }, { id: 'b', t: 'x' }, { id: 'c', t: 'y', n: 1 }]
    const r = V.simulado({ banco, temas: ['x'] })
    expect(r.map((i: number) => banco[i].id)).toEqual(['b', 'a'])
  })
})

describe('Espacada - fila de revisão', () => {
  beforeEach(() => localStorage.clear())
  it('somar atravessa mês e ano', () => {
    expect(E.somar('2026-12-30', 3)).toBe('2027-01-02')
    expect(E.somar('2026-02-27', 2)).toBe('2026-03-01')
  })
  it('errou entra com 1 dia; acertou no dia avança 1 → 3 → 7 → 21 e sai', () => {
    const f: any = {}
    E.resposta(f, 'q', false, '2026-12-01')
    expect(f.q).toEqual([1, '2026-12-02'])
    E.resposta(f, 'q', true, '2026-12-02'); expect(f.q).toEqual([3, '2026-12-05'])
    E.resposta(f, 'q', true, '2026-12-05'); expect(f.q).toEqual([7, '2026-12-12'])
    E.resposta(f, 'q', true, '2026-12-12'); expect(f.q).toEqual([21, '2027-01-02'])
    E.resposta(f, 'q', true, '2027-01-05'); expect(f.q).toBeUndefined()
  })
  it('acerto antes do dia não muda; acerto fora da fila não entra; erro reinicia', () => {
    const f: any = { q: [7, '2026-12-20'] }
    E.resposta(f, 'q', true, '2026-12-10'); expect(f.q).toEqual([7, '2026-12-20'])
    E.resposta(f, 'n', true, '2026-12-10'); expect(f.n).toBeUndefined()
    E.resposta(f, 'q', false, '2026-12-10'); expect(f.q).toEqual([1, '2026-12-11'])
  })
  it('vencidas: só as do dia ou antes, mais atrasada primeiro, empate pela etapa maior', () => {
    const f = { a: [1, '2026-12-10'], b: [7, '2026-12-08'], c: [3, '2026-12-10'], d: [1, '2026-12-31'] }
    expect(E.vencidas(f, ['a', 'b', 'c', 'd', 'x'], '2026-12-30')).toEqual(['b', 'c', 'a'])
  })
  it('semear põe o caderno de erros vencido hoje, uma vez só por assunto', () => {
    localStorage.setItem('mec:book', JSON.stringify({ q1: 1, q2: 1 }))
    E.semear('mec:')
    expect(Object.keys(E.ler())).toEqual(['q1', 'q2'])
    expect(E.ler().q1).toEqual([1, E.hoje()])
    localStorage.setItem('mec:book', JSON.stringify({ q3: 1 }))
    E.semear('mec:')
    expect(E.ler().q3).toBeUndefined()
  })
  it('registrar grava a resposta; doAssunto devolve índices vencidos, sem questões geradas', () => {
    E.registrar('q1', false)
    localStorage.setItem('eletriz:revisao', JSON.stringify({ ...E.ler(), q1: [1, E.hoje()], q2: [1, E.hoje()], g1: [1, E.hoje()] }))
    const banco = [{ id: 'q0' }, { id: 'q1' }, { id: 'g1', g: () => null }, { id: 'q2' }]
    expect(E.doAssunto(banco).sort()).toEqual([1, 3])
    expect(E.doAssunto(banco, 1)).toHaveLength(1)
    localStorage.setItem('eletriz:revisao', 'quebrado')
    expect(E.ler()).toEqual({})
  })
})
