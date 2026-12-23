import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de unidade de app-lab.js.
   Define window.AppLabExperimentos, window.AppLabUtil e window.AppLab.
   Depende de window.QuizLista, window.AppLabAudio (mockados). */

describe('app-lab - controle principal do laboratório', () => {
  beforeEach(() => {
    vi.resetModules()
    document.body.innerHTML = ''
    delete (window as any).AppLab
    delete (window as any).QuizLista
    delete (window as any).AppLabAudio
    ;(window as any).AppLabAudio = {
      pararTom: vi.fn(),
      pararMicrofone: vi.fn(),
      limpar: vi.fn(),
    }
    ;(window as any).QuizLista = {
      lista: [
        { id: 'mec', nome: 'Mecânica' },
        { id: 'onda', nome: 'Ondulatória' },
      ],
      por: vi.fn((id: string) => ({ id, nome: id })),
    }
    // Cria o elemento #lab que o módulo acessa
    const lab = document.createElement('div')
    lab.id = 'lab'
    document.body.appendChild(lab)
    ;(globalThis as any).getComputedStyle = vi.fn(() => ({
      getPropertyValue: () => '',
    }))
  })

  afterEach(() => {
    document.body.innerHTML = ''
    delete (window as any).AppLab
    delete (window as any).QuizLista
    delete (window as any).AppLabAudio
    delete (globalThis as any).getComputedStyle
  })

  it('define window.AppLabExperimentos e window.AppLabUtil', async () => {
    await import('../../app-lab.js')
    expect((window as any).AppLabExperimentos).toEqual({})
    expect(typeof (window as any).AppLabUtil.paleta).toBe('function')
    expect(typeof (window as any).AppLabUtil.formatar).toBe('function')
  })

  it('AppLabUtil.formatar formata números em pt-BR', async () => {
    await import('../../app-lab.js')
    const f = (window as any).AppLabUtil.formatar
    expect(f(1234.5, 2)).toBe('1.234,50')
    expect(f(0, 0)).toBe('0')
  })

  it('expõe window.AppLab com render e cleanup', async () => {
    await import('../../app-lab.js')
    expect(typeof (window as any).AppLab.render).toBe('function')
    expect(typeof (window as any).AppLab.cleanup).toBe('function')
  })

  it('AppLab.render monta o LAB com áreas', async () => {
    await import('../../app-lab.js')
    ;(window as any).AppLabExperimentos.paineis = vi.fn(() => () => {})
    const AppLab = (window as any).AppLab
    AppLab.render('mec')
    expect(document.getElementById('lab')?.innerHTML).toContain('LAB de Física')
    expect(document.getElementById('lab-area-mec')).not.toBeNull()
  })
})
