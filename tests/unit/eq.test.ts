import { describe, it, expect, beforeEach, vi } from 'vitest'

// Load eq.js as a script that sets window.Eq
const eqModule = await import('../../eq.js')
const Eq = eqModule.default || eqModule.Eq || globalThis.Eq

describe('eq.js - Formatação de frações e expressões', () => {
  describe('Eq.html - converte "a / b" em fração HTML', () => {
    it('converte fração simples "3 / 4"', () => {
      const r = Eq.html('3 / 4')
      expect(r).toContain('<span class="fr">')
      expect(r).toContain('<span class="n">3</span>')
      expect(r).toContain('<span class="d">4</span>')
    })

    it('converte múltiplas frações na mesma string', () => {
      const r = Eq.html('1 / 2 + 3 / 4')
      const frCount = (r.match(/<span class="fr">/g) || []).length
      expect(frCount).toBe(2)
    })

    it('preserva texto fora de frações', () => {
      const r = Eq.html('A área é 3 / 4 m²')
      expect(r).toContain('A área é')
      expect(r).toContain('m²')
      expect(r).toContain('<span class="fr">')
    })

    it('trata string vazia', () => {
      expect(Eq.html('')).toBe('')
    })

    it('trata string sem barras', () => {
      expect(Eq.html('texto simples')).toBe('texto simples')
    })

    it('escapa caracteres HTML', () => {
      const r = Eq.html('3 < 4 / 5 > 6')
      expect(r).toContain('&lt;')
      expect(r).toContain('&gt;')
    })
  })

  describe('Eq.parts - separa partes da expressão', () => {
    it('separa numerador e denominador', () => {
      const r = Eq.parts('3 / 4')
      expect(r).toEqual([{ n: '3', d: '4' }])
    })

    it('retorna array com partes mistas', () => {
      const r = Eq.parts('A = 1 / 2 + B')
      expect(Array.isArray(r)).toBe(true)
      expect(r.some(p => p.n === '1' && p.d === '2')).toBe(true)
    })

    it('retorna array com texto simples', () => {
      const r = Eq.parts('sem fração')
      expect(r).toEqual([{ x: 'sem fração' }])
    })
  })

  describe('Eq.tem - detecta se há fração empilhável', () => {
    it('retorna true para "3 / 4"', () => {
      expect(Eq.tem('3 / 4')).toBe(true)
    })

    it('retorna true para "5/2" (sem espaços)', () => {
      expect(Eq.tem('5/2')).toBe(true)
    })

    it('retorna false para string sem barra', () => {
      expect(Eq.tem('texto')).toBe(false)
    })

    it('retorna false para string vazia', () => {
      expect(Eq.tem('')).toBe(false)
    })
  })

  describe('Eq.set - define conteúdo em elemento', () => {
    it('define HTML de fração em elemento', () => {
      const div = document.createElement('div')
      Eq.set(div, '1 / 2')
      expect(div.innerHTML).toContain('class="fr"')
      expect(div.innerHTML).toContain('<span class="n">1</span>')
      expect(div.innerHTML).toContain('<span class="d">2</span>')
    })

    it('define texto simples se não há fração', () => {
      const div = document.createElement('div')
      Eq.set(div, 'texto simples')
      expect(div.textContent).toBe('texto simples')
    })

    it('retorna o próprio elemento', () => {
      const div = document.createElement('div')
      const r = Eq.set(div, '1 / 2')
      expect(r).toBe(div)
    })
  })

  describe('Eq.naoEmpilha - detecta frações com denominador inválido', () => {
    it('retorna array vazio para fração válida "3 / 4"', () => {
      const r = Eq.naoEmpilha('3 / 4')
      expect(Array.isArray(r)).toBe(true)
      expect(r.length).toBe(0)
    })

    it('detecta denominador inválido (não numérico)', () => {
      const r = Eq.naoEmpilha('10 / abc')
      expect(Array.isArray(r)).toBe(true)
      expect(r.length).toBeGreaterThan(0)
    })

    it('retorna array vazio para fração com número inteiro no denominador', () => {
      const r = Eq.naoEmpilha('10 / 5')
      expect(Array.isArray(r)).toBe(true)
      expect(r.length).toBe(0)
    })

    it('retorna array para múltiplas frações válidas', () => {
      const r = Eq.naoEmpilha('3 / 4 + 5 / 6')
      expect(Array.isArray(r)).toBe(true)
      expect(r.length).toBe(0)
    })
  })

  describe('Integração: fluxo completo', () => {
    it('renderiza fração em elemento DOM via set', () => {
      const div = document.createElement('div')
      Eq.set(div, '1 / 2 + 3 / 4')
      expect(div.querySelectorAll('.fr').length).toBe(2)
    })

    it('html() e set() produzem mesmo resultado', () => {
      const htmlStr = Eq.html('5 / 6')
      const div = document.createElement('div')
      Eq.set(div, '5 / 6')
      expect(div.innerHTML).toBe(htmlStr)
    })
  })
})