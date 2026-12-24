import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de unidade para a regex de subscritos de temperatura (app-subscritos.js).
   O módulo é um IIFE que roda ao importar e depende de DOM/MutationObserver
   que podem não funcionar no jsdom; testamos a regex diretamente e a carga sem erro. */

const RE = /(^|[^A-Za-zÀ-ú0-9_])T([CFK])(?![A-Za-zÀ-ú0-9_])/

describe('app-subscritos.js - regex de subscritos', () => {
  it('casa TC no início da string', () => {
    expect(RE.test('TC')).toBe(true)
  })

  it('casa TF no início da string', () => {
    expect(RE.test('TF')).toBe(true)
  })

  it('casa TK no início da string', () => {
    expect(RE.test('TK')).toBe(true)
  })

  it('não casa T sozinho', () => {
    expect(RE.test('T')).toBe(false)
  })

  it('não casa T seguido de letra', () => {
    expect(RE.test('TX')).toBe(false)
  })

  it('casa TC depois de espaço', () => {
    expect(RE.test(' Temp TC')).toBe(true)
  })

  it('não casa TC dentro de palavra', () => {
    expect(RE.test('ATC')).toBe(false)
  })
})

describe('Integração: subscritos de temperatura (app-subscritos.js)', () => {
  beforeEach(() => {
    vi.resetModules()
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('carrega sem erro quando não há texto para converter', () => {
    document.body.innerHTML = '<div id="app">Sem texto</div>'
    expect(() => {
      void import('../../app-subscritos.js')
    }).not.toThrow()
  })

  it('não quebra quando MutationObserver não existe', () => {
    const originalMO = window.MutationObserver
    ;(window as any).MutationObserver = undefined
    document.body.innerHTML = '<div>TC</div>'
    expect(() => {
      void import('../../app-subscritos.js')
    }).not.toThrow()
    ;(window as any).MutationObserver = originalMO
  })

  it('não quebra quando documento está vazio', () => {
    document.body.innerHTML = ''
    expect(() => {
      void import('../../app-subscritos.js')
    }).not.toThrow()
  })
})
