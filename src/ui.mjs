import { pages, sections } from './content.mjs'
import { photos, sources } from './references.mjs'

const paths = {
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  back: 'M20 12H4m7-7-7 7 7 7',
  up: 'M12 20V4m-7 7 7-7 7 7',
  down: 'M6 9l6 6 6-6',
  external: 'M5 19 19 5M6 5h13v13',
  search: 'M17.5 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM16 16l5 5',
  save: 'M6 3.5h12a1 1 0 0 1 1 1V21l-7-4.5L5 21V4.5a1 1 0 0 1 1-1Z',
  close: 'M5 5l14 14M19 5 5 19',
  menu: 'M3 6h18M3 12h18M3 18h18',
  pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  expand: 'M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6',
  book: 'M12 6c-3-2-6-2-10-2v14q6 0 10 2 4-2 10-2V4q-6 0-10 2v14',
}
export const icon = (id, size = 22) =>
  `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[id]}"/></svg>`

export const flame = `<svg aria-hidden="true" viewBox="0 0 40 52" fill="#ffce55" width="36" height="48">
  <path d="M17 51C-6 42 1 23 14 14q-4 9-1 13C15 16 27 12 23 0c19 15-3 27-6 36-2 5-2 11 0 15Z"/>
  <path d="M21 51C14 37 35 29 34 17c10 18 2 30-13 34Z"/>
</svg>`
export const rings = `<svg class="rings" aria-hidden="true" viewBox="0 0 112 54" fill="none" stroke="currentColor" stroke-width="3.3">
  ${[
    [18, 18],
    [56, 18],
    [94, 18],
    [37, 36],
    [75, 36],
  ]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="16"/>`)
    .join('')}</svg>`
export const brand = `<a class="brand" href="index.html">${flame}<span>Paris 2024 <small>Rétrospective</small></span><span class="sr">Accueil</span></a>`
export const stripes =
  '<span class="stripes" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>'
export const link = (id, label, cls = 'text-link') =>
  `<a href="${id}.html" class="${cls}">${label || pages[id].title} ${icon('arrow', 20)}</a>`
export const control = (type, label, attrs = '') =>
  `<button type="button" class="round" aria-label="${label}" ${attrs}>${icon(type)}</button>`
export const photoInfo = (id) => photos.find((row) => row[0] === id)
export const dimensions = new Map()
export function image(id, sizes, priority = false, alt = photoInfo(id)?.[2] || '') {
  const { width, height, widths } = dimensions.get(id)
  const set = widths.map((w) => `images/${id}-${w}.webp ${w}w`).join(', ')
  return `<img src="images/${id}-${width}.webp" srcset="${set}" sizes="${sizes}" width="${width}" height="${height}" alt="${alt}" ${priority ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`
}
export function navLink(id, current) {
  const label =
    {
      disciplines: 'Tous les sports',
      heritage: 'Après les Jeux',
      terrain: 'Terrain',
      galerie: 'Galerie',
      sources: 'Sources',
    }[id] || pages[id].title
  return `<a href="${id}.html"${id === current ? ' aria-current="page"' : ''}>${label}</a>`
}
function header(current) {
  const groups = Object.entries(sections)
  return `<header class="masthead">
    <div class="wrap bar">${brand}
      <nav class="main-nav" aria-label="Navigation principale">
        ${navLink('index', current)}
        ${groups
          .slice(0, 3)
          .map(
            ([title, ids]) => `<details class="dropdown">
          <summary class="${ids.includes(current) ? 'active' : ''}">${title} ${icon('down', 15)}</summary>
          <div>${ids.map((id) => navLink(id, current)).join('')}</div>
        </details>`,
          )
          .join('')}
        ${sections.Archives.map((id) => navLink(id, current)).join('')}
      </nav>
      <div class="tools js">
        ${control('search', 'Rechercher', 'data-open="search"')}
        <button class="my-list" data-open="favorites" aria-label="Mes favoris">${icon('save', 20)}<span>Favoris</span><b hidden></b></button>
        ${control('menu', 'Ouvrir le menu', 'data-open="menu"')}
      </div>
      <a class="no-js" href="#plan">Menu</a>
    </div>
  </header>`
}

function plan(current) {
  return Object.entries(sections)
    .map(
      ([title, ids]) =>
        `<div><strong>${title}</strong>${ids.map((id) => navLink(id, current)).join('')}</div>`,
    )
    .join('')
}
function dialogs(current) {
  return ['menu', 'search', 'favorites']
    .map(
      (id, i) => `<dialog class="panel" id="${id}" aria-labelledby="${id}-title">
    <div class="panel-top"><h2 id="${id}-title">${['Menu', 'Rechercher', 'Mes favoris'][i]}</h2>${control('close', 'Fermer', 'data-close')}</div>
    ${
      [
        `<nav class="plan" aria-label="Menu mobile">${navLink('index', current)}${plan(current)}</nav>`,
        `<label class="input">${icon('search')}<input type="search" autofocus placeholder="Sport, athlète, lieu…" aria-label="Rechercher sur le site"></label>
        <p role="status"></p><div class="results"></div>`,
        '<p role="status"></p><div class="results"></div>',
      ][i]
    }
  </dialog>`,
    )
    .join('')
}

export function save(id) {
  return `<button type="button" class="round save js" data-save="${id}" aria-pressed="false" aria-label="Favori, ${pages[id].title}" title="Ajouter aux favoris">${icon('save', 20)}</button>`
}
export function references(ids) {
  return `<aside class="refs" aria-label="Références">
    <strong>${icon('book', 19)} Sources</strong>
    ${ids.map((id) => `<a href="sources.html#${id}">${sources[id][0]}${ids.some((other) => other !== id && sources[other][0] === sources[id][0]) ? ' · ' + sources[id][1] : ''}${icon('external', 14)}</a>`).join('')}
  </aside>`
}
export function layout(current, body) {
  const home = current === 'index'
  const { title, intro } = pages[current]
  const fullTitle = home
    ? 'Paris 2024 — Rétrospective des Jeux olympiques'
    : `${title} | Paris 2024, rétrospective`
  return `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${fullTitle}</title>
  <meta name="description" content="${intro}">
  <meta name="theme-color" content="#081631">
  <meta property="og:title" content="${fullTitle}">
  <meta property="og:description" content="${intro}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="fr_FR">
  <link rel="icon" href="flamme.svg" type="image/svg+xml">
  ${home ? '<link rel="preload" href="images/seine-mobile.avif" as="image" media="(max-width: 700px)" type="image/avif" fetchpriority="high">' : ''}
  <link rel="preload" href="anton.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="dm.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="site.css">
  <script defer src="site.js"></script>
</head>
<body class="${home ? 'home' : 'inner'}" id="haut">
  <a class="skip" href="#contenu">Aller au contenu</a>
  ${header(current)}
  <main id="contenu">${body}</main>
  <footer>
    <div class="wrap">
      <div class="end"><div>${brand}<p>Projet collectif de BUT Informatique<br>Site indépendant et non officiel.</p><a class="project-credit" href="sources.html#projet">L’équipe et la refonte ${icon('arrow', 16)}</a></div>
        <nav class="plan" id="plan" aria-label="Plan du site">${plan(current)}</nav>
      </div>
      <div class="footnote"><a href="sources.html#credits">Crédits photos et illustrations</a><a href="#haut">Haut de page ${icon('up', 17)}</a></div>
    </div>
  </footer>
  ${dialogs(current)}
  <div class="toast" role="status"></div>
</body></html>`
}
