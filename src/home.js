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

  // Use the actual four examples. No second video download or autoplaying audio.
  const projects = $$('.works .project')
  $('.watch').onclick = () => {
    detail.innerHTML = `<div class="reel">
      <div class="reel-art" aria-hidden="true"></div>
      <div class="reel-panel">
        <small></small><h2 id="title"></h2><p></p>
        <button class="pill lime"></button>
        <div class="reel-progress" aria-hidden="true"></div>
        <div class="reel-controls">
          <button aria-label="${t.back}">←</button>
          <button class="pause"></button>
          <button aria-label="${t.next}">→</button>
        </div>
      </div>
    </div>`
    const reel = $('.reel')
    const art = $('.reel-art')
    const [prev, play, next] = $$('.reel-controls button')
    const tryDemo = $('.reel .pill')
    let index = 0
    function pause(value) {
      state(play, value)
      reel.classList.toggle('hold', value)
    }
    function select(direction) {
      index = (index + direction + projects.length) % projects.length
      const project = projects[index]
      const key = project.dataset.demo
      art.replaceChildren(project.querySelector('.sample').cloneNode(true))
      $('.reel small').textContent = `0${index + 1} / 0${projects.length} · KitaFold`
      $('#title').textContent = t[key]
      $('.reel p').textContent = t[key + 'Sample']
      tryDemo.textContent = t[key + 'Action'] + ' ↗'
      tryDemo.onclick = () => {
        showExample(project, detail)
        modal.scrollTop = 0
        $('.demo-nav button').focus({ preventScroll: true })
      }
      const line = document.createElement('i')
      line.onanimationend = () => {
        if (!reel.isConnected) return
        if (index === projects.length - 1) pause(true)
        else select(1)
      }
      $('.reel-progress').replaceChildren(line)
    }
    play.hidden = quiet.matches
    pause(quiet.matches)
    select(0)
    play.onclick = () => {
      if (
        reel.classList.contains('hold') &&
        index === projects.length - 1 &&
        $('.reel-progress i').getAnimations()[0]?.playState === 'finished'
      )
        select(1)
      pause(!reel.classList.contains('hold'))
    }
    const move = (direction) => {
      pause(true)
      select(direction)
    }
    prev.onclick = () => move(-1)
    next.onclick = () => move(1)
    swipe(art, move)
    modal.showModal()
    modal.scrollTop = 0
  }
})
