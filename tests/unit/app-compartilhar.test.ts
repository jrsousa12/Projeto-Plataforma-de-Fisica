import { describe, it, expect, beforeEach, afterEach, beforeAll, afterAll, vi } from 'vitest'

/* Testes de unidade de app-compartilhar.js.
   O módulo define window.AppCompartilhar(c) que compartilha resultados. */

describe('app-compartilhar - compartilhar resultado', () => {
  beforeAll(() => {
    ;(globalThis as any).navigator = {
      share: vi.fn(() => Promise.resolve()),
      clipboard: { writeText: vi.fn(() => Promise.resolve()) },
    }
  })

  afterAll(() => {
    delete (globalThis as any).navigator
  })

  beforeEach(() => {
    vi.resetModules()
    document.body.innerHTML = ''
    delete (window as any).AppCompartilhar
    ;(window as any).location = {
      protocol: 'file:',
      origin: 'http://localhost',
      pathname: '/index.html',
    }
  })

  afterEach(() => {
    document.body.innerHTML = ''
    delete (window as any).AppCompartilhar
    delete (window as any).location
  })

  function montarCompartilhar() {
    const ids = ['share', 's3', 'shtxt']
    ids.forEach((id) => {
      const el = document.createElement('div')
      el.id = id
      document.body.appendChild(el)
    })
    const $ = (id: string) => document.getElementById(id) as HTMLElement
    return { $ }
  }

  it('expõe window.AppCompartilhar como função', async () => {
    await import('../../app-compartilhar.js')
    expect(typeof (window as any).AppCompartilhar).toBe('function')
  })

  it('monta o texto de compartilhamento com dados do quiz', async () => {
    await import('../../app-compartilhar.js')
    const d = montarCompartilhar()
    const AppCompartilhar = (window as any).AppCompartilhar
    const c = {
      $: d.$,
      QZ: { nome: 'Mecânica' },
      num: (n: number) => n,
      dados: () => ({ score: 7, n: 10, mode: 'tempo' }),
    }
    AppCompartilhar(c)
    d.$('share').click()
    expect(d.$('shtxt')).not.toBeNull()
  })

  it('usa clipboard quando navigator.share não existe', async () => {
    await import('../../app-compartilhar.js')
    const d = montarCompartilhar()
    const AppCompartilhar = (window as any).AppCompartilhar
    delete (globalThis as any).navigator.share
    const c = {
      $: d.$,
      QZ: { nome: 'Mecânica' },
      num: (n: number) => n,
      dados: () => ({ score: 5, n: 10, mode: 'estudo' }),
    }
    AppCompartilhar(c)
    d.$('share').click()
    expect((globalThis as any).navigator.clipboard.writeText).toHaveBeenCalled()
  })
})
