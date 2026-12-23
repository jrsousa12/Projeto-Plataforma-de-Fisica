import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'

/* Testes de unidade para banco-extra.js: banco de questões próprias. */

describe('banco-extra.js - banco de questões próprias', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo banco-extra.js existe', () => {
    expect(fs.existsSync('banco-extra.js')).toBe(true)
  })

  it('contém window.BancoExtra', () => {
    const conteudo = fs.readFileSync('banco-extra.js', 'utf8')
    expect(conteudo).toContain('window.BancoExtra')
  })

  it('contém funções custom, ocultas, salvarCustom, salvarOcultas', () => {
    const conteudo = fs.readFileSync('banco-extra.js', 'utf8')
    expect(conteudo).toContain('custom')
    expect(conteudo).toContain('ocultas')
    expect(conteudo).toContain('salvarCustom')
    expect(conteudo).toContain('salvarOcultas')
    expect(conteudo).toContain('aplicar')
  })
})
