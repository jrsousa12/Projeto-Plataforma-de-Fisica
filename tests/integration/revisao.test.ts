import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { montarDom, esc } from '../utils/dom'

/* Migrado de build/t_revisao.py: app-revisao.js com DOM real.
   Mostra uma pergunta já respondida, alterna errada/certa, figura, cálculo e navegação. */

await import('../../app-revisao.js')
const AppRevisao = (window as any).AppRevisao

const TN = { el: 'Eletromagnetismo', co: 'Corrente Elétrica' }
const FIG: Record<string, any> = {
  f1: { a: 'Figura <1>', s: '<circle cx="1" cy="1" r="1"/>' }
}
const Q: any[] = [
  { id: 'q001', t: 'el', q: 'Pergunta <um>?', o: ['A', 'B', 'C'], a: 1, e: 'Explicação 1', c: 0 },
  { id: 'q002', t: 'co', q: 'Pergunta dois?', o: ['X', 'Y'], a: 0, e: 'Explicação 2', c: 0, f: 'f1' },
  { id: 'q003', t: 'co', q: 'Pergunta três?', o: ['V', 'F'], a: 0, e: 'Explicação 3', c: 1 },
  { id: 'q004', t: 'co', q: 'Calcule?', g: { q: 'Calcule 2+2?', e: 'Soma', at: 4 }, c: 1 }
]

describe('Integração: revisão de perguntas (app-revisao.js)', () => {
  let $: ReturnType<typeof montarDom>['$']
  let limpar: () => void
  let fmtE: ReturnType<typeof vi.fn>
  let res: any[]
  let order: number[]
  let i: number
  let R: any

  beforeEach(() => {
    const dom = montarDom(['quiz', 'rvw'])
    $ = dom.$
    limpar = dom.limpar
    window.scrollTo = vi.fn()

    // 2 respostas já dadas (a atual é a pergunta de índice 2, ainda não respondida)
    res = [
      { qi: 0, ok: false, pick: 2, g: null },
      { qi: 1, ok: true, pick: 0, g: null }
    ]
    order = [0, 1, 2]
    i = 2
    fmtE = vi.fn((el: HTMLElement, texto: string) => { el.textContent = texto })

    R = AppRevisao({
      $, Q, FIG, esc, fmtE,
      res: () => res, order: () => order, i: () => i, TN: () => TN
    })
  })

  afterEach(() => {
    limpar()
  })

  it('rvShow mostra a pergunta errada, alternativas marcadas, explicação e botões certos', () => {
    R.rvShow(0)

    expect($('rvw').classList.contains('hidden')).toBe(false)
    expect($('quiz').classList.contains('revmode')).toBe(true)
    expect($('quiz').getAttribute('data-a')).toBe('el')

    const h = $('rvw').querySelector('.rvh')!
    expect(h.textContent).toBe('Revendo pergunta 1 de 3 · Eletromagnetismo ✗ errada')
    expect(h.querySelector('.rvs')!.classList.contains('no')).toBe(true)
    expect($('rvw').querySelector('p.q')!.textContent).toBe('Pergunta <um>?')

    const opts = Array.from($('rvw').querySelectorAll('.opts .opt')) as HTMLButtonElement[]
    expect(opts.length).toBe(3)
    expect(opts.every((b) => b.disabled)).toBe(true)
    expect(opts[1].classList.contains('right')).toBe(true)  // gabarito: B
    expect(opts[2].classList.contains('wrong')).toBe(true)  // escolhida: C
    expect(opts[0].className).toBe('opt')
    expect(opts[0].querySelector('.l')!.textContent).toBe('A')

    // Explicação vai para #rvp pelo formatador de fórmulas
    expect(fmtE).toHaveBeenCalledTimes(1)
    expect(fmtE.mock.calls[0][1]).toBe('Explicação 1')
    expect(fmtE.mock.calls[0][2]).toBe(false)
    expect($('rvp').textContent).toBe('Explicação 1')

    expect($('rvw').querySelector('.fb')!.classList.contains('no')).toBe(true)
    expect(($('rvb') as HTMLButtonElement).disabled).toBe(true)   // 1ª: não volta mais
    expect(($('rvf') as HTMLButtonElement).disabled).toBe(false)
    expect($('rvx').textContent).toBe('Voltar à pergunta 3')
    expect(window.scrollTo).toHaveBeenCalledWith(0, 0)
    expect($('rvw').querySelector('.fig')).toBeNull()
  })

  it('rvf e rvb navegam entre as respostas e atualizam a tela (certa, figura)', () => {
    R.rvShow(0)

    ;($('rvf') as HTMLButtonElement).click()
    expect($('rvw').querySelector('.rvh')!.textContent).toBe('Revendo pergunta 2 de 3 · Corrente Elétrica ✓ certa')
    expect($('rvw').querySelector('.rvs')!.classList.contains('ok')).toBe(true)
    expect($('rvw').querySelector('p.q')!.textContent).toBe('Pergunta dois?')
    expect($('rvw').querySelector('.fb')!.classList.contains('no')).toBe(false)

    // Figura da questão (com aria-label escapado)
    const svg = $('rvw').querySelector('.fig svg')!
    expect(svg).not.toBeNull()
    expect(svg.getAttribute('aria-label')).toBe('Figura <1>')
    expect(svg.querySelector('circle')).not.toBeNull()

    const opts = Array.from($('rvw').querySelectorAll('.opts .opt')) as HTMLButtonElement[]
    expect(opts.length).toBe(2)
    expect(opts[0].classList.contains('right')).toBe(true)
    expect(opts.some((b) => b.classList.contains('wrong'))).toBe(false)

    // k=1 e a pergunta atual é i=2: "Seguinte" fica desabilitado
    expect(($('rvf') as HTMLButtonElement).disabled).toBe(true)
    expect(($('rvb') as HTMLButtonElement).disabled).toBe(false)

    ;($('rvb') as HTMLButtonElement).click()
    expect($('rvw').querySelector('.rvh')!.textContent).toContain('Revendo pergunta 1 de 3')
    expect(($('rvb') as HTMLButtonElement).disabled).toBe(true)
    expect(($('rvf') as HTMLButtonElement).disabled).toBe(false)

    // Volta para a 2 (k=1): nela "Seguinte" fica desabilitado porque k >= i-1
    ;($('rvf') as HTMLButtonElement).click()
    expect($('rvw').querySelector('.rvh')!.textContent).toContain('Revendo pergunta 2 de 3')
    ;($('rvf') as HTMLButtonElement).click()
    expect($('rvw').querySelector('.rvh')!.textContent).toContain('Revendo pergunta 2 de 3')
  })

  it('rvx volta à pergunta atual: sai do modo revisão e limpa a área', () => {
    R.rvShow(1)
    ;($('rvx') as HTMLButtonElement).click()

    expect($('quiz').classList.contains('revmode')).toBe(false)
    expect($('rvw').classList.contains('hidden')).toBe(true)
    expect($('rvw').innerHTML).toBe('')
    expect(window.scrollTo).toHaveBeenCalledWith(0, 0)
  })

  it('rvExit também encerra a revisão e pode ser chamado antes de mostrar', () => {
    R.rvShow(0)
    R.rvExit()
    expect($('quiz').classList.contains('revmode')).toBe(false)
    expect($('rvw').classList.contains('hidden')).toBe(true)
    expect($('rvw').innerHTML).toBe('')
  })

  it('questão de cálculo (com g): sem alternativas e explicação com a resposta dada', () => {
    const R2 = AppRevisao({
      $, Q, FIG, esc, fmtE,
      res: () => [{ qi: 0, ok: false, pick: 2, g: null }, { qi: 3, ok: true, pick: -1, g: Q[3].g }],
      order: () => order, i: () => i, TN: () => TN
    })
    R2.rvShow(1)

    const h = $('rvw').querySelector('.rvh')!
    expect(h.textContent).toBe('Revendo pergunta 2 de 3 · Corrente Elétrica ✓ certa')
    expect($('rvw').querySelector('p.q')!.textContent).toBe('Calcule 2+2?')
    expect($('rvw').querySelector('.opts')).toBeNull()
    expect(fmtE.mock.calls[0][1]).toBe('Soma Resposta: 4')
    expect(fmtE.mock.calls[0][2]).toBe(true)               // tem fórmula: formata
    expect($('rvw').querySelector('.fb')!.classList.contains('no')).toBe(false)
    expect($('rvw').querySelector('.fig')).toBeNull()
    expect($('rvx').textContent).toBe('Voltar à pergunta 3')
    expect(($('rvf') as HTMLButtonElement).disabled).toBe(true)
    expect(($('rvb') as HTMLButtonElement).disabled).toBe(false)
  })

  it('questão comum com fórmula (c=1) também passa true ao formatador', () => {
    const R2 = AppRevisao({
      $, Q, FIG, esc, fmtE,
      res: () => [{ qi: 2, ok: true, pick: 0, g: null }],
      order: () => order, i: () => i, TN: () => TN
    })
    R2.rvShow(0)
    expect(fmtE).toHaveBeenCalledTimes(1)
    expect(fmtE.mock.calls[0][1]).toBe('Explicação 3')
    expect(fmtE.mock.calls[0][2]).toBe(true)
    // Com k=0, "Anterior" fica desabilitado e "Seguinte" fica habilitado (i=2)
    expect(($('rvb') as HTMLButtonElement).disabled).toBe(true)
    expect(($('rvf') as HTMLButtonElement).disabled).toBe(false)
  })

  it('figura inexistente no banco é ignorada sem quebrar', () => {
    const Q2 = Q.map((d) => ({ ...d }))
    Q2[0].f = 'nao-existe'
    const R2 = AppRevisao({
      $, Q: Q2, FIG, esc, fmtE,
      res: () => res, order: () => order, i: () => i, TN: () => TN
    })
    R2.rvShow(0)
    expect($('rvw').querySelector('.fig')).toBeNull()
    expect($('rvw').querySelector('p.q')!.textContent).toBe('Pergunta <um>?')
  })
})
