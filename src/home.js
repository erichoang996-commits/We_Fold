// The home script is deferred before site.js. Wait for the shared dialog and
// quote catalogue to be ready before binding the optional controls.
document.addEventListener('DOMContentLoaded', () => {
  const quiet = matchMedia('(prefers-reduced-motion: reduce)')
  const topLink = $('.to-top')
  const film = $('.eric-film')
  film?.addEventListener('toggle', () => {
    const video = film.querySelector('video')
    if (film.open) video.play().catch(() => {})
    else video.pause()
  })
  $('.hello button').onclick = () => {
    $('.hello').hidden = true
  }
  // Keep the floating contact card clear of portfolio images and controls.
  const hello = $('.hello')
  new IntersectionObserver(([entry]) => {
    hello.inert = !entry.isIntersecting
    hello.style.visibility = entry.isIntersecting ? '' : 'hidden'
  }).observe($('.hero'))
  function trackPage() {
    const length = document.documentElement.scrollHeight - innerHeight
    topLink.classList.toggle('show', scrollY > innerHeight * 0.4)
    topLink.style.setProperty('--read', Math.min(100, (scrollY / Math.max(1, length)) * 100) + '%')
  }
  addEventListener('scroll', trackPage, { passive: true })
  new ResizeObserver(trackPage).observe(document.body)
  trackPage()

  function swipe(area, select) {
    let origin
    area.addEventListener(
      'touchstart',
      (e) => {
        origin = e.touches.length === 1 ? e.touches[0] : null
      },
      { passive: true },
    )
    area.addEventListener(
      'touchend',
      (e) => {
        if (!origin) return
        const dx = e.changedTouches[0].clientX - origin.clientX
        const dy = e.changedTouches[0].clientY - origin.clientY
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) select(dx < 0 ? 1 : -1)
        origin = null
      },
      { passive: true },
    )
  }

  const visual = $('.goal-visual')
  function advanceGoal(direction) {
    const index = goals.findIndex((button) => button.matches('[aria-pressed=true]'))
    goals[(index + direction + goals.length) % goals.length].click()
  }
  for (const choice of goals) {
    choice.addEventListener('click', () => {
      const next = 'art-' + choice.dataset.goal
      if (visual.classList.contains(next)) return
      visual.className = 'goal-visual ' + next
      if (!quiet.matches)
        visual.animate(
          [
            { opacity: 0.15, transform: 'translateX(-6%)', clipPath: 'inset(0 40% 0 0)' },
            { opacity: 1, transform: 'none', clipPath: 'inset(0)' },
          ],
          { duration: 540, easing: 'cubic-bezier(.22,.8,.25,1)' },
        )
    })
  }
  $$('.goal-controls button').forEach((button, i) => (button.onclick = () => advanceGoal(i ? 1 : -1)))
  swipe(visual, advanceGoal)

  // Keep both language versions out of the critical loading path.
  const tour = $('.tour-link')
  function playTour() {
    film?.querySelector('video')?.pause()
    detail.replaceChildren($('#tour-player').content.cloneNode(true))
    $('.reel h2').id = 'title'
    const player = $('.reel video')
    const voices = $$('.tour-languages button')
    function setVoice(lang) {
      const position = player.currentTime
      const paused = player.paused && player.currentSrc && !player.ended
      const track = document.createElement('track')
      track.kind = 'captions'
      track.srclang = lang
      track.label = lang === 'en' ? 'English' : '中文'
      track.src = tour.dataset.path + lang + '.vtt'
      const captions = player.textTracks[0]?.mode === 'showing'
      track.default = captions
      player.replaceChildren(track)
      if (captions) track.track.mode = 'showing'
      for (const option of voices)
        option.setAttribute('aria-pressed', String(option.dataset.voice === lang))
      player.src = tour.dataset.path + lang + '.mp4'
      player.onloadedmetadata = () => {
        if (position && position < player.duration) player.currentTime = position
      }
      // A paused video needs a metadata request to resume at the same time.
      if (paused) player.load()
      else player.play().catch(() => {}) // Native controls remain available.
    }
    for (const option of voices) option.onclick = () => {
      if (option.getAttribute('aria-pressed') !== 'true') setVoice(option.dataset.voice)
    }
    modal.addEventListener('close', () => {
      player.pause()
      player.onloadedmetadata = null
      player.removeAttribute('src')
      player.replaceChildren()
      player.load()
    }, { once: true })
    modal.showModal()
    modal.scrollTop = 0
    setVoice(tour.dataset.audio)
  }
  $('.watch').onclick = tour.onclick = playTour
})
