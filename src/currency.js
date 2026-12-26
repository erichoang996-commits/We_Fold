function installCurrency() {
  const picker = $('.currency'),
    trigger = picker.querySelector('summary')
  const search = picker.querySelector('input'),
    list = $('#fx-list')
  const market = config.market
  const storageKey = 'kitafold-currency'
  const rateLabel = config.taxBps / 100 + '%'
  const flag = (code) => asset('flags/' + currencies[code][0].toLowerCase() + '.svg')
  const money = (n, code = 'USD') => formatMoney(n, code, lang)
  const supported = Object.keys(currencies).filter((code) => validCurrency(code, market))
  let choice = 'auto'
  try {
    choice = localStorage.getItem(storageKey) || 'auto'
  } catch {}
  const edge = performance
    .getEntriesByType('navigation')[0]
    ?.serverTiming?.find((row) => row.name === 'kf-country')?.description
  const country = $('meta[name="visitor-country"]')?.content || edge
  const automatic = detectCurrency('auto', country, navigator.language, market)
  const time = (iso) =>
    new Intl.DateTimeFormat(lang, {
      timeZone: 'Asia/Kuala_Lumpur',
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(iso)) + ' MYT'
  const pending = () =>
    market &&
    (market.stale ||
      Date.now() - Date.parse(market.checkedAt) > 25 * 3600000 ||
      Date.now() - Date.parse(market.date + 'T12:00:00+08:00') > 4 * 86400000)
  function status() {
    if (config.demo) return t.demo
    if (!market) return t.noRates
    const stale = pending()
    return (
      (stale ? t.stale + ' ' : '') +
      t.trading +
      ' ' +
      market.date +
      ' · ' +
      t.updated +
      ' ' +
      time(market.checkedAt)
    )
  }
  const coverage = $('#language-pages')
  const coverageCost = $('[data-price=languages]')
  const coverageLink = coverageCost?.parentElement.querySelector('a.round')
  function currentUnit(key) {
    return unitQuote(key, config, Number(coverage?.value || share?.pages || 1))
  }
  const fx = {
    code: 'USD',
    money,
    rateLabel,
    showCoverage(pages) {
      if (!coverage) return
      coverage.value = String(pages)
      const unit = currentUnit('languages')
      const strong = coverageCost.querySelector('strong')
      if (strong) {
        strong.textContent = unit.usd == null ? t.onRequest : money(unit.usd)
        coverageCost.querySelector('.reference').textContent = fx.local(unit.usd)
      }
      if (coverageLink)
        coverageLink.setAttribute(
          'href',
          coverageLink.getAttribute('href').split('&')[0] + '&langPages=' + pages,
        )
    },
    status,
    local(value) {
      if (value == null || fx.code === 'USD') return ''
      return '≈ ' + money(convert(value, fx.code, market), fx.code)
    },
    rate() {
      if (!market || fx.code === 'USD') return ''
      const units = roundRatio(scaled(market.rates.USD) * 100000000n, scaled(market.rates[fx.code]))
      return '1 USD ≈ ' + decimalString(units, 8) + ' ' + fx.code
    },
    source() {
      return config.demo ? t.demo : 'Bank Negara Malaysia · 12:00 MYT'
    },
    date() {
      return time(new Date().toISOString())
    },
  }
  function info(key) {
    const unit = services.includes(key) ? currentUnit(key) : null
    const pairs = [
      [t.base, 'USD'],
      [t.chosen, fx.code],
      [t.exchange, fx.rate()],
      [t.tax, rateLabel],
      [t.source, fx.source()],
      [t.trading, market?.date],
      [t.updated, market && !config.demo ? time(market.checkedAt) : ''],
    ]
    if (unit?.usd != null)
      pairs.unshift(
        [t.net, money(unit.subtotal)],
        [t.tax + (unit.taxable ? ' ' + rateLabel : ''), money(unit.tax)],
        [t.total, money(unit.usd) + ' ' + fx.local(unit.usd)],
      )
    detail.innerHTML = `<h2 id="title">${unit ? t[key] : t.info}</h2><dl class="fx-data">${pairs
      .filter(([, v]) => v)
      .map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`)
      .join('')}</dl>
      ${!market || (!config.demo && pending()) ? `<p>${status()}</p>` : ''}<p>${t.disclaimer}</p>
      <a class="under follow" target="_blank" rel="noopener noreferrer" href="https://data.gov.my/data-catalogue/exchangerates_daily_1200">Bank Negara Malaysia ↗</a>`
    picker.open = false
    modal.showModal()
    modal.scrollTop = 0
  }
  $$('[data-info]').forEach((b) => (b.onclick = () => info(b.dataset.info)))
  function displayName(language, type, code) {
    try {
      return new Intl.DisplayNames([language], { type }).of(code)
    } catch {
      return code
    }
  }
  function buildMenu() {
    const names = (code, l) => displayName(l, 'region', currencies[code][0])
    const normalize = (text) =>
      text
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim()
    const buttons = ['auto', ...supported].map((code) => {
      const auto = code === 'auto'
      const title = auto ? t.auto : code === 'USD' ? t.only : names(code, lang)
      const words = auto
        ? [t.auto, 'Automatic']
        : [
            code,
            ...currencies[code],
            title,
            names(code, 'en'),
            names(code, 'zh-Hans'),
            displayName(lang, 'currency', code),
            displayName('en', 'currency', code),
          ]
      if (code === 'EUR')
        for (const region of eurozone)
          words.push(displayName(lang, 'region', region), displayName('en', 'region', region))
      const node = document.createElement('button')
      node.dataset.currency = code
      const icon = auto
        ? '<span class="detect" aria-hidden="true">◎</span>'
        : `<img class="flag" src="${flag(code)}" alt="">`
      node.innerHTML = `${icon}<span>${title}${!auto && code === 'USD' ? '<small>' + names('USD', lang) + '</small>' : ''}</span><b>${auto ? automatic : code}</b><em>${auto ? '' : currencies[code][1]}</em><i aria-hidden="true">✓</i>`
      node.onclick = () => {
        picker.open = false
        choose(code)
        trigger.focus({ preventScroll: true })
      }
      list.append(node)
      return { node, words: normalize(words.join(' ')) }
    })
    const empty = document.createElement('p')
    empty.textContent = t.notFound
    empty.hidden = true
    list.append(empty)
    search.oninput = () => {
      const q = normalize(search.value)
      for (const { node, words } of buttons) node.hidden = !words.includes(q)
      empty.hidden = buttons.some(({ node }) => !node.hidden)
      list.scrollTop = 0
    }
  }
  function choose(code) {
    choice = code
    try {
      if (code === 'auto') localStorage.removeItem(storageKey)
      else localStorage.setItem(storageKey, choice)
    } catch {}
    update()
  }
  const quick = $$('[data-local-currency]')
  for (const button of quick) {
    const code = button.dataset.localCurrency
    if (!supported.includes(code)) continue
    button.hidden = false
    button.onclick = () => choose(code)
  }
  function update() {
    fx.code = detectCurrency(choice, country, navigator.language, market)
    trigger.querySelector('b').textContent = fx.code
    trigger.querySelector('img').src = flag(fx.code)
    trigger.setAttribute('aria-label', t.currency + ' · ' + fx.code)
    for (const button of quick)
      button.setAttribute('aria-pressed', String(fx.code === button.dataset.localCurrency))
    const selected = choice === 'auto' ? 'auto' : fx.code
    $$('[data-currency]').forEach((el) =>
      el.setAttribute('aria-pressed', el.dataset.currency === selected),
    )
    $$('.market-status').forEach((el) => (el.textContent = status()))
    $$('[data-price]').forEach((el) => {
      const label = el.querySelector('.reference')
      if (label) label.textContent = fx.local(currentUnit(el.dataset.price).usd)
    })
    $$('[data-reference-cents]').forEach(el => {
      el.textContent = fx.local(Number(el.dataset.referenceCents))
    })
    fx.onchange?.()
  }
  picker.addEventListener('toggle', () => {
    if (!picker.open) {
      search.value = ''
      search.oninput?.()
      return
    }
    if (!list.childElementCount) buildMenu()
    search.oninput()
    update()
    if (matchMedia('(pointer:fine)').matches) search.focus({ preventScroll: true })
  })
  picker.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      picker.open = false
      trigger.focus()
      return
    }
    const options = [...list.querySelectorAll('button:not([hidden])')]
    if (e.key === 'Enter' && e.target === search && !e.isComposing) {
      e.preventDefault()
      options[0]?.click()
    }
    if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
      e.preventDefault()
      const sequence = [search, ...options]
      const i = sequence.indexOf(document.activeElement)
      sequence[(i + sequence.length + (e.key === 'ArrowDown' ? 1 : -1)) % sequence.length].focus()
    }
  })
  picker.addEventListener('focusout', (e) => {
    if (e.relatedTarget && !picker.contains(e.relatedTarget)) picker.open = false
  })
  window.addEventListener('storage', (e) => {
    if (e.key === storageKey) {
      choice = e.newValue || 'auto'
      update()
    }
  })
  document.addEventListener('click', (e) => {
    if (!picker.contains(e.target)) picker.open = false
  })
  if (coverage && coverageLink) {
    coverage.onchange = () => fx.showCoverage(Number(coverage.value))
    coverage.onchange()
  }
  update()
  return fx
}
