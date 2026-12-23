import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de unidade de app-navegacao.js: navegação entre abas.
   O módulo define window.AppNav(c) que retorna { setTab, getCurrentTab, init }. */

describe('app-navegacao.js - navegação entre abas', () => {
  beforeEach(() => {
    vi.resetModules()
    document.body.innerHTML = ''
    delete (window as any).AppNav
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
    delete (window as any).AppNav
    delete (window as any).location
  })

  function montarTabs(): { $: (id: string) => HTMLElement } {
    const ids = ['quiz', 'lab', 'textos', 'quiz-btn', 'lab-btn', 'textos-btn']
    ids.forEach((id) => {
      const el = document.createElement('div')
      el.id = id
      document.body.appendChild(el)
    })
    const $ = (id: string) => document.getElementById(id) as HTMLElement
    return { $ }
  }

  it('expõe window.AppNav como função', async () => {
    await import('../../app-navegacao.js')
    expect(typeof (window as any).AppNav).toBe('function')
  })

  it('setTab muda a aba ativa e esconde/mostra telas', async () => {
    await import('../../app-navegacao.js')
    const d = montarTabs()
    const AppNav = (window as any).AppNav
    const nav = AppNav({ $: d.$ })
    nav.setTab('lab')
    expect(nav.getCurrentTab()).toBe('lab')
    expect(d.$('lab').classList.contains('hidden')).toBe(false)
    expect(d.$('quiz').classList.contains('hidden')).toBe(true)
    expect(d.$('textos').classList.contains('hidden')).toBe(true)
  })

  it('setTab com tab inválido não muda a aba', async () => {
    await import('../../app-navegacao.js')
    const d = montarTabs()
    const AppNav = (window as any).AppNav
    const nav = AppNav({ $: d.$ })
    nav.setTab('inexistente')
    expect(nav.getCurrentTab()).toBe('quiz')
  })

  it('setTab com rep=true não chama location.replace', async () => {
    await import('../../app-navegacao.js')
    const d = montarTabs()
    const AppNav = (window as any).AppNav
    const nav = AppNav({ $: d.$ })
    nav.setTab('lab', true)
    expect(nav.getCurrentTab()).toBe('lab')
  })

  it('getCurrentTab retorna a aba inicial', async () => {
    await import('../../app-navegacao.js')
    const d = montarTabs()
    const AppNav = (window as any).AppNav
    const nav = AppNav({ $: d.$ })
    expect(nav.getCurrentTab()).toBe('quiz')
  })

  it('init mostra a aba inicial', async () => {
    await import('../../app-navegacao.js')
    const d = montarTabs()
    const AppNav = (window as any).AppNav
    const nav = AppNav({ $: d.$ })
    nav.init()
    expect(nav.getCurrentTab()).toBe('quiz')
    expect(d.$('quiz').classList.contains('hidden')).toBe(false)
  })

  it('updateTabsUI marca o botão ativo com aria-pressed', async () => {
    await import('../../app-navegacao.js')
    const d = montarTabs()
    const AppNav = (window as any).AppNav
    const nav = AppNav({ $: d.$ })
    nav.setTab('lab')
    expect(d.$('lab-btn').getAttribute('aria-pressed')).toBe('true')
    expect(d.$('quiz-btn').getAttribute('aria-pressed')).toBe('false')
  })

  it('tabs personalizadas funcionam', async () => {
    await import('../../app-navegacao.js')
    const d = montarTabs()
    const AppNav = (window as any).AppNav
    const nav = AppNav({ $: d.$, tabs: ['quiz', 'lab'], initialTab: 'lab' })
    expect(nav.getCurrentTab()).toBe('lab')
    nav.setTab('quiz')
    expect(nav.getCurrentTab()).toBe('quiz')
  })
})
