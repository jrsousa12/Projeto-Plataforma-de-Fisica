import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'

/* Testes de unidade para app-lab-ressonancia.js: ressonância em tubo fechado. */

describe('app-lab-ressonancia.js - ressonância em tubo fechado', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo app-lab-ressonancia.js existe', () => {
    expect(fs.existsSync('app-lab-ressonancia.js')).toBe(true)
  })

  it('contém AppLabExperimentos.ressonancia como função', () => {
    const conteudo = fs.readFileSync('app-lab-ressonancia.js', 'utf8')
    expect(conteudo).toContain('window.AppLabExperimentos.ressonancia')
  })

  it('contém 3 modos de vibração', () => {
    const conteudo = fs.readFileSync('app-lab-ressonancia.js', 'utf8')
    expect(conteudo).toContain('data-modo')
    expect(conteudo).toContain('modo')
    const matches = conteudo.match(/data-modo/g) || []
    expect(matches.length).toBeGreaterThanOrEqual(3)
  })

  it('contém canvas para onda estacionária', () => {
    const conteudo = fs.readFileSync('app-lab-ressonancia.js', 'utf8')
    expect(conteudo).toContain('lab-tubo')
    expect(conteudo).toContain('canvas')
  })

  it('usa AppLabUtil.paleta para cores', () => {
    const conteudo = fs.readFileSync('app-lab-ressonancia.js', 'utf8')
    expect(conteudo).toContain('AppLabUtil.paleta')
  })
})
