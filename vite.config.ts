import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so Chrome extension popup loads assets from dist/
export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    // Bind IPv4 so Cursor Simple Browser can connect (it often skips ::1).
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
})
