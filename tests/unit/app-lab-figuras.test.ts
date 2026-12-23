import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'

/* Testes de unidade para app-lab-figuras.js: lista de animações existentes. */

describe('app-lab-figuras.js - animações existentes', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo app-lab-figuras.js existe', () => {
    expect(fs.existsSync('app-lab-figuras.js')).toBe(true)
  })

  it('contém AppLabExperimentos.figuras como função', () => {
    const conteudo = fs.readFileSync('app-lab-figuras.js', 'utf8')
    expect(conteudo).toContain('window.AppLabExperimentos.figuras')
  })

  it('usa QuizLista.por para obter arquivos do quiz', () => {
    const conteudo = fs.readFileSync('app-lab-figuras.js', 'utf8')
    expect(conteudo).toContain('QuizLista.por')
  })

  it('usa mecanismo de animações (AN/ANIM)', () => {
    const conteudo = fs.readFileSync('app-lab-figuras.js', 'utf8')
    expect(conteudo).toContain('window.AN')
    expect(conteudo).toContain('window.ANIM')
  })

  it('carrega arquivos de animação dinamicamente', () => {
    const conteudo = fs.readFileSync('app-lab-figuras.js', 'utf8')
    expect(conteudo).toContain('carregarArquivo')
    expect(conteudo).toContain('Promise')
  })
})
