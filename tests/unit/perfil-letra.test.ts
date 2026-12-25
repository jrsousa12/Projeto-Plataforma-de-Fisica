import { describe, it, expect, beforeEach, vi } from 'vitest'

/* perfil.js guarda quantas vezes o aluno marcou cada alternativa (índice 3 da entrada). */

const storage: Record<string, string> = {}
Object.defineProperty(global, 'localStorage', {
  value: {
    getItem: vi.fn((k: string) => (k in storage ? storage[k] : null)),
    setItem: vi.fn((k: string, v: string) => { storage[k] = v }),
    removeItem: vi.fn(), clear: vi.fn(), key: vi.fn(),
  },
  configurable: true,
})
await import('../../perfil.js')
const Perfil = (window as any).Perfil

describe('Perfil.registrar - alternativa marcada', () => {
  beforeEach(() => { Object.keys(storage).forEach((k) => delete storage[k]) })

  it('conta cada letra marcada', () => {
    Perfil.registrar('m001', false, 2)
    Perfil.registrar('m001', false, 2)
    expect(Perfil.ler().m001[3]).toEqual({ 2: 2 })
    Perfil.registrar('m001', true, 0)
    expect(Perfil.ler().m001[3]).toEqual({ 0: 1, 2: 2 })
    expect(Perfil.ler().m001.slice(0, 2)).toEqual([3, 1])
  })

  it('sem letra (ou letra negativa) não cria o índice 3', () => {
    Perfil.registrar('m002', true)
    Perfil.registrar('m002', false, -1)
    expect(Perfil.ler().m002.length).toBe(3)
  })

  it('entrada antiga de 3 posições continua valendo', () => {
    storage['eletriz:perfil'] = JSON.stringify({ m003: [3, 1, Date.now()] })
    expect(Perfil.peso('m003')).toBeGreaterThan(0)
    Perfil.registrar('m003', false, 1)
    expect(Perfil.ler().m003).toEqual([4, 1, expect.any(Number), { 1: 1 }])
  })
})
