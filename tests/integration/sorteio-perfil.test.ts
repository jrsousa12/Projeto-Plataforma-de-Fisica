import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { montarDom, esc } from '../utils/dom'
import { Q, HI, TN } from '../fixtures/banco'

/* Integração: o sorteio (app-sorteio.js) usa o caderno salvo no armazenamento como reforço
   e o perfil (perfil.js) pondera o treino adaptativo com o que o aluno errou. */

await import('../../perfil.js')
await import('../../app-armazenamento.js')
await import('../../app-caderno.js')
await import('../../app-sorteio.js')

const Perfil = (window as any).Perfil
const AppArmazenamento = (window as any).AppArmazenamento
const AppCaderno = (window as any).AppCaderno
const AppSorteio = (window as any).AppSorteio

const IDS = ['bback', 'bclear', 'bexp', 'bimp', 'bmsg', 'bookbody', 'bopen', 'btrain']

describe('Integração: sorteio + caderno + perfil', () => {
  let $: ReturnType<typeof montarDom>['$']
  let limpar: () => void
  let reinf: HTMLInputElement
  let bkio: HTMLTextAreaElement
  let ST: any
  let BK: any

  function sortear(opcoes: { mode?: string; lvl?: number; sel?: string[] } = {}) {
    return AppSorteio({
      Q,
      QZ: { semCalculo: true },
      $,
      sel: () => opcoes.sel || ['el', 'co'],
      mode: () => opcoes.mode || 'estudo',
      lvl: () => opcoes.lvl || 0,
      bkList: () => BK.bkList()
    })
  }

  beforeEach(() => {
    const dom = montarDom(IDS)
    $ = dom.$
    limpar = dom.limpar

    reinf = document.createElement('input')
    reinf.type = 'checkbox'
    reinf.id = 'reinf'
    document.body.appendChild(reinf)

    bkio = document.createElement('textarea')
    bkio.id = 'bkio'
    document.body.appendChild(bkio)

    ST = AppArmazenamento('eletro:', {})
    BK = AppCaderno({
      $, Q, ST, TN, HI, LEG: {}, esc,
      goHome: vi.fn(), openOnly: vi.fn()
    })
  })

  afterEach(() => {
    limpar()
  })

  describe('sorteio com reforço do caderno', () => {
    it('com reforço marcado, pickSet inclui questões do caderno até 40% do total', () => {
      BK.bkUpdate(0, false)
      BK.bkUpdate(3, false)
      BK.bkUpdate(5, false) // caderno = [0, 3, 5]

      reinf.checked = true
      const r = sortear().pickSet(5)
      expect(r.length).toBe(5)
      expect(new Set(r).size).toBe(5)

      const doCaderno = r.filter((k: number) => BK.bkList().includes(k))
      // O sorteio separa floor(5 * 0,4) = 2 questões do caderno antes de completar
      // o resto pelo pool normal; o resto também pode trazer do caderno (até 3 no total).
      expect(doCaderno.length).toBeGreaterThanOrEqual(2)
    })

    it('sem reforço marcado, pickSet sorteia do pool normal', () => {
      BK.bkUpdate(0, false)
      reinf.checked = false
      const r = sortear().pickSet(10)
      expect(r.length).toBe(10)
      expect(new Set(r).size).toBe(10)
      expect(r.slice().sort((a: number, b: number) => a - b)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9])
    })

    it('modo cronometrado exclui cálculo e nível filtra o pool', () => {
      const poolTempo = sortear({ mode: 'tempo' }).poolSel()
      expect(poolTempo.length).toBe(9)
      expect(poolTempo).not.toContain(2) // q003 é cálculo

      const poolN2 = sortear({ lvl: 2 }).poolSel()
      expect(poolN2).toEqual([1, 3, 5, 7, 9])
      expect(poolN2.every((k: number) => Q[k].n === 2)).toBe(true)
    })

    it('reforço só usa questões do caderno que também estão no pool selecionado', () => {
      BK.bkUpdate(2, false) // q003 é cálculo (g): não entra no caderno
      BK.bkUpdate(4, false)
      reinf.checked = true

      // No modo tempo, q003 (cálculo) sai do pool: não pode vir como reforço
      const SOtempo = sortear({ mode: 'tempo' })
      for (let i = 0; i < 20; i++) {
        const r = SOtempo.pickSet(5)
        expect(r).not.toContain(2)
      }
    })
  })

  describe('perfil adaptativo + caderno + armazenamento', () => {
    it('o perfil registra tentativas e o resumo por área do banco ignora cálculo', () => {
      Perfil.registrar(Q[0].id, false)
      Perfil.registrar(Q[0].id, false)
      Perfil.registrar(Q[5].id, true)
      Perfil.registrar(Q[5].id, true)

      const R = Perfil.resumo(Q)
      expect(R.el.tot).toBe(5)       // q001, q002, q005, q006, q009
      expect(R.el.vistas).toBe(2)
      expect(R.el.dom).toBe(1)       // q006: 2/2 = 100%
      expect(R.el.n).toBe(4)
      expect(R.el.ac).toBe(2)
      expect(R.co.tot).toBe(4)       // q004, q007, q008, q010 (q003 tem g)

      // Peso do treino: quem errou tem mais chance que quem acertou
      expect(Perfil.peso(Q[0].id)).toBeGreaterThan(Perfil.peso(Q[5].id))
    })

    it('o armazenamento compartilha "perfil" com prefixo eletriz: (como a nuvem)', () => {
      Perfil.registrar('q001', true)
      const SH = AppArmazenamento('eletriz:', {})
      expect(SH.get('perfil')).toEqual(Perfil.ler())
      expect(JSON.parse(localStorage.getItem('eletriz:perfil')!).q001.slice(0, 2)).toEqual([1, 1])
    })

    it('treino adaptativo: sugerir escolhe do pool sem repetir e favorece quem errou', () => {
      Perfil.registrar('q001', false)
      Perfil.registrar('q001', false)
      Perfil.registrar('q002', false)
      Perfil.registrar('q002', false)
      Perfil.registrar('q004', true)
      Perfil.registrar('q004', true)
      Perfil.registrar('q004', true)
      Perfil.registrar('q004', true)

      // Igual ao app-perfil.js: candidatos do pool sem as de cálculo
      const ids = sortear().poolSel()
        .map((k: number) => ({ k, id: Q[k].id }))
        .filter((x: any) => !Q[x.k].g)

      const treino = Perfil.sugerir(ids, 10)
      expect(treino.length).toBe(ids.length)
      expect(new Set(treino).size).toBe(treino.length)
      expect(treino.every((k: number) => typeof k === 'number' && Q[k])).toBe(true)

      // Em muitas sugestões de 1 questão, q001/q002 (erradas) saem mais que q004 (100% acerto)
      const contagem: Record<number, number> = {}
      for (let i = 0; i < 300; i++) {
        const [k] = Perfil.sugerir(ids, 1)
        contagem[k] = (contagem[k] || 0) + 1
      }
      const erradas = (contagem[0] || 0) + (contagem[1] || 0)
      expect(erradas).toBeGreaterThan(contagem[3] || 0)
    })

    it('as questões do caderno são as mesmas que o sorteio usa para reforço', () => {
      // Erra via caderno e perfil (como o script.js faz em pick)
      const qi = 0
      BK.bkUpdate(qi, false)
      Perfil.registrar(Q[qi].id, false)

      reinf.checked = true
      const r = sortear().pickSet(3)
      expect(r).toContain(qi) // só 1 no caderno -> garante o reforço
      // E o peso no perfil dessa questão é maior que o de uma inédita
      expect(Perfil.peso(Q[qi].id)).toBeGreaterThan(Perfil.peso(Q[9].id))
    })
  })
})
