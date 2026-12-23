import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'

/* Testes de unidade para app-lab-eletro.js: experimento de força entre cargas.
   Verifica a estrutura do arquivo. */

describe('app-lab-eletro.js - força entre cargas', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo app-lab-eletro.js existe', () => {
    expect(fs.existsSync('app-lab-eletro.js')).toBe(true)
  })

  it('contém AppLabExperimentos.eletro como função', () => {
    const conteudo = fs.readFileSync('app-lab-eletro.js', 'utf8')
    expect(conteudo).toContain('window.AppLabExperimentos.eletro')
  })

  it('contém controles de carga e distância', () => {
    const conteudo = fs.readFileSync('app-lab-eletro.js', 'utf8')
    expect(conteudo).toContain('lab-q1')
    expect(conteudo).toContain('lab-q2')
    expect(conteudo).toContain('lab-distancia')
    expect(conteudo).toContain('lab-q1-sinal')
    expect(conteudo).toContain('lab-q2-sinal')
  })

  it('contém cálculo de força de Coulomb', () => {
    const conteudo = fs.readFileSync('app-lab-eletro.js', 'utf8')
    expect(conteudo).toContain('8.99e9')
    expect(conteudo).toContain('forca')
    expect(conteudo).toContain('atracao')
  })

  it('usa AppLabUtil.formatar para formatação', () => {
    const conteudo = fs.readFileSync('app-lab-eletro.js', 'utf8')
    expect(conteudo).toContain('AppLabUtil.formatar')
  })
})
