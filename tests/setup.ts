import { vi, beforeEach } from 'vitest'

// Armazenamento em memória real (Map): os testes de integração leem e gravam
// como no navegador, e cada teste começa com o armazenamento vazio.
const store = new Map<string, string>()

const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
  key: vi.fn()
}

Object.defineProperty(global, 'localStorage', {
  value: localStorageMock,
  configurable: true,
  writable: true
})

// Mock AudioContext
class MockAudioContext {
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
}
Object.defineProperty(global, 'AudioContext', {
  writable: true,
  configurable: true,
  value: MockAudioContext
})
Object.defineProperty(global, 'webkitAudioContext', {
  writable: true,
  configurable: true,
  value: MockAudioContext
})

Object.defineProperty(navigator, 'vibrate', {
  writable: true,
  configurable: true,
  value: vi.fn()
})

// Mock canvas getContext for confetti (fx.js)
const mockCanvasContext = {
  fillRect: vi.fn(),
  clearRect: vi.fn(),
  save: vi.fn(),
  restore: vi.fn(),
  translate: vi.fn(),
  rotate: vi.fn(),
  beginPath: vi.fn(),
  arc: vi.fn(),
  fill: vi.fn(),
  get canvas() {
    return { width: 800, height: 600 }
  }
}

function configurarMocks() {
  store.clear()
  localStorageMock.getItem.mockImplementation((k: string) =>
    store.has(k) ? store.get(k)! : null
  )
  localStorageMock.setItem.mockImplementation((k: string, v: string) => {
    store.set(k, String(v))
  })
  localStorageMock.removeItem.mockImplementation((k: string) => {
    store.delete(k)
  })
  localStorageMock.clear.mockImplementation(() => {
    store.clear()
  })
  localStorageMock.key.mockImplementation(
    (i: number) => Array.from(store.keys())[i] ?? null
  )

  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn()
    }))
  })

  navigator.vibrate = vi.fn()

  // Mock window.scrollTo (não existe no jsdom)
  window.scrollTo = vi.fn()

  // Mock ResizeObserver (não existe no jsdom)
  global.ResizeObserver = vi.fn().mockImplementation(() => ({
    observe: vi.fn(),
    unobserve: vi.fn(),
    disconnect: vi.fn(),
  }))

  // requestAnimationFrame com setTimeout: avança junto com os fake timers
  global.requestAnimationFrame = vi.fn((cb: FrameRequestCallback) =>
    setTimeout(() => cb(Date.now()), 16)
  )
  global.cancelAnimationFrame = vi.fn((id: number) => clearTimeout(id))

  HTMLCanvasElement.prototype.getContext = vi.fn(
    () => mockCanvasContext
  ) as any
}

// O mockReset/restoreMocks do vitest.config apaga implementações a cada teste;
// por isso elas são recolocadas no beforeEach, junto com os fake timers.
beforeEach(() => {
  vi.clearAllMocks()
  vi.useFakeTimers()
  configurarMocks()
})

// Captura rejeições não tratadas do jsdom (ex: MutationObserver em app-nav.js)
if (typeof process !== 'undefined' && process.on) {
  process.on('unhandledRejection', () => {})
}

// Ícones do visual novo (icones.js): nos testes basta uma marca simples com o nome
;(globalThis as any).Icone = (nome: string) => '<svg class="ic" data-n="' + nome + '"></svg>'
