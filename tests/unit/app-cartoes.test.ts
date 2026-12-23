import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de unidade de app-cartoes.js.
   O módulo é um IIFE que executa ao importar; precisa dos elementos DOM
   (cdeck, dk0, dk1, fc, cc) existentes ANTES do import. */

describe('app-cartoes - cartões de revisão', () => {
  beforeEach(() => {
    vi.resetModules()
    document.body.innerHTML = ''
    delete (window as any).AppCartoes
    delete (window as any).AV
    delete (window as any).Eq
    ;(window as any).AV = {}
    ;(window as any).Eq = { set: vi.fn((el: any, tx: string) => { el.textContent = tx }) }

    // Elementos que o IIFE acessa imediatamente
    const ids = ['cdeck', 'dk0', 'dk1', 'fc', 'cc', 'fopen', 'cflip', 'cnext', 'cshuf', 'cback']
    ids.forEach((id) => {
      const el = document.createElement('div')
      el.id = id
      document.body.appendChild(el)
    })
  })

  afterEach(() => {
    document.body.innerHTML = ''
    delete (window as any).AppCartoes
    delete (window as any).AV
    delete (window as any).Eq
  })

  function $ (id: string): HTMLElement {
    return document.getElementById(id) as HTMLElement
  }

  it('expõe window.AppCartoes como função', async () => {
    await import('../../app-cartoes.js')
    expect(typeof (window as any).AppCartoes).toBe('function')
  })

  it('AppCartoes aceita configuração com QZ', async () => {
    await import('../../app-cartoes.js')
    const AppCartoes = (window as any).AppCartoes
    const c = {
      $,
      QZ: {
        nome: 'Mecânica',
        cards: [['Conceito', 'Definição do conceito']],
        curio: [['Curiosidade', 'Texto da curiosidade']],
      },
      shuf: (arr: any[]) => arr,
      goHome: vi.fn(),
      openOnly: vi.fn(),
    }
    expect(() => AppCartoes(c)).not.toThrow()
  })
})
