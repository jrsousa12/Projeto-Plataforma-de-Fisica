import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

/* painel-professor/painel-nuvem.js: entrar como professor, listar alunos, ler e gravar turmas (REST). */

type Resp = { status: number; corpo: any }
let fila: ((url: string, op: any) => Resp)[] = []
let chamadas: { url: string; op: any }[] = []
const guardado: Record<string, string> = {}

function responder(url: string, op: any) {
  chamadas.push({ url, op })
  const f = fila.shift()
  if (!f) return Promise.reject(new Error('sem resposta'))
  const r = f(url, op)
  return Promise.resolve({ ok: r.status < 300, status: r.status, json: () => Promise.resolve(r.corpo) })
}
const LOGIN = () => ({ status: 200, corpo: { idToken: 't1', localId: 'prof', refreshToken: 'r1', expiresIn: '3600' } })
const doc = (uid: string, codigo: string | null, dados: any) => ({
  name: 'projects/p/databases/(default)/documents/alunos/' + uid,
  fields: Object.assign({ dados: { stringValue: typeof dados === 'string' ? dados : JSON.stringify(dados) }, ts: { integerValue: '5' } },
    codigo ? { codigo: { stringValue: codigo } } : {}),
})

async function carregar() {
  vi.resetModules()
  await import('../../painel-professor/painel-nuvem.js')
  return (window as any).PainelNuvem
}

describe('PainelNuvem', () => {
  beforeEach(() => {
    fila = []; chamadas = []
    Object.keys(guardado).forEach((k) => delete guardado[k])
    ;(window as any).NUVEM_CONFIG = { apiKey: 'k', projectId: 'p' }
    ;(window as any).localStorage = {
      getItem: vi.fn((k: string) => (k in guardado ? guardado[k] : null)),
      setItem: vi.fn((k: string, v: string) => { guardado[k] = v }),
      removeItem: vi.fn((k: string) => { delete guardado[k] }), clear: vi.fn(), key: vi.fn(),
    }
    vi.stubGlobal('fetch', vi.fn(responder))
  })
  afterEach(() => { vi.unstubAllGlobals(); delete (window as any).NUVEM_CONFIG })

  it('configurada() depende de apiKey e projectId', async () => {
    let N = await carregar()
    expect(N.configurada()).toBe(true)
    ;(window as any).NUVEM_CONFIG = { apiKey: '', projectId: '' }
    N = await carregar()
    expect(N.configurada()).toBe(false)
  })

  it('entrar guarda a sessão; senha errada vira erro "senha"', async () => {
    const N = await carregar()
    fila.push(() => ({ status: 400, corpo: { error: { message: 'INVALID_LOGIN_CREDENTIALS' } } }))
    await expect(N.entrar('prof@x', 'errada')).rejects.toThrow('senha')
    fila.push(LOGIN)
    await N.entrar('prof@x', 'certa')
    expect(N.sessao()).toEqual({ email: 'prof@x', uid: 'prof' })
    N.sair()
    expect(N.sessao()).toBe(null)
  })

  it('sem internet → erro "sem internet"', async () => {
    const N = await carregar()
    ;(globalThis as any).fetch = vi.fn(() => Promise.reject(new TypeError('Failed to fetch')))
    await expect(N.entrar('a@b', 'c')).rejects.toThrow('sem internet')
  })

  it('listarAlunos junta as páginas e ignora documentos sem código ou com dados ruins', async () => {
    const N = await carregar()
    fila.push(LOGIN)
    await N.entrar('prof@x', 's')
    fila.push(() => ({ status: 200, corpo: { documents: [doc('u1', 'AAAA-AAAA', { perfil: {} }), doc('u2', null, {})], nextPageToken: 'p2' } }))
    fila.push((url) => {
      expect(url).toContain('pageToken=p2')
      return { status: 200, corpo: { documents: [doc('u3', 'BBBB-BBBB', '{ruim'), doc('u4', 'CCCC-CCCC', { perfil: { m001: [1, 1, 0] } })] } }
    })
    const A = await N.listarAlunos()
    expect(Object.keys(A).sort()).toEqual(['AAAA-AAAA', 'CCCC-CCCC'])
    expect(A['CCCC-CCCC']).toEqual({ uid: 'u4', dados: { perfil: { m001: [1, 1, 0] } }, ts: 5 })
    expect(chamadas[1].op.headers.Authorization).toBe('Bearer t1')
  })

  it('token vencido (401) → renova e repete uma vez', async () => {
    const N = await carregar()
    fila.push(LOGIN)
    await N.entrar('prof@x', 's')
    fila.push(() => ({ status: 401, corpo: { error: { message: 'UNAUTHENTICATED' } } }))
    fila.push(() => ({ status: 200, corpo: { id_token: 't2', refresh_token: 'r2', expires_in: '3600' } }))
    fila.push(() => ({ status: 200, corpo: {} }))
    expect(await N.listarAlunos()).toEqual({})
    expect(chamadas[3].op.headers.Authorization).toBe('Bearer t2')
  })

  it('403 → erro "sem permissão"', async () => {
    const N = await carregar()
    fila.push(LOGIN)
    await N.entrar('prof@x', 's')
    fila.push(() => ({ status: 403, corpo: { error: { message: 'PERMISSION_DENIED' } } }))
    await expect(N.listarAlunos()).rejects.toThrow('sem permissão')
  })

  it('turmas: lê vazio (404), grava e lê de volta', async () => {
    const N = await carregar()
    fila.push(LOGIN)
    await N.entrar('prof@x', 's')
    fila.push(() => ({ status: 404, corpo: {} }))
    expect(await N.lerTurmas()).toEqual([])
    let corpo: any = null
    fila.push((url, op) => { corpo = JSON.parse(op.body); expect(op.method).toBe('PATCH'); expect(url).toContain('/professores/prof'); return { status: 200, corpo: {} } })
    const T = [{ nome: '1º A', codigos: ['AAAA-AAAA'] }]
    await N.gravarTurmas(T)
    fila.push(() => ({ status: 200, corpo }))
    expect(await N.lerTurmas()).toEqual(T)
  })
})
