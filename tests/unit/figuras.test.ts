import { describe, it, expect } from 'vitest'

/* Testes unitários de figuras.js: verifica que as figuras SVG existem e têm a estrutura esperada. */

await import('../../figuras.js')
const FIG = (window as any).FIG

describe('figuras.js', () => {
  it('FIG existe e tem figuras de carga elétrica', () => {
    expect(FIG).toBeDefined()
    expect(FIG.atrito).toBeDefined()
    expect(FIG.coulomb).toBeDefined()
    expect(FIG.eletroscopio).toBeDefined()
    expect(FIG.placas).toBeDefined()
  })

  it('cada figura tem aria-label (a) e SVG (s)', () => {
    for (const [chave, fig] of Object.entries(FIG)) {
      const f = fig as any
      expect(f.a, `figura ${chave} sem aria-label`).toBeTruthy()
      expect(f.s, `figura ${chave} sem SVG`).toBeTruthy()
      // Figuras são fragmentos SVG: contêm elementos como circle, rect, path, text
      expect(
        /<(circle|rect|path|text|g|line|polyline)/.test(f.s),
        `figura ${chave} não tem elementos SVG`
      ).toBe(true)
    }
  })

  it('figuras de campo têm caminhos de seta (arr)', () => {
    expect(FIG.campopos.s).toContain('class="arr"')
    expect(FIG.camponeg.s).toContain('class="arr"')
    expect(FIG.placas.s).toContain('class="arr"')
  })

  it('figura dipolo tem cargas positiva e negativa', () => {
    expect(FIG.dipolo.s).toContain('+')
    expect(FIG.dipolo.s).toContain('−')
  })

  it('figura pontas tem muitas cargas na ponta', () => {
    expect(FIG.pontas.s).toContain('ponta')
    // conta os sinais + na figura de pontas
    const sinaisPos = (FIG.pontas.s.match(/\+/g) || []).length
    expect(sinaisPos).toBeGreaterThan(5)
  })

  it('FIG tem retratos de cientistas', () => {
    expect(FIG.ret_tales).toBeDefined()
    expect(FIG.ret_franklin).toBeDefined()
    expect(FIG.ret_coulomb).toBeDefined()
    expect(FIG.ret_faraday).toBeDefined()
    expect(FIG.ret_volta).toBeDefined()
    for (const [chave, fig] of Object.entries(FIG)) {
      if (chave.startsWith('ret_')) {
        const f = fig as any
        expect(f.a).toContain('Retrato ilustrado')
        expect(f.s).toContain('<g')
      }
    }
  })

  it('funções auxiliares S, ARR, RAD existem e retornam strings', () => {
    // As funções são privadas, mas podemos verificar indiretamente via FIG
    // FIG.atrito usa S() para os sinais +
    expect(FIG.atrito.s).toContain('+')
    // FIG.campopos usa RAD() para as linhas radiais
    expect(FIG.campopos.s).toContain('path')
  })
})
