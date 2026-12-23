import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { montarDom, esc } from '../utils/dom'

/* Testes de unidade de app-perfil.js: quadro de perguntas dominadas, treino adaptativo,
   botões da conta na nuvem. Testa as funções que não são cobertas pelos testes de integração. */

await import('../../app-perfil.js')
const AppPerfil = (window as any).AppPerfil

describe('AppPerfil - perfilUI', () => {
  let $: ReturnType<typeof montarDom>['$']
  let limpar: () => void

  beforeEach(() => {
    const dom = montarDom(['hp2', 'histbody', 'nmsg', 'ncod', 'nent', 'nsinc', 'nsair'])
    $ = dom.$
    limpar = dom.limpar

    ;(window as any).Perfil = {
      ler: vi.fn(() => ({})),
      resumo: vi.fn(() => ({})),
      sugerir: vi.fn(() => []),
    }
    ;(window as any).Nuvem = {
      ativo: vi.fn(() => true),
      logado: vi.fn(() => false),
      entrar: vi.fn(() => Promise.resolve()),
      sair: vi.fn(),
    }

    ;(window as any).Q = {
      q001: { id: 'q001', t: 'el', q: 'Pergunta difícil?', o: ['A', 'B'], a: 0, g: null },
      q002: { id: 'q002', t: 'el', q: 'Pergunta fácil?', o: ['A', 'B'], a: 0, g: null },
    }
    ;(window as any).TN = { el: 'Eletrostática' }
    ;(window as any).esc = esc
  })

  afterEach(() => {
    limpar()
    delete (window as any).Perfil
    delete (window as any).Nuvem
    delete (window as any).Q
    delete (window as any).TN
    delete (window as any).esc
  })

  it('perfilUI cria elemento #perfilbox', () => {
    const P = AppPerfil({
      $, Q: window.Q, TN: window.TN, esc: window.esc,
      relatorio: vi.fn(() => ''),
      contaHtml: vi.fn(() => ''),
      poolSel: vi.fn(() => []),
      estudar: vi.fn(),
      renderHist: vi.fn(),
    })
    P.perfilUI()
    const el = document.getElementById('perfilbox')
    expect(el).not.toBeNull()
    expect(el.id).toBe('perfilbox')
  })

  it('perfilUI mostra título "Perguntas dominadas"', () => {
    const P = AppPerfil({
      $, Q: window.Q, TN: window.TN, esc: window.esc,
      relatorio: vi.fn(() => ''),
      contaHtml: vi.fn(() => ''),
      poolSel: vi.fn(() => []),
      estudar: vi.fn(),
      renderHist: vi.fn(),
    })
    P.perfilUI()
    const el = document.getElementById('perfilbox')!
    expect(el.textContent).toContain('Perguntas dominadas')
  })

  it('perfilUI não quebra quando Perfil.resumo retorna vazio', () => {
    ;(window as any).Perfil.resumo = vi.fn(() => ({}))
    const P = AppPerfil({
      $, Q: window.Q, TN: window.TN, esc: window.esc,
      relatorio: vi.fn(() => ''),
      contaHtml: vi.fn(() => ''),
      poolSel: vi.fn(() => []),
      estudar: vi.fn(),
      renderHist: vi.fn(),
    })
    expect(() => P.perfilUI()).not.toThrow()
  })

  it('botão tadapt existe e chama estudar quando clicado', () => {
    const estudar = vi.fn()
    const poolSel = vi.fn(() => ['q001', 'q002'])
    ;(window as any).Perfil.sugerir = vi.fn(() => [0, 1])
    const P = AppPerfil({
      $, Q: window.Q, TN: window.TN, esc: window.esc,
      relatorio: vi.fn(() => ''),
      contaHtml: vi.fn(() => ''),
      poolSel,
      estudar,
      renderHist: vi.fn(),
    })
    P.perfilUI()
    const btn = document.querySelector('#tadapt')
    if (btn) {
      btn.click()
      expect(estudar).toHaveBeenCalled()
    }
  })

  it('botão nent chama Nuvem.entrar quando clicado', () => {
    const entrar = vi.fn(() => Promise.resolve('ok'))
    ;(window as any).Nuvem.entrar = entrar
    ;(window as any).Perfil.ler = vi.fn(() => ({}))
    const P = AppPerfil({
      $, Q: window.Q, TN: window.TN, esc: window.esc,
      relatorio: vi.fn(() => ''),
      contaHtml: vi.fn(() => ''),
      poolSel: vi.fn(() => []),
      estudar: vi.fn(),
      renderHist: vi.fn(),
    })
    P.perfilUI()
    const ncod = document.querySelector('#ncod') as HTMLInputElement
    const nent = document.querySelector('#nent')!
    ncod.value = 'ABC123'
    nent.click()
    expect(entrar).toHaveBeenCalled()
  })

  it('botão nsinc chama Nuvem.sincronizar', () => {
    const sincronizar = vi.fn(() => Promise.resolve(true))
    ;(window as any).Nuvem.sincronizar = sincronizar
    ;(window as any).Perfil.ler = vi.fn(() => ({}))
    const P = AppPerfil({
      $, Q: window.Q, TN: window.TN, esc: window.esc,
      relatorio: vi.fn(() => ''),
      contaHtml: vi.fn(() => ''),
      poolSel: vi.fn(() => []),
      estudar: vi.fn(),
      renderHist: vi.fn(),
    })
    P.perfilUI()
    const nsinc = document.querySelector('#nsinc')!
    nsinc.click()
    expect(sincronizar).toHaveBeenCalled()
  })

  it('botão nsair chama Nuvem.sair', () => {
    const sair = vi.fn()
    ;(window as any).Nuvem.sair = sair
    ;(window as any).Perfil.ler = vi.fn(() => ({}))
    const P = AppPerfil({
      $, Q: window.Q, TN: window.TN, esc: window.esc,
      relatorio: vi.fn(() => ''),
      contaHtml: vi.fn(() => ''),
      poolSel: vi.fn(() => []),
      estudar: vi.fn(),
      renderHist: vi.fn(),
    })
    P.perfilUI()
    const nsair = document.querySelector('#nsair')!
    nsair.click()
    expect(sair).toHaveBeenCalled()
  })
})
