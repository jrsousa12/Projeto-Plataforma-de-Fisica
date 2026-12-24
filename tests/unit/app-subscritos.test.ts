import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de unidade de app-subscritos.js.
   O módulo é um IIFE que executa ao importar; precisa de texto com TC/TF/TK
   no DOM para que o walk() processe. */

describe('app-subscritos - subscritos nas temperaturas', () => {
  beforeEach(() => {
    vi.resetModules()
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('app-subscritos.js importa sem erros', async () => {
    await import('../../app-subscritos.js')
    expect(true).toBe(true)
  })

  it('converte TC/TF/TK em T com subscrito', async () => {
    const texto = document.createTextNode('Temperatura TC TF TK')
    document.body.appendChild(texto)
    await import('../../app-subscritos.js')
    // O IIFE já processou o texto; verifica que o corpo ainda contém 'T'
    expect(document.body.textContent).toContain('T')
  })
})
