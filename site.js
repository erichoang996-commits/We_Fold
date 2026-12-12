const $ = (s) => document.querySelector(s)
const $$ = (s) => [...document.querySelectorAll(s)]
const { t, root, config, quote, lang } = JSON.parse($('#state').textContent)
const asset = (file) => window.kfOffline?.files[file] || root + 'assets/' + file
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const menu = $('#menu')
installLanguageMenu()
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', open)
  menu.setAttribute('aria-label', open ? t.close : t.menu)
  $('#nav').classList.toggle('open', open)
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click', (e) => {
  if (!e.target.closest('#menu')) toggleMenu(false)
  if (!e.target.closest('.langs')) $('.langs').open = false
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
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
if ($('#play')) {
  const film = $('.feature video'),
    btn = $('#play')
  let autoplay = !reduced,
    inside = false
  function resume() {
    if (autoplay && inside && !$('dialog').open) film.play().catch(() => state(btn, true))
  }
  film.onplay = film.onpause = () => state(btn, film.paused)
  btn.onclick = () => {
    autoplay = film.paused
    autoplay ? resume() : film.pause()
  }
  new IntersectionObserver(([entry]) => {
    inside = entry.isIntersecting
    inside ? resume() : film.pause()
  }).observe(film)
  $('dialog').addEventListener('close', resume)
}
installMotion()
$$('[data-filter]').forEach(
  (filter) =>
    (filter.onclick = () => {
      $$('[data-filter]').forEach((el) => el.setAttribute('aria-pressed', el === filter))
      $$('[data-kind]').forEach((el) => {
        el.hidden = filter.dataset.filter !== 'all' && el.dataset.kind !== filter.dataset.filter
        if (!el.hidden && !reduced)
          el.animate([{ opacity: 0.3, transform: 'translateY(12px)' }, {}], {
            duration: 420,
            easing: 'ease-out',
          })
      })
    }),
)
const modal = $('dialog'),
  detail = $('#detail')
$('#close').onclick = () => modal.close()
modal.onclick = (e) => {
  if (e.target === modal) modal.close()
}
modal.addEventListener('close', () => detail.replaceChildren())
function openDemo(key) {
  const ref = !t[key],
    name = ref ? t.refs : t[key]
  const resource = ref
    ? `<img src="${asset(key + '.webp')}" alt="${name}">`
    : ['kinetic', 'film'].includes(key)
      ? `<video src="${asset('fold.mp4')}" poster="${asset('poster.webp')}" muted playsinline loop controls ${reduced ? '' : 'autoplay'}></video>`
      : ''
  const service = { kinetic: 'creative', film: 'film', poster: 'brand', planner: 'app', book: 'web' }[
    key
  ]
  detail.innerHTML = `<h2 id="title">${name}</h2><p>${t[key + 'D'] || ''}</p>${resource}<div id="demo"></div>
    <a class="under follow" href="${quote}${service ? '?add=' + service : ''}">${t.project} ↗</a>`
  if (key === 'poster') editPoster()
  if (key === 'planner') planner()
  if (key === 'book') booking()
  $('.feature video')?.pause()
  modal.showModal()
  modal.scrollTop = 0
}
$$('[data-demo]').forEach((btn) => (btn.onclick = () => openDemo(btn.dataset.demo)))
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
      { name: t.app, col: 1 },
      { name: t.brand, col: 2 },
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
function booking() {
  const day = new Date()
  day.setDate(day.getDate() + 1)
  const min = [
    day.getFullYear(),
    String(day.getMonth() + 1).padStart(2, '0'),
    String(day.getDate()).padStart(2, '0'),
  ].join('-')
  function edit(date = min, time = '10:00') {
    $('#demo').innerHTML =
      `<form class="reserve"><label>${t.date}<input type="date" required min="${min}" value="${date}"></label>
      <label>${t.time}<select>${['10:00', '12:00', '14:00', '16:00'].map((h) => `<option ${time === h ? 'selected' : ''}>${h}</option>`).join('')}</select></label>
      <button class="pill ink">${t.confirm} ↗</button></form>`
    $('.reserve').onsubmit = (e) => {
      e.preventDefault()
      const d = $('.reserve input').value,
        h = $('.reserve select').value
      $('#demo').innerHTML = `<div class="success">✓ ${t.booked} · ${d} · ${h}</div>
      <button id="change" class="pill ink">${t.change}</button> <button id="cancel" class="pill outline">${t.cancel}</button>`
      $('#change').onclick = () => edit(d, h)
      $('#cancel').onclick = () => edit()
    }
  }
  edit()
}
if ($('#result')) {
  let selection = {}
  try {
    selection = JSON.parse(sessionStorage.getItem('kf-items')) || {}
    $('aside textarea').value = sessionStorage.getItem('kf-note') || ''
  } catch {}
  const jump = $('.jump')
  let inView = false
  function showJump() {
    jump.hidden = inView || !Object.values(selection).some((n) => n)
  }
  new IntersectionObserver(([e]) => {
    inView = e.isIntersecting
    showJump()
  }).observe($('aside'))
  jump.onclick = () => $('aside').scrollIntoView({ block: 'start' })
  const addKey = new URLSearchParams(window.kfOffline?.search || location.search).get('add')
  if (services.includes(addKey)) {
    selection[addKey] = selection[addKey] || 1
    if (!window.kfOffline && location.protocol !== 'file:')
      history.replaceState(null, '', location.pathname)
  }
  const amount = (n, code = 'USD') =>
    n == null
      ? t.onRequest
      : code +
        ' ' +
        (n / 100).toLocaleString(lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  function refresh() {
    try {
      sessionStorage.setItem('kf-items', JSON.stringify(selection))
    } catch {}
    if (config.fx?.expires <= Date.now()) config.fx = null
    const { lines, groups } = calculate(selection, config)
    const parts = [t.quoteTitle + ' · KitaFold (USD)']
    let html = ''
    for (const line of lines) {
      const name = t[line.key] + ' × ' + line.n
      parts.push(name + ' (' + (line.monthly ? t.monthly : t.once) + ') — ' + amount(line.total))
      html += `<div class="spread"><span>${name}</span><strong>${amount(line.total)}</strong></div>`
    }
    groups.forEach(({ count, usd, myr }, i) => {
      if (!count) return
      const label = i ? t.monthly : t.once
      const total =
        usd == null ? t.missing : amount(usd) + (myr == null ? '' : ' / ' + amount(myr, 'MYR'))
      html += `<div class="spread sum"><b>${label}</b><b>${total}</b></div>`
      parts.push(label + ' — ' + total)
    })
    const rate =
      'Touch ’n Go · ' +
      t.rate +
      ' — ' +
      (config.fx
        ? '1 USD ≈ ' +
          config.fx.myrPerUsd +
          ' MYR · ' +
          new Date(config.fx.checkedAt).toLocaleString(lang)
        : t.missing)
    $('#result').innerHTML = lines.length ? html + '<small>' + rate + '</small>' : t.empty
    if (lines.length) parts.push(rate)
    const note = $('aside textarea').value.trim()
    if (note) parts.push(note)
    try {
      sessionStorage.setItem('kf-note', note)
    } catch {}
    jump.textContent = t.estimate + ' (' + lines.reduce((n, l) => n + l.n, 0) + ') ↓'
    showJump()
    const text = parts.join('\n')
    $('#fallback').value = text
    $('#copy').textContent = t.copy
    $('#copy').disabled = $('#print').disabled = !lines.length && !note
    if (lines.length || note)
      $('#send').href = 'https://wa.me/' + config.whatsapp + '?text=' + encodeURIComponent(text)
    else $('#send').removeAttribute('href')
    $$('.qty').forEach((div) => {
      const n = selection[div.dataset.key] || 0
      const input = div.querySelector('input')
      if (input !== document.activeElement) input.value = n
      div.firstElementChild.disabled = !n
      div.lastElementChild.disabled = n >= 99
      div.parentNode.classList.toggle('selected', n > 0)
    })
  }
  $$('.qty').forEach((div) => {
    const k = div.dataset.key,
      input = div.querySelector('input')
    const set = (n) => {
      selection[k] = Math.min(99, Math.max(0, Math.floor(n || 0)))
      if (input.value !== '') input.value = selection[k]
      refresh()
    }
    div.firstElementChild.onclick = () => set((selection[k] || 0) - 1)
    div.lastElementChild.onclick = () => set((selection[k] || 0) + 1)
    input.oninput = () => set(input.valueAsNumber)
    input.onchange = () => (input.value = selection[k] || 0)
    input.onfocus = () => input.select()
  })
  $('#reset').onclick = () => {
    selection = {}
    $('aside textarea').value = ''
    $('#fallback').hidden = true
    refresh()
  }
  $('aside textarea').oninput = refresh
  $('#copy').onclick = async () => {
    refresh()
    try {
      await navigator.clipboard.writeText($('#fallback').value)
      $('#copy').textContent = t.copied
    } catch {
      $('#fallback').hidden = false
      $('#fallback').select()
    }
  }
  $('#print').onclick = () => {
    refresh()
    window.print()
  }
  $('#send').addEventListener('click', refresh)
  refresh()
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) location.reload()
  })
  if (config.fx)
    setInterval(() => {
      if (config.fx && config.fx.expires <= Date.now()) refresh()
    }, 1000)
}
