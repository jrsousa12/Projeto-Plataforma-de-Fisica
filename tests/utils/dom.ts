/* Ajudantes dos testes de integração: DOM real (jsdom) com os ids que cada tela espera
   e as funções fmt/num/esc iguais às do script.js. */

export type $ = (id: string) => HTMLElement

export function montarDom(ids: string[]): { $: $; limpar: () => void } {
  document.body.innerHTML = ''
  ids.forEach((id) => {
    const el = document.createElement('div')
    el.id = id
    document.body.appendChild(el)
  })
  // Igual ao document.getElementById: devolve null quando o id não existe,
  // pois os módulos checam elementos opcionais com if ($("trpior")) etc.
  const $: $ = (id: string) => document.getElementById(id) as HTMLElement
  return { $, limpar: () => { document.body.innerHTML = '' } }
}

export function fmt(s: number): string {
  const m = Math.floor(s / 60)
  const r = s % 60
  return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r
}

export function num(n: number): string {
  return String(n).replace('.', ',')
}

export function esc(t: string): string {
  return String(t).replace(/[&<>"]/g, (c) => {
    const mapa: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }
    return mapa[c]
  })
}

/* Carrega o eq.js (UMD) e o deixa disponível como global, como no navegador. */
export async function carregarEq(): Promise<any> {
  const eqModule: any = await import('../../eq.js')
  const Eq = eqModule.default || eqModule.Eq || (globalThis as any).Eq
  ;(globalThis as any).Eq = Eq
  if (typeof window !== 'undefined') (window as any).Eq = Eq
  return Eq
}
