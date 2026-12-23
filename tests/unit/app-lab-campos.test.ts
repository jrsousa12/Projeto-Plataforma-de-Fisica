import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de unidade de app-lab-campos.js.
   Depende de canvas.getContext("2d"), requestAnimationFrame e document.getElementById (mockados). */

describe('app-lab - campos elétricos e magnéticos', () => {
  beforeEach(() => {
    vi.resetModules()
    document.body.innerHTML = ''
    delete (window as any).AppLabExperimentos
    ;(window as any).AppLabExperimentos = {}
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
    // Mock document.getElementById para os botões do campos.js
    vi.spyOn(document, 'getElementById').mockImplementation((id: string) => {
      if (id === 'circ-add-pos' || id === 'circ-add-neg' || id === 'circ-limpar-campos' || id === 'circ-carga-valor') {
        const el = document.createElement(id === 'circ-carga-valor' ? 'input' : 'button')
        el.id = id
        if (id === 'circ-carga-valor') (el as HTMLInputElement).value = '3'
        return el
      }
      return null
    })
  })

  afterEach(() => {
    document.body.innerHTML = ''
    delete (window as any).AppLabExperimentos
    vi.restoreAllMocks()
  })

  it('app-lab-campos.js define AppLabExperimentos.campos', async () => {
    await import('../../app-lab-campos.js')
    expect(typeof (window as any).AppLabExperimentos.campos).toBe('function')
  })

  it('app-lab-campos renderiza cartão com canvas', async () => {
    await import('../../app-lab-campos.js')
    const area = document.createElement('div')
    document.body.appendChild(area)
    ;(window as any).AppLabExperimentos.campos(area)
    expect(area.innerHTML).toContain('Campos Elétricos e Magnéticos')
    expect(area.querySelector('#circ-campos-container')).not.toBeNull()
  })
})
