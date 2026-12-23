import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'

/* Testes de unidade para app-lab.js: controle principal do laboratório. */

describe('app-lab.js - controle principal do laboratório', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo app-lab.js existe', () => {
    expect(fs.existsSync('app-lab.js')).toBe(true)
  })

  it('contém AppLab como IIFE', () => {
    const conteudo = fs.readFileSync('app-lab.js', 'utf8')
    expect(conteudo).toContain('window.AppLab')
    expect(conteudo).toContain('(function () {')
  })

  it('contém funções render e cleanup', () => {
    const conteudo = fs.readFileSync('app-lab.js', 'utf8')
    expect(conteudo).toContain('renderizar')
    expect(conteudo).toContain('limpar')
  })

  it('contém função encerrarArea', () => {
    const conteudo = fs.readFileSync('app-lab.js', 'utf8')
    expect(conteudo).toContain('encerrarArea')
  })

  it('usa QuizLista para listar áreas', () => {
    const conteudo = fs.readFileSync('app-lab.js', 'utf8')
    expect(conteudo).toContain('QuizLista.lista')
    expect(conteudo).toContain('QuizLista.por')
  })

  it('contém ícones de cada área', () => {
    const conteudo = fs.readFileSync('app-lab.js', 'utf8')
    expect(conteudo).toContain('icones')
    expect(conteudo).toContain('eletro')
    expect(conteudo).toContain('fluidos')
    expect(conteudo).toContain('termo')
  })
})
