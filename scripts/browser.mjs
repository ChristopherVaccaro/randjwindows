import assert from 'node:assert/strict'
import { readdirSync } from 'node:fs'
import { chromium } from 'playwright'
import axe from 'axe-core'

// Use only local build files, including on CI runners without network access.
const origin = 'http://localhost'
const files = readdirSync('dist', { recursive: true }).map(file => file.replaceAll('\\', '/'))
const pages = files.filter(file => file.endsWith('.html'))
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || undefined })
const errors = []

async function checkAccessibility(page) {
  const violations = await page.evaluate(async () => {
    const { violations } = await window.axe.run()
    return violations.map(({ id, nodes }) => [id, nodes.map(node => node.target)])
  })
  assert.deepEqual(violations, [], page.url() + ' ' + JSON.stringify(violations))
}

async function run(javaScriptEnabled) {
  const page = await browser.newPage({ javaScriptEnabled })
  page.setDefaultTimeout(5000)
  page.on('pageerror', error => errors.push(error.message))
  await page.route('**/*', route => {
    const url = new URL(route.request().url())
    let file = url.pathname.slice(1) || 'index.html'
    if (pages.includes(file + '.html')) file += '.html'
    if (url.origin === origin && files.includes(file)) return route.fulfill({ path: 'dist/' + file })
    errors.push(url.href)
    return route.abort()
  })
  const widths = javaScriptEnabled ? [320, 390, 768, 900, 1024, 1366] : [390]
  for (const width of widths) {
    await page.setViewportSize({ width, height: 844 })
    for (const file of pages) {
      const path = file === 'index.html' ? '/' : '/' + file.slice(0, -5)
      await page.goto(origin + path)
      assert.ok(await page.isVisible('h1'))
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path + ' overflow')
      if (!javaScriptEnabled) {
        assert.ok(await page.isVisible('#navigation a'))
        if (path.endsWith('-windows')) assert.equal(await page.locator('.pair a').count(), 10)
        continue
      }
      if (width !== 390 && width !== 1366) continue
      await page.locator('img:visible').evaluateAll(images => Promise.all(images.map(img => img.decode())))
      await page.addScriptTag({ content: axe.source })
      await checkAccessibility(page)
      if (width === 390 && path === '/') {
        await page.click('#toggle')
        assert.ok(await page.isVisible('#navigation'))
        await checkAccessibility(page)
        await page.keyboard.press('Escape')
        assert.ok(await page.isHidden('#navigation'))
        await page.click('.controls button:last-child')
        assert.match(await page.innerText('figcaption'), /2 of 5/)
        await page.click('.controls button:first-child')
        await page.click('.controls button:first-child')
        assert.match(await page.innerText('figcaption'), /5 of 5/)
      }
      if (path.endsWith('-windows')) {
        const opener = page.locator('.pair a').first()
        await opener.press('Enter')
        await page.waitForSelector('dialog[open]')
        await page.keyboard.press('ArrowLeft')
        assert.match(await page.innerText('.viewer'), /Project 5 · After/)
        await page.keyboard.press('ArrowRight')
        assert.match(await page.innerText('.viewer'), /Project 1 · Before/)
        await page.click('.viewer button:last-child')
        assert.match(await page.innerText('.viewer'), /Project 1 · After/)
        await checkAccessibility(page)
        await page.keyboard.press('Escape')
        await page.waitForSelector('dialog', { state: 'hidden' })
        assert.ok(await opener.evaluate(link => document.activeElement === link))
      }
    }
    console.log('Passed', width, 'px on', pages.length, 'pages, JavaScript', javaScriptEnabled ? 'on' : 'off')
  }
  await page.close()
}

try {
  await run(true)
  await run(false)
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
