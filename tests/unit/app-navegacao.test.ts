import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'

/* Testes de unidade para app-navegacao.js: navegação entre as 3 abas principais. */

describe('app-navegacao.js - navegação entre abas', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo app-navegacao.js existe', () => {
    expect(fs.existsSync('app-navegacao.js')).toBe(true)
  })

  it('contém AppNav como função', () => {
    const conteudo = fs.readFileSync('app-navegacao.js', 'utf8')
    expect(conteudo).toContain('window.AppNav')
    expect(conteudo).toContain('function (c)')
  })

  it('contém função setTab', () => {
    const conteudo = fs.readFileSync('app-navegacao.js', 'utf8')
    expect(conteudo).toContain('setTab')
  })

  it('contém função getCurrentTab', () => {
    const conteudo = fs.readFileSync('app-navegacao.js', 'utf8')
    expect(conteudo).toContain('getCurrentTab')
  })

  it('contém função init', () => {
    const conteudo = fs.readFileSync('app-navegacao.js', 'utf8')
    expect(conteudo).toContain('function init')
  })

  it('usa c.$ como seletor', () => {
    const conteudo = fs.readFileSync('app-navegacao.js', 'utf8')
    expect(conteudo).toContain('var $ = c.$')
  })

  it('contém lista de abas padrão', () => {
    const conteudo = fs.readFileSync('app-navegacao.js', 'utf8')
    expect(conteudo).toContain('quiz')
    expect(conteudo).toContain('lab')
    expect(conteudo).toContain('textos')
  })
})
