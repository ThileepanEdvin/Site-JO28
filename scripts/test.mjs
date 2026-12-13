import assert from 'node:assert/strict'
import { readFile, readdir, writeFile } from 'node:fs/promises'
import { AxeBuilder } from '@axe-core/playwright'
import { pages } from '../src/content.mjs'
import { sports } from '../src/sports.mjs'
import { inspect } from './browser.mjs'
import { createHash } from 'node:crypto'
import { archive, teamImages } from '../src/terrain.mjs'
import sharp from 'sharp'

const widths = [320, 375, 390, 540, 700, 768, 820, 991, 1024, 1151, 1280, 1440, 1920, 2560]
const failures = []
const check = (ok, message) => {
  if (!ok) failures.push(message)
}
assert.equal(sports.length, 32)
assert.equal(
  sports.reduce((sum, row) => sum + row[1], 0),
  329,
)
const files = await readdir('dist', { recursive: true })
const html = await Promise.all(
  files
    .filter((f) => f.endsWith('.html'))
    .map(async (f) => [f, await readFile('dist/' + f, 'utf8')]),
)
const docs = Object.fromEntries(html)
// Empreintes des objets Git de la version collective, vérifiables même hors dépôt.
const { blobs } = JSON.parse(await readFile('archives/empreintes.json', 'utf8'))
assert.equal(Object.keys(blobs).length, 52)
for (const [file, expected] of Object.entries(blobs)) {
  const contents = await readFile(archive + file)
  const digest = createHash('sha1')
    .update('blob ' + contents.length + '\0')
    .update(contents)
    .digest('hex')
  assert.equal(digest, expected, 'Archive modifiée : ' + file)
}
const originalPhotos = await readFile(archive + 'Photos.html', 'utf8')
const originalImpact = await readFile(archive + 'Impact.html', 'utf8')
const photoSources = [...(originalPhotos + originalImpact).matchAll(/<img src="([^"]+)"/g)].map(
  (m) => m[1],
)
assert.deepEqual(
  teamImages.map((item) => item.file),
  photoSources,
)
assert.equal(teamImages.length, 10)
for (const { file, id } of teamImages) {
  const meta = await sharp(archive + file).metadata()
  const width = Math.min(meta.autoOrient.width, 1600)
  const media = 'images/' + id + '-' + width + '.webp'
  assert.ok(docs['galerie.html'].includes('href="' + media + '"'))
  const actual = await sharp('dist/' + media).metadata()
  assert.equal(actual.exif, undefined)
  assert.equal(actual.width, width)
  assert.equal(actual.height, Math.round((meta.autoOrient.height * width) / meta.autoOrient.width))
}
const originals = [...originalPhotos.matchAll(/<p class="comment">(.+?)<\/p>/g)].map((m) => m[1])
const quotations = [
  ...docs['terrain.html'].matchAll(/<blockquote><p>(.+?)<\/p><\/blockquote>/g),
].map((m) => m[1])
assert.equal(originals.length, 5)
assert.deepEqual(quotations, originals)
console.log('52 originaux intacts · 10 images vérifiées · 5 commentaires identiques')
const local = new Set(files.map((x) => x.replaceAll('\\', '/')))
for (const [file, source] of html) {
  for (const [, url] of source.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (url.startsWith('https://') || url === '/') continue
    const [target, anchor] = url.replace(/^\/Site-JO28\//, '').split('#')
    if (target) check(local.has(target), file + ' → ' + url)
    if (anchor) check(docs[target || file]?.includes('id="' + anchor + '"'), file + ' → ' + url)
  }
  check(!source.includes('undefined'), file + ' · contenu indéfini')
}
const scans = []
const screenshots = [
  'index',
  'evenements',
  'disciplines',
  'natation',
  'impact-local',
  'terrain',
  'galerie',
  'sources',
]
await inspect(async (browser, base) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await context.newPage()
  page.setDefaultTimeout(5000)
  page.on('pageerror', (err) => failures.push(err.message))
  page.on('console', (m) => {
    if (m.type() === 'error') failures.push([m.text(), m.location().url || page.url()].join(' · '))
  })
  page.on('response', (r) => check(r.ok(), r.url() + ' ' + r.status()))
  page.on('request', (r) => check(r.url().startsWith(base), 'Requête externe ' + r.url()))
  const scan = async (id) => {
    const { violations } = await new AxeBuilder({ page }).analyze()
    scans.push({ id, violations })
    for (const v of violations)
      failures.push(
        id +
          ' ' +
          v.id +
          ' ' +
          v.nodes
            .slice(0, 3)
            .map((n) => n.target)
            .join(' '),
      )
  }
  const go = (id) => page.goto(base + 'Site-JO28/' + id + '.html')
  const loadImages = async () => {
    const undecoded = await page.evaluate(async () => {
      const images = [...document.querySelectorAll('img[src]')]
      for (const image of images) image.loading = 'eager'
      // Laisser Chromium sélectionner la ressource adaptée après un redimensionnement.
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      const checks = await Promise.all(
        images.map(async (image) => {
          try {
            await image.decode()
            return null
          } catch {
            return image.currentSrc || image.src
          }
        }),
      )
      return checks.filter(Boolean)
    })
    for (const url of undecoded) failures.push('Image non décodée sur ' + page.url() + ' · ' + url)
  }
  for (const id of Object.keys(pages)) {
    await go(id)
    await page.evaluate(() => document.fonts.ready)
    assert.equal(await page.locator('h1').count(), 1)
    for (const w of widths) {
      await page.setViewportSize({ width: w, height: w < 700 ? 844 : 900 })
      const bad = await page.evaluate(() => {
        const overflow = []
        if (document.documentElement.scrollWidth > innerWidth) overflow.push('page')
        for (const el of document.querySelectorAll(
          'h1,h2,h3,.card,.input,.place,.wrap,.hero-copy,.main-nav,.section-top,.bar,.plan,.controls',
        )) {
          if (el.scrollWidth > el.clientWidth + 3 && el.clientWidth)
            overflow.push(el.className || el.tagName)
        }
        return overflow
      })
      check(!bad.length, `${id} ${w}px débordement ${bad}`)
      if ([390, 1440].includes(w)) {
        if (screenshots.includes(id)) {
          await loadImages()
          await page.screenshot({ path: `reports/${id}-${w}.png`, fullPage: true })
        }
        await scan(id + '-' + w)
      }
    }
    await loadImages()
  }
  for (const [name, source] of html.filter(([, doc]) => doc.includes('http-equiv="refresh"'))) {
    const target = source.match(/0;url=([^"]+)/)[1]
    await page.goto(base + 'Site-JO28/' + name)
    await page.waitForURL('**/' + target)
  }
  assert.equal((await fetch(base + 'Site-JO28/abc/missing')).status, 404)
  await page.goto(base + 'apercu.html')
  const preview = page.frameLocator('iframe')
  assert.equal(await preview.locator('h1').textContent(), 'Paris 2024')
  await page.locator('#format').selectOption('320,640')
  assert.equal(await preview.locator('body').evaluate((el) => el.clientWidth), 320)
  await page.setViewportSize({ width: 1440, height: 940 })
  await page.goto(base)
  await page.locator('.main-nav summary').first().click()
  assert.ok(await page.locator('.dropdown[open]').isVisible())
  await page.keyboard.press('Escape')
  assert.equal(await page.locator('.dropdown[open]').count(), 0)
  await page.locator('.controls [data-move="1"]').click()
  assert.equal(await page.locator('.hero h1').innerText(), 'NANTERRE')
  await page.keyboard.press('ArrowLeft')
  assert.equal(await page.locator('.hero h1').innerText(), 'PARIS 2024')
  await page.locator('[data-save="natation"]').click()
  await page.reload()
  await page.locator('[data-open="favorites"]').click()
  await scan('favoris')
  await page.locator('#favorites [data-save="natation"]').click()
  assert.equal(await page.locator('#favorites a').count(), 0)
  await page.keyboard.press('Escape')
  await page.keyboard.press('/')
  await page.locator('#search input').fill('leon marchand')
  await scan('recherche')
  await page.locator('#search a[href="natation.html"]').click()
  await page.waitForURL('**/natation.html')
  await go('disciplines')
  await page.locator('select').selectOption('count')
  assert.equal(
    await page
      .locator('.sports h3')
      .first()
      .textContent()
      .then((s) => s.trim()),
    'Sports aquatiques',
  )
  await page.locator('.input input').first().fill('equitation')
  assert.ok((await page.locator('.sports li:visible').count()) > 0)
  await page.locator('.input input').first().fill('zzzzz')
  assert.equal(await page.locator('.sports li:visible').count(), 0)
  await page.locator('.input input').first().fill('')
  assert.equal(await page.locator('.sports li:visible').count(), 32)
  await go('evenements')
  await page.locator('[data-filter=Basketball]').click()
  assert.equal(await page.locator('.timeline li:visible').count(), 2)
  await go('galerie')
  assert.equal(await page.locator('.gallery a').count(), 17)
  await page.locator('[data-filter=Terrain]').click()
  assert.equal(await page.locator('.gallery a:visible').count(), 5)
  await page.locator('.gallery a:visible').first().click()
  await page.keyboard.press('ArrowLeft')
  assert.match(await page.locator('.viewer strong').textContent(), /5\/5/)
  await scan('visionneuse')
  await page.keyboard.press('Escape')
  assert.ok(await page.locator('.viewer').isHidden())
  await page.locator('[data-photo=place]').click()
  await page.locator('.viewer a').click()
  await page.waitForURL('**/terrain.html#photo-place')
  await page.locator('#photo-place aside a[href="sources.html#airparif"]').waitFor()
  for (const [i, entry] of teamImages.slice(0, 5).entries()) {
    const item = page.locator('.entry').nth(i)
    assert.equal(await item.locator('a[data-photo]').getAttribute('data-photo'), entry.id)
    assert.equal(await item.locator('blockquote p').innerHTML(), originals[i])
  }
  await page.locator('#photo-place a[data-photo]').click()
  await page.keyboard.press('ArrowRight')
  assert.match(await page.locator('.viewer strong').textContent(), /4\/5/)
  await page.locator('.viewer a').click()
  await page.waitForURL('**/terrain.html#photo-village')
  await page.keyboard.press('/')
  await page.locator('#search input').fill('champignons')
  await page.locator('#search a[href="terrain.html#photo-place"]').click()
  await page.waitForURL('**/terrain.html#photo-place')
  await go('impact-local')
  assert.equal(await page.locator('#dossier [data-photo]').count(), 5)
  await page.setViewportSize({ width: 375, height: 720 })
  await page.locator('[data-open=menu]').click()
  await scan('menu')
  await page.locator('#menu [href="transports.html"]').click()
  await page.waitForURL('**/transports.html')
  await writeFile('reports/axe.json', JSON.stringify(scans, null, 2))
  console.log(
    `${Object.keys(pages).length} pages × ${widths.length} largeurs · ${scans.length} analyses axe · navigation, filtres, galerie, favoris et recherche`,
  )
})
if (failures.length) {
  console.error(failures.length + ' anomalies', failures.slice(0, 60))
  process.exitCode = 1
} else console.log('Contrôles réussis')
