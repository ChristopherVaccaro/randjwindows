import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { build } from 'vite'

// Compile React components for Node only. Vite has already hashed the public JS and CSS.
await build({ build: { ssr: 'src/render.tsx', outDir: 'dist-ssr' } })
const { routes, render, origin } = await import('../dist-ssr/render.js')
const template = await readFile('dist/index.html', 'utf8')
const images = new Set()
for (const path of [...routes, '/404']) {
  const html = render(template, path)
  if (!html.includes('<main ')) throw new Error('Page template is missing its content slot')
  await writeFile('dist' + (path === '/' ? '/index' : path) + '.html', html)
  // Ship only referenced photographs and branding. The source folder also contains design files.
  for (const [, image] of html.matchAll(/="(\/images\/[\w/-]+\.(?:jpg|png))"/g)) images.add(image)
}
await mkdir('dist/images/photogallery', { recursive: true })
await Promise.all([...images].map(image => copyFile('public' + image, 'dist' + image)))

const entries = routes.map(path => '  <url><loc>' + origin + path + '</loc></url>')
await writeFile('dist/sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries, '</urlset>', '',
].join('\n'))
await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n')
