import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  server: { open: true },
  configureServer(server) {
    // serve favicon.svg when browser requests /favicon.ico to avoid 404
    server.middlewares.use((req, res, next) => {
      if (req.url === '/favicon.ico') {
        try {
          const p = path.join(process.cwd(), 'public', 'favicon.svg')
          const data = fs.readFileSync(p)
          res.setHeader('Content-Type', 'image/svg+xml')
          res.end(data)
          return
        } catch (e) {
          // fallthrough to next
        }
      }
      next()
    })
  }
})
