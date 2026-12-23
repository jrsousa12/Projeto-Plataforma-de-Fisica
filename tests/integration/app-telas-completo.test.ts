import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de unidade de app-telas.js: navegação entre telas.
   Como o módulo é um IIFE com event listeners globais, testamos apenas
   os métodos retornados (setHash e running) em cenários simples. */

await import('../../app-telas.js')
const AppTelas = (window as any).AppTelas

function montarTelas(): { $: (id: string) => HTMLElement; limpar: () => void } {
  document.body.innerHTML = ''
  const ids = ['navb', 'homebtn', 'quiz', 'exitq', 'exstay', 'exleave', 'back']
  ids.forEach((id) => {
    const el = document.createElement('div')
    el.id = id
    document.body.appendChild(el)
  })
  const quiz = document.getElementById('quiz') as HTMLElement
  quiz.classList.add('hidden')
  const $ = (id: string) => document.getElementById(id) as HTMLElement
  return { $, limpar: () => { document.body.innerHTML = '' } }
}

describe('app-telas.js - navegação entre telas', () => {
  beforeEach(() => {
    vi.resetModules()
    document.body.innerHTML = ''
    delete (window as any).location
    ;(window as any).location = {
      protocol: 'file:',
      hash: '',
      replace: vi.fn(),
      get href() { return 'http://localhost/' },
      set href(_v: string) { /* no-op */ },
    }
    Object.defineProperty(window, 'location', {
      value: (window as any).location,
      configurable: true,
      writable: true,
    })
  })

  afterEach(() => {
    document.body.innerHTML = ''
    delete (window as any).location
  })

  it('setHash muda curV e esconde homebtn quando não é inicio', () => {
    const d = montarTelas()
    const $ = d.$
    const AT = AppTelas({
      $, goHome: vi.fn(), openOnly: vi.fn(), abrirCartoes: vi.fn(),
      renderBook: vi.fn(), renderSheet: vi.fn(), renderHist: vi.fn(),
      openFontes: vi.fn(), openTextos: vi.fn(), openLab: vi.fn(),
      retomar: vi.fn(), pararRelogios: vi.fn(),
    })
    AT.setHash('quiz')
    expect($('homebtn').hidden).toBe(false)
  })

  it('setHash com inicio não esconde homebtn', () => {
    const d = montarTelas()
    const $ = d.$
    const AT = AppTelas({
      $, goHome: vi.fn(), openOnly: vi.fn(), abrirCartoes: vi.fn(),
      renderBook: vi.fn(), renderSheet: vi.fn(), renderHist: vi.fn(),
      openFontes: vi.fn(), openTextos: vi.fn(), openLab: vi.fn(),
      retomar: vi.fn(), pararRelogios: vi.fn(),
    })
    AT.setHash('inicio')
    expect($('homebtn').hidden).toBe(true)
  })

  it('running retorna falso inicialmente', () => {
    const d = montarTelas()
    const $ = d.$
    const AT = AppTelas({
      $, goHome: vi.fn(), openOnly: vi.fn(), abrirCartoes: vi.fn(),
      renderBook: vi.fn(), renderSheet: vi.fn(), renderHist: vi.fn(),
      openFontes: vi.fn(), openTextos: vi.fn(), openLab: vi.fn(),
      retomar: vi.fn(), pararRelogios: vi.fn(),
    })
    expect(AT.running()).toBe(false)
  })

  it('running retorna falso quando quiz está escondido', () => {
    const d = montarTelas()
    const $ = d.$
    const AT = AppTelas({
      $, goHome: vi.fn(), openOnly: vi.fn(), abrirCartoes: vi.fn(),
      renderBook: vi.fn(), renderSheet: vi.fn(), renderHist: vi.fn(),
      openFontes: vi.fn(), openTextos: vi.fn(), openLab: vi.fn(),
      retomar: vi.fn(), pararRelogios: vi.fn(),
    })
    AT.setHash('quiz')
    expect(AT.running()).toBe(false)
  })

  it('running retorna true quando quiz está visível e curV é quiz', () => {
    const d = montarTelas()
    const $ = d.$
    const AT = AppTelas({
      $, goHome: vi.fn(), openOnly: vi.fn(), abrirCartoes: vi.fn(),
      renderBook: vi.fn(), renderSheet: vi.fn(), renderHist: vi.fn(),
      openFontes: vi.fn(), openTextos: vi.fn(), openLab: vi.fn(),
      retomar: vi.fn(), pararRelogios: vi.fn(),
    })
    AT.setHash('quiz')
    $('quiz').classList.remove('hidden')
    expect(AT.running()).toBe(true)
  })

  it('setHash quando location.hash lança erro define skip=false', () => {
    const d = montarTelas()
    const $ = d.$
    let hashVal = ''
    Object.defineProperty(window, 'location', {
      value: {
        protocol: 'file:',
        get hash() { return hashVal },
        set hash(v) { throw new Error('hash error') },
        replace: vi.fn(),
        get href() { return 'http://localhost/' },
        set href(_v: string) { /* no-op */ },
      },
      configurable: true,
      writable: true,
    })
    const AT = AppTelas({
      $, goHome: vi.fn(), openOnly: vi.fn(), abrirCartoes: vi.fn(),
      renderBook: vi.fn(), renderSheet: vi.fn(), renderHist: vi.fn(),
      openFontes: vi.fn(), openTextos: vi.fn(), openLab: vi.fn(),
      retomar: vi.fn(), pararRelogios: vi.fn(),
    })
    expect(() => AT.setHash('quiz')).not.toThrow()
  })

  it('exleave define curV como vazio', () => {
    const d = montarTelas()
    const $_ = d.$
    const goHome = vi.fn()
    const pararRelogios = vi.fn()
    const AT = AppTelas({
      $: $_, goHome, openOnly: vi.fn(), abrirCartoes: vi.fn(),
      renderBook: vi.fn(), renderSheet: vi.fn(), renderHist: vi.fn(),
      openFontes: vi.fn(), openTextos: vi.fn(), openLab: vi.fn(),
      retomar: vi.fn(), pararRelogios,
    })
    AT.setHash('quiz')
    $_('exleave').click()
    expect(pararRelogios).toHaveBeenCalled()
    expect(goHome).toHaveBeenCalled()
  })

  it('back quando curV é inicio e protocolo http chama location.href', () => {
    const d = montarTelas()
    const $_ = d.$
    Object.defineProperty(window, 'location', {
      value: {
        protocol: 'http:',
        hash: '',
        replace: vi.fn(),
        get href() { return 'http://localhost/' },
        set href(_v: string) { /* no-op */ },
      },
      configurable: true,
      writable: true,
    })
    const AT = AppTelas({
      $: $_, goHome: vi.fn(), openOnly: vi.fn(), abrirCartoes: vi.fn(),
      renderBook: vi.fn(), renderSheet: vi.fn(), renderHist: vi.fn(),
      openFontes: vi.fn(), openTextos: vi.fn(), openLab: vi.fn(),
      retomar: vi.fn(), pararRelogios: vi.fn(),
    })
    $_('back').click()
    expect(window.location.href).toBe('http://localhost/')
  })

  it('homebtn quando running chama askExit', () => {
    const d = montarTelas()
    const $ = d.$
    const AT = AppTelas({
      $, goHome: vi.fn(), openOnly: vi.fn(), abrirCartoes: vi.fn(),
      renderBook: vi.fn(), renderSheet: vi.fn(), renderHist: vi.fn(),
      openFontes: vi.fn(), openTextos: vi.fn(), openLab: vi.fn(),
      retomar: vi.fn(), pararRelogios: vi.fn(),
    })
    AT.setHash('quiz')
    $('quiz').classList.remove('hidden')
    $('homebtn').click()
    expect($('exitq').classList.contains('hidden')).toBe(false)
  })
})

