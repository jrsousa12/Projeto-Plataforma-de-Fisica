import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de unidade de app-folha.js.
   O módulo define window.AppFolha(c) que monta lista de exercícios/prova.
   Retorna { renderSheet: renderSheet }. */

describe('app-folha - lista de exercícios e prova', () => {
  beforeEach(() => {
    vi.resetModules()
    document.body.innerHTML = ''
    delete (window as any).AppFolha
  })

  afterEach(() => {
    document.body.innerHTML = ''
    delete (window as any).AppFolha
  })

  function montarFolha(): { $: (id: string) => HTMLElement } {
    const ids = ['sheetbody', 'sopts', 'sn', 'sfm', 'sg', 'scc', 'sh', 'sback', 'sopen', 'snew', 'sprint']
    ids.forEach((id) => {
      const el = document.createElement(id === 'sn' || id === 'sfm' || id === 'sh' ? 'input' : 'div')
      el.id = id
      document.body.appendChild(el)
    })
    // sheetbody precisa de parentNode (document.body)
    const $ = (id: string) => document.getElementById(id) as HTMLElement
    return { $ }
  }

  it('expõe window.AppFolha como função', async () => {
    await import('../../app-folha.js')
    expect(typeof (window as any).AppFolha).toBe('function')
  })

  it('AppFolha aceita configuração e retorna renderSheet', async () => {
    await import('../../app-folha.js')
    const d = montarFolha()
    const AppFolha = (window as any).AppFolha
    const c = {
      $: d.$,
      id: 'mec',
      Q: [{ t: 'mu', q: 'Pergunta?', o: ['a', 'b'], a: 0 }],
      QZ: { nome: 'Mecânica' },
      TN: { mu: 'Movimento uniforme' },
      sel: () => ['mu'],
      shuf: (arr: any[]) => arr,
      goHome: vi.fn(),
      openOnly: vi.fn(),
      esc: (s: string) => s,
    }
    const resultado = AppFolha(c)
    expect(typeof resultado.renderSheet).toBe('function')
  })

  it('AppFolha executa renderSheet sem erros', async () => {
    await import('../../app-folha.js')
    const d = montarFolha()
    const AppFolha = (window as any).AppFolha
    const c = {
      $: d.$,
      id: 'mec',
      Q: [{ t: 'mu', q: 'Pergunta de teste?', o: ['Alternativa A', 'Alternativa B'], a: 0 }],
      QZ: { nome: 'Mecânica' },
      TN: { mu: 'Movimento uniforme' },
      sel: () => ['mu'],
      shuf: (arr: any[]) => arr,
      goHome: vi.fn(),
      openOnly: vi.fn(),
      esc: (s: string) => s,
    }
    expect(() => AppFolha(c)).not.toThrow()
    expect(typeof d.$('sheetbody')?.innerHTML).toBe('string')
  })
})
