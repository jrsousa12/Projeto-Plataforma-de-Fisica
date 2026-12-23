import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { montarDom, esc } from '../utils/dom'

/* Testes de unidade de app-relatorio.js: relatório por área e conta na nuvem.
   Testa as funções relatorio() e contaHtml(). */

await import('../../app-relatorio.js')
const AppRelatorio = (window as any).AppRelatorio

describe('AppRelatorio - relatório por área e conta na nuvem', () => {
  let $: ReturnType<typeof montarDom>['$']
  let limpar: () => void

  beforeEach(() => {
    const dom = montarDom(['hp2', 'histbody'])
    $ = dom.$
    limpar = dom.limpar

    ;(window as any).Perfil = {
      ler: vi.fn(() => ({})),
    }
    ;(window as any).Nuvem = {
      ativo: vi.fn(() => true),
      logado: vi.fn(() => false),
      ultima: vi.fn(() => 0),
      codigo: vi.fn(() => ''),
    }
  })

  afterEach(() => {
    limpar()
    delete (window as any).Perfil
    delete (window as any).Nuvem
  })

  it('relatorio com perguntas abaixo de 70% acerto lista elas', () => {
    const Q = [
      { id: 'q001', t: 'el', q: 'Pergunta difícil?', o: ['A', 'B'], a: 0 },
      { id: 'q002', t: 'el', q: 'Pergunta fácil?', o: ['A', 'B'], a: 0 },
    ]
    const HI = { q001: 0, q002: 1 }
    const ST = {
      get: vi.fn((k: string, def: any) => def),
    }

    // q001: 1 acerto de 3 tentativas = 33% (abaixo de 70%)
    // q002: 10 acertos de 10 tentativas = 100% (acima de 70%)
    ;(window as any).Perfil.ler = vi.fn(() => ({
      q001: [3, 1],   // 33% acerto
      q002: [10, 10], // 100% acerto
    }))

    const R = AppRelatorio({ id: 'eletro', Q, HI, ST, esc })
    const html = R.relatorio()

    expect(html).toContain('Perguntas em que você mais erra')
    expect(html).toContain('Pergunta difícil')
    expect(html).toContain('33% em 3 tentativas')
  })

  it('relatorio sem perguntas abaixo de 70% mostra mensagem de vazio', () => {
    const Q = [
      { id: 'q001', t: 'el', q: 'Pergunta fácil?', o: ['A', 'B'], a: 0 },
    ]
    const HI = { q001: 0 }
    const ST = {
      get: vi.fn((k: string, def: any) => def),
    }

    ;(window as any).Perfil.ler = vi.fn(() => ({
      q001: [10, 10], // 100% acerto
    }))

    const R = AppRelatorio({ id: 'eletro', Q, HI, ST, esc })
    const html = R.relatorio()

    expect(html).toContain('Nenhuma pergunta com acerto abaixo de 70%')
  })

  it('contaHtml quando Nuvem não está logado mostra formulário de entrada', () => {
    const Q = { q001: { id: 'q001', t: 'el', q: 'Pergunta?', o: ['A', 'B'], a: 0 } }
    const HI = { q001: 0 }
    const ST = { get: vi.fn((k: string, def: any) => def) }

    ;(window as any).Nuvem = {
      ativo: vi.fn(() => true),
      logado: vi.fn(() => false), // não logado
      ultima: vi.fn(() => 0),
      codigo: vi.fn(() => ''),
    }

    const R = AppRelatorio({ id: 'eletro', Q, HI, ST, esc })
    const html = R.contaHtml()

    expect(html).toContain('Entre com o código')
    expect(html).toContain('ncod')
    expect(html).toContain('nent')
  })

  it('contaHtml quando Nuvem não está ativo mostra mensagem local', () => {
    const Q = { q001: { id: 'q001', t: 'el', q: 'Pergunta?', o: ['A', 'B'], a: 0 } }
    const HI = { q001: 0 }
    const ST = { get: vi.fn((k: string, def: any) => def) }

    ;(window as any).Nuvem = {
      ativo: vi.fn(() => false), // não ativo
    }

    const R = AppRelatorio({ id: 'eletro', Q, HI, ST, esc })
    const html = R.contaHtml()

    expect(html).toContain('Seu histórico fica guardado neste aparelho')
  })
})
