// Keep each interactive scene in memory only. Revisit a demo without losing edits.
// The quote links are built from the catalogue key, never from customer input.
const sampleViews = new Map()

function showExample(button, region, service = button.dataset.demo) {
  const key = button.dataset.demo
  const embedded = region.id === 'live-example'
  const choices = $$('.project[data-demo]')
  if (!sampleViews.has(key)) {
    const view = document.createElement('section')
    view.className = 'example'
    const preview =
      key === 'seo'
        ? `<div class="search-example"><div class="snippet">
          <div class="snippet-host"><img alt="" src="${asset('k.svg')}">kitafold.com</div>
          <div class="snippet-title"></div><div class="snippet-copy"></div></div></div>`
        : button.querySelector('.sample').outerHTML
    view.innerHTML = `${preview}<div class="sample-panel">
      <div class="demo-line"><small class="guide-label">${t[key + 'Action']}</small>
        <button class="reset-demo">${t.reset} ↺</button></div>
      <h2 id="${embedded ? 'example-name' : 'title'}">${t[key]}</h2>
      <p>${t[key + 'Sample']}</p><div class="sample-controls"></div>
      <small class="privacy-note">${t.localDemo}</small>
      <a class="pill lime follow" href="${quote}?add=${key}">${t.quote} ↗</a>
    </div>`
    const mount = {
      corporate: previewArchitecture,
      shop: previewShop,
      landing: previewRun,
      seo: previewSearch,
    }
    mount[key](
      view.querySelector('.sample-controls'),
      view.querySelector('.sample') || view.querySelector('.search-example'),
    )
    if (key === 'seo' && $('#feature-switch')) enableSnippetDownload(view)
    view.querySelector('.reset-demo').onclick = () => {
      sampleViews.delete(key)
      showExample(button, region, view.dataset.service)
      region.querySelector('.reset-demo').focus({ preventScroll: true })
    }
    sampleViews.set(key, view)
  }
  const view = sampleViews.get(key)
  // The business and corporate packages share an architectural preview.
  view.dataset.service = service
  view.querySelector('h2').textContent = t[service]
  view.querySelector('.follow').href = quote + '?add=' + service
  if (embedded) {
    choices.forEach((item) => item.setAttribute('aria-pressed', item === button))
    region.replaceChildren(view)
  } else {
    let bar = region.querySelector('.demo-nav')
    if (!bar) {
      bar = document.createElement('div')
      bar.className = 'demo-nav'
      bar.innerHTML = `<button aria-label="${t.back}">←</button><span></span><button aria-label="${t.next}">→</button>`
      region.replaceChildren(bar)
    }
    const index = choices.indexOf(button)
    bar.querySelector('span').setAttribute('aria-live', 'polite')
    bar.querySelector('span').textContent =
      `${String(index + 1).padStart(2, '0')} / ${String(choices.length).padStart(2, '0')}`
    bar.querySelectorAll('button').forEach((control, i) => {
      const next = choices[(index + (i ? 1 : -1) + choices.length) % choices.length]
      control.setAttribute('aria-label', (i ? t.next : t.back) + ' · ' + t[next.dataset.demo])
      control.onclick = () => {
        showExample(next, region)
        modal.scrollTop = 0
      }
    })
    region.querySelector('.example')?.remove()
    region.append(view)
    const link = $('.all-work a')
    if (link) link.hash = 'demo-' + key
  }
  if (!reduced)
    view.animate([{ opacity: 0.45, transform: 'translateY(6px)' }, {}], {
      duration: 320,
      easing: 'ease-out',
    })
}

function installTryout() {
  const choices = $$('.sample-selector .project')
  const filter = $('.demo-filter select')
  const stage = $('#live-example')
  function select(button, updateUrl = true) {
    showExample(button, stage)
    if (updateUrl && location.protocol !== 'file:')
      history.replaceState(history.state, '', '#demo-' + button.dataset.demo)
  }
  choices.forEach((button) => (button.onclick = () => select(button)))
  function applyFilter() {
    for (const button of choices)
      button.hidden = filter.value !== 'all' && button.dataset.kind !== filter.value
    const first = choices.find((button) => !button.hidden)
    if (!choices.some((button) => !button.hidden && button.getAttribute('aria-pressed') === 'true'))
      select(first)
  }
  filter.onchange = applyFilter
  function fromLink() {
    // Keep the current demo and filter when moving between sections on the work page.
    if (stage.querySelector('.example') && !location.hash.startsWith('#demo-')) return
    filter.value = 'all'
    choices.forEach((button) => (button.hidden = false))
    const target = choices.find((button) => location.hash === '#demo-' + button.dataset.demo)
    if (location.hash === '#demo-business') {
      showExample(
        choices.find((b) => b.dataset.demo === 'corporate'),
        stage,
        'business',
      )
    } else select(target || choices[0], false)
    if (target || location.hash === '#demo-business')
      $('#projects').scrollIntoView({ behavior: 'instant' })
  }
  fromLink()
  window.addEventListener('hashchange', fromLink)
}

function previewArchitecture(controls, art) {
  controls.innerHTML = `<label>${t.demoBrand}<input autocomplete="off" maxlength="22" placeholder="Arch Studio"></label>
    <div class="frames">
      <button aria-label="${t.back}">←</button><output>01 / 02</output>
      <button aria-label="${t.next}">→</button></div>
    <div class="views">
      <button aria-label="01" aria-pressed="true"></button>
      <button aria-label="02" aria-pressed="false"></button></div>`
  const logo = art.querySelector('.arch-studio')
  const brand = controls.querySelector('input')
  brand.oninput = () => {
    logo.lastChild.textContent = brand.value.trim() || brand.placeholder
  }
  const views = controls.querySelectorAll('.views button')
  function setFrame(inside) {
    art.classList.toggle('interior', inside)
    controls.querySelector('output').textContent = inside ? '02 / 02' : '01 / 02'
    views.forEach((button, i) => button.setAttribute('aria-pressed', inside === Boolean(i)))
  }
  views.forEach((button, i) => (button.onclick = () => setFrame(Boolean(i))))
  const swap = () => setFrame(!art.classList.contains('interior'))
  for (const button of controls.querySelectorAll('.frames button')) button.onclick = swap
  let start,
    swiped = false
  art.onclick = () => {
    if (!swiped) swap()
  }
  art.onpointerdown = () => {
    swiped = false
  }
  art.addEventListener(
    'touchstart',
    (e) => {
      start = e.touches[0]
    },
    { passive: true },
  )
  art.addEventListener(
    'touchend',
    (e) => {
      if (!start) return
      const dx = Math.abs(e.changedTouches[0].clientX - start.clientX)
      const dy = Math.abs(e.changedTouches[0].clientY - start.clientY)
      swiped = dx > 45 && dx > dy
      if (swiped) swap()
      start = null
    },
    { passive: true },
  )
}

function previewShop(controls, art) {
  const tones = t.tones.split(',')
  const counts = tones.map(() => 0)
  let selected = 0
  controls.innerHTML = `<div class="variants" role="group" aria-label="${t.color}">
      ${tones.map((name) => `<button aria-label="${name}"><i></i></button>`).join('')}
      <output></output></div>
      <div class="bag-controls"><button aria-label="${t.remove}">−</button><button>${t.bag} ＋</button></div>
      <div class="mini-cart" hidden><div>${tones.map((name) => `<button><span>${name}</span><b></b></button>`).join('')}</div>
        <button class="checkout">${t.checkout} →</button></div>
      <div role="status" class="receipt" hidden>✓ ${t.checkoutDone}</div>`
  const choices = controls.querySelectorAll('.variants button')
  const [less, more] = controls.querySelectorAll('.bag-controls button')
  const cart = controls.querySelector('.mini-cart')
  const lines = cart.querySelectorAll('div button')
  const receipt = controls.querySelector('.receipt')
  let review
  function renderBag() {
    review?.refresh()
    const total = counts.reduce((sum, n) => sum + n, 0)
    art.dataset.tone = selected
    art.querySelector('.bag-icon b').textContent = total
    art.querySelectorAll('.chips i').forEach((dot, i) => (dot.hidden = i !== selected))
    choices.forEach((button, i) => {
      button.setAttribute('aria-pressed', i === selected)
      lines[i].hidden = !counts[i]
      lines[i].querySelector('b').textContent = '× ' + counts[i]
    })
    controls.querySelector('output').textContent = `${tones[selected]} × ${counts[selected]}`
    less.disabled = !counts[selected]
    more.disabled = total >= 99
    cart.hidden = !total
    receipt.hidden = true
  }
  choices.forEach((button, i) => {
    button.onclick = lines[i].onclick = () => {
      selected = i
      renderBag()
    }
  })
  less.onclick = () => {
    counts[selected]--
    renderBag()
  }
  more.onclick = () => {
    counts[selected]++
    renderBag()
  }
  cart.querySelector('.checkout').onclick = () => {
    const summary = tones.flatMap((name, i) => (counts[i] ? [name + ' × ' + counts[i]] : [])).join(' · ')
    counts.fill(0)
    renderBag()
    receipt.textContent = '✓ ' + t.checkoutDone + ' · ' + summary
    receipt.hidden = false
    more.focus({ preventScroll: true })
  }
  if ($('#feature-switch')) review = enableOrderReview(controls,counts,tones)
  renderBag()
}

function previewRun(controls, art) {
  const distances = ['5K', '10K', '21K']
  controls.innerHTML = `<div class="distances">${distances.map((d) => `<button>${d}</button>`).join('')}</div>
      <label>${t.nickname}<input autocomplete="off" placeholder="Runner" maxlength="18"></label>
      <button class="join"></button><output></output>
      <a class="ticket-link" download="Tempo-demo.svg" hidden>${t.download} ↓</a>`
  const options = controls.querySelectorAll('.distances button')
  const action = controls.querySelector('.join')
  const nickname = controls.querySelector('input')
  const file = controls.querySelector('.ticket-link')
  art.insertAdjacentHTML(
    'beforeend',
    `<div class="race-pass" hidden><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300" font-family="Arial, sans-serif" fill="#161613">
    <rect width="600" height="300" rx="20" fill="#fffbee"/>
    <path d="M465 0v300" stroke="#181715" stroke-dasharray="6 7" stroke-width="2"/>
    <text x="32" y="47" font-size="23" font-weight="bold" font-style="italic">TEMPO RUN CLUB</text>
    <text x="25" y="189" font-size="155" font-weight="bold" letter-spacing="-9" fill="#f0440a"></text>
    <text x="33" y="259" font-size="30" font-weight="bold"></text>
    <text transform="translate(546,260) rotate(-90)" font-size="30" letter-spacing="3" font-weight="bold">DEMO PASS</text></svg></div>`,
  )
  const pass = art.querySelector('.race-pass')
  let distance = 0,
    joined = false
  function showRun() {
    options.forEach((button, i) => button.setAttribute('aria-pressed', i === distance))
    art
      .querySelectorAll('.sample-base b')
      .forEach((d, i) => d.classList.toggle('picked', i === distance))
    action.textContent = joined ? t.close + ' ×' : t.joinRun + ' ↗'
    controls.querySelector('output').textContent = joined
      ? `✓ ${distances[distance]} · ${t.signedUp}`
      : ''
    pass.hidden = file.hidden = !joined
    if (!joined) {
      file.removeAttribute('href')
      return
    }
    const texts = pass.querySelectorAll('text')
    texts[1].textContent = distances[distance]
    const name = nickname.value.trim() || nickname.placeholder
    texts[2].textContent = name
    texts[2].setAttribute('font-size', Math.min(32, Math.floor(380 / name.length)))
    file.href =
      'data:image/svg+xml;charset=utf-8,' +
      encodeURIComponent(new XMLSerializer().serializeToString(pass.querySelector('svg')))
  }
  nickname.oninput = showRun
  options.forEach(
    (button, i) =>
      (button.onclick = () => {
        distance = i
        joined = false
        showRun()
      }),
  )
  action.onclick = () => {
    joined = !joined
    showRun()
    if (joined && pass.getBoundingClientRect().top < 60)
      pass.scrollIntoView({ block: 'nearest', behavior: reduced ? 'instant' : 'smooth' })
  }
  showRun()
}

function previewSearch(controls, art) {
  controls.innerHTML = `<div class="devices"><button>${t.desktopView}</button><button>${t.phoneView}</button></div>
    <label><span>${t.headline}<small></small></span><input autocomplete="off" maxlength="100"></label>
    <label><span>${t.description}<small></small></span><textarea autocomplete="off" rows="3" maxlength="250"></textarea></label>`
  const devices = controls.querySelectorAll('button')
  function choose(mobile) {
    art.classList.toggle('mobile-snippet', mobile)
    devices.forEach((button, i) => button.setAttribute('aria-pressed', mobile === Boolean(i)))
  }
  devices.forEach((button, i) => (button.onclick = () => choose(Boolean(i))))
  choose(matchMedia('(max-width: 640px)').matches)
  for (const [input, output, fallback] of [
    [
      controls.querySelector('input'),
      art.querySelector('.snippet-title'),
      t.servicesTitle + ' — KitaFold',
    ],
    [controls.querySelector('textarea'), art.querySelector('.snippet-copy'), t.intro],
  ]) {
    input.value = fallback
    input.oninput = () => {
      output.textContent = input.value.trim() || fallback
      input.closest('label').querySelector('small').textContent =
        input.value.length + ' / ' + input.maxLength
    }
    input.oninput()
  }
}
