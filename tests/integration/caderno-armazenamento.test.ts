import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { montarDom, esc, carregarEq } from '../utils/dom'
import { Q, HI, TN } from '../fixtures/banco'

/* Integração: caderno de erros (app-caderno.js) grava no armazenamento
   (app-armazenamento.js), sobrevive a recarregar e exporta/importa por código. */

await carregarEq()
await import('../../app-armazenamento.js')
await import('../../app-caderno.js')

const AppArmazenamento = (window as any).AppArmazenamento
const AppCaderno = (window as any).AppCaderno

const IDS = ['bback', 'bclear', 'bexp', 'bimp', 'bmsg', 'bookbody', 'bopen', 'btrain']

describe('Integração: caderno de erros <-> armazenamento', () => {
  let $: ReturnType<typeof montarDom>['$']
  let limpar: () => void
  let reinf: HTMLInputElement
  let bkio: HTMLTextAreaElement
  let ST: any
  let BK: any
  let goHome: ReturnType<typeof vi.fn>
  let openOnly: ReturnType<typeof vi.fn>

  function criarAmbiente() {
    ST = AppArmazenamento('eletro:', {})
    return AppCaderno({
      $, Q, ST, TN, HI, LEG: { q_old: 'q001' }, esc, goHome, openOnly
    })
  }

  beforeEach(() => {
    const dom = montarDom(IDS)
    $ = dom.$
    limpar = dom.limpar

    // Elementos reais que o caderno espera (checkbox e caixa de código)
    reinf = document.createElement('input')
    reinf.type = 'checkbox'
    reinf.id = 'reinf'
    document.body.appendChild(reinf)

    bkio = document.createElement('textarea')
    bkio.id = 'bkio'
    document.body.appendChild(bkio)

    goHome = vi.fn()
    openOnly = vi.fn()
    BK = criarAmbiente()
  })

  afterEach(() => {
    limpar()
  })

  describe('caderno de erros no armazenamento', () => {
    it('erra -> entra com w=1; errar de novo aumenta w; 2 acertos seguidos tiram', () => {
      BK.bkUpdate(0, false)
      BK.bkUpdate(1, false)

      expect(BK.bkList().slice().sort()).toEqual([0, 1])
      expect(ST.get('book')).toEqual({
        q001: { w: 1, r: 0 },
        q002: { w: 1, r: 0 }
      })
      // Persistiu no localStorage com o prefixo do quiz
      expect(JSON.parse(localStorage.getItem('eletro:book')!).q001).toEqual({ w: 1, r: 0 })

      // Errar de novo q001: w=2 e ele passa na frente (ordenado por erros)
      BK.bkUpdate(0, false)
      expect(ST.get('book').q001).toEqual({ w: 2, r: 0 })
      expect(BK.bkList()[0]).toBe(0)

      // Um acerto zera a sequência mas não tira do caderno
      BK.bkUpdate(0, true)
      expect(ST.get('book').q001).toEqual({ w: 2, r: 1 })
      expect(BK.bkList()).toContain(0)

      // Segundo acerto seguido: sai do caderno
      BK.bkUpdate(0, true)
      expect(ST.get('book').q001).toBeUndefined()
      expect(BK.bkList()).toEqual([1])
      expect(BK.bkList()).not.toContain(0)
    })

    it('acerto em questão que não está no caderno não cria entrada', () => {
      BK.bkUpdate(4, true)
      BK.bkUpdate(4, true)
      expect(ST.get('book')).toEqual({})
      expect(BK.bkList()).toEqual([])
    })

    it('questão de cálculo (com g) não entra no caderno', () => {
      BK.bkUpdate(2, false)
      expect(BK.bkList()).toEqual([])
      expect(ST.get('book')).toBeUndefined()
    })

    it('recarregar a página (novas instâncias) preserva o caderno pelo armazenamento', () => {
      BK.bkUpdate(0, false)
      BK.bkUpdate(3, false)
      BK.bkUpdate(0, false)

      // Novo ST, novo caderno: leem o mesmo localStorage
      const ST2 = AppArmazenamento('eletro:', {})
      const BK2 = AppCaderno({
        $, Q, ST: ST2, TN, HI, LEG: {}, esc, goHome, openOnly
      })
      expect(BK2.bkList()).toEqual([0, 3])
      expect(ST2.get('book').q001).toEqual({ w: 2, r: 0 })
    })
  })

  describe('tela do caderno (renderBook) e botões', () => {
    it('mostra enunciados, erros e área; botões visíveis', () => {
      BK.bkUpdate(0, false)
      BK.bkUpdate(0, false)
      BK.bkUpdate(3, false)

      BK.renderBook()

      const body = $('bookbody')
      expect(body.textContent).toContain(Q[0].q)
      expect(body.textContent).toContain(Q[3].q)
      expect(body.textContent).toContain('Erros: 2')
      expect(body.textContent).toContain('Erros: 1')
      expect(body.textContent).toContain('Eletromagnetismo')
      expect(body.textContent).toContain('Corrente Elétrica')
      // A resposta correta e a explicação aparecem no cartão de revisão
      expect(body.textContent).toContain(Q[0].o[Q[0].a])
      expect(body.textContent).toContain(Q[0].e)
      expect($('btrain').classList.contains('hidden')).toBe(false)
      expect($('bclear').classList.contains('hidden')).toBe(false)
    })

    it('caderno vazio mostra mensagem e esconde treinar/limpar', () => {
      BK.renderBook()
      expect($('bookbody').textContent).toContain('Seu caderno está vazio')
      expect($('btrain').classList.contains('hidden')).toBe(true)
      expect($('bclear').classList.contains('hidden')).toBe(true)
    })

    it('bopen abre a tela e atualiza; bclear limpa o armazenamento; bback volta', () => {
      BK.bkUpdate(1, false)
      $('bopen').click()
      expect(openOnly).toHaveBeenCalledWith('book')
      expect($('bookbody').textContent).toContain(Q[1].q)

      $('bclear').click()
      expect(ST.get('book')).toEqual({})
      expect($('bookbody').textContent).toContain('Seu caderno está vazio')

      $('bback').click()
      expect(goHome).toHaveBeenCalledTimes(1)
    })
  })

  describe('exportar e importar caderno por código', () => {
    it('exporta em base64 e importa de volta após limpar', () => {
      BK.bkUpdate(0, false)
      BK.bkUpdate(0, false)
      BK.bkUpdate(3, false)

      $('bexp').click()
      const codigo = bkio.value
      expect(codigo).toBeTruthy()
      expect($('bmsg').textContent).toContain('Código gerado')
      expect(JSON.parse(atob(codigo))).toEqual(ST.get('book'))

      // Limpa e importa o código
      $('bclear').click()
      expect(ST.get('book')).toEqual({})

      bkio.value = codigo
      $('bimp').click()
      expect($('bmsg').textContent).toBe('Caderno importado.')
      expect(ST.get('book')).toEqual({
        q001: { w: 2, r: 0 },
        q004: { w: 1, r: 0 }
      })
      expect($('bookbody').textContent).toContain(Q[0].q)
    })

    it('importa código com legenda antiga (LEG), limita valores e ignora desconhecidos', () => {
      bkio.value = btoa(JSON.stringify({
        q_old: { w: 5, r: 1 },   // LEG -> q001
        q002: { w: 3, r: 99 },   // r limitado a 9
        q999: { w: 9, r: 0 },    // id desconhecido: ignorado
        q004: { w: 0, r: 2 }     // w zero: ignorado
      }))
      $('bimp').click()

      expect($('bmsg').textContent).toBe('Caderno importado.')
      expect(ST.get('book')).toEqual({
        q001: { w: 5, r: 1 },
        q002: { w: 3, r: 9 }
      })
    })

    it('importação não apaga erro maior já guardado e rejeita código inválido', () => {
      BK.bkUpdate(0, false)
      BK.bkUpdate(0, false) // w=2

      bkio.value = btoa(JSON.stringify({ q001: { w: 1, r: 0 } }))
      $('bimp').click()
      // w=2 existente é maior que w=1 importado: mantém o existente
      expect(ST.get('book').q001.w).toBe(2)

      bkio.value = 'isto não é base64 válido'
      $('bimp').click()
      expect($('bmsg').textContent).toBe('Código inválido.')
      expect(ST.get('book').q001.w).toBe(2)
    })
  })
})
