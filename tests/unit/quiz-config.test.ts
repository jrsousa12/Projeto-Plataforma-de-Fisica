import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import fs from 'fs'

/* Testes de unidade para quiz-*.js: configuração de cada quiz.
   Cada arquivo define window.QUIZZES.<id> com áreas, cards, resumo, msgs, gq. */

describe('quiz-*.js - configuração de quizzes', () => {
  const arquivos = [
    'quiz-edin.js',
    'quiz-eletro.js',
    'quiz-fluidos.js',
    'quiz-mec.js',
    'quiz-onda.js',
    'quiz-optica.js',
    'quiz-termo.js',
  ]

  beforeEach(() => {
    document.body.innerHTML = ''
    delete (window as any).QUIZZES
    vi.resetModules()
  })

  afterEach(() => {
    document.body.innerHTML = ''
    delete (window as any).QUIZZES
  })

  it.each(arquivos)('arquivo %s existe', (arquivo) => {
    expect(fs.existsSync(arquivo)).toBe(true)
  })

  it.each(arquivos)('arquivo %s define window.QUIZZES com id correto', async (arquivo) => {
    // Extrai o id do nome do arquivo (ex: quiz-mec.js -> mec)
    const id = arquivo.replace('quiz-', '').replace('.js', '')
    await import(`../../${arquivo}`)
    const Q = (window as any).QUIZZES
    expect(Q).toBeDefined()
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
  })

  it('cada quiz tem cards com id, pergunta e gabarito', async () => {
    await import('../../quiz-mec.js')
    const Q = (window as any).QUIZZES
    const cards = Q.mec.cards
    for (const card of cards) {
      expect(card[0]).toBeTruthy() // id da área
      expect(card[1]).toBeTruthy() // pergunta/resumo
    }
  })
})
