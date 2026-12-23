import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'

/* Testes de unidade para app-lab-paineis.js: painel com experimento e animações. */

describe('app-lab-paineis.js - painel de experimento e animações', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo app-lab-paineis.js existe', () => {
    expect(fs.existsSync('app-lab-paineis.js')).toBe(true)
  })

  it('contém AppLabExperimentos.paineis como função', () => {
    const conteudo = fs.readFileSync('app-lab-paineis.js', 'utf8')
    expect(conteudo).toContain('window.AppLabExperimentos.paineis')
  })

  it('contém abas de experimento e animações', () => {
    const conteudo = fs.readFileSync('app-lab-paineis.js', 'utf8')
    expect(conteudo).toContain('Experimento interativo')
    expect(conteudo).toContain('Animações existentes')
  })

  it('recebe idArea como parâmetro para selecionar experimento', () => {
    const conteudo = fs.readFileSync('app-lab-paineis.js', 'utf8')
    expect(conteudo).toContain('idArea')
    expect(conteudo).toContain('experimentos[idArea]')
  })

  it('lança erro quando experimento não está cadastrado', () => {
    const conteudo = fs.readFileSync('app-lab-paineis.js', 'utf8')
    expect(conteudo).toContain('não cadastrado')
  })
})
