function installQuotation(fx, scopes = {}) {
  const prefix = config.demo ? 'kf-demo-' : 'kf-'
  const note = $('#brief-note')
  let planNote = ''
  const copyLabel = $('#copy span') || $('#copy')
  // Resolve only catalogue entries. Never echo arbitrary query text into the brief.
  const stylePanel = $('#chosen-style')
  const findStyle = (key) => references.find((entry) => entry.cover === key + '.webp')
  let style = null
  const form = $('#brief-form')
  const customer = $('#customer'),
    reply = $('#reply')
  const jump = $('.jump')
  const historyKey = prefix + 'saved-quotes'
  const siteKeys = [...packages, 'web']
  let selection = {},
    siteType = '',
    saved = [],
    inView = false
  let submitted = null,
    unconfirmed = null,
    pending = false,
    attempt = null
  $('[data-via] button')?.addEventListener('click', () => refresh())
  const coverage = $('#language-pages')
  let manualCoverage = null
  function validCoverage(raw) {
    const count = Number(raw)
    return Number.isInteger(count) && count >= 1 && count <= languageLimit + 1 ? count : null
  }
  function pageCount() {
    if (manualCoverage) return manualCoverage
    const base = scopes[siteType]?.count || 1
    return Math.min(languageLimit + 1, base + (selection.pages || 0) + (selection.simplePage || 0))
  }
  coverage.onchange = () => {
    manualCoverage = validCoverage(coverage.value)
    refresh()
  }
  function setExtra(key, n) {
    if (n && carePlans.includes(key)) for (const plan of carePlans) delete selection[plan]
    if (n) selection[key] = n
    else delete selection[key]
  }
  function chooseSite(key, n = 1) {
    for (const k of siteKeys) delete selection[k]
    siteType = key
    if (siteKeys.includes(key)) selection[key] = n
  }
  try {
    manualCoverage = validCoverage(sessionStorage.getItem(prefix + 'language-pages'))
    const items = JSON.parse(sessionStorage.getItem(prefix + 'items')) || {}
    if (sessionStorage.getItem(prefix + 'site') === 'existing') siteType = 'existing'
    // Older drafts may have included both a custom site and a package.
    for (const key of services) {
      if (!Number.isInteger(items[key]) || items[key] <= 0 || items[key] > 99) continue
      if (siteKeys.includes(key)) chooseSite(key, items[key])
      else setExtra(key, items[key])
    }
    if (!siteType && Object.keys(selection).length) siteType = 'existing'
    style = findStyle(sessionStorage.getItem(prefix + 'style'))
    planNote = (sessionStorage.getItem(prefix + 'plan') || '').slice(0,200)
    note.value = sessionStorage.getItem(prefix + 'note') || ''
    customer.value = sessionStorage.getItem(prefix + 'customer') || ''
    reply.value = sessionStorage.getItem(prefix + 'reply') || ''
    submitted = JSON.parse(sessionStorage.getItem(prefix + 'submitted') || 'null')
    unconfirmed = JSON.parse(sessionStorage.getItem(prefix + 'unconfirmed') || 'null')
  } catch {}
  try {
    const entries = JSON.parse(localStorage.getItem(historyKey))
    if (Array.isArray(entries))
      saved = entries.filter((x) => typeof x?.text === 'string' && typeof x.id === 'string')
  } catch {}
  function showJump() {
    jump.hidden = inView || !Object.values(selection).some((n) => n)
  }
  new IntersectionObserver(([e]) => {
    inView = e.isIntersecting
    showJump()
  }).observe($('aside'))
  jump.onclick = () => $('aside').scrollIntoView({ block: 'start' })
  const params = new URLSearchParams(window.kfOffline?.search || location.search)
  const addKey = params.get('add')
  const requestedStyle = findStyle(params.get('ref'))
  if (requestedStyle) style = requestedStyle
  stylePanel.querySelector('button').onclick = () => {
    style = null
    refresh()
    $('#website-type input').focus()
  }
  // A booking demo does not tell us whether the visitor owns a site.
  if (services.includes(addKey) && !(addKey==='scheduling' && (!siteType || siteType==='bookingSystem'))) {
    if (siteKeys.includes(addKey)) {
      chooseSite(addKey, selection[addKey] || 1)
      if (addKey === 'business' && params.get('bundle') === 'bilingual') {
        // Apply the guide only on request. Keep any other services in this draft.
        setExtra('languages', 1)
        manualCoverage = 5
      }
    } else {
      if (!siteType) siteType = 'existing'
      setExtra(addKey, selection[addKey] || 1)
      if (addKey === 'languages')
        manualCoverage = validCoverage(params.get('langPages')) || manualCoverage
    }
  }
  if (
    (services.includes(addKey) || requestedStyle || params.has('industry')) &&
    !window.kfOffline &&
    location.protocol !== 'file:'
  )
    history.replaceState(null, '', location.pathname + location.hash)
  const message = (text) => 'https://wa.me/' + config.whatsapp + '?text=' + encodeURIComponent(text)
  const amount = (usd, from = false) =>
    usd == null ? t.onRequest : (from ? t.from + ' ' : '') + fx.money(usd)
  function snapshot() {
    const { lines, groups } = calculate(selection, config, pageCount())
    const issued = new Date()
    const id = 'KF-' + issued.toISOString().replace(/\D/g, '').slice(0, 17)
    const parts = [t.quoteTitle + ' · KitaFold (USD)', fx.date()]
    if (config.demo) parts.unshift(t.demo)
    if (siteType === 'existing') parts.push(t.existingSite)
    if (customer.value.trim()) parts.push(t.customerName + '   ' + customer.value.trim())
    if (reply.value.trim()) parts.push(t.replyTo + '   ' + reply.value.trim())
    const layout = {}
    let html = ''
    for (const g of groups) {
      if (!g.count) continue
      const period = g.recurring ? t.monthly : t.once
      layout[parts.length + 1] = { style: 'period' }
      parts.push('', period)
      html += '<h3>' + period + '</h3>'
      function row(label, value, style = '', from = false) {
        const price = amount(value, from)
        const secondary = fx.local(value)
        layout[parts.length] = { label, price, secondary, style }
        parts.push(label + '    ' + price + (secondary ? '   ' + secondary : ''))
        html += `<div class="bill-row ${style}"><span>${label}</span><b>${price}${secondary ? `<small>${secondary}</small>` : ''}</b></div>`
      }
      for (const line of lines.filter((l) => l.monthly === g.recurring)) {
        const count = line.languagePages
          ? ' · ' + t.languageScope + ' ' + languagePageLabel(line.languagePages)
          : ''
        row(
          t[line.key] + ' × ' + line.n + count,
          line.included ? line.total : line.net,
          'line',
          line.from,
        )
        const scope = scopes[line.key]
        if (scope) {
          parts.push(scope.facts, scope.features)
          html += `<div class="bill-scope">${scope.facts}</div>`
        }
      }
      if (g.usd != null) {
        row(t.subtotal, g.subtotal, 'subtotal', g.from)
        row(t.tax + (g.taxable ? ' ' + fx.rateLabel : ''), g.tax, '', g.from)
      }
      row(t.total, g.usd, 'bill-total', g.from)
      if (g.usd != null && !g.recurring) {
        row(t.deposit, g.deposit, 'deposit', g.from)
        row(t.balance, g.balance, '', g.from)
      }
    }
    const marketInfo = [
      fx.code === 'USD' ? 'USD' : t.local + ' · ' + fx.code,
      fx.rate(),
      config.demo || !config.market ? '' : fx.source(),
      config.demo ? '' : fx.status(),
    ].filter(Boolean)
    if (lines.length) {
      parts.push('', ...marketInfo, t.disclaimer)
      html +=
        '<p class="quote-fx">' +
        (config.demo ? [...marketInfo, t.demo] : marketInfo).join(' · ') +
        '</p>'
    }
    const design = style
      ? stylePanel.querySelector('small').textContent + ' · ' + style.name + '\n' + style.url
      : ''
    const brief = [design, referralCode, planNote, note.value.trim()].filter(Boolean).join('\n')
    if (brief) parts.push('', t.note, brief)
    const text = parts.join('\n')
    return {
      id,
      createdAt: issued.toISOString(),
      siteType,
      customer: customer.value.trim(),
      reply: reply.value.trim(),
      note: brief,
      language: lang,
      demo: !!config.demo,
      market: config.market,
      code: fx.code,
      items: lines,
      taxBps: config.taxBps,
      groups,
      text,
      layout,
      html,
      enabled: !!lines.length,
    }
  }
  function refresh() {
    fx.showCoverage(pageCount())
    stylePanel.hidden = !style
    if (style) {
      stylePanel.querySelector('bdi').textContent = style.name
      const image = stylePanel.querySelector('img')
      const url = asset('thumbs/' + style.cover)
      if (image.getAttribute('src') !== url) image.src = url
    }
    const current = snapshot()
    if ($('#plan-brief')) {
      $('#plan-brief').hidden = !planNote
      $('#plan-summary').textContent = planNote
    }
    try {
      if (style) sessionStorage.setItem(prefix + 'style', style.cover.replace('.webp', ''))
      else sessionStorage.removeItem(prefix + 'style')
      sessionStorage.setItem(prefix + 'language-pages', manualCoverage || '')
      sessionStorage.setItem(prefix + 'items', JSON.stringify(selection))
      sessionStorage.setItem(prefix + 'plan', planNote)
      sessionStorage.setItem(prefix + 'note', note.value)
      sessionStorage.setItem(prefix + 'site', siteType)
      sessionStorage.setItem(prefix + 'customer', customer.value)
      sessionStorage.setItem(prefix + 'reply', reply.value)
    } catch {}
    for (const radio of $$('[name=siteType]')) radio.checked = radio.value === siteType
    $('.extras-list').disabled = !siteType
    $('[data-step=extra-services]').disabled = !siteType
    $('[data-step=brief]').disabled = !current.enabled
    $('#brief-error').textContent = ''
    $('#result').innerHTML = current.html || (siteType ? t.pickMore : t.chooseSite)
    const totals = current.groups.filter((g) => g.count)
    jump.textContent = totals.some((g) => g.usd != null)
      ? totals
          .map((g) => (g.recurring ? t.monthly : t.once) + ' · ' + amount(g.usd, g.from))
          .join('\n') + ' ↓'
      : t.estimate + ' (' + current.items.length + ') ↓'
    showJump()
    $('#fallback').value = current.text
    $('#print-quote').textContent = current.text
    copyLabel.textContent = t.copy
    for (const id of ['copy', 'print', 'pdf', 'final', 'save-quote'])
      $('#' + id).disabled = !current.enabled
    $('#history').disabled = !saved.length
    $('#send').disabled = !current.enabled
    $$('.qty').forEach((div) => {
      const n = selection[div.dataset.key] || 0
      const input = div.querySelector('input')
      if (input !== document.activeElement) input.value = n
      div.firstElementChild.disabled = !n
      div.lastElementChild.disabled = n >= 99
      div.parentNode.classList.toggle('selected', n > 0)
      if (siteKeys.includes(div.dataset.key)) div.parentNode.hidden = siteType !== div.dataset.key
    })
  }
  for (const radio of $$('[name=siteType]'))
    radio.onchange = () => {
      chooseSite(radio.value)
      refresh()
    }
  for (const button of $$('[data-step]'))
    button.onclick = () => {
      const target = document.getElementById(button.dataset.step)
      target.scrollIntoView({ block: 'start' })
      target.querySelector('button:not(:disabled),input:not(:disabled)')?.focus({ preventScroll: true })
    }
  $$('.qty').forEach((div) => {
    const k = div.dataset.key,
      input = div.querySelector('input')
    const set = (n) => {
      const next = Math.min(99, Math.max(0, Math.floor(n || 0)))
      if (siteKeys.includes(k)) selection[k] = next
      else setExtra(k, next)
      if (!selection[k] && siteKeys.includes(k))
        siteType = Object.keys(selection).some((x) => selection[x]) ? 'existing' : ''
      if (input.value !== '') input.value = next
      refresh()
    }
    div.firstElementChild.onclick = () => set((selection[k] || 0) - 1)
    div.lastElementChild.onclick = () => set((selection[k] || 0) + 1)
    input.oninput = () => set(input.valueAsNumber)
    input.onchange = () => {
      input.value = selection[k] || 0
    }
    input.onfocus = () => input.select()
  })
  const plannerUI = installPlanner({
    params,fx,scopes,currentSite:siteType,
    apply(items,site,summary) {
      selection = {...items}
      siteType = site
      manualCoverage = null
      planNote = summary
      refresh()
    },
  })
  $('#plan-brief button')?.addEventListener('click',()=>{planNote='';refresh()})
  $('#reset').onclick = () => {
    planNote = ''
    plannerUI.reset?.()
    selection = {}
    style = null
    manualCoverage = null
    siteType = ''
    customer.value = reply.value = note.value = ''
    reply.setCustomValidity('')
    attempt = submitted = unconfirmed = null
    try {
      sessionStorage.removeItem(prefix + 'submitted')
      sessionStorage.removeItem(prefix + 'unconfirmed')
    } catch {}
    $('#fallback').hidden = true
    refresh()
  }
  $('#copy').onclick = async () => {
    const { text } = snapshot()
    try {
      await navigator.clipboard.writeText(text)
      copyLabel.textContent = t.copied
    } catch {
      $('#fallback').value = text
      $('#fallback').hidden = false
      $('#fallback').select()
    }
  }
  $('#print').onclick = () => {
    refresh()
    window.print()
  }
  $('#pdf').onclick = () => downloadQuote(snapshot())
  function persist() {
    $('#history').disabled = !saved.length
    try {
      localStorage.setItem(historyKey, JSON.stringify(saved))
      return true
    } catch {
      return false
    }
  }
  // Archive a materialized receipt, never reprice it from today's catalogue.
  function save(receipt) {
    const { html, enabled, ...data } = receipt
    if (!saved.some((s) => s.text === data.text)) saved.unshift(data)
    return persist()
  }
  function open(title) {
    detail.replaceChildren()
    const h = document.createElement('h2')
    h.id = 'title'
    h.textContent = title
    detail.append(h)
    modal.showModal()
    modal.scrollTop = 0
  }
  function showReceipt(receipt, parent) {
    const pre = document.createElement('pre')
    pre.className = 'receipt'
    pre.textContent = receipt.text
    const pdf = document.createElement('button')
    pdf.className = 'pill ink'
    pdf.textContent = t.pdf
    pdf.onclick = () => downloadQuote(receipt)
    parent.append(pre, pdf)
  }
  function historyDialog() {
    open(t.history)
    for (const entry of saved) {
      const d = document.createElement('details')
      d.className = 'saved'
      const summary = document.createElement('summary')
      summary.textContent = entry.id + ' · ' + entry.code + ' ▾'
      d.append(summary)
      showReceipt(entry, d)
      const remove = document.createElement('button')
      remove.textContent = t.remove
      remove.className = 'under'
      remove.onclick = () => {
        saved = saved.filter((s) => s.id !== entry.id)
        persist()
        d.remove()
        if (!saved.length) modal.close()
      }
      d.append(remove)
      detail.append(d)
    }
    const first = detail.querySelector('details')
    if (first) first.open = true
  }
  $('#save-quote').onclick = () => {
    const receipt = snapshot()
    if (!save(receipt)) downloadQuote(receipt)
    historyDialog()
  }
  $('#history').onclick = historyDialog
  // Never put a customer's draft in a link that automatic click tracking can read.
  function share(receipt) {
    window.open(message(receipt.id + '\n' + receipt.text), '_blank', 'noopener,noreferrer')
    save(receipt)
  }
  $('#send').onclick = () => {
    const receipt = snapshot()
    const key = fingerprint(receipt)
    if (submitted?.key === key) receipt.id = submitted.id
    else if (unconfirmed?.key === key) receipt.id = unconfirmed.id
    share(receipt)
  }
  // A click opens a review. No personal data is sent until the customer explicitly confirms.
  const provider = inquiryProvider(config.inquiry)
  const fingerprint = (receipt) =>
    JSON.stringify([
      receipt.siteType,
      receipt.items.map((x) => [x.key, x.n, x.total, x.languagePages]),
      receipt.code,
      receipt.market?.date,
      receipt.groups,
      receipt.customer,
      receipt.reply,
      receipt.note,
    ])
  function review(event) {
    event.preventDefault()
    if (!siteType || !Object.values(selection).some((n) => n)) {
      $('#brief-error').textContent = t.pickMore
      const target = siteType ? $('#extra-services') : $('#website-type')
      target.scrollIntoView({ block: 'start' })
      target.querySelector('input,button')?.focus({ preventScroll: true })
      return
    }
    reply.setCustomValidity(contactType(reply.value.trim()) ? '' : t.badReply)
    if (!form.reportValidity() || $('.blank-field').value) return
    const current = snapshot()
    const key = fingerprint(current)
    // Retries retain their reference. A changed brief gets a new reference.
    if (attempt?.key !== key || attempt.receipt.language !== lang) attempt = { key, receipt: current }
    const receipt = attempt.receipt
    const done = submitted?.key === key
    if (done) receipt.id = submitted.id
    else if (unconfirmed?.key === key) receipt.id = unconfirmed.id
    open(t.review)
    const ref = document.createElement('p')
    ref.className = 'inquiry-ref'
    ref.textContent = receipt.id
    detail.append(ref)
    showReceipt(receipt, detail)
    const controls = document.createElement('div')
    controls.className = 'submit-controls'
    const status = document.createElement('p')
    status.setAttribute('role', 'status')
    status.id = 'submission-status'
    const send = document.createElement('button')
    send.className = 'pill lime'
    send.id = 'deliver'
    const consent = document.createElement('label')
    consent.className = 'consent'
    const box = document.createElement('input')
    box.type = 'checkbox'
    consent.append(box, document.createTextNode(t.privacyBrief.replace('{provider}', provider)))
    const wa = document.createElement('button')
    wa.id = 'review-wa'
    wa.className = 'pill ink'
    wa.textContent = t.send + ' ↗'
    wa.type = 'button'
    wa.onclick = () => share(receipt)
    const backup = document.createElement('button')
    backup.type = 'button'
    backup.id = 'backup-email'
    backup.hidden = true
    const mailbox = config.inquiry?.split('/').at(-1)
    if (provider === 'FormSubmit' && mailbox.includes('@')) {
      backup.className = 'under'
      backup.textContent = mailbox + ' ↗'
      const emailDraft =
        'mailto:' +
        mailbox +
        '?subject=' +
        encodeURIComponent('KitaFold · ' + receipt.id) +
        '&body=' +
        encodeURIComponent(receipt.text)
      backup.onclick = () => window.open(emailDraft, '_self')
    }
    const hint = document.createElement('small')
    hint.textContent = config.whatsapp ? t.manualBrief : t.chooser
    if (config.demo || window.kfOffline) {
      status.textContent = t.localBrief
      send.textContent = t.testBrief
      send.onclick = () => {
        const output = document.createElement('pre')
        output.className = 'receipt merchant-preview'
        output.textContent = Object.entries(inquiryFields(receipt))
          .map(([k, v]) => k + '   ' + v)
          .join('\n')
        controls.append(output)
        send.hidden = true
        output.scrollIntoView({ block: 'nearest' })
      }
      controls.append(status, send)
    } else {
      const success = () => {
        backup.hidden = consent.hidden = send.hidden = true
        status.className = 'delivered'
        status.textContent = t.sentBrief + ' ' + receipt.id
        wa.className = 'pill lime'
      }
      if (provider) {
        controls.append(consent, send, status, backup)
        const showUnconfirmed = () => {
          if (backup.onclick) backup.hidden = false
          status.className = 'unconfirmed'
          status.textContent = t.failedBrief + ' ' + receipt.id
          wa.className = 'pill lime'
          send.className = 'pill ink'
        }
        if (done) success()
        else if (unconfirmed?.key === key) showUnconfirmed()
        send.disabled = true
        send.textContent = t.submitBrief
        box.onchange = () => {
          send.disabled = !box.checked || pending
        }
        send.onclick = async () => {
          if (!box.checked || pending || submitted?.key === key) return
          pending = true
          send.disabled = box.disabled = wa.disabled = true
          backup.hidden = true
          send.textContent = t.submitting
          $('#close').disabled = true
          status.className = ''
          status.textContent = t.waitBrief
          // Keep the same reference if the sender reloads before the reply arrives.
          unconfirmed = { id: receipt.id, key }
          try {
            sessionStorage.setItem(prefix + 'unconfirmed', JSON.stringify(unconfirmed))
          } catch {}
          try {
            await deliverInquiry(config.inquiry, receipt)
          } catch {
            showUnconfirmed()
            send.textContent = t.submitBrief
            send.disabled = box.disabled = false
            return
          } finally {
            pending = wa.disabled = false
            $('#close').disabled = false
          }
          // An accepted submission must not become retryable if local history fails.
          submitted = { id: receipt.id, key }
          unconfirmed = null
          success()
          try {
            sessionStorage.setItem(prefix + 'submitted', JSON.stringify(submitted))
            sessionStorage.removeItem(prefix + 'unconfirmed')
          } catch {}
          document.dispatchEvent(new Event('kf-lead'))
          save(receipt)
          wa.focus()
        }
      }
      controls.append(wa, hint)
    }
    detail.append(controls)
  }
  modal.addEventListener('cancel', (e) => {
    if (pending) e.preventDefault()
  })
  modal.addEventListener(
    'click',
    (e) => {
      if (e.target === modal && pending) e.stopImmediatePropagation()
    },
    true,
  )
  form.onsubmit = review
  form.oninput = () => {
    reply.setCustomValidity('')
    refresh()
  }
  $('#final').onclick = () => form.requestSubmit()
  // The setup link is a normal HTML form. The page never auto-submits or copies
  // any fields from the visitor's enquiry into an activation request.
  function showInboxSetup() {
    if (config.demo || location.hash !== '#activate-inbox' || pending || provider !== 'FormSubmit')
      return
    const mailbox = config.inquiry.split('/').at(-1)
    if (!mailbox.includes('@')) return
    const zh = lang.startsWith('zh')
    open(zh ? '启用询价邮箱' : 'Activate the sales inbox')
    const description = document.createElement('p')
    description.textContent = zh
      ? '仅供 KitaFold 管理员使用。点击下方按钮，在 FormSubmit 完成验证，然后在 ' +
        mailbox +
        ' 查找激活邮件并点击 Activate Form。请同时检查垃圾邮件。'
      : 'For KitaFold administrators. Continue to FormSubmit, complete any verification and select Activate Form in the email sent to ' +
        mailbox +
        '. Check your spam folder too.'
    const setup = document.createElement('form')
    setup.action = config.inquiry.replace('/ajax/', '/')
    setup.method = 'post'
    setup.id = 'activate-form'
    for (const [name, value] of Object.entries({
      _subject: 'KitaFold · Sales inbox activation',
      name: 'KitaFold',
      message: 'Please activate the kitafold.com project enquiry form. No customer data is included.',
    })) {
      const input = document.createElement('input')
      input.type = 'hidden'
      input.name = name
      input.value = value
      setup.append(input)
    }
    const button = document.createElement('button')
    button.type = 'submit'
    button.className = 'pill lime follow'
    button.textContent = zh ? '发送激活邮件 ↗' : 'Send activation email ↗'
    setup.append(button)
    setup.onsubmit = () => {
      button.disabled = true
    }
    detail.append(description, setup)
  }
  window.addEventListener('hashchange', showInboxSetup)
  showInboxSetup()
  fx.onchange = () => { refresh(); plannerUI.reprice?.() }
  refresh()
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) location.reload()
  })
}
