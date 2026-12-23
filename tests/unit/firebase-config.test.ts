import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de unidade de firebase-config.js.
   O módulo define window.NUVEM_CONFIG com apiKey e projectId. */

describe('firebase-config.js - configuração do Firebase', () => {
  beforeEach(() => {
    vi.resetModules()
    document.body.innerHTML = ''
    delete (window as any).NUVEM_CONFIG
  })

  afterEach(() => {
    document.body.innerHTML = ''
    delete (window as any).NUVEM_CONFIG
  })

  it('define window.NUVEM_CONFIG com apiKey e projectId', async () => {
    await import('../../firebase-config.js')
    const C = (window as any).NUVEM_CONFIG
    expect(C).toBeDefined()
    expect(C.apiKey).toBe('')
    expect(C.projectId).toBe('')
  })
})
