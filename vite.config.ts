import { defineConfig } from 'vite'

export default defineConfig({
  base: '/day28-nebula-drift/',
  server: {
    port: 5173,
  },
  optimizeDeps: {
    include: ['phaser'],
  },
})
