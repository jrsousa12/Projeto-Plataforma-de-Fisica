import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes unitários de app-meta.js: meta diária de questões,
   guardada no localStorage. O setup.ts já mocka o localStorage. */

await import('../../app-meta.js')
const Meta = (window as any).Meta

describe('AppMeta', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.setSystemTime(new Date('2026-12-23T10:00:00Z'))
  })

  afterEach(() => {
    localStorage.clear()
    vi.useRealTimers()
  })

  describe('get - lê ou inicializa a meta', () => {
    it('retorna valores padrão quando não há dados salvos', () => {
      const m = Meta.get()
      expect(m.goal).toBe(10)
      expect(m.day).toBe('2026-12-23')
      expect(m.n).toBe(0)
      expect(m.met).toEqual([])
    })

    it('usa dados salvos quando existem', () => {
      localStorage.setItem(
        'eletriz:meta',
        JSON.stringify({ goal: 5, day: '2026-12-23', n: 3, met: ['2026-12-20'] })
      )
      const m = Meta.get()
      expect(m.goal).toBe(5)
      expect(m.day).toBe('2026-12-23')
      expect(m.n).toBe(3)
    })

    it('reseta a contagem quando muda o dia', () => {
      localStorage.setItem(
        'eletriz:meta',
        JSON.stringify({ goal: 10, day: '2026-12-22', n: 8, met: [] })
      )
      const m = Meta.get()
      expect(m.day).toBe('2026-12-23')
      expect(m.n).toBe(0)
    })

    it('garante goal maior que zero', () => {
      localStorage.setItem(
        'eletriz:meta',
        JSON.stringify({ goal: 0, day: '2026-12-23', n: 0, met: [] })
      )
      const m = Meta.get()
      expect(m.goal).toBe(10)
    })

    it('garante met como array', () => {
      localStorage.setItem(
        'eletriz:meta',
        JSON.stringify({ goal: 10, day: '2026-12-23', n: 0, met: null })
      )
      const m = Meta.get()
      expect(Array.isArray(m.met)).toBe(true)
    })
  })

  describe('inc - incrementa a contagem e marca a meta', () => {
    it('incrementa n e salva', () => {
      const atingiu = Meta.inc()
      expect(atingiu).toBe(false)
      expect(localStorage.getItem('eletriz:meta')).toBeTruthy()
      const m = JSON.parse(localStorage.getItem('eletriz:meta')!)
      expect(m.n).toBe(1)
    })

    it('retorna true quando atinge a meta', () => {
      localStorage.setItem(
        'eletriz:meta',
        JSON.stringify({ goal: 3, day: '2026-12-23', n: 2, met: [] })
      )
      const atingiu = Meta.inc()
      expect(atingiu).toBe(true)
      const m = JSON.parse(localStorage.getItem('eletriz:meta')!)
      expect(m.n).toBe(3)
      expect(m.met).toContain('2026-12-23')
    })

    it('mantém no máximo 60 dias no histórico met', () => {
      // data fixa: o resultado não depende do dia em que o teste roda
      vi.useFakeTimers()
      vi.setSystemTime(new Date(2026, 11, 23, 12))
      const dk = (d: Date) => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate()
      // 70 dias já cumpridos, de ontem para trás (hoje ainda não entrou)
      const dias = Array.from({ length: 70 }, (_, i) => {
        const d = new Date(2026, 11, 23, 12)
        d.setDate(d.getDate() - 70 + i)
        return dk(d)
      })
      localStorage.setItem('eletriz:meta', JSON.stringify({ goal: 1, day: dk(new Date()), n: 0, met: dias }))
      Meta.inc()
      const m = JSON.parse(localStorage.getItem('eletriz:meta')!)
      vi.useRealTimers()
      expect(m.met.length).toBe(60)
      expect(m.met[m.met.length - 1]).toBe('2026-12-23')
    })
  })

  describe('goal - define a meta diária', () => {
    it('altera o goal e salva', () => {
      Meta.goal(20)
      const m = JSON.parse(localStorage.getItem('eletriz:meta')!)
      expect(m.goal).toBe(20)
    })

    it('marca o dia quando o goal é atingido', () => {
      localStorage.setItem(
        'eletriz:meta',
        JSON.stringify({ goal: 10, day: '2026-12-23', n: 10, met: [] })
      )
      Meta.goal(10)
      const m = JSON.parse(localStorage.getItem('eletriz:meta')!)
      expect(m.met).toContain('2026-12-23')
    })
  })

  describe('ui - atualiza a interface da meta', () => {
    it('não quebra quando os elementos de UI não existem', () => {
      expect(() => Meta.ui()).not.toThrow()
    })

    it('atualiza texto e barra de progresso quando os elementos existem', () => {
      document.body.innerHTML = `
        <div id="metabar">
          <span class="mt"></span>
          <div class="mpb"><i></i></div>
          <span class="ms"></span>
        </div>
        <span id="mtc"></span>
      `
      localStorage.setItem(
        'eletriz:meta',
        JSON.stringify({ goal: 10, day: '2026-12-23', n: 5, met: [] })
      )
      expect(() => Meta.ui()).not.toThrow()
      const mtc = document.getElementById('mtc')!
      expect(mtc.textContent).toContain('5/10')
      expect(mtc.innerHTML).toContain('data-n="alvo"')
      document.body.innerHTML = ''
    })

    it('atualiza botões data-g quando existem dentro de #metabar', () => {
      document.body.innerHTML = `
        <div id="metabar">
          <span class="mt"></span>
          <div class="mpb"><i></i></div>
          <span class="ms"></span>
          <button data-g="10"></button>
          <button data-g="20"></button>
        </div>
        <span id="mtc"></span>
      `
      localStorage.setItem(
        'eletriz:meta',
        JSON.stringify({ goal: 10, day: '2026-12-23', n: 5, met: [] })
      )
      expect(() => Meta.ui()).not.toThrow()
      const b10 = document.querySelector('button[data-g="10"]')!
      const b20 = document.querySelector('button[data-g="20"]')!
      expect(b10.classList.contains('on')).toBe(true)
      expect(b10.getAttribute('aria-pressed')).toBe('true')
      expect(b20.classList.contains('on')).toBe(false)
      expect(b20.getAttribute('aria-pressed')).toBe('false')
      document.body.innerHTML = ''
    })
  })
})
