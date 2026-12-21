// Wheel movement and the pointer share the same frame-rate independent damping.
function approach(dt, response) {
  return 1 - Math.exp(-Math.max(0, dt) / response)
}

function installWheel(preference) {
  let destination, position, lastFrame, frame
  function stop() {
    cancelAnimationFrame(frame)
    frame = 0
  }
  function advance(now) {
    // Give native navigation, scrollbar dragging and focus jumps priority.
    if (Math.abs(scrollY - position) > 1 || $('dialog').open || preference.matches) return stop()
    const distance = destination - position
    position += distance * approach(now - lastFrame, 115)
    lastFrame = now
    if (Math.abs(destination - position) < 0.75) position = destination
    window.scrollTo({ top: position, behavior: 'instant' })
    frame = position === destination ? 0 : requestAnimationFrame(advance)
  }
  function wheel(e) {
    if (
      preference.matches ||
      document.documentElement.hasAttribute('data-opening') ||
      e.defaultPrevented ||
      !e.cancelable ||
      !e.deltaY ||
      Math.abs(e.deltaX) > Math.abs(e.deltaY) ||
      e.ctrlKey ||
      e.metaKey ||
      e.shiftKey ||
      e.altKey ||
      $('dialog').open ||
      e.target.closest('input,textarea,select,aside,.langs,.currency,nav.open,[contenteditable]')
    )
      return stop()

    const delta = e.deltaY * [1, 18, innerHeight][e.deltaMode]
    // A reversed wheel should move immediately, even during a long glide.
    if (!frame || (destination - position) * delta < 0 || Math.abs(scrollY - position) > 1) {
      position = destination = scrollY
    }
    const end = document.documentElement.scrollHeight - innerHeight
    destination = Math.max(0, Math.min(end, destination + delta))
    if (position === destination) return stop()
    e.preventDefault()
    if (!frame) {
      lastFrame = performance.now()
      frame = requestAnimationFrame(advance)
    }
  }
  window.addEventListener('wheel', wheel, { passive: false })
  for (const event of ['pointerdown', 'touchstart', 'keydown', 'pagehide', 'resize', 'hashchange']) {
    window.addEventListener(event, stop, { passive: true })
  }
}

function installPointer(preference) {
  const dot = document.createElement('div')
  dot.className = 'pointer'
  dot.setAttribute('aria-hidden', 'true')
  dot.innerHTML =
    '<svg viewBox="0 0 80 80"><circle fill="white" cx="40" cy="40" r="40"/><path d="M32 48 48 32M32 32h16v16" fill="none" stroke="black" stroke-width="2.2"/></svg>'
  document.body.append(dot)
  const fine = matchMedia('(any-hover: hover) and (any-pointer: fine)')
  let x,
    y,
    toX,
    toY,
    frame,
    lastFrame,
    magnet,
    active = false

  function resetMagnet() {
    magnet?.style.removeProperty('translate')
    magnet = null
  }
  function hide() {
    resetMagnet()
    active = false
    dot.removeAttribute('data-mode')
    cancelAnimationFrame(frame)
    frame = 0
  }
  function updateTarget() {
    const target = document.elementFromPoint(toX, toY)
    if (
      !target ||
      target.closest('dialog,input,select,textarea,.language-panel,.currency-panel,[contenteditable]') ||
      $('dialog').open
    ) {
      return hide()
    }
    const button = target.closest('nav a,.pill,.round,.deck button,.under')
    if (button !== magnet) resetMagnet()
    if (button) {
      magnet = button
      const rect = button.getBoundingClientRect()
      const dx = (toX - rect.left - rect.width / 2) * 0.12
      const dy = (toY - rect.top - rect.height / 2) * 0.2
      button.style.translate = dx + 'px ' + dy + 'px'
    }
    const mode = target.closest('#wall-stage')
      ? 'wall'
      : target.closest('.works .project,.refs button,.website-cover')
        ? 'project'
        : target.closest('a,button,summary')
          ? 'link'
          : 'dot'
    if (dot.dataset.mode !== mode) dot.dataset.mode = mode
  }
  function follow(now) {
    const speed = approach(now - lastFrame, 62)
    lastFrame = now
    x += (toX - x) * speed
    y += (toY - y) * speed
    const moving = Math.abs(toX - x) + Math.abs(toY - y) > 0.4
    dot.style.transform = 'translate3d(' + (moving ? x : toX) + 'px,' + (moving ? y : toY) + 'px,0)'
    frame = moving ? requestAnimationFrame(follow) : 0
  }
  document.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType !== 'mouse' || !fine.matches || preference.matches) return hide()
      toX = event.clientX
      toY = event.clientY
      if (!active) {
        x = toX
        y = toY
        dot.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)'
        active = true
      }
      updateTarget()
      if (active && !frame) {
        lastFrame = performance.now()
        frame = requestAnimationFrame(follow)
      }
    },
    { passive: true },
  )
  window.addEventListener(
    'scroll',
    () => {
      if (active) updateTarget()
    },
    { passive: true },
  )
  document.documentElement.addEventListener('pointerleave', hide)
  window.addEventListener('blur', hide)
  window.addEventListener('pagehide', hide)
  document.addEventListener('keydown', hide)
  preference.addEventListener('change', hide)
  $('dialog').addEventListener('beforetoggle', hide)
}

// Preview the first service on desktop. Leave the remaining rows under
// the visitor's control so they can scan the four services without jumps.
function installServices(preference) {
  const items = $$('.page-home #services details')
  if (!items.length) return
  const manual = new WeakSet()

  let observer
  function watch() {
    observer?.disconnect()
    if (preference.matches || innerWidth <= 740) return
    observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          if (manual.has(target) || target.matches(':focus-within')) continue
          // Do not push another service out from under a pointer or keyboard focus.
          if (isIntersecting && items.slice(1).some((item) => item.matches(':hover,:focus-within')))
            continue
          if (isIntersecting) target.open = true
          else if (boundingClientRect.top > innerHeight * 0.74) target.open = false
        }
      },
      { rootMargin: '0px 0px -' + Math.round(innerHeight * 0.25) + 'px 0px' },
    )
    observer.observe(items[0])
  }
  for (const item of items) {
    const row = item.querySelector('summary')
    row.addEventListener('click', () => manual.add(item))
    row.addEventListener('pointermove', (e) => {
      if (preference.matches || e.pointerType !== 'mouse') return
      const bounds = row.getBoundingClientRect()
      row.style.setProperty('--spot', ((e.clientX - bounds.left) / bounds.width) * 64 + 18 + '%')
      row.style.setProperty('--tilt', ((e.clientY - bounds.top) / bounds.height) * 34 - 17 + 'deg')
    })
  }
  watch()
  preference.addEventListener('change', watch)
  window.addEventListener('resize', watch, { passive: true })
}

function installMotion() {
  // CSS image sprites below the fold should not compete with the first screen.
  const near = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        target.classList.add('media-ready')
        near.unobserve(target)
      }
    },
    { rootMargin: '48px 0px' },
  )
  for (const section of $$('.identity .portraits, #projects, #services, #find, #about, #blog, #contact'))
    near.observe(section)

  const preference = matchMedia('(prefers-reduced-motion: reduce)')
  function enter() {
    if (preference.matches) return
    document.body.classList.add('arriving')
    setTimeout(() => document.body.classList.remove('arriving'), 1600)
  }
  if (window.kfOffline?.enter) enter()
  window.addEventListener('pagereveal', (e) => {
    if (!e.viewTransition || e.activation?.from?.url?.startsWith('about:')) return
    enter()
    // A second navigation can cancel the snapshot. Show the destination immediately.
    e.viewTransition.ready.catch(() => document.body.classList.remove('arriving'))
  })
  installWheel(preference)
  installPointer(preference)
  installServices(preference)

  const header = $('header')
  const hero = $('.hero')
  if (hero) {
    const updateHeader = () => header.classList.toggle('solid', scrollY > header.offsetHeight)
    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
  }
  let previous = scrollY
  window.addEventListener(
    'scroll',
    () => {
      const top = Math.max(0, scrollY)
      if (top > 0 && Math.abs(previous - top) < 8) return
      header.classList.toggle('away', top > previous && top > header.offsetHeight)
      previous = top
    },
    { passive: true },
  )

  // Add the entrance only when visible. Nothing is hidden on slow loads or without JS.
  const entrances = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target, boundingClientRect } of entries) {
      if (isIntersecting) {
        target.classList.toggle('from-top', boundingClientRect.top < 0)
        target.classList.add('reveal')
      } else {
        target.classList.remove('reveal')
      }
    }
  })
  for (const title of $$('.intro h1, .identity h2, .spread h2, #blog h2')) {
    const text = title.firstChild
    if (text.nodeType !== Node.TEXT_NODE || title.closest('aside')) continue
    // Keep Thai vowels, tone marks and Khmer consonant clusters attached.
    const words = ['th', 'km'].includes(lang)
      ? typeof Intl.Segmenter === 'function'
        ? [...new Intl.Segmenter(lang, { granularity: 'word' }).segment(text.data)].map((s) => s.segment)
        : [text.data]
      : text.data.includes(' ')
        ? text.data.split(/( +)/)
        : [...text.data]
    const fragment = document.createDocumentFragment()
    words.forEach((word) => {
      if (!word.trim()) return fragment.append(word)
      const span = document.createElement('span')
      span.className = 'slice'
      span.style.setProperty('--i', Math.min(8, fragment.childElementCount))
      span.textContent = word
      fragment.append(span)
    })
    text.replaceWith(fragment)
    entrances.observe(title)
  }
  for (const node of $$(
    '.portraits,.works .project,.demos>div,#services details,.journal,.feature,.row,.all-work,.intro p,.refs button',
  )) {
    entrances.observe(node)
  }
  // The moving sculpture lives in the playground. Decode only on hover.
  const study = $('.demos .kinetic')
  if (study) {
    let film
    study.onpointerenter = (e) => {
      if (e.pointerType !== 'mouse' || preference.matches) return
      if (!film) {
        film = document.createElement('video')
        film.muted = film.loop = film.playsInline = true
        film.src = asset('fold.mp4')
        film.onplaying = () => film.classList.add('playing')
        study.querySelector('img').after(film)
      }
      film.play().catch(() => {})
    }
    function pause() {
      film?.pause()
      film?.classList.remove('playing')
    }
    study.onpointerleave = pause
    $('dialog').addEventListener('beforetoggle', pause)
    preference.addEventListener('change', pause)
  }
}
