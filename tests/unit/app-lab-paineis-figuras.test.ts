import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de unidade de app-lab-paineis.js e app-lab-figuras.js.
   Ambos dependem de window.AppLabExperimentos.<area> e window.AppLabUtil.formatar (mockados). */

describe('app-lab - paineis e figuras', () => {
  beforeEach(() => {
    vi.resetModules()
    document.body.innerHTML = ''
    delete (window as any).AppLabExperimentos
    delete (window as any).AppLabUtil
    delete (window as any).AppAnimacao
    delete (window as any).QuizLista
    delete (window as any).AN
    delete (window as any).ANIM
    ;(window as any).AppLabExperimentos = {
      eletro: vi.fn(() => () => {}),
      termo: vi.fn(() => () => {}),
      optica: vi.fn(() => () => {}),
      mecanica: vi.fn(() => () => {}),
      figuras: vi.fn(() => () => {}),
    }
    ;(window as any).AppLabUtil = {
      formatar: vi.fn((v: number, d: number) => Number(v).toFixed(d)),
    }
    ;(window as any).AppAnimacao = { montar: vi.fn() }
    ;(window as any).QuizLista = {
      por: vi.fn(() => ({ arquivos: [] })),
    }
    ;(window as any).AN = { reg: vi.fn(), _cap: vi.fn() }
    ;(window as any).ANIM = {}
  })

  afterEach(() => {
    document.body.innerHTML = ''
    delete (window as any).AppLabExperimentos
    delete (window as any).AppLabUtil
    delete (window as any).AppAnimacao
    delete (window as any).QuizLista
    delete (window as any).AN
    delete (window as any).ANIM
  })

  it('paineis renderiza cartão com abas de experimento e animações', async () => {
    await import('../../app-lab-paineis.js')
    const area = document.createElement('div')
    document.body.appendChild(area)
    ;(window as any).AppLabExperimentos.paineis(area, 'termo')
    expect(area.innerHTML).toContain('Experimento e animações')
    expect(area.querySelector('#lab-painel')).not.toBeNull()
  })

  it('paineis lança erro para área não cadastrada', async () => {
    await import('../../app-lab-paineis.js')
    const area = document.createElement('div')
    document.body.appendChild(area)
    expect(() => {
      ;(window as any).AppLabExperimentos.paineis(area, 'inexistente')
    }).toThrow('não cadastrado')
  })

  it('figuras renderiza cartão de animações', async () => {
    await import('../../app-lab-figuras.js')
    const area = document.createElement('div')
    document.body.appendChild(area)
    ;(window as any).AppLabExperimentos.figuras(area, 'mec')
    expect(area.innerHTML).toContain('Animações existentes')
    expect(area.querySelector('#lab-lista-cenas')).not.toBeNull()
  })
})
