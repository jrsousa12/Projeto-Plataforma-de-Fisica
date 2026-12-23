import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'

/* Testes de unidade para app-lab-eletrodinamica.js: circuito elétrico simples. */

describe('app-lab-eletrodinamica.js - circuito elétrico simples', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo app-lab-eletrodinamica.js existe', () => {
    expect(fs.existsSync('app-lab-eletrodinamica.js')).toBe(true)
  })

  it('contém AppLabExperimentos.eletrodinamica como função', () => {
    const conteudo = fs.readFileSync('app-lab-eletrodinamica.js', 'utf8')
    expect(conteudo).toContain('window.AppLabExperimentos.eletrodinamica')
  })

  it('contém controles de tensão e resistência', () => {
    const conteudo = fs.readFileSync('app-lab-eletrodinamica.js', 'utf8')
    expect(conteudo).toContain('lab-tensao')
    expect(conteudo).toContain('lab-resistencia')
  })

  it('contém cálculo de Lei de Ohm', () => {
    const conteudo = fs.readFileSync('app-lab-eletrodinamica.js', 'utf8')
    expect(conteudo).toContain('corrente')
    expect(conteudo).toContain('potencia')
    expect(conteudo).toContain('v / r')
    expect(conteudo).toContain('v * v / r')
  })

  it('usa AppLabUtil.formatar para formatação', () => {
    const conteudo = fs.readFileSync('app-lab-eletrodinamica.js', 'utf8')
    expect(conteudo).toContain('AppLabUtil.formatar')
  })
})
