import { copyFile, mkdir, readdir, stat, writeFile } from 'node:fs/promises'
import { build } from 'esbuild'
import sharp from 'sharp'
import { pages } from '../src/content.mjs'
import { sports } from '../src/sports.mjs'
import { archive, teamImages, fieldwork } from '../src/terrain.mjs'
import { dimensions, flame, layout } from '../src/ui.mjs'
import { view } from '../src/views.mjs'

await mkdir('dist/images', { recursive: true })
const write = (file, contents) => writeFile('dist/' + file, contents)
async function prepareImage({ name, source, originalPhoto }) {
  const { autoOrient: size } = await sharp(source).metadata()
  const width = originalPhoto ? Math.min(1600, size.width) : size.width
  const height = Math.round((width * size.height) / size.width)
  const widths = [...[420, 760, 1120, 1500].filter((w) => w < width * 0.9), width]
  dimensions.set(name, { width, height, widths })
  const original = await stat(source)
  for (const w of widths) {
    const target = `dist/images/${name}-${w}.webp`
    const cached = await stat(target).catch(() => null)
    if (
      cached &&
      cached.mtimeMs > original.mtimeMs &&
      cached.mtimeMs > (await stat(import.meta.filename)).mtimeMs
    )
      continue
    if (w === width && !originalPhoto) await copyFile(source, target)
    else
      await sharp(source)
        .autoOrient()
        .resize(w)
        .webp({
          quality: originalPhoto && w === width ? 86 : name === 'seine' ? 82 : w <= 420 ? 69 : 75,
        })
        .toFile(target)
  }
}
const files = (await readdir('src/images'))
  .filter((file) => file.endsWith('.webp'))
  .map((file) => ({ name: file.split('.')[0], source: 'src/images/' + file }))
files.push(
  ...teamImages.map(({ id, file }) => ({ name: id, source: archive + file, originalPhoto: true })),
)
if (new Set(files.map((item) => item.name)).size !== files.length)
  throw Error('Identifiant d’image en double')
// Conserver la tour dans le cadre étroit des écrans mobiles.
const mobile = sharp('src/images/seine.webp')
  .extract({ left: 770, top: 0, width: 880, height: 836 })
  .resize(760)
await mobile.clone().webp({ quality: 78 }).toFile('dist/images/seine-mobile.webp')
await mobile.avif({ quality: 54, effort: 5 }).toFile('dist/images/seine-mobile.avif')
for (let i = 0; i < files.length; i += 4) await Promise.all(files.slice(i, i + 4).map(prepareImage))
for (const [family, pkg, font] of [
  ['anton', '@fontsource/anton', 'anton-latin-400-normal'],
  ['dm', '@fontsource-variable/dm-sans', 'dm-sans-latin-wght-normal'],
]) {
  const path = 'node_modules/' + pkg
  await copyFile(path + '/files/' + font + '.woff2', 'dist/' + family + '.woff2')
  await copyFile(path + '/LICENSE', 'dist/' + family + '-LICENSE.txt')
}
await write('flamme.svg', flame.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '))
await write('.nojekyll', '')
const searchIndex = [
  ...Object.entries(pages).map(([id, { title, intro, sections = [], location = '' }]) => [
    id,
    title,
    intro,
    location + ' ' + sections.flat().join(' '),
  ]),
  ...fieldwork.map(({ id, number, title, comment, context }) => [
    'terrain#photo-' + id,
    title,
    'Carnet de terrain · Photo ' + number + ' · Commentaire de l’équipe',
    comment + ' ' + context,
  ]),
  ...sports
    .filter((row) => !row[4])
    .map(([title, count, group, detail]) => [
      'disciplines#sport-' + sports.findIndex((row) => row[0] === title),
      title,
      detail,
      group,
    ]),
]
await build({
  entryPoints: ['src/site.js', 'src/site.css'],
  outdir: 'dist',
  minify: true,
  target: 'es2020',
  define: { SEARCH_INDEX: JSON.stringify(searchIndex) },
  legalComments: 'none',
})
for (const id of Object.keys(pages)) await write(id + '.html', layout(id, view(id)))

const aliases = {
  Événements: 'evenements',
  Photos: 'terrain',
  Impact: 'impact-local',
  annexe: 'sources',
  conservation: 'heritage',
  reseau: 'transports',
  billet: 'billetterie',
  gym: 'gymnastique',
  basket: 'basketball',
}
for (const [old, id] of Object.entries(aliases)) {
  await write(
    old + '.html',
    `<!doctype html><html lang="fr"><meta charset="utf-8"><title>${pages[id].title}</title><link rel="icon" href="flamme.svg" type="image/svg+xml"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${id}.html"><a href="${id}.html">${pages[id].title}</a></html>`,
  )
}
// Le 404 de Pages peut être servi à plusieurs niveaux de profondeur.
await write(
  '404.html',
  `<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Page introuvable | Paris 2024</title><link rel="icon" href="/Site-JO28/flamme.svg" type="image/svg+xml"><style>body{display:grid;place-items:center;min-height:100vh;margin:0;background:#081631;color:white;font:18px system-ui;text-align:center}h1{font-size:clamp(2rem,7vw,5rem);margin:.35em}a{color:#ffce55}</style>
<main>${flame}<p>PARIS 2024 · 404</p><h1>Page introuvable</h1><a href="/Site-JO28/">Retour à l’accueil</a></main></html>`,
)
console.log(
  `${Object.keys(pages).length} pages, ${files.length} images et leurs variantes dans dist/`,
)
