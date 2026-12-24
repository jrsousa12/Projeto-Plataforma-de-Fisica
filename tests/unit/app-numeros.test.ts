import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes unitários de app-numeros.js: formatação de números,
   notação científica e leitura de números digitados. */

await import('../../app-numeros.js')
const AppNumeros = (window as any).AppNumeros

describe('AppNumeros', () => {
  let N: any

  beforeEach(() => {
    N = AppNumeros()
  })

  describe('fc - formata com 3 casas significativas e vírgula decimal', () => {
    it('formata números inteiros', () => {
      expect(N.fc(10)).toBe('10')
      expect(N.fc(1000)).toBe('1000')
    })

    it('formata com vírgula decimal', () => {
      expect(N.fc(3.14159)).toBe('3,14')
      expect(N.fc(0.00123)).toBe('0,00123')
    })

    it('arredonda corretamente', () => {
      expect(N.fc(2.5)).toBe('2,5')
      expect(N.fc(2.555)).toBe('2,56')
    })

    it('lida com zero', () => {
      expect(N.fc(0)).toBe('0')
    })

    it('lida com números negativos', () => {
      expect(N.fc(-5.678)).toBe('-5,68')
    })
  })

  describe('sup - converte dígitos para sobrescrito', () => {
    it('converte números positivos', () => {
      expect(N.sup(4)).toBe('⁴')
      expect(N.sup(10)).toBe('¹⁰')
    })

    it('converte números negativos', () => {
      expect(N.sup(-3)).toBe('⁻³')
    })

    it('lida com zero', () => {
      expect(N.sup(0)).toBe('⁰')
    })

    it('lida com string vazia', () => {
      expect(N.sup('')).toBe('')
    })
  })

  describe('sc - notação científica', () => {
    it('retorna 0 para zero', () => {
      expect(N.sc(0)).toBe('0')
    })

    it('usa formatação simples para expoentes entre -2 e 3', () => {
      expect(N.sc(5)).toBe('5')
      expect(N.sc(0.01)).toBe('0,01')
    })

    it('usa notação científica para números grandes', () => {
      const r = N.sc(12345)
      expect(r).toContain('× 10')
      expect(r).toContain('⁴')
    })

    it('usa notação científica para números pequenos', () => {
      const r = N.sc(0.000123)
      expect(r).toContain('× 10')
      expect(r).toContain('⁻⁴')
    })

    it('arredonda o mantissa', () => {
      const r = N.sc(9876)
      expect(r).toBe('9880')
    })
  })

  describe('Rn - sorteia elemento aleatório de array', () => {
    it('retorna um elemento do array', () => {
      const arr = ['a', 'b', 'c']
      expect(arr).toContain(N.Rn(arr))
    })

    it('retorna undefined com array vazio', () => {
      expect(N.Rn([])).toBeUndefined()
    })
  })

  describe('GQ - gera questão numérica', () => {
    it('cria questão com id sequencial', () => {
      const q1 = N.GQ('el', 'q1', 'Dica', () => ({ ans: 1 }))
      const q2 = N.GQ('el', 'q2', 'Dica', () => ({ ans: 2 }))
      expect(q1.t).toBe('el')
      expect(q1.q).toBe('Questão numérica: q1')
      expect(q1.h).toBe('Dica')
      expect(q1.g).toBeDefined()
      expect(q1.id).toBe('n1')
      expect(q2.id).toBe('n2')
    })

    it('inicializa alternativas vazias', () => {
      const q = N.GQ('co', 'q3', 'Dica', () => ({ ans: 1 }))
      expect(q.o).toEqual([])
      expect(q.a).toBe(0)
      expect(q.e).toBe('')
    })
  })

  describe('lerNum - lê número digitado pelo aluno', () => {
    it('lê números inteiros', () => {
      expect(N.lerNum('42')).toBe(42)
      expect(N.lerNum('-7')).toBe(-7)
    })

    it('lê números com ponto decimal', () => {
      expect(N.lerNum('3.14')).toBe(3.14)
    })

    it('lê números com vírgula decimal', () => {
      expect(N.lerNum('3,14')).toBe(3.14)
    })

    it('lê notação científica com ×10^', () => {
      expect(N.lerNum('2,5 × 10⁴')).toBe(25000)
      expect(N.lerNum('2,5x10^4')).toBe(25000)
    })

    it('lê notação científica com ·', () => {
      expect(N.lerNum('2,5·10^-3')).toBe(0.0025)
    })

    it('lê notação com e (ex: 2.5e4)', () => {
      expect(N.lerNum('2.5e4')).toBe(25000)
      expect(N.lerNum('2.5e-3')).toBe(0.0025)
    })

    it('ignora unidade depois do número', () => {
      expect(N.lerNum('9,8 m/s²')).toBe(9.8)
      expect(N.lerNum('5 kg')).toBe(5)
    })

    it('normaliza diferentes tipos de hífen', () => {
      expect(N.lerNum('−5')).toBe(-5)
      expect(N.lerNum('–5')).toBe(-5)
    })

    it('retorna NaN para entrada inválida', () => {
      expect(Number.isNaN(N.lerNum('abc'))).toBe(true)
      expect(Number.isNaN(N.lerNum(''))).toBe(true)
    })

    it('ignora espaços', () => {
      expect(N.lerNum('  42  ')).toBe(42)
    })

    it('lê 10^ diretamente', () => {
      expect(N.lerNum('10^3')).toBe(1000)
    })
  })
})
