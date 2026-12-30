function installConnection() {
  const { words, consultURL, goal } = JSON.parse($('#state').textContent).connect
  const form = $('#connect-form')
  const kind = form.dataset.route
  const fields = form.elements
  const review = $('#connect-review')
  const summary = review.querySelector('pre')
  const consent = review.querySelector('input')
  const status = $('#connect-status')
  const send = $('[data-deliver]')
  const chat = $('[data-chat]')
  const edit = $('[data-edit]')
  const entry = form.querySelector('fieldset')
  const preview = config.demo || window.kfOffline || location.protocol === 'file:'
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
  const pad = n => String(n).padStart(2, '0')
  const localTime = d => d.getFullYear() + '-' + pad(d.getMonth()+1) + '-' + pad(d.getDate()) +
    'T' + pad(d.getHours()) + ':' + pad(d.getMinutes())
  const klTime = d => new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kuala_Lumpur', dateStyle: 'medium', timeStyle: 'short',
  }).format(d) + ' · Kuala Lumpur'
  let message, reference, sending = false, done = false
  function tell(text, error=false) {
    status.textContent = text
    status.toggleAttribute('data-error', error)
  }
  function validTime() {
    if (!fields.when) return true
    const value = fields.when.value
    const when = new Date(value)
    const valid = when.getTime() > Date.now() && localTime(when) === value
    fields.when.setCustomValidity(value && !valid ? words.future : '')
    $('#malaysia').textContent = valid ? klTime(when) : ''
    return valid
  }
  if (fields.when) {
    $('#zone').textContent = zone
    fields.when.min = localTime(new Date(Date.now()+60000))
    fields.when.oninput = validTime
  }
  function editDetails() {
    if (done || sending) return
    entry.hidden = false
    review.hidden = true
    consent.checked = consent.required = false
    if ($('.connect-invite')) $('.connect-invite').hidden = true
    tell('')
    fields.customer.focus()
  }
  edit.onclick = editDetails
  form.oninput = () => {
    fields.reply.setCustomValidity('')
    fields.details.setCustomValidity('')
  }
  function makeMessage() {
    const customer = fields.customer.value.trim()
    const reply = fields.reply.value.trim()
    const lines = [words[kind].title + ' · KitaFold', reference, t.customerName + ' · ' + customer, t.replyTo + ' · ' + reply]
    if (fields.goal) lines.push(goal + ' · ' + fields.goal.selectedOptions[0].textContent)
    if (fields.portfolio) lines.push(words.portfolio + ' · ' + fields.portfolio.value.trim())
    if (fields.when) lines.push(fields.when.value.replace('T', ' ') + ' · ' + zone, klTime(new Date(fields.when.value)))
    if (referralCode && $('[data-via]')) lines.push(words.code + ' · ' + referralCode)
    lines.push('', fields.details.value.trim())
    return {
      _subject: 'KitaFold · ' + kind + ' · ' + reference,
      Reference: reference, Request: kind, Language: lang, name: customer,
      [contactType(reply)]: reply, message: lines.join('\n'),
      ...(fields.when ? { UTC: new Date(fields.when.value).toISOString() } : {}),
      ...(referralCode && $('[data-via]') ? { Referral: referralCode } : {}),
    }
  }
  function showInvite() {
    const invite = $('.connect-invite')
    if (!invite) return
    invite.hidden = false
    const box = invite.querySelector('input')
    const button = invite.querySelector('button')
    box.value = consultURL + '?via=' + reference
    button.textContent = words.copyLink
    button.onclick = async () => {
      try {
        await navigator.clipboard.writeText(box.value)
        button.textContent = t.copied
      } catch {
        box.focus()
        box.select()
      }
    }
  }
  form.onsubmit = event => {
    event.preventDefault()
    if (done || sending || entry.hidden || fields.extra.value) return
    if (!contactType(fields.reply.value.trim())) fields.reply.setCustomValidity(t.badReply)
    if (!fields.details.value.trim()) fields.details.setCustomValidity(words.details)
    validTime()
    if (!form.reportValidity()) return
    // A reference matches a request to its introduction. It is never proof of a commission.
    reference = 'KF-' + Array.from(crypto.getRandomValues(new Uint8Array(6)), n =>
      n.toString(16).padStart(2,'0')).join('').toUpperCase()
    message = makeMessage()
    summary.textContent = message.message
    entry.hidden = true
    review.hidden = false
    if (preview) {
      tell(t.localBrief)
      send.hidden = chat.hidden = consent.closest('label').hidden = true
      review.querySelector('small').hidden = true
      showInvite()
    }
    summary.focus()
  }
  function canSend() {
    if (preview || done || sending || !message || review.hidden || fields.extra.value) return false
    if (!validTime()) {
      editDetails()
      fields.when.reportValidity()
      return false
    }
    consent.required = true
    return consent.reportValidity()
  }
  chat.onclick = () => {
    if (!canSend()) return
    window.open('https://wa.me/' + config.whatsapp + '?text=' + encodeURIComponent(message.message), '_blank', 'noopener,noreferrer')
    document.dispatchEvent(new Event('kf-whatsapp'))
    tell(t.manualBrief)
    showInvite()
  }
  send.onclick = async () => {
    if (!canSend()) return
    if (via) via.disabled = true
    sending = send.disabled = chat.disabled = edit.disabled = consent.disabled = true
    tell(t.waitBrief)
    try {
      await deliverContact(config.inquiry, message)
      done = true
    } catch {
      tell(t.failedBrief + ' ' + reference, true)
      status.focus()
      return
    } finally {
      sending = send.disabled = chat.disabled = edit.disabled = consent.disabled = false
      if (via && !done) via.disabled = false
    }
    review.hidden = true
    tell(words.sent + ' ' + reference)
    if (kind === 'consultation' || kind === 'meeting') document.dispatchEvent(new Event('kf-lead'))
    showInvite()
    status.focus()
  }
  entry.disabled = false
  const via = $('[data-via] button')
  if (via) via.addEventListener('click', editDetails)
}
