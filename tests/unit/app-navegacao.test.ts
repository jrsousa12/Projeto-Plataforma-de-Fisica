import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de unidade de app-navegacao.js: abas do topo (Quiz, Laboratório, Textos).
   O módulo define window.AppAbas = { ligar, marcar, tocar } e não esconde telas. */

function montar() {
  document.body.innerHTML = `
    <button id="tab-quiz"></button><button id="tab-lab"></button><button id="tab-textos"></button>
    <section id="landing"><button data-q="eletro"></button></section>
    <section id="home"></section>
    <section id="textos" class="hidden"></section>
    <section id="lab" class="hidden"></section>
    <button id="homebtn"></button><button id="labopen"></button><button id="textopen"></button>`
}
const acesa = () =>
  ['quiz', 'lab', 'textos'].filter((t) => document.getElementById('tab-' + t)!.getAttribute('aria-pressed') === 'true')

describe('app-navegacao.js - abas do topo', () => {
  beforeEach(() => {
    vi.resetModules()
    montar()
    delete (window as any).AppAbas
    delete (window as any).__abaInicial
    window.scrollTo = vi.fn() as any
  })
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('expõe window.AppAbas e acende a aba Quiz no começo', async () => {
    await import('../../app-navegacao.js')
    expect(typeof (window as any).AppAbas.ligar).toBe('function')
    expect(acesa()).toEqual(['quiz'])
  })

  it('na tela inicial, Laboratório guarda a aba pedida e abre o primeiro quiz', async () => {
    await import('../../app-navegacao.js')
    const card = vi.fn()
    document.querySelector('#landing [data-q]')!.addEventListener('click', card)
    document.getElementById('tab-lab')!.click()
    expect((window as any).__abaInicial).toBe('lab')
    expect(card).toHaveBeenCalledTimes(1)
  })

  it('na tela inicial, a aba Quiz não faz nada', async () => {
    await import('../../app-navegacao.js')
    const card = vi.fn()
    document.querySelector('#landing [data-q]')!.addEventListener('click', card)
    document.getElementById('tab-quiz')!.click()
    expect(card).not.toHaveBeenCalled()
  })

  it('depois de ligar(), cada aba toca o botão equivalente do quiz', async () => {
    await import('../../app-navegacao.js')
    ;(window as any).AppAbas.ligar()
    const cliques: string[] = []
    ;['homebtn', 'labopen', 'textopen'].forEach((i) =>
      document.getElementById(i)!.addEventListener('click', () => cliques.push(i)),
    )
    document.getElementById('tab-lab')!.click()
    document.getElementById('tab-textos')!.click()
    document.getElementById('tab-quiz')!.click()
    expect(cliques).toEqual(['labopen', 'textopen', 'homebtn'])
  })

  it('marcar() acende a aba da tela aberta', async () => {
    await import('../../app-navegacao.js')
    const A = (window as any).AppAbas
    document.getElementById('lab')!.classList.remove('hidden')
    A.marcar()
    expect(acesa()).toEqual(['lab'])
    document.getElementById('lab')!.classList.add('hidden')
    document.getElementById('textos')!.classList.remove('hidden')
    A.marcar()
    expect(acesa()).toEqual(['textos'])
    document.getElementById('textos')!.classList.add('hidden')
    A.marcar()
    expect(acesa()).toEqual(['quiz'])
  })
})
