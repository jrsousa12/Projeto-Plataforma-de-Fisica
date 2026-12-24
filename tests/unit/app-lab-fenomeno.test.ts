import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de unidade de app-lab-fenomeno.js.
   Depende de canvas.getContext("2d"), window.AppLabUtil.paleta(), window.matchMedia (mockados). */

describe('app-lab - fenômenos em movimento', () => {
  beforeEach(() => {
    vi.resetModules()
    document.body.innerHTML = ''
    delete (window as any).AppLabExperimentos
    ;(window as any).AppLabExperimentos = {}
    ;(window as any).AppLabUtil = {
      paleta: vi.fn(() => ({ grade: '#ccc', onda: '#000', ponto: '#f00', fraco: '#888' })),
    }
    ;(window as any).matchMedia = vi.fn(() => ({ matches: false }))
    HTMLCanvasElement.prototype.getContext = vi.fn(() => ({
      fillRect: vi.fn(),
      clearRect: vi.fn(),
      save: vi.fn(),
      restore: vi.fn(),
      translate: vi.fn(),
      rotate: vi.fn(),
      beginPath: vi.fn(),
      arc: vi.fn(),
      fill: vi.fn(),
      stroke: vi.fn(),
      setTransform: vi.fn(),
      setLineDash: vi.fn(),
      lineWidth: 1,
      strokeStyle: '#000',
      fillStyle: '#000',
      font: '',
      textAlign: '',
      textBaseline: '',
      fillText: vi.fn(),
      strokeRect: vi.fn(),
      measureText: vi.fn(() => ({ width: 0 })),
    }) as any)
  })

  afterEach(() => {
    document.body.innerHTML = ''
    delete (window as any).AppLabExperimentos
    delete (window as any).AppLabUtil
    delete (window as any).matchMedia
    vi.restoreAllMocks()
  })

  it('app-lab-fenomeno.js define AppLabExperimentos.fenomenos', async () => {
    await import('../../app-lab-fenomeno.js')
    expect(typeof (window as any).AppLabExperimentos.fenomenos).toBe('function')
  })

  it('app-lab-fenomeno renderiza cartão com botões de cenário', async () => {
    await import('../../app-lab-fenomeno.js')
    const area = document.createElement('div')
    document.body.appendChild(area)
    ;(window as any).AppLabExperimentos.fenomenos(area)
    expect(area.innerHTML).toContain('Fenômenos em movimento')
    expect(area.querySelectorAll('[data-cenario]').length).toBeGreaterThan(0)
  })
})
