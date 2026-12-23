import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* Migrado de build/t_valida.py (parte da validação do banco):
   confere as mensagens de erro e o resultado de #teste sem precisar abrir o navegador. */

await import('../../app-validacao.js')
const AppValidacao = (window as any).AppValidacao

const TN = { el: 'Eletromagnetismo', co: 'Corrente Elétrica' }
const FIG = { f1: { a: 'Campo', s: '<circle/>' } }

function questaoValida(extra: Record<string, any> = {}) {
  return {
    id: 'q001', t: 'el', q: 'Pergunta válida?', o: ['A', 'B', 'C'], a: 0,
    e: 'Explicação', h: 'Dica', c: 0, f: 'f1', ...extra
  }
}

function validar(Q: any[]) {
  return AppValidacao({ Q, TN, FIG }).erros as string[]
}

describe('AppValidacao (validação do banco)', () => {
  let warn: ReturnType<typeof vi.spyOn>

  beforeEach(() => {
    document.body.innerHTML = '<div class="hero"><p id="res"></p></div>'
    window.location.hash = ''
    // Silencia o aviso do módulo durante os testes e permite conferir a chamada
    warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
  })

  afterEach(() => {
    document.body.innerHTML = ''
    history.replaceState(null, '', '/')
  })

  it('banco válido não gera erros nem aviso no console', () => {
    expect(validar([questaoValida(), questaoValida({ id: 'q002', q: 'Outra?', c: 1, f: undefined })])).toEqual([])
    expect(warn).not.toHaveBeenCalled()
  })

  it('detecta cada tipo de problema com a questão e o id', () => {
    const erros = validar([
      { t: 'el', q: 'Sem id?', o: ['A', 'B'], a: 0, e: 'E', h: 'H' },           // sem id
      { id: 'r1', t: 'zz', q: 'Área inválida?', o: ['A', 'B'], a: 0, e: 'E', h: 'H' },
      { id: 'r2', t: 'el', q: 'Sem dica?', o: ['A', 'B'], a: 0, e: 'E' },
      { id: 'r3', t: 'el', q: 'Gabarito fora?', o: ['A', 'B'], a: 5, e: 'E', h: 'H' },
      { id: 'r4', t: 'el', q: 'Alternativas repetidas?', o: ['A', 'A'], a: 0, e: 'E', h: 'H' },
      { id: 'r5', t: 'el', q: 'Figura inexistente?', o: ['A', 'B'], a: 0, e: 'E', h: 'H', f: 'nada' },
      { id: 'r1', t: 'el', q: 'Id repetido?', o: ['A', 'B'], a: 0, e: 'E', h: 'H' },
      { id: 'r7', t: 'el', q: 'Área inválida?', o: ['A', 'B'], a: 0, e: 'E', h: 'H' },
      { id: 'r8', t: 'el', q: 'Sem explicação?', o: ['A', 'B'], a: 0, h: 'H' },
      { id: 'r9', t: 'el', q: 'Poucas alternativas?', o: ['A'], a: 0, e: 'E', h: 'H' }
    ])

    const contem = (msg: string) => erros.some((e) => e.includes(msg))
    for (const msg of [
      'sem id', 'área inválida', 'sem dica', 'gabarito fora do intervalo',
      'alternativas repetidas', 'figura inexistente (nada)', 'id repetido',
      'pergunta repetida', 'sem explicação', 'poucas alternativas'
    ]) {
      expect(contem(msg), `não detectou: ${msg}`).toBe(true)
    }

    // Cada erro cita a posição e o id (ou "sem id")
    expect(erros).toContain('Q1 (sem id): sem id')
    expect(erros).toContain('Q2 (r1): área inválida')
    expect(erros).toContain('Q7 (r1): id repetido')
    expect(erros).toContain('Q8 (r7): pergunta repetida')
    expect(erros).toContain('Q6 (r5): figura inexistente (nada)')
  })

  it('questão de cálculo (com g) dispensa explicação, alternativas e pergunta única', () => {
    const g = { q: 'Calcule?', e: 'Resolução', at: 3 }
    const Q = [
      { id: 'c1', t: 'co', q: 'Calcule?', g, h: 'H', c: 1 },
      { id: 'c2', t: 'co', q: 'Calcule?', g, h: 'H', c: 1 }
    ]
    expect(validar(Q)).toEqual([])
    // Mas a dica continua obrigatória
    expect(validar([{ id: 'c3', t: 'co', q: 'Calcule?', g }])).toEqual(['Q1 (c3): sem dica'])
  })

  it('com #teste mostra "Banco OK" no topo quando não há problemas', () => {
    window.location.hash = '#teste'
    validar([questaoValida(), questaoValida({ id: 'q002', q: 'Outra?' })])
    expect(document.querySelector('.hero p')!.textContent).toBe('Banco OK: 2 questões validadas.')
  })

  it('com #teste mostra a contagem de problemas e avisa no console quando há erros', () => {
    window.location.hash = '#teste'
    validar([{ id: 'r1', t: 'el', q: 'Quebrada?', o: ['A', 'B'], a: 0 }, { id: 'r1', t: 'el', q: 'Quebrada?', o: ['A', 'B'], a: 0 }])

    expect(document.querySelector('.hero p')!.textContent).toBe('Banco: 6 problema(s). Veja o console.')
    expect(warn).toHaveBeenCalledTimes(1)
    expect(warn.mock.calls[0][0]).toContain('Banco com problemas:\n')
    expect(warn.mock.calls[0][0]).toContain('Q1 (r1): sem dica')
  })

  it('fora de #teste não altera o texto do topo', () => {
    document.querySelector('.hero p')!.textContent = 'Texto original'
    validar([questaoValida()])
    expect(document.querySelector('.hero p')!.textContent).toBe('Texto original')
  })
})
