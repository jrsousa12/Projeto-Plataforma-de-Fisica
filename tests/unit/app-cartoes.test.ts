import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'

/* Testes de unidade para app-cartoes.js: cartões de revisão.
   Verifica a estrutura do arquivo. */

describe('app-cartoes.js - cartões de revisão', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo app-cartoes.js existe', () => {
    expect(fs.existsSync('app-cartoes.js')).toBe(true)
  })

  it('contém AppCartoes como função', () => {
    const conteudo = fs.readFileSync('app-cartoes.js', 'utf8')
    expect(conteudo).toContain('window.AppCartoes')
  })

  it('contém CARTOS array', () => {
    const conteudo = fs.readFileSync('app-cartoes.js', 'utf8')
    expect(conteudo).toContain('CARDS')
  })

  it('contém funções de embaralhar e trocar baralho', () => {
    const conteudo = fs.readFileSync('app-cartoes.js', 'utf8')
    expect(conteudo).toContain('shuf')
    expect(conteudo).toContain('setDeck')
  })

  it('contém funções de virar e avançar cartão', () => {
    const conteudo = fs.readFileSync('app-cartoes.js', 'utf8')
    expect(conteudo).toContain('flip')
    expect(conteudo).toContain('next')
  })

  it('contém função de encerrar/voltar', () => {
    const conteudo = fs.readFileSync('app-cartoes.js', 'utf8')
    expect(conteudo).toContain('exit')
    expect(conteudo).toContain('goHome')
  })
})
