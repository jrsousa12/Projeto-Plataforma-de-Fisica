import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'fs'

/* Testes de unidade para app-lab-audio.js: áudio do laboratório.
   Como o módulo depende de Web Audio API complexa, verificamos a estrutura do arquivo. */

describe('app-lab-audio.js - áudio do LAB', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('arquivo app-lab-audio.js existe', () => {
    expect(fs.existsSync('app-lab-audio.js')).toBe(true)
  })

  it('contém AppLabAudio como IIFE', () => {
    const conteudo = fs.readFileSync('app-lab-audio.js', 'utf8')
    expect(conteudo).toContain('window.AppLabAudio')
    expect(conteudo).toContain('(function () {')
  })

  it('contém funções principais de áudio', () => {
    const conteudo = fs.readFileSync('app-lab-audio.js', 'utf8')
    expect(conteudo).toContain('tocarFrequencia')
    expect(conteudo).toContain('pararTom')
    expect(conteudo).toContain('iniciarMicrofone')
    expect(conteudo).toContain('pararMicrofone')
    expect(conteudo).toContain('ajustarVolume')
    expect(conteudo).toContain('silenciar')
    expect(conteudo).toContain('limpar')
    expect(conteudo).toContain('obterAnalisador')
    expect(conteudo).toContain('desbloquear')
  })
})
