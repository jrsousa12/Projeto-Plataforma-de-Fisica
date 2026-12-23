import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de unidade de quiz-*.js: configuração de cada quiz.
   Cada arquivo define window.QUIZZES.<id> com gq(GQ, Rn, fc, sc, sup).
   Mockamos GQ, Rn, fc, sc, sup para testar a geração de questões. */

function prepararQuiz() {
  vi.resetModules()
  document.body.innerHTML = ''
  delete (window as any).QUIZZES
  ;(window as any).QUIZZES = {}
  ;(window as any).GQ = vi.fn((id: string, nome: string, dica: string, fn: Function) => fn())
  ;(window as any).Rn = vi.fn((arr: any[]) => arr[0])
  ;(window as any).fc = vi.fn((v: any) => String(v))
  ;(window as any).sc = vi.fn()
  ;(window as any).sup = vi.fn()
}

const QUIZ_ARQUIVOS = [
  { arquivo: 'quiz-edin.js', id: 'edin' },
  { arquivo: 'quiz-eletro.js', id: 'eletro' },
  { arquivo: 'quiz-fluidos.js', id: 'fluidos' },
  { arquivo: 'quiz-mec.js', id: 'mec' },
  { arquivo: 'quiz-onda.js', id: 'onda' },
  { arquivo: 'quiz-optica.js', id: 'optica' },
  { arquivo: 'quiz-termo.js', id: 'termo' },
]

describe('quiz-*.js - gq() gera questões', () => {
  beforeEach(prepararQuiz)
  afterEach(() => {
    document.body.innerHTML = ''
    delete (window as any).QUIZZES
    delete (window as any).GQ
    delete (window as any).Rn
    delete (window as any).fc
    delete (window as any).sc
    delete (window as any).sup
  })

  for (const { arquivo, id } of QUIZ_ARQUIVOS) {
    it(`arquivo ${arquivo} define QUIZZES.${id} com áreas, cards, resumo, msgs, gq`, async () => {
      await import(`../../${arquivo}`)
      const Q = (window as any).QUIZZES
      expect(Q[id]).toBeDefined()
      expect(Q[id].id).toBe(id)
      expect(Q[id].nome).toBeTruthy()
      expect(Q[id].areas).toBeDefined()
      expect(typeof Q[id].areas).toBe('object')
      expect(Q[id].cards).toBeDefined()
      expect(Array.isArray(Q[id].cards)).toBe(true)
      expect(Q[id].cards.length).toBeGreaterThan(0)
      expect(Q[id].resumo).toBeTruthy()
      expect(Q[id].msgs).toBeDefined()
      expect(Array.isArray(Q[id].msgs)).toBe(true)
      expect(typeof Q[id].gq).toBe('function')
    })

    it(`gq() de ${id} retorna array de questões com q, ans, u, at, e`, async () => {
      await import(`../../${arquivo}`)
      const Q = (window as any).QUIZZES
      const questoes = Q[id].gq(
        (window as any).GQ,
        (window as any).Rn,
        (window as any).fc,
        (window as any).sc,
        (window as any).sup
      )
      expect(Array.isArray(questoes)).toBe(true)
      expect(questoes.length).toBeGreaterThan(0)
      for (const q of questoes) {
        expect(q.q).toBeTruthy()
        expect(q.ans).toBeDefined()
        expect(q.u).toBeTruthy()
        expect(q.at).toBeTruthy()
        expect(q.e).toBeTruthy()
      }
    })

    it(`cards de ${id} têm id e texto`, async () => {
      await import(`../../${arquivo}`)
      const Q = (window as any).QUIZZES
      for (const card of Q[id].cards) {
        expect(card[0]).toBeTruthy()
        expect(card[1]).toBeTruthy()
      }
    })
  }
})
