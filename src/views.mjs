import { pages, stories, slides, events } from './content.mjs'
import { sports, portraits } from './sports.mjs'
import { sources, photos, originals, licences } from './references.mjs'
import { fieldwork, fieldPhoto, impactPhotos, creditFor } from './terrain.mjs'
import {
  dimensions,
  image,
  icon,
  rings,
  stripes,
  control,
  link,
  references,
  photoInfo,
  save,
} from './ui.mjs'

const gridSize = '(max-width: 800px) 45vw, (max-width: 1500px) 22vw, 350px'
const heading = (title, action = '') =>
  `<div class="section-top"><h2>${stripes}${title}</h2>${action}</div>`
const cards = (ids) =>
  `<div class="cards">${ids
    .map((id) => {
      const { title, photo } = pages[id]
      const poster = id in portraits
      return `<article class="card">
    <a href="${id}.html">
      ${image(poster ? id : photo, gridSize, false, '')}
      <h3>${title} ${icon('external', 23)}</h3>
    </a>
    ${save(id)}
  </article>`
    })
    .join('')}</div>`

function featured(home) {
  return `<section class="wrap block" id="selection">
    ${heading(home ? 'Disciplines à la une' : 'Temps forts', home ? link('disciplines', 'Toutes les disciplines') : '')}
    ${cards(Object.keys(portraits))}
    <a class="credit" href="sources.html#credits">Illustrations des disciplines générées par IA</a>
  </section>`
}

function hero() {
  const [id, title, date, intro, cta, page, place] = slides[0]
  const next = slides
    .slice(1)
    .map(([id, ...copy]) => ({ html: image(id, '100vw', true, ''), copy }))
  return `<section class="hero" aria-label="À la une" aria-roledescription="carrousel">
    <div class="scene" data-image="${id}"><picture>
      <source media="(max-width: 700px)" type="image/avif" srcset="images/seine-mobile.avif">
      <source media="(max-width: 700px)" srcset="images/seine-mobile.webp">
      ${image(id, '(max-width: 1100px) 1180px, 100vw', true, 'Illustration générée par IA de la tour Eiffel illuminée au-dessus de la Seine.')}
    </picture></div>
    <div class="wrap cover">
      <div class="hero-copy" aria-live="polite" aria-atomic="true">
        <div class="date">${rings}<span>${date}</span></div>
        <h1>${title}</h1>
        <p>${intro}</p>
        <div class="cover-links">${link(page, cta, 'button')}
        <a class="terrain-link" href="terrain.html">${icon('book', 20)} <span>Carnet de terrain</span></a></div>
      </div>
      <div class="hero-foot">
        <div class="controls js">
          ${control('back', 'Diapositive précédente', 'data-move="-1"')}
          ${control('arrow', 'Diapositive suivante', 'data-move="1"')}
          <span class="counter"><b>01</b><i></i>04</span>
        </div>
        <a class="location" href="sources.html#credits">${icon('pin', 17)}<span>${place}</span><small>Illustration IA</small></a>
      </div>
    </div>
    <script type="application/json" id="slides">${JSON.stringify(next)}</script>
  </section>`
}

function stats() {
  const numbers = [
    ['32', 'sports', 'programme'],
    ['329', 'épreuves', 'programme'],
    ['10 813', 'athlètes', 'dossier'],
    ['64', 'médailles françaises', 'france'],
  ]
  return `<section class="numbers"><div class="wrap">
    <h2>Les Jeux<br> en chiffres</h2>
    ${numbers.map(([n, label, id]) => `<a href="sources.html#${id}"><strong>${n}</strong>${label}</a>`).join('')}
  </div></section>`
}
const discovery = (ids, title = 'À découvrir aussi') =>
  `<section class="wrap block">${heading(title)}${cards(ids)}</section>`
function home() {
  return (
    hero() +
    featured(true) +
    stats() +
    `<section class="wrap block dispatch">
      <div>
        <span class="label">Projet collectif · BUT Informatique</span>
        <h2>Sur le terrain</h2>
        <p>Que reste-t-il des Jeux au pied des immeubles ? Notre équipe a photographié le quartier du Village et commenté cinq scènes, de l’annonce de location à la banderole des riverains.</p>
        ${link('terrain', 'Ouvrir le carnet de terrain', 'button')}
      </div>
      <div class="contact-sheet">
        ${['quartier', 'village', 'route'].map((id) => `<a href="terrain.html#photo-${id}" aria-label="Photo 0${fieldPhoto(id).number} · ${fieldPhoto(id).title}">${image(id, '(max-width:800px) 30vw, 18vw', false, '')}<span>0${fieldPhoto(id).number}</span></a>`).join('')}
      </div>
    </section>` +
    `<section class="wrap block">
    ${heading('Les temps forts', link('evenements', 'Tous les événements'))}
    <div class="highlights">${[events[0], events[3], events[5]]
      .map(
        ([date, type, title, , photo, id], i) => `
      <a href="${i ? id + '.html' : 'evenements.html#jour-0'}">
        <div>${image(photo, '(max-width:700px) 90vw, 31vw', false, '')}</div>
        <span class="label">${date} · ${type}</span>
        <h3>${title} ${icon('arrow')}</h3>
      </a>`,
      )
      .join('')}</div></section>` +
    discovery(
      ['infrastructures', 'transports', 'heritage', 'impact-local'],
      'La ville après les Jeux',
    )
  )
}

function pageIntro(id) {
  const { title, intro } = pages[id]
  return `<div class="intro"><div class="wrap">
    <a class="eyebrow" href="index.html">${icon('back', 17)} Accueil</a>
    <h1>${title}</h1><p>${intro}</p>
  </div></div>`
}
function filters(labels) {
  return `<div class="filters js" role="group" aria-label="Filtrer par thème">
    ${['Tout', ...new Set(labels)].map((s, i) => `<button data-filter="${s}" aria-pressed="${!i}">${s}</button>`).join('')}
  </div><span class="sr" role="status" id="filtered"></span>`
}
function chronology() {
  return (
    pageIntro('evenements') +
    `<div class="wrap block">
    ${filters(events.map((x) => x[1]))}
    <ol class="timeline">
    ${events
      .map(
        ([date, type, title, description, photo, id], i) => `
      <li id="jour-${i}" data-category="${type}">
        <div class="day">${date}</div>
        <div><span class="label">${type}</span><h2>${title}</h2><p>${description}</p>${link(id)}</div>
        ${photo ? image(photo, '(max-width:700px) 85vw, 26vw', i === 0) : '<div class="score">66 – 67<small>France · États-Unis</small></div>'}
      </li>`,
      )
      .join('')}
    </ol>
    ${references(['ouverture', 'vasque', 'nage', 'gym', 'course', 'hommes', 'femmes', 'bilan'])}
  </div>` +
    stats()
  )
}

function disciplines() {
  return (
    pageIntro('disciplines') +
    featured(false) +
    `<section class="catalog"><div class="wrap block">
    ${heading('Les 32 sports')}
    <div class="catalog-tools js">
      <label class="input">${icon('search')}<input type="search" aria-label="Chercher un sport ou une discipline" placeholder="Chercher un sport ou une discipline"></label>
      <label>Trier par <select aria-label="Trier les sports"><option value="az">Nom</option><option value="count">Nombre d’épreuves</option></select></label>
    </div>
    <p role="status" class="summary">32 sports · 329 épreuves</p>
    <ul class="sports">${sports
      .map(
        (
          [name, count, group, detail, id],
          i,
        ) => `<li data-count="${count}" data-group="${group}" data-index="${i}" id="sport-${i}">
      <div><h3>${id ? `<a href="${id}.html">${name} ${icon('external', 17)}</a>` : name}</h3>
      <p>${detail}</p></div><strong>${count}<span>épreuves</span></strong>
    </li>`,
      )
      .join('')}</ul>
    ${references(['programme'])}
  </div></section>`
  )
}

function figure(id, priority = false) {
  const [, title, , , credit] = photoInfo(id)
  const field = fieldPhoto(id)
  return `<figure>${image(id, '(max-width:800px) 94vw, (max-width:1500px) 48vw, 720px', priority)}
    <figcaption>${title} · ${field ? `<a href="terrain.html#photo-${id}">Lire le commentaire de l’équipe</a>` : `<a href="sources.html#photo-${id}">${credit}</a>`}</figcaption></figure>`
}
function story(id) {
  const { title, intro, date, location, photo, stat, unit, sections, refs, figures } = stories[id]
  const related = Object.keys(stories).filter((k) => k !== id)
  const start = Object.keys(stories).indexOf(id)
  return `<article>
    <header class="story-top"><div class="wrap">
      <div>
        <div class="eyebrow">${id in portraits ? '<a href="disciplines.html">Disciplines</a>' : '<a href="index.html">Accueil</a>'} / ${id === 'impact-local' ? '<a href="terrain.html">Carnet de terrain</a>' : date}</div>
        <h1>${title}</h1><p>${intro}</p>
        <div class="place">${icon('pin', 18)} ${location} ${save(id)}</div>
      </div>
      ${figure(photo, true)}
    </div></header>
    <div class="wrap reading block">
      <aside class="fact">${stripes}<strong>${stat}</strong>${unit}</aside>
      <div>${sections
        .map(
          ([heading, body, media], i) => `<section>
        <h2>${heading}</h2><p>${body}</p>
        ${media ? figure(media) : ''}
        ${i === 1 && figures ? `<div class="chart">${figures.map(([label, n]) => `<div>${label}<b>${n} %</b><span style="--value:${n}%"></span></div>`).join('')}</div>` : ''}
      </section>`,
        )
        .join('')}
      ${id === 'environnement' ? '<a class="text-link" href="terrain.html#photo-place">Comparer la photo et l’étude d’Airparif →</a>' : ''}
      ${references(refs)}</div>
    </div>
    ${id === 'impact-local' ? impactSection() : ''}
  </article><div class="catalog">${discovery([...related.slice(start), ...related.slice(0, start)].slice(0, 4))}</div>`
}

function gallery() {
  return (
    pageIntro('galerie') +
    `<div class="wrap block">
    <div class="gallery-head">${filters(photos.map((row) => row[3]))}
    ${link('terrain', 'Lire les cinq commentaires')}</div>
    ${photoGrid(photos)}
    ${viewer()}
  </div>`
  )
}

function bibliography() {
  return (
    pageIntro('sources') +
    `<div class="wrap block bibliography">
    <section id="projet">
      ${heading('Le projet et son équipe')}
      <div class="contributions">
        <div>
          <h3>Le travail collectif de BUT Informatique</h3>
          <p>Notre équipe a conçu un premier site en HTML et CSS pour faire découvrir les Jeux au grand public. Nous avons présenté la natation, la gymnastique et le basketball, étudié les sites et les enjeux urbains, puis documenté notre visite en images.</p>
          <p>Les cinq photographies et les commentaires de l’équipe sont reproduits dans l’ordre du projet initial. Les cinq images du dossier Impact sont également conservées.</p>
          ${link('terrain', 'Consulter le carnet de terrain')}
        </div>
        <div>
          <h3>Les ajouts de la refonte</h3>
          <p>La refonte réalisée avec l’aide de Codex a renouvelé l’identité visuelle et le code. Elle a ajouté la recherche, les favoris, la visionneuse, la chronologie, l’athlétisme et le répertoire des 32 sports.</p>
          <p>Les textes de synthèse ont été réécrits et les résultats actualisés. Dans le carnet, chaque note de la refonte est séparée du commentaire initial. Les illustrations générées sont identifiées.</p>
          <a class="text-link" href="#credits">Voir les crédits visuels ${icon('down', 16)}</a>
        </div>
      </div>
    </section>
    ${heading('Références')}
    <p>Les résultats suivent les feuilles des fédérations. Les chiffres concernent les Jeux olympiques, sauf mention des deux Jeux. Les dates des photos peuvent différer de celles des récits qu’elles accompagnent.</p>
    <ul>${Object.entries(sources)
      .map(
        ([id, [agency, label, url]]) =>
          `<li id="${id}"><a href="${url}"><strong>${agency}</strong><span>${label}</span>${icon('external', 20)}</a></li>`,
      )
      .join('')}</ul>
    <div id="credits">${heading('Crédits visuels')}</div>
    <p>La vue de la Seine avec le feu d’artifice et les quatre portraits sportifs sont des illustrations générées par IA. Les athlètes représentés sur ces couvertures sont fictifs. La galerie contient exclusivement des photographies.</p>
    <p>Les dix premières images proviennent du site de BUT Informatique. Les sept photos de Wikimedia Commons ajoutées à la refonte ont été redimensionnées, converties en WebP et recadrées à l’affichage. Les versions adaptées restent sous les licences indiquées.</p>
    <ul>${photos
      .map(
        ([id, title, , , author, licence]) => `<li id="photo-${id}"><div>
      ${author ? `<a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(originals[id].replaceAll(' ', '_'))}">${title} ${icon('external', 15)}</a>` : `<strong>${title}</strong>`}
      <span>${author || creditFor(id)}</span>${licence ? `<a href="${licences[licence]}">${licence}</a>` : fieldPhoto(id) ? `<a href="terrain.html#photo-${id}">Commentaire</a>` : '<a href="impact-local.html#dossier">Dossier</a>'}
    </div></li>`,
      )
      .join('')}</ul>
    <p>Typographies locales sous licence OFL · <a href="anton-LICENSE.txt">Anton</a> et <a href="dm-LICENSE.txt">DM Sans</a>.</p>
  </div>`
  )
}

const views = {
  terrain: notebook,
  index: home,
  evenements: chronology,
  disciplines,
  galerie: gallery,
  sources: bibliography,
}
export const view = (id) => views[id]?.() ?? story(id)

function enlarge(id) {
  return `href="images/${id}-${dimensions.get(id).width}.webp" data-photo="${id}" data-title="${photoInfo(id)[1]}"${fieldPhoto(id) ? ' data-entry' : ''}`
}
function photoGrid(rows, priority = true) {
  return `<div class="gallery">
    ${rows
      .map(
        ([id, title, , cat], i) => `<a ${enlarge(id)} data-category="${cat}">
      ${image(id, '(max-width:700px) 90vw, (max-width:990px) 45vw, 31vw', priority && i === 0)}
      <span>${title} ${icon('expand', 17)}</span>
      ${fieldPhoto(id) ? `<small>Terrain · 0${fieldPhoto(id).number}</small>` : cat === 'Impact' ? '<small>Dossier Impact</small>' : ''}
    </a>`,
      )
      .join('')}
  </div>`
}
function viewer() {
  return `<dialog class="viewer" aria-label="Visionneuse photo">
    ${control('close', 'Fermer', 'data-close')}
    <img alt="">
    <div class="viewer-bar">${control('back', 'Photo précédente', 'data-move="-1"')}
      <div aria-live="polite"><strong></strong><a>Crédit photo</a></div>
      ${control('arrow', 'Photo suivante', 'data-move="1"')}
    </div>
  </dialog>`
}
function impactSection() {
  return `<section class="wrap block dossier" id="dossier">
    ${heading('Le dossier de l’équipe', link('terrain', 'Retrouver le carnet'))}
    <p>Ces cinq vues accompagnaient l’étude de Saint-Denis dans notre premier site. La dernière, classée à l’époque sous la rubrique « Piscine », montre surtout les voies d’accès et le Stade de France à l’arrière-plan.</p>
    ${photoGrid(
      impactPhotos.map(({ id }) => photoInfo(id)),
      false,
    )}
    ${viewer()}
  </section>`
}
function notebook() {
  return `<header class="intro notebook-head">
    <div class="wrap">
      <a class="eyebrow" href="sources.html#projet">${icon('book', 19)} Projet collectif · BUT Informatique</a>
      <h1>${pages.terrain.title}</h1>
      <p>${pages.terrain.intro}</p>
    </div>
  </header>
  <div class="wrap notebook">
    <nav class="tabs" aria-label="Accès direct aux cinq photos">
      ${fieldwork.map(({ id, number, title }) => `<a href="#photo-${id}"><b>0${number}</b><span>${title}</span></a>`).join('')}
    </nav>
    ${fieldwork
      .map(
        ({ id, number, title, comment, context, source, related }, i) => `
      <article id="photo-${id}" class="entry" aria-labelledby="titre-${id}">
        <figure>
          <a ${enlarge(id)} aria-label="Agrandir la photo ${number} · ${title}">
            ${image(id, '(max-width:800px) 90vw,(max-width:1400px) 40vw,540px', i === 0)}
            <span>${icon('expand', 19)}</span>
          </a>
          <figcaption>Photo ${number} sur 5 · Équipe de BUT Informatique</figcaption>
        </figure>
        <div class="entry-body">
          <div class="label">${stripes} Commentaire original de l’équipe</div>
          <h2 id="titre-${id}">${title}</h2>
          <blockquote><p><strong>Photo ${number} :</strong> ${comment}</p></blockquote>
          <aside>
            <h3>Note de la refonte</h3>
            <p>${context}</p>
            ${source ? `<a href="sources.html#${source}">${sources[source][0]} ${icon('external', 15)}</a>` : ''}
          </aside>
          <div class="entry-links">${link(related)} ${i === 4 ? '<a href="#haut">Haut de page ' + icon('up', 17) + '</a>' : `<a href="#photo-${fieldwork[i + 1].id}">Photo suivante ${icon('down', 17)}</a>`}</div>
        </div>
      </article>`,
      )
      .join('')}
    <div class="notebook-end">
      <a class="text-link" href="impact-local.html#dossier">Le dossier Impact de l’équipe ${icon('arrow')}</a>
      ${link('galerie', 'Toute la galerie', 'button')}
    </div>
  </div>
  ${viewer()}`
}
