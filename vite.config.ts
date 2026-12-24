import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true,
    port: 5174,
  },
  optimizeDeps: {
    exclude: ['maplibre-gl'],
  },
  build: {
    target: 'esnext',
    sourcemap: true,
  },
})
