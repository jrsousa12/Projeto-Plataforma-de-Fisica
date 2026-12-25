import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['tests/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      include: ['*.js', 'app-*.js', 'painel-professor/*.js'],
      exclude: ['tests/**', 'build/**', 'figuras-*.js', 'perguntas-*.js']
    },
    setupFiles: ['tests/setup.ts'],
    mockReset: true,
    restoreMocks: true
  }
})