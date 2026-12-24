import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'

/* Testes de unidade para app-lab-mecanica.js: lançamento oblíquo. */

describe('app-lab-mecanica.js - lançamento oblíquo', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo app-lab-mecanica.js existe', () => {
    expect(fs.existsSync('app-lab-mecanica.js')).toBe(true)
  })

  it('contém AppLabExperimentos.mecanica como função', () => {
    const conteudo = fs.readFileSync('app-lab-mecanica.js', 'utf8')
    expect(conteudo).toContain('window.AppLabExperimentos.mecanica')
  })

  it('contém controles de velocidade e ângulo', () => {
    const conteudo = fs.readFileSync('app-lab-mecanica.js', 'utf8')
    expect(conteudo).toContain('lab-velocidade-inicial')
    expect(conteudo).toContain('lab-angulo-lancamento')
  })

  it('contém cálculo balístico', () => {
    const conteudo = fs.readFileSync('app-lab-mecanica.js', 'utf8')
    expect(conteudo).toContain('alcance')
    expect(conteudo).toContain('altura')
    expect(conteudo).toContain('tempo')
    expect(conteudo).toContain('9.8')
  })

  it('usa AppLabUtil.formatar para formatação', () => {
    const conteudo = fs.readFileSync('app-lab-mecanica.js', 'utf8')
    expect(conteudo).toContain('AppLabUtil.formatar')
  })
})
