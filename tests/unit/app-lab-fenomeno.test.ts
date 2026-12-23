import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'

/* Testes de unidade para app-lab-fenomeno.js: fenômenos em movimento. */

describe('app-lab-fenomeno.js - fenômenos em movimento', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo app-lab-fenomeno.js existe', () => {
    expect(fs.existsSync('app-lab-fenomeno.js')).toBe(true)
  })

  it('contém AppLabExperimentos.fenomenos como função', () => {
    const conteudo = fs.readFileSync('app-lab-fenomeno.js', 'utf8')
    expect(conteudo).toContain('window.AppLabExperimentos.fenomenos')
  })

  it('contém cenários de eco, trovão e período', () => {
    const conteudo = fs.readFileSync('app-lab-fenomeno.js', 'utf8')
    expect(conteudo).toContain('eco')
    expect(conteudo).toContain('trovao')
    expect(conteudo).toContain('periodo')
  })

  it('contém canvas para cena e gráfico', () => {
    const conteudo = fs.readFileSync('app-lab-fenomeno.js', 'utf8')
    expect(conteudo).toContain('lab-fen-cena')
    expect(conteudo).toContain('lab-fen-grafico')
  })
})
