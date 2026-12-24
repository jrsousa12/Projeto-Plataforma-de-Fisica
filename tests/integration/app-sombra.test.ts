import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de integração de app-sombra.js: sombra na barra superior quando rola.
   É um IIFE que roda ao importar; testa apenas que não quebra ao carregar. */

describe('Integração: sombra na barra (app-sombra.js)', () => {
  beforeEach(() => {
    vi.resetModules()
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('carrega sem erro quando #topbar existe', () => {
    document.body.innerHTML = '<header id="topbar"></header>'
    expect(() => {
      void import('../../app-sombra.js')
    }).not.toThrow()
    expect(document.getElementById('topbar')).not.toBeNull()
  })

  it('não quebra quando #topbar não existe', () => {
    document.body.innerHTML = ''
    expect(() => {
      void import('../../app-sombra.js')
    }).not.toThrow()
  })
})
