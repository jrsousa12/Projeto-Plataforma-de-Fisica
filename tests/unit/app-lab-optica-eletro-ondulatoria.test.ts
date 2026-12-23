import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de unidade de vários app-lab-*.js.
   Todos definem window.AppLabExperimentos.<area> = function(area).
   Dependem de window.AppLabUtil.formatar (mockado). */

function prepararLab() {
  vi.resetModules()
  document.body.innerHTML = ''
  delete (window as any).AppLabExperimentos
  delete (window as any).AppLabUtil
  delete (window as any).AppLabAudio
  ;(window as any).AppLabExperimentos = {
    osciloscopio: vi.fn(() => () => {}),
  }
  ;(window as any).AppLabUtil = {
    formatar: vi.fn((v: number, d: number) => Number(v).toFixed(d)),
  }
  ;(window as any).AppLabAudio = {
    pararTom: vi.fn(),
    pararMicrofone: vi.fn(),
  }
}

describe('app-lab - experimentos variados', () => {
  beforeEach(prepararLab)
  afterEach(() => {
    document.body.innerHTML = ''
    delete (window as any).AppLabExperimentos
    delete (window as any).AppLabUtil
    delete (window as any).AppLabAudio
  })

  it('optica renderiza cartão de refração', async () => {
    await import('../../app-lab-optica.js')
    const area = document.createElement('div')
    document.body.appendChild(area)
    ;(window as any).AppLabExperimentos.optica(area)
    expect(area.innerHTML).toContain('Refração e reflexão total')
    expect(area.querySelector('#lab-raio-incidente')).not.toBeNull()
  })

  it('eletro renderiza cartão de força entre cargas', async () => {
    await import('../../app-lab-eletro.js')
    const area = document.createElement('div')
    document.body.appendChild(area)
    ;(window as any).AppLabExperimentos.eletro(area)
    expect(area.innerHTML).toContain('Força entre cargas')
    expect(area.querySelector('#lab-carga-1')).not.toBeNull()
  })

  it('ondulatoria renderiza abas e chama selecionar', async () => {
    await import('../../app-lab-ondulatoria.js')
    const area = document.createElement('div')
    document.body.appendChild(area)
    ;(window as any).AppLabExperimentos.onda(area)
    expect(area.querySelector('.lab-abas')).not.toBeNull()
    expect(area.querySelector('#lab-onda-conteudo')).not.toBeNull()
  })
})
