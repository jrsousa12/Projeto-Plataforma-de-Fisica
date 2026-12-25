import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* nuvem.js envia o código do aluno junto com o histórico (o painel do professor casa pelo código). */

describe('nuvem.js - envia o código do aluno', () => {
  const guardado: Record<string, string> = {}
  beforeEach(() => {
    vi.resetModules()
    Object.keys(guardado).forEach((k) => delete guardado[k])
    ;(window as any).QuizLista = { prefixos: () => ['mec:'] }
    ;(window as any).NUVEM_CONFIG = { apiKey: 'k', projectId: 'p' }
    ;(window as any).localStorage = {
      getItem: vi.fn((k: string) => (k in guardado ? guardado[k] : null)),
      setItem: vi.fn((k: string, v: string) => { guardado[k] = v }),
      removeItem: vi.fn(), clear: vi.fn(), key: vi.fn(() => null),
    }
  })
  afterEach(() => {
    delete (window as any).Nuvem
    delete (window as any).NUVEM_CONFIG
    vi.unstubAllGlobals()
  })

  it('PATCH leva fields.codigo e a máscara inclui codigo', async () => {
    const chamadas: { url: string; op: any }[] = []
    vi.stubGlobal('fetch', vi.fn((url: string, op: any) => {
      chamadas.push({ url, op })
      const corpo = /signInWithPassword/.test(url)
        ? { idToken: 't', localId: 'u1', refreshToken: 'r', expiresIn: '3600' }
        : {}
      return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(corpo) })
    }))
    await import('../../nuvem.js')
    await (window as any).Nuvem.entrar('K7M2-QX9P')
    const patch = chamadas.find((c) => c.op && c.op.method === 'PATCH')!
    expect(patch).toBeTruthy()
    expect(patch.url).toContain('updateMask.fieldPaths=codigo')
    expect(JSON.parse(patch.op.body).fields.codigo.stringValue).toBe('K7M2-QX9P')
  })
})
