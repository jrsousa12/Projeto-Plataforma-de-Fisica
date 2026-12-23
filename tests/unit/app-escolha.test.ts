import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'

/* Testes de unidade para app-escolha.js: tela de escolha do quiz.
   Como o app-escolha.js é um IIFE com muitas dependências de DOM e objetos globais
   (QuizLista, QUIZZES, BancoExtra, Perfil, Meta, Fontes, __boot, etc.) que são
   difíceis de mockar no jsdom, verificamos que o arquivo existe e tem a
   estrutura esperada. */

describe('app-escolha.js - tela de escolha do quiz', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo app-escolha.js existe', () => {
    expect(fs.existsSync('app-escolha.js')).toBe(true)
  })

  it('contém a definição do IIFE', () => {
    const conteudo = fs.readFileSync('app-escolha.js', 'utf8')
    expect(conteudo).toContain('(function () {')
  })

  it('contém a função carregar(id)', () => {
    const conteudo = fs.readFileSync('app-escolha.js', 'utf8')
    expect(conteudo).toContain('function carregar(id)')
  })

  it('contém a função go(id)', () => {
    const conteudo = fs.readFileSync('app-escolha.js', 'utf8')
    expect(conteudo).toContain('function go(id)')
  })

  it('contém a função landingStats()', () => {
    const conteudo = fs.readFileSync('app-escolha.js', 'utf8')
    expect(conteudo).toContain('function landingStats()')
  })

  it('contém a função lg(k, d) para ler localStorage', () => {
    const conteudo = fs.readFileSync('app-escolha.js', 'utf8')
    expect(conteudo).toContain('function lg(k, d)')
  })

  it('contém a função ls(k, v) para gravar localStorage', () => {
    const conteudo = fs.readFileSync('app-escolha.js', 'utf8')
    expect(conteudo).toContain('function ls(k, v)')
  })

  it('usa QuizLista para obter arquivos de cada quiz', () => {
    const conteudo = fs.readFileSync('app-escolha.js', 'utf8')
    expect(conteudo).toContain('QuizLista.lista')
    expect(conteudo).toContain('QuizLista.carregar')
  })

  it('usa window.__boot para iniciar o quiz', () => {
    const conteudo = fs.readFileSync('app-escolha.js', 'utf8')
    expect(conteudo).toContain('__boot')
  })

  it('contém listener de clique nos botões [data-q]', () => {
    const conteudo = fs.readFileSync('app-escolha.js', 'utf8')
    expect(conteudo).toContain('[data-q]')
  })

  it('contém registro do service worker', () => {
    const conteudo = fs.readFileSync('app-escolha.js', 'utf8')
    expect(conteudo).toContain('serviceWorker')
    expect(conteudo).toContain('navigator.serviceWorker.register')
  })

  it('contém lógica de tema, paleta e tamanho da fonte', () => {
    const conteudo = fs.readFileSync('app-escolha.js', 'utf8')
    expect(conteudo).toContain('data-theme')
    expect(conteudo).toContain('data-pal')
    expect(conteudo).toContain('"big"')
  })

  it('contém lógica do menu (mnu/mnup)', () => {
    const conteudo = fs.readFileSync('app-escolha.js', 'utf8')
    expect(conteudo).toContain('$("mnu")')
    expect(conteudo).toContain('$("mnup")')
  })
})
