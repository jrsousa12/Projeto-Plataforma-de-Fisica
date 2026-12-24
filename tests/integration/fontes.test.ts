import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Migrado de build/t_fonte.py (parte do botão FONTE e da tela Fontes).
   fontes.js é um IIFE que lê #fback ao carregar, então cada teste recarrega o módulo
   depois de montar o DOM. */

const IDS = ['landing', 'fontes', 'fbody', 'fvolta', 'fback']
const CONFIAVEIS = /todamateria|infoescola|fep\.if\.usp\.br|phet\.colorado\.edu\/pt_BR/

async function carregarFontes(): Promise<any> {
  vi.resetModules()
  await import('../../fontes.js')
  return (window as any).Fontes
}

function montar(): { $: (id: string) => HTMLElement; limpar: () => void } {
  document.body.innerHTML = IDS.map((id) => `<div id="${id}"></div>`).join('')
  const $ = (id: string) => document.getElementById(id) as HTMLElement
  return { $, limpar: () => { document.body.innerHTML = '' } }
}

describe('Integração: fontes de referência (fontes.js)', () => {
  let limpar: () => void
  let Fontes: any

  beforeEach(async () => {
    limpar = montar().limpar
    window.scrollTo = vi.fn()
    delete (window as any).QzFonte
    Fontes = await carregarFontes()
  })

  afterEach(() => {
    limpar()
  })

  it('o quadro pequeno do botão FONTE tem as 4 fontes em PT-BR, em outra aba, e o botão ⋯', () => {
    const box = document.createElement('div')
    const onAll = vi.fn()
    Fontes.quadro(box, 'eletro', onAll)

    expect(box.querySelector('.fph')!.textContent).toBe('Fontes de referência deste assunto')
    const links = Array.from(box.querySelectorAll('a.flk')) as HTMLAnchorElement[]
    expect(links.length).toBe(4)
    for (const a of links) {
      expect(a.target).toBe('_blank')
      expect(a.rel).toContain('noopener')
      expect(a.href).toMatch(CONFIAVEIS)
      expect(a.getAttribute('aria-label')).toMatch(/ \(abre em outra aba\)$/)
    }
    expect(links.map((a) => a.href)).toEqual([
      'https://www.todamateria.com.br/eletrostatica/',
      'https://www.infoescola.com/fisica/eletrostatica/',
      'https://fep.if.usp.br/~profis/gref.html',
      'https://phet.colorado.edu/pt_BR/'
    ])

    const mais = box.querySelector('button.fmais') as HTMLButtonElement
    expect(mais.textContent).toBe('⋯')
    expect(mais.getAttribute('aria-label')).toBe('Ver todas as fontes')
    expect(onAll).not.toHaveBeenCalled()
    mais.click()
    expect(onAll).toHaveBeenCalledTimes(1)
  })

  it('área desconhecida no quadro cai nas fontes padrão (eletro)', () => {
    const box = document.createElement('div')
    Fontes.quadro(box, 'nao-existe', vi.fn())
    expect(box.querySelectorAll('a.flk').length).toBe(4)
    expect((box.querySelector('a.flk') as HTMLAnchorElement).href).toContain('todamateria')
  })

  it('a tela completa tem uma seção por quiz, a área atual primeiro e todos os links em outra aba', () => {
    const body = document.createElement('div')
    Fontes.tela(body, 'termo')

    const secoes = Array.from(body.querySelectorAll('section.fsec')) as HTMLElement[]
    expect(secoes.length).toBe(7)
    expect(secoes[0].querySelector('h3')!.textContent).toBe('Termologia (assunto atual)')
    expect(secoes.map((s) => s.querySelector('h3')!.textContent)).not.toContain('Eletrostática (assunto atual)')
    expect(secoes[1].querySelector('h3')!.textContent).toBe('Eletrostática')

    const links = Array.from(body.querySelectorAll('a.flk')) as HTMLAnchorElement[]
    expect(links.length).toBeGreaterThanOrEqual(20)
    expect(links.every((a) => a.target === '_blank' && a.rel.includes('noopener'))).toBe(true)
    // Na tela completa cada link mostra descrição e fonte
    expect(links.every((a) => a.querySelector('.fd') && a.querySelector('.fs'))).toBe(true)
    expect(body.querySelector('.fnote')!.textContent).toContain('Os links abrem em outra aba')
  })

  it('cada área abre e fecha: a atual vem aberta, as outras fechadas; o botão mostra e esconde todas', () => {
    const body = document.createElement('div')
    Fontes.tela(body, 'onda')
    const ds = Array.from(body.querySelectorAll('section.fsec > details')) as HTMLDetailsElement[]
    expect(ds.length).toBe(7)
    expect(ds[0].open).toBe(true)
    expect(ds.slice(1).every((d) => !d.open)).toBe(true)
    expect(ds[0].querySelector('summary .fqt')!.textContent).toMatch(/^\d+ fontes?$/)
    const bt = body.querySelector('button.ftodas') as HTMLButtonElement
    expect(bt.textContent).toBe('Mostrar todas')
    bt.click()
    expect(ds.every((d) => d.open)).toBe(true)
    expect(bt.textContent).toBe('Esconder todas')
    expect(bt.getAttribute('aria-expanded')).toBe('true')
    bt.click()
    expect(ds.every((d) => !d.open)).toBe(true)
    expect(bt.textContent).toBe('Mostrar todas')
  })

  it('sem área atual todas começam fechadas', () => {
    const body = document.createElement('div')
    Fontes.tela(body, null)
    const ds = Array.from(body.querySelectorAll('section.fsec > details')) as HTMLDetailsElement[]
    expect(ds.every((d) => !d.open)).toBe(true)
  })

  it('a tela completa sem área atual não marca nenhuma seção como "assunto atual"', () => {
    const body = document.createElement('div')
    Fontes.tela(body, null)
    const secoes = Array.from(body.querySelectorAll('section.fsec')) as HTMLElement[]
    expect(secoes.length).toBe(7)
    expect(secoes[0].querySelector('h3')!.textContent).toBe('Eletrostática')
    expect(body.textContent).not.toContain('(assunto atual)')
  })

  it('abrirEscolha troca a escolha do quiz pela lista completa e fback volta', () => {
    const $ = (id: string) => document.getElementById(id)!
    $('fontes').classList.add('hidden')

    Fontes.abrirEscolha()

    expect($('landing').classList.contains('hidden')).toBe(true)
    expect($('fontes').classList.contains('hidden')).toBe(false)
    expect($('fbody').querySelectorAll('section.fsec').length).toBe(7)
    expect($('fvolta').classList.contains('hidden')).toBe(true)
    expect(window.scrollTo).toHaveBeenCalledWith(0, 0)

    $('fback').click()
    expect($('landing').classList.contains('hidden')).toBe(false)
    expect($('fontes').classList.contains('hidden')).toBe(true)
  })

  it('fback usa QzFonte.voltar() quando o quiz já está carregado', () => {
    const voltar = vi.fn()
    ;(window as any).QzFonte = { voltar }
    return carregarFontes().then(() => {
      document.getElementById('fback')!.click()
      expect(voltar).toHaveBeenCalledTimes(1)
    })
  })

  it('os dados das fontes: todas as URLs são https e de sites confiáveis; as 7 áreas existem', () => {
    expect(Object.keys(Fontes.dados.areas).sort()).toEqual(
      ['edin', 'eletro', 'fluidos', 'mec', 'onda', 'optica', 'termo']
    )
    for (const item of Object.values(Fontes.dados.itens) as any[]) {
      expect(item.u).toMatch(/^https:\/\//)
      expect(item.n).toBeTruthy()
    }
    for (const area of Object.values(Fontes.dados.areas) as any[]) {
      for (const id of area.p) expect(Fontes.dados.itens[id].u).toMatch(CONFIAVEIS)
      expect(area.p.length).toBe(4)
      expect(area.t.length).toBeGreaterThanOrEqual(area.p.length)
    }
  })
})
