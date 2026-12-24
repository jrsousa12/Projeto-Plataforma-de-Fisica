import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { montarDom, esc } from '../utils/dom'

/* Testes de unidade de app-sessao.js: sessão do quiz com retomada.
   Testa as funções sessGet(), openFontes(), retomar(), retUi(). */

await import('../../app-sessao.js')
const AppSessao = (window as any).AppSessao

describe('AppSessao - sessão do quiz', () => {
  let $: ReturnType<typeof montarDom>['$']
  let limpar: () => void

  beforeEach(() => {
    const dom = montarDom(['home', 'quiz', 'fontes', 'fbody', 'retq', 'fvolta', 'fonteq', 'fpop', 'back', 'exitq', 'exstay', 'exleave'])
    $ = dom.$
    limpar = dom.limpar

    // Mock das funções necessárias
    ;(window as any).ST = {
      get: vi.fn((key: string, def: any) => def),
    }
    ;(window as any).Q = [
      { id: 'q001', t: 'el' },
      { id: 'q002', t: 'el' },
    ]
    ;(window as any).Fontes = {
      tela: vi.fn(),
    }
    ;(window as any).c = {
      running: vi.fn(() => false),
      qPause: vi.fn(),
      save: vi.fn(),
      estacionar: vi.fn(),
      goHome: vi.fn(),
      retomarCom: vi.fn(),
      fmt: (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`,
      setHash: vi.fn(),
    }
  })

  afterEach(() => {
    limpar()
    delete (window as any).ST
    delete (window as any).Q
    delete (window as any).Fontes
    delete (window as any).c
  })

  it('sessGet() retorna null quando não há sessão', () => {
    const S = AppSessao({
      $, ST: { get: vi.fn(() => null) }, Q: [], running: vi.fn(() => false), qPause: vi.fn(), save: vi.fn(), estacionar: vi.fn(), goHome: vi.fn(), retomarCom: vi.fn(), fmt: (s: number) => s, setHash: vi.fn(),
      Fontes: { tela: vi.fn() },
    })
    expect(S.sessGet()).toBeNull()
  })

  it('sessGet() retorna sessão válida', () => {
    const ST = {
      get: vi.fn((key: string, def: any) => {
        if (key === 'sess') return { v: 2, m: 'estudo', ids: ['q001'], r: [{ id: 'q001', ok: true }], el: 0, at: Date.now() }
        return def
      }),
    }
    const S = AppSessao({
      $, ST, Q: [{ id: 'q001', t: 'el' }], running: vi.fn(() => false), qPause: vi.fn(), save: vi.fn(), estacionar: vi.fn(), goHome: vi.fn(), retomarCom: vi.fn(), fmt: (s: number) => s, setHash: vi.fn(),
      Fontes: { tela: vi.fn() },
    })
    const sessao = S.sessGet()
    expect(sessao).not.toBeNull()
    expect(sessao.o).toEqual([0])
  })

  it('openFontes() é uma função que existe', () => {
    const P = AppSessao({
      $, ST: { get: vi.fn(() => null) }, Q: [], running: vi.fn(() => false), qPause: vi.fn(), save: vi.fn(), estacionar: vi.fn(), goHome: vi.fn(), retomarCom: vi.fn(), fmt: (s: number) => s, setHash: vi.fn(),
      Fontes: { tela: vi.fn() },
    })
    expect(typeof P.openFontes).toBe('function')
  })

  it('retomar() chama c.goHome quando não há sessão', () => {
    const goHome = vi.fn()
    const retomarCom = vi.fn()
    const P = AppSessao({
      $, ST: { get: vi.fn(() => null) }, Q: [], running: vi.fn(() => false), qPause: vi.fn(), save: vi.fn(), estacionar: vi.fn(), goHome, retomarCom, fmt: (s: number) => s, setHash: vi.fn(),
      Fontes: { tela: vi.fn() },
    })
    P.sessGet = vi.fn(() => null)
    P.retomar()
    expect(goHome).toHaveBeenCalled()
  })

  it('retUi() esconde botões quando não há sessão', () => {
    const goHome = vi.fn()
    const P = AppSessao({
      $, ST: { get: vi.fn(() => null) }, Q: [], running: vi.fn(() => false), qPause: vi.fn(), save: vi.fn(), estacionar: vi.fn(), goHome, retomarCom: vi.fn(), fmt: (s: number) => s, setHash: vi.fn(),
      Fontes: { tela: vi.fn() },
    })
    P.sessGet = vi.fn(() => null)
    P.retUi()
    expect($('retq').classList.contains('hidden')).toBe(true)
    expect($('fvolta').classList.contains('hidden')).toBe(true)
  })

  it('retUi() mostra botões quando há sessão', () => {
    const ST = { get: vi.fn((k: string) => {
      if (k === 'sess') return { v: 2, m: 'estudo', ids: ['q001'], r: [{ id: 'q001', ok: true }], el: 0, at: Date.now() }
        return null
      }) }
    const P = AppSessao({
      $, ST, Q: [{ id: 'q001', t: 'el' }], running: vi.fn(() => false), qPause: vi.fn(), save: vi.fn(), estacionar: vi.fn(), goHome: vi.fn(), retomarCom: vi.fn(), fmt: (s: number) => s, setHash: vi.fn(),
      Fontes: { tela: vi.fn() },
    })
    P.sessGet = ST.get.bind(ST)
    P.retUi()
    const retq = document.getElementById('retq')!
    expect(retq.classList.contains('hidden')).toBe(false)
  })
})
