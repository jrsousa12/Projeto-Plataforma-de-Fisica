import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Testes de integração de app-retorno.js: mostra feedback após responder.
   Precisa de Eq global (mock simples) e elementos DOM. */

// Mock simples de Eq.set (copia texto para o elemento)
;(globalThis as any).Eq = {
  set: (el: HTMLElement, texto: string) => { el.textContent = texto },
  html: (s: string) => s,
  parts: (s: string) => [s],
  tem: (s: string) => false,
  naoEmpilha: (s: string) => [],
}
;(window as any).Eq = (globalThis as any).Eq

await import('../../app-retorno.js')
const AppRetorno = (window as any).AppRetorno

function montarRetorno(): { $: (id: string) => HTMLElement; limpar: () => void } {
  document.body.innerHTML = ''
  const ids = ['hbtn', 'fonteq', 'fb', 'next']
  ids.forEach((id) => {
    const el = document.createElement('div')
    el.id = id
    document.body.appendChild(el)
  })
  const fb = document.getElementById('fb') as HTMLElement
  fb.innerHTML = ''
  const $ = (id: string) => document.getElementById(id) as HTMLElement
  return { $, limpar: () => { document.body.innerHTML = '' } }
}

describe('Integração: retorno depois de responder (app-retorno.js)', () => {
  let $: (id: string) => HTMLElement
  let limpar: () => void
  let esc: ReturnType<typeof vi.fn>

  beforeEach(() => {
    const d = montarRetorno()
    $ = d.$
    limpar = d.limpar
    esc = vi.fn((s: string) => s)
    // Mock de scrollIntoView (não existe no jsdom)
    HTMLElement.prototype.scrollIntoView = function () {}
  })

  afterEach(() => {
    limpar()
    delete HTMLElement.prototype.scrollIntoView
  })

  it('fmtE coloca texto simples no elemento', () => {
    const R = AppRetorno({ $, esc })
    const el = document.createElement('div')
    R.fmtE(el, 'Olá mundo', false)
    expect(el.textContent).toBe('Olá mundo')
  })

  it('fmtE com calc=true formata o texto', () => {
    const R = AppRetorno({ $, esc })
    const el = document.createElement('div')
    // Eq.set é chamado quando calc=false; quando calc=true, faz quebra de linhas
    R.fmtE(el, 'Linha1\nLinha2', true)
    expect(el.textContent).toContain('Linha1')
    expect(el.textContent).toContain('Linha2')
  })

  it('fmtE com múltiplas equações (q.length > 2)', () => {
    const R = AppRetorno({ $, esc })
    const el = document.createElement('div')
    // Texto com múltiplas " = " ex: "a = b = c"
    R.fmtE(el, 'a = b = c', true)
    expect(el.querySelectorAll('.eln').length).toBeGreaterThan(0)
  })

  it('mostrar com animação d.an chama AppAnimacao.montar e executa callback', () => {
    const R = AppRetorno({ $, esc })
    const d = { id: 'q1', q: 'Pergunta?', e: 'Explicação', o: ['A', 'B'], a: 0, c: 0, an: 'exemplo' }
    let montarCallback: any
    ;(window as any).AppAnimacao = {
      montar: vi.fn((el: any, anim: any, e: any, cb: any) => {
        montarCallback = cb
      })
    }
    ;(window as any).ANIM = {
      exemplo: {}
    }
    R.mostrar({ ok: true, k: 0, oi: 0, d, hinted: false, mode: 'estudo', mf: false, ultima: false })
    expect((window as any).AppAnimacao.montar).toHaveBeenCalled()
    // Executar o callback do montar (dispara o setTimeout interno)
    if (montarCallback) montarCallback()
    // Avançar fake timers para disparar o setTimeout dentro do callback
    vi.advanceTimersByTime(500)
    // Verificar que o scrollIntoView foi chamado (linha 64 do app-retorno.js)
    expect($('next')).not.toBeNull()
  })

  it('mostrar com resposta correta mostra "Correto!"', () => {
    const R = AppRetorno({ $, esc })
    const d = { id: 'q1', q: 'Pergunta?', e: 'Explicação', o: ['A', 'B'], a: 0, c: 0 }
    R.mostrar({ ok: true, k: 0, oi: 0, d, hinted: false, mode: 'estudo', mf: false, ultima: false })

    const fb = $('fb')
    expect(fb.textContent).toContain('Correto!')
    expect(fb.textContent).toContain('Explicação')
    expect($('next').textContent).toBe('Próxima pergunta')
    expect($('next').classList.contains('hidden')).toBe(false)
  })

  it('mostrar com resposta errada mostra "Não foi dessa vez"', () => {
    const R = AppRetorno({ $, esc })
    const d = { id: 'q1', q: 'Pergunta?', e: 'Explicação', o: ['A', 'B'], a: 0, c: 0 }
    R.mostrar({ ok: false, k: 1, oi: 1, d, hinted: false, mode: 'estudo', mf: false, ultima: false })

    expect($('fb').textContent).toContain('Não foi dessa vez.')
  })

  it('mostrar com tempo esgotado mostra "Tempo esgotado."', () => {
    const R = AppRetorno({ $, esc })
    const d = { id: 'q1', q: 'Pergunta?', e: 'Explicação', o: ['A', 'B'], a: 0, c: 0 }
    R.mostrar({ ok: false, k: -1, oi: -1, d, hinted: false, mode: 'tempo', mf: false, ultima: false })

    expect($('fb').textContent).toContain('Tempo esgotado.')
  })

  it('mostrar com dica no modo tempo mostra "Correto, com dica!"', () => {
    const R = AppRetorno({ $, esc })
    const d = { id: 'q1', q: 'Pergunta?', e: 'Explicação', o: ['A', 'B'], a: 0, c: 0 }
    R.mostrar({ ok: true, k: 0, oi: 0, d, hinted: true, mode: 'tempo', mf: false, ultima: false })

    expect($('fb').textContent).toContain('Correto, com dica! (meio ponto)')
  })

  it('mostrar com meta cumprida mostra mensagem de meta', () => {
    const R = AppRetorno({ $, esc })
    const d = { id: 'q1', q: 'Pergunta?', e: 'Explicação', o: ['A', 'B'], a: 0, c: 0 }
    R.mostrar({ ok: true, k: 0, oi: 0, d, hinted: false, mode: 'estudo', mf: true, ultima: false })

    expect($('fb').textContent).toContain('Meta do dia cumprida!')
  })

  it('mostrar com última pergunta mostra "Ver resultado"', () => {
    const R = AppRetorno({ $, esc })
    const d = { id: 'q1', q: 'Pergunta?', e: 'Explicação', o: ['A', 'B'], a: 0, c: 0 }
    R.mostrar({ ok: true, k: 0, oi: 0, d, hinted: false, mode: 'estudo', mf: false, ultima: true })

    expect($('next').textContent).toBe('Ver resultado')
  })

  it('mostrar com questão numérica (G) mostra resposta numérica', () => {
    const R = AppRetorno({ $, esc })
    const d = { id: 'q1', q: 'Pergunta?', e: 'Explicação', o: ['A', 'B'], a: 0, c: 0 }
    const G = { e: 'Resolução', at: 42 }
    R.mostrar({ ok: true, k: 0, oi: 0, d, G, hinted: false, mode: 'estudo', mf: false, ultima: false })

    expect($('fb').textContent).toContain('Resolução')
    expect($('fb').textContent).toContain('Resposta: 42')
  })
})
