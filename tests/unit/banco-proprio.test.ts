import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de unidade de banco-proprio.js: banco de questões próprias simples.
   O módulo define window.BANCO_PROPRIO = { custom: {}, ocultas: [] }. */

describe('banco-proprio.js - banco de questões próprias', () => {
  beforeEach(() => {
    vi.resetModules()
    document.body.innerHTML = ''
    delete (window as any).BANCO_PROPRIO
  })

  afterEach(() => {
    document.body.innerHTML = ''
    delete (window as any).BANCO_PROPRIO
  })

  it('define window.BANCO_PROPRIO com custom e ocultas', async () => {
    await import('../../banco-proprio.js')
    const BP = (window as any).BANCO_PROPRIO
    expect(BP).toBeDefined()
    expect(BP.custom).toEqual({})
    expect(Array.isArray(BP.ocultas)).toBe(true)
    expect(BP.ocultas).toEqual([])
  })
})
