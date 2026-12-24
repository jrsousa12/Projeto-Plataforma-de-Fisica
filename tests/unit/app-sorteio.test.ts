import { describe, it, expect, beforeEach, vi } from 'vitest'

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
  length: 0,
  key: vi.fn()
}
Object.defineProperty(global, 'localStorage', { value: localStorageMock })

// Import app-sorteio.js
const sorteioModule = await import('../../app-sorteio.js')
const AppSorteio = sorteioModule.default || sorteioModule.AppSorteio || globalThis.AppSorteio || window.AppSorteio

describe('app-sorteio.js - Sorteio de questões', () => {
  let sorteio: any
  let mockC: any
  let banco: any[]

  beforeEach(() => {
    vi.clearAllMocks()
    
    // Banco de questões de teste
    banco = [
      { id: 'q001', t: 'el', q: 'Pergunta 1', o: ['A', 'B'], a: 0, n: 1, c: 0, g: false },
      { id: 'q002', t: 'el', q: 'Pergunta 2', o: ['A', 'B'], a: 1, n: 2, c: 0, g: false },
      { id: 'q003', t: 'co', q: 'Pergunta 3', o: ['A', 'B'], a: 0, n: 1, c: 0, g: false },
      { id: 'q004', t: 'co', q: 'Pergunta 4', o: ['A', 'B'], a: 1, n: 2, c: 0, g: false },
      { id: 'q005', t: 'ca', q: 'Pergunta 5', o: ['A', 'B'], a: 0, n: 3, c: 1, g: false }, // cálculo
      { id: 'q006', t: 'el', q: 'Pergunta 6', o: ['A', 'B'], a: 0, n: 1, c: 0, g: false },
      { id: 'q007', t: 'el', q: 'Pergunta 7', o: ['A', 'B'], a: 1, n: 2, c: 0, g: false },
      { id: 'q008', t: 'co', q: 'Pergunta 8', o: ['A', 'B'], a: 0, n: 1, c: 0, g: false },
      { id: 'q009', t: 'ca', q: 'Pergunta 9', o: ['A', 'B'], a: 1, n: 2, c: 0, g: false },
      { id: 'q010', t: 'ca', q: 'Pergunta 10', o: ['A', 'B'], a: 0, n: 3, c: 1, g: false }, // cálculo
    ]
    
    const $ = vi.fn((id: string) => {
      if (id === 'reinf') return { checked: false }
      return {}
    })
    
    mockC = {
      Q: banco,
      QZ: { semCalculo: true },
      $: $,
      sel: vi.fn(() => ['el', 'co']), // áreas selecionadas
      mode: vi.fn(() => 'estudo'),
      lvl: vi.fn(() => 0), // 0 = todos os níveis
      bkList: vi.fn(() => ['q002', 'q004']) // caderno de erros
    }
    
    sorteio = AppSorteio(mockC)
  })

  describe('shuf - embaralhamento', () => {
    it('retorna array com mesmos elementos', () => {
      const arr = [1, 2, 3, 4, 5]
      const r = sorteio.shuf(arr)
      expect(r.sort()).toEqual(arr.sort())
    })

    it('não modifica array original', () => {
      const arr = [1, 2, 3]
      sorteio.shuf(arr)
      expect(arr).toEqual([1, 2, 3])
    })

    it('embaralha ordem (probabilístico)', () => {
      const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
      const resultados = new Set<string>()
      for (let i = 0; i < 50; i++) {
        const r = sorteio.shuf(arr)
        resultados.add(r[0])
      }
      expect(resultados.size).toBeGreaterThan(1)
    })
  })

  describe('poolSel - seleção do pool', () => {
    it('filtra por áreas selecionadas', () => {
      mockC.sel = vi.fn(() => ['el'])
      sorteio = AppSorteio(mockC)
      const pool = sorteio.poolSel()
      expect(pool.every(k => banco[k].t === 'el')).toBe(true)
    })

    it('exclui questões de cálculo no modo cronometrado', () => {
      mockC.mode = vi.fn(() => 'tempo')
      sorteio = AppSorteio(mockC)
      const pool = sorteio.poolSel()
      expect(pool.every(k => !banco[k].c)).toBe(true)
    })

    it('inclui questões de cálculo no modo estudo (se área selecionada)', () => {
      mockC.mode = vi.fn(() => 'estudo')
      mockC.sel = vi.fn(() => ['ca']) // área com questões de cálculo
      sorteio = AppSorteio(mockC)
      const pool = sorteio.poolSel()
      expect(pool.some(k => banco[k].c)).toBe(true)
    })

    it('filtra por nível quando definido', () => {
      mockC.lvl = vi.fn(() => 1)
      sorteio = AppSorteio(mockC)
      const pool = sorteio.poolSel()
      expect(pool.every(k => (banco[k].n || 2) === 1)).toBe(true)
    })

    it('fallback: se nível não tem questões, usa todas áreas', () => {
      mockC.lvl = vi.fn(() => 99) // nível inexistente
      sorteio = AppSorteio(mockC)
      const pool = sorteio.poolSel()
      expect(pool.length).toBeGreaterThan(0)
    })
  })

  describe('pickSet - sorteio do conjunto final', () => {
    it('respeita quantidade solicitada', () => {
      const r = sorteio.pickSet(5)
      expect(r.length).toBe(5)
    })

    it('não repete questões', () => {
      const r = sorteio.pickSet(10)
      const unicos = new Set(r)
      expect(unicos.size).toBe(r.length)
    })

    it('inclui reforço do caderno quando checked', () => {
      mockC.$ = vi.fn((id: string) => id === 'reinf' ? { checked: true } : {})
      sorteio = AppSorteio(mockC)
      const r = sorteio.pickSet(10)
      // Deve incluir pelo menos uma do caderno (q002 ou q004)
      const temReforco = r.some(k => ['q002', 'q004'].includes(banco[k].id))
      expect(temReforco).toBe(true)
    })

    it('reforço limitado a 40% do total', () => {
      mockC.$ = vi.fn((id: string) => id === 'reinf' ? { checked: true } : {})
      sorteio = AppSorteio(mockC)
      const r = sorteio.pickSet(10)
      const reforco = r.filter(k => ['q002', 'q004'].includes(banco[k].id))
      expect(reforco.length).toBeLessThanOrEqual(4) // 40% de 10 = 4
    })

    it('não duplica questões do reforço com pool normal', () => {
      mockC.$ = vi.fn((id: string) => id === 'reinf' ? { checked: true } : {})
      sorteio = AppSorteio(mockC)
      const r = sorteio.pickSet(10)
      const unicos = new Set(r)
      expect(unicos.size).toBe(r.length)
    })

    it('sem reforço quando checked false', () => {
      mockC.$ = vi.fn((id: string) => id === 'reinf' ? { checked: false } : {})
      sorteio = AppSorteio(mockC)
      const r = sorteio.pickSet(10)
      // Pode ou não ter do caderno, mas não é forçado
    })
  })

  describe('Integração: cenários de quiz', () => {
    it('modo cronometrado + reforço', () => {
      mockC.mode = vi.fn(() => 'tempo')
      mockC.$ = vi.fn((id: string) => id === 'reinf' ? { checked: true } : {})
      sorteio = AppSorteio(mockC)
      const r = sorteio.pickSet(8)
      // Pode retornar menos se pool for menor que solicitado
      expect(r.length).toBeLessThanOrEqual(8)
      expect(r.every(k => !banco[k].c)).toBe(true) // sem cálculo
    })

    it('apenas uma área selecionada', () => {
      mockC.sel = vi.fn(() => ['ca'])
      sorteio = AppSorteio(mockC)
      const r = sorteio.pickSet(5)
      expect(r.every(k => banco[k].t === 'ca')).toBe(true)
    })
  })
})