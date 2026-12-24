import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'

/* Testes de unidade para app-lab-meios.js: propagação do som em diferentes meios. */

describe('app-lab-meios.js - propagação do som em meios', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo app-lab-meios.js existe', () => {
    expect(fs.existsSync('app-lab-meios.js')).toBe(true)
  })

  it('contém AppLabExperimentos.meios como função', () => {
    const conteudo = fs.readFileSync('app-lab-meios.js', 'utf8')
    expect(conteudo).toContain('window.AppLabExperimentos.meios')
  })

  it('contém três meios: ar, água e aço', () => {
    const conteudo = fs.readFileSync('app-lab-meios.js', 'utf8')
    expect(conteudo).toContain('Ar')
    expect(conteudo).toContain('Água')
    expect(conteudo).toContain('Aço')
  })

  it('contém velocidades do som em cada meio', () => {
    const conteudo = fs.readFileSync('app-lab-meios.js', 'utf8')
    expect(conteudo).toContain('340')
    expect(conteudo).toContain('1500')
    expect(conteudo).toContain('5000')
  })

  it('usa canvas para visualização de ondas', () => {
    const conteudo = fs.readFileSync('app-lab-meios.js', 'utf8')
    expect(conteudo).toContain('canvas')
    expect(conteudo).toContain('getContext')
  })
})
