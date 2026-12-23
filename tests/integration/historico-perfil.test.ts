import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { montarDom, esc } from '../utils/dom'

/* Integração: a tela de histórico (app-historico.js) lê o armazenamento, usa os gráficos
   (app-graficos.js), o relatório (app-relatorio.js) e o perfil/treino (app-perfil.js + perfil.js). */

await import('../../perfil.js')
await import('../../app-armazenamento.js')
await import('../../app-graficos.js')
await import('../../app-relatorio.js')
await import('../../app-perfil.js')
await import('../../app-historico.js')

const Perfil = (window as any).Perfil
const AppArmazenamento = (window as any).AppArmazenamento
const AppGraficos = (window as any).AppGraficos
const AppRelatorio = (window as any).AppRelatorio
const AppPerfil = (window as any).AppPerfil
const AppHistorico = (window as any).AppHistorico

const IDS = ['histbody', 'hopen', 'hback', 'hclear']

const TN = { el: 'Eletromagnetismo', co: 'Corrente Elétrica' }

const Q = [
  { id: 'q001', t: 'el', q: 'Pergunta um sobre campo?', o: ['A', 'B'], a: 0, e: 'Explicação 1' },
  { id: 'q002', t: 'el', q: 'Pergunta dois sobre força?', o: ['A', 'B'], a: 0, e: 'Explicação 2' },
  { id: 'q003', t: 'co', q: 'Pergunta três sobre corrente?', o: ['A', 'B'], a: 0, e: 'Explicação 3' },
  { id: 'q004', t: 'co', q: 'Pergunta quatro sobre potência?', o: ['A', 'B'], a: 0, e: 'Explicação 4' }
]
const HI: Record<string, number> = { q001: 0, q002: 1, q003: 2, q004: 3 }

function historico() {
  const agora = Date.now()
  return [
    { d: agora - 8 * 864e5, a: { el: [1, 2], co: [1, 1] }, s: 2, n: 3 }, // semana passada
    { d: agora, a: { el: [1, 1] }, s: 1, n: 1 }
  ]
}

describe('Integração: histórico + gráficos + relatório + perfil', () => {
  let $: ReturnType<typeof montarDom>['$']
  let limpar: () => void
  let ST: any
  let HIST: any
  let estudar: ReturnType<typeof vi.fn>
  let goHome: ReturnType<typeof vi.fn>
  let openOnly: ReturnType<typeof vi.fn>

  beforeEach(() => {
    const dom = montarDom(IDS)
    $ = dom.$
    limpar = dom.limpar

    ;(globalThis as any).QuizLista = {
      lista: [{ id: 'eletro', nome: 'Eletromagnetismo', prefixo: 'eletro:' }]
    }

    ST = AppArmazenamento('eletro:', {})
    estudar = vi.fn()
    goHome = vi.fn()
    openOnly = vi.fn()

    const graf = AppGraficos({ TN, esc }).graf
    const rel = AppRelatorio({ id: 'eletro', Q, HI, ST, esc })

    let renderHistRef: () => void
    const perfilUI = AppPerfil({
      $, Q, TN, esc,
      relatorio: rel.relatorio,
      contaHtml: rel.contaHtml,
      poolSel: () => [0, 1, 2, 3],
      estudar,
      renderHist: () => renderHistRef()
    }).perfilUI

    HIST = AppHistorico({
      $, id: 'eletro', QZ: { nome: 'Eletromagnetismo' },
      ST, TN, esc, perfilUI, goHome, openOnly, graf
    })
    renderHistRef = HIST.renderHist
  })

  afterEach(() => {
    limpar()
  })

  it('sem dados: mostra as 3 abas, mensagens de vazio e o quadro de perfil', () => {
    HIST.renderHist()

    expect($('histbody').querySelectorAll('.htab').length).toBe(3)
    expect($('hp1').textContent).toContain('Ainda não há dados')
    expect($('hp0').textContent).toContain('Ainda não há dados')

    const perfil = $('hp2').querySelector('#perfilbox')!
    expect(perfil).not.toBeNull()
    expect(perfil.textContent).toContain('Perguntas dominadas')
    expect(perfil.textContent).toContain('Eletromagnetismo: 0 de 2 perguntas vistas, 0 dominadas')
    expect(perfil.textContent).toContain('Corrente Elétrica: 0 de 2 perguntas vistas, 0 dominadas')
    expect(perfil.textContent).toContain('Nenhuma pergunta com acerto abaixo de 70%')
    expect(perfil.textContent).toContain('Seu histórico fica guardado neste aparelho')
    expect($('hp2').querySelector('#tadapt')).not.toBeNull()
    expect($('hp2').querySelector('#trpior')).toBeNull()
  })

  it('com histórico e perfil: gráfico, resumo por quiz, evolução, ponto fraco e treino', () => {
    // Perfil: q001 errada 2x (0%), q002 certa 2x (100%), q003 certa 1x
    Perfil.registrar('q001', false)
    Perfil.registrar('q001', false)
    Perfil.registrar('q002', true)
    Perfil.registrar('q002', true)
    Perfil.registrar('q003', true)
    ST.set('hist', historico())

    HIST.renderHist()

    // hp1 (este quiz): gráfico SVG + resumo dos números + últimas rodadas
    const hp1 = $('hp1')
    expect(hp1.querySelector('svg')).not.toBeNull()
    expect(hp1.textContent).toContain('2rodadas')
    expect(hp1.textContent).toContain('4questões')
    expect(hp1.textContent).toContain('75%de acerto')
    expect(hp1.textContent).toContain('Eletromagnetismo: 67% (2 de 3)')
    expect(hp1.textContent).toContain('Corrente Elétrica: 100% (1 de 1)')
    expect(hp1.textContent).toContain('2 de 3')
    expect(hp1.textContent).toContain('1 de 1')

    // hp0 (todos os quizzes): usa localStorage "eletro:hist" gravado pelo ST
    const hp0 = $('hp0')
    expect(hp0.textContent).toContain('Eletromagnetismo (este)')
    expect(hp0.textContent).toContain('3 de 4')
    expect(hp0.textContent).toContain('75%')
    expect(hp0.textContent).toContain('2')
    expect(hp0.textContent).toContain('rodadas')

    // hp2: perfil + relatório + conta
    const perfil = $('hp2').querySelector('#perfilbox')!
    expect(perfil.textContent).toContain('Eletromagnetismo: 2 de 2 perguntas vistas, 1 dominadas')
    expect(perfil.textContent).toContain('Corrente Elétrica: 1 de 2 perguntas vistas, 0 dominadas')
    expect(perfil.textContent).toContain('Para reforçar: Eletromagnetismo (50% de acerto)')
    expect(perfil.textContent).toContain('Perguntas em que você mais erra')
    expect(perfil.textContent).toContain('Pergunta um sobre campo?')
    expect(perfil.textContent).toContain('(0% em 2 tentativas)')
    expect(perfil.textContent).toContain('Evolução por semana')

    // Botão "Treinar estas perguntas" (relatório): estuda as piores (q001)
    expect((globalThis as any).__pior).toEqual([0])
    $('trpior').click()
    expect(estudar).toHaveBeenCalledWith([0])

    // Botão "Treino adaptativo": sorteia do pool pelo Perfil.sugerir
    estudar.mockClear()
    $('tadapt').click()
    expect(estudar).toHaveBeenCalledTimes(1)
    const lista = estudar.mock.calls[0][0] as number[]
    expect(lista.slice().sort((a, b) => a - b)).toEqual([0, 1, 2, 3])
  })

  it('as abas alternam hp0/hp1/hp2 e o botão limpar apaga o histórico mas mantém o perfil', () => {
    Perfil.registrar('q001', false)
    Perfil.registrar('q001', false)
    ST.set('hist', historico())
    HIST.renderHist()

    const abas = Array.from($('histbody').querySelectorAll('.htab')) as HTMLElement[]
    const aba = (p: string) => abas.find((b) => b.getAttribute('data-p') === p)!

    // Começa na aba deste quiz
    expect($('hp1').classList.contains('hidden')).toBe(false)
    expect($('hp0').classList.contains('hidden')).toBe(true)
    expect($('hp2').classList.contains('hidden')).toBe(true)
    expect(aba('1').getAttribute('aria-selected')).toBe('true')

    aba('0').click()
    expect($('hp0').classList.contains('hidden')).toBe(false)
    expect($('hp1').classList.contains('hidden')).toBe(true)
    expect($('hp2').classList.contains('hidden')).toBe(true)
    expect(aba('0').getAttribute('aria-selected')).toBe('true')
    expect(aba('0').classList.contains('on')).toBe(true)
    expect(aba('1').getAttribute('aria-selected')).toBe('false')
    expect(aba('1').classList.contains('on')).toBe(false)

    aba('2').click()
    expect($('hp2').classList.contains('hidden')).toBe(false)
    expect($('hp0').classList.contains('hidden')).toBe(true)
    expect($('hp1').classList.contains('hidden')).toBe(true)

    // Limpar histórico: apaga só o histórico; o perfil continua
    expect($('hp1').textContent).toContain('75%de acerto')
    $('hclear').click()
    expect(ST.get('hist', [])).toEqual([])
    expect(localStorage.getItem('eletro:hist')).toBeNull()
    expect($('hp1').textContent).toContain('Ainda não há dados')
    expect($('hp0').textContent).toContain('Ainda não há dados')
    expect(Perfil.ler().q001.slice(0, 2)).toEqual([2, 0])
    const perfil = $('hp2').querySelector('#perfilbox')!
    expect(perfil.textContent).toContain('Eletromagnetismo: 1 de 2 perguntas vistas, 0 dominadas')
  })

  it('hopen abre a tela e renderiza; hback volta para a home', () => {
    Perfil.registrar('q002', true)
    ST.set('hist', historico())

    $('hopen').click()
    expect(openOnly).toHaveBeenCalledWith('hist')
    expect($('hp1').querySelector('svg')).not.toBeNull()
    expect($('hp2').querySelector('#perfilbox')).not.toBeNull()

    $('hback').click()
    expect(goHome).toHaveBeenCalledTimes(1)
  })

  it('uma nova rodada gravada no armazenamento aparece no histórico e no resumo por quiz', () => {
    // 1ª rodada: só el, 1 acerto de 2
    ST.set('hist', [{ d: Date.now(), a: { el: [1, 2] }, s: 1, n: 2 }])
    HIST.renderHist()
    expect($('hp0').textContent).toContain('1 de 2')
    expect($('hp0').textContent).toContain('50%')

    // 2ª rodada: soma co, 2 acertos de 2 -> total 3 de 4 = 75%
    const h = ST.get('hist', [])
    h.push({ d: Date.now(), a: { co: [2, 2] }, s: 2, n: 2 })
    ST.set('hist', h)
    HIST.renderHist()

    expect($('hp0').textContent).toContain('3 de 4')
    expect($('hp0').textContent).toContain('75%')
    expect($('hp1').textContent).toContain('2rodadas')
    expect($('hp1').textContent).toContain('Eletromagnetismo: 50% (1 de 2)')
    expect($('hp1').textContent).toContain('Corrente Elétrica: 100% (2 de 2)')
  })
})
