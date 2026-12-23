import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'

/* Testes de unidade para banco-proprio.js: banco de questões próprias simples. */

describe('banco-proprio.js - banco de questões próprias', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo banco-proprio.js existe', () => {
    expect(fs.existsSync('banco-proprio.js')).toBe(true)
  })

  it('é um arquivo muito pequeno', () => {
    const conteudo = fs.readFileSync('banco-proprio.js', 'utf8')
    expect(conteudo.length).toBeLessThan(200)
  })
})
