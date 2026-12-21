// Run with the first home markup so the landing page never flashes ahead of
// the opening. The rest of the site loads normally while the type is moving.
;(() => {
  const screen = document.getElementById('intro')
  const root = document.documentElement
  const seen = 'kitafold-opening-v1'
  const requested = location.hash === '#intro'
  if (!requested) {
    // Section links should land on the requested content.
    if ((location.hash && location.hash !== '#top') || window.kfOffline?.enter) return
    try {
      if (sessionStorage.getItem(seen)) return
    } catch {}
  }
  if (!screen.animate) return
  const quiet = matchMedia('(prefers-reduced-motion: reduce)')
  const animations = []
  const one = (selector) => screen.querySelector(selector)
  const blocked = []
  const ease = 'cubic-bezier(.22,.78,.19,1)'
  const duration = quiet.matches ? 4700 : 18700
  let finished = false
  let sound
  let timeout
  let remaining = duration + 800
  let started
  function syncPlayback() {
    clearTimeout(timeout)
    if (document.hidden) {
      if (started != null) remaining -= performance.now() - started
      started = null
      sound?.pause()
      // Calling play() on a finished animation rewinds it. Only suspend
      // live segments so previously typed letters stay put on return.
      for (const animation of animations) if (animation.playState === 'running') animation.pause()
    } else {
      started = performance.now()
      for (const animation of animations) if (animation.playState === 'paused') animation.play()
      timeout = setTimeout(close, remaining)
      sound?.resume()
    }
  }

  function protectPage() {
    if (finished) return
    for (const node of document.querySelectorAll('body > :is(header,main,footer):not([inert])')) {
      node.inert = true
      blocked.push(node)
    }
  }
  function close() {
    if (finished) return
    finished = true
    clearTimeout(timeout)
    document.removeEventListener('visibilitychange', syncPlayback)
    sound?.stop()
    screen.hidden = true
    root.removeAttribute('data-opening')
    for (const node of blocked) node.inert = false
    for (const motion of animations) motion.cancel()
    // Release the sliced copies and their compositor layers after playback.
    screen.replaceChildren()
    try {
      sessionStorage.setItem(seen, '1')
    } catch {}
  }

  function play(node, frames, delay, length, easing = 'linear', fill = 'both') {
    const motion = node.animate(frames, { delay, duration: length, easing, fill })
    animations.push(motion)
    return motion
  }

  // The picture keeps time even if the browser requires a gesture for audio.
  // Seek on (re)start and after buffering so a late tap never restarts the intro.
  function openingSound(clock) {
    const audio = one('audio')
    const button = one('.opening-audio')
    let enabled = true
    let stopped = false
    let attempt = 0
    function align() {
      if (!enabled || stopped || audio.readyState < 1) return
      const elapsed = clock.currentTime / 1000
      if (Math.abs(audio.currentTime - elapsed) > 0.1) audio.currentTime = elapsed
    }
    function pause() {
      attempt++
      audio.pause()
    }
    function stop() {
      if (stopped) return
      stopped = true
      pause()
      button.hidden = true
      screen.removeEventListener('click', toggle)
      audio.removeAttribute('src')
      audio.load()
    }
    async function resume() {
      if (stopped || !enabled || document.hidden) return
      const id = ++attempt
      try {
        if (!audio.hasAttribute('src')) {
          audio.preload = 'auto'
          audio.src = audio.dataset.src
        }
        align()
        await audio.play()
        if (id !== attempt) return
        align()
        button.setAttribute('aria-pressed', 'true')
      } catch (error) {
        if (id !== attempt) return
        if (error.name !== 'NotAllowedError') return stop()
        enabled = false
        button.setAttribute('aria-pressed', 'false')
        button.classList.add('prompt')
      }
      button.hidden = false
    }
    function toggle(event) {
      // Only the first permission prompt accepts a tap anywhere. Once the
      // visitor mutes sound, incidental taps must not turn it back on.
      if (!button.classList.contains('prompt') && !button.contains(event.target)) return
      button.classList.remove('prompt')
      enabled = !enabled
      if (enabled) resume()
      else {
        pause()
        button.setAttribute('aria-pressed', 'false')
      }
    }
    audio.addEventListener('loadedmetadata', align)
    audio.addEventListener('playing', align)
    audio.addEventListener('error', stop)
    audio.addEventListener('ended', stop)
    screen.addEventListener('click', toggle)
    // Let the recording, including its quiet tail, finish naturally. Remove
    // the permission prompt even when playback was blocked the entire time.
    play(button, [{ opacity: 1 }, { opacity: 0 }], 15970, 330, 'linear', 'forwards').onfinish = () => {
      button.hidden = true
      screen.removeEventListener('click', toggle)
      if (!enabled) stop()
    }
    return { pause, resume, stop }
  }

  function animateType() {
    const action = one('.opening-action')
    const caret = one('.opening-action i')
    const reel = one('.opening-reel')
    const roll = one('.opening-roll')
    const count = roll.children.length
    // The typed phrase holds still until the last letter has appeared.
    const stops = [
      [0, 0.312],
      [470, 0.53],
      [850, 0.794],
      [1320, 1],
    ]
    const cuts = [],
      positions = []
    for (const [at, fraction] of stops) {
      const frame = { offset: at / 1320, easing: 'steps(1,end)' }
      cuts.push({ ...frame, clipPath: `inset(-12% ${100 - fraction * 100}% -12% -5%)` })
      positions.push({ ...frame, transform: `translateX(${fraction * 100}%)` })
    }
    const phrase = action.firstElementChild
    play(phrase, cuts, 0, 1320)
    play(caret, positions, 0, 1320)
    play(
      caret,
      [1, 0, 1, 0, 1, 0, 1, 0].map((opacity) => ({ opacity, easing: 'steps(1,end)' })),
      0,
      1700,
    )
    play(action, [{ transform: 'translateX(0)' }, { transform: 'translateX(-1.68em)' }], 1660, 850, ease)
    // Spin down through two copies, then ease up exactly one row per service.
    // A soft edge during the spin tightens to a single readable line.
    const first = 3930,
      step = 1250,
      move = 370
    const last = first + count * step
    play(
      one('.opening-pair'),
      [
        { transform: 'none', easing: ease },
        { transform: 'translateX(var(--balance))', offset: 850 / (last - 1660) },
        { transform: 'translateX(var(--balance))', offset: 1 - 290 / (last - 1660), easing: ease },
        { transform: 'none' },
      ],
      1660,
      last - 1660,
    )
    const row = (n) => ({ transform: `translateY(${-n}em)` })
    // Start on the second copy so that the first pause also has a row above.
    const serviceRows = [...roll.children]
    for (let i = 0; i < 2; i++) roll.append(...serviceRows.map((n) => n.cloneNode(true)))
    play(reel, [{ opacity: 0 }, { opacity: 1 }], 2470, 290)
    play(roll, [row(count * 2 + 3.4), row(count)], 2510, first - 2510, 'cubic-bezier(.33,.28,.26,1)')
    play(reel, [{ clipPath: 'inset(0)' }, { clipPath: 'inset(38% 0)' }], first - 70, 310, ease)
    for (let i = 1; i < count; i++) {
      play(
        roll,
        [row(count + i - 1), row(count + i)],
        first + i * step - move,
        move,
        'cubic-bezier(.66,.02,.25,1)',
        'forwards',
      )
    }
    for (const [i, caption] of [...one('.opening-captions').children].entries()) {
      play(
        caption,
        [{ opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 1, offset: 0.87 }, { opacity: 0 }],
        first + i * step + (i === 0 ? 110 : -38),
        step - move + (i === 0 ? -40 : 108),
      )
    }
    // The final word in “we do” anchors the next line, as the type changes weight.
    play(reel, [{ opacity: 1 }, { opacity: 0 }], last - 200, 140, 'linear', 'forwards')
    play(phrase.firstElementChild, [{ opacity: 1 }, { opacity: 0 }], last - 200, 140)
    const follow = one('.opening-follow')
    for (const [index, letter] of [...'follow'].entries()) {
      const glyph = document.createElement('span')
      glyph.textContent = letter
      follow.append(glyph)
      play(
        glyph,
        [
          { opacity: 0, transform: 'translateY(.15em)' },
          { opacity: 1, transform: 'none' },
        ],
        last + 85 + index * 64,
        120,
        ease,
      )
    }
    for (const node of [follow, action])
      play(node, [{ opacity: 1 }, { opacity: 0 }], 12560, 54, 'linear', 'forwards')
    const beats = one('.opening-beat')
    play(
      beats.firstElementChild,
      [{ opacity: 0 }, { opacity: 1, offset: 0.04 }, { opacity: 1, offset: 0.95 }, { opacity: 0 }],
      12610,
      690,
    )
    play(
      beats.lastElementChild,
      [{ opacity: 0 }, { opacity: 1, offset: 0.05 }, { opacity: 1, offset: 0.89 }, { opacity: 0 }],
      13300,
      725,
    )
    play(
      one('.opening-tag'),
      [
        { opacity: 0, transform: 'scale(.88)' },
        { opacity: 1, transform: 'none', offset: 0.08, easing: 'linear' },
        { opacity: 1, offset: 0.84 },
        { opacity: 0 },
      ],
      13970,
      2180,
    )
    // Assemble the real header lockup in staggered vertical slices, then
    // leave a single intact, crisp copy on screen.
    const brand = one('.opening-brand')
    const slats = 16
    for (let i = 0; i < slats; i++) {
      const strip = brand.cloneNode(true)
      strip.style.clipPath = `inset(0 ${((slats - i - 1) * 100) / slats}% 0 ${(i * 100) / slats}%)`
      brand.before(strip)
      play(
        strip,
        [
          { transform: 'translateY(-92%)', opacity: 0 },
          { transform: 'translateY(0)', opacity: 1 },
        ],
        15970 + i * 32,
        460,
        ease,
      )
      play(
        strip,
        [{ visibility: 'visible' }, { visibility: 'hidden' }],
        16930,
        1,
        'steps(1,end)',
        'forwards',
      )
    }
    play(brand, [{ visibility: 'hidden' }, { visibility: 'visible' }], 16930, 1, 'steps(1,end)')
    play(
      one('.opening-signature'),
      [{ transform: 'scale(1.06)' }, { transform: 'scale(1)' }],
      15970,
      1670,
      ease,
    )
  }

  try {
    if (!quiet.matches) animateType()
    screen.hidden = false
    root.setAttribute('data-opening', quiet.matches ? 'still' : 'playing')
    document.addEventListener('DOMContentLoaded', protectPage, { once: true })
    // Even if the animation engine stops reporting completion, the site reopens.
    const exit = play(
      screen,
      [{ opacity: 1 }, { opacity: 0 }],
      duration - 540,
      540,
      'ease-in',
      'forwards',
    )
    exit.onfinish = close
    if (!quiet.matches) sound = openingSound(exit)
    document.addEventListener('visibilitychange', syncPlayback)
    syncPlayback()
  } catch {
    close()
  }
})()
