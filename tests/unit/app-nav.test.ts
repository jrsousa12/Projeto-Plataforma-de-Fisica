import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de unidade de app-nav.js.
   O módulo é um IIFE que executa ao ser importado; os elementos DOM
   (#bnav button, bopen, bdg, allareas) precisam existir ANTES do import. */

describe('app-nav - barra de navegação inferior', () => {
  beforeEach(() => {
    vi.resetModules()
    document.body.innerHTML = ''
    // Cria elementos DOM que o IIFE acessa imediatamente
    const bnav = document.createElement('div')
    bnav.id = 'bnav'
    bnav.innerHTML = '<button data-t="quiz" data-v="quiz">Quiz</button><button data-t="lab" data-v="lab">Lab</button>'
    document.body.appendChild(bnav)

    const bopen = document.createElement('div')
    bopen.id = 'bopen'
    bopen.textContent = '(3)'
    document.body.appendChild(bopen)

    const bdg = document.createElement('div')
    bdg.id = 'bdg'
    document.body.appendChild(bdg)

    const allareas = document.createElement('button')
    allareas.id = 'allareas'
    document.body.appendChild(allareas)

    // Mock window.scrollTo
    window.scrollTo = vi.fn()
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('app-nav.js importa sem erros', async () => {
    await import('../../app-nav.js')
    expect(true).toBe(true)
  })
})
