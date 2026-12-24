import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'

/* Testes de unidade para app-lab-fluidos-experimento.js: pressão e flutuação. */

describe('app-lab-fluidos-experimento.js - pressão e flutuação', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo app-lab-fluidos-experimento.js existe', () => {
    expect(fs.existsSync('app-lab-fluidos-experimento.js')).toBe(true)
  })

  it('contém AppLabExperimentos.fluidosExperimento como função', () => {
    const conteudo = fs.readFileSync('app-lab-fluidos-experimento.js', 'utf8')
    expect(conteudo).toContain('window.AppLabExperimentos.fluidosExperimento')
  })

  it('contém controles de profundidade e densidade', () => {
    const conteudo = fs.readFileSync('app-lab-fluidos-experimento.js', 'utf8')
    expect(conteudo).toContain('lab-profundidade')
    expect(conteudo).toContain('lab-densidade-liquido')
    expect(conteudo).toContain('lab-densidade-corpo')
  })

  it('contém cálculo de pressão hidrostática', () => {
    const conteudo = fs.readFileSync('app-lab-fluidos-experimento.js', 'utf8')
    expect(conteudo).toContain('pressao')
    expect(conteudo).toContain('empuxo')
    expect(conteudo).toContain('9.8')
  })

  it('usa AppLabUtil.formatar para formatação', () => {
    const conteudo = fs.readFileSync('app-lab-fluidos-experimento.js', 'utf8')
    expect(conteudo).toContain('AppLabUtil.formatar')
  })
})
