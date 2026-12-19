import { readFile } from 'node:fs/promises'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { isRoute } from './src/site'

export default defineConfig({
  appType: 'mpa',
  build: { copyPublicDir: false, modulePreload: false },
  plugins: [
    react(),
    {
      name: 'local-pages',
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          const path = req.url?.split('?')[0].replace(/\/$/, '') || '/'
          if (!req.headers.accept?.includes('text/html') || path.includes('.')) return next()
          try {
            const { render } = await server.ssrLoadModule('/src/render.tsx')
            const template = await readFile('index.html', 'utf8')
            const html = await server.transformIndexHtml(path, render(template, path))
            res.writeHead(isRoute(path) ? 200 : 404, { 'Content-Type': 'text/html; charset=utf-8' })
            res.end(html)
          } catch (error) {
            next(error)
          }
        })
      },
      configurePreviewServer(server) {
        server.middlewares.use(async (req, res, next) => {
          const path = req.url?.split('?')[0].replace(/\/$/, '') || '/'
          if (path.includes('.') || isRoute(path) || !req.headers.accept?.includes('text/html')) return next()
          try {
            const html = await readFile('dist/404.html')
            res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
            res.end(html)
          } catch (error) {
            next(error)
          }
        })
      },
    },
  ],
})
