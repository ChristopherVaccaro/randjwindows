import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { gzipSync } from 'node:zlib'

const origin = 'https://www.randjwindows.com'
const routes = ['/', '/about', '/bay-bow-windows', '/casement-windows', '/contact']
const read = file => readFileSync('dist/' + file, 'utf8')
const htmlFor = route => read((route === '/' ? 'index' : route.slice(1)) + '.html')

for (const route of routes) {
  test(route + ' has crawlable content, metadata and valid local links', () => {
    const html = htmlFor(route)
    const url = origin + route
    assert.equal(html.match(/<h1>/g)?.length, 1)
    assert.match(html, /<main id="main"/)
    assert.equal(html.match(/rel="canonical"/g)?.length, 1)
    assert.ok(html.includes('rel="canonical" href="' + url + '"'))
    assert.ok(html.includes('property="og:url" content="' + url + '"'))
    assert.ok(html.includes('href="' + route + '" aria-current="page"'))
    assert.match(html, /href="tel:\+18452680165"/)
    assert.match(html, /href="mailto:rjvwindows@gmail.com"/)
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])
    assert.equal(schema['@graph'][1].url, url)
    for (const [, path] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      assert.ok(routes.includes(path) || existsSync('dist' + path), 'Missing ' + path)
    }
    for (const [img] of html.matchAll(/<img [^>]+>/g)) {
      for (const attr of ['alt', 'width', 'height']) assert.ok(img.includes(' ' + attr + '='), img)
    }
    if (route.endsWith('-windows')) {
      assert.equal(html.match(/data-phase="Before"/g)?.length, 5)
      assert.equal(html.match(/data-phase="After"/g)?.length, 5)
      assert.equal(html.match(/_large.jpg"/g)?.length, 10)
    }
  })
}

test('old PHP navigation links redirect permanently to their canonical pages', () => {
  const { redirects } = JSON.parse(readFileSync('vercel.json', 'utf8'))
  const legacy = {
    '/index.php': '/',
    '/About-RJ-Window-Company.php': '/about',
    '/RJ-Window-Bay-Bow-Installations.php': '/bay-bow-windows',
    '/RJ-Window-Casement-Installations.php': '/casement-windows',
    '/Contact-RJ-Window-Company.php': '/contact',
  }
  for (const [source, destination] of Object.entries(legacy)) {
    const rule = redirects.find(rule => rule.source === source)
    assert.equal(rule?.permanent, true, source)
    assert.equal(rule.destination, destination, source)
    assert.ok(htmlFor(destination).includes('rel="canonical" href="' + origin + destination + '"'))
  }
})

test('unique metadata, sitemap, robots and 404', () => {
  for (const pattern of [/<title>(.+?)<\/title>/, /name="description" content="([^"]+)"/]) {
    const values = routes.map(route => htmlFor(route).match(pattern)[1])
    assert.equal(new Set(values).size, routes.length)
  }
  const urls = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1])
  assert.deepEqual(urls.sort(), routes.map(route => origin + route).sort())
  assert.ok(read('robots.txt').includes('Sitemap: ' + origin + '/sitemap.xml'))
  assert.match(read('404.html'), /name="robots" content="noindex"/)
})

test('compressed client scripts and styles stay below 10 KB combined', () => {
  const sizes = readdirSync('dist/assets').filter(name => /\.(js|css)$/.test(name))
    .map(name => gzipSync(read('assets/' + name)).length)
  assert.ok(sizes.length >= 2)
  const total = sizes.reduce((a, b) => a + b, 0)
  assert.ok(total < 10000, total + ' compressed bytes')
})
