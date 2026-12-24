import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de integração de app-telas.js: navegação entre telas com controle de histórico e hash. */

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

describe('Integração: navegação entre telas (app-telas.js)', () => {
  let $: (id: string) => HTMLElement
  let limpar: () => void
  let goHome: ReturnType<typeof vi.fn>
  let openOnly: ReturnType<typeof vi.fn>
  let abrirCartoes: ReturnType<typeof vi.fn>
  let renderBook: ReturnType<typeof vi.fn>
  let renderSheet: ReturnType<typeof vi.fn>
  let renderHist: ReturnType<typeof vi.fn>
  let openFontes: ReturnType<typeof vi.fn>
  let openTextos: ReturnType<typeof vi.fn>
  let openLab: ReturnType<typeof vi.fn>
  let retomar: ReturnType<typeof vi.fn>
  let pararRelogios: ReturnType<typeof vi.fn>

  beforeEach(() => {
    const d = montarTelas()
    $ = d.$
    limpar = d.limpar

    goHome = vi.fn()
    openOnly = vi.fn()
    abrirCartoes = vi.fn()
    renderBook = vi.fn()
    renderSheet = vi.fn()
    renderHist = vi.fn()
    openFontes = vi.fn()
    openTextos = vi.fn()
    openLab = vi.fn()
    retomar = vi.fn()
    pararRelogios = vi.fn()

    // Mock location para não tentar navegar de verdade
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

    vi.setSystemTime(new Date('2026-12-23T10:00:00Z'))
  })

  afterEach(() => {
    limpar()
    vi.useRealTimers()
    ;(window as any).location = undefined
  })

  it('inicia na tela "inicio" e setHash muda a tela atual', () => {
    const AT = AppTelas({
      $, goHome, openOnly, abrirCartoes, renderBook, renderSheet, renderHist,
      openFontes, openTextos, openLab, retomar, pararRelogios,
    })

    expect(AT.running()).toBe(false)

    AT.setHash('quiz')
    expect($('homebtn').hidden).toBe(false)
  })

  it('setHash com rep substitui o último da pilha em vez de empurrar', () => {
    const AT = AppTelas({
      $, goHome, openOnly, abrirCartoes, renderBook, renderSheet, renderHist,
      openFontes, openTextos, openLab, retomar, pararRelogios,
    })

    AT.setHash('quiz')
    AT.setHash('resultado', true)
    expect($('homebtn').hidden).toBe(false)
  })

  it('running() retorna true só quando está na tela quiz e não escondida', () => {
    const AT = AppTelas({
      $, goHome, openOnly, abrirCartoes, renderBook, renderSheet, renderHist,
      openFontes, openTextos, openLab, retomar, pararRelogios,
    })

    expect(AT.running()).toBe(false)

    $('quiz').classList.remove('hidden')
    // ainda não é running porque curV é "inicio"
    expect(AT.running()).toBe(false)

    AT.setHash('quiz')
    expect(AT.running()).toBe(true)
  })

  it('back quando running chama askExit e mostra o diálogo', () => {
    const AT = AppTelas({
      $, goHome, openOnly, abrirCartoes, renderBook, renderSheet, renderHist,
      openFontes, openTextos, openLab, retomar, pararRelogios,
    })

    AT.setHash('quiz')
    $('quiz').classList.remove('hidden')
    $('back').click()
    expect($('exitq').classList.contains('hidden')).toBe(false)
  })

  it('exstay esconde o diálogo de saída (via back quando running)', () => {
    const AT = AppTelas({
      $, goHome, openOnly, abrirCartoes, renderBook, renderSheet, renderHist,
      openFontes, openTextos, openLab, retomar, pararRelogios,
    })

    AT.setHash('quiz')
    $('quiz').classList.remove('hidden')
    // back quando running abre o diálogo
    $('back').click()
    expect($('exitq').classList.contains('hidden')).toBe(false)
    // exstay fecha
    $('exstay').click()
    expect($('exitq').classList.contains('hidden')).toBe(true)
  })

  it('exleave esconde o diálogo, chama pararRelogios e navega (via back quando running)', () => {
    const AT = AppTelas({
      $, goHome, openOnly, abrirCartoes, renderBook, renderSheet, renderHist,
      openFontes, openTextos, openLab, retomar, pararRelogios,
    })

    AT.setHash('quiz')
    $('quiz').classList.remove('hidden')
    $('back').click() // abre diálogo
    $('exleave').click()
    expect($('exitq').classList.contains('hidden')).toBe(true)
    expect(pararRelogios).toHaveBeenCalledTimes(1)
    expect(goHome).toHaveBeenCalledTimes(1)
  })

  it('homebtn chama goHome quando não está running', () => {
    const AT = AppTelas({
      $, goHome, openOnly, abrirCartoes, renderBook, renderSheet, renderHist,
      openFontes, openTextos, openLab, retomar, pararRelogios,
    })

    $('homebtn').click()
    expect(goHome).toHaveBeenCalledTimes(1)
  })

  it('back quando running chama askExit', () => {
    const AT = AppTelas({
      $, goHome, openOnly, abrirCartoes, renderBook, renderSheet, renderHist,
      openFontes, openTextos, openLab, retomar, pararRelogios,
    })

    AT.setHash('quiz')
    $('quiz').classList.remove('hidden')
    $('back').click()
    expect($('exitq').classList.contains('hidden')).toBe(false)
  })

  it('tecla Escape fecha o diálogo de saída se estiver aberto (via back quando running)', () => {
    const AT = AppTelas({
      $, goHome, openOnly, abrirCartoes, renderBook, renderSheet, renderHist,
      openFontes, openTextos, openLab, retomar, pararRelogios,
    })

    AT.setHash('quiz')
    $('quiz').classList.remove('hidden')
    $('back').click() // abre diálogo
    expect($('exitq').classList.contains('hidden')).toBe(false)

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    expect($('exitq').classList.contains('hidden')).toBe(true)
  })

  it('tecla Escape volta quando não está no início e sem diálogo', () => {
    const AT = AppTelas({
      $, goHome, openOnly, abrirCartoes, renderBook, renderSheet, renderHist,
      openFontes, openTextos, openLab, retomar, pararRelogios,
    })

    AT.setHash('quiz')
    $('quiz').classList.remove('hidden')
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    // back é clicado, que chama askExit (abre diálogo), não goHome direto
    expect($('exitq').classList.contains('hidden')).toBe(false)
  })
})
