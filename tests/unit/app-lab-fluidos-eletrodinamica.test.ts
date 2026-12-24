import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de unidade de app-lab-fluidos-experimento.js e app-lab-eletrodinamica.js.
   Dependem de window.AppLabUtil.formatar (mockado). */

describe('app-lab - fluidos e eletrodinâmica', () => {
  beforeEach(() => {
    vi.resetModules()
    document.body.innerHTML = ''
    delete (window as any).AppLabExperimentos
    ;(window as any).AppLabExperimentos = {}
    ;(window as any).AppLabUtil = {
      formatar: vi.fn((v: number, d: number) => Number(v).toFixed(d)),
    }
  })

  afterEach(() => {
    document.body.innerHTML = ''
    delete (window as any).AppLabExperimentos
    delete (window as any).AppLabUtil
  })

  it('app-lab-fluidos-experimento.js define AppLabExperimentos.fluidosExperimento', async () => {
    await import('../../app-lab-fluidos-experimento.js')
    expect(typeof (window as any).AppLabExperimentos.fluidosExperimento).toBe('function')
  })

  it('app-lab-fluidos-experimento renderiza cartão de pressão e flutuação', async () => {
    await import('../../app-lab-fluidos-experimento.js')
    const area = document.createElement('div')
    document.body.appendChild(area)
    ;(window as any).AppLabExperimentos.fluidosExperimento(area)
    expect(area.innerHTML).toContain('Pressão e flutuação')
    expect(area.querySelector('#lab-profundidade')).not.toBeNull()
  })

  it('app-lab-eletrodinamica.js define AppLabExperimentos.eletrodinamica', async () => {
    await import('../../app-lab-eletrodinamica.js')
    expect(typeof (window as any).AppLabExperimentos.eletrodinamica).toBe('function')
  })
})
