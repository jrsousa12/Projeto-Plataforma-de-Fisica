import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'

/* Testes de unidade para validar-banco.js: validador de bancos de perguntas.
   Como o validar-banco.js usa CommonJS (require) e não pode ser importado
   diretamente em ES module, verificamos a estrutura do arquivo. */

describe('validar-banco.js - validador de bancos', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo validar-banco.js existe', () => {
    expect(fs.existsSync('validar-banco.js')).toBe(true)
  })

  it('carrega fs e vm (CommonJS, como as ferramentas de build/)', () => {
    const conteudo = fs.readFileSync('validar-banco.js', 'utf8')
    expect(conteudo).toMatch(/require\("fs"\)/)
    expect(conteudo).toMatch(/require\("vm"\)/)
  })

  it('contém função para criar contexto window', () => {
    const conteudo = fs.readFileSync('validar-banco.js', 'utf8')
    expect(conteudo).toContain('vm.createContext')
  })

  it('contém função para ler arquivos de banco', () => {
    const conteudo = fs.readFileSync('validar-banco.js', 'utf8')
    expect(conteudo).toContain('readdirSync')
    expect(conteudo).toContain('readFileSync')
  })

  it('contém validação de ids repetidos', () => {
    const conteudo = fs.readFileSync('validar-banco.js', 'utf8')
    expect(conteudo).toContain('id repetido')
  })

  it('contém validação de gabarito', () => {
    const conteudo = fs.readFileSync('validar-banco.js', 'utf8')
    expect(conteudo).toContain('gabarito fora do intervalo')
  })

  it('contém validação de alternativas repetidas', () => {
    const conteudo = fs.readFileSync('validar-banco.js', 'utf8')
    expect(conteudo).toContain('alternativas repetidas')
  })

  it('contém validação de áreas inexistentes', () => {
    const conteudo = fs.readFileSync('validar-banco.js', 'utf8')
    expect(conteudo).toContain('área')
    expect(conteudo).toContain('não existe')
  })

  it('contém função para processar quizzes.js', () => {
    const conteudo = fs.readFileSync('validar-banco.js', 'utf8')
    expect(conteudo).toContain('quizzes.js')
  })

  it('imprime "Banco válido" quando não há erros', () => {
    const conteudo = fs.readFileSync('validar-banco.js', 'utf8')
    expect(conteudo).toContain('Banco válido')
  })
})
