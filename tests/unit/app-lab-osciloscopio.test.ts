import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de unidade de app-lab-osciloscopio.js.
   Depende de window.AppLabAudio e window.AppLabUtil.paleta (mockados). */

describe('app-lab - osciloscópio', () => {
  beforeEach(() => {
    vi.resetModules()
    document.body.innerHTML = ''
    delete (window as any).AppLabExperimentos
    ;(window as any).AppLabExperimentos = {}
    ;(window as any).AppLabAudio = {
      desbloquear: vi.fn(() => Promise.resolve(true)),
      tocarFrequencia: vi.fn(() => true),
      ajustarVolume: vi.fn(),
      silenciar: vi.fn(),
      pararTom: vi.fn(),
    }
    ;(window as any).AppLabUtil = {
      paleta: vi.fn(() => ({ grade: '#ccc', onda: '#000', ponto: '#f00', fraco: '#888' })),
    }
    ;(window as any).performance = { now: () => 0 }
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
    vi.spyOn(document, 'getElementById').mockImplementation((id: string) => {
      const ids = ['lab-frequencia', 'lab-amplitude', 'lab-tocar', 'lab-mudo']
      if (ids.includes(id)) {
        const el = document.createElement(id === 'lab-mudo' ? 'input' : 'button')
        el.id = id
        if (id === 'lab-frequencia') (el as HTMLInputElement).value = '440'
        if (id === 'lab-amplitude') (el as HTMLInputElement).value = '70'
        return el
      }
      return null
    })
  })

  afterEach(() => {
    document.body.innerHTML = ''
    delete (window as any).AppLabExperimentos
    delete (window as any).AppLabAudio
    delete (window as any).AppLabUtil
    delete (window as any).performance
    delete (window as any).matchMedia
    vi.restoreAllMocks()
  })

  it('app-lab-osciloscopio.js define AppLabExperimentos.osciloscopio', async () => {
    await import('../../app-lab-osciloscopio.js')
    expect(typeof (window as any).AppLabExperimentos.osciloscopio).toBe('function')
  })

  it('app-lab-osciloscopio renderiza cartão com canvases e controles', async () => {
    await import('../../app-lab-osciloscopio.js')
    const area = document.createElement('div')
    document.body.appendChild(area)
    ;(window as any).AppLabExperimentos.osciloscopio(area)
    expect(area.innerHTML).toContain('Osciloscópio')
    expect(area.querySelector('#lab-onda')).not.toBeNull()
    expect(area.querySelector('#lab-traco')).not.toBeNull()
    expect(area.querySelector('#lab-tocar')).not.toBeNull()
  })

  it('app-lab-osciloscopio atualiza valores de frequência e amplitude', async () => {
    await import('../../app-lab-osciloscopio.js')
    const area = document.createElement('div')
    document.body.appendChild(area)
    ;(window as any).AppLabExperimentos.osciloscopio(area)
    expect(area.querySelector('#lab-freq-valor')?.textContent).toBe('440')
    expect(area.querySelector('#lab-amp-valor')?.textContent).toBe('70')
  })
})
