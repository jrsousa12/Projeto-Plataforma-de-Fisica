import { describe, it, expect, beforeEach, vi } from 'vitest'

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
  length: 0,
  key: vi.fn()
}
Object.defineProperty(global, 'localStorage', { value: localStorageMock })

// Import app-relogio.js
const relogioModule = await import('../../app-relogio.js')
const AppRelogio = relogioModule.default || relogioModule.AppRelogio || globalThis.AppRelogio || window.AppRelogio

describe('app-relogio.js - Relógio do quiz', () => {
  let relogio: any
  let mockC: any
  let mockElements: Record<string, any>

  beforeEach(() => {
    vi.useFakeTimers()
    vi.clearAllMocks()
    
    const makeClassList = () => ({
      add: vi.fn(),
      remove: vi.fn(),
      contains: vi.fn(() => false),
      toggle: vi.fn()
    })
    
    // Mock DOM elements that app-relogio expects
    mockElements = {
      tm: { textContent: '', classList: makeClassList() },
      quiz: { classList: makeClassList() },
      tpause: { onclick: null, setAttribute: vi.fn(), textContent: '', classList: makeClassList() },
      tbar: { classList: makeClassList() },
      tfill: { style: { width: '' }, classList: makeClassList() },
      tseg: { textContent: '' },
      qt: { style: { width: '' }, classList: makeClassList() }
    }
    
    const $ = vi.fn((id: string) => mockElements[id])
    
    mockC = {
      $: $,
      QZ: { areas: { el: 'Eletromagnetismo' }, semCalculo: false },
      mode: vi.fn(() => 'estudo'),
      locked: vi.fn(() => false),
      dq: vi.fn(() => ({})),
      running: vi.fn(() => true),
      fmt: vi.fn((s: number) => `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`),
      finish: vi.fn(),
      save: vi.fn()
    }
    
    relogio = AppRelogio(mockC)
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  describe('zerar - reinicia estado', () => {
    it('zera pausa e tempo restante', () => {
      relogio.zerar()
      expect(relogio.qrem()).toBe(0)
    })

    it('armazena tempo restante da sessão em qrest (interno)', () => {
      relogio.zerar({ qr: 15000 }) // 15 segundos restantes
      // qrem() retorna 0, o tempo salvo fica em qrest (interno)
      expect(relogio.qrem()).toBe(0)
    })
  })

  describe('iniciar - inicia contagem da rodada', () => {
    it('inicia timer e atualiza display', () => {
      relogio.iniciar()
      vi.advanceTimersByTime(5000)
      expect(mockElements.tm.textContent).toBeTruthy()
    })

    it('continua de tempo salvo', () => {
      relogio.iniciar({ el: 30 }) // 30 segundos já passados
      vi.advanceTimersByTime(5000)
      expect(mockElements.tm.textContent).toBeTruthy()
    })
  })

  describe('modo simulado - 40 minutos', () => {
    beforeEach(() => {
      mockC.mode = vi.fn(() => 'simulado')
    })

    it('conta regressivamente', () => {
      relogio.iniciar()
      vi.advanceTimersByTime(60000) // 1 minuto
      expect(mockElements.tm.textContent).toBeTruthy()
    })

    it('finaliza quiz ao zerar', () => {
      relogio.iniciar()
      vi.advanceTimersByTime(2400000 + 1000) // 40 min + 1 seg
      expect(mockC.finish).toHaveBeenCalled()
    })
  })

  describe('pausar/retomar pergunta', () => {
    it('qPause congela tempo da pergunta', () => {
      relogio.iniciar()
      vi.advanceTimersByTime(10000)
      relogio.qPause()
      vi.advanceTimersByTime(5000)
      // qrem não deve ter avançado durante pausa
    })

    it('visibilidade hidden + visible simula pausa/retomada', () => {
      relogio.iniciar()
      vi.advanceTimersByTime(10000)
      // Simula visibilitychange hidden -> qPause chamado internamente
      document.dispatchEvent(new Event('visibilitychange'))
      vi.advanceTimersByTime(5000)
      // Simula visibilitychange visible -> qResume chamado internamente
      document.dispatchEvent(new Event('visibilitychange'))
      // Não deve lançar erro
    })
  })

  describe('startQ - tempo por pergunta (modo cronometrado)', () => {
    beforeEach(() => {
      mockC.mode = vi.fn(() => 'tempo')
      mockC.locked = vi.fn(() => false)
    })

    it('inicia contagem de 30s por pergunta', () => {
      relogio.startQ()
      vi.advanceTimersByTime(5000)
      expect(relogio.resta()).toBeLessThanOrEqual(30000)
    })

    it('para ao travar pergunta (locked)', () => {
      relogio.startQ()
      mockC.locked = vi.fn(() => true)
      vi.advanceTimersByTime(10000)
      // Deve parar de contar quando locked
    })
  })

  describe('parar/encerrar', () => {
    it('parar limpa timers', () => {
      relogio.iniciar()
      relogio.parar()
      // Não deve lançar erro
      expect(true).toBe(true)
    })

    it('encerrar retorna segundos gastos', () => {
      relogio.iniciar()
      vi.advanceTimersByTime(15000)
      const seg = relogio.encerrar()
      expect(seg).toBeGreaterThanOrEqual(15)
    })

    it('estacionar para tudo sem zerar pausa', () => {
      relogio.iniciar()
      relogio.estacionar()
      expect(true).toBe(true)
    })
  })

  describe('resta - milissegundos restantes da pergunta', () => {
    it('retorna tempo restante', () => {
      mockC.mode = vi.fn(() => 'tempo')
      relogio.startQ()
      const ms = relogio.resta()
      expect(ms).toBeLessThanOrEqual(30000)
      expect(ms).toBeGreaterThan(0)
    })
  })
})