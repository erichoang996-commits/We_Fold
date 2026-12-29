function openExperiment(key) {
  if (!experiments.includes(key)) return
  const name = t[key]
  const resource =
    key === 'kinetic'
      ? `<video src="${asset('fold.mp4')}" poster="${asset('poster.webp')}" muted playsinline loop controls ${reduced ? '' : 'autoplay'}></video>`
      : ''
  const service = key === 'planner' ? 'features' : 'web'
  detail.innerHTML = `<h2 id="title">${name}</h2><p>${t[key + 'D'] || ''}</p>${resource}<div id="demo"></div>
    <a class="under follow" href="${quote}?add=${service}">${t.project} ↗</a>`
  if (key === 'poster') editPoster()
  if (key === 'planner') planner()
  if (key === 'kinetic') {
    const video = detail.querySelector('video')
    const rates = [0.5, 1, 1.5, 2]
    $('#demo').innerHTML =
      `<div class="play-rates" role="group" aria-label="${t.playRate}"><span>${t.playRate}</span>${rates.map((rate) => `<button aria-pressed="${rate === 1}">${rate}×</button>`).join('')}</div>`
    const buttons = $$('.play-rates button')
    buttons.forEach(
      (b, i) =>
        (b.onclick = () => {
          video.playbackRate = rates[i]
        }),
    )
    video.onratechange = () =>
      buttons.forEach((b, i) => b.setAttribute('aria-pressed', rates[i] === video.playbackRate))
  }
}
function editPoster() {
  const colors = ['#ff562c', '#a3ff19', '#93b2ff', '#e7d9bd']
  let color = colors[0]
  $('#demo').innerHTML = `<div class="editor"><div id="art"></div><div>
    <label>${t.headline}<input maxlength="14" value="Forma"></label>${t.color}
    <div class="swatches">${colors.map((c) => `<button aria-label="${t.color} ${c}" style="background:${c}"></button>`).join('')}</div>
    <a download="KitaFold.svg" class="pill ink">${t.download} ↓</a></div></div>`
  function update() {
    const svg = poster($('.editor input').value.trim() || 'Forma', color)
    $('#art').innerHTML = svg
    $('.editor a').href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
    $$('.swatches button').forEach((b, i) => b.setAttribute('aria-pressed', color === colors[i]))
  }
  $$('.swatches button').forEach(
    (b, i) =>
      (b.onclick = () => {
        color = colors[i]
        update()
      }),
  )
  $('.editor input').oninput = update
  update()
}
function planner() {
  let items = [
      { name: t.web, col: 0 },
      { name: t.seo, col: 1 },
      { name: t.pages, col: 2 },
    ],
    drag = null
  $('#demo').innerHTML =
    `<form class="new-task"><input aria-label="${t.task}" placeholder="${t.task}" required maxlength="48"><button class="pill ink">+ ${t.add}</button></form><progress aria-label="${t.done}" max="3" value="1"></progress><div class="board"></div>`
  function render() {
    $('progress').max = items.length || 1
    $('progress').value = items.filter((item) => item.col === 2).length
    $('.board').innerHTML = [t.todo, t.doing, t.done]
      .map((s, i) => `<article>${s} (${items.filter((item) => item.col === i).length})</article>`)
      .join('')
    const columns = $$('.board article')
    columns.forEach((c, i) => {
      c.ondragover = (e) => {
        e.preventDefault()
        c.classList.add('over')
      }
      c.ondragleave = () => c.classList.remove('over')
      c.ondrop = (e) => {
        e.preventDefault()
        if (drag) {
          drag.col = i
          drag = null
          render()
        }
      }
    })
    items.forEach((item) => {
      const node = document.createElement('div')
      node.className = 'task'
      node.draggable = true
      node.ondragstart = () => (drag = item)
      node.ondragend = () => {
        drag = null
        columns.forEach((c) => c.classList.remove('over'))
      }
      node.textContent = item.name
      const line = document.createElement('div')
      line.className = 'spread'
      ;[-1, 0, 1].forEach((step, i) => {
        const b = document.createElement('button')
        b.textContent = ['←', '×', '→'][i]
        b.setAttribute('aria-label', [t.back, t.remove, t.next][i] + ' ' + item.name)
        b.disabled = item.col + step < 0 || item.col + step > 2
        b.onclick = () => {
          if (step) item.col += step
          else items = items.filter((it) => it !== item)
          render()
        }
        line.append(b)
      })
      node.append(line)
      columns[item.col].append(node)
    })
  }
  $('.new-task').onsubmit = (e) => {
    e.preventDefault()
    const input = $('.new-task input')
    if (input.value.trim()) items.push({ name: input.value.trim(), col: 0 })
    input.value = ''
    render()
  }
  render()
}

// Each example keeps its own edits while switching. No entries are submitted.
function installFeatures() {
  for (const cover of $$('.demos .cover')) {
    const open = cover.closest('.demos > div').querySelector('button')
    cover.onclick = () => open.click()
  }
  const stage = $('#live-example')
  const tabs = $$('#feature-switch [data-demo]')
  let calendar
  function choose(tab, push = false, service = tab.dataset.demo) {
    for (const btn of tabs) btn.setAttribute('aria-pressed', btn === tab)
    if (tab.dataset.demo === 'book') {
      calendar ||= booking()
      stage.replaceChildren(calendar)
    } else showExample(tab, stage, service)
    stage.setAttribute('aria-label', t[tab.dataset.demo + 'Tab'])
    if (push && /^https?:$/.test(location.protocol))
      history.replaceState(history.state, '', '#demo-' + tab.dataset.demo)
  }
  function fromLink() {
    if (location.hash === '#demo-business')
      return choose(tabs.find(btn => btn.dataset.demo === 'corporate'), false, 'business')
    const active = tabs.find((btn) => location.hash === '#demo-' + btn.dataset.demo)
    if (active || !stage.firstElementChild) choose(active || tabs[0])
  }
  tabs.forEach((tab) => (tab.onclick = () => choose(tab, true)))
  window.addEventListener('hashchange', fromLink)
  fromLink()
}

function booking() {
  const view = document.createElement('section')
  view.className = 'example appointment'
  const times = ['10:00', '12:00', '14:00', '16:00']
  const min = new Date()
  min.setHours(12, 0, 0, 0)
  min.setDate(min.getDate() + 1)
  const dateKey = (day) =>
    [day.getFullYear(), day.getMonth() + 1, day.getDate()]
      .map((x) => String(x).padStart(2, '0'))
      .join('-')
  const pretty = (date, opts) => date.toLocaleDateString(lang, { calendar: 'gregory', ...opts })
  const week = Array.from({ length: 7 }, (_, i) =>
    pretty(new Date(2025, 0, 6 + i), { weekday: 'short' }),
  )
  view.innerHTML = `<div class="calendar">
     <div class="spread"><strong lang="en">◒ Orbit</strong><span>DEMO</span></div>
     <div class="month"><button aria-label="${t.back}">←</button><b aria-live="polite"></b><button aria-label="${t.next}">→</button></div>
     <div class="week">${week.map((day) => `<span>${day}</span>`).join('')}</div>
     <div class="days"></div>
    </div>
    <div class="sample-panel">
      <div class="demo-line"><small class="guide-label">${t.date} · ${t.time}</small><button class="reset-demo">${t.reset} ↺</button></div>
      <h2>${t.book}</h2><p>${t.bookD}</p>
      <form class="reserve sample-controls">
       <label>${t.date}<input type="date" required min="${dateKey(min)}" max="9999-12-31"></label>
       <fieldset><legend>${t.time}</legend><div>${times.map((time) => `<label><input type="radio" name="slot" required value="${time}"><span>${time}</span></label>`).join('')}</div></fieldset>
       <button class="pill ink">${t.confirm} ↗</button>
      </form>
      <div class="book-result" hidden>
        <div class="success" role="status" tabindex="-1"></div>
        <button id="change" class="pill ink">${t.change}</button><button id="cancel" class="pill outline">${t.cancel}</button>
      </div>
      <small class="privacy-note">${t.localDemo}</small>
      <a class="pill lime follow" href="${quote}?add=scheduling">${t.quote} ↗</a>
    </div>`
  const q = (sel) => view.querySelector(sel)
  const form = q('form')
  const input = q('[type=date]')
  const result = q('.book-result')
  const days = q('.days')
  const [prev, next] = view.querySelectorAll('.month button')
  let month
  function render(date) {
    const y = date.getFullYear(),
      m = date.getMonth()
    month = new Date(y, m, 1)
    q('.month b').textContent = pretty(month, { year: 'numeric', month: 'long' })
    prev.disabled = form.hidden || month <= min
    next.disabled = form.hidden || (m === 11 && y === 9999)
    const offset = (month.getDay() + 6) % 7
    const last = new Date(y, m + 1, 0).getDate()
    days.replaceChildren()
    for (let i = 1; i <= last; i++) {
      const day = new Date(y, m, i, 12)
      const key = dateKey(day)
      const b = document.createElement('button')
      if (i === 1) b.style.gridColumnStart = offset + 1
      b.textContent = i
      b.setAttribute('aria-label', pretty(day, { dateStyle: 'full' }))
      b.setAttribute('aria-pressed', key === input.value)
      b.disabled = day < min || form.hidden
      b.onclick = () => {
        input.value = key
        days.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed', false)
        b.setAttribute('aria-pressed', true)
        if (innerWidth <= 760 && form.getBoundingClientRect().bottom > innerHeight)
          form.scrollIntoView({ block: 'nearest', behavior: reduced ? 'instant' : 'smooth' })
      }
      days.append(b)
    }
  }
  function edit(reset) {
    result.hidden = true
    form.hidden = false
    q('[download]')?.remove()
    if (reset) {
      input.value = dateKey(min)
      form.elements.slot.value = times[0]
      q('.success').textContent = ''
    }
    render(new Date(input.value + 'T12:00:00'))
  }
  function changeMonth(delta) {
    // Do not confirm a date left over from a previously displayed month.
    input.value = ''
    render(new Date(month.getFullYear(), month.getMonth() + delta, 1))
  }
  prev.onclick = () => changeMonth(-1)
  next.onclick = () => changeMonth(1)
  input.onchange = () => {
    if (input.validity.valid) render(new Date(input.value + 'T12:00:00'))
    else days.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed', false)
  }
  form.onsubmit = (e) => {
    e.preventDefault()
    const d = input.value,
      time = form.elements.slot.value
    form.hidden = true
    result.hidden = false
    q('.success').textContent = '✓ ' + t.booked + ' · ' + d + ' · ' + time
    // Floating calendar times match the local time the visitor picked.
    const stamp = new Date().toISOString().replace(/[-:]|\.\d{3}/g, '')
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//KitaFold//Orbit Demo//EN',
      'BEGIN:VEVENT',
      'UID:orbit-' + Date.now() + '@kitafold.com',
      'DTSTAMP:' + stamp,
      'DTSTART:' + d.replaceAll('-', '') + 'T' + time.replace(':', '') + '00',
      'DURATION:PT1H',
      'SUMMARY:Orbit DEMO (KitaFold)',
      'TRANSP:TRANSPARENT',
      'END:VEVENT',
      'END:VCALENDAR',
      '',
    ].join('\r\n')
    const download = document.createElement('a')
    download.className = 'under'
    download.download = 'Orbit-demo.ics'
    download.textContent = t.saveFile + ' · ICS ↓'
    download.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(ics)
    result.append(download)
    render(new Date(d + 'T12:00:00'))
    q('.success').focus()
  }
  q('#change').onclick = () => {
    edit(false)
    input.focus()
  }
  q('#cancel').onclick = () => {
    edit(true)
    input.focus()
  }
  q('.reset-demo').onclick = () => edit(true)
  edit(true)
  return view
}

function textDownload(link, content) {
  link.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent('\uFEFF' + content)
}

// The optional test price belongs to the sample product only. Never add it to a quote.
function enableOrderReview(controls, counts, tones) {
  const cart = controls.querySelector('.mini-cart')
  const checkout = cart.querySelector('.checkout')
  const finish = checkout.onclick
  const receipt = controls.querySelector('.receipt')
  controls.querySelector('.bag-controls').insertAdjacentHTML(
    'beforebegin',
    `<div class="demo-prices">
          <label>${t.unitPrice}<input type="number" class="unit-price" inputmode="decimal" min="0.01" step="0.01" max="1000000"></label>
          <label>${t.shipping} (USD)<input type="number" class="shipping" inputmode="decimal" min="0" step="0.01" max="1000000" placeholder="0.00"></label>
        </div>`,
  )
  cart.insertAdjacentHTML('beforebegin', '<output class="cart-sum" aria-live="polite"></output>')
  cart.insertAdjacentHTML(
    'afterend',
    `<div hidden class="review">
    <strong>${t.reviewOrder}</strong><p></p><button class="pill ink">${t.demoOrder}</button> <button class="under">${t.back}</button>
    </div>`,
  )
  controls.insertAdjacentHTML(
    'beforeend',
    `<a class="under" download="Sona-demo.txt" hidden>${t.saveFile} · TXT ↓</a>`,
  )
  const file = controls.querySelector('[download]')
  const input = controls.querySelector('.unit-price')
  const shipping = controls.querySelector('.shipping')
  const total = controls.querySelector('.cart-sum')
  const review = controls.querySelector('.review')
  const [confirm, back] = review.querySelectorAll('button')
  checkout.textContent = t.reviewOrder + ' →'
  function showTotal() {
    const qty = counts.reduce((a, b) => a + b, 0)
    const cost = input.validity.valid && input.value ? cents(input.valueAsNumber.toFixed(2)) : null
    shipping.disabled = cost === null
    total.hidden = !qty
    if (cost === null || !shipping.validity.valid) {
      total.textContent = t.total + ' · × ' + qty
      return
    }
    // Input amounts already include tax. Show the included part without adding it again.
    const fee = shipping.value ? cents(shipping.valueAsNumber.toFixed(2)) : 0
    const gross = cost * qty + fee
    const tax = gross - roundRatio(BigInt(gross) * 10000n, 10000n + BigInt(config.taxBps))
    total.textContent = [
      fx.money(cost) + ' × ' + qty + ' + ' + t.shipping + ' ' + fx.money(fee),
      t.total + ' · ' + fx.money(gross) + ' ' + fx.local(gross),
      t.includes.replace('{tax}', fx.rateLabel) + ' · ' + fx.money(tax),
    ].join('\n')
  }
  function refresh() {
    showTotal()
    receipt.hidden = file.hidden = review.hidden = true
    checkout.hidden = false
  }
  function showReview() {
    const order = tones.flatMap((name, i) => (counts[i] ? [name + ' × ' + counts[i]] : []))
    review.querySelector('p').textContent = ['Sona S–01', ...order, total.textContent].join('\n')
  }
  fx.onchange = () => {
    showTotal()
    if (!review.hidden) showReview()
  }
  input.oninput = shipping.oninput = refresh
  checkout.onclick = () => {
    if (!input.reportValidity() || !shipping.reportValidity()) return
    showReview()
    checkout.hidden = true
    review.hidden = false
    confirm.focus()
  }
  back.onclick = () => {
    refresh()
    checkout.focus()
  }
  confirm.onclick = () => {
    const summary = review.querySelector('p').textContent
    finish()
    receipt.textContent = '✓ ' + t.checkoutDone + '\n' + summary
    textDownload(file, 'KitaFold · DEMO\n' + receipt.textContent)
    file.hidden = false
  }
  return { refresh }
}

function enableSnippetDownload(view) {
  const link = document.createElement('a')
  link.className = 'under'
  link.download = 'SEO.txt'
  link.textContent = t.saveFile + ' · SEO ↓'
  const controls = view.querySelector('.sample-controls')
  controls.append(link)
  function update() {
    const escape = (sel) =>
      view
        .querySelector(sel)
        .textContent.replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
    textDownload(
      link,
      '<title>' +
        escape('.snippet-title') +
        '</title>\n<meta name="description" content="' +
        escape('.snippet-copy') +
        '">',
    )
  }
  controls.addEventListener('input', update)
  update()
}
