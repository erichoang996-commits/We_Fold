const $ = (s) => document.querySelector(s)
const $$ = (s) => [...document.querySelectorAll(s)]
const { t, root, config, quote, lang, references, quoteScopes, share } = JSON.parse($('#state').textContent)
const asset = (file) => window.kfOffline?.files[file] || root + 'assets/' + file
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const menu = $('#menu')
installLanguageMenu()
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', open)
  menu.setAttribute('aria-label', open ? t.close : t.menu)
  $('#nav').classList.toggle('open', open)
}
menu.onclick = (event) => {
  const opening = menu.getAttribute('aria-expanded') !== 'true'
  toggleMenu(opening)
  if (opening && !event.detail) $('#nav a').focus({ preventScroll: true })
}
$('#nav').addEventListener('focusout', (e) => {
  if (e.relatedTarget && e.relatedTarget !== menu && !e.currentTarget.contains(e.relatedTarget))
    toggleMenu(false)
})
document.addEventListener('click', (e) => {
  if (!e.target.closest('#menu')) toggleMenu(false)
  if (!e.target.closest('.langs')) $('.langs').open = false
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if ($('#nav').classList.contains('open')) menu.focus({ preventScroll: true })
    toggleMenu(false)
    $('.langs').open = false
  }
})
function state(button, paused) {
  button.classList.toggle('stopped', paused)
  button.setAttribute('aria-label', paused ? t.play : t.pause)
}
// When GPU acceleration isn't available, use the same rendered geometry.
function videoSculpture(stage, image, shape, paused) {
  const video = document.createElement('video')
  video.loop = video.muted = video.playsInline = true
  video.setAttribute('aria-hidden', 'true')
  video.preload = 'none'
  stage.append(video)
  let visible = true
  function update() {
    if (!paused && visible && !document.hidden) {
      video.play().catch((e) => {
        if (e.name === 'NotAllowedError' && !paused) $('#pause').click()
      })
    } else video.pause()
  }
  function select(i) {
    image.hidden = false
    video.style.opacity = 0
    video.poster = image.currentSrc || image.src
    video.src = asset((i === 0 && innerWidth < 741 ? 'mobile' : 'anim' + i) + '.mp4')
    update()
  }
  video.onplaying = () => {
    image.hidden = true
    video.style.opacity = 1
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    update()
  }).observe(stage)
  document.addEventListener('visibilitychange', update)
  stage.onpointermove = (e) => {
    if (reduced || paused || e.pointerType === 'touch') return
    const r = stage.getBoundingClientRect()
    video.style.transform =
      'perspective(900px) rotateY(' +
      ((e.clientX - r.left) / r.width - 0.5) * 22 +
      'deg) rotateX(' +
      (0.5 - (e.clientY - r.top) / r.height) * 22 +
      'deg)'
  }
  stage.onpointerleave = () => (video.style.transform = '')
  select(shape)
  return {
    select,
    pause(value) {
      paused = value
      update()
    },
  }
}
if ($('.stage')) {
  const stage = $('.stage'),
    image = $('.stage img'),
    canvas = $('.stage canvas'),
    pause = $('#pause')
  let paused = reduced,
    art,
    index = 0,
    touch
  function animate(value) {
    paused = value
    state(pause, paused)
    art?.pause(paused)
    document.body.classList.toggle('paused', paused)
  }
  function change(step) {
    index = (index + step + 3) % 3
    image.removeAttribute('srcset')
    image.src = asset('fold-' + index + '.webp')
    art?.select(index)
    $('.fig').textContent = 'Fold 0' + (index + 1)
    $('.track b').style.transform = 'translateX(' + index * 100 + '%)'
    stage.classList.remove('swap')
    void stage.offsetWidth
    stage.classList.add('swap')
  }
  animate(paused)
  pause.onclick = () => animate(!paused)
  $('#prev').onclick = () => change(-1)
  $('#next').onclick = () => change(1)
  stage.onpointerdown = (e) => {
    touch = e.clientX
    stage.setPointerCapture(e.pointerId)
  }
  stage.onpointerup = (e) => {
    if (Math.abs(e.clientX - touch) > 45) change(e.clientX > touch ? -1 : 1)
  }
  canvas.addEventListener('webglcontextlost', () => {
    image.hidden = false
    pause.hidden = true
  })
  function init() {
    try {
      art = sculpture(canvas, index)
    } catch {}
    if (art) {
      image.hidden = true
      animate(paused)
    } else {
      canvas.hidden = true
      art = videoSculpture(stage, image, index, paused)
      animate(paused)
    }
  }
  requestAnimationFrame(() => requestAnimationFrame(init))
}
const comparison = $('.comparison')
if (comparison) {
  const slider = comparison.querySelector('input')
  function updateComparison() {
    const value = slider.valueAsNumber
    comparison.style.setProperty('--split', value + '%')
    slider.setAttribute('aria-valuetext', `${t.before} ${value}% · ${t.after} ${100 - value}%`)
    for (const button of comparison.querySelectorAll('[data-split]'))
      button.setAttribute('aria-pressed', button.dataset.split === slider.value)
  }
  slider.oninput = updateComparison
  for (const button of comparison.querySelectorAll('[data-split]')) {
    button.onclick = () => {
      slider.value = button.dataset.split
      updateComparison()
    }
  }
  updateComparison()
}
installMotion()
const comparePlans = $('#compare-plans')
if (comparePlans) {
  const choices = $$('.choose-pair select')
  function compare() {
    const keys = choices.map((select) => select.value)
    choices.forEach((select, i) => {
      for (const option of select.options) option.disabled = option.value === keys[1 - i]
    })
    const pair = $('.plan-pair')
    const offers = $$('.plan-pair [data-offer]')
    for (const offer of offers) offer.hidden = !keys.includes(offer.dataset.offer)
    // Keep screen reader and keyboard order aligned with the two selectors.
    for (const key of keys) pair.append(offers.find((offer) => offer.dataset.offer === key))
  }
  comparePlans.addEventListener('change', compare)
  compare()
}

function openLinkedTool() {
  if (comparePlans && location.hash === '#compare-plans') comparePlans.open = true
  const target = document.getElementById(location.hash.slice(1))
  if (target?.matches('[data-filter]')) target.click()
  if (target?.matches('.page-pricing h3[id^="service-"]')) {
    const row = target.closest('.row')
    if (row.hidden) $('[data-filter=all]').click()
    const details = row.querySelector('.scope-more')
    if (details) details.open = true
    target.scrollIntoView({ block: 'start' })
  }
}

const goals = $$('[data-goal]')
goals.forEach((choice) => {
  choice.onclick = () => {
    if (choice.getAttribute('aria-pressed') === 'true') return
    goals.forEach((button) => button.setAttribute('aria-pressed', button === choice))
    for (const result of $$('[data-suggestion]')) {
      result.hidden = result.dataset.suggestion !== choice.dataset.goal
      if (!result.hidden && !reduced)
        result.animate([{ opacity: 0.35, transform: 'translateY(10px)' }, {}], {
          duration: 300,
          easing: 'ease-out',
        })
    }
  }
})
$$('[data-filter]').forEach(
  (filter) =>
    (filter.onclick = () => {
      const target = document.getElementById(location.hash.slice(1))
      if (target?.matches('[data-filter]') && target !== filter && !window.kfOffline && location.protocol !== 'file:')
        history.replaceState(null, '', location.pathname + location.search)
      $$('[data-filter]').forEach((el) => el.setAttribute('aria-pressed', el === filter))
      const planNote = $('[data-plan-note]')
      if (planNote) planNote.hidden = !['all', 'addons', 'monthly', 'motionSupport', 'careFilter'].includes(filter.dataset.filter)
      $$('[data-kind]').forEach((el) => {
        el.hidden =
          filter.dataset.filter !== 'all' &&
          el.dataset.kind !== filter.dataset.filter &&
          el.dataset.category !== filter.dataset.filter &&
          el.dataset.focus !== filter.dataset.filter &&
          el.dataset.section !== filter.dataset.filter
        if (!el.hidden && !reduced)
          el.animate([{ opacity: 0.3, transform: 'translateY(12px)' }, {}], {
            duration: 420,
            easing: 'ease-out',
          })
      })
      for (const group of $$('[data-price-group]'))
        group.hidden = !group.querySelector('[data-kind]:not([hidden])')
    }),
)
openLinkedTool()
addEventListener('hashchange', openLinkedTool)
const modal = $('dialog'),
  detail = $('#detail')
$('#close').onclick = () => modal.close()
modal.onclick = (e) => {
  if (e.target === modal) modal.close()
}
modal.addEventListener('close', () => {
  // A second sample can open before the previous close event is delivered.
  if (!modal.open) detail.replaceChildren()
})
if ($('#self-check')) installSelfCheck($('#self-check'), modal, detail)
function openDemo(button) {
  const key = button.dataset.demo
  if (button.classList.contains('project')) showExample(button, detail)
  else openExperiment(key)
  modal.showModal()
  modal.scrollTop = 0
}
$$('.project[data-demo],.demos [data-demo]').forEach((btn) => (btn.onclick = () => openDemo(btn)))
const fx = installCurrency()
if (share && typeof installSharing === 'function') installSharing(share)
if ($('#feature-switch')) installFeatures()
else if ($('#live-example')) installTryout()
// Keep only a non-personal referral ID in this tab. Show it before it can be submitted.
const referralSlot = $('[data-via]')
const referralKey = config.demo ? 'kf-demo-via' : 'kf-via'
const referralQuery = new URLSearchParams(window.kfOffline?.search || location.search)
let referralCode = referralQuery.get('via')
try {
  if (referralCode === null) referralCode = sessionStorage.getItem(referralKey)
} catch {}
if (!/^KF-[A-F0-9]{12}$/.test(referralCode || '')) referralCode = ''
if (referralCode) {
  try { sessionStorage.setItem(referralKey, referralCode) } catch {}
  if (referralSlot) {
    referralSlot.hidden = false
    referralSlot.querySelector('strong').textContent = referralCode
    referralSlot.querySelector('button').onclick = () => {
      referralCode = ''
      referralSlot.hidden = true
      try { sessionStorage.removeItem(referralKey) } catch {}
    }
  }
}
if (referralQuery.has('via') && !window.kfOffline && location.protocol !== 'file:') {
  referralQuery.delete('via')
  history.replaceState(null, '', location.pathname + (referralQuery.size ? '?' + referralQuery : '') + location.hash)
}
if ($('#connect-form')) installConnection()
if ($('#result')) installQuotation(fx, quoteScopes)
