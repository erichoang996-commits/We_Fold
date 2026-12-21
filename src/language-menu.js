function installLanguageMenu() {
  const picker = $('.langs')
  const summary = picker.querySelector('summary')
  const input = picker.querySelector('input')
  const list = $('.language-scroll')
  const more = $('.more-languages')
  const empty = list.querySelector('[role=status]')
  const native = $$('.native-languages a')
  const total = picker.querySelector('output')
  let choices

  // Keep accents and native scripts searchable, e.g. "tieng viet", "越南", "VN".
  const fold = (value) =>
    value
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim()
  const displayNames = new Map()
  const names = (locale, type, code) => {
    const key = locale + type
    try {
      if (!displayNames.has(key))
        displayNames.set(key, new Intl.DisplayNames([locale], { type, fallback: 'none' }))
      return displayNames.get(key).of(code) || ''
    } catch {
      return ''
    }
  }

  function buildChoices() {
    const entries = document.createDocumentFragment()
    const flags = new IntersectionObserver(
      (batch) => {
        for (const { target, isIntersecting } of batch) {
          if (!isIntersecting) continue
          target.src = asset('flags/' + target.parentElement.dataset.region + '.svg')
          flags.unobserve(target)
        }
      },
      { root: list, rootMargin: '90px 0px' },
    )
    for (const [code, region, autonym, english] of translationOptions) {
      const a = document.createElement('a')
      const params = new URLSearchParams({ sl: 'en', tl: code, u: picker.dataset.page })
      // Only pass the public English URL, never user input, fragments or quote parameters.
      a.href = 'https://translate.google.com/translate?' + params
      a.target = '_blank'
      a.rel = 'noopener noreferrer nofollow'
      a.lang = code
      a.dataset.region = region
      a.dataset.find = english
      const flag = document.createElement('img')
      flag.className = 'flag'
      flag.width = 24
      flag.height = 18
      flag.alt = ''
      flags.observe(flag)
      const label = document.createElement('bdi')
      label.textContent = autonym
      const translation = names(lang, 'language', code) || english
      if (fold(translation) !== fold(autonym)) {
        const detail = document.createElement('small')
        detail.lang = lang
        detail.textContent = translation
        label.append(detail)
      }
      const arrow = document.createElement('span')
      arrow.textContent = '↗'
      arrow.setAttribute('aria-hidden', 'true')
      a.append(flag, label, arrow)
      entries.append(a)
    }
    more.querySelector('div').append(entries)
    choices = $$('.language-scroll a').map((a) => {
      const region = a.dataset.region.toUpperCase()
      return {
        a,
        keywords: fold(
          [
            a.textContent,
            a.lang,
            region,
            a.dataset.find,
            names(lang, 'language', a.lang),
            names('zh-Hans', 'language', a.lang),
            names('en', 'region', region),
            names(lang, 'region', region),
            names('zh-Hans', 'region', region),
          ].join(' '),
        ),
      }
    })
  }

  function filter() {
    if (!choices) buildChoices()
    const q = fold(input.value)
    for (const { a, keywords } of choices) a.hidden = !keywords.includes(q)
    more.hidden = !more.querySelector('a:not([hidden])')
    const matches = list.querySelectorAll('a:not([hidden])').length
    empty.hidden = matches > 0
    total.value = String(matches)
    list.scrollTop = 0
  }
  // Update before the browser opens details. Its asynchronous toggle event
  // can arrive after a fast keyboard user has already entered a query.
  summary.addEventListener('click', () => {
    if (picker.open) return
    const anchor = location.hash
    const demo =
      ($('.sample-selector') || $('#feature-switch')) &&
      (anchor === '#demo-business' ||
        $$('.sample-selector [data-demo], #feature-switch [data-demo]').some(
          (b) => anchor === '#demo-' + b.dataset.demo,
        ))
    for (const a of native) {
      const path = a.getAttribute('href').split('#')[0]
      a.setAttribute(
        'href',
        path + (demo || (anchor && document.getElementById(anchor.slice(1))) ? anchor : ''),
      )
    }
    input.value = ''
    filter()
  })
  picker.addEventListener('toggle', () => {
    if (!picker.open) return
    list.scrollTop = 0
    if (matchMedia('(pointer:fine)').matches) input.focus({ preventScroll: true })
  })
  input.addEventListener('input', filter)
  picker.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      picker.open = false
      summary.focus({ preventScroll: true })
    }
    if (!picker.open) return
    if (e.key === 'Enter' && e.target === input && !e.isComposing) {
      e.preventDefault()
      if (input.value.trim()) list.querySelector('a:not([hidden])')?.click()
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      const links = [input, ...list.querySelectorAll('a:not([hidden])')]
      const index = links.indexOf(document.activeElement)
      links[(index + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length].focus()
    }
  })
  picker.addEventListener('focusout', (e) => {
    if (e.relatedTarget && !picker.contains(e.relatedTarget)) picker.open = false
  })
  more.addEventListener('click', (e) => {
    if (e.target.closest('a')) picker.open = false
  })
}
