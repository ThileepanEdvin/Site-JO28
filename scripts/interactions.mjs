import { inspect } from './browser.mjs'
import { readFile, writeFile } from 'node:fs/promises'
import assert from 'node:assert/strict'

// Instrumentation réservée au test, absente des pages générées.
const vitals = await readFile('node_modules/web-vitals/dist/web-vitals.attribution.iife.js', 'utf8')
const metrics = []
await inspect(async (browser, url) => {
  for (const mobile of [true, false]) {
    const context = await browser.newContext(
      mobile
        ? {
            viewport: { width: 390, height: 844 },
            isMobile: true,
            hasTouch: true,
            deviceScaleFactor: 2,
          }
        : { viewport: { width: 1440, height: 900 } },
    )
    await context.addInitScript({
      content:
        vitals +
        `
      webVitals.onINP(({value,attribution:a}) => {
        window.sample={inp:value,target:a.interactionTarget,delay:Math.round(a.inputDelay),work:Math.round(a.processingDuration),paint:Math.round(a.presentationDelay)}
      }, {reportAllChanges:true,durationThreshold:16})
    `,
    })
    const page = await context.newPage()
    page.setDefaultTimeout(5000)
    const press = async (selector) => {
      const item = page.locator(selector).first()
      if (mobile) await item.tap()
      else await item.click()
    }
    const next = '[data-move="1"]'
    for (const id of ['index', 'disciplines', 'galerie', 'terrain']) {
      await page.goto(url + id + '.html')
      await page.evaluate(() => document.fonts.ready)
      if (id === 'index') {
        // Sur mobile, vérifier le geste de balayage avec de véritables événements tactiles Chromium.
        if (mobile) {
          const session = await context.newCDPSession(page)
          for (const [type, x] of [
            ['touchStart', 310],
            ['touchMove', 200],
            ['touchMove', 110],
            ['touchEnd', 0],
          ]) {
            await session.send('Input.dispatchTouchEvent', {
              type,
              touchPoints: x ? [{ x, y: 260 }] : [],
            })
          }
          await page.locator('.hero h1').filter({ hasText: 'Nanterre' }).waitFor()
          await press('.controls [data-move="-1"]')
          await press('[data-open=menu]')
          await press('#menu [data-close]')
        }
        for (let i = 0; i < 4; i++) await press('.controls ' + next)
        assert.equal(await page.locator('.hero h1').textContent(), 'Paris 2024')
        await press('[data-open=search]')
        await page.locator('#search input').pressSequentially('biles', { delay: 50 })
        await press('#search [data-save="gymnastique"]')
        await press('#search [data-close]')
        await press('[data-open=favorites]')
        assert.ok(await page.locator('#favorites a[href="gymnastique.html"]').isVisible())
        await press('#favorites [data-close]')
      } else if (id === 'disciplines') {
        await press('.catalog-tools input')
        await page.locator('.catalog-tools input').pressSequentially('natation', { delay: 60 })
        assert.equal(await page.locator('.sports li:visible').count(), 2)
        await page.locator('.catalog-tools input').fill('')
        await page.locator('.catalog-tools select').selectOption('count')
      } else if (id === 'terrain') {
        await press('.tabs [href="#photo-place"]')
        await press('[data-photo="place"]')
        await press('.viewer ' + next)
        assert.match(await page.locator('.viewer strong').textContent(), /4\/5/)
        await press('.viewer a')
        await page.waitForURL('**/terrain.html#photo-village')
      } else {
        await press('[data-filter=Sport]')
        await press('[data-photo=biles]')
        await press('.viewer ' + next)
        await press('.viewer [data-close]')
        await press('[data-filter=Tout]')
      }
      // L’API Event Timing arrondit les durées et livre les événements après la peinture.
      await page.waitForTimeout(500)
      const sample = await page.evaluate(() => window.sample)
      assert.ok(Number.isFinite(sample?.inp), 'Mesure INP indisponible')
      metrics.push({ page: id, format: mobile ? 'mobile' : 'ordinateur', ...sample })
    }
    await context.close()
  }
})
console.table(metrics)
await writeFile('reports/interactions.json', JSON.stringify(metrics, null, 2))
