import { describe, it, expect, beforeEach, afterEach } from 'vitest'

/* Testes de unidade para app-subscritos.js: subscritos químicos (TC, TF, TK).
   Verifica a estrutura do arquivo (IIFE complexo com DOM/MutationObserver). */

describe('app-subscritos.js - subscritos químicos', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo app-subscritos.js existe', () => {
    const fs = require('fs')
    expect(fs.existsSync('app-subscritos.js')).toBe(true)
  })

  it('contém a definição do IIFE', () => {
    const fs = require('fs')
    const conteudo = fs.readFileSync('app-subscritos.js', 'utf8')
    expect(conteudo).toContain('(function () {')
  })

  it('contém regex para TC, TF, TK', () => {
    const conteudo = fs.readFileSync('app-subscritos.js', 'utf8')
    expect(conteudo).toContain('T([CFK])')
  })

  it('contém namespace SVG', () => {
    const conteudo = fs.readFileSync('app-subscritos.js', 'utf8')
    expect(conteudo).toContain('www.w3.org/2000/svg')
  })

  it('contém elementos para pular (SCRIPT, STYLE, TEXTAREA, INPUT, OPTION)', () => {
    const conteudo = fs.readFileSync('app-subscritos.js', 'utf8')
    expect(conteudo).toContain('SCRIPT')
    expect(conteudo).toContain('STYLE')
    expect(conteudo).toContain('TEXTAREA')
    expect(conteudo).toContain('INPUT')
    expect(conteudo).toContain('OPTION')
  })

  it('usa MutationObserver para observar mudanças no DOM', () => {
    const conteudo = fs.readFileSync('app-subscritos.js', 'utf8')
    expect(conteudo).toContain('MutationObserver')
    expect(conteudo).toContain('walk')
  })
})
