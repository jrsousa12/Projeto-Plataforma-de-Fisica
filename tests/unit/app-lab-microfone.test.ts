import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'

/* Testes de unidade para app-lab-microfone.js: osciloscópio de microfone. */

describe('app-lab-microfone.js - osciloscópio de microfone', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo app-lab-microfone.js existe', () => {
    expect(fs.existsSync('app-lab-microfone.js')).toBe(true)
  })

  it('contém AppLabExperimentos.microfone como função', () => {
    const conteudo = fs.readFileSync('app-lab-microfone.js', 'utf8')
    expect(conteudo).toContain('window.AppLabExperimentos.microfone')
  })

  it('contém controles de microfone', () => {
    const conteudo = fs.readFileSync('app-lab-microfone.js', 'utf8')
    expect(conteudo).toContain('lab-mic-iniciar')
    expect(conteudo).toContain('lab-mic-parar')
  })

  it('usa canvas para visualização de onda', () => {
    const conteudo = fs.readFileSync('app-lab-microfone.js', 'utf8')
    expect(conteudo).toContain('canvas')
    expect(conteudo).toContain('lab-microfone')
  })

  it('usa AppLabUtil.paleta para cores', () => {
    const conteudo = fs.readFileSync('app-lab-microfone.js', 'utf8')
    expect(conteudo).toContain('AppLabUtil.paleta')
  })
})
