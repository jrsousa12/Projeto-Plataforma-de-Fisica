import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { montarDom, fmt, esc } from '../utils/dom'

/* Migrado de build/t_sessao.py e da parte do botão FONTE de build/t_fonte.py:
   app-sessao.js + app-armazenamento.js + fontes.js com DOM real. */

await import('../../fontes.js')
await import('../../app-armazenamento.js')
await import('../../app-sessao.js')

const Fontes = (window as any).Fontes
const AppArmazenamento = (window as any).AppArmazenamento
const AppSessao = (window as any).AppSessao

const IDS = [
  'home', 'quiz', 'end', 'book', 'sheet', 'cards', 'hist', 'bar', 'dots', 'exitq',
  'fbody', 'fontes', 'retq', 'fvolta', 'fonteq', 'fpop', 'back'
]

const Q = [
  { id: 'q001', t: 'el' },
  { id: 'q002', t: 'el' },
  { id: 'q003', t: 'co' }
]

function sessaoValida(extra: Record<string, any> = {}) {
  return {
    v: 2,
    m: 'estudo',
    ids: ['q002', 'q001'],
    r: [{ id: 'q002', ok: true, pick: 0 }],
    el: 45,
    at: Date.now(),
    ...extra
  }
}

describe('Integração: sessão do quiz e botão FONTE (app-sessao.js)', () => {
  let $: ReturnType<typeof montarDom>['$']
  let limpar: () => void
  let ST: any
  let AS: any
  let rodando: boolean
  let c: any

  beforeEach(() => {
    const dom = montarDom(IDS)
    $ = dom.$
    limpar = dom.limpar

    $('fpop').classList.add('hidden')
    $('fontes').classList.add('hidden')
    window.scrollTo = vi.fn()
    rodando = false
    ST = AppArmazenamento('termo:', {})

    c = {
      $, ST, Q, id: 'termo', Fontes, fmt,
      running: () => rodando,
      qPause: vi.fn(),
      save: vi.fn(),
      estacionar: vi.fn(),
      goHome: vi.fn(),
      retomarCom: vi.fn(),
      setHash: vi.fn()
    }
    AS = AppSessao(c)
  })

  afterEach(() => {
    limpar()
  })

  describe('sessGet: ler e converter a sessão guardada', () => {
    it('sem sessão guardada devolve null', () => {
      expect(AS.sessGet()).toBeNull()
    })

    it('converte ids de volta em posições do banco atual', () => {
      ST.set('sess', sessaoValida())
      const S = AS.sessGet()
      expect(S).not.toBeNull()
      expect(S.o).toEqual([1, 0])        // q002 -> 1, q001 -> 0
      expect(S.r[0].qi).toBe(1)
      expect(S.r[0].ok).toBe(true)
      expect(S.m).toBe('estudo')
      expect(S.el).toBe(45)
    })

    it('aceita sessão de até 12 h (e recusa mais velha)', () => {
      ST.set('sess', sessaoValida({ at: Date.now() - 432e5 + 1000 }))
      expect(AS.sessGet()).not.toBeNull()

      ST.set('sess', sessaoValida({ at: Date.now() - 432e5 - 1 }))
      expect(AS.sessGet()).toBeNull()
    })

    it('recusa versão antiga, dados quebrados, modo inválido ou questão que sumiu', () => {
      const ruins: Record<string, any>[] = [
        sessaoValida({ v: 1 }),
        sessaoValida({ ids: [] }),
        sessaoValida({ ids: 'q001' }),
        sessaoValida({ r: 'nada' }),
        sessaoValida({ m: 'outro' }),
        sessaoValida({ ids: ['q002', 'sumiu'] }),
        sessaoValida({ r: [{ id: 'sumiu', ok: true }] }),
        { m: 'estudo' }
      ]
      for (const S of ruins) {
        ST.set('sess', S)
        expect(AS.sessGet(), JSON.stringify(S)).toBeNull()
      }
    })
  })

  describe('retUi: botões "Voltar ao quiz atual"', () => {
    it('sem sessão, esconde os botões de retorno', () => {
      AS.retUi()
      expect($('retq').classList.contains('hidden')).toBe(true)
      expect($('fvolta').classList.contains('hidden')).toBe(true)
    })

    it('com sessão em estudo mostra pergunta e tempo pausado', () => {
      ST.set('sess', sessaoValida())
      AS.retUi()

      expect($('retq').classList.contains('hidden')).toBe(false)
      expect($('fvolta').classList.contains('hidden')).toBe(false)
      for (const id of ['retq', 'fvolta']) {
        const el = $(id)
        expect(el.querySelector('span')!.textContent).toBe('↩ Voltar ao quiz atual')
        // A sessão guarda 2 perguntas (q002 e q001) e já respondeu 1: próxima é a 2 de 2
        expect(el.querySelector('small')!.textContent).toBe('Pergunta 2 de 2 · tempo 00:45 (pausado)')
      }
    })

    it('em simulado mostra o tempo que resta dos 40 minutos', () => {
      ST.set('sess', sessaoValida({ m: 'simulado', el: 100, r: [] }))
      AS.retUi()
      expect($('retq').querySelector('small')!.textContent).toBe('Pergunta 1 de 2 · restam 38:20 (pausado)')
    })

    it('sessão velha (mais de 12 h) não oferece retorno', () => {
      ST.set('sess', sessaoValida({ at: Date.now() - 13 * 3600e3 }))
      AS.retUi()
      expect($('retq').classList.contains('hidden')).toBe(true)
      expect($('fvolta').classList.contains('hidden')).toBe(true)
    })
  })

  describe('openFontes: pausar o quiz, mostrar Fontes e voltar', () => {
    it('sem quiz rodando: só troca a tela e guarda o hash', () => {
      ST.set('sess', sessaoValida())
      AS.openFontes()

      expect($('fontes').classList.contains('hidden')).toBe(false)
      for (const id of ['home', 'quiz', 'end', 'book', 'sheet', 'cards', 'hist', 'bar', 'dots', 'exitq']) {
        expect($(id).classList.contains('hidden'), id).toBe(true)
      }
      expect($('fbody').querySelectorAll('section.fsec').length).toBe(7)
      expect($('retq').classList.contains('hidden')).toBe(false)
      expect($('fvolta').classList.contains('hidden')).toBe(false)
      expect(c.setHash).toHaveBeenCalledWith('fontes')
      expect(window.scrollTo).toHaveBeenCalledWith(0, 0)
      expect(c.qPause).not.toHaveBeenCalled()
      expect(c.save).not.toHaveBeenCalled()
    })

    it('com quiz rodando: pausa, salva e estaciona antes de abrir Fontes', () => {
      rodando = true
      AS.openFontes()
      expect(c.qPause).toHaveBeenCalledTimes(1)
      expect(c.save).toHaveBeenCalledTimes(1)
      expect(c.estacionar).toHaveBeenCalledTimes(1)
      expect(c.qPause.mock.invocationCallOrder[0]).toBeLessThan(c.save.mock.invocationCallOrder[0])
      expect(c.save.mock.invocationCallOrder[0]).toBeLessThan(c.estacionar.mock.invocationCallOrder[0])
      expect($('fontes').classList.contains('hidden')).toBe(false)
    })

    it('sem sessão guardada a tela Fontes não mostra o botão de retorno', () => {
      AS.openFontes()
      expect($('fvolta').classList.contains('hidden')).toBe(true)
      expect($('retq').classList.contains('hidden')).toBe(true)
    })
  })

  describe('retomar: "Voltar ao quiz atual"', () => {
    it('sem sessão válida, volta para a tela inicial', () => {
      AS.retomar()
      expect(c.goHome).toHaveBeenCalledTimes(1)
      expect(c.retomarCom).not.toHaveBeenCalled()
    })

    it('com sessão válida, retoma com a ordem e respostas convertidas', () => {
      ST.set('sess', sessaoValida())
      AS.retomar()
      expect(c.goHome).not.toHaveBeenCalled()
      expect(c.retomarCom).toHaveBeenCalledTimes(1)
      const S = c.retomarCom.mock.calls[0][0]
      expect(S.o).toEqual([1, 0])
      expect(S.r[0].qi).toBe(1)
    })

    it('clicar em #retq ou #fvolta chama retomar', () => {
      $('retq').click()
      expect(c.goHome).toHaveBeenCalledTimes(1)
      $('fvolta').click()
      expect(c.goHome).toHaveBeenCalledTimes(2)
    })

    it('QzFonte.abrir abre Fontes e QzFonte.voltar clica em #back', () => {
      const voltar = vi.fn()
      $('back').addEventListener('click', voltar)
      ;(window as any).QzFonte.abrir()
      expect($('fontes').classList.contains('hidden')).toBe(false)
      ;(window as any).QzFonte.voltar()
      expect(voltar).toHaveBeenCalledTimes(1)
    })
  })

  describe('botão FONTE (#fonteq) e o quadro #fpop', () => {
    it('abre o quadro com as 4 fontes, alterna aria-expanded e fecha ao tocar de novo', () => {
      $('fonteq').click()
      expect($('fpop').classList.contains('hidden')).toBe(false)
      expect($('fonteq').getAttribute('aria-expanded')).toBe('true')
      const links = $('fpop').querySelectorAll('a.flk')
      expect(links.length).toBe(4)
      expect($('fpop').querySelector('.fmais')).not.toBeNull()

      $('fonteq').click()
      expect($('fpop').classList.contains('hidden')).toBe(true)
      expect($('fonteq').getAttribute('aria-expanded')).toBe('false')
    })

    it('fecha ao tocar fora, mas continua aberto ao tocar dentro do quadro', () => {
      $('fonteq').click()
      ;($('fpop').querySelector('a.flk') as HTMLElement).click()
      expect($('fpop').classList.contains('hidden')).toBe(false)

      $('quiz').click()
      expect($('fpop').classList.contains('hidden')).toBe(true)
      expect($('fonteq').getAttribute('aria-expanded')).toBe('false')
    })

    it('o botão ⋯ do quadro leva à tela completa de Fontes', () => {
      $('fonteq').click()
      ;($('fpop').querySelector('.fmais') as HTMLElement).click()
      expect($('fontes').classList.contains('hidden')).toBe(false)
      expect($('home').classList.contains('hidden')).toBe(true)
      expect(c.setHash).toHaveBeenCalledWith('fontes')
    })
  })

  it('esc e fmt são os mesmos do script.js (sanidade do helper)', () => {
    expect(esc('<a & "b">')).toBe('&lt;a &amp; &quot;b&quot;&gt;')
    expect(fmt(2400)).toBe('40:00')
  })
})
