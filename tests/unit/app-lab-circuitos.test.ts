import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest'

/* Testes de unidade de app-lab-circuitos.js.
   O módulo define window.AppLabExperimentos.circuitos = function(area).
   O IIFE executa ao importar e acessa elementos DOM existentes. */

describe('app-lab - circuitos elétricos', () => {
  beforeAll(async () => {
    ;(window as any).AppLabExperimentos = {}
    // Elementos que o IIFE acessa imediatamente via document.getElementById
    const ids = ['circ-add-fonte', 'circ-add-resistor', 'circ-add-lampada', 'circ-limpar', 'circ-corrente']
    ids.forEach((id) => {
      const el = document.createElement(id === 'circ-corrente' ? 'span' : 'button')
      el.id = id
      document.body.appendChild(el)
    })
    window.scrollTo = vi.fn()
    await import('../../app-lab-circuitos.js')
  })

  afterAll(() => {
    document.body.innerHTML = ''
    delete (window as any).AppLabExperimentos
    vi.restoreAllMocks()
  })

  it('app-lab-circuitos.js importa sem erros', () => {
    expect(true).toBe(true)
  })

  it('define AppLabExperimentos.circuitos como função', () => {
    expect(typeof (window as any).AppLabExperimentos.circuitos).toBe('function')
  })
})
