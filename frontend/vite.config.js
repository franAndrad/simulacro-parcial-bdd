import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'log-correct-port',
      configureServer(server) {
        server.httpServer?.once('listening', () => {
          setTimeout(() => {
            console.log('\\x1b[32m➜\\x1b[0m  \\x1b[1mPuerto mapeado en Docker:\\x1b[0m \\x1b[36mhttp://localhost:5175/\\x1b[0m')
            console.log('\\x1b[32m➜\\x1b[0m  \\x1b[1mAcceso desde tu Wi-Fi:\\x1b[0m    \\x1b[36mhttp://192.168.100.4:5175/\\x1b[0m')
          }, 100)
        })
      }
    }
  ],
  server: {
    host: true,
    port: 5173,
    watch: {
      usePolling: true
    },
    allowedHosts: true,
    proxy: {
      '/api': {
        target: 'http://api:3000',
        changeOrigin: true
      }
    }
  }
})
