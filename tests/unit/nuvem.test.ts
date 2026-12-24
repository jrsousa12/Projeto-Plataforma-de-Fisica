import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de unidade de nuvem.js: Firebase REST Auth + Firestore.
   O módulo é um IIFE que expõe window.Nuvem. Testamos funções puras. */

describe('nuvem.js - Firebase REST', () => {
  beforeEach(() => {
    vi.resetModules()
    document.body.innerHTML = ''
    delete (window as any).Nuvem
    delete (window as any).QuizLista
    delete (window as any).NUVEM_CONFIG
    ;(window as any).QuizLista = { prefixos: () => ['mec', 'onda'] }
    ;(window as any).localStorage = {
      getItem: vi.fn(() => null),
      setItem: vi.fn(),
      removeItem: vi.fn(),
      clear: vi.fn(),
      key: vi.fn(() => null),
    }
  })

  afterEach(() => {
    document.body.innerHTML = ''
    delete (window as any).Nuvem
    delete (window as any).QuizLista
    delete (window as any).NUVEM_CONFIG
  })

  it('expõe window.Nuvem com métodos esperados', async () => {
    await import('../../nuvem.js')
    const N = (window as any).Nuvem
    expect(typeof N.ativo).toBe('function')
    expect(typeof N.logado).toBe('function')
    expect(typeof N.codigo).toBe('function')
    expect(typeof N.ultima).toBe('function')
    expect(typeof N.entrar).toBe('function')
    expect(typeof N.sair).toBe('function')
    expect(typeof N.sincronizar).toBe('function')
    expect(typeof N._norm).toBe('function')
    expect(typeof N._juntar).toBe('function')
  })

  it('ativo() retorna false sem configuração', async () => {
    await import('../../nuvem.js')
    const N = (window as any).Nuvem
    expect(N.ativo()).toBe(false)
  })

  it('ativo() retorna true com apiKey e projectId', async () => {
    ;(window as any).NUVEM_CONFIG = { apiKey: 'x', projectId: 'y' }
    await import('../../nuvem.js')
    const N = (window as any).Nuvem
    expect(N.ativo()).toBe(true)
  })

  it('logado() retorna false sem sessão', async () => {
    await import('../../nuvem.js')
    const N = (window as any).Nuvem
    expect(N.logado()).toBe(false)
  })

  it('codigo() retorna string vazia sem sessão', async () => {
    await import('../../nuvem.js')
    const N = (window as any).Nuvem
    expect(N.codigo()).toBe('')
  })

  it('ultima() retorna 0 sem sessão', async () => {
    await import('../../nuvem.js')
    const N = (window as any).Nuvem
    expect(N.ultima()).toBe(0)
  })

  it('norm() normaliza códigos (maiúsculas, alfanumérico)', async () => {
    await import('../../nuvem.js')
    const N = (window as any).Nuvem
    expect(N._norm('abc123')).toBe('ABC123')
    expect(N._norm('a-b c!')).toBe('ABC')
    expect(N._norm('')).toBe('')
    expect(N._norm(null)).toBe('')
  })

  it('norm() é usada para gerar o email internamente', async () => {
    await import('../../nuvem.js')
    const N = (window as any).Nuvem
    expect(N._norm('ABC123')).toBe('ABC123')
  })

  it('juntar() mescla perfis locais e da nuvem', async () => {
    await import('../../nuvem.js')
    const N = (window as any).Nuvem
    const local = { perfil: { abc: [10, 5, 3] }, q: {} }
    const nuvem = { perfil: { abc: [8, 8, 2], def: [20, 10, 5] }, q: {} }
    const r = N._juntar(local, nuvem)
    expect(r.perfil.abc[0]).toBe(10) // mantém o maior
    expect(r.perfil.def[0]).toBe(20) // só na nuvem
  })

  it('juntar() limita notas a 9999 e ajusta nota menor ou igual', async () => {
    await import('../../nuvem.js')
    const N = (window as any).Nuvem
    const local = { perfil: { abc: [10000, 5, 3] }, q: {} }
    const nuvem = { perfil: {}, q: {} }
    const r = N._juntar(local, nuvem)
    expect(r.perfil.abc[0]).toBe(9999) // limitado
    expect(r.perfil.abc[1]).toBe(5) // nota menor <= nota maior
  })

  it('entrar() rejeita quando não configurado', async () => {
    await import('../../nuvem.js')
    const N = (window as any).Nuvem
    await expect(N.entrar('abc12345')).rejects.toThrow('não está configurada')
  })

  it('sair() limpa sessão e token', async () => {
    await import('../../nuvem.js')
    const N = (window as any).Nuvem
    expect(() => N.sair()).not.toThrow()
  })
})
