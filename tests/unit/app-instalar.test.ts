import { describe, it, expect, beforeEach, vi } from 'vitest'

/* app-instalar.js: seção "Instalar o app" do Perfil (botão do navegador, já instalado, dica do iPhone, tela cheia). */

let mostrarPerfil: () => void = () => {}
document.body.innerHTML = '<div id="pinst"></div>'
;(window as any).Abas = {
  aoMostrar: (aba: string, f: () => void) => {
    if (aba === 'perfil') mostrarPerfil = f
  },
}
function midia(standalone: boolean) {
  window.matchMedia = vi.fn((q: string) => ({ matches: standalone && q.includes('standalone') })) as any
}
midia(false)
;(document.documentElement as any).requestFullscreen = vi.fn(() => Promise.resolve())
await import('../../app-instalar.js')
const $ = (i: string) => document.getElementById(i) as HTMLElement
const I = (window as any).Instalar

describe('app-instalar.js', () => {
  beforeEach(() => {
    midia(false)
    localStorage.removeItem('eletriz:telacheia')
  })

  it('sem pedido do navegador mostra a dica do menu e a opção de tela cheia', () => {
    mostrarPerfil()
    expect($('pinst').textContent).toContain('Instalar app')
    expect($('instbtn')).toBeNull()
    expect($('instcheia')).not.toBeNull()
  })

  it('com o pedido do navegador mostra o botão; tocar abre a pergunta e avisa quando instalou', async () => {
    const ev: any = new Event('beforeinstallprompt')
    ev.prompt = vi.fn()
    ev.userChoice = Promise.resolve({ outcome: 'accepted' })
    window.dispatchEvent(ev)
    expect($('instbtn').textContent).toContain('Instalar na tela inicial')
    $('instbtn').click()
    expect(ev.prompt).toHaveBeenCalled()
    await ev.userChoice
    await Promise.resolve()
    expect($('instbtn')).toBeNull()
    expect($('instmsg').textContent).toContain('App instalado')
  })

  it('aberto como app instalado só avisa, sem botão nem tela cheia', () => {
    midia(true)
    I.montar()
    expect($('pinst').textContent).toContain('já está instalado')
    expect($('instbtn')).toBeNull()
    expect($('instcheia')).toBeNull()
  })

  it('a chave de tela cheia fica guardada no aparelho', () => {
    I.montar()
    const c = $('instcheia') as HTMLInputElement
    c.checked = true
    c.dispatchEvent(new Event('change'))
    expect(localStorage.getItem('eletriz:telacheia')).toBe('1')
    I.montar()
    expect(($('instcheia') as HTMLInputElement).checked).toBe(true)
  })
})
