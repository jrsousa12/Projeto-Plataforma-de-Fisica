import { describe, it, expect, beforeEach, vi } from 'vitest'

// Mock localStorage before importing
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
  length: 0,
  key: vi.fn()
}
Object.defineProperty(global, 'localStorage', { value: localStorageMock })

// Import app-armazenamento
const armazenamentoModule = await import('../../app-armazenamento.js')
const AppArmazenamento = armazenamentoModule.default || armazenamentoModule.AppArmazenamento || globalThis.AppArmazenamento

describe('app-armazenamento.js - Armazenamento versionado', () => {
  const PREFIX = 'eletriz:'
  let store: ReturnType<typeof AppArmazenamento>

  beforeEach(() => {
    vi.clearAllMocks()
    localStorageMock.getItem.mockImplementation((k: string) => localStorageMock[k] || null)
    localStorageMock.setItem.mockImplementation((k: string, v: string) => { localStorageMock[k] = v })
    localStorageMock.removeItem.mockImplementation((k: string) => { delete localStorageMock[k] })
    localStorageMock.clear.mockImplementation(() => { Object.keys(localStorageMock).forEach(k => delete localStorageMock[k]) })
    store = AppArmazenamento(PREFIX, {})
  })

  describe('get/set - leitura e escrita', () => {
    it('salva e carrega objeto', () => {
      const dados = { score: 10, questoes: [1, 2, 3] }
      store.set('teste', dados)
      expect(localStorageMock.setItem).toHaveBeenCalledWith(PREFIX + 'teste', JSON.stringify(dados))
      
      // Simula leitura do localStorage mock
      localStorageMock.getItem.mockImplementation((k: string) => {
        if (k === PREFIX + 'teste') return JSON.stringify(dados)
        return null
      })
      const r = store.get('teste')
      expect(r).toEqual(dados)
    })

    it('retorna default se chave não existe', () => {
      const r = store.get('inexistente', { padrao: true })
      expect(r).toEqual({ padrao: true })
    })

    it('retorna undefined se não informado e chave não existe', () => {
      const r = store.get('inexistente')
      expect(r).toBeUndefined()
    })

    it('sobrescreve valor existente', () => {
      store.set('chave', { a: 1 })
      store.set('chave', { a: 2 })
      localStorageMock.getItem.mockImplementation((k: string) => {
        if (k === PREFIX + 'chave') return JSON.stringify({ a: 2 })
        return null
      })
      expect(store.get('chave')).toEqual({ a: 2 })
    })
  })

  describe('del - remove chave', () => {
    it('remove chave do localStorage', () => {
      store.del('teste')
      expect(localStorageMock.removeItem).toHaveBeenCalledWith(PREFIX + 'teste')
    })
  })

  describe('mig - migração do formato antigo', () => {
    it('não migra se versão já é >= 2', () => {
      localStorageMock.getItem.mockImplementation((k: string) => {
        if (k === PREFIX + 'ver') return '2'
        return null
      })
      store.mig()
      expect(localStorageMock.setItem).not.toHaveBeenCalledWith(PREFIX + 'ver', '2')
    })

    it('migra book do formato antigo', () => {
      localStorageMock.getItem.mockImplementation((k: string) => {
        if (k === 'eletriz-book') return JSON.stringify({ 'q1': 1, 'q2': 2 })
        if (k === PREFIX + 'ver') return '0'
        return null
      })
      const LEG = { 'q1': 'id1', 'q2': 'id2' }
      store = AppArmazenamento(PREFIX, LEG)
      store.mig()
      
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        PREFIX + 'book',
        JSON.stringify({ id1: 1, id2: 2 })
      )
      expect(localStorageMock.setItem).toHaveBeenCalledWith(PREFIX + 'ver', '2')
    })

    it('migra hist do formato antigo', () => {
      localStorageMock.getItem.mockImplementation((k: string) => {
        if (k === 'eletriz-hist') return JSON.stringify([{ a: 1 }])
        if (k === PREFIX + 'ver') return '0'
        return null
      })
      store.mig()
      expect(localStorageMock.setItem).toHaveBeenCalledWith(PREFIX + 'hist', JSON.stringify([{ a: 1 }]))
    })

    it('migra rank do formato antigo (eletrizacao-rank)', () => {
      localStorageMock.getItem.mockImplementation((k: string) => {
        if (k === 'eletrizacao-rank') return JSON.stringify([{ nick: 'A', score: 10 }])
        if (k === PREFIX + 'ver') return '0'
        return null
      })
      store.mig()
      expect(localStorageMock.setItem).toHaveBeenCalledWith(PREFIX + 'rank', JSON.stringify([{ nick: 'A', score: 10 }]))
    })

    it('migra nick, theme, big do formato antigo', () => {
      localStorageMock.getItem.mockImplementation((k: string) => {
        if (k === 'eletriz-nick') return 'Usuario1'
        if (k === 'eletriz-theme') return 'dark'
        if (k === 'eletriz-big') return '1'
        if (k === PREFIX + 'ver') return '0'
        return null
      })
      store.mig()
      expect(localStorageMock.setItem).toHaveBeenCalledWith(PREFIX + 'nick', JSON.stringify('Usuario1'))
      expect(localStorageMock.setItem).toHaveBeenCalledWith(PREFIX + 'theme', JSON.stringify('dark'))
      expect(localStorageMock.setItem).toHaveBeenCalledWith(PREFIX + 'big', JSON.stringify(true))
    })

    it('ignora chaves antigas inexistentes sem erro', () => {
      localStorageMock.getItem.mockImplementation((k: string) => {
        if (k === PREFIX + 'ver') return '0'
        return null
      })
      expect(() => store.mig()).not.toThrow()
      expect(localStorageMock.setItem).toHaveBeenCalledWith(PREFIX + 'ver', '2')
    })

    it('get retorna default quando localStorage.getItem lança exceção', () => {
      localStorageMock.getItem.mockImplementation(() => {
        throw new Error('localStorage indisponível')
      })
      const r = store.get('qualquer', { padrao: true })
      expect(r).toEqual({ padrao: true })
    })

    it('get retorna undefined quando localStorage.getItem lança exceção e sem default', () => {
      localStorageMock.getItem.mockImplementation(() => {
        throw new Error('localStorage indisponível')
      })
      const r = store.get('qualquer')
      expect(r).toBeUndefined()
    })
  })
})