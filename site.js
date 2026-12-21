const $ = (s) => document.querySelector(s)
const $$ = (s) => [...document.querySelectorAll(s)]
const { t, root, config, quote, lang, references } = JSON.parse($('#state').textContent)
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
const check = $('#self-check')
if (check) {
  const answers = $$('#self-check input')
  const advice = $$('#self-check [data-advice]')
  function recommend() {
    const missing = answers.findIndex((answer) => !answer.checked)
    check.querySelector('output').textContent =
      answers.filter((answer) => answer.checked).length + ' / ' + answers.length
    advice.forEach((panel, i) => {
      panel.hidden = i !== (missing < 0 ? answers.length : missing)
    })
  }
  check.addEventListener('change', recommend)
  recommend()
}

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
  for (const tool of [check, comparePlans]) {
    if (tool && location.hash === '#' + tool.id) tool.open = true
  }
}
openLinkedTool()
addEventListener('hashchange', openLinkedTool)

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
      $$('[data-filter]').forEach((el) => el.setAttribute('aria-pressed', el === filter))
      const planNote = $('[data-plan-note]')
      if (planNote) planNote.hidden = ['once', 'compare'].includes(filter.dataset.filter)
      $$('[data-kind]').forEach((el) => {
        el.hidden =
          filter.dataset.filter !== 'all' &&
          el.dataset.kind !== filter.dataset.filter &&
          el.dataset.category !== filter.dataset.filter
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
modal.addEventListener('close', () => {
  // A second sample can open before the previous close event is delivered.
  if (!modal.open) detail.replaceChildren()
})
function openDemo(button) {
  const key = button.dataset.demo
  if (button.classList.contains('project')) showExample(button, detail)
  else openExperiment(key)
  modal.showModal()
  modal.scrollTop = 0
}
function openExperiment(key) {
  if (!experiments.includes(key)) return
  const name = t[key]
  const resource =
    key === 'kinetic'
      ? `<video src="${asset('fold.mp4')}" poster="${asset('poster.webp')}" muted playsinline loop controls ${reduced ? '' : 'autoplay'}></video>`
      : ''
  const service = key === 'book' ? 'scheduling' : 'web'
  detail.innerHTML = `<h2 id="title">${name}</h2><p>${t[key + 'D'] || ''}</p>${resource}<div id="demo"></div>
    <a class="under follow" href="${quote}?add=${service}">${t.project} ↗</a>`
  if (key === 'poster') editPoster()
  if (key === 'planner') planner()
  if (key === 'book') booking()
}
$$('[data-demo]').forEach((btn) => (btn.onclick = () => openDemo(btn)))
if ($('#live-example')) installTryout()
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
const fx = installCurrency()
if ($('#result')) installQuotation(fx)
