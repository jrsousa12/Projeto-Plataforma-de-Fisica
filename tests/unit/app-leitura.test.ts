import { describe, it, expect, beforeEach, vi } from 'vitest'

/* app-leitura.js: marca "lida", "Terminei de ler" e "Praticar este tema" em cada leitura do bloco #ler. */

;(window as any).LEITURA_AREAS = { x: [['a'], [], ['b', 'c']] }
await import('../../app-leitura.js')
const L = (window as any).Leitura

function montarBox() {
  document.body.innerHTML =
    '<details id="ler"><summary>Textos para ler</summary>' +
    [1, 2, 3].map((n) => `<details class="rs"><summary>${n}. Leitura</summary><p>texto</p></details>`).join('') +
    '</details>'
  return document.getElementById('ler') as HTMLElement
}

describe('app-leitura.js', () => {
  beforeEach(() => localStorage.clear())

  it('põe "Terminei de ler" em todas e "Praticar" só nas que têm áreas', () => {
    const box = montarBox()
    L.montar(box, 'x', 'x:', () => {})
    const rs = box.querySelectorAll('details.rs')
    expect(box.querySelectorAll('.lfim').length).toBe(3)
    expect(!!rs[0].querySelector('.lpra')).toBe(true)
    expect(!!rs[1].querySelector('.lpra')).toBe(false)
    expect(!!rs[2].querySelector('.lpra')).toBe(true)
    expect(box.querySelector('.lcont')!.textContent).toBe('0 de 3 lidas')
  })

  it('"Terminei de ler" grava, marca e fecha a leitura', () => {
    const box = montarBox()
    L.montar(box, 'x', 'x:', () => {})
    const r3 = box.querySelectorAll('details.rs')[2] as HTMLDetailsElement
    r3.open = true
    ;(r3.querySelector('.lfim') as HTMLElement).click()
    expect(localStorage.getItem('x:lidos')).toBe('[3]')
    expect(r3.querySelector(':scope > summary .llida')).not.toBeNull()
    expect(box.querySelector('.lcont')!.textContent).toBe('1 de 3 lidas')
    expect(r3.open).toBe(false)
    expect(L.lidas('x:')).toEqual([3])
  })

  it('"Praticar este tema" entrega as áreas da leitura', () => {
    const box = montarBox()
    const praticar = vi.fn()
    L.montar(box, 'x', 'x:', praticar)
    ;(box.querySelectorAll('details.rs')[2].querySelector('.lpra') as HTMLElement).click()
    expect(praticar).toHaveBeenCalledWith(['b', 'c'])
  })

  it('valor estragado vira lista vazia; montar duas vezes não duplica', () => {
    localStorage.setItem('x:lidos', 'lixo')
    expect(L.lidas('x:')).toEqual([])
    const box = montarBox()
    L.montar(box, 'x', 'x:', () => {})
    L.montar(box, 'x', 'x:', () => {})
    expect(box.querySelectorAll('.lrod').length).toBe(3)
    expect(box.querySelectorAll('.lcont').length).toBe(1)
  })

  it('lidas marcadas antes aparecem ao montar; assunto sem áreas não tem Praticar', () => {
    localStorage.setItem('y:lidos', '[1]')
    const box = montarBox()
    L.montar(box, 'y', 'y:', () => {})
    expect(box.querySelectorAll('.llida').length).toBe(1)
    expect(box.querySelectorAll('.lpra').length).toBe(0)
  })
})
