import { describe, it, expect, beforeEach, vi } from 'vitest'

/* Aba Perfil (app-perfil-aba.js): conta na nuvem (entrar, sincronizar, sair) e mensagem sem nuvem.
   Substitui os testes da conta que ficavam em app-perfil.js e app-relatorio.js antes do visual novo. */

let mostrarPerfil: () => void = () => {}
document.body.innerHTML =
  '<b id="pnome"></b><small id="presumo"></small><div id="pconta"></div><input id="nick">'
;(window as any).Abas = {
  aoMostrar: (aba: string, f: () => void) => {
    if (aba === 'perfil') mostrarPerfil = f
  },
}
await import('../../app-perfil-aba.js')

function nuvem(extra: Record<string, unknown>) {
  ;(window as any).Nuvem = {
    ativo: vi.fn(() => true),
    logado: vi.fn(() => false),
    ultima: vi.fn(() => 0),
    codigo: vi.fn(() => 'K7M2-QX9P'),
    entrar: vi.fn(() => Promise.resolve()),
    sincronizar: vi.fn(() => Promise.resolve(true)),
    sair: vi.fn(),
    ...extra,
  }
  return (window as any).Nuvem
}
const $ = (i: string) => document.getElementById(i) as HTMLElement

describe('app-perfil-aba.js - conta na nuvem', () => {
  beforeEach(() => {
    $('pconta').innerHTML = ''
  })

  it('sem nuvem ativa mostra que o histórico fica no aparelho', () => {
    nuvem({ ativo: vi.fn(() => false) })
    mostrarPerfil()
    expect($('pconta').textContent).toContain('Seu histórico fica guardado neste aparelho')
    expect(document.getElementById('nent')).toBeNull()
  })

  it('sem login mostra o campo do código e Entrar chama Nuvem.entrar', () => {
    const N = nuvem({})
    mostrarPerfil()
    expect($('pconta').textContent).toContain('Entre com o código')
    ;($('ncod') as HTMLInputElement).value = 'ABC123'
    $('nent').click()
    expect(N.entrar).toHaveBeenCalledWith('ABC123')
  })

  it('com login: Sincronizar chama Nuvem.sincronizar e Sair chama Nuvem.sair', () => {
    const N = nuvem({ logado: vi.fn(() => true) })
    mostrarPerfil()
    expect($('pconta').textContent).toContain('K7M2-QX9P')
    $('nsinc').click()
    expect(N.sincronizar).toHaveBeenCalled()
    $('nsair').click()
    expect(N.sair).toHaveBeenCalled()
  })
})
