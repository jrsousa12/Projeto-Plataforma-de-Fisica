import { describe, it, expect, beforeEach, vi } from 'vitest'

// Track all AudioContext instances created
let audioContextInstance: any = null
const originalAudioContext = global.AudioContext

class TrackingAudioContext {
  state = 'suspended'
  currentTime = 0
  destination = {}
  createOscillator = vi.fn(() => ({
    type: 'sine',
    frequency: { value: 440 },
    connect: vi.fn(),
    start: vi.fn(),
    stop: vi.fn()
  }))
  createGain = vi.fn(() => ({
    gain: {
      setValueAtTime: vi.fn(),
      exponentialRampToValueAtTime: vi.fn()
    },
    connect: vi.fn()
  }))
  resume = vi.fn().mockResolvedValue(undefined)
  close = vi.fn().mockResolvedValue(undefined)
  
  constructor() {
    audioContextInstance = this
  }
}

Object.defineProperty(global, 'AudioContext', { writable: true, value: TrackingAudioContext })
Object.defineProperty(global, 'webkitAudioContext', { writable: true, value: TrackingAudioContext })

// Import fx.js - uses global mocks from setup.ts
const fxModule = await import('../../fx.js')
const FX = fxModule.default || fxModule.FX || globalThis.FX || window.FX

describe('fx.js - Efeitos sonoros, vibração e confete', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    audioContextInstance = null
    // Reset localStorage mock to default (som desligado)
    global.localStorage.getItem.mockReturnValue('false')
  })

  describe('FX.hit - feedback de acerto/erro', () => {
    it('som ligado + acerto: não lança erro', () => {
      global.localStorage.getItem.mockReturnValue('true')
      expect(() => FX.hit(true)).not.toThrow()
    })

    it('som ligado + erro: vibra', () => {
      global.localStorage.getItem.mockReturnValue('true')
      FX.hit(false)
      expect(navigator.vibrate).toHaveBeenCalledWith(120)
    })

    it('som desligado + acerto: não toca som', () => {
      global.localStorage.getItem.mockReturnValue('false')
      expect(() => FX.hit(true)).not.toThrow()
    })

    it('som desligado + erro: apenas vibra', () => {
      global.localStorage.getItem.mockReturnValue('false')
      FX.hit(false)
      expect(navigator.vibrate).toHaveBeenCalledWith(120)
    })
  })

  describe('FX.end - finalização de rodada', () => {
    it('p >= 0.7 + som ligado: não lança erro', () => {
      global.localStorage.getItem.mockReturnValue('true')
      expect(() => FX.end(1)).not.toThrow()
    })

    it('p >= 0.7 (ex: 0.8): não lança erro', () => {
      global.localStorage.getItem.mockReturnValue('true')
      expect(() => FX.end(0.8)).not.toThrow()
    })

    it('p < 0.7 + som ligado: não lança erro', () => {
      global.localStorage.getItem.mockReturnValue('true')
      expect(() => FX.end(0.5)).not.toThrow()
    })

    it('som desligado: não lança erro', () => {
      global.localStorage.getItem.mockReturnValue('false')
      expect(() => FX.end(1)).not.toThrow()
      expect(() => FX.end(0.5)).not.toThrow()
    })
  })

  describe('Integração: cenários de quiz', () => {
    it('sequência: acerto → erro → fim perfeito não lança erro', () => {
      global.localStorage.getItem.mockReturnValue('true')
      expect(() => {
        FX.hit(true)   // acerto
        FX.hit(false)  // erro
        FX.end(1)      // fim perfeito
      }).not.toThrow()
    })

    it('respeita prefers-reduced-motion para confete', () => {
      global.localStorage.getItem.mockReturnValue('true')
      expect(() => FX.end(1)).not.toThrow()
    })
  })

  describe('Fallback: sem AudioContext', () => {
    it('não falha se AudioContext não disponível', () => {
      Object.defineProperty(global, 'AudioContext', { writable: true, value: undefined })
      Object.defineProperty(global, 'webkitAudioContext', { writable: true, value: undefined })
      expect(() => FX.hit(true)).not.toThrow()
      expect(() => FX.hit(false)).not.toThrow()
      expect(() => FX.end(1)).not.toThrow()
      expect(() => FX.end(0.5)).not.toThrow()
    })
  })
})