import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@shared': path.resolve(__dirname, '../shared/src'),
      '@game-engine': path.resolve(__dirname, '../game-engine/src'),
    },
  },
  server: {
    port: 5173,
    open: true,
  },
})
