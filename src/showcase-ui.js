// Everything in a sample stays in this dialog. Only the service key crosses into the quote.
function openExample(key, artwork) {
  const preview =
    key === 'seo'
      ? `<div class="search-example"><div class="snippet">
      <div class="snippet-host"><img alt="" src="${asset('k.svg')}">kitafold.com</div>
      <div class="snippet-title"></div><div class="snippet-copy"></div></div></div>`
      : artwork.outerHTML
  detail.innerHTML = `<div class="example">${preview}<div class="sample-panel">
      <h2 id="title">${t[key]}</h2><p>${t[key + 'Sample']}</p>
      <div class="sample-controls"></div>
      <a class="pill lime follow" href="${quote}?add=${key}">${t.quote} ↗</a>
    </div></div>`
  const mount = {
    corporate: previewArchitecture,
    shop: previewShop,
    landing: previewRun,
    seo: previewSearch,
  }
  mount[key]($('.sample-controls'), $('.example .sample'))
}

function previewArchitecture(controls, art) {
  controls.innerHTML = `<div class="frames">
    <button aria-label="${t.back}">←</button><output>01 / 02</output>
    <button aria-label="${t.next}">→</button></div>`
  // With two views both directions wrap to the other one.
  function swap() {
    const inside = art.classList.toggle('interior')
    controls.querySelector('output').textContent = inside ? '02 / 02' : '01 / 02'
  }
  for (const button of controls.querySelectorAll('button')) button.onclick = swap
  art.onclick = swap
  let start
  art.addEventListener(
    'touchstart',
    (e) => {
      start = e.touches[0].clientX
    },
    { passive: true },
  )
  art.addEventListener(
    'touchend',
    (e) => {
      if (Math.abs(e.changedTouches[0].clientX - start) > 45) swap()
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
      <div class="bag-controls"><button aria-label="${t.remove}">−</button><button>${t.bag} ＋</button></div>`
  const choices = controls.querySelectorAll('.variants button')
  const [less, more] = controls.querySelectorAll('.bag-controls button')
  function renderBag() {
    const total = counts.reduce((sum, n) => sum + n, 0)
    art.dataset.tone = selected
    art.querySelector('.bag-icon b').textContent = total
    art.querySelectorAll('.chips i').forEach((dot, i) => (dot.hidden = i !== selected))
    choices.forEach((button, i) => button.setAttribute('aria-pressed', i === selected))
    controls.querySelector('output').textContent = `${tones[selected]} × ${counts[selected]}`
    less.disabled = !counts[selected]
    more.disabled = total >= 99
  }
  choices.forEach(
    (button, i) =>
      (button.onclick = () => {
        selected = i
        renderBag()
      }),
  )
  less.onclick = () => {
    counts[selected]--
    renderBag()
  }
  more.onclick = () => {
    counts[selected]++
    renderBag()
  }
  renderBag()
}

function previewRun(controls, art) {
  const distances = ['5K', '10K', '21K']
  controls.innerHTML = `<div class="distances">${distances.map((d) => `<button>${d}</button>`).join('')}</div>
      <button class="join"></button><output></output>`
  const options = controls.querySelectorAll('.distances button')
  const action = controls.querySelector('.join')
  let distance = 0,
    joined = false
  function showRun() {
    options.forEach((button, i) => button.setAttribute('aria-pressed', i === distance))
    art
      .querySelectorAll('.sample-base b')
      .forEach((d, i) => d.classList.toggle('picked', i === distance))
    action.textContent = joined ? t.reset : t.joinRun + ' ↗'
    controls.querySelector('output').textContent = joined
      ? `✓ ${distances[distance]} · ${t.signedUp}`
      : ''
  }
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
  }
  showRun()
}

function previewSearch(controls) {
  controls.innerHTML = `<label>${t.headline}<input maxlength="100"></label>
    <label>${t.description}<textarea rows="3" maxlength="250"></textarea></label>`
  for (const [input, output, fallback] of [
    [controls.querySelector('input'), $('.snippet-title'), t.servicesTitle + ' — KitaFold'],
    [controls.querySelector('textarea'), $('.snippet-copy'), t.intro],
  ]) {
    input.value = fallback
    input.oninput = () => (output.textContent = input.value.trim() || fallback)
    input.oninput()
  }
}
