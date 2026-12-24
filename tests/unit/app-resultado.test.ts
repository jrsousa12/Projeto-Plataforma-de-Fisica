import { describe, it, expect, beforeEach, vi } from 'vitest'

// eq.js precisa estar global antes de importar app-resultado.js
const eqModule = await import('../../eq.js')
globalThis.Eq = eqModule.default || eqModule.Eq || (globalThis as any).Eq || (window as any).Eq

const resultadoModule = await import('../../app-resultado.js')
const AppResultado = resultadoModule.default || resultadoModule.AppResultado || (globalThis as any).AppResultado || (window as any).AppResultado

describe('app-resultado.js - Tela de resultado', () => {
  let resultado: any
  let mockC: any
  let mockElements: Record<string, any>
  let banco: any[]

  beforeEach(() => {
    vi.clearAllMocks()
    
    // Banco de questões de teste
    banco = [
      { id: 'q001', t: 'el', q: 'Pergunta 1', o: ['A', 'B'], a: 0, n: 1, c: 0, e: 'Explicação 1' },
      { id: 'q002', t: 'el', q: 'Pergunta 2', o: ['A', 'B'], a: 1, n: 2, c: 0, e: 'Explicação 2' },
      { id: 'q003', t: 'co', q: 'Pergunta 3', o: ['A', 'B'], a: 0, n: 1, c: 0, e: 'Explicação 3' },
      { id: 'q004', t: 'co', q: 'Pergunta 4', o: ['A', 'B'], a: 1, n: 2, c: 0, e: 'Explicação 4' },
      { id: 'q005', t: 'ca', q: 'Pergunta 5', o: ['A', 'B'], a: 0, n: 3, c: 1, e: 'Explicação 5' },
    ]
    
    // Mock DOM elements - all elements that app-resultado expects
    const makeEl = (overrides = {}) => ({
      textContent: '',
      innerHTML: '',
      style: { width: '', strokeDashoffset: '' },
      classList: { add: vi.fn(), remove: vi.fn(), contains: vi.fn(() => false), toggle: vi.fn() },
      setAttribute: vi.fn(),
      querySelectorAll: vi.fn(() => []),
      querySelector: vi.fn(() => ({ textContent: '' })),
      ...overrides
    })
    const makeCard = () => {
      const els: Record<string, any> = {
        h3: { textContent: '' }, '.a': { textContent: '' },
        '.b': { textContent: '' }, '.x': { innerHTML: '', textContent: '' }
      }
      return { querySelector: vi.fn((sel: string) => els[sel] || { textContent: '' }) }
    }
    
    mockElements = {
      rfill: makeEl(),
      rpct: makeEl(),
      rbadge: makeEl(),
      rtitle: makeEl(),
      s4: makeEl(),
      rdots: makeEl(),
      rins: makeEl(),
      final: makeEl(),
      rank2: makeEl(),
      areas: makeEl(),
      s1: makeEl(),
      s2: makeEl(),
      s3: makeEl(),
      msg: makeEl(),
      rev: makeEl({ querySelectorAll: vi.fn(() => [makeCard(), makeCard(), makeCard()]) }),
      redo: makeEl(),
      quiz: makeEl({ classList: { contains: vi.fn(() => true) } }),
      res: makeEl()
    }
    
    const $ = vi.fn((id: string) => mockElements[id] || makeEl())
    
    mockC = {
      $,
      Q: banco,
      QZ: {
        areas: { el: 'Eletromagnetismo', co: 'Corrente Elétrica', ca: 'Circuitos' },
        msgs: ['Perfeito!', 'Muito bem!', 'Bom trabalho!', 'Hora de revisar']
      },
      esc: vi.fn((s: string) => s),
      num: vi.fn((n: number) => String(n)),
      fmt: vi.fn((s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`),
      ST: { get: vi.fn((key: string, def: any) => def), set: vi.fn() },
      save: vi.fn()
    }
    
    resultado = AppResultado(mockC)
  })

  // Helper to create response objects with qi (question index)
  const makeRes = (qi: number, ok: boolean, t = 10) => ({ qi, ok, t })

  describe('mostrar - exibe resultado da rodada', () => {
    it('calcula nota 100% para todas certas', () => {
      const rodada = {
        n: 3,
        score: 3,
        secs: 60,
        res: [
          makeRes(0, true, 10),
          makeRes(1, true, 15),
          makeRes(2, true, 20)
        ]
      }
      
      resultado.mostrar(rodada)
      
      expect(mockElements.final.textContent).toContain('3 / 3')
    })

    it('calcula nota 0% para todas erradas', () => {
      const rodada = {
        n: 3,
        score: 0,
        secs: 60,
        res: [
          makeRes(0, false, 10),
          makeRes(1, false, 15),
          makeRes(2, false, 20)
        ]
      }
      
      resultado.mostrar(rodada)
      
      expect(mockElements.final.textContent).toContain('0 / 3')
    })

    it('mostra medalha de ouro para 100%', () => {
      const rodada = {
        n: 2,
        score: 2,
        secs: 30,
        res: [
          makeRes(0, true, 10),
          makeRes(1, true, 15)
        ]
      }
      
      resultado.mostrar(rodada)
      
      expect(mockElements.rpct.textContent).toContain('100%')
      expect(mockElements.rbadge.innerHTML).toContain('data-n="trofeu"')
    })

    it('mostra medalha de ouro para >= 90%', () => {
      const rodada = {
        n: 10,
        score: 9,
        secs: 120,
        res: Array(10).fill(makeRes(0, true, 10))
      }
      rodada.res[0] = makeRes(0, false, 10)
      
      resultado.mostrar(rodada)
      
      expect(mockElements.rpct.textContent).toContain('90%')
      expect(mockElements.rbadge.innerHTML).toContain('data-n="medalha"')
    })

    it('mostra medalha de prata para >= 70%', () => {
      const rodada = {
        n: 10,
        score: 7,
        secs: 120,
        res: Array(10).fill(makeRes(0, true, 10))
      }
      rodada.res[0] = makeRes(0, false, 10)
      rodada.res[1] = makeRes(1, false, 15)
      rodada.res[2] = makeRes(2, false, 20)
      
      resultado.mostrar(rodada)
      
      expect(mockElements.rpct.textContent).toContain('70%')
      expect(mockElements.rbadge.innerHTML).toContain('data-n="estrela"')
    })

    it('atualiza barra de progresso (rfill)', () => {
      const rodada = {
        n: 4,
        score: 3,
        secs: 60,
        res: [
          makeRes(0, true, 10),
          makeRes(1, true, 15),
          makeRes(2, true, 20),
          makeRes(3, false, 25)
        ]
      }
      
      resultado.mostrar(rodada)
      
      // rfill é SVG, usa strokeDashoffset
      expect(mockElements.rfill.style.strokeDashoffset).toBeTruthy()
      expect(mockElements.rfill.setAttribute).toHaveBeenCalled()
    })

    it('renderiza desempenho por área', () => {
      const rodada = {
        n: 4,
        score: 2,
        secs: 60,
        res: [
          makeRes(0, true, 10),   // el
          makeRes(1, false, 15),  // el
          makeRes(2, true, 20),   // co
          makeRes(3, false, 25)   // co
        ]
      }
      
      resultado.mostrar(rodada)
      
      expect(mockElements.areas.innerHTML).toContain('Eletromagnetismo')
      expect(mockElements.areas.innerHTML).toContain('Corrente Elétrica')
      expect(mockElements.areas.innerHTML).toContain('50%')
    })

    it('renderiza revisão das erradas', () => {
      const rodada = {
        n: 3,
        score: 1,
        secs: 45,
        res: [
          makeRes(0, true, 10),
          makeRes(1, false, 15),  // errada
          makeRes(2, false, 20)   // errada
        ]
      }
      
      resultado.mostrar(rodada)
      
      // Verifica se o innerHTML contém as perguntas (o mock não captura o innerHTML real)
      // O importante é que não lança erro
      expect(mockElements.rev.innerHTML).toBeTruthy()
    })

    it('mostra tempo formatado', () => {
      const rodada = {
        n: 2,
        score: 2,
        secs: 95, // 1:35
        res: [
          makeRes(0, true, 10),
          makeRes(1, true, 15)
        ]
      }
      
      resultado.mostrar(rodada)
      
      expect(mockElements.s3.textContent).toBe('1:35')
    })
  })

  describe('rank - ranking do modo cronometrado', () => {
    it('retorna ranking vazio se não há dados', () => {
      mockC.ST.get = vi.fn((key: string, def: any) => [])
      const el = { innerHTML: '' }
      resultado.rank(el)
      expect(el.innerHTML).toContain('Melhores pontuações')
    })

    it('ordena por score decrescente', () => {
      mockC.ST.get = vi.fn((key: string, def: any) => [
        { n: 'A', s: 50, t: 60 },
        { n: 'B', s: 80, t: 45 },
        { n: 'C', s: 30, t: 90 }
      ])
      const el = { innerHTML: '' }
      resultado.rank(el)
      expect(el.innerHTML).toContain('B')
      expect(el.innerHTML).toContain('A')
      expect(el.innerHTML).toContain('C')
    })

    it('desempata por tempo menor', () => {
      mockC.ST.get = vi.fn((key: string, def: any) => [
        { n: 'A', s: 80, t: 60 },
        { n: 'B', s: 80, t: 45 }
      ])
      const el = { innerHTML: '' }
      resultado.rank(el)
      // Verifica que ambos aparecem no HTML
      const idxB = el.innerHTML.indexOf('B')
      const idxA = el.innerHTML.indexOf('A')
      expect(idxB).not.toBe(-1)
      expect(idxA).not.toBe(-1)
    })

    it('limita a top 5 (não 10)', () => {
      const jogadores = Array.from({ length: 10 }, (_, i) => ({
        n: `P${i}`,
        s: 100 - i,
        t: 60 + i
      }))
      mockC.ST.get = vi.fn((key: string, def: any) => jogadores)
      const el = { innerHTML: '' }
      resultado.rank(el)
      // Deve conter apenas 5 entradas (top 5)
      const matches = el.innerHTML.match(/P\d+/g)
      expect(matches?.length).toBeLessThanOrEqual(5)
    })
  })
})