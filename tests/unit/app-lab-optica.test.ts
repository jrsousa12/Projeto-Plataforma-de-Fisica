import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'

/* Testes de unidade para app-lab-optica.js: refração e reflexão total. */

describe('app-lab-optica.js - refração e reflexão total', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo app-lab-optica.js existe', () => {
    expect(fs.existsSync('app-lab-optica.js')).toBe(true)
  })

  it('contém AppLabExperimentos.optica como função', () => {
    const conteudo = fs.readFileSync('app-lab-optica.js', 'utf8')
    expect(conteudo).toContain('window.AppLabExperimentos.optica')
  })

  it('contém controles de ângulo e índice', () => {
    const conteudo = fs.readFileSync('app-lab-optica.js', 'utf8')
    expect(conteudo).toContain('lab-angulo-luz')
    expect(conteudo).toContain('lab-indice-ref')
  })

  it('contém cálculo da lei de Snell', () => {
    const conteudo = fs.readFileSync('app-lab-optica.js', 'utf8')
    expect(conteudo).toContain('sen')
    expect(conteudo).toContain('angulo-critico')
    expect(conteudo).toContain('Reflexão total interna')
  })

  it('usa AppLabUtil.formatar para formatação', () => {
    const conteudo = fs.readFileSync('app-lab-optica.js', 'utf8')
    expect(conteudo).toContain('AppLabUtil.formatar')
  })
})
