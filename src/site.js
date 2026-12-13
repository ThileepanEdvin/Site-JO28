// SEARCH_INDEX est injecté au build. Aucun service externe ni suivi de navigation.
const $ = (selector, root = document) => root.querySelector(selector)
const all = (selector, root = document) => [...root.querySelectorAll(selector)]
const normalize = (str) =>
  str.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[-’']/g, ' ')
const matches = (text, query) =>
  normalize(query)
    .trim()
    .split(/\s+/)
    .every((word) => normalize(text).includes(word))
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const index = SEARCH_INDEX
const drops = all('.dropdown')
function closeMenus(except) {
  for (const menu of drops) if (menu !== except) menu.open = false
}
for (const menu of drops)
  menu.addEventListener('toggle', () => {
    if (menu.open) closeMenus(menu)
  })
for (const action of ['click', 'focusin']) {
  document.addEventListener(action, (event) => closeMenus(event.target.closest('.dropdown')))
}
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    $('.dropdown[open] summary')?.focus()
    closeMenus()
  }
  if (event.key === '/' && !$('dialog[open]') && !event.target.matches('input,select,textarea')) {
    event.preventDefault()
    $('[data-open="search"]').click()
  }
})
for (const modal of all('dialog')) {
  modal.addEventListener('click', (event) => {
    if (event.target === modal || event.target.closest('[data-close],a')) modal.close()
  })
}
for (const button of all('[data-open]')) {
  button.onclick = () => {
    const id = button.dataset.open
    if (id === 'search') {
      search.value = ''
      runSearch()
    }
    if (id === 'favorites') showFavorites()
    const modal = $('#' + id)
    modal.showModal()
    modal.scrollTop = 0
  }
}

const key = 'paris24:favoris:v1'
let saved = new Set()
function readSaved() {
  try {
    const raw = JSON.parse(localStorage.getItem(key) || '[]')
    if (Array.isArray(raw)) saved = new Set(raw.filter((id) => index.some((row) => row[0] === id)))
  } catch {
    /* Mode privé, mémoire de la page uniquement. */
  }
}
function refreshSaved() {
  const count = $('.my-list b')
  count.hidden = !saved.size
  count.textContent = saved.size
  for (const button of all('[data-save]')) {
    const active = saved.has(button.dataset.save)
    button.setAttribute('aria-pressed', active)
    button.title = active ? 'Retirer des favoris' : 'Ajouter aux favoris'
  }
}
function results(el, rows) {
  const slot = $('.results', el)
  slot.replaceChildren()
  for (const [id, title, desc] of rows) {
    const [page, hash] = id.split('#')
    const li = document.createElement('div')
    const a = document.createElement('a')
    a.href = page + '.html' + (hash ? '#' + hash : '')
    const heading = document.createElement('strong')
    heading.textContent = title
    a.append(heading, desc)
    li.append(a)
    if (!hash) {
      const button = document.createElement('button')
      button.type = 'button'
      button.className = 'save round'
      button.dataset.save = id
      button.setAttribute('aria-label', 'Favori, ' + title)
      button.append($('.my-list svg').cloneNode(true))
      li.append(button)
    }
    slot.append(li)
  }
  refreshSaved()
}
function showFavorites() {
  const dialog = $('#favorites')
  $('[role="status"]', dialog).textContent = saved.size
    ? 'Votre sélection sur cet appareil.'
    : 'Aucun favori. Utilisez le marque-page des rubriques ou de la recherche pour en ajouter.'
  results(
    dialog,
    index.filter((row) => saved.has(row[0])),
  )
}
let timeout
document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-save]')
  if (!button) return
  const id = button.dataset.save
  const active = saved.has(id)
  if (active) saved.delete(id)
  else saved.add(id)
  let info = active ? 'Retiré des favoris' : 'Ajouté aux favoris'
  try {
    localStorage.setItem(key, JSON.stringify([...saved]))
  } catch {
    info = 'Stockage bloqué. Sélection temporaire.'
  }
  if (button.closest('#favorites')) {
    const pos = all('#favorites [data-save]').indexOf(button)
    showFavorites()
    const next = all('#favorites [data-save]')
    ;(next[pos] || next.at(-1) || $('#favorites [data-close]')).focus()
  } else refreshSaved()
  const toast = $('.toast')
  ;($('dialog[open]') || document.body).append(toast)
  toast.textContent = info
  clearTimeout(timeout)
  timeout = setTimeout(() => (toast.textContent = ''), 2100)
})
readSaved()
refreshSaved()
window.addEventListener('storage', () => {
  readSaved()
  refreshSaved()
  if ($('#favorites').open) showFavorites()
})
const search = $('#search input')
function runSearch() {
  const q = search.value.trim()
  const rows = q ? index.filter((row) => matches(row.join(' '), q)) : index.slice(1, 7)
  $('#search [role="status"]').textContent = !q
    ? 'Suggestions'
    : rows.length
      ? `${rows.length} résultat${rows.length > 1 ? 's' : ''}`
      : 'Aucun résultat. Essayez « natation » ou « village ».'
  results($('#search'), rows)
}
search.addEventListener('input', runSearch)

function swipe(el, move) {
  let start
  el.addEventListener(
    'touchstart',
    (event) => {
      start = event.touches.length === 1 ? event.touches[0] : null
    },
    { passive: true },
  )
  el.addEventListener('touchend', (event) => {
    if (!start) return
    const end = event.changedTouches[0]
    const dx = start.clientX - end.clientX
    if (Math.abs(dx) > 55 && Math.abs(dx) > 1.5 * Math.abs(start.clientY - end.clientY))
      move(Math.sign(dx))
    start = null
  })
}
function directions(root, move) {
  for (const btn of all('[data-move]', root)) btn.onclick = () => move(Number(btn.dataset.move))
  root.addEventListener('keydown', (e) => {
    if (['ArrowLeft', 'ArrowRight'].includes(e.key)) move(e.key === 'ArrowRight' ? 1 : -1)
  })
  swipe(root, move)
}
function slider(root) {
  const scene = $('.scene', root)
  const copy = $('.hero-copy', root)
  const [date, title, desc, cta] = ['.date span', 'h1', 'p', 'a'].map((s) => $(s, copy))
  const place = $('.location span', root)
  const slides = JSON.parse($('#slides').textContent)
  slides.unshift({
    html: scene.innerHTML,
    copy: [
      title.textContent,
      date.textContent,
      desc.textContent,
      cta.firstChild.textContent.trim(),
      'evenements',
      place.textContent,
    ],
  })
  let current = 0
  directions(root, (amount) => {
    current = (current + amount + slides.length) % slides.length
    const {
      html,
      copy: [t, d, p, c, id, location],
    } = slides[current]
    const temp = document.createElement('template')
    temp.innerHTML = html
    const layer = temp.content.firstElementChild
    const pic = layer.querySelector('img') || layer
    scene.prepend(layer)
    scene.dataset.image = current ? 'photo' : 'seine'
    const reveal = () => {
      if (!pic.isConnected) return
      const old = [...scene.children].slice([...scene.children].indexOf(layer) + 1)
      if (!reduce.matches) pic.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 480 })
      for (const img of old) img.remove()
    }
    pic.decode().then(reveal, reveal)
    if (!reduce.matches)
      copy.animate(
        [
          { opacity: 0.3, transform: 'translateY(7px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 320 },
      )
    date.textContent = d
    title.textContent = t
    desc.textContent = p
    cta.firstChild.textContent = c + ' '
    cta.href = id + '.html'
    place.textContent = location
    $('.location small').textContent = current ? 'Photo' : 'Illustration IA'
    $('.counter b').textContent = '0' + (current + 1)
    $('.counter i').style.setProperty('--pos', current)
  })
}
if ($('.hero')) slider($('.hero'))

const categories = all('[data-category]')
for (const button of all('[data-filter]'))
  button.onclick = () => {
    for (const other of all('[data-filter]')) other.setAttribute('aria-pressed', button === other)
    const filter = button.dataset.filter
    for (const item of categories)
      item.hidden = filter !== 'Tout' && item.dataset.category !== filter
    const n = categories.filter((item) => !item.hidden).length
    $('#filtered').textContent = n + (n > 1 ? ' éléments affichés' : ' élément affiché')
  }
if ($('.sports')) {
  const list = $('.sports')
  const rows = all('li', list)
  const input = $('.catalog-tools input')
  const sort = $('.catalog-tools select')
  const update = () => {
    let n = 0,
      total = 0
    for (const row of rows) {
      row.hidden = !matches(row.dataset.group + ' ' + $('div', row).textContent, input.value)
      if (!row.hidden) {
        n++
        total += Number(row.dataset.count)
      }
    }
    $('.summary').textContent = n
      ? `${n} sport${n > 1 ? 's' : ''} · ${total} épreuves`
      : 'Aucun sport trouvé. Essayez un autre terme.'
  }
  input.addEventListener('input', update)
  sort.onchange = () => {
    rows.sort(
      (a, b) =>
        (sort.value === 'count' && b.dataset.count - a.dataset.count) ||
        a.dataset.index - b.dataset.index,
    )
    list.append(...rows)
  }
  function showAnchor() {
    if (location.hash.startsWith('#sport-')) {
      input.value = ''
      update()
      document.getElementById(location.hash.slice(1))?.scrollIntoView()
    }
  }
  window.addEventListener('hashchange', showAnchor)
  showAnchor()
}
if ($('.viewer')) {
  const modal = $('.viewer')
  const media = all('[data-photo]')
  let selected
  function display(item) {
    selected = item
    const image = $('img', modal)
    image.alt = $('img', item).alt
    image.src = item.href
    const available = media.filter((x) => !x.hidden)
    $('strong', modal).textContent =
      `${available.indexOf(item) + 1}/${available.length} · ${item.dataset.title}`
    const link = $('a', modal)
    const isEntry = item.hasAttribute('data-entry')
    link.textContent = isEntry ? 'Lire le commentaire de l’équipe' : 'Crédit photo'
    link.href = (isEntry ? 'terrain.html' : 'sources.html') + '#photo-' + item.dataset.photo
  }
  for (const a of media)
    a.onclick = (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return
      event.preventDefault()
      display(a)
      modal.showModal()
    }
  directions(modal, (step) => {
    const visible = media.filter((x) => !x.hidden)
    display(visible[(visible.indexOf(selected) + visible.length + step) % visible.length])
  })
}
document.documentElement.classList.add('ready')
