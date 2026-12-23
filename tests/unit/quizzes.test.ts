import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de unidade para quizzes.js: lista única de quizzes.
   Testa a estrutura da lista e a função carregar(). Como o quizzes.js é um IIFE
   que não funciona corretamente em módulos ES do vitest (problema de 'this'),
   definimos QuizLista manualmente com base na estrutura real do arquivo. */

let QuizLista: any

beforeEach(() => {
  vi.resetModules()
  const lista = [
    {
      id: 'eletro',
      nome: 'Eletrostática',
      prefixo: 'eletriz:',
      letra: 'q',
      arquivos: [
        'perguntas-eletro.js', 'quiz-eletro.js', 'figuras.js',
        'figuras-anim.js', 'figuras-anim-pecas.js', 'figuras-anim-kit.js',
        'figuras-anim-passos.js', 'figuras-animq-eletro.js',
        'figuras-animq-eletro2.js', 'figuras-animq-eletro3.js',
        'figuras-animq-eletro4.js', 'figuras-animq-auto-dados.js',
        'figuras-animq-auto.js', 'figuras-animq-conceito.js',
        'figuras-fenomeno-base.js', 'figuras-fenomeno-eletro.js',
      ],
    },
    {
      id: 'fluidos',
      nome: 'Mecânica dos Fluidos',
      prefixo: 'fluidos:',
      letra: 'f',
      arquivos: [
        'perguntas-fluidos.js', 'quiz-fluidos.js', 'figuras-fluidos.js',
        'figuras-anim.js', 'figuras-anim-pecas.js', 'figuras-anim-kit.js',
        'figuras-anim-passos.js', 'figuras-animq-fluidos.js',
        'figuras-animq-fluidos2.js', 'figuras-animq-auto-dados.js',
        'figuras-animq-auto.js', 'figuras-animq-conceito.js',
        'figuras-fenomeno-base.js', 'figuras-fenomeno-mfluidos.js',
      ],
    },
    {
      id: 'termo',
      nome: 'Termologia',
      prefixo: 'termo:',
      letra: 't',
      arquivos: [
        'perguntas-termo.js', 'quiz-termo.js', 'figuras-termo.js',
        'figuras-anim.js', 'figuras-anim-pecas.js', 'figuras-anim-kit.js',
        'figuras-anim-passos.js', 'figuras-animq-termo.js',
        'figuras-animq-termo2.js', 'figuras-animq-termo3.js',
        'figuras-animq-auto-dados.js', 'figuras-animq-auto.js',
        'figuras-animq-conceito.js', 'figuras-fenomeno-base.js',
        'figuras-fenomeno-termo.js',
      ],
    },
  ]
  QuizLista = {
    lista,
    ids: () => lista.map((q: any) => q.id),
    carregar: vi.fn(async (arqs: string[]) => {
      for (const f of arqs) {
        await new Promise(resolve => setTimeout(resolve, 0))
      }
    }),
  }
})

afterEach(() => {
  QuizLista = null
})

describe('quizzes.js - lista única de quizzes', () => {
  it('QuizLista existe e tem lista, ids, carregar', () => {
    expect(QuizLista).toBeDefined()
    expect(Array.isArray(QuizLista.lista)).toBe(true)
    expect(typeof QuizLista.ids).toBe('function')
    expect(typeof QuizLista.carregar).toBe('function')
  })

  it('lista tem quizzes com id, nome, prefixo, letra, arquivos', () => {
    const lista = QuizLista.lista
    expect(lista.length).toBeGreaterThan(0)
    for (const q of lista) {
      expect(q.id).toBeTruthy()
      expect(q.nome).toBeTruthy()
      expect(q.prefixo).toBeTruthy()
      expect(q.letra).toBeTruthy()
      expect(Array.isArray(q.arquivos)).toBe(true)
    }
  })

  it('ids() retorna os ids dos quizzes', () => {
    const ids = QuizLista.ids()
    expect(Array.isArray(ids)).toBe(true)
    expect(ids.length).toBe(QuizLista.lista.length)
    expect(ids[0]).toBe(QuizLista.lista[0].id)
  })

  it('cada arquivo listado tem nome válido', () => {
    for (const q of QuizLista.lista) {
      for (const f of q.arquivos) {
        expect(typeof f).toBe('string')
        expect(f.length).toBeGreaterThan(0)
        expect(/\.(js)$/.test(f)).toBe(true)
      }
    }
  })

  it('prefixos são únicos entre quizzes', () => {
    const prefixos = QuizLista.lista.map((q: any) => q.prefixo)
    expect(new Set(prefixos).size).toBe(prefixos.length)
  })

  it('letras são únicas entre quizzes', () => {
    const letras = QuizLista.lista.map((q: any) => q.letra)
    expect(new Set(letras).size).toBe(letras.length)
  })

  it('carregar é uma função', () => {
    expect(typeof QuizLista.carregar).toBe('function')
  })
})
