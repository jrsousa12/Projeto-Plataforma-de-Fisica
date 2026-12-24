import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de unidade de app-lab-mecanica.js e app-lab-termo.js.
   Ambos definem window.AppLabExperimentos.<area> = function(area).
   Dependem de window.AppLabUtil.formatar. */

describe('app-lab - experimentos de mecânica e termologia', () => {
  beforeEach(() => {
    vi.resetModules()
    document.body.innerHTML = ''
    delete (window as any).AppLabExperimentos
    delete (window as any).AppLabUtil
    ;(window as any).AppLabExperimentos = {}
    ;(window as any).AppLabUtil = {
      formatar: vi.fn((v: number, d: number) => Number(v).toFixed(d)),
    }
  })

  afterEach(() => {
    document.body.innerHTML = ''
    delete (window as any).AppLabExperimentos
    delete (window as any).AppLabUtil
  })

  it('app-lab-mecanica.js define AppLabExperimentos.mecanica', async () => {
    await import('../../app-lab-mecanica.js')
    expect(typeof (window as any).AppLabExperimentos.mecanica).toBe('function')
  })

  it('app-lab-mecanica renderiza o cartão e calcula lançamento oblíquo', async () => {
    await import('../../app-lab-mecanica.js')
    const area = document.createElement('div')
    document.body.appendChild(area)
    ;(window as any).AppLabExperimentos.mecanica(area)
    expect(area.innerHTML).toContain('Lançamento oblíquo')
    expect(area.innerHTML).toContain('lab-trajetoria')
    expect(area.querySelector('#lab-velocidade-valor')?.textContent).toBe('20')
    expect(area.querySelector('#lab-lancamento-angulo-valor')?.textContent).toBe('45')
  })

  it('app-lab-termo.js define AppLabExperimentos.termo', async () => {
    await import('../../app-lab-termo.js')
    expect(typeof (window as any).AppLabExperimentos.termo).toBe('function')
  })

  it('app-lab-termo renderiza o cartão de aquecimento', async () => {
    await import('../../app-lab-termo.js')
    const area = document.createElement('div')
    document.body.appendChild(area)
    ;(window as any).AppLabExperimentos.termo(area)
    expect(area.innerHTML).toContain('Aquecimento de um material')
    expect(area.innerHTML).toContain('lab-termometro-enchimento')
    expect(area.querySelector('#lab-massa-valor')?.textContent).toBe('500')
    expect(area.querySelector('#lab-energia-valor')?.textContent).toBe('5000')
  })
})
