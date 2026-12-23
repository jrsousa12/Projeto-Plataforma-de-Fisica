import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'

/* Testes de unidade para nuvem.js: Firebase REST Auth + Firestore.
   Verifica a estrutura do arquivo e funções puras. */

describe('nuvem.js - Firebase REST', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo nuvem.js existe', () => {
    expect(fs.existsSync('nuvem.js')).toBe(true)
  })

  it('contém IIFE que define window.Nuvem', () => {
    const conteudo = fs.readFileSync('nuvem.js', 'utf8')
    expect(conteudo).toContain('(function () {')
    expect(conteudo).toContain('window.Nuvem = {')
  })

  it('contém função ativo()', () => {
    const conteudo = fs.readFileSync('nuvem.js', 'utf8')
    expect(conteudo).toContain('ativo: ativo')
    expect(conteudo).toContain('function ativo()')
  })

  it('contém função norm() para normalizar códigos', () => {
    const conteudo = fs.readFileSync('nuvem.js', 'utf8')
    expect(conteudo).toContain('_norm: norm')
    expect(conteudo).toContain('function norm(c)')
  })

  it('contém função email() para gerar endereço', () => {
    const conteudo = fs.readFileSync('nuvem.js', 'utf8')
    expect(conteudo).toContain('function email(c)')
    expect(conteudo).toContain('@alunos.quizfisica.app')
  })

  it('contém função sessao() para ler localStorage', () => {
    const conteudo = fs.readFileSync('nuvem.js', 'utf8')
    expect(conteudo).toContain('function sessao()')
    expect(conteudo).toContain('ler(KS, null)')
  })

  it('contém funções de sincronização', () => {
    const conteudo = fs.readFileSync('nuvem.js', 'utf8')
    expect(conteudo).toContain('sincronizar')
    expect(conteudo).toContain('baixar')
    expect(conteudo).toContain('enviar')
  })

  it('usa QuizLista.prefixos() para obter prefixos', () => {
    const conteudo = fs.readFileSync('nuvem.js', 'utf8')
    expect(conteudo).toContain('QuizLista.prefixos()')
  })

  it('contém função entrar() para autenticação', () => {
    const conteudo = fs.readFileSync('nuvem.js', 'utf8')
    expect(conteudo).toContain('entrar: function (cod)')
  })

  it('contém função sair() para limpar sessão', () => {
    const conteudo = fs.readFileSync('nuvem.js', 'utf8')
    expect(conteudo).toContain('sair: function ()')
  })
})
