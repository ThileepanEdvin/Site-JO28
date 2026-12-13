import { chromium } from 'playwright-core'
import { createServer } from 'node:net'
import lighthouse from 'lighthouse'
import { mkdir, writeFile } from 'node:fs/promises'
import { serve } from './serve.mjs'
import { pages } from '../src/content.mjs'

const requested = process.argv.slice(2)
const slugs =
  requested[0] === '--all' ? Object.keys(pages) : requested.length ? requested : ['index']
if (slugs.some((id) => !Object.hasOwn(pages, id))) throw Error('Page inconnue')
await mkdir('reports', { recursive: true })
const probe = createServer()
await new Promise((resolve) => probe.listen(0, '127.0.0.1', resolve))
const { port } = probe.address()
await new Promise((resolve) => probe.close(resolve))
const chrome = await chromium.launch({
  ...(process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH }
    : { channel: 'chrome' }),
  args: ['--remote-debugging-port=' + port],
})
const { server, url } = await serve()
try {
  for (const id of slugs) {
    const { lhr, report } = await lighthouse(url + (id === 'index' ? '' : id + '.html'), {
      port,
      output: 'html',
      logLevel: 'error',
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    })
    await writeFile(`reports/${id}-mobile.html`, report)
    const { categories, audits } = lhr
    const scores = Object.fromEntries(
      Object.entries(categories).map(([k, v]) => [k, Math.round(v.score * 100)]),
    )
    const metrics = Object.fromEntries(
      [
        'largest-contentful-paint',
        'cumulative-layout-shift',
        'total-blocking-time',
        'total-byte-weight',
        'first-contentful-paint',
      ].map((key) => [key, audits[key].numericValue]),
    )
    console.log(id, scores, metrics)
    for (const result of Object.values(audits))
      if (result.score !== null && result.score < 0.92)
        console.log(result.id, result.displayValue || '', result.explanation || '')
    await writeFile(
      `reports/${id}-mobile.json`,
      JSON.stringify(
        { scores, metrics, warnings: lhr.runWarnings, version: lhr.lighthouseVersion },
        null,
        2,
      ),
    )
  }
} finally {
  server.close()
  await chrome.close()
}
