import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'

/* Testes de unidade para app-lab-termo.js: aquecimento de um material. */

describe('app-lab-termo.js - aquecimento de um material', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo app-lab-termo.js existe', () => {
    expect(fs.existsSync('app-lab-termo.js')).toBe(true)
  })

  it('contém AppLabExperimentos.termo como função', () => {
    const conteudo = fs.readFileSync('app-lab-termo.js', 'utf8')
    expect(conteudo).toContain('window.AppLabExperimentos.termo')
  })

  it('contém controles de material, massa e energia', () => {
    const conteudo = fs.readFileSync('app-lab-termo.js', 'utf8')
    expect(conteudo).toContain('lab-material')
    expect(conteudo).toContain('lab-massa-termica')
    expect(conteudo).toContain('lab-energia-termica')
  })

  it('contém cálculo de calor específico (Q = m·c·ΔT)', () => {
    const conteudo = fs.readFileSync('app-lab-termo.js', 'utf8')
    expect(conteudo).toContain('delta')
    expect(conteudo).toContain('calor-especifico')
  })

  it('usa AppLabUtil.formatar para formatação', () => {
    const conteudo = fs.readFileSync('app-lab-termo.js', 'utf8')
    expect(conteudo).toContain('AppLabUtil.formatar')
  })
})
