import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de unidade de app-sombra.js.
   O módulo é um IIFE que executa ao ser importado; precisa do elemento #topbar. */

describe('app-sombra - sombra na barra superior', () => {
  beforeEach(() => {
    vi.resetModules()
    document.body.innerHTML = ''
    // Cria o elemento #topbar que o IIFE acessa imediatamente
    const topbar = document.createElement('div')
    topbar.id = 'topbar'
    document.body.appendChild(topbar)
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('app-sombra.js importa sem erros', async () => {
    await import('../../app-sombra.js')
    expect(true).toBe(true)
  })
})
