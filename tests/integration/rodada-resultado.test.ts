import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { montarDom, fmt, num, esc, carregarEq } from '../utils/dom'

/* Integração: fluxo de uma rodada — perfil registra as respostas, resultado monta a tela,
   salva o ranking no armazenamento e a tela de ranking lê de volta. */

await carregarEq()
await import('../../perfil.js')
await import('../../app-armazenamento.js')
await import('../../app-resultado.js')

const AppArmazenamento = (window as any).AppArmazenamento
const AppResultado = (window as any).AppResultado
const Perfil = (window as any).Perfil

const IDS_RESULTADO = [
  'rfill', 'rpct', 'rbadge', 'rtitle', 's4', 'rdots', 'rins', 'final',
  'rank2', 'areas', 's1', 's2', 's3', 'msg', 'rev', 'redo', 'rank',
  'end', 'again', 'rn2', 'rn3', 'rselo', 'rtodas'
]

const banco = [
  { id: 'q001', t: 'el', q: 'Qual a unidade do campo elétrico?', o: ['N/C', 'V', 'A', 'Ω'], a: 0, e: 'O campo é 2 / 4 N/C.' },
  { id: 'q002', t: 'el', q: 'O que mede o amperímetro?', o: ['Corrente', 'Tensão', 'Resistência', 'Potência'], a: 0, e: 'O amperímetro mede corrente.' },
  { id: 'q003', t: 'co', q: 'Qual a unidade da resistência?', o: ['Ω', 'A', 'V', 'W'], a: 0, e: 'A resistência é medida em ohms.' },
  { id: 'q004', t: 'co', q: 'Qual a unidade da potência?', o: ['W', 'J', 'N', 'C'], a: 0, e: 'A potência é 3 / 4 W.' }
]

const QZ = {
  areas: { el: 'Eletromagnetismo', co: 'Corrente Elétrica' },
  msgs: ['Perfeito!', 'Muito bem!', 'No caminho certo!', 'Hora de revisar!']
}

function responder(qi: number, ok: boolean) {
  const d = banco[qi]
  if (!d.g) Perfil.registrar(d.id, ok)
  return {
    qi,
    pick: ok ? d.a : (d.a + 1) % d.o.length,
    ok,
    hint: false,
    g: null,
    v: '',
    nr: 0
  }
}

describe('Integração: rodada -> perfil, resultado e ranking', () => {
  let $: ReturnType<typeof montarDom>['$']
  let limpar: () => void
  let ST: any
  let RS: any

  beforeEach(() => {
    const dom = montarDom(IDS_RESULTADO)
    $ = dom.$
    limpar = dom.limpar
    ST = AppArmazenamento('eletro:', {})
    RS = AppResultado({ $, Q: banco, QZ, esc, num, fmt, ST })
  })

  afterEach(() => {
    limpar()
  })

  it('monta o resultado, registra no perfil e salva o ranking no armazenamento', () => {
    const res = [
      responder(0, true),
      responder(1, false),
      responder(2, true),
      responder(3, false)
    ]

    const R = RS.mostrar({
      res, n: 4, score: 2, secs: 95, right: 2, hints: 0, ranking: true, nick: 'Ana'
    })

    // Nota, título e placar
    expect($('rpct').textContent).toBe('50% de acerto')
    expect($('rtitle').textContent).toBe('No caminho certo')
    expect($('final').textContent).toBe('2 / 4')
    expect($('s1').textContent).toBe('2 de 4')
    expect($('s2').textContent).toBe('0')
    expect($('s3').textContent).toBe('01:35')
    expect($('msg').textContent).toBe('No caminho certo!')
    expect($('final').classList.contains('party')).toBe(false)

    // Acertos por área e bolinhas
    expect(R.ag).toEqual({ el: [1, 2], co: [1, 2] })
    expect($('rdots').querySelectorAll('.rd.ok').length).toBe(2)
    expect($('rdots').querySelectorAll('.rd.bad').length).toBe(2)

    // Revisão das erradas: enunciado, marcada, correta e explicação via Eq
    expect(R.wrong.length).toBe(2)
    expect(R.wrong.map((r: any) => r.qi)).toEqual([1, 3])
    const cards = $('rev').querySelectorAll('.rv')
    expect(cards.length).toBe(2)
    const card1 = cards[0] as HTMLElement
    const card2 = cards[1] as HTMLElement
    expect(card1.querySelector('h3')!.textContent).toBe(banco[1].q)
    expect(card1.querySelector('.a')!.textContent).toBe(banco[1].o[1])
    expect(card1.querySelector('.b')!.textContent).toBe(banco[1].o[0])
    expect(card1.querySelector('.x')!.textContent).toBe(banco[1].e)
    // A explicação da q004 tem fração "3 / 4": Eq.set empilha a fração no DOM real
    expect(card2.querySelector('.x')!.innerHTML).toContain('class="fr"')
    expect($('redo').classList.contains('hidden')).toBe(false)

    // Ranking salvo no localStorage com prefixo e exibido na tela
    const salvo = JSON.parse(localStorage.getItem('eletro:rank')!)
    expect(salvo).toEqual([{ n: 'Ana', s: 2, t: 95 }])
    expect($('rank2').textContent).toContain('Ana')
    expect($('rank2').textContent).toContain('2 pontos')
    expect($('rank2').textContent).toContain('01:35')

    // Perfil aprendeu com a rodada: quem errou tem peso maior que quem acertou
    const perfil = Perfil.ler()
    expect(perfil.q001.slice(0, 2)).toEqual([1, 1])
    expect(perfil.q002.slice(0, 2)).toEqual([1, 0])
    expect(perfil.q003.slice(0, 2)).toEqual([1, 1])
    expect(perfil.q004.slice(0, 2)).toEqual([1, 0])
    expect(Perfil.peso('q002')).toBeGreaterThan(Perfil.peso('q001'))
  })

  it('anima as barras de desempenho por área com o requestAnimationFrame', () => {
    const res = [responder(0, true), responder(1, false), responder(2, true)]
    RS.mostrar({ res, n: 3, score: 2, secs: 40, right: 2, hints: 0, ranking: false, nick: '' })

    expect($('areas').textContent).toContain('Eletromagnetismo')
    expect($('areas').textContent).toContain('50%')
    expect($('areas').textContent).toContain('Corrente Elétrica')
    expect($('areas').textContent).toContain('100%')

    // rAF é agendado duas vezes (16ms cada) antes de aplicar a largura
    vi.advanceTimersByTime(50)
    const barras = Array.from($('areas').querySelectorAll('i[data-w]')) as HTMLElement[]
    expect(barras.length).toBe(2)
    expect(barras.map((b) => b.style.width)).toEqual(['50%', '100%'])
  })

  it('rodada perfeita no modo estudo não salva ranking e esconde a revisão', () => {
    const res = [responder(0, true), responder(2, true)]
    const R = RS.mostrar({
      res, n: 2, score: 2, secs: 60, right: 2, hints: 1, ranking: false, nick: ''
    })

    expect($('rpct').textContent).toBe('100% de acerto')
    expect($('rtitle').textContent).toBe('Perfeito!')
    expect($('final').textContent).toBe('2 / 2')
    expect($('s2').textContent).toBe('1')
    expect($('final').classList.contains('party')).toBe(true)
    expect(R.wrong.length).toBe(0)
    expect($('rev').innerHTML).toBe('')
    expect($('redo').classList.contains('hidden')).toBe(true)

    // Modo estudo (ranking=false) não grava ranking e mostra lista vazia
    expect(localStorage.getItem('eletro:rank')).toBeNull()
    expect($('rank2').textContent).toContain('Nenhuma pontuação ainda')
  })

  it('ordena o ranking por pontos e desempata pelo menor tempo', () => {
    const rodada = (nick: string, score: number, secs: number) =>
      RS.mostrar({
        res: [responder(0, true)],
        n: 1,
        score,
        secs,
        right: 1,
        hints: 0,
        ranking: true,
        nick
      })

    rodada('Zeca', 3, 100)
    rodada('Bia', 3, 50)
    rodada('', 1, 20)

    const salvo = JSON.parse(localStorage.getItem('eletro:rank')!)
    // O armazenamento guarda o nick como veio (vazio); a tela mostra "Anônimo"
    expect(salvo.map((x: any) => x.n)).toEqual(['Bia', 'Zeca', ''])

    const html = $('rank2').innerHTML
    expect(html.indexOf('Bia')).toBeLessThan(html.indexOf('Zeca'))
    expect(html.indexOf('Zeca')).toBeLessThan(html.indexOf('Anônimo'))
    expect(html).toContain('01:40')
    expect(html).toContain('Salvo neste navegador.')
  })

  it('a tela de ranking mostra só os 5 melhores, mesmo com mais jogadores salvos', () => {
    for (let k = 1; k <= 7; k++) {
      RS.mostrar({
        res: [responder(0, true)],
        n: 1,
        score: k,
        secs: 30,
        right: 1,
        hints: 0,
        ranking: true,
        nick: `P${k}`
      })
    }

    // O armazenamento guarda até 20; a tela mostra os 5 primeiros
    expect(JSON.parse(localStorage.getItem('eletro:rank')!).length).toBe(7)
    const itens = Array.from($('rank2').querySelectorAll('li'))
    expect(itens.length).toBe(5)
    expect(itens[0].textContent).toContain('P7')
    expect(itens[4].textContent).toContain('P3')
    expect($('rank2').textContent).not.toContain('P1')
    expect($('rank2').textContent).not.toContain('P2')
  })

  it('rank() monta a lista com os dados ordenados salvos pelo armazenamento', () => {
    // saveRank grava ordenado (pontos desc, tempo asc); rank apenas exibe
    ST.set('rank', [
      { n: 'Carla', s: 10, t: 120 },
      { n: 'Eva', s: 8, t: 60 },
      { n: 'Davi', s: 8, t: 90 }
    ])

    RS.rank($('rank'))

    const itens = Array.from($('rank').querySelectorAll('li')).map((li) => li.textContent)
    expect(itens.length).toBe(3)
    expect(itens[0]).toContain('Carla')
    expect(itens[1]).toContain('Eva')
    expect(itens[2]).toContain('Davi')
    expect($('rank').textContent).toContain('02:00')
  })
})
