import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { montarDom, fmt, num, esc, carregarEq } from '../utils/dom'

/* Integração: o relógio (app-relogio.js) controla o tempo da rodada e, ao esgotar
   o simulado ou o tempo da pergunta, chama pick/finish que alimentam o resultado. */

await carregarEq()
await import('../../app-relogio.js')
await import('../../app-resultado.js')

const AppRelogio = (window as any).AppRelogio
const AppResultado = (window as any).AppResultado

const IDS = [
  'tm', 'quiz', 'tpause', 'tbar', 'tfill', 'tseg',
  'rfill', 'rpct', 'rbadge', 'rtitle', 's4', 'rdots', 'rins', 'final',
  'rank2', 'areas', 's1', 's2', 's3', 'msg', 'rev', 'redo',
  'end', 'again', 'rn2', 'rn3', 'rselo', 'rtodas'
]

const banco = [
  { id: 'q001', t: 'el', q: 'Questão de cálculo', o: ['10 N', '20 N', '30 N', '40 N'], a: 0, c: 1, g: null, e: 'Força de 10 N.' },
  { id: 'q002', t: 'el', q: 'Questão de conceito', o: ['A', 'B', 'C', 'D'], a: 1, c: 0, g: null, e: 'Alternativa B.' }
]

const QZ = {
  areas: { el: 'Eletromagnetismo' },
  msgs: ['Perfeito!', 'Muito bem!', 'No caminho certo!', 'Hora de revisar!'],
  tempoCalc: 45
}

describe('Integração: relógio -> resultado', () => {
  let $: ReturnType<typeof montarDom>['$']
  let limpar: () => void
  let modo: string
  let order: number[]
  let dqIdx: number
  let res: any[]
  let score: number
  let RL: any
  let RS: any
  let save: ReturnType<typeof vi.fn>
  let pick: ReturnType<typeof vi.fn>
  let mostrados: number[]
  let finalizar: () => any

  beforeEach(() => {
    const dom = montarDom(IDS)
    $ = dom.$
    limpar = dom.limpar
    modo = 'estudo'
    order = [0, 1]
    dqIdx = 0
    res = []
    score = 0
    mostrados = []
    save = vi.fn()

    RS = AppResultado({
      $, Q: banco, QZ: { areas: QZ.areas, msgs: QZ.msgs },
      esc, num, fmt, ST: { get: (_k: string, d: any) => d, set: vi.fn() }
    })

    finalizar = () => {
      const secs = RL.encerrar()
      // Simulado esgotado: o que faltou conta como sem resposta (como no script.js)
      for (let k = res.length; k < order.length; k++) {
        res.push({ qi: order[k], pick: -1, ok: false, hint: false, g: null, v: '', nr: 1 })
      }
      mostrados.push(secs)
      const right = res.filter((r) => r.ok).length
      return RS.mostrar({
        res, n: order.length, score, secs, right, hints: 0,
        ranking: false, nick: ''
      })
    }

    pick = vi.fn((k: number) => {
      const qi = order[dqIdx]
      const d = banco[qi]
      const ok = k >= 0 && d.o[k] === d.o[d.a]
      res.push({
        qi, pick: k < 0 ? -1 : k, ok, hint: false,
        g: d.g ? d.g() : null, v: '', nr: k < 0 ? 1 : 0
      })
      if (ok) score += 1
      RL.pararPergunta()
      if (dqIdx >= order.length - 1) finalizar()
      else {
        dqIdx++
        RL.startQ()
      }
    })

    RL = AppRelogio({
      $, QZ, fmt,
      finish: finalizar,
      pick,
      save,
      running: () => true,
      mode: () => modo,
      locked: () => false,
      dq: () => banco[dqIdx]
    })
  })

  afterEach(() => {
    RL.parar()
    limpar()
  })

  it('simulado: aos 40 minutos chama finish e mostra o resultado com as faltantes sem resposta', () => {
    modo = 'simulado'
    order = [0, 1]
    RL.zerar()
    RL.iniciar()

    expect($('tm').textContent).toBe('40:00')
    vi.advanceTimersByTime(2399000)
    expect($('tm').textContent).toBe('00:01')
    expect(mostrados.length).toBe(0)
    expect($('final').textContent).toBe('')

    vi.advanceTimersByTime(1000)
    expect($('tm').textContent).toBe('00:00')
    expect(mostrados).toEqual([2400])

    // Resultado montado pelas MESMAS respostas que o relógio encerrou
    expect($('final').textContent).toBe('0 / 2')
    expect($('rpct').textContent).toBe('0% de acerto')
    expect($('rtitle').textContent).toBe('Hora de revisar')
    expect($('s3').textContent).toBe('40:00')
    const cards = $('rev').querySelectorAll('.rv')
    expect(cards.length).toBe(2)
    expect((cards[0] as HTMLElement).querySelector('.a')!.textContent)
      .toBe('Sem resposta (tempo esgotado)')
    expect($('redo').classList.contains('hidden')).toBe(false)

    // Depois de encerrado o intervalo para: finish não é chamado de novo
    vi.advanceTimersByTime(5000)
    expect(mostrados).toEqual([2400])
    expect($('final').textContent).toBe('0 / 2')
  })

  it('modo estudo: conta o tempo crescente e encerrar devolve os segundos', () => {
    modo = 'estudo'
    order = [1]
    RL.zerar()
    RL.iniciar()

    expect($('tm').textContent).toBe('00:00')
    vi.advanceTimersByTime(65000)
    expect($('tm').textContent).toBe('01:05')
    expect(RL.elapsed()).toBe(65)

    const secs = RL.encerrar()
    expect(secs).toBe(65)
    // O intervalo para: o mostrador do relógio não avança mais
    vi.advanceTimersByTime(10000)
    expect($('tm').textContent).toBe('01:05')
  })

  it('pausa do modo estudo congela o cronômetro, salva a sessão e retoma de onde parou', () => {
    modo = 'estudo'
    order = [1]
    RL.zerar()
    RL.iniciar()

    vi.advanceTimersByTime(10000)
    expect($('tm').textContent).toBe('00:10')

    // Clicar em pausar
    $('tpause').click()
    expect($('quiz').classList.contains('pausado')).toBe(true)
    expect($('tpause').getAttribute('aria-pressed')).toBe('true')
    expect($('tpause').textContent).toContain('Continuar')
    expect(save).toHaveBeenCalledTimes(1)

    // O tempo passa, mas o cronômetro fica congelado
    vi.advanceTimersByTime(30000)
    expect($('tm').textContent).toBe('00:10')
    expect(RL.elapsed()).toBe(10)

    // Clicar em continuar
    $('tpause').click()
    expect($('quiz').classList.contains('pausado')).toBe(false)
    expect($('tpause').getAttribute('aria-pressed')).toBe('false')
    expect($('tpause').textContent).toContain('Pausar')

    vi.advanceTimersByTime(5000)
    expect($('tm').textContent).toBe('00:15')
    expect(RL.elapsed()).toBe(15)
    expect(RL.encerrar()).toBe(15)
  })

  it('modo cronometrado: a barra da questão esgota em 45 s (cálculo) e chama pick(-1) -> resultado', () => {
    modo = 'tempo'
    order = [0] // questão de cálculo: usa QZ.tempoCalc = 45 s
    dqIdx = 0
    RL.zerar()
    RL.iniciar()
    RL.startQ()

    expect($('tbar').classList.contains('hidden')).toBe(false)
    expect($('tfill').style.width).toBe('100%')

    vi.advanceTimersByTime(20000)
    expect(pick).not.toHaveBeenCalled()
    expect($('tbar').classList.contains('low')).toBe(false)

    vi.advanceTimersByTime(20000) // 40 s: faltam 5 s -> barra fica "low"
    expect(pick).not.toHaveBeenCalled()
    expect($('tbar').classList.contains('low')).toBe(true)

    vi.advanceTimersByTime(5000) // 45 s: esgotou
    expect($('tfill').style.width).toBe('0%')
    expect(pick).toHaveBeenCalledTimes(1)
    expect(pick).toHaveBeenCalledWith(-1)

    // O pick(-1) registrou sem resposta e finalizou a rodada única
    expect($('final').textContent).toBe('0 / 1')
    expect($('s3').textContent).toBe('00:45')
    const cards = $('rev').querySelectorAll('.rv')
    expect(cards.length).toBe(1)
    expect((cards[0] as HTMLElement).querySelector('.a')!.textContent)
      .toBe('Sem resposta (tempo esgotado)')
    expect((cards[0] as HTMLElement).querySelector('.b')!.textContent).toBe('10 N')
    expect($('redo').classList.contains('hidden')).toBe(false)
  })

  it('retoma uma sessão salva: zerar({qr}) continua a questão de onde parou', () => {
    modo = 'tempo'
    order = [1] // questão de conceito: 30 s
    dqIdx = 0
    RL.zerar({ qr: 12000 })
    RL.iniciar()
    RL.startQ()

    // Faltavam 12 s de uma questão de 30 s
    expect(RL.resta()).toBe(12000)
    expect($('tfill').style.width).toBe('100%')

    vi.advanceTimersByTime(6000)
    expect(RL.resta()).toBe(6000)
    expect(pick).not.toHaveBeenCalled()

    RL.pararPergunta()
    // Retomar o relógio da rodada a partir de 30 s já gastos
    RL.zerar()
    RL.iniciar({ el: 30 })
    expect($('tm').textContent).toBe('00:30')
    vi.advanceTimersByTime(5000)
    expect($('tm').textContent).toBe('00:35')
    expect(RL.encerrar()).toBe(35)
  })

  it('no modo estudo a barra da pergunta fica escondida e o resultado sai pelo pick comum', () => {
    modo = 'estudo'
    order = [1]
    dqIdx = 0
    RL.zerar()
    RL.iniciar()

    RL.startQ()
    expect($('tbar').classList.contains('hidden')).toBe(true)

    pick(1) // alternativa B (correta)
    expect($('final').textContent).toBe('1 / 1')
    expect($('rpct').textContent).toBe('100% de acerto')
    expect($('rtitle').textContent).toBe('Perfeito!')
    expect($('final').classList.contains('party')).toBe(true)
    expect($('rev').innerHTML).toBe('')
    expect(mostrados.length).toBe(1)
  })
})
