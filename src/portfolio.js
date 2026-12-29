// All covers and outbound links are usable before the filters load.
{
  // Preserve old demo bookmarks after moving hands-on examples to the lab.
  function followDemo() {
    if (/^#demo-(shop|corporate|business|landing|seo)$/.test(location.hash) || location.hash === '#projects')
      location.replace(document.querySelector('[data-lab]').href + (location.hash === '#projects' ? '' : location.hash))
  }
  followDemo()
  window.addEventListener('hashchange', followDemo)
  const directory = document.querySelector('#portfolio')
  const filters = Array.from(directory.querySelectorAll('[data-sector]'))
  const search = directory.querySelector('input')
  const empty = directory.querySelector('.work-empty')
  const count = directory.querySelector('output b')
  const normalize = (text) => text.normalize('NFKC').toLowerCase().trim()
  const entries = Array.from(directory.querySelectorAll('.website'), (row) => {
    const link = row.querySelector('a[target]')
    const keywords = normalize([link.textContent, link.getAttribute('href'), row.id, row.dataset.category].join(' '))
    return { row, keywords }
  })
  const groups = document.querySelectorAll('[data-wall-filter]')
  const refreshWall = installArtwork(entries)
  let selected = 'all'
  function update() {
    const words = normalize(search.value).split(/\s+/)
    let total = 0
    for (const { row, keywords } of entries) {
      const included =
        selected === 'all' || row.dataset.category === selected || row.dataset.kind === selected
      row.hidden = !included || !words.every((word) => keywords.includes(word))
      if (!row.hidden) total++
    }
    count.textContent = String(total).padStart(2, '0')
    empty.hidden = total > 0
    for (const group of groups) group.setAttribute('aria-pressed', group.dataset.wallFilter === selected)
    refreshWall()
  }
  function select(id) {
    selected = id
    for (const button of filters) button.setAttribute('aria-pressed', button.dataset.sector === selected)
    update()
  }
  for (const button of filters) button.addEventListener('click', () => select(button.dataset.sector))
  for (const group of groups)
    group.addEventListener('click', () => {
      search.value = ''
      select(group.dataset.wallFilter)
    })
  search.addEventListener('input', update)
  empty.querySelector('button').addEventListener('click', () => {
    search.value = ''
    select('all')
    search.focus()
  })
  // A shared project link must also work if a previous filter hid its cards.
  function showProject() {
    search.value = ''
    select('kitago')
  }
  function followProjectLink() {
    const target = document.getElementById(location.hash.slice(1))
    const item = target?.closest('.website')
    if (!item) return false
    if (item.dataset.category === 'kitago') showProject()
    else if (item.hidden) {
      search.value = ''
      select('all')
    }
    target.scrollIntoView()
    return true
  }
  directory.querySelector('a[href="#kita-go"]').addEventListener('click', showProject)
  window.addEventListener('hashchange', followProjectLink)
  if (!followProjectLink()) update()

  // Both the original catalogue and its moving prints open the same preview.
  // The wall's first tap and drag handlers take precedence.
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[aria-haspopup="dialog"][href^="#kita-go-"],button.view-screen')
    if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    const row = link.closest('.website') || document.getElementById(link.hash.slice(1))
    const modal = document.querySelector('dialog')
    if (!row || !modal?.showModal) return
    event.preventDefault()
    const title = document.createElement('h2')
    title.id = 'title'
    title.textContent = row.querySelector('bdi').textContent
    const summary = document.createElement('p')
    summary.textContent = row.querySelector('.website-desc').textContent
    const image = new Image()
    const source = row.querySelector('img')
    image.src = source.src
    image.alt = source.alt
    image.width = Number(source.getAttribute('width'))
    image.height = Number(source.getAttribute('height'))
    const viewer = document.createElement('div')
    viewer.className = 'screen-viewer'
    viewer.dataset.screen = row.dataset.screen
    const zoom = document.createElement('button')
    zoom.type = 'button'
    zoom.className = 'screen-zoom'
    zoom.textContent = directory.dataset.zoom
    zoom.setAttribute('aria-pressed', 'false')
    zoom.setAttribute('aria-controls', 'screen-image')
    viewer.id = 'screen-image'
    // Allow keyboard scrolling and touch panning at original resolution.
    function toggleZoom() {
      const enlarged = viewer.classList.toggle('enlarged')
      zoom.setAttribute('aria-pressed', String(enlarged))
      viewer.tabIndex = enlarged ? 0 : -1
      viewer.scrollTo(0, 0)
    }
    image.addEventListener('click', toggleZoom)
    zoom.addEventListener('click', toggleZoom)
    viewer.append(image)
    const action = row.querySelector('.use-style').cloneNode(true)
    action.className = 'pill lime'
    title.className = 'work-preview-title'
    const label = directory.querySelector('.cover-note').cloneNode(true)
    const media = row.dataset.screen ? [zoom, viewer] : [image]
    modal.querySelector('#detail').replaceChildren(label, title, summary, ...media, action)
    modal.showModal()
    modal.scrollTop = 0
  })
}

// The catalogue is the source for both views. Each slot gives the centre and
// resting crop as percentages of the canvas. Portrait screens transpose it.
function installArtwork(entries) {
  const wall = document.querySelector('.work-wall')
  const board = wall.querySelector('#wall-stage')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const opening = board.querySelector('.opening-print')
  // Centre and bounds in percent. Reserve the last row for the three phone screens.
  const desktop = [
    [12, 19, 18, 22], [36, 14, 15, 20], [60, 18, 19, 23], [86, 15, 17, 22],
    [15, 53, 21, 23], [40, 46, 19, 23], [63, 52, 19, 24], [87, 48, 21, 26],
    [24, 81, 18, 30], [50, 82, 18, 30], [76, 81, 18, 30],
  ]
  const portrait = [
    [24, 10, 39, 15], [73, 12, 39, 15], [27, 31, 40, 14], [76, 30, 38, 15],
    [22, 49, 39, 14], [71, 49, 41, 15], [27, 67, 39, 14], [76, 66, 43, 15],
    [18, 87, 26, 21], [50, 88, 26, 21], [82, 87, 26, 21],
  ]
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value))
  let width,
    height,
    visible = [],
    active,
    layer = 30,
    ready = false,
    frame = 0,
    last = 0
  let x = 0,
    y = 0,
    toX = 0,
    toY = 0,
    drag,
    touchInput = false,
    mouse,
    blockClick = false
  const leadIndex = entries.findIndex(
    ({ row }) => row.querySelector('.website-no').textContent === board.dataset.opening,
  )
  const tiles = entries.map(({ row }, index) => {
    const lead = index === leadIndex
    const link = lead ? opening : row.querySelector('a[target]').cloneNode(false)
    const source = row.querySelector('img')
    const paper = lead ? link.querySelector('.wall-print') : document.createElement('span')
    paper.className =
      'wall-print' + (source.parentElement.classList.contains('logo-cover') ? ' logo-cover' : '')
    if (row.dataset.screen) paper.dataset.screen = row.dataset.screen
    const caption = document.createElement('span')
    caption.className = 'wall-caption'
    caption.dataset.visit = board.dataset.visit
    for (const part of ['bdi', 'small', '.arrow'])
      caption.append(row.querySelector(part).cloneNode(true))
    paper.append(caption)
    if (!lead) {
      link.append(paper)
      link.className = 'wall-piece'
      link.hidden = true
      if (index < leadIndex) opening.before(link)
      else board.append(link)
    } else link.removeAttribute('aria-label')
    link.draggable = false
    const tile = {
      link,
      source,
      paper,
      row,
      index,
      lead,
      ratio: source.getAttribute('width') / source.getAttribute('height'),
    }
    link.onfocus = () => {
      if (!link.matches(':focus-visible')) return
      if (!ready) refresh(false)
      resetPan()
      paint()
      show(tile)
    }
    link.onblur = () => {
      if (active === tile) show(null)
    }
    link.onclick = (e) => {
      if (blockClick && e.detail) {
        e.preventDefault()
        return
      }
      if (
        e.detail &&
        e.pointerType !== 'mouse' &&
        (e.pointerType === 'touch' || touchInput) &&
        active !== tile
      ) {
        e.preventDefault()
        if (!ready) refresh(false)
        show(tile, true)
      }
    }
    return tile
  })

  // Hit-test the small, moving prints, not the large images that temporarily
  // cover them. Keep the current preview until the next print slides underneath.
  function followPointer() {
    if (!mouse || !ready || drag) return
    let hit = null
    for (const tile of visible) {
      const dx = Math.abs(mouse.x - tile.cx)
      const dy = Math.abs(mouse.y - tile.cy)
      if (dx < tile.w / 2 && dy < tile.h / 2) {
        if (!hit || +tile.link.style.zIndex > +hit.link.style.zIndex) hit = tile
      }
    }
    if (!hit && active && active.link.matches(':hover')) return
    show(hit)
  }
  function placePreview(tile) {
    const dx = clamp(tile.cx, tile.full / 2 + 4, width - tile.full / 2 - 4) - tile.cx
    const dy =
      clamp(tile.cy, tile.full / tile.ratio / 2 + 4, height - tile.full / tile.ratio / 2 - 4) - tile.cy
    tile.paper.style.setProperty('--shift-x', dx + 'px')
    tile.paper.style.setProperty('--shift-y', dy + 'px')
  }
  function show(tile, touch = false) {
    if (!ready || active === tile) return
    active?.link.classList.remove('is-front', 'is-touch')
    active = tile
    if (!tile) return
    placePreview(tile)
    tile.link.style.zIndex = ++layer
    tile.link.classList.add('is-front')
    // The thumbnail stays painted while the full-size screenshot decodes.
    tile.paper.querySelector('img')?.removeAttribute('srcset')
    if (touch) tile.link.classList.add('is-touch')
  }

  function layout() {
    width = board.clientWidth
    height = board.clientHeight
    if (!width || !height) return
    const vertical = height > width * 1.15
    const count = visible.length
    const series = count === 4 && visible.every((tile) => tile.row.dataset.kind === 'project')
    const screens = series && visible.every((tile) => tile.row.dataset.screen)
    for (const [i, tile] of visible.entries()) {
      const slots = vertical ? portrait : desktop
      const [u, v, w, h] = slots[tile.index % slots.length]
      let cx = u, cy = v
      let pixelW = width * w / 100, pixelH = height * h / 100
      // Small selections get their own balanced staggered composition.
      if (screens) {
        // One desktop overview above three phone screens on narrow devices.
        const wide = tile.row.dataset.screen === 'wide'
        cx = vertical ? (wide ? 50 : 50 + (i - 2) * 32) : (wide ? 22 : 51 + (i - 1) * 19)
        cy = vertical ? (wide ? 29 : i === 2 ? 71 : 65) : (i % 2 ? 46 : 54)
        pixelW = width * (vertical ? (wide ? 0.87 : 0.29) : (wide ? 0.38 : 0.17))
        pixelH = height * (vertical ? 0.36 : 0.72)
      } else if (series) {
        cx = vertical ? (i % 2 ? 63 : 37) : (i % 2 ? 71 : 29)
        cy = vertical ? 12.5 + 25 * i : 23 + 50 * Math.floor(i / 2) + (i % 2) * 4
        pixelW = Math.min(width * (vertical ? 0.65 : 0.35), height * (vertical ? 0.21 : 0.39) * tile.ratio)
        pixelH = pixelW / tile.ratio
      } else if (count < entries.length) {
        const columns = Math.min(count, vertical ? 2 : 4, Math.ceil(Math.sqrt((count * width) / height)))
        const rows = Math.ceil(count / columns)
        const line = Math.floor(i / columns)
        const across = Math.min(count - line * columns, columns)
        cx = 50 + (100 * ((i % columns) - (across - 1) / 2)) / columns
        cy = (100 * (line + 0.5 + (i % 2 ? 0.06 : -0.04))) / rows
        pixelW = (width * 0.7) / columns
        pixelH = (height * 0.68) / rows
      }
      const full = Math.min(
        width * (vertical ? 0.9 : width < 950 ? 0.57 : 0.39),
        height * 0.79 * tile.ratio,
        720,
      )
      const thumbH = tile.row.dataset.screen
        ? Math.min(full / tile.ratio, pixelW / tile.ratio, pixelH)
        : Math.min(full / tile.ratio, Math.max(pixelW / tile.ratio, Math.min(pixelH, pixelW * 1.28)))
      const thumbW = Math.min(thumbH * tile.ratio, pixelW)
      const scale = (thumbH * tile.ratio) / full
      Object.assign(tile, {
        full,
        scale,
        w: thumbW,
        h: thumbH,
        x: cx * 0.01 * width,
        y: cy * 0.01 * height,
      })
      Object.assign(tile.link.style, { width: thumbW + 'px', height: thumbH + 'px' })
      tile.paper.style.setProperty('--full', full + 'px')
      tile.paper.style.setProperty('--scale', scale)
      tile.paper.style.setProperty('--cut', Math.max(0, 50 * (1 - thumbW / (thumbH * tile.ratio))) + '%')
    }
    // Use a single repeat distance so dragging cannot change the arrangement.
    wrapWidth = Math.max(0, ...visible.map((tile) => tile.w))
    wrapHeight = Math.max(0, ...visible.map((tile) => tile.h))
    paint()
  }
  let wrapWidth = 0,
    wrapHeight = 0
  function wrap(value, size, span) {
    const period = size + span
    return value - Math.floor((value + span / 2) / period) * period
  }
  function paint() {
    for (const tile of visible) {
      tile.cx = wrap(tile.x + x, width, wrapWidth)
      tile.cy = wrap(tile.y + y, height, wrapHeight)
      tile.link.style.transform = `translate3d(${tile.cx - tile.w / 2}px,${tile.cy - tile.h / 2}px,0)`
    }
    followPointer()
    if (active) placePreview(active)
  }
  function glide(now) {
    const ease = 1 - Math.exp(-Math.min(75, now - last) / 175)
    last = now
    x += (toX - x) * ease
    y += (toY - y) * ease
    frame = 0
    if (Math.hypot(toX - x, toY - y) > 0.25) frame = requestAnimationFrame(glide)
    else {
      x = toX
      y = toY
    }
    paint()
  }
  function move(dx, dy) {
    if (reduced.matches) return followPointer()
    if (!ready) return
    toX = dx
    toY = dy
    if (!frame) {
      last = performance.now()
      frame = requestAnimationFrame(glide)
    }
  }
  function resetPan() {
    mouse = null
    cancelAnimationFrame(frame)
    x = y = toX = toY = frame = 0
  }
  function scatter(replay = false) {
    show(null)
    resetPan()
    paint()
    for (const tile of tiles) tile.link.getAnimations().forEach((a) => a.cancel())
    if (reduced.matches || !visible.length) return
    ready = false
    board.classList.add('scattering')
    const flights = visible.map((tile, i) => {
      const { link, index, w, h, scale } = tile
      const hero = tile.lead
      link.style.zIndex = hero ? tiles.length + 1 : 1 + i
      const startX = width / 2 - w / 2 + (hero ? 0 : Math.sin(index * 7) * w * 0.22)
      const startY = height / 2 - h / 2 + (hero ? 0 : Math.cos(index * 5) * h * 0.29)
      const pile = `translate3d(${startX}px,${startY}px,0) scale(${Math.min(1 / scale, hero ? 1.26 : 1.08)})`
      const ease = 'cubic-bezier(.19,.8,.2,1)'
      const delay = 0.36 + (0.19 * ((index * 13) % 23)) / 23
      const stacked = { transform: pile, opacity: 1, easing: ease }
      const frames = [
        ...(replay
          ? [
              { transform: link.style.transform, opacity: 1, easing: ease },
              { ...stacked, offset: 0.23 },
            ]
          : [{ ...stacked, offset: 0 }]),
        { ...stacked, offset: replay ? 0.35 + delay * 0.4 : delay },
        { transform: link.style.transform, opacity: 1 },
      ]
      return link.animate(frames, { duration: replay ? 1550 : 1480 }).finished
    })
    Promise.all(flights).then(
      () => {
        ready = true
        board.classList.remove('scattering')
        layout()
      },
      () => {},
    )
  }
  function refresh(animate) {
    show(null)
    board.classList.remove('scattering')
    const hasResults = tiles.some((tile) => !tile.row.hidden)
    for (const tile of tiles) tile.link.getAnimations().forEach((a) => a.cancel())
    for (const tile of tiles) tile.link.hidden = hasResults && tile.row.hidden
    visible = tiles.filter((t) => !t.link.hidden)
    ready = true
    resetPan()
    layout()
    if (animate) scatter()
  }

  board.onpointerdown = (e) => {
    blockClick = false
    if (!e.isPrimary) return
    mouse = null
    cancelAnimationFrame(frame)
    frame = 0
    const touch = e.pointerType !== 'mouse'
    touchInput = touch
    drag = { touch, left: e.clientX, x, link: e.target.closest('a') }
    if (touch && !drag.link) show(null)
  }
  board.onpointermove = (e) => {
    if (!e.isPrimary) return
    if (drag?.touch && e.buttons) {
      const dx = e.clientX - drag.left
      if (Math.abs(dx) > 7) {
        blockClick = true
        show(null)
      }
      if (blockClick) move(drag.x + dx, y)
    } else if (e.pointerType === 'mouse' && !e.buttons) {
      drag = null
      const box = board.getBoundingClientRect()
      mouse = { x: e.clientX - box.left, y: e.clientY - box.top }
      const speed = visible.length <= 9 ? 0.14 : 0.49
      move((width / 2 - mouse.x) * speed, (height / 2 - mouse.y) * speed)
    }
  }
  board.onpointerup = () => {
    drag = null
  }
  board.onpointercancel = () => {
    drag = null
    show(null)
  }
  board.onpointerleave = (e) => {
    if (e.pointerType === 'mouse') {
      mouse = null
      drag = null
      show(null)
      move(0, 0)
    }
  }
  board.onkeydown = (e) => {
    if (e.key === 'Escape') {
      show(null)
      mouse = null
      e.target.blur()
    }
  }
  wall.querySelector('.wall-replay').onclick = () => scatter(true)
  // Keep full screenshots out of the initial scatter and the lazy-load margin.
  const fullSize = new IntersectionObserver(
    (changes) => {
      for (const { target, isIntersecting } of changes) {
        if (!isIntersecting) continue
        target.removeAttribute('srcset')
        fullSize.unobserve(target)
      }
    },
    { rootMargin: '80px 0px' },
  )
  for (const { source } of tiles) fullSize.observe(source)
  new ResizeObserver(() => {
    if (ready) layout()
  }).observe(board)
  reduced.addEventListener('change', () => {
    if (visible.length) refresh(false)
  })
  let initialized = false
  // Direct links to individual projects need not fetch the whole exhibition.
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return
    observer.disconnect()
    for (const tile of tiles) {
      if (tile.lead) continue
      const image = tile.source.cloneNode()
      image.loading = 'eager'
      image.draggable = false
      tile.paper.prepend(image)
    }
    opening.classList.remove('opening-print')
    initialized = true
    refresh(true)
  })
  observer.observe(board)
  return () => {
    if (initialized) refresh(false)
  }
}
