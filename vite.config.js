import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { realpathSync } from 'node:fs'

export default defineConfig({
  root: realpathSync(process.cwd()),
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    watch: {
      ignored: ['**/.nw-local-data/**'],
    },
  },
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        instance: 'instance.html',
      },
    },
  },
})
