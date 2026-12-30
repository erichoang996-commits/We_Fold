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

  const intro = $('.intro-replay')
  if ($('#intro').animate) {
    intro.hidden = false
    intro.onclick = () => {
      film?.querySelector('video')?.pause()
      document.dispatchEvent(new Event('kf-opening'))
    }
  }

  const tour = $('#tour-player')
  function playTour() {
    if (modal.open || !$('#intro').hidden) return
    film?.querySelector('video')?.pause()
    detail.replaceChildren(tour.content.cloneNode(true))
    $('.reel h2').id = 'title'
    const player = $('.reel video')
    const voices = $$('.tour-languages button')
    const sound = $('.reel-sound')
    const start = $('.reel-start')
    const fallback = $('.reel-fallback')
    let revision = 0

    function showSound() {
      const audible = !player.muted && player.volume > 0
      sound.setAttribute('aria-pressed', String(audible))
      sound.querySelector('span').textContent = audible ? sound.dataset.label : sound.dataset.prompt
    }
    player.onvolumechange = showSound
    player.onplaying = () => { start.hidden = true }
    player.onerror = () => {
      if (!player.hasAttribute('src')) return
      player.hidden = start.hidden = sound.hidden = true
      fallback.hidden = false
    }

    async function play() {
      const current = ++revision
      try {
        // The MP4 carries its own narration and music. Try audible playback
        // first. A browser may require a tap for sound or for any playback.
        await player.play()
      } catch (error) {
        if (current !== revision || player.error || error.name === 'AbortError') return
        if (!player.muted && error.name === 'NotAllowedError') {
          player.muted = true
          showSound()
          try {
            await player.play()
            return
          } catch (retryError) {
            if (current !== revision || player.error || retryError.name === 'AbortError') return
          }
        }
        start.hidden = false
      }
    }
    function listen() {
      player.muted = false
      if (player.volume === 0) player.volume = 1
      showSound()
      play()
    }
    start.onclick = listen
    sound.onclick = () => {
      if (player.muted || !player.volume) listen()
      else player.muted = true
    }
    function setVoice(lang) {
      revision++
      const position = player.currentTime
      const paused = player.paused && player.currentSrc && !player.ended && !player.error
      const captions = player.textTracks[0]?.mode === 'showing'
      const track = document.createElement('track')
      track.kind = 'captions'
      track.srclang = lang
      track.label = lang === 'en' ? 'English' : '中文'
      track.src = asset('tour-' + lang + '.vtt')
      track.default = captions
      player.replaceChildren(track)
      if (captions) track.track.mode = 'showing'
      for (const option of voices)
        option.setAttribute('aria-pressed', String(option.dataset.voice === lang))
      player.hidden = sound.hidden = false
      fallback.hidden = true
      player.onloadedmetadata = () => {
        if (position && position < player.duration) player.currentTime = position
      }
      player.src = asset('tour-' + lang + '.mp4')
      if (paused) player.load()
      else play()
    }
    for (const option of voices) option.onclick = () => {
      if (option.getAttribute('aria-pressed') !== 'true') setVoice(option.dataset.voice)
    }
    function leave() {
      if (modal.open && player.isConnected) modal.close()
    }
    window.addEventListener('pagehide', leave)
    modal.addEventListener('close', () => {
      window.removeEventListener('pagehide', leave)
      revision++
      player.pause()
      player.onloadedmetadata = player.onerror = player.onvolumechange = player.onplaying = null
      player.removeAttribute('src')
      player.replaceChildren()
      player.load()
    }, { once: true })
    modal.showModal()
    modal.scrollTop = 0
    setVoice(tour.dataset.audio)
  }

  $('.watch').onclick = playTour
  // Don't cover a linked section, a restored page or an internal return.
  // Direct entry and an intentional refresh both open the welcome film.
  function welcome() {
    if (window.kfOffline?.enter) return false
    if (location.hash === '#showreel') return true
    if (location.hash && location.hash !== '#top') return false
    const navigation = performance.getEntriesByType('navigation')[0]?.type
    if (navigation === 'reload') return true
    if (navigation === 'back_forward') return false
    return !document.referrer.startsWith(location.origin + '/')
  }
  if (welcome()) playTour()
  window.addEventListener('hashchange', () => {
    if (location.hash === '#showreel') playTour()
  })
})
