import { describe, it, expect, beforeEach, vi } from 'vitest'

/* Telas do painel do professor com a nuvem simulada. */
const DIA = 864e5
const agora = Date.now()
const nuvem = {
  configurada: vi.fn(() => true),
  sessao: vi.fn(() => ({ email: 'p@x', uid: 'prof' })),
  entrar: vi.fn(), sair: vi.fn(), gravarTurmas: vi.fn(() => Promise.resolve()),
  lerTurmas: vi.fn(() => Promise.resolve([{ nome: '1º A', codigos: ['AAAA-AAAA', 'BBBB-BBBB', 'CCCC-CCCC'] }])),
  listarAlunos: vi.fn(() => Promise.resolve({
    'AAAA-AAAA': { uid: 'u1', ts: 1, dados: { perfil: { m001: [10, 3, agora - DIA, { 1: 5 }] } } },
    'BBBB-BBBB': { uid: 'u2', ts: 1, dados: { perfil: { m002: [10, 9, agora - DIA] } } },
  })),
}
;(window as any).QuizLista = { lista: [{ id: 'mec', nome: 'Mecânica', letra: 'm', arquivos: ['perguntas-mec.js'] }] }
;(window as any).PainelNuvem = nuvem
;(window as any).BANKS = { mec: [{ id: 'm001', q: 'Velocidade média?', o: ['60', '135', '16,7', '45'], a: 0 }] }
await import('../../painel-professor/painel-calculo.js')
await import('../../painel-professor/painel-codigos.js')
await import('../../painel-professor/painel-questoes.js')
await import('../../painel-professor/painel-turmas.js')
await import('../../painel-professor/painel-turma.js')
await import('../../painel-professor/painel-aluno.js')
await import('../../painel-professor/painel-app.js')
const P = (window as any).Painel
const espera = async () => { await vi.runAllTimersAsync() }

describe('Painel - telas', () => {
  beforeEach(() => {
    document.body.innerHTML = '<button id="sair" class="hidden"></button><main id="tela"></main>'
    P.estado = { turmas: null, alunos: null }
    // banco já carregado: não criar <script> no jsdom
    document.head.querySelectorAll('script').forEach((s) => s.remove())
  })

  it('nuvem não configurada → aviso', () => {
    nuvem.configurada.mockReturnValueOnce(false)
    P.rota()
    expect(document.getElementById('tela')!.textContent).toContain('Nuvem não configurada')
  })

  it('sem sessão → formulário de entrar', () => {
    nuvem.sessao.mockReturnValueOnce(null)
    P.rota()
    expect(document.getElementById('pem')).toBeTruthy()
  })

  it('turma: atenção, quem não entrou e questão mais errada com a alternativa marcada', async () => {
    vi.spyOn(document.head, 'appendChild').mockImplementation((el: any) => { setTimeout(() => el.onload && el.onload()); return el })
    location.hash = '#turma/0'
    P.rota()
    await espera(); await espera()
    const linhas = document.querySelectorAll('tbody tr')
    expect(linhas.length).toBe(3)
    expect(linhas[0].classList.contains('atencao')).toBe(true)
    expect(linhas[1].classList.contains('atencao')).toBe(false)
    expect(linhas[2].textContent).toContain('ainda não entrou')
    const errs = document.getElementById('errs')!.textContent!
    expect(errs).toContain('Velocidade média?')
    expect(errs).toContain('Errada mais marcada: b) 135')
  })

  it('aluno: mostra porcentagem e assunto para reforçar', async () => {
    location.hash = '#aluno/0/AAAA-AAAA'
    P.rota()
    await espera()
    const t = document.getElementById('tela')!.textContent!
    expect(t).toContain('30% de acertos')
    expect(t).toContain('Mecânica (30%)')
  })

  it('erro de permissão vira mensagem em português', () => {
    expect(P.erro(new Error('sem permissão'))).toContain('regras do README')
  })
})
