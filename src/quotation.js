function installQuotation(fx) {
  const prefix = config.demo ? 'kf-demo-' : 'kf-'
  const note = $('aside textarea')
  const jump = $('.jump')
  const historyKey = prefix + 'saved-quotes'
  let selection = {},
    saved = [],
    inView = false
  try {
    const items = JSON.parse(sessionStorage.getItem(prefix + 'items')) || {}
    for (const key of services)
      if (Number.isInteger(items[key]) && items[key] > 0 && items[key] <= 99) selection[key] = items[key]
    note.value = sessionStorage.getItem(prefix + 'note') || ''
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
  const addKey = new URLSearchParams(window.kfOffline?.search || location.search).get('add')
  if (services.includes(addKey)) {
    selection[addKey] = selection[addKey] || 1
    if (!window.kfOffline && location.protocol !== 'file:')
      history.replaceState(null, '', location.pathname + location.hash)
  }
  const message = (text) => 'https://wa.me/' + config.whatsapp + '?text=' + encodeURIComponent(text)
  const amount = (usd, from = false) =>
    usd == null ? t.onRequest : (from ? t.from + ' ' : '') + fx.money(usd)
  function snapshot() {
    const { lines, groups } = calculate(selection, config)
    const issued = new Date()
    const id = 'KF-' + issued.toISOString().replace(/\D/g, '').slice(0, 17)
    const parts = [t.quoteTitle + ' · KitaFold (USD)', fx.date()]
    if (config.demo) parts.unshift(t.demo)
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
        row(t[line.key] + ' × ' + line.n, line.net, 'line', line.from)
      }
      row(t.subtotal, g.subtotal, 'subtotal', g.from)
      row(t.tax + (g.taxable ? ' ' + fx.rateLabel : ''), g.tax, '', g.from)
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
    if (note.value.trim()) parts.push('', t.note, note.value.trim())
    const text = parts.join('\n')
    return {
      id,
      createdAt: issued.toISOString(),
      market: config.market,
      code: fx.code,
      items: lines,
      taxBps: config.taxBps,
      groups,
      text,
      layout,
      html,
      enabled: !!(lines.length || note.value.trim()),
    }
  }
  function refresh() {
    const current = snapshot()
    try {
      sessionStorage.setItem(prefix + 'items', JSON.stringify(selection))
      sessionStorage.setItem(prefix + 'note', note.value)
    } catch {}
    $('#result').innerHTML = current.html || t.empty
    jump.textContent = t.estimate + ' (' + current.items.reduce((n, l) => n + l.n, 0) + ') ↓'
    showJump()
    $('#fallback').value = current.text
    $('#print-quote').textContent = current.text
    $('#copy').textContent = t.copy
    for (const id of ['copy', 'print', 'pdf', 'final', 'save-quote'])
      $('#' + id).disabled = !current.enabled
    $('#history').disabled = !saved.length
    if (current.enabled) $('#send').href = message(current.text)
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
    input.onchange = () => {
      input.value = selection[k] || 0
    }
    input.onfocus = () => input.select()
  })
  $('#reset').onclick = () => {
    selection = {}
    note.value = ''
    $('#fallback').hidden = true
    refresh()
  }
  note.oninput = refresh
  $('#copy').onclick = async () => {
    const { text } = snapshot()
    try {
      await navigator.clipboard.writeText(text)
      $('#copy').textContent = t.copied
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
  $('#send').onclick = () => {
    const receipt = snapshot()
    $('#send').href = message(receipt.text)
    save(receipt)
  }
  $('#final').onclick = () => {
    const receipt = snapshot()
    open(t.final)
    showReceipt(receipt, detail)
    const link = document.createElement('a')
    link.className = 'pill lime'
    link.textContent = t.send + ' ↗'
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    link.href = message(t.final + '\n\n' + receipt.text)
    link.onclick = () => save(receipt)
    detail.append(link)
    if (!config.whatsapp) {
      const p = document.createElement('p')
      p.textContent = t.chooser
      detail.append(p)
    }
  }
  fx.onchange = refresh
  refresh()
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) location.reload()
  })
}
