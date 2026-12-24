import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'

/* Testes de unidade para app-lab-ondulatoria.js: abas de ondulatória. */

describe('app-lab-ondulatoria.js - abas de ondulatória', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo app-lab-ondulatoria.js existe', () => {
    expect(fs.existsSync('app-lab-ondulatoria.js')).toBe(true)
  })

  it('contém AppLabExperimentos.onda como função', () => {
    const conteudo = fs.readFileSync('app-lab-ondulatoria.js', 'utf8')
    expect(conteudo).toContain('window.AppLabExperimentos.onda')
  })

  it('contém 6 abas de experimentos', () => {
    const conteudo = fs.readFileSync('app-lab-ondulatoria.js', 'utf8')
    expect(conteudo).toContain('osciloscopio')
    expect(conteudo).toContain('figuras')
    expect(conteudo).toContain('meios')
    expect(conteudo).toContain('ressonancia')
    expect(conteudo).toContain('fenomenos')
    expect(conteudo).toContain('microfone')
  })

  it('usa AppLabAudio para controle de áudio', () => {
    const conteudo = fs.readFileSync('app-lab-ondulatoria.js', 'utf8')
    expect(conteudo).toContain('AppLabAudio')
  })
})
