import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'

/* Testes de unidade para app-lab-osciloscopio.js: osciloscópio. */

describe('app-lab-osciloscopio.js - osciloscópio', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo app-lab-osciloscopio.js existe', () => {
    expect(fs.existsSync('app-lab-osciloscopio.js')).toBe(true)
  })

  it('contém AppLabExperimentos.osciloscopio como função', () => {
    const conteudo = fs.readFileSync('app-lab-osciloscopio.js', 'utf8')
    expect(conteudo).toContain('window.AppLabExperimentos.osciloscopio')
  })

  it('contém controles de frequência e amplitude', () => {
    const conteudo = fs.readFileSync('app-lab-osciloscopio.js', 'utf8')
    expect(conteudo).toContain('lab-frequencia')
    expect(conteudo).toContain('lab-amplitude')
  })

  it('contém canvas para onda e traço', () => {
    const conteudo = fs.readFileSync('app-lab-osciloscopio.js', 'utf8')
    expect(conteudo).toContain('lab-onda')
    expect(conteudo).toContain('lab-traco')
  })

  it('usa AppLabUtil.paleta para cores', () => {
    const conteudo = fs.readFileSync('app-lab-osciloscopio.js', 'utf8')
    expect(conteudo).toContain('AppLabUtil.paleta')
  })
})
