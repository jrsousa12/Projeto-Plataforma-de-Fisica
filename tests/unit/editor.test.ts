import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de unidade de editor.js.
   Mocka QuizLista, BancoExtra, QUIZZES, BANKS_ALL e elementos DOM.
   O módulo é um IIFE que carrega arquivos e inicia a interface do editor. */

describe('editor.js - editor de questões', () => {
  beforeEach(() => {
    vi.resetModules()
    document.body.innerHTML = ''
    delete (window as any).QuizLista
    delete (window as any).BancoExtra
    delete (window as any).BANKS_ALL
    delete (window as any).QUIZZES
    delete (window as any).BANCO_PROPRIO

    ;(window as any).QuizLista = {
      lista: [
        { id: 'mec', nome: 'Mecânica', prefixo: 'mec:', letra: 'm', arquivos: ['perguntas-mec.js', 'quiz-mec.js'] },
        { id: 'onda', nome: 'Ondulatória', prefixo: 'onda:', letra: 'o', arquivos: ['perguntas-onda.js', 'quiz-onda.js'] },
      ],
      carregar: vi.fn(() => Promise.resolve()),
    }
    ;(window as any).BancoExtra = {
      custom: vi.fn(() => ({})),
      ocultas: vi.fn(() => []),
      salvarCustom: vi.fn(),
      salvarOcultas: vi.fn(),
      aplicar: vi.fn(),
      valida: vi.fn(() => ''),
      novoId: vi.fn(() => 'u123'),
    }
    ;(window as any).QUIZZES = {
      mec: { id: 'mec', nome: 'Mecânica', areas: { mu: 'Movimento uniforme' } },
      onda: { id: 'onda', nome: 'Ondulatória', areas: { om: 'Ondas' } },
    }
    ;(window as any).BANKS_ALL = {}
    ;(window as any).URL = {
      createObjectURL: () => 'blob:mock',
    }
  })

  afterEach(() => {
    document.body.innerHTML = ''
    delete (window as any).QuizLista
    delete (window as any).BancoExtra
    delete (window as any).BANKS_ALL
    delete (window as any).QUIZZES
    delete (window as any).BANCO_PROPRIO
    delete (window as any).URL
  })

  it('editor.js importa sem erros com mocks', async () => {
    // Cria o elemento #v que o editor espera
    const v = document.createElement('div')
    v.id = 'v'
    document.body.appendChild(v)

    await import('../../editor.js')
    // Se chegou aqui, o módulo carregou sem erros
    expect(true).toBe(true)
  })

  it('editor carrega e chama QuizLista.carregar', async () => {
    const v = document.createElement('div')
    v.id = 'v'
    document.body.appendChild(v)

    await import('../../editor.js')
    const QL = (window as any).QuizLista
    expect(QL.carregar).toHaveBeenCalled()
  })
})
