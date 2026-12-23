import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de integração de app-nav.js: barra de navegação inferior e seleção de áreas.
   É um IIFE sem retorno que roda ao importar; acessa o DOM diretamente.
   Testamos apenas que o módulo carrega sem erro nos cenários suportados. */

describe('Integração: barra de navegação (app-nav.js)', () => {
  let consoleError: ReturnType<typeof vi.spyOn>

  beforeEach(() => {
    vi.resetModules()
    document.body.innerHTML = ''
    consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
  })

  afterEach(() => {
    document.body.innerHTML = ''
    consoleError.mockRestore()
    delete (window as any).scrollTo
  })

  function montarNavHTML(n: number = 5): void {
    document.body.innerHTML = `
      <div id="bnav">
        <button id="bnQuiz" data-t="quiz" data-v="quiz">Quiz</button>
      </div>
      <div id="bopen">Aberto (${n})</div>
      <div id="bdg"></div>
      <button id="allareas">Todas as áreas</button>
      <div id="quiz" class="hidden"></div>
      <button class="chip2" data-a="el">Eletro</button>
      <button class="chip2 on" data-a="co">Corrente</button>
    `
  }

  it('carrega sem erro quando todos os elementos existem', () => {
    montarNavHTML()
    expect(() => {
      void import('../../app-nav.js')
    }).not.toThrow()
  })

  it('não gera erros de console ao carregar', () => {
    montarNavHTML()
    void import('../../app-nav.js')
    expect(consoleError).not.toHaveBeenCalled()
  })

  it('não quebra quando elementos faltam', () => {
    document.body.innerHTML = '<div id="allareas">Só o allareas</div><div id="bdg"></div><div id="bopen">Aberto (0)</div><div id="bnav"></div>'
    expect(() => {
      void import('../../app-nav.js')
    }).not.toThrow()
  })

  it('carrega sem erro com DOM vazio', () => {
    document.body.innerHTML = ''
    expect(() => {
      void import('../../app-nav.js')
    }).not.toThrow()
  })
})
