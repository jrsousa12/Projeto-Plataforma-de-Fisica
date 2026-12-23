import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de unidade para app-sombra.js: sombra na barra superior quando rola.
   Verifica a estrutura do arquivo. */

describe('app-sombra.js - sombra na barra superior', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo app-sombra.js existe', () => {
    const fs = require('fs')
    expect(fs.existsSync('app-sombra.js')).toBe(true)
  })

  it('contém a definição do IIFE', () => {
    const fs = require('fs')
    const conteudo = fs.readFileSync('app-sombra.js', 'utf8')
    expect(conteudo).toContain('(function () {')
  })

  it('contém elemento topbar', () => {
    const conteudo = fs.readFileSync('app-sombra.js', 'utf8')
    expect(conteudo).toContain('topbar')
  })

  it('contém classe stuck', () => {
    const conteudo = fs.readFileSync('app-sombra.js', 'utf8')
    expect(conteudo).toContain('stuck')
  })

  it('contém listener de scroll', () => {
    const conteudo = fs.readFileSync('app-sombra.js', 'utf8')
    expect(conteudo).toContain('scroll')
  })
})
