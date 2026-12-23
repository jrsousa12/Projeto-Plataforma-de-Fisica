import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'

/* Testes de unidade para app-lab-circuitos.js: circuito elétrico interativo. */

describe('app-lab-circuitos.js - circuito elétrico interativo', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo app-lab-circuitos.js existe', () => {
    expect(fs.existsSync('app-lab-circuitos.js')).toBe(true)
  })

  it('contém AppLabExperimentos.circuitos como função', () => {
    const conteudo = fs.readFileSync('app-lab-circuitos.js', 'utf8')
    expect(conteudo).toContain('window.AppLabExperimentos.circuitos')
  })

  it('contém controles para adicionar peças', () => {
    const conteudo = fs.readFileSync('app-lab-circuitos.js', 'utf8')
    expect(conteudo).toContain('add-fonte')
    expect(conteudo).toContain('add-resistor')
    expect(conteudo).toContain('add-lampada')
  })

  it('contém botão limpar', () => {
    const conteudo = fs.readFileSync('app-lab-circuitos.js', 'utf8')
    expect(conteudo).toContain('circ-limpar')
  })

  it('usa canvas para visualização', () => {
    const conteudo = fs.readFileSync('app-lab-circuitos.js', 'utf8')
    expect(conteudo).toContain('canvas')
    expect(conteudo).toContain('getContext')
  })
})
