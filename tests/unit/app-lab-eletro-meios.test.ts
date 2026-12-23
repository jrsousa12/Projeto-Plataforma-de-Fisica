import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de unidade de app-lab-eletro.js e app-lab-meios.js.
   Dependem de canvas.getContext("2d"), window.AppLabUtil.paleta() e formatar (mockados). */

describe('app-lab - eletro e meios', () => {
  beforeEach(() => {
    vi.resetModules()
    document.body.innerHTML = ''
    delete (window as any).AppLabExperimentos
    ;(window as any).AppLabExperimentos = {}
    ;(window as any).AppLabUtil = {
      formatar: vi.fn((v: number, d: number) => Number(v).toFixed(d)),
      paleta: vi.fn(() => ({ grade: '#ccc', ar: '#000', agua: '#00f', aco: '#f00', ponto: '#f00', fraco: '#888', onda: '#000' })),
    }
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
    // Mock document.getElementById para os botões e inputs dos labs
    vi.spyOn(document, 'getElementById').mockImplementation((id: string) => {
      const ids = [
        'circ-add-pos', 'circ-add-neg', 'circ-limpar-campos', 'circ-carga-valor',
        'lab-q1', 'lab-q2', 'lab-q1-sinal', 'lab-q2-sinal', 'lab-distancia',
        'lab-freq-meios', 'lab-animar-barra',
        'lab-barra-0', 'lab-barra-1', 'lab-barra-2',
        'lab-lambda-0', 'lab-lambda-1', 'lab-lambda-2',
        'lab-freq-meios-valor',
      ]
      if (ids.includes(id)) {
        const el = document.createElement(id.includes('valor') || id.includes('freq') || id.includes('q1') || id.includes('q2') || id.includes('distancia') || id.includes('sinal') ? 'input' : 'button')
        el.id = id
        if (id === 'circ-carga-valor') (el as HTMLInputElement).value = '3'
        if (id === 'lab-freq-meios') (el as HTMLInputElement).value = '440'
        if (id.startsWith('lab-q1') || id.startsWith('lab-q2')) (el as HTMLInputElement).value = '1'
        if (id.startsWith('lab-distancia')) (el as HTMLInputElement).value = '0.5'
        return el
      }
      return null
    })
  })

  afterEach(() => {
    document.body.innerHTML = ''
    delete (window as any).AppLabExperimentos
    delete (window as any).AppLabUtil
    vi.restoreAllMocks()
  })

  it('app-lab-eletro.js define AppLabExperimentos.eletro', async () => {
    await import('../../app-lab-eletro.js')
    expect(typeof (window as any).AppLabExperimentos.eletro).toBe('function')
  })

  it('app-lab-eletro renderiza cartão de força entre cargas', async () => {
    await import('../../app-lab-eletro.js')
    const area = document.createElement('div')
    document.body.appendChild(area)
    ;(window as any).AppLabExperimentos.eletro(area)
    expect(area.innerHTML).toContain('Força entre cargas')
    expect(area.querySelector('#lab-carga-1')).not.toBeNull()
  })

  it('app-lab-meios.js define AppLabExperimentos.meios', async () => {
    await import('../../app-lab-meios.js')
    expect(typeof (window as any).AppLabExperimentos.meios).toBe('function')
  })

  it('app-lab-meios renderiza cartão de propagação em meios', async () => {
    await import('../../app-lab-meios.js')
    const area = document.createElement('div')
    document.body.appendChild(area)
    ;(window as any).AppLabExperimentos.meios(area)
    expect(area.innerHTML).toContain('Propagação em diferentes meios')
    expect(area.querySelectorAll('canvas[data-meio]').length).toBe(3)
  })
})
