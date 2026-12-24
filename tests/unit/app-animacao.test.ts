import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de unidade de app-animacao.js.
   O módulo define window.AppAnimacao = { montar: montar }.
   Depende de window.AN (figuras-anim.js). */

describe('app-animacao - controles de animação', () => {
  beforeEach(() => {
    vi.resetModules()
    document.body.innerHTML = ''
    delete (window as any).AN
    delete (window as any).AppAnimacao
    ;(window as any).AN = {
      sp: 1,
      cap: { list: [], times: [] },
      run: vi.fn(),
    }
    // Cria um pai para montar
    const pai = document.createElement('div')
    pai.id = 'pai-anim'
    document.body.appendChild(pai)
  })

  afterEach(() => {
    document.body.innerHTML = ''
    delete (window as any).AN
    delete (window as any).AppAnimacao
  })

  it('app-animacao.js importa sem erros', async () => {
    await import('../../app-animacao.js')
    expect(true).toBe(true)
  })

  it('expõe window.AppAnimacao.montar como função', async () => {
    await import('../../app-animacao.js')
    expect(typeof (window as any).AppAnimacao.montar).toBe('function')
  })

  it('montar cria o bloco de animação', async () => {
    await import('../../app-animacao.js')
    const pai = document.getElementById('pai-anim') as HTMLElement
    const A = { h: 140, a: 'Animação teste', s: '<circle cx="10" cy="10" r="5"/>' }
    const esc = (s: string) => s
    ;(window as any).AppAnimacao.montar(pai, A, esc)
    expect(pai.querySelector('.fig')).not.toBeNull()
    expect(pai.querySelector('.anp')).not.toBeNull()
  })
})
