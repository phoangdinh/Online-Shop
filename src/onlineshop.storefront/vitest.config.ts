import { defineConfig } from 'vitest/config'

// Kept separate from vite.config.ts: Vitest bundles its own Vite, and the React
// plugin is only needed for Fast Refresh, not for transforming TSX in tests.
export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: false,
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
  },
})
