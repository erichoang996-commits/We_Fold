// This runs before the calculator consumes its ?add= deep link.
;(() => {
  const panel = document.getElementById('analytics-choice')
  if (!panel || location.origin !== 'https://kitafold.com' || window.kfOffline || window.top !== window) return
  const settings = document.getElementById('analytics-settings')
  const id = panel.dataset.ga
  const preference = 'kf-analytics-v1'
  const canonical = document.querySelector('link[rel=canonical]').href
  const title = document.title
  // Only recognize our published campaign labels. Never forward a raw query,
  // referral ID, preselected service URL or user-entered data to Analytics.
  const campaign = new URLSearchParams(location.search)
  const channel = campaign.get('utm_source')
  const guideCampaign = campaign.get('utm_campaign') === 'kitafold_guides' &&
    campaign.get('utm_medium') === 'social' &&
    ['facebook', 'instagram', 'linkedin', 'whatsapp', 'wechat', 'xiaohongshu', 'zalo', 'line', 'tiktok'].includes(channel)
  // Classify paid visits without transmitting click IDs or arbitrary UTM values.
  const searchCampaign = channel === 'google' && campaign.get('utm_medium') === 'cpc' &&
    campaign.get('utm_campaign') === 'kitafold_my_web'
  const googleClick = ['gclid', 'wbraid', 'gbraid'].some(key =>
    /^[A-Za-z0-9_-]{12,256}$/.test(campaign.get(key) || ''),
  )
  const loader = document.head.querySelector('script[src*="googletagmanager.com/gtm.js"]')
  if (!loader || typeof window.gtag !== 'function') return
  const disabled = 'ga-disable-' + id
  let enabled = false, configured = false, started = false, fallback = false

  function remember() {
    try {
      const choice = JSON.parse(localStorage.getItem(preference))
      if (Date.now() < choice?.expires && ['yes', 'no'].includes(choice.value)) return choice.value
    } catch {}
    return ''
  }
  function report(name, params = {}) {
    if (enabled) window.gtag('event', name, { ...params, send_to: id })
  }
  function directAnalytics() {
    if (!enabled || fallback) return
    fallback = true
    const script = document.createElement('script')
    script.async = true
    script.referrerPolicy = 'no-referrer'
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id
    document.head.append(script)
  }
  loader.addEventListener('error', directAnalytics, { once: true })

  function start() {
    if (enabled) return
    enabled = true
    window[disabled] = false
    window.gtag('consent', 'update', { analytics_storage: 'granted' })
    if (configured) return
    configured = true
    let source = ''
    try {
      const ref = new URL(document.referrer)
      if (['https:', 'http:'].includes(ref.protocol)) source = ref.origin + '/'
    } catch {}
    const options = {
      page_location: canonical, page_title: title, page_referrer: source,
      ...(guideCampaign ? { campaign_name: 'kitafold_guides', campaign_source: channel, campaign_medium: 'social' } : {}),
      ...(!guideCampaign && (searchCampaign || googleClick) ? { campaign_source: 'google', campaign_medium: 'cpc' } : {}),
      ...(searchCampaign ? { campaign_name: 'kitafold_my_web' } : {}),
      send_page_view: false, cookie_expires: 15552000, cookie_update: false,
    }
    window.gtag('set', options)
    window.gtag('config', id, options)
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
    report('page_view')
    if (loader.dataset.failed) directAnalytics()
  }
  function stop() {
    if (enabled) {
      enabled = false
      window[disabled] = true
      window.gtag('consent', 'update', { analytics_storage: 'denied' })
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
    if (!enabled || !services.includes(key)) return
    if (!started) report('quote_start')
    started = true
    report('select_content', { content_type: 'service', content_id: key })
  }
  const requested = new URLSearchParams(location.search).get('add')
  if (document.getElementById('website-type') && requested !== 'scheduling') service(requested)
  document.addEventListener('change', e => {
    if (e.target.matches('[name=siteType]:checked')) service(e.target.value)
    if (e.target.matches('.qty input') && e.target.valueAsNumber > 0)
      service(e.target.closest('.qty').dataset.key)
  })
  document.addEventListener('click', e => {
    const guide = e.target.closest('[data-guide]')?.dataset.guide
    const estimate = e.target.closest('[data-estimate]')?.dataset.estimate
    if (['web-design', 'ecommerce', 'seo'].includes(guide))
      report('service_guide_click', { content_id: guide })
    if (services.includes(estimate)) report('guide_quote_click', { content_id: estimate })
    // A visitor sharing a package to a friend is not contacting the studio.
    const chat = e.target.closest('a[href^="https://wa.me/"]')
    if ((chat && chat.pathname === '/' + config.whatsapp) ||
        e.target.closest('#send, #review-wa, [data-discuss]')) report('whatsapp_click')
    if (e.target.closest('a[href^="mailto:"], #backup-email')) report('email_click')
    if (e.target.closest('.qty button:last-child')) service(e.target.closest('.qty').dataset.key)
  })
  document.addEventListener('kf-action', ({detail}) => {
    if (['demo_complete','seo_check','estimate_potential','planner_start','plan_selected'].includes(detail)) {
      if (detail==='plan_selected' && !started) {report('quote_start'); started=true}
      report(detail)
    }
  })
  document.addEventListener('kf-whatsapp', () => report('whatsapp_click'))
  document.addEventListener('kf-lead', () => report('generate_lead'))
})()
