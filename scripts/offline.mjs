import { cp, readFile, writeFile } from 'node:fs/promises'
import { routes } from '../dist-ssr/render.js'

// A separate local copy can be opened from disk without an HTTP server.
// The Vite client has a single entry with no imports, so it can run as a deferred script.
const output = 'build/preview'
await cp('dist', output, { recursive: true })
const filename = path => (path === '/' ? 'index' : path.slice(1)) + '.html'
for (const path of [...routes, '/404']) {
  const file = output + '/' + filename(path)
  const html = await readFile(file, 'utf8')
  const local = html
    .replace(/(href|src)="(\/[^"]*)"/g, (_, attr, url) => {
      const relative = routes.includes(url) ? filename(url) : url.slice(1)
      return attr + '="./' + relative + '"'
    })
    .replace('<script type="module" crossorigin', '<script defer')
    .replace('rel="stylesheet" crossorigin', 'rel="stylesheet"')
  await writeFile(file, local)
}
console.log('Local preview at ' + output + '/index.html')
