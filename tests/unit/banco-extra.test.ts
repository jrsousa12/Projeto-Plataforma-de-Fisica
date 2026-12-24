import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de unidade de banco-extra.js: banco de questões próprias.
   O módulo é um IIFE que expõe window.BancoExtra. Testamos funções puras. */

describe('banco-extra.js - banco de questões próprias', () => {
  beforeEach(() => {
    vi.resetModules()
    document.body.innerHTML = ''
    delete (window as any).BancoExtra
    delete (window as any).BANKS
    delete (window as any).BANKS_ALL
    delete (window as any).BANCO_PROPRIO
    delete (window as any).QUIZZES
    ;(window as any).BANKS = {}
    ;(window as any).BANKS_ALL = {}
    ;(window as any).BANCO_PROPRIO = { custom: {}, ocultas: [] }
    ;(window as any).QUIZZES = {}
  })

  afterEach(() => {
    document.body.innerHTML = ''
    delete (window as any).BancoExtra
    delete (window as any).BANKS
    delete (window as any).BANKS_ALL
    delete (window as any).BANCO_PROPRIO
    delete (window as any).QUIZZES
  })

  it('expõe window.BancoExtra com métodos esperados', async () => {
    await import('../../banco-extra.js')
    const X = (window as any).BancoExtra
    expect(typeof X.editando).toBe('function')
    expect(typeof X.site).toBe('function')
    expect(typeof X.custom).toBe('function')
    expect(typeof X.ocultas).toBe('function')
    expect(typeof X.salvarCustom).toBe('function')
    expect(typeof X.salvarOcultas).toBe('function')
    expect(typeof X.novoId).toBe('function')
    expect(typeof X.limpa).toBe('function')
    expect(typeof X.limpaLista).toBe('function')
    expect(typeof X.limpaOcultas).toBe('function')
    expect(typeof X.valida).toBe('function')
    expect(typeof X.registrar).toBe('function')
    expect(typeof X.aplicar).toBe('function')
  })

  it('editando() retorna false sem localStorage', async () => {
    await import('../../banco-extra.js')
    const X = (window as any).BancoExtra
    expect(X.editando()).toBe(false)
  })

  it('site() retorna BANCO_PROPRIO ou {}', async () => {
    await import('../../banco-extra.js')
    const X = (window as any).BancoExtra
    expect(X.site()).toEqual({ custom: {}, ocultas: [] })
  })

  it('novoId() gera id começando com u', async () => {
    await import('../../banco-extra.js')
    const X = (window as any).BancoExtra
    const id = X.novoId()
    expect(typeof id).toBe('string')
    expect(id.startsWith('u')).toBe(true)
  })

  it('limpa() retorna null para dado inválido', async () => {
    await import('../../banco-extra.js')
    const X = (window as any).BancoExtra
    expect(X.limpa(null, {})).toBe(null)
    expect(X.limpa({}, {})).toBe(null)
  })

  it('valida() retorna erro para enunciado vazio', async () => {
    await import('../../banco-extra.js')
    const X = (window as any).BancoExtra
    const areas = { mec: 1 }
    expect(X.valida({ q: '', t: 'mec', o: ['a', 'b'], a: 0 }, areas)).toBe('Escreva o enunciado.')
  })

  it('valida() retorna erro para área inexistente', async () => {
    await import('../../banco-extra.js')
    const X = (window as any).BancoExtra
    expect(X.valida({ q: 'Pergunta?', t: 'inexistente', o: ['a', 'b'], a: 0 }, {})).toBe(
      'Escolha a área.'
    )
  })

  it('valida() retorna erro para menos de 2 alternativas', async () => {
    await import('../../banco-extra.js')
    const X = (window as any).BancoExtra
    expect(X.valida({ q: 'Pergunta?', t: 'mec', o: ['a'], a: 0 }, { mec: 1 })).toBe(
      'Preencha todas as alternativas.'
    )
  })

  it('valida() retorna vazio para dado válido', async () => {
    await import('../../banco-extra.js')
    const X = (window as any).BancoExtra
    expect(X.valida({ q: 'Pergunta?', t: 'mec', o: ['a', 'b'], a: 0 }, { mec: 1 })).toBe('')
  })

  it('limpaOcultas() filtra ids válidos e limita a 1000', async () => {
    await import('../../banco-extra.js')
    const X = (window as any).BancoExtra
    const r = X.limpaOcultas(['abc', 'def', '123', '', 'muito-longo-mais-de-30-caracteres-xyz'])
    expect(r).toEqual(['abc', 'def', '123'])
  })

  it('limpaLista() filtra perguntas inválidas', async () => {
    await import('../../banco-extra.js')
    const X = (window as any).BancoExtra
    const lista = [
      { id: 'u123', t: 'mec', q: 'Pergunta?', o: ['a', 'b'], a: 0 },
      { id: 'invalido', t: 'mec', q: '', o: [], a: 0 },
    ]
    const r = X.limpaLista(lista, { mec: 1 })
    expect(r.length).toBe(1)
    expect(r[0].id).toBe('u123')
  })
})
