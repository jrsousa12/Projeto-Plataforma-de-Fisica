import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'

/* Testes de unidade para sw.js: service worker.
   Como o sw.js depende de APIs de service worker (self, caches, importScripts,
   addEventListener) que não existem no jsdom, não é possível importá-lo diretamente.
   Em vez disso, verificamos que o arquivo existe e tem a estrutura esperada. */

describe('sw.js - service worker', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo sw.js existe', () => {
    expect(fs.existsSync('sw.js')).toBe(true)
  })

  it('contém a constante CACHE', () => {
    const conteudo = fs.readFileSync('sw.js', 'utf8')
    expect(conteudo).toContain('var CACHE =')
  })

  it('contém o array BASE com arquivos principais', () => {
    const conteudo = fs.readFileSync('sw.js', 'utf8')
    expect(conteudo).toContain('var BASE =')
    expect(conteudo).toContain('index.html')
    expect(conteudo).toContain('style.css')
    expect(conteudo).toContain('script.js')
  })

  it('contém listener de install', () => {
    const conteudo = fs.readFileSync('sw.js', 'utf8')
    expect(conteudo).toContain('addEventListener("install"')
  })

  it('contém listener de activate', () => {
    const conteudo = fs.readFileSync('sw.js', 'utf8')
    expect(conteudo).toContain('addEventListener("activate"')
  })

  it('contém listener de fetch', () => {
    const conteudo = fs.readFileSync('sw.js', 'utf8')
    expect(conteudo).toContain('addEventListener("fetch"')
  })

  it('importScripts carrega quizzes.js', () => {
    const conteudo = fs.readFileSync('sw.js', 'utf8')
    expect(conteudo).toContain('importScripts("quizzes.js")')
  })

  it('todosArquivos é chamado para montar ARQUIVOS', () => {
    const conteudo = fs.readFileSync('sw.js', 'utf8')
    expect(conteudo).toContain('todosArquivos()')
  })
})
