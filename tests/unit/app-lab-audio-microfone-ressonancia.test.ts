import { describe, it, expect, beforeEach, afterEach, beforeAll, afterAll, vi } from 'vitest'

/* Testes de unidade de app-lab-audio.js, app-lab-microfone.js, app-lab-ressonancia.js.
   Usa imports dinâmicos com vi.resetModules() para reexecutar os IIFEs.
   Define globais necessários antes de cada import. */

describe('app-lab - áudio, microfone e ressonância', () => {
  beforeAll(() => {
    ;(globalThis as any).navigator = {
      mediaDevices: {
        getUserMedia: vi.fn(() => Promise.resolve({ getTracks: () => [] })),
      },
      vibrate: vi.fn(),
    }
    ;(window as any).AppLabExperimentos = {}
    ;(window as any).AppLabAudio = {}
    ;(window as any).AppLabUtil = {
      formatar: vi.fn((v: number, d: number) => Number(v).toFixed(d)),
      paleta: vi.fn(() => ({ grade: '#ccc', onda: '#000', ponto: '#f00', fraco: '#888' })),
    }
    ;(window as any).performance = { now: () => 0 }
    ;(window as any).matchMedia = vi.fn(() => ({ matches: false }))
  })

  afterAll(() => {
    delete (globalThis as any).navigator
    delete (window as any).AppLabExperimentos
    delete (window as any).AppLabAudio
    delete (window as any).AppLabUtil
    delete (window as any).performance
    delete (window as any).matchMedia
  })

  beforeEach(() => {
    vi.resetModules()
    document.body.innerHTML = ''
    ;(window as any).AppLabExperimentos = {}
    ;(window as any).AppLabAudio = {}
    // Mock do contexto 2d do canvas com setTransform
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
      globalAlpha: 1,
      font: '',
      textAlign: '',
      textBaseline: '',
      fillText: vi.fn(),
      strokeRect: vi.fn(),
      lineWidth: 1,
      strokeStyle: '#000',
      fillStyle: '#000',
      measureText: vi.fn(() => ({ width: 0 })),
      createLinearGradient: vi.fn(() => ({ addColorStop: vi.fn() })),
      createPattern: vi.fn(),
      drawImage: vi.fn(),
      putImageData: vi.fn(),
      getImageData: vi.fn(() => ({ data: new Uint8ClampedArray() })),
      createImageData: vi.fn(),
    }) as any)
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('app-lab-audio.js expõe window.AppLabAudio com métodos', async () => {
    await import('../../app-lab-audio.js')
    const A = (window as any).AppLabAudio
    expect(typeof A.desbloquear).toBe('function')
    expect(typeof A.ajustarVolume).toBe('function')
    expect(typeof A.silenciar).toBe('function')
    expect(typeof A.tocarFrequencia).toBe('function')
    expect(typeof A.pararTom).toBe('function')
    expect(typeof A.iniciarMicrofone).toBe('function')
    expect(typeof A.pararMicrofone).toBe('function')
    expect(typeof A.obterAnalisador).toBe('function')
    expect(typeof A.limpar).toBe('function')
  })

  it('app-lab-audio ajustarVolume e silenciar funcionam', async () => {
    await import('../../app-lab-audio.js')
    const A = (window as any).AppLabAudio
    expect(() => A.ajustarVolume(0.5)).not.toThrow()
    expect(() => A.silenciar(true)).not.toThrow()
    expect(() => A.pararTom()).not.toThrow()
  })

  it('app-lab-microfone define AppLabExperimentos.microfone', async () => {
    await import('../../app-lab-microfone.js')
    expect(typeof (window as any).AppLabExperimentos.microfone).toBe('function')
  })

  it('app-lab-microfone renderiza cartão', async () => {
    await import('../../app-lab-microfone.js')
    const area = document.createElement('div')
    document.body.appendChild(area)
    ;(window as any).AppLabExperimentos.microfone(area)
    expect(area.innerHTML).toContain('Meu som')
    expect(area.querySelector('#lab-mic-iniciar')).not.toBeNull()
  })

  it('app-lab-ressonancia define AppLabExperimentos.ressonancia', async () => {
    await import('../../app-lab-ressonancia.js')
    expect(typeof (window as any).AppLabExperimentos.ressonancia).toBe('function')
  })

  it('app-lab-ressonancia renderiza cartão e modos', async () => {
    await import('../../app-lab-ressonancia.js')
    const area = document.createElement('div')
    document.body.appendChild(area)
    ;(window as any).AppLabExperimentos.ressonancia(area)
    expect(area.innerHTML).toContain('Ressonância em tubo fechado')
    expect(area.querySelectorAll('[data-modo]').length).toBe(3)
  })
})
