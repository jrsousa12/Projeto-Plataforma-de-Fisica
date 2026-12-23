import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de integração de app-textos.js: biblioteca de textos com busca e filtros.
   O módulo ignora c.textos e começa com textos vazios; testa o que realmente funciona. */

await import('../../app-textos.js')
const AppTextos = (window as any).AppTextos

describe('Integração: biblioteca de textos (app-textos.js)', () => {
  let $: ReturnType<typeof montarDom>['$']
  let limpar: () => void

  function montarComInputs(): { $: ReturnType<typeof montarDom>['$']; limpar: () => void } {
    document.body.innerHTML = ''
    const resultados = document.createElement('div')
    resultados.id = 'txtresultados'
    document.body.appendChild(resultados)

    const busca = document.createElement('input')
    busca.id = 'txtbusca'
    busca.value = ''
    document.body.appendChild(busca)

    const filtros = document.createElement('div')
    filtros.id = 'txtfiltros'
    document.body.appendChild(filtros)

    const $: ReturnType<typeof montarDom>['$'] = (id) => document.getElementById(id) as HTMLElement
    return { $, limpar: () => { document.body.innerHTML = '' } }
  }

  beforeEach(() => {
    const d = montarComInputs()
    $ = d.$
    limpar = d.limpar
  })

  afterEach(() => {
    limpar()
  })

  it('mostra mensagem de vazio quando não há textos', () => {
    AppTextos({ $, lista: [] })
    const lista = $('txtresultados')
    expect(lista.querySelector('.txt-vazio')).not.toBeNull()
    expect(lista.textContent).toContain('Ainda não há textos publicados')
  })

  it('não quebra quando busca está vazia', () => {
    expect(() => AppTextos({ $, lista: [] })).not.toThrow()
    expect($('txtbusca').value).toBe('')
  })

  it('cria botão de filtro "Todos os assuntos"', () => {
    AppTextos({ $, lista: [] })
    const btns = $('txtfiltros').querySelectorAll('button')
    expect(btns.length).toBeGreaterThanOrEqual(1)
    expect(Array.from(btns).some((b) => b.getAttribute('data-quiz') === 'todos')).toBe(true)
  })

  it('cria botões de filtro para cada quiz na lista', () => {
    AppTextos({
      $,
      lista: [
        { id: 'eletro', nome: 'Eletrostatica' },
        { id: 'termo', nome: 'Termologia' },
      ],
    })
    const btns = Array.from($('txtfiltros').querySelectorAll('button')) as HTMLButtonElement[]
    const eletro = btns.find((b) => b.getAttribute('data-quiz') === 'eletro')
    const termo = btns.find((b) => b.getAttribute('data-quiz') === 'termo')
    expect(eletro).not.toBeUndefined()
    expect(termo).not.toBeUndefined()
    expect(eletro!.textContent).toBe('Eletrostatica')
    expect(termo!.textContent).toBe('Termologia')
  })

  it('retorna objeto com método abrir', () => {
    const inst = AppTextos({ $, lista: [] })
    expect(typeof inst.abrir).toBe('function')
  })

  it('abrir com quiz inexistente cai para "todos" sem quebrar', () => {
    expect(() => AppTextos({ $, lista: [] }).abrir('nao-existe')).not.toThrow()
    expect($('txtresultados').querySelector('.txt-vazio')).not.toBeNull()
  })
})
