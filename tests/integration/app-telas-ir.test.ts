import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* app-telas.js: ir() para cada tela, aviso "sair do quiz?", botões voltar/início, Esc e o botão voltar
   do navegador (hashchange). Os ouvintes globais são capturados (não registrados de verdade), para um
   teste não interferir no outro. */

await import('../../app-telas.js')
const AppTelas = (window as any).AppTelas

type H = Record<string, (e?: any) => void>

function montar(protocolo = 'about:') {
  document.body.innerHTML = ''
  ;['navb', 'homebtn', 'quiz', 'exitq', 'exstay', 'exleave', 'back'].forEach((id) => {
    const el = document.createElement('button')
    el.id = id
    document.body.appendChild(el)
  })
  document.getElementById('quiz')!.classList.add('hidden')
  document.getElementById('exitq')!.classList.add('hidden')
  const loc: any = { protocol: protocolo, hash: '', pathname: '/app/', replace: vi.fn(), reload: vi.fn(), href: '' }
  Object.defineProperty(window, 'location', { value: loc, configurable: true, writable: true })
  const h: H = {}
  vi.spyOn(window, 'addEventListener').mockImplementation(((t: string, f: any) => { h['w:' + t] = f }) as any)
  vi.spyOn(document, 'addEventListener').mockImplementation(((t: string, f: any) => { h['d:' + t] = f }) as any)
  ;(window as any).scrollTo = vi.fn()
  const c: any = {
    $: (id: string) => document.getElementById(id),
    goHome: vi.fn(), openOnly: vi.fn(), abrirCartoes: vi.fn(), renderBook: vi.fn(), renderSheet: vi.fn(),
    renderHist: vi.fn(), openFontes: vi.fn(), openLab: vi.fn(), retomar: vi.fn(), pararRelogios: vi.fn(),
  }
  const AT = AppTelas(c)
  const $ = c.$
  const emQuiz = () => { AT.setHash('quiz'); $('quiz').classList.remove('hidden') }
  return { AT, c, h, loc, $, emQuiz }
}

describe('app-telas.js - ir, aviso de saída e teclas', () => {
  const abas = { mostrar: vi.fn() }
  beforeEach(() => { (window as any).Abas = abas; abas.mostrar.mockClear() })
  afterEach(() => { vi.restoreAllMocks(); delete (window as any).Abas; document.body.innerHTML = '' })

  it('ir abre cada tela pelo caminho certo', () => {
    const { AT, c } = montar()
    AT.ir('caderno'); expect(c.openOnly).toHaveBeenCalledWith('book'); expect(c.renderBook).toHaveBeenCalled()
    AT.ir('lista'); expect(c.openOnly).toHaveBeenCalledWith('sheet'); expect(c.renderSheet).toHaveBeenCalled()
    AT.ir('cartoes'); expect(c.abrirCartoes).toHaveBeenCalled()
    AT.ir('areas'); expect(c.openOnly).toHaveBeenCalledWith('hist'); expect(c.renderHist).toHaveBeenCalled()
    AT.ir('fontes'); expect(c.openFontes).toHaveBeenCalled()
    AT.ir('lab'); expect(c.openLab).toHaveBeenCalled()
    AT.ir('quiz'); expect(c.retomar).toHaveBeenCalled()
    AT.setHash('fontes'); AT.ir('inicio'); expect(c.goHome).toHaveBeenCalled() /* outra tela marcada: ir ao início abre o início */
  })

  it('ir numa aba da barra usa Abas.mostrar e marca o endereço', () => {
    const { AT, $ } = montar()
    AT.ir('perfil')
    expect(abas.mostrar).toHaveBeenCalledWith('perfil')
    expect($('homebtn').hidden).toBe(false)
    AT.ir('perfil') /* mesma tela: abre de novo, sem empilhar */
    expect(abas.mostrar).toHaveBeenCalledTimes(2)
  })

  it('ir para o início estando no início não faz nada', () => {
    const { AT, c } = montar()
    expect(AT.ir('inicio')).toBeNull()
    expect(c.goHome).not.toHaveBeenCalled()
  })

  it('com a rodada no meio, ir pergunta "sair do quiz?"; Ficar fecha; Sair vai para a tela pedida', () => {
    const { AT, c, $, emQuiz } = montar()
    emQuiz()
    AT.ir('perfil')
    expect($('exitq').classList.contains('hidden')).toBe(false)
    expect(abas.mostrar).not.toHaveBeenCalled()
    $('exstay').click()
    expect($('exitq').classList.contains('hidden')).toBe(true)
    AT.ir('perfil')
    $('exleave').click()
    expect(c.pararRelogios).toHaveBeenCalled()
    expect(abas.mostrar).toHaveBeenCalledWith('perfil')
  })

  it('botão início: no quiz pergunta; fora dele vai para o início', () => {
    const { c, $, emQuiz } = montar()
    $('homebtn').click()
    expect(c.goHome).toHaveBeenCalledTimes(1)
    emQuiz()
    $('homebtn').click()
    expect($('exitq').classList.contains('hidden')).toBe(false)
    $('exleave').click() /* sem tela pedida: volta ao início */
    expect(c.goHome).toHaveBeenCalledTimes(2)
  })

  it('botão voltar: no quiz pergunta; no início recarrega; noutra tela vai para o início', () => {
    const { AT, c, $, loc, emQuiz } = montar()
    $('back').click()
    expect(loc.reload).toHaveBeenCalled() /* endereço sem http: recarrega */
    AT.setHash('fontes')
    $('back').click()
    expect(c.goHome).toHaveBeenCalled()
    emQuiz()
    $('back').click()
    expect($('exitq').classList.contains('hidden')).toBe(false)
  })

  it('no endereço http, voltar no início vai para a página e noutra tela usa o histórico', () => {
    const { AT, $, loc } = montar('http:')
    const back = vi.spyOn(history, 'back').mockImplementation(() => {})
    $('back').click()
    expect(loc.href).toBe('/app/')
    AT.setHash('fontes')
    expect(loc.hash).toBe('fontes')
    $('back').click()
    expect(back).toHaveBeenCalled()
  })

  it('Esc fecha o aviso; sem aviso, Esc volta; no início não faz nada; outra tecla é ignorada', () => {
    const { AT, c, h, $, emQuiz } = montar()
    h['d:keydown']({ key: 'Enter' })
    h['d:keydown']({ key: 'Escape' })
    expect(c.goHome).not.toHaveBeenCalled()
    AT.setHash('fontes')
    h['d:keydown']({ key: 'Escape' })
    expect(c.goHome).toHaveBeenCalled()
    emQuiz()
    AT.ir('perfil')
    h['d:keydown']({ key: 'Escape' })
    expect($('exitq').classList.contains('hidden')).toBe(true)
  })

  it('voltar do navegador (hashchange) abre a tela do endereço e ignora o que não é tela', () => {
    const { h, c, loc } = montar('http:')
    loc.hash = '#caderno'; h['w:hashchange']()
    expect(c.renderBook).toHaveBeenCalled()
    loc.hash = '#xyz'; h['w:hashchange']()
    loc.hash = '#caderno'; h['w:hashchange']() /* já está nela */
    expect(c.renderBook).toHaveBeenCalledTimes(1)
    loc.hash = ''; h['w:hashchange']() /* volta ao início (desempilha) */
    expect(c.goHome).toHaveBeenCalled()
  })

  it('hashchange no meio da rodada segura o quiz e pergunta', () => {
    const { h, $, loc, emQuiz } = montar('http:')
    const fwd = vi.spyOn(history, 'forward').mockImplementation(() => {})
    emQuiz()
    h['w:hashchange']() /* o próprio setHash marcou para pular uma vez */
    loc.hash = '#caderno'; h['w:hashchange']()
    expect(fwd).toHaveBeenCalled()
    expect($('exitq').classList.contains('hidden')).toBe(false)
  })

  it('se history.forward falhar, volta o endereço para #quiz', () => {
    const { h, loc, emQuiz } = montar('http:')
    vi.spyOn(history, 'forward').mockImplementation(() => { throw new Error('x') })
    emQuiz()
    h['w:hashchange']()
    loc.hash = '#caderno'; h['w:hashchange']()
    expect(loc.hash).toBe('quiz')
  })
})
