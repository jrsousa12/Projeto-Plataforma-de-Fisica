import { describe, it, expect, beforeEach, vi } from 'vitest'

// Mock localStorage with persistent storage
const storage: Record<string, string> = {}
const localStorageMock = {
  getItem: vi.fn((k: string) => storage[k] || '{}'),
  setItem: vi.fn((k: string, v: string) => { storage[k] = v }),
  removeItem: vi.fn((k: string) => { delete storage[k] }),
  clear: vi.fn(() => { Object.keys(storage).forEach(k => delete storage[k]) }),
  length: 0,
  key: vi.fn()
}
Object.defineProperty(global, 'localStorage', { value: localStorageMock })

// Import perfil.js
const perfilModule = await import('../../perfil.js')
const Perfil = perfilModule.default || perfilModule.Perfil || globalThis.Perfil || window.Perfil

describe('perfil.js - Perfil adaptativo do aluno', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    Object.keys(storage).forEach(k => delete storage[k])
  })

  describe('Perfil.ler - leitura do perfil', () => {
    it('retorna objeto vazio se não há dados', () => {
      localStorageMock.getItem.mockReturnValue('{}')
      expect(Perfil.ler()).toEqual({})
    })

    it('retorna perfil salvo', () => {
      const perfil = { 'q001': [5, 4, Date.now()] }
      localStorageMock.getItem.mockReturnValue(JSON.stringify(perfil))
      expect(Perfil.ler()).toEqual(perfil)
    })

    it('retorna objeto vazio se JSON inválido', () => {
      localStorageMock.getItem.mockReturnValue('invalid json')
      expect(Perfil.ler()).toEqual({})
    })
  })

  describe('Perfil.registrar - registra resposta', () => {
    it('incrementa tentativas e acertos', () => {
      Perfil.registrar('q001', true)
      Perfil.registrar('q001', false)
      
      const perfil = Perfil.ler()
      expect(perfil['q001']).toEqual([2, 1, expect.any(Number)])
    })

    it('ignora ids inválidos', () => {
      Perfil.registrar('', true)
      Perfil.registrar(null as any, true)
      Perfil.registrar('n123', true) // ids que começam com n
      
      expect(Perfil.ler()).toEqual({})
    })

    it('atualiza timestamp', () => {
      const before = Date.now()
      Perfil.registrar('q001', true)
      const after = Date.now()
      
      const perfil = Perfil.ler()
      expect(perfil['q001'][2]).toBeGreaterThanOrEqual(before)
      expect(perfil['q001'][2]).toBeLessThanOrEqual(after)
    })
  })

  describe('Perfil.peso - calcula peso da questão', () => {
    it('retorna 1 para questão nunca vista', () => {
      const peso = Perfil.peso('q001', {})
      expect(peso).toBe(1)
    })

    it('retorna peso maior para menor acerto', () => {
      const perfil = { 'q001': [10, 2, Date.now()] } // 20% acerto
      const pesoBaixo = Perfil.peso('q001', perfil)
      
      const perfil2 = { 'q001': [10, 9, Date.now()] } // 90% acerto
      const pesoAlto = Perfil.peso('q001', perfil2)
      
      expect(pesoBaixo).toBeGreaterThan(pesoAlto)
    })

    it('adiciona bônus para poucas tentativas (< 2)', () => {
      const perfil = { 'q001': [1, 0, Date.now()] }
      const peso = Perfil.peso('q001', perfil)
      expect(peso).toBeGreaterThan(1)
    })
  })

  describe('Perfil.sugerir - sugere questões para treino', () => {
    it('retorna array com n questões', () => {
      const ids = ['q001', 'q002', 'q003', 'q004', 'q005']
      const r = Perfil.sugerir(ids, 3)
      expect(r.length).toBe(3)
    })

    it('não repete questões', () => {
      const ids = ['q001', 'q002', 'q003']
      const r = Perfil.sugerir(ids, 5) // pede mais do que tem
      const unicos = new Set(r)
      expect(unicos.size).toBe(r.length)
    })

    it('prioritiza questões com menor acerto (probabilístico)', () => {
      const perfil = {
        'q001': [10, 1, Date.now()], // 10% acerto
        'q002': [10, 9, Date.now()], // 90% acerto
        'q003': [10, 5, Date.now()]  // 50% acerto
      }
      localStorageMock.getItem.mockReturnValue(JSON.stringify(perfil))
      
      // Roda várias vezes para verificar tendência estatística
      const contagem: Record<string, number> = { q001: 0, q002: 0, q003: 0 }
      for (let i = 0; i < 100; i++) {
        const r = Perfil.sugerir(['q001', 'q002', 'q003'], 1)
        contagem[r[0]]++
      }
      // q001 (menor acerto) deve ser sugerido mais vezes que q002 (maior acerto)
      expect(contagem.q001).toBeGreaterThan(contagem.q002)
    })
  })

  describe('Perfil.resumo - resumo por área', () => {
    const banco = [
      { id: 'q001', t: 'el', g: false },
      { id: 'q002', t: 'el', g: false },
      { id: 'q003', t: 'co', g: false },
      { id: 'q004', t: 'co', g: true }, // cálculo, deve ser ignorado
      { id: 'q005', t: 'ca', g: false }
    ]

    it('retorna objeto com áreas', () => {
      const r = Perfil.resumo(banco)
      expect(r).toHaveProperty('el')
      expect(r).toHaveProperty('co')
      expect(r).toHaveProperty('ca')
    })

    it('conta total de questões por área', () => {
      const r = Perfil.resumo(banco)
      expect(r.el.tot).toBe(2)
      expect(r.co.tot).toBe(1) // q004 é cálculo, ignorado
      expect(r.ca.tot).toBe(1)
    })

    it('calcula dominadas (>= 2 tentativas e >= 80% acerto)', () => {
      const perfil = {
        'q001': [5, 5, Date.now()], // el, 100%
        'q002': [5, 4, Date.now()], // el, 80%
        'q003': [5, 3, Date.now()], // co, 60%
        'q005': [1, 1, Date.now()]  // ca, 100% mas só 1 tentativa
      }
      localStorageMock.getItem.mockReturnValue(JSON.stringify(perfil))
      
      const r = Perfil.resumo(banco)
      expect(r.el.dom).toBe(2) // q001 e q002
      expect(r.co.dom).toBe(0) // q003 tem 60%
      expect(r.ca.dom).toBe(0) // q005 tem só 1 tentativa
    })

    it('conta vistas e tentativas', () => {
      const perfil = {
        'q001': [3, 2, Date.now()],
        'q002': [2, 1, Date.now()],
        'q003': [4, 3, Date.now()]
      }
      localStorageMock.getItem.mockReturnValue(JSON.stringify(perfil))
      
      const r = Perfil.resumo(banco)
      expect(r.el.vistas).toBe(2)
      expect(r.el.n).toBe(5) // 3 + 2 tentativas
      expect(r.el.ac).toBe(3) // 2 + 1 acertos
    })
  })
})