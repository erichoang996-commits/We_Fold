// This runs before the calculator consumes its ?add= deep link.
;(() => {
  const panel = document.getElementById('analytics-choice')
  if (!panel || location.origin !== 'https://kitafold.com' || window.kfOffline || window.top !== window) return
  const settings = document.getElementById('analytics-settings')
  const id = panel.dataset.ga
  const preference = 'kf-analytics-v1'
  const canonical = document.querySelector('link[rel=canonical]').href
  const title = document.title
  let frame, tag, started = false, viewed = false
  let queue = []

  function remember() {
    try {
      const choice = JSON.parse(localStorage.getItem(preference))
      if (Date.now() < choice?.expires && ['yes', 'no'].includes(choice.value)) return choice.value
    } catch {}
    return ''
  }
  function report(name, params = {}) {
    if (!frame) return
    if (tag) tag('event', name, params)
    else if (queue.length < 30) queue.push([name, params])
  }
  function start() {
    if (frame) return
    // Enhanced measurement can auto-read outbound link URLs. WhatsApp and mailto:
    // URLs on the site contain drafts. Keep Google's listeners in an empty document.
    frame = document.createElement('iframe')
    frame.hidden = true
    frame.referrerPolicy = 'no-referrer'
    frame.src = '/assets/measure.html'
    frame.onload = () => {
      if (!frame?.contentDocument || tag) return
      const win = frame.contentWindow
      if (typeof win.startMeasurement !== 'function') return
      let source = ''
      try {
        const ref = new URL(document.referrer)
        if (['https:', 'http:'].includes(ref.protocol)) source = ref.origin + '/'
      } catch {}
      const loader = document.getElementById('kf-gtm')?.content.querySelector('script')
      win.startMeasurement(id, canonical, title, source, loader)
      tag = win.gtag
      if (!viewed) report('page_view')
      viewed = true
      for (const args of queue) report(...args)
      queue = []
    }
    document.body.append(frame)
  }
  function stop() {
    if (frame) {
      frame.contentWindow['ga-disable-' + id] = true
      frame.remove()
      frame = tag = null
      queue = []
    }
    for (const name of ['_ga', '_ga_' + id.slice(2)]) {
      for (const scope of ['', '; Domain=kitafold.com']) {
        try { document.cookie = name + '=; Max-Age=0; Path=/' + scope } catch {}
      }
    }
  }
  function sync(value) {
    panel.hidden = !!value
    settings.setAttribute('aria-expanded', String(!panel.hidden))
    for (const b of panel.querySelectorAll('button'))
      b.setAttribute('aria-pressed', String(value === b.dataset.choice))
    if (value === 'yes') start()
    else stop()
  }
  settings.hidden = false
  settings.onclick = () => {
    panel.hidden = !panel.hidden
    settings.setAttribute('aria-expanded', String(!panel.hidden))
    if (!panel.hidden) panel.querySelector('button').focus({ preventScroll: true })
  }
  for (const button of panel.querySelectorAll('button')) {
    button.onclick = () => {
      const value = button.dataset.choice
      try {
        localStorage.setItem(preference, JSON.stringify({ value, expires: Date.now() + 180 * 86400000 }))
      } catch {}
      sync(value)
    }
  }
  window.addEventListener('storage', e => {
    if (!e.key || e.key === preference) sync(remember())
  })
  window.addEventListener('pageshow', e => { if (e.persisted) sync(remember()) })
  sync(remember())

  function service(key) {
    if (!frame || !services.includes(key)) return
    if (!started) report('quote_start')
    started = true
    report('select_content', { content_type: 'service', content_id: key })
  }
  if (document.getElementById('website-type')) service(new URLSearchParams(location.search).get('add'))
  document.addEventListener('change', e => {
    if (e.target.matches('[name=siteType]:checked')) service(e.target.value)
    if (e.target.matches('.qty input') && e.target.valueAsNumber > 0)
      service(e.target.closest('.qty').dataset.key)
  })
  document.addEventListener('click', e => {
    if (e.target.closest('a[href^="https://wa.me/"]')) report('whatsapp_click')
    if (e.target.closest('a[href^="mailto:"]')) report('email_click')
    if (e.target.closest('.qty button:last-child')) service(e.target.closest('.qty').dataset.key)
  })
  document.addEventListener('kf-whatsapp', () => report('whatsapp_click'))
  document.addEventListener('kf-lead', () => report('generate_lead'))
})()
