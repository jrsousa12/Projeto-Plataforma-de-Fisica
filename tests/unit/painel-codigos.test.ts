import { describe, it, expect } from 'vitest'

/* painel-professor/painel-codigos.js: códigos dos alunos no formato do editor. */
await import('../../painel-professor/painel-codigos.js')
const G = (window as any).PainelCodigos

describe('PainelCodigos.gerar', () => {
  it('30 códigos únicos no formato XXXX-XXXX', () => {
    const c = G.gerar(30, [])
    expect(c.length).toBe(30)
    expect(new Set(c).size).toBe(30)
    c.forEach((x: string) => expect(x).toMatch(/^[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{4}-[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{4}$/))
  })
  it('não repete os que já existem e respeita 1 a 60', () => {
    const ja = G.gerar(10, [])
    const novos = G.gerar(5, ja)
    novos.forEach((x: string) => expect(ja).not.toContain(x))
    expect(G.gerar(0, []).length).toBe(1)
    expect(G.gerar(99, []).length).toBe(60)
  })
})
