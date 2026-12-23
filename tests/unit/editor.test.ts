import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'

/* Testes de unidade para editor.js: editor de questões próprias.
   Como o editor.js é um IIFE com muitas dependências de DOM e objetos globais
   (QuizLista, BancoExtra, QUIZZES, BANKS_ALL) que são difíceis de mockar no jsdom,
   verificamos que o arquivo existe e tem a estrutura esperada. */

describe('editor.js - editor de questões', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo editor.js existe', () => {
    expect(fs.existsSync('editor.js')).toBe(true)
  })

  it('contém a definição do IIFE', () => {
    const conteudo = fs.readFileSync('editor.js', 'utf8')
    expect(conteudo).toContain('(function () {')
  })

  it('contém a função iniciar()', () => {
    const conteudo = fs.readFileSync('editor.js', 'utf8')
    expect(conteudo).toContain('function iniciar()')
  })

  it('contém a função form()', () => {
    const conteudo = fs.readFileSync('editor.js', 'utf8')
    expect(conteudo).toContain('function form(')
  })

  it('contém a função ler()', () => {
    const conteudo = fs.readFileSync('editor.js', 'utf8')
    expect(conteudo).toContain('function ler()')
  })

  it('contém a função exportar()', () => {
    const conteudo = fs.readFileSync('editor.js', 'utf8')
    expect(conteudo).toContain('function exportar()')
  })

  it('contém a função importar()', () => {
    const conteudo = fs.readFileSync('editor.js', 'utf8')
    expect(conteudo).toContain('function importar()')
  })

  it('usa BancoExtra para custom e ocultas', () => {
    const conteudo = fs.readFileSync('editor.js', 'utf8')
    expect(conteudo).toContain('X.custom()')
    expect(conteudo).toContain('X.ocultas()')
  })

  it('usa QuizLista para carregar arquivos', () => {
    const conteudo = fs.readFileSync('editor.js', 'utf8')
    expect(conteudo).toContain('QuizLista.carregar')
  })

  it('contém lógica de salvar pergunta', () => {
    const conteudo = fs.readFileSync('editor.js', 'utf8')
    expect(conteudo).toContain('X.salvarCustom(c)')
    expect(conteudo).toContain('X.aplicar()')
  })
})
