import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'

/* Testes de unidade para app-lab-campos.js: campos elétricos e magnéticos em loop. */

describe('app-lab-campos.js - campos elétricos e magnéticos', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo app-lab-campos.js existe', () => {
    expect(fs.existsSync('app-lab-campos.js')).toBe(true)
  })

  it('contém AppLabExperimentos.campos como função', () => {
    const conteudo = fs.readFileSync('app-lab-campos.js', 'utf8')
    expect(conteudo).toContain('window.AppLabExperimentos.campos')
  })

  it('contém controles de carga positiva e negativa', () => {
    const conteudo = fs.readFileSync('app-lab-campos.js', 'utf8')
    expect(conteudo).toContain('add-pos')
    expect(conteudo).toContain('add-neg')
  })

  it('contém botão limpar', () => {
    const conteudo = fs.readFileSync('app-lab-campos.js', 'utf8')
    expect(conteudo).toContain('circ-limpar-campos')
  })

  it('usa canvas para visualização', () => {
    const conteudo = fs.readFileSync('app-lab-campos.js', 'utf8')
    expect(conteudo).toContain('canvas')
    expect(conteudo).toContain('getContext')
  })
})
