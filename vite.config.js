import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { existsSync } from 'node:fs'
import { resolve, sep } from 'node:path'

// Lokal führt Vite die Vercel-Functions in api/ selbst aus (Web-Handler: export function GET/POST(request))
function apiFunktionen() {
  return {
    name: 'alz-api',
    configureServer(server) {
      server.middlewares.use('/api', async (req, res) => {
        const pfad = req.url.split('?')[0].replace(/\/$/, '')
        const datei = resolve('api', `.${pfad}.js`)
        if (!datei.startsWith(resolve('api') + sep) || pfad.includes('_lib') || !existsSync(datei)) {
          res.statusCode = 404
          return res.end('Nicht gefunden')
        }
        try {
          const modul = await server.ssrLoadModule(datei)
          const handler = modul[req.method]
          if (!handler) {
            res.statusCode = 405
            return res.end()
          }
          const teile = []
          for await (const t of req) teile.push(t)
          const body = ['GET', 'HEAD'].includes(req.method) ? undefined : Buffer.concat(teile)
          const request = new Request(`http://${req.headers.host}/api${req.url}`, { method: req.method, headers: req.headers, body })
          const antwort = await handler(request)
          res.statusCode = antwort.status
          antwort.headers.forEach((v, k) => res.setHeader(k, v))
          res.end(Buffer.from(await antwort.arrayBuffer()))
        } catch (error) {
          server.config.logger.error(String(error?.stack || error))
          res.statusCode = 500
          res.end('Interner Fehler')
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  // Server-Variablen (ohne VITE_) aus .env für die lokalen Functions
  Object.assign(process.env, loadEnv(mode, process.cwd(), ''))
  return { plugins: [react(), apiFunktionen()] }
})
