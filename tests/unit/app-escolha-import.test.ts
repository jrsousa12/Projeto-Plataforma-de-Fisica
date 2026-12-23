import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de unidade de app-escolha.js - tela de escolha do quiz.
   O módulo é um IIFE que executa ao importar; precisa de QuizLista e elementos DOM. */

describe('app-escolha - tela de escolha do quiz', () => {
  beforeEach(() => {
    vi.resetModules()
    document.body.innerHTML = ''
    delete (window as any).QuizLista
    delete (window as any).Meta
    delete (window as any).Perfil
    delete (window as any).BancoExtra
    delete (window as any).__boot
    delete (window as any).Fontes
    delete (window as any).QzFonte
    delete (window as any).NUVEM_CONFIG

    ;(window as any).QuizLista = {
      lista: [
        { id: 'mec', nome: 'Mecânica', prefixo: 'mec:', letra: 'm', arquivos: [] },
        { id: 'onda', nome: 'Ondulatória', prefixo: 'onda:', letra: 'o', arquivos: [] },
      ],
      carregar: vi.fn(() => Promise.resolve()),
    }
    ;(window as any).Meta = { ui: vi.fn(), goal: vi.fn() }
    ;(window as any).Perfil = { ler: vi.fn(() => ({})) }
    ;(window as any).BancoExtra = { registrar: vi.fn() }
    ;(window as any).__boot = vi.fn()
    ;(window as any).QzFonte = { abrir: vi.fn() }
    ;(window as any).Fontes = { abrirEscolha: vi.fn() }
    ;(window as any).location = {
      protocol: 'http:',
      search: '?q=mec',
      href: 'http://localhost:8000/',
    }
    ;(window as any).matchMedia = vi.fn(() => ({ matches: false }))
    ;(globalThis as any).navigator = {
      serviceWorker: { register: vi.fn(() => Promise.resolve()) },
      storage: { persist: vi.fn(() => Promise.resolve()) },
      vibrate: vi.fn(),
    }
    Object.defineProperty(window, 'location', {
      value: (window as any).location,
      configurable: true,
      writable: true,
    })

    // Elementos DOM que o IIFE acessa
    const ids = ['landing', 'mnu', 'mnup', 'fonte', 'fz', 'th', 'pal', 'offl', 'metabar']
    ids.forEach((id) => {
      const el = document.createElement(id === 'metabar' ? 'div' : 'button')
      el.id = id
      document.body.appendChild(el)
    })
    const metabar = document.getElementById('metabar')
    for (let i = 1; i <= 3; i++) {
      const b = document.createElement('button')
      b.setAttribute('data-g', String(i))
      metabar.appendChild(b)
    }
    const landing = document.getElementById('landing')
    for (const q of ['mec', 'onda', 'termo']) {
      const b = document.createElement('button')
      b.setAttribute('data-q', q)
      landing.appendChild(b)
    }
  })

  afterEach(() => {
    document.body.innerHTML = ''
    delete (window as any).QuizLista
    delete (window as any).Meta
    delete (window as any).Perfil
    delete (window as any).BancoExtra
    delete (window as any).__boot
    delete (window as any).Fontes
    delete (window as any).QzFonte
    delete (window as any).NUVEM_CONFIG
    delete (window as any).location
    delete (window as any).matchMedia
    delete (globalThis as any).navigator
  })

  it('app-escolha.js importa sem erros', async () => {
    await import('../../app-escolha.js')
    expect(true).toBe(true)
  })

  it('chama __boot quando q está na URL', async () => {
    await import('../../app-escolha.js')
    const boot = (window as any).__boot
    expect(boot).toHaveBeenCalledWith('mec')
  })
})
